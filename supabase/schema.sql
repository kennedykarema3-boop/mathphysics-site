-- =====================================================================
-- MathPhysics Hub: community library (students upload, owner reviews)
--
-- Run this whole file ONCE in Supabase:
--   Dashboard → SQL Editor → New query → paste → Run
--
-- Before running:
--   1. Authentication → Sign In / Providers → Email must be enabled (default).
--
-- After running, make yourself the reviewer (admin):
--   1. Sign up once on the site with your own email.
--   2. Authentication → Users → copy your User UID.
--   3. Run:  insert into public.admins (user_id) values ('PASTE-YOUR-UID-HERE');
--
-- Rules this file enforces (even if the website code has a bug):
--   - Anyone signed in can upload, but new material is always 'pending'.
--   - Only accepted material is visible to the public.
--   - Only the owner and the admin can see pending material.
--   - Only the admin can accept, reject or remove material.
--   - Uploads must confirm rights. Files are stored in a private bucket
--     that only serves files for accepted material.
-- =====================================================================

create extension if not exists pgcrypto;

-- ---------- Admins (the site owner who reviews uploads) ----------
create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

-- ---------- Uploaded material ----------
create table if not exists public.materials (
  id               uuid primary key default gen_random_uuid(),
  owner_id         uuid not null default auth.uid() references auth.users(id) on delete cascade,
  kind             text not null check (kind in ('questions', 'marking_scheme', 'answers')),
  subject          text not null check (subject in ('Mathematics', 'Physics')),
  title            text not null check (char_length(title) between 3 and 150),
  year             integer check (year between 2000 and 2100),
  description      text check (char_length(description) <= 1000),
  file_path        text not null unique,
  status           text not null default 'pending'
                   check (status in ('pending', 'accepted', 'rejected', 'removed')),
  rights_confirmed boolean not null check (rights_confirmed = true),
  terms_version    text not null,
  created_at       timestamptz not null default now(),
  reviewed_at      timestamptz
);

create index if not exists materials_status_idx on public.materials (status);
create index if not exists materials_owner_idx on public.materials (owner_id);

-- ---------- Row Level Security on tables ----------
alter table public.admins enable row level security;
alter table public.materials enable row level security;

-- Admins: a signed-in user can only see whether they are an admin.
drop policy if exists "users see their own admin row" on public.admins;
create policy "users see their own admin row" on public.admins
  for select to authenticated
  using (user_id = auth.uid());

-- Materials: public sees accepted; owners see their own; admin sees all.
drop policy if exists "read accepted, own, or all if admin" on public.materials;
create policy "read accepted, own, or all if admin" on public.materials
  for select
  using (status = 'accepted' or owner_id = auth.uid() or public.is_admin());

-- Signed-in users can add material, but only as their own and only as pending.
drop policy if exists "upload own pending material" on public.materials;
create policy "upload own pending material" on public.materials
  for insert to authenticated
  with check (owner_id = auth.uid() and status = 'pending');

-- Owners can withdraw their own pending uploads.
drop policy if exists "delete own pending material" on public.materials;
create policy "delete own pending material" on public.materials
  for delete to authenticated
  using (owner_id = auth.uid() and status = 'pending');

-- Only the admin can accept, reject or remove.
drop policy if exists "admin reviews material" on public.materials;
create policy "admin reviews material" on public.materials
  for update to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- ---------- Private file storage ----------
-- 10 MB limit, PDF and common image types only.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('materials', 'materials', false, 10485760,
        array['application/pdf', 'image/png', 'image/jpeg'])
on conflict (id) do update
  set public = false,
      file_size_limit = 10485760,
      allowed_mime_types = array['application/pdf', 'image/png', 'image/jpeg'];

-- Files are stored in a folder named after the uploader: <user-id>/<file>
drop policy if exists "upload into own folder" on storage.objects;
create policy "upload into own folder" on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'materials'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

-- Files can be read only if the material is accepted, or by its owner or the admin.
drop policy if exists "read accepted files" on storage.objects;
create policy "read accepted files" on storage.objects
  for select
  using (
    bucket_id = 'materials' and (
      exists (
        select 1 from public.materials m
        where m.file_path = storage.objects.name and m.status = 'accepted'
      )
      or exists (
        select 1 from public.materials m
        where m.file_path = storage.objects.name and m.owner_id = auth.uid()
      )
      or public.is_admin()
    )
  );

-- Only the admin can delete stored files (used when material is removed).
drop policy if exists "admin deletes files" on storage.objects;
create policy "admin deletes files" on storage.objects
  for delete to authenticated
  using (bucket_id = 'materials' and public.is_admin());

-- ---------- Learner progress (signed-in learners only) ----------
-- One row per signed-in learner. Progress is always kept on the device too;
-- this copy lets it follow the learner to other devices when they are online.
create table if not exists public.learner_progress (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  progress   jsonb not null default '{}'::jsonb check (octet_length(progress::text) <= 262144),
  activity   jsonb not null default '{}'::jsonb check (octet_length(activity::text) <= 65536),
  updated_at timestamptz not null default now()
);

alter table public.learner_progress enable row level security;

drop policy if exists "learners read own progress" on public.learner_progress;
create policy "learners read own progress" on public.learner_progress
  for select to authenticated
  using (user_id = auth.uid());

drop policy if exists "learners insert own progress" on public.learner_progress;
create policy "learners insert own progress" on public.learner_progress
  for insert to authenticated
  with check (user_id = auth.uid());

drop policy if exists "learners update own progress" on public.learner_progress;
create policy "learners update own progress" on public.learner_progress
  for update to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

-- ---------- Devices (up to three active devices per learner) ----------
-- Removing a device sets revoked_at. A revoked device cannot register again.
create table if not exists public.learner_devices (
  user_id    uuid not null references auth.users(id) on delete cascade,
  device_id  text not null check (char_length(device_id) between 8 and 80),
  label      text not null default 'Device' check (char_length(label) <= 60),
  last_seen  timestamptz not null default now(),
  revoked_at timestamptz,
  primary key (user_id, device_id)
);

create or replace function public.enforce_device_limit()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  existing_revoked timestamptz;
  active_count integer;
begin
  perform pg_advisory_xact_lock(hashtext(new.user_id::text));

  select revoked_at into existing_revoked
  from public.learner_devices
  where user_id = new.user_id and device_id = new.device_id;

  if found then
    if existing_revoked is not null then
      raise exception 'device_revoked' using errcode = 'P0001';
    end if;
    return new;
  end if;

  select count(*) into active_count
  from public.learner_devices
  where user_id = new.user_id and revoked_at is null;

  if active_count >= 3 then
    raise exception 'device_limit_reached' using errcode = 'P0001';
  end if;
  return new;
end;
$$;

create or replace trigger learner_devices_limit
  before insert on public.learner_devices
  for each row execute function public.enforce_device_limit();

create or replace function public.protect_device_row()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.user_id <> old.user_id or new.device_id <> old.device_id then
    raise exception 'device_row_locked' using errcode = 'P0001';
  end if;
  if old.revoked_at is not null and new.revoked_at is null then
    raise exception 'device_revoked' using errcode = 'P0001';
  end if;
  return new;
end;
$$;

create or replace trigger learner_devices_protect
  before update on public.learner_devices
  for each row execute function public.protect_device_row();

alter table public.learner_devices enable row level security;

drop policy if exists "learners read own devices" on public.learner_devices;
create policy "learners read own devices" on public.learner_devices
  for select to authenticated using (user_id = auth.uid());

drop policy if exists "learners add own devices" on public.learner_devices;
create policy "learners add own devices" on public.learner_devices
  for insert to authenticated with check (user_id = auth.uid());

drop policy if exists "learners update own devices" on public.learner_devices;
create policy "learners update own devices" on public.learner_devices
  for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

-- ---------- Linked accounts (one learner, two sign-in emails) ----------
create table if not exists public.learner_links (
  user_id        uuid not null references auth.users(id) on delete cascade,
  linked_user_id uuid not null references auth.users(id) on delete cascade,
  linked_email   text not null,
  created_at     timestamptz not null default now(),
  primary key (user_id, linked_user_id),
  check (user_id <> linked_user_id)
);

alter table public.learner_links enable row level security;

drop policy if exists "learners read own links" on public.learner_links;
create policy "learners read own links" on public.learner_links
  for select to authenticated using (user_id = auth.uid());

-- Link requests are handled only by the functions below (no direct access)
create table if not exists public.link_requests (
  id              uuid primary key default gen_random_uuid(),
  requester_id    uuid not null references auth.users(id) on delete cascade,
  requester_email text not null,
  target_email    text not null,
  created_at      timestamptz not null default now(),
  expires_at      timestamptz not null default (now() + interval '1 day'),
  check (lower(target_email) <> lower(requester_email))
);

alter table public.link_requests enable row level security;

-- Linked learners can read each other's progress (writes go through save_group_progress)
drop policy if exists "learners read linked progress" on public.learner_progress;
create policy "learners read linked progress" on public.learner_progress
  for select to authenticated
  using (user_id in (select linked_user_id from public.learner_links where user_id = auth.uid()));

create or replace function public.request_link(target text)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  me uuid := auth.uid();
  my_email text := lower(coalesce(auth.email(), ''));
  other text := lower(trim(coalesce(target, '')));
  req uuid;
begin
  if me is null then raise exception 'not_signed_in'; end if;
  if other !~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$' then raise exception 'invalid_email'; end if;
  if other = my_email then raise exception 'same_account'; end if;
  if exists (select 1 from public.learner_links where user_id = me and linked_email = other) then
    raise exception 'already_linked';
  end if;
  if (select count(*) from public.link_requests where requester_id = me and created_at > now() - interval '1 hour') >= 5 then
    raise exception 'too_many_requests';
  end if;
  delete from public.link_requests where requester_id = me and target_email = other;
  insert into public.link_requests (requester_id, requester_email, target_email)
    values (me, my_email, other) returning id into req;
  return req;
end;
$$;

create or replace function public.confirm_pending_links()
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  me uuid := auth.uid();
  my_email text := lower(coalesce(auth.email(), ''));
  r record;
  n integer := 0;
begin
  if me is null then raise exception 'not_signed_in'; end if;
  for r in
    select * from public.link_requests
    where target_email = my_email and expires_at > now() and requester_id <> me
  loop
    insert into public.learner_links (user_id, linked_user_id, linked_email)
      values (r.requester_id, me, my_email) on conflict do nothing;
    insert into public.learner_links (user_id, linked_user_id, linked_email)
      values (me, r.requester_id, r.requester_email) on conflict do nothing;
    insert into public.learner_progress (user_id) values (r.requester_id), (me) on conflict (user_id) do nothing;
    n := n + 1;
  end loop;
  delete from public.link_requests where target_email = my_email;
  return n;
end;
$$;

create or replace function public.remove_link(other uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare me uuid := auth.uid();
begin
  if me is null then raise exception 'not_signed_in'; end if;
  delete from public.learner_links
  where (user_id = me and linked_user_id = other) or (user_id = other and linked_user_id = me);
end;
$$;

-- Writes one merged progress record to this learner and every linked account
create or replace function public.save_group_progress(p jsonb, a jsonb)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare me uuid := auth.uid();
begin
  if me is null then raise exception 'not_signed_in'; end if;
  insert into public.learner_progress (user_id, progress, activity, updated_at)
    values (me, p, a, now())
    on conflict (user_id) do update
      set progress = excluded.progress, activity = excluded.activity, updated_at = now();
  update public.learner_progress
    set progress = p, activity = a, updated_at = now()
    where user_id in (select linked_user_id from public.learner_links where user_id = me);
end;
$$;

revoke execute on function public.enforce_device_limit(), public.protect_device_row() from public, anon, authenticated;
revoke execute on function public.request_link(text), public.confirm_pending_links(), public.remove_link(uuid), public.save_group_progress(jsonb, jsonb) from public, anon;
grant execute on function public.request_link(text), public.confirm_pending_links(), public.remove_link(uuid), public.save_group_progress(jsonb, jsonb) to authenticated;

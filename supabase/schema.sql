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

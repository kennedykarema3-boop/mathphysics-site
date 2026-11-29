/* =========================================================
   cloud-sync.js — optional copy of learner progress in
   Supabase. Only used after a learner signs in with the email
   link on account.html. Progress is always saved on the device
   first. When the device is online, this merges the cloud copy
   with the device copy, so nothing is lost, then saves the
   result to the cloud.
   ========================================================= */
(function () {
  if (window.CloudSync) return;

  const SUPABASE_URL = "https://hwbazturbtgzalsdcezl.supabase.co";
  // Publishable key: designed for use in browser code. Row Level Security
  // in Supabase limits each signed-in learner to their own row.
  const SUPABASE_KEY = "sb_publishable_RKHMCdaVqxzqJ9vsjkSXlg_D9QWqsUL";
  const LIBRARY_URL = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js";
  const TABLE = "learner_progress";

  // Same storage keys as progress.js
  const PROGRESS_KEY = "mathphysics-progress";
  const ACTIVITY_KEY = "mathphysics-activity";
  // Sync-only keys
  const FLAG_KEY = "mathphysics-cloud-sync";              // "on" after sign-in
  const PENDING_CLEAR_KEY = "mathphysics-cloud-clear";    // set by a reset, applied on next sync
  const LAST_SYNC_KEY = "mathphysics-cloud-last-sync";
  const MAX_DAYS = 90;

  let clientPromise = null;
  let timer = null;
  let running = null;

  function readJSON(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) || fallback; }
    catch (e) { return fallback; }
  }
  function writeJSON(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* storage blocked */ }
  }
  function removeKey(key) {
    try { localStorage.removeItem(key); } catch (e) { /* storage blocked */ }
  }
  function flagOn() {
    try { return localStorage.getItem(FLAG_KEY) === "on"; } catch (e) { return false; }
  }

  /* Loads the Supabase library only when it is needed */
  function loadLibrary() {
    if (window.supabase && window.supabase.createClient) return Promise.resolve(window.supabase);
    return new Promise(function (resolve, reject) {
      const script = document.createElement("script");
      script.src = LIBRARY_URL;
      script.onload = function () { resolve(window.supabase); };
      script.onerror = function () { reject(new Error("Could not load the sync library. Check your connection.")); };
      document.head.appendChild(script);
    });
  }

  function getClient() {
    if (!clientPromise) {
      clientPromise = loadLibrary().then(function (lib) {
        return lib.createClient(SUPABASE_URL, SUPABASE_KEY, {
          auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
        });
      }).catch(function (error) {
        clientPromise = null;   // allow a retry later
        throw error;
      });
    }
    return clientPromise;
  }

  /* Merge two progress maps without losing any learner's results */
  function mergeProgress(local, remote) {
    const a = local || {};
    const b = remote || {};
    const merged = {};
    Object.keys(a).concat(Object.keys(b)).forEach(function (id) {
      const x = a[id];
      const y = b[id];
      if (!x) { merged[id] = y; return; }
      if (!y) { merged[id] = x; return; }
      const later = String(y.date || "") > String(x.date || "") ? y : x;
      merged[id] = {
        score: Math.max(x.score || 0, y.score || 0),          // best score is kept
        last: later.last,
        total: later.total,
        attempts: Math.max(x.attempts || 0, y.attempts || 0), // highest count seen on any device
        date: later.date
      };
    });
    return merged;
  }

  /* Study days are combined; the most recent topic on this device wins */
  function mergeActivity(local, remote) {
    const a = local || {};
    const b = remote || {};
    const days = Array.from(new Set((a.days || []).concat(b.days || []))).sort().slice(-MAX_DAYS);
    return { days: days, lastTopic: a.lastTopic || b.lastTopic || null };
  }

  function localSnapshot() {
    return {
      progress: readJSON(PROGRESS_KEY, {}),
      activity: readJSON(ACTIVITY_KEY, { days: [], lastTopic: null })
    };
  }

  function report(status, detail) {
    try {
      window.dispatchEvent(new CustomEvent("mathphysics-cloud-sync", {
        detail: Object.assign({ status: status }, detail || {})
      }));
    } catch (e) { /* ignore */ }
  }

  function saveRemote(client, userId, doc) {
    return client.from(TABLE).upsert({
      user_id: userId,
      progress: doc.progress,
      activity: doc.activity,
      updated_at: new Date().toISOString()
    }, { onConflict: "user_id" }).then(function (result) {
      if (result.error) throw result.error;
    });
  }

  /* Pull, merge, save locally, push. Runs one at a time. */
  function syncNow() {
    if (running) return running;
    running = (async function () {
      if (!navigator.onLine) { report("offline"); return; }
      const client = await getClient();
      const sessionResult = await client.auth.getSession();
      const session = sessionResult.data && sessionResult.data.session;
      if (!session) {
        removeKey(FLAG_KEY);
        report("signed-out");
        return;
      }
      const userId = session.user.id;

      // A reset made while offline: empty the cloud copy before merging
      if (readJSON(PENDING_CLEAR_KEY, false)) {
        await saveRemote(client, userId, { progress: {}, activity: { days: [], lastTopic: null } });
        removeKey(PENDING_CLEAR_KEY);
      }

      const pulled = await client.from(TABLE).select("progress, activity").eq("user_id", userId).maybeSingle();
      if (pulled.error) throw pulled.error;
      const remote = pulled.data || {};
      const local = localSnapshot();
      const merged = {
        progress: mergeProgress(local.progress, remote.progress),
        activity: mergeActivity(local.activity, remote.activity)
      };
      writeJSON(PROGRESS_KEY, merged.progress);
      writeJSON(ACTIVITY_KEY, merged.activity);
      await saveRemote(client, userId, merged);
      const when = new Date().toISOString();
      writeJSON(LAST_SYNC_KEY, when);
      report("synced", { at: when });
    })().catch(function (error) {
      // Local progress is untouched; the next sync tries again
      report("error", { message: error && error.message ? error.message : String(error) });
    }).finally(function () {
      running = null;
    });
    return running;
  }

  /* Sync shortly after a change, so several quick changes make one sync */
  function scheduleSync(delay) {
    if (!flagOn()) return;
    clearTimeout(timer);
    timer = setTimeout(function () { syncNow(); }, delay === undefined ? 3000 : delay);
  }

  /* Called by a reset: empties the cloud copy, now or on the next online sync */
  function clearCloud() {
    clearTimeout(timer);
    if (!flagOn()) return;
    writeJSON(PENDING_CLEAR_KEY, true);
    scheduleSync(0);
  }

  window.addEventListener("online", function () { scheduleSync(500); });
  if (flagOn()) scheduleSync(1500);

  window.CloudSync = {
    getClient: getClient,
    syncNow: syncNow,
    scheduleSync: scheduleSync,
    clearCloud: clearCloud,
    markSignedIn: function () { try { localStorage.setItem(FLAG_KEY, "on"); } catch (e) { /* storage blocked */ } },
    markSignedOut: function () { removeKey(FLAG_KEY); },
    mergeProgress: mergeProgress,
    mergeActivity: mergeActivity
  };
})();

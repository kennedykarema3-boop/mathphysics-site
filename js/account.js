/* =========================================================
   account.js — sign-in, devices, linked accounts and sync
   controls for account.html. Sign-in uses a one-time link sent
   to the learner's email. There is no password.
   ========================================================= */
(function () {
  const emailForm = document.getElementById("account-form");
  if (!emailForm) return;

  const emailInput = document.getElementById("account-email");
  const message = document.getElementById("account-message");
  const signedOutBox = document.getElementById("account-signed-out");
  const signedInBox = document.getElementById("account-signed-in");
  const emailShown = document.getElementById("account-email-shown");
  const statusLine = document.getElementById("sync-status");
  const syncButton = document.getElementById("sync-now");
  const signOutButton = document.getElementById("sign-out");
  const deviceList = document.getElementById("device-list");
  const deviceNote = document.getElementById("device-note");
  const linkForm = document.getElementById("link-form");
  const linkInput = document.getElementById("link-email");
  const linkList = document.getElementById("link-list");
  const linkNote = document.getElementById("link-note");

  // Where the sign-in link brings the learner back to
  const RETURN_URL = new URL("account.html", location.href).href;

  let db = null;
  let userId = null;

  function say(text) { message.textContent = text; }
  function sayStatus(text) { statusLine.textContent = text; }
  function sayDeviceNote(text) { deviceNote.textContent = text; }
  function sayLinkNote(text) { linkNote.textContent = text; }

  function showSignedIn(session) {
    signedOutBox.hidden = true;
    signedInBox.hidden = false;
    emailShown.textContent = session.user.email || "your account";
  }

  function showSignedOut() {
    signedInBox.hidden = true;
    signedOutBox.hidden = false;
    db = null;
    userId = null;
  }

  function clearList(list) {
    while (list.firstChild) list.removeChild(list.firstChild);
  }

  function addRow(list, text, buttonText, onClick) {
    const item = document.createElement("li");
    const label = document.createElement("span");
    label.textContent = text;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn btn-small btn-light";
    button.textContent = buttonText;
    button.addEventListener("click", onClick);
    item.appendChild(label);
    item.appendChild(document.createTextNode(" "));
    item.appendChild(button);
    list.appendChild(item);
  }

  function formatDate(iso) {
    return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  }

  function isMissingFunction(error) {
    const code = String((error && error.code) || "");
    const message = String((error && error.message) || "");
    return code === "PGRST202" || code === "42883" || /could not find|does not exist/i.test(message);
  }

  function linkErrorText(error) {
    const text = String((error && error.message) || "");
    if (isMissingFunction(error)) return "Linking accounts is not available yet. Try again later.";
    if (text.indexOf("already_linked") !== -1) return "That account is already linked to yours.";
    if (text.indexOf("same_account") !== -1) return "That is the email address of this account.";
    if (text.indexOf("invalid_email") !== -1) return "Enter a valid email address.";
    if (text.indexOf("too_many_requests") !== -1) return "Too many link requests. Try again later.";
    return "Could not send the link. Check your connection and try again.";
  }

  /* Devices: only this account's rows are returned */
  function loadDevices() {
    if (!db || !userId) return Promise.resolve();
    return db.from("learner_devices")
      .select("device_id, label, last_seen")
      .eq("user_id", userId)
      .is("revoked_at", null)
      .order("last_seen", { ascending: false })
      .then(function (result) {
        clearList(deviceList);
        if (result.error) { sayDeviceNote("Could not load your devices. Try again later."); return; }
        const rows = result.data || [];
        sayDeviceNote(rows.length + " of 3 devices in use.");
        const current = CloudSync.deviceId();
        rows.forEach(function (row) {
          const text = row.label + ", last used " + formatDate(row.last_seen) +
            (row.device_id === current ? " (this device)" : "");
          addRow(deviceList, text, "Remove", function () { removeDevice(row.device_id); });
        });
      });
  }

  function removeDevice(id) {
    db.from("learner_devices")
      .update({ revoked_at: new Date().toISOString() })
      .eq("user_id", userId)
      .eq("device_id", id)
      .then(function (result) {
        if (result.error) { sayDeviceNote("Could not remove that device. Try again."); return; }
        if (id === CloudSync.deviceId()) {
          return CloudSync.signOutLocal(db).then(function () {
            say("This device was removed and is signed out. Its progress stays on the device.");
          });
        }
        sayDeviceNote("Device removed. It will be signed out the next time it syncs.");
        return loadDevices();
      })
      .catch(function () { sayDeviceNote("Could not remove that device. Try again."); });
  }

  /* Linked accounts: the other emails that share this account's progress */
  function loadLinks() {
    if (!db || !userId) return Promise.resolve();
    return db.from("learner_links")
      .select("linked_user_id, linked_email")
      .eq("user_id", userId)
      .then(function (result) {
        clearList(linkList);
        if (result.error) { sayLinkNote("Could not load linked accounts. Try again later."); return; }
        const rows = result.data || [];
        sayLinkNote(rows.length ? "" : "No accounts linked yet.");
        rows.forEach(function (row) {
          addRow(linkList, row.linked_email, "Unlink", function () { unlink(row.linked_user_id); });
        });
      });
  }

  function unlink(otherId) {
    db.rpc("remove_link", { other: otherId }).then(function (result) {
      if (result.error) { sayLinkNote("Could not unlink. Try again."); return; }
      sayLinkNote("Unlinked. Both accounts keep the progress they have now; new progress stays separate.");
      return loadLinks();
    }).catch(function () { sayLinkNote("Could not unlink. Try again."); });
  }

  /* When a link was confirmed by signing in to the other account, finish it here */
  function confirmLinks() {
    if (!db) return Promise.resolve(0);
    return db.rpc("confirm_pending_links").then(function (result) {
      if (result.error) return 0;   // not set up yet, or nothing pending
      return result.data || 0;
    }).catch(function () { return 0; });
  }

  window.addEventListener("mathphysics-cloud-sync", function (event) {
    const detail = event.detail || {};
    if (detail.status === "synced") {
      const time = new Date(detail.at).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
      sayStatus("Progress is up to date on this device and in your account. Last synced at " + time + ".");
      loadDevices();
      loadLinks();
    } else if (detail.status === "offline") {
      sayStatus("You are offline. Progress is saved on this device and will sync when you reconnect.");
    } else if (detail.status === "error") {
      sayStatus("Sync did not work this time. Your progress is still saved on this device. Try again later.");
    } else if (detail.status === "device-blocked") {
      say(detail.reason === "revoked"
        ? "This device was removed from your account, so it is signed out. Sign in again to use sync."
        : "This account already uses its three devices. Remove one from the list on another device, then sign in again here.");
    }
  });

  if (!window.CloudSync) {
    say("Sign-in is not available right now.");
    return;
  }

  CloudSync.getClient().then(function (client) {
    db = client;
    db.auth.onAuthStateChange(function (event, session) {
      if (session) {
        userId = session.user.id;
        CloudSync.markSignedIn();
        showSignedIn(session);
        sayStatus("Syncing…");
        confirmLinks().then(function (count) {
          if (count) say("Linked. This account and the other account now share one progress record.");
          CloudSync.syncNow();
        });
      } else {
        CloudSync.markSignedOut();
        showSignedOut();
      }
    });
  }).catch(function () {
    say("Could not connect to the sign-in service. Check your connection and try again.");
  });

  emailForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const address = emailInput.value.trim();
    if (!address || !emailInput.checkValidity()) {
      say("Enter a valid email address.");
      return;
    }
    if (!navigator.onLine) {
      say("You need an internet connection to sign in.");
      return;
    }
    say("Sending the sign-in link…");
    CloudSync.getClient().then(function (client) {
      return client.auth.signInWithOtp({ email: address, options: { emailRedirectTo: RETURN_URL } });
    }).then(function (result) {
      if (result.error) throw result.error;
      say("Check your email. Open the sign-in link on this device.");
      emailForm.reset();
    }).catch(function (error) {
      say("We could not send the link. " + (error && error.message ? error.message : "Try again later."));
    });
  });

  linkForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const address = linkInput.value.trim();
    if (!address || !linkInput.checkValidity()) {
      sayLinkNote("Enter a valid email address.");
      return;
    }
    if (!db || !userId) {
      sayLinkNote("Sign in first.");
      return;
    }
    if (!navigator.onLine) {
      sayLinkNote("You need an internet connection to link accounts.");
      return;
    }
    sayLinkNote("Sending the link…");
    db.rpc("request_link", { target: address }).then(function (result) {
      if (result.error) throw result.error;
      return db.auth.signInWithOtp({ email: address, options: { emailRedirectTo: RETURN_URL } });
    }).then(function (result) {
      if (result.error) throw result.error;
      sayLinkNote("We sent a sign-in link to that address. Open it to confirm. Opening it signs in that account in the browser where you open it, so sign back in here if you need to.");
      linkForm.reset();
    }).catch(function (error) {
      sayLinkNote(linkErrorText(error));
    });
  });

  syncButton.addEventListener("click", function () {
    sayStatus("Syncing…");
    CloudSync.syncNow();
  });

  signOutButton.addEventListener("click", function () {
    CloudSync.getClient().then(function (client) {
      return CloudSync.signOutLocal(client);
    }).then(function () {
      CloudSync.markSignedOut();
      showSignedOut();
      say("You are signed out. Your progress stays on this device.");
    }).catch(function () {
      say("Could not sign out. Check your connection and try again.");
    });
  });
})();

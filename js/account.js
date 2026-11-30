/* =========================================================
   account.js — sign-in, devices, linked accounts and sync
   controls for account.html. Sign-in uses a one-time link sent
   to the learner's email. There is no password.
   ========================================================= */
(function () {
  const emailForm = document.getElementById("account-form");
  if (!emailForm) return;

  const sendButton = emailForm.querySelector('button[type="submit"]');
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

  /* ---- Sign-in link form: pending state, resend cooldown, clearer errors ---- */
  const RESEND_SECONDS = 60;
  let resendTimer = null;

  function setSending(on) {
    sendButton.disabled = on;
    sendButton.textContent = on ? "Sending…" : "Send sign-in link";
  }

  // Keeps the button off for a while, so a learner cannot trigger the server's rate limit
  function startCooldown(seconds) {
    let left = seconds;
    clearInterval(resendTimer);
    sendButton.disabled = true;
    sendButton.textContent = "Send another link in " + left + "s";
    resendTimer = setInterval(function () {
      left -= 1;
      if (left > 0) {
        sendButton.textContent = "Send another link in " + left + "s";
        return;
      }
      clearInterval(resendTimer);
      sendButton.disabled = false;
      sendButton.textContent = "Send sign-in link";
    }, 1000);
  }

  // The server states the wait, e.g. "...you can only request this after 47 seconds."
  function secondsToWait(error) {
    const match = String((error && error.message) || "").match(/after (\d+) seconds?/i);
    return match ? Math.min(Number(match[1]), 600) : 0;
  }

  function signInErrorText(error) {
    const text = String((error && error.message) || "").toLowerCase();
    if (Number(error && error.status) === 429 || /rate limit|too many|for security purposes/.test(text)) {
      return "Too many sign-in links were requested. Wait a minute, then try again.";
    }
    if (/invalid.*email|email.*invalid/.test(text)) return "Enter a valid email address.";
    return "We could not send the link. Check your connection and try again.";
  }

  // A link that failed comes back in the address, e.g. #error_code=otp_expired
  function linkProblemFromUrl() {
    const params = new URLSearchParams(location.hash.replace(/^#/, ""));
    const code = params.get("error_code");
    if (!code && !params.get("error")) return null;
    history.replaceState(null, "", location.pathname + location.search);
    return code === "otp_expired"
      ? "That sign-in link has expired or was already used. Send a new one below."
      : "That sign-in link did not work. Send a new one below.";
  }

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
    say("Sign-in is not available right now. Try again later.");
    emailInput.disabled = true;
    sendButton.disabled = true;
    return;
  }

  const linkProblem = linkProblemFromUrl();
  if (linkProblem) say(linkProblem);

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
    if (sendButton.disabled) return;   // a link is already being sent, or the cooldown is running
    const address = emailInput.value.trim().toLowerCase();
    emailInput.value = address;
    if (!address || !emailInput.checkValidity()) {
      say("Enter a valid email address.");
      emailInput.focus();
      return;
    }
    if (!navigator.onLine) {
      say("You need an internet connection to sign in.");
      return;
    }
    setSending(true);
    say("Sending the sign-in link…");
    CloudSync.getClient().then(function (client) {
      return client.auth.signInWithOtp({ email: address, options: { emailRedirectTo: RETURN_URL } });
    }).then(function (result) {
      if (result.error) throw result.error;
      setSending(false);
      say("Check your email for the sign-in link. It can take a minute and may land in spam. Open it on this device. The link works once.");
      startCooldown(RESEND_SECONDS);
    }).catch(function (error) {
      setSending(false);
      const seconds = secondsToWait(error);
      if (seconds) {
        say("For your security, wait " + seconds + " seconds before asking for another link.");
        startCooldown(seconds);
        return;
      }
      say(signInErrorText(error));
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

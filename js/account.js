/* =========================================================
   account.js — email sign-in and sync controls for account.html.
   Sign-in uses a one-time link sent to the learner's email.
   There is no password.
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

  // Where the sign-in link brings the learner back to
  const RETURN_URL = new URL("account.html", location.href).href;

  function say(text) { message.textContent = text; }
  function sayStatus(text) { statusLine.textContent = text; }

  function showSignedIn(session) {
    signedOutBox.hidden = true;
    signedInBox.hidden = false;
    emailShown.textContent = session.user.email || "your account";
  }

  function showSignedOut() {
    signedInBox.hidden = true;
    signedOutBox.hidden = false;
  }

  window.addEventListener("mathphysics-cloud-sync", function (event) {
    const detail = event.detail || {};
    if (detail.status === "synced") {
      const time = new Date(detail.at).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
      sayStatus("Progress is up to date on this device and in your account. Last synced at " + time + ".");
    } else if (detail.status === "offline") {
      sayStatus("You are offline. Progress is saved on this device and will sync when you reconnect.");
    } else if (detail.status === "error") {
      sayStatus("Sync did not work this time. Your progress is still saved on this device. Try again later.");
    }
  });

  if (!window.CloudSync) {
    say("Sign-in is not available right now.");
    return;
  }

  CloudSync.getClient().then(function (db) {
    db.auth.onAuthStateChange(function (event, session) {
      if (session) {
        CloudSync.markSignedIn();
        showSignedIn(session);
        sayStatus("Syncing…");
        CloudSync.syncNow();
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
    CloudSync.getClient().then(function (db) {
      return db.auth.signInWithOtp({ email: address, options: { emailRedirectTo: RETURN_URL } });
    }).then(function (result) {
      if (result.error) throw result.error;
      say("Check your email. Open the sign-in link on this device.");
      emailForm.reset();
    }).catch(function (error) {
      say("We could not send the link. " + (error && error.message ? error.message : "Try again later."));
    });
  });

  syncButton.addEventListener("click", function () {
    sayStatus("Syncing…");
    CloudSync.syncNow();
  });

  signOutButton.addEventListener("click", function () {
    CloudSync.getClient().then(function (db) {
      return db.auth.signOut();
    }).then(function () {
      CloudSync.markSignedOut();
      showSignedOut();
      say("You are signed out. Your progress stays on this device.");
    }).catch(function () {
      say("Could not sign out. Check your connection and try again.");
    });
  });
})();

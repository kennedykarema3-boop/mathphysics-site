const NAV_LINKS = [
  { href: "index.html", label: "Topics", icon: "▦", page: "home", group: "Learn" },
  { href: "quiz.html?id=mixed", label: "Practice", icon: "✎", page: "practice", group: "Learn" },
  { href: "question-bank-exam.html", label: "Timed Practice Test", icon: "◷", page: "question-exam", group: "Learn" },
  { href: "pdf-library.html", label: "PDF Library", icon: "▨", page: "pdf-library", group: "Learn" },
  { href: "kcse.html", label: "KCSE Practice", icon: "☑", page: "kcse", group: "KCSE Exams" },
  { href: "past-papers.html", label: "Past Papers", icon: "▤", page: "past-papers", group: "KCSE Exams" },
  { href: "exam-room.html", label: "Exam Room", icon: "▣", page: "exam-room", group: "KCSE Exams" },
  { href: "structured-papers.html", label: "Timed Exams", icon: "◴", page: "structured-papers", group: "KCSE Exams" },
  { href: "formulas.html", label: "Formula Sheet", icon: "⌗", page: "formulas", group: "Tools" },
  { href: "simulation.html", label: "Projectile Simulation", icon: "➤", page: "simulation", group: "Tools" },
  { href: "sim-lab.html", label: "Simulation Lab", icon: "⚗", page: "sim-lab", group: "Tools" },
  { href: "progress.html", label: "My Progress", icon: "▥", page: "progress", group: "Tools" },
  { href: "account.html", label: "Account & Sync", icon: "☁", page: "account", group: "Tools" },
  { href: "about.html", label: "About", icon: "ⓘ", page: "about", group: "Tools" }
];

const NAV_GROUPS = ["Learn", "KCSE Exams", "Tools"];

/* ---------- Small storage helpers (never crash if storage is blocked) ---------- */
function storeGet(key) {
  try { return localStorage.getItem(key); } catch (e) { return null; }
}
function storeSet(key, value) {
  try { localStorage.setItem(key, value); } catch (e) { /* ignore */ }
}

/* ---------- Dark mode: remember the choice ---------- */
const THEME_KEY = "mathphysics-theme";

// No saved choice yet? Follow the phone/computer setting.
function preferredTheme() {
  const saved = storeGet(THEME_KEY);
  if (saved) return saved;
  return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(theme, save) {
  document.documentElement.setAttribute("data-theme", theme);
  if (save) storeSet(THEME_KEY, theme);
  const btn = document.getElementById("theme-toggle");
  if (btn) btn.textContent = theme === "dark" ? "☀️" : "🌙";
  // Colour of the phone's status bar
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme === "dark" ? "#0d1a28" : "#1f4e79");
}

// Apply the theme straight away to avoid a flash of the wrong colours
document.documentElement.setAttribute("data-theme", preferredTheme());

/* ---------- Build the header and footer ---------- */
function buildLayout() {
  let currentPage = document.body.dataset.page || "home";
  if (currentPage === "quiz" && new URLSearchParams(location.search).get("id") === "mixed") currentPage = "practice";
  if (currentPage === "topic" || currentPage === "quiz") currentPage = "home";

  function renderLinks(grouped) {
    if (!grouped) {
      return NAV_LINKS.map(function (link) {
        const active = link.page === currentPage ? ' class="active" aria-current="page"' : "";
        return `<a href="${link.href}"${active}><span class="nav-icon" aria-hidden="true">${link.icon}</span><span>${link.label}</span></a>`;
      }).join("");
    }
    return NAV_GROUPS.map(function (group) {
      const items = NAV_LINKS.filter(function (link) { return link.group === group; });
      return `<div class="nav-group"><span class="nav-group-label">${group}</span><div class="nav-group-links">${items.map(function (link) {
        const active = link.page === currentPage ? ' class="active" aria-current="page"' : "";
        return `<a href="${link.href}"${active}><span class="nav-icon" aria-hidden="true">${link.icon}</span><span>${link.label}</span></a>`;
      }).join("")}</div></div>`;
    }).join("");
  }

  const header = document.getElementById("site-header");
  const footer = document.getElementById("site-footer");
  if (!header || !footer) {
    console.error("MathPhysics Hub layout containers are missing.");
    return;
  }

  const mainContent = document.querySelector("main");
  if (mainContent && !mainContent.id) mainContent.id = "main-content";

  header.innerHTML = `
    <a class="skip-link" href="#main-content">Skip to main content</a>
    <header class="site-header">
      <a href="index.html" class="logo" aria-label="MathPhysics Hub home"><img src="icons/icon.svg" alt="" width="30" height="30"><span class="logo-text">Math<em>Physics</em> Hub</span></a>
      <div class="header-buttons">
        <button id="install-btn" class="install-btn" type="button" hidden>⬇ Install app</button>
        <button id="update-check-btn" class="update-check-btn" type="button" title="Check for application updates">↻ Check updates</button>
        <button id="theme-toggle" class="icon-btn" type="button" aria-label="Switch light or dark mode" title="Switch colour theme">🌙</button>
        <button id="menu-toggle" class="icon-btn menu-btn" type="button" aria-label="Open site navigation" aria-controls="main-nav" aria-expanded="false">☰</button>
      </div>
      <nav id="main-nav" aria-label="Main navigation">${renderLinks(true)}<button class="nav-install install-trigger" type="button" hidden>⬇ Install app</button></nav>
    </header>`;

  footer.innerHTML = `
    <footer class="site-footer">
      <nav class="footer-nav" aria-label="Footer navigation">${renderLinks(false)}</nav>
      <div class="footer-contact" aria-label="Contact MathPhysics Hub">
        <strong>Questions or feedback?</strong>
        <a href="mailto:directorkenny342@gmail.com">✉ directorkenny342@gmail.com</a>
        <a href="https://wa.me/254114824971" target="_blank" rel="noopener noreferrer">WhatsApp: +254 114 824 971 ↗</a>
        <a href="tel:+254114824971">Call: +254 114 824 971</a>
      </div>
      <p class="footer-legal"><a href="privacy.html">Privacy notice</a><span aria-hidden="true">·</span><a href="terms.html">Terms of use</a></p>
      <p>&copy; ${new Date().getFullYear()} MathPhysics Hub · Learn. Practise. Master.</p>
    </footer>
    <div id="toast" class="toast" role="status" aria-live="polite" hidden></div>
    <div id="ios-help" class="modal" hidden>
      <div class="modal-box" role="dialog" aria-modal="true" aria-labelledby="ios-help-title">
        <h2 id="ios-help-title">Install MathPhysics Hub</h2>
        <ol>
          <li>Tap the <b>Share</b> button <span class="share-icon">⬆︎</span> at the bottom (or top) of Safari.</li>
          <li>Scroll down and tap <b>Add to Home Screen</b>.</li>
          <li>Tap <b>Add</b>. The app appears on your home screen.</li>
        </ol>
        <button class="btn" id="ios-help-close" type="button">Got it</button>
      </div>
    </div>`;

  applyTheme(preferredTheme(), false);
  document.getElementById("theme-toggle").addEventListener("click", function () {
    const now = document.documentElement.getAttribute("data-theme");
    applyTheme(now === "dark" ? "light" : "dark", true);
  });

  const menuBtn = document.getElementById("menu-toggle");
  const nav = document.getElementById("main-nav");
  const mobileView = window.matchMedia("(max-width: 760px)");

  function setMenuOpen(open) {
    const shouldOpen = mobileView.matches && Boolean(open);
    nav.classList.toggle("open", shouldOpen);
    menuBtn.setAttribute("aria-expanded", String(shouldOpen));
    menuBtn.setAttribute("aria-label", shouldOpen ? "Close site navigation" : "Open site navigation");
    menuBtn.textContent = shouldOpen ? "✕" : "☰";
  }

  // Mobile navigation starts closed; desktop navigation remains visible.
  setMenuOpen(false);
  function handleViewportChange() { setMenuOpen(false); }
  if (mobileView.addEventListener) mobileView.addEventListener("change", handleViewportChange);
  else if (mobileView.addListener) mobileView.addListener(handleViewportChange);

  menuBtn.addEventListener("click", function () {
    setMenuOpen(!nav.classList.contains("open"));
  });

  nav.addEventListener("click", function (event) {
    if (event.target.closest("a") && mobileView.matches) setMenuOpen(false);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      setMenuOpen(false);
      menuBtn.focus();
    }
  });

  document.getElementById("ios-help-close").addEventListener("click", function () {
    document.getElementById("ios-help").hidden = true;
  });
}
/* ---------- Toast: a small message at the bottom of the screen ---------- */
let toastTimer;
function showToast(message, actionLabel, action) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.innerHTML = `<span>${message}</span>` + (actionLabel ? `<button class="toast-action">${actionLabel}</button>` : "");
  toast.hidden = false;
  if (actionLabel) toast.querySelector(".toast-action").addEventListener("click", function () {
    toast.hidden = true;
    action();
  });
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { toast.hidden = true; }, actionLabel ? 12000 : 4000);
}

/* =========================================================
   INSTALL AS AN APP (Progressive Web App)
   - Android / Chrome / Edge: the browser fires
     "beforeinstallprompt"; we show our own Install button.
   - iPhone / iPad (Safari): no prompt exists, so the button
     opens step-by-step instructions instead.
   ========================================================= */
let installPrompt = null;
const DECLINED_KEY = "mathphysics-install-declined";   // set when the browser prompt was dismissed

function isInstalled() {
  return (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) ||
         window.navigator.standalone === true;
}

function isIOS() {
  return /iphone|ipad|ipod/i.test(navigator.userAgent) ||
         (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
}

function canInstall() {
  return !isInstalled() && (installPrompt !== null || storeGet(DECLINED_KEY) === "1" || isIOS());
}

// Show or hide every install button on the page (header + home banner)
function updateInstallUI() {
  const show = canInstall();
  document.querySelectorAll("#install-btn, .install-trigger").forEach(function (el) { el.hidden = !show; });
  const banner = document.getElementById("install-banner");
  if (banner) banner.hidden = !show || storeGet("mathphysics-hide-install") === "1";
}

function startInstall() {
  if (installPrompt) {
    const promptEvent = installPrompt;
    installPrompt = null;   // the browser lets each install prompt be shown only once
    promptEvent.prompt();
    promptEvent.userChoice.then(function (choice) {
      // Keep the install button after a "not now", so the browser-menu route stays available
      storeSet(DECLINED_KEY, choice && choice.outcome === "dismissed" ? "1" : "0");
      updateInstallUI();
    });
  } else if (isIOS()) {
    document.getElementById("ios-help").hidden = false;
  } else {
    showToast("To get the full app (its own window, no browser bars), open the browser menu (⋮) and choose Install app.");
  }
}

window.addEventListener("beforeinstallprompt", function (event) {
  event.preventDefault();       // stop the browser's mini bar; we use our own button
  installPrompt = event;
  updateInstallUI();
});

window.addEventListener("appinstalled", function () {
  installPrompt = null;
  storeSet(DECLINED_KEY, "0");
  updateInstallUI();
  showToast("🎉 Installed! Find MathPhysics Hub on your home screen.");
});

document.addEventListener("click", function (event) {
  if (event.target.closest("#install-btn, .install-trigger")) startInstall();
  if (event.target.closest(".install-dismiss")) {
    storeSet("mathphysics-hide-install", "1");
    updateInstallUI();
  }
});

/* ---------- Offline / back online messages ---------- */
window.addEventListener("offline", function () {
  showToast("📴 You're offline. Notes, quizzes and the simulation still work.");
});
window.addEventListener("online", function () {
  showToast("✅ Back online.");
});

/* ---------- Controlled application updates ----------
   A newly downloaded worker stays in the waiting state until the user
   explicitly chooses "Install update". Opening the app never forces a reload.
*/
let appServiceWorkerRegistration = null;
let updateReloadApproved = false;

function offerWaitingUpdate() {
  if (!appServiceWorkerRegistration || !appServiceWorkerRegistration.waiting) return;
  showToast("An update for MathPhysics Hub is ready.", "Install update", function () {
    const waiting = appServiceWorkerRegistration && appServiceWorkerRegistration.waiting;
    if (!waiting) {
      showToast("The update is no longer waiting. Check again while online.");
      return;
    }
    updateReloadApproved = true;
    waiting.postMessage({ type: "SKIP_WAITING" });
  });
}

async function checkForAppUpdates(manual) {
  if (!("serviceWorker" in navigator)) {
    if (manual) showToast("This browser does not support app updates.");
    return;
  }
  if (!navigator.onLine) {
    if (manual) showToast("You are offline. Connect to the internet to check for updates.");
    return;
  }
  try {
    if (!appServiceWorkerRegistration) {
      appServiceWorkerRegistration = await navigator.serviceWorker.register(
        new URL("sw.js", document.baseURI),
        { updateViaCache: "none" }
      );
      watchAppRegistration(appServiceWorkerRegistration);
    }
    await appServiceWorkerRegistration.update();
    if (appServiceWorkerRegistration.waiting) {
      offerWaitingUpdate();
    } else if (manual) {
      showToast("MathPhysics Hub is up to date.");
    }
  } catch (error) {
    console.warn("App update check failed:", error);
    if (manual) showToast("Could not check for updates. Please try again when your connection is stable.");
  }
}

function watchAppRegistration(registration) {
  if (registration.waiting && navigator.serviceWorker.controller) offerWaitingUpdate();
  registration.addEventListener("updatefound", function () {
    const installing = registration.installing;
    if (!installing) return;
    installing.addEventListener("statechange", function () {
      if (installing.state === "installed" && navigator.serviceWorker.controller) {
        offerWaitingUpdate();
      }
    });
  });
}

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.addEventListener("controllerchange", function () {
    if (updateReloadApproved) window.location.reload();
  });
  window.addEventListener("online", function () {
    showToast("You are back online. Checking for an available update…");
    checkForAppUpdates(false);
  });
  window.addEventListener("load", function () {
    // Registration may download an update, but the active version is never
    // replaced until the user accepts the update notification.
    checkForAppUpdates(false);
  });
}

document.addEventListener("click", function (event) {
  if (event.target.closest("#update-check-btn")) checkForAppUpdates(true);
});


/* Keep a visible startup indicator while the document and its essential
   scripts are loading. A timeout prevents a broken request from leaving it
   on screen indefinitely. The dashboard can mark itself ready earlier. */
function markMathPhysicsPageReady() {
  if (document.body) document.body.classList.add("app-ready");
}
if (document.readyState === "complete") {
  markMathPhysicsPageReady();
} else {
  window.addEventListener("load", markMathPhysicsPageReady, { once: true });
}
window.addEventListener("pageshow", markMathPhysicsPageReady);
window.setTimeout(markMathPhysicsPageReady, 15000);

/* ---------- Terms agreement: shown before first use ----------
   Visitors must tick and agree before the site can be used. Bump
   TERMS_VERSION whenever terms.html or privacy.html changes so everyone
   is asked again. The Terms and Privacy pages stay readable without agreeing. */
const TERMS_VERSION = "2026-11-29-community";
const TERMS_KEY = "mathphysics-terms-agreed";

function setupTermsGate() {
  const page = document.body.dataset.page || "";
  if (page === "terms" || page === "privacy") return;
  if (storeGet(TERMS_KEY) === TERMS_VERSION) return;

  const gate = document.createElement("div");
  gate.className = "terms-gate";
  gate.innerHTML = `
    <div class="terms-card" role="dialog" aria-modal="true" aria-labelledby="terms-gate-title">
      <h2 id="terms-gate-title">Before you start</h2>
      <p>MathPhysics Hub is a revision aid. Practice papers here are original KCSE-style questions, not official KNEC papers. Your progress is saved only on this device.</p>
      <p>Please read the <a href="terms.html">Terms of use</a> and the <a href="privacy.html">Privacy notice</a>.</p>
      <label class="terms-check">
        <input type="checkbox" id="terms-agree">
        <span>I have read and agree to the Terms of use and the Privacy notice.</span>
      </label>
      <button class="btn" id="terms-accept" type="button" disabled>Agree and continue</button>
      <p class="muted">If you do not agree, please close this page.</p>
    </div>`;
  document.body.appendChild(gate);

  // Stop keyboard and screen-reader users reaching the page behind the gate
  const behind = Array.from(document.body.children).filter(function (el) { return el !== gate; });
  behind.forEach(function (el) { el.setAttribute("inert", ""); });

  const checkbox = document.getElementById("terms-agree");
  const accept = document.getElementById("terms-accept");
  checkbox.addEventListener("change", function () { accept.disabled = !checkbox.checked; });
  accept.addEventListener("click", function () {
    storeSet(TERMS_KEY, TERMS_VERSION);
    // New members see one install step, unless the app is already installed.
    if (isInstalled()) closeGate(gate, behind);
    else showInstallStep(gate, behind);
  });
  checkbox.focus();
}

function closeGate(gate, behind) {
  gate.remove();
  behind.forEach(function (el) { el.removeAttribute("inert"); });
}

function showInstallStep(gate, behind) {
  const card = gate.querySelector(".terms-card");
  card.innerHTML = `
    <h2 id="terms-gate-title">Welcome to MathPhysics Hub</h2>
    <p>Install MathPhysics Hub as an app. It opens in its own window with no browser bars, and it keeps working offline after your first visit.</p>
    <p><button class="btn" id="terms-install" type="button">⬇ Add to my phone</button></p>
    <p><button class="btn btn-light" id="terms-continue" type="button">Continue to the site</button></p>`;
  // Close the gate before installing: on iPhone the instructions are shown
  // in a dialog that must not be blocked by the agreement screen. Browsers
  // that cannot install from the page get a short hint instead.
  document.getElementById("terms-install").addEventListener("click", function () {
    closeGate(gate, behind);
    if (canInstall()) startInstall();
    else showToast("To get the full app (its own window, no browser bars), open the browser menu (⋮) and choose Install app. If you already added a shortcut, remove it first.", null, null);
  });
  document.getElementById("terms-continue").addEventListener("click", function () {
    closeGate(gate, behind);
  });
  document.getElementById("terms-install").focus();
}

/* ---------- Phone back button: step back through the app, then to the dashboard ----------
   Each page is its own document, so the browser keeps the order of pages
   visited. Pages opened directly (for example from an app shortcut) get the
   dashboard placed behind them, so Back returns to the dashboard instead of
   closing the app. The dashboard is the end of the line; Back from it leaves the app. */
const NAV_STACK_KEY = "mathphysics-nav-stack";

function appPageName() {
  return (location.pathname.split("/").pop() || "index.html") + location.search;
}

function isDashboardPage(name) {
  return name.indexOf("index.html") === 0;
}

function readNavStack() {
  try { return JSON.parse(sessionStorage.getItem(NAV_STACK_KEY) || "[]"); } catch (e) { return []; }
}

function writeNavStack(stack) {
  try { sessionStorage.setItem(NAV_STACK_KEY, JSON.stringify(stack.slice(-50))); } catch (e) { /* ignore */ }
}

function setupAppBackNavigation() {
  const here = appPageName();
  let stack = readNavStack();
  const freshLaunch = stack.length === 0;

  if (isDashboardPage(here)) {
    stack = [here];                                  // arriving at the dashboard starts a fresh trail
  } else {
    const at = stack.indexOf(here);
    if (at !== -1) stack = stack.slice(0, at + 1);  // went back to a page already in the trail
    else stack.push(here);                           // went forward to a new page
  }
  writeNavStack(stack);

  if (freshLaunch && !isDashboardPage(here)) {
    history.replaceState({ mpDashboard: true }, "", "index.html");
    history.pushState({ mpPage: true }, "", here);
  }

  // On the dashboard, keep one extra history entry on top. Back then lands on
  // the dashboard itself, which asks whether to exit or stay.
  if (isDashboardPage(here) && !(history.state && history.state.mpGuard)) {
    history.pushState({ mpGuard: true }, "", location.href);
  }

  window.addEventListener("popstate", function (event) {
    if (event.state && event.state.mpDashboard) {
      location.replace("index.html");
      return;
    }
    if (isDashboardPage(appPageName()) && !(event.state && event.state.mpGuard)) {
      showExitPrompt();
    }
  });
}

function showExitPrompt() {
  // Never stack prompts, and never show this on top of the agreement screen.
  if (document.querySelector(".terms-gate")) return;

  const overlay = document.createElement("div");
  overlay.className = "terms-gate exit-prompt";
  overlay.innerHTML = `
    <div class="terms-card" role="alertdialog" aria-modal="true" aria-labelledby="exit-title">
      <h2 id="exit-title">Leave MathPhysics Hub?</h2>
      <p>Do you want to exit the app, or stay on the dashboard?</p>
      <p>
        <button class="btn" id="exit-app" type="button">Exit</button>
        <button class="btn btn-light" id="exit-stay" type="button">Stay</button>
      </p>
    </div>`;
  document.body.appendChild(overlay);

  const behind = Array.from(document.body.children).filter(function (el) { return el !== overlay; });
  behind.forEach(function (el) { el.setAttribute("inert", ""); });

  function close() {
    overlay.remove();
    behind.forEach(function (el) { el.removeAttribute("inert"); });
  }

  document.getElementById("exit-app").addEventListener("click", function () {
    close();
    history.back();   // leaves the app when the dashboard is the first page
  });
  document.getElementById("exit-stay").addEventListener("click", function () {
    close();
    history.pushState({ mpGuard: true }, "", location.href);   // keep the prompt for next time
  });
  document.getElementById("exit-stay").focus();
}

buildLayout();
updateInstallUI();
setupTermsGate();
setupAppBackNavigation();

/* The cloud sync is loaded only for learners who have signed in.
   The account page loads it directly. */
(function loadCloudSyncIfNeeded() {
  if (document.body && document.body.dataset.page === "account") return;
  let signedIn = false;
  try { signedIn = localStorage.getItem("mathphysics-cloud-sync") === "on"; } catch (e) { signedIn = false; }
  if (!signedIn) return;
  const script = document.createElement("script");
  script.src = "js/cloud-sync.js";
  document.head.appendChild(script);
})();

const NAV_LINKS = [
  { href: "index.html", label: "Topics", icon: "▦", page: "home", group: "Learn" },
  { href: "quiz.html?id=mixed", label: "Practice", icon: "✎", page: "practice", group: "Learn" },
  { href: "question-bank-exam.html", label: "Timed Practice Test", icon: "◷", page: "question-exam", group: "Learn" },
  { href: "kcse.html", label: "KCSE Practice", icon: "☑", page: "kcse", group: "KCSE Exams" },
  { href: "past-papers.html", label: "Past Papers", icon: "▤", page: "past-papers", group: "KCSE Exams" },
  { href: "exam-room.html", label: "Exam Room", icon: "▣", page: "exam-room", group: "KCSE Exams" },
  { href: "structured-papers.html", label: "Timed Exams", icon: "◴", page: "structured-papers", group: "KCSE Exams" },
  { href: "formulas.html", label: "Formula Sheet", icon: "⌗", page: "formulas", group: "Tools" },
  { href: "simulation.html", label: "Projectile Simulation", icon: "➤", page: "simulation", group: "Tools" },
  { href: "sim-lab.html", label: "Simulation Lab", icon: "⚗", page: "sim-lab", group: "Tools" },
  { href: "progress.html", label: "My Progress", icon: "▥", page: "progress", group: "Tools" },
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

  header.innerHTML = `
    <header class="site-header">
      <a href="index.html" class="logo" aria-label="MathPhysics Hub home"><img src="icons/icon.svg" alt="" width="30" height="30"><span class="logo-text">Math<em>Physics</em> Hub</span></a>
      <div class="header-buttons">
        <button id="install-btn" class="install-btn" type="button" hidden>⬇ Install app</button>
        <button id="theme-toggle" class="icon-btn" type="button" aria-label="Switch light or dark mode" title="Switch colour theme">🌙</button>
        <button id="menu-toggle" class="icon-btn menu-btn" type="button" aria-label="Open site navigation" aria-controls="main-nav" aria-expanded="false">☰</button>
      </div>
      <nav id="main-nav" aria-label="Main navigation">${renderLinks(true)}<button class="nav-install install-trigger" type="button" hidden>⬇ Install app</button></nav>
    </header>`;

  footer.innerHTML = `
    <footer class="site-footer">
      <nav class="footer-nav" aria-label="Footer navigation">${renderLinks(false)}</nav>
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

function isInstalled() {
  return (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) ||
         window.navigator.standalone === true;
}

function isIOS() {
  return /iphone|ipad|ipod/i.test(navigator.userAgent) ||
         (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
}

function canInstall() {
  return !isInstalled() && (installPrompt !== null || isIOS());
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
    installPrompt.prompt();
    installPrompt.userChoice.then(function () {
      installPrompt = null;
      updateInstallUI();
    });
  } else if (isIOS()) {
    document.getElementById("ios-help").hidden = false;
  }
}

window.addEventListener("beforeinstallprompt", function (event) {
  event.preventDefault();       // stop the browser's mini bar; we use our own button
  installPrompt = event;
  updateInstallUI();
});

window.addEventListener("appinstalled", function () {
  installPrompt = null;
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

/* ---------- Temporarily disable offline caching while stabilizing launch ----------
   A stale or partially cached asset can prevent the dashboard from initializing.
   Unregister the service worker and clear its old caches; normal network loading
   remains available. Offline support can be reintroduced after verification.
   ----------------------------------------------------------------------------- */
if ("serviceWorker" in navigator) {
  window.addEventListener("load", function () {
    navigator.serviceWorker.getRegistrations().then(function (registrations) {
      return Promise.all(registrations.map(function (registration) {
        return registration.unregister();
      }));
    }).catch(function (error) {
      console.warn("Could not unregister old service worker:", error);
    });
    if ("caches" in window) {
      caches.keys().then(function (names) {
        return Promise.all(names.map(function (name) { return caches.delete(name); }));
      }).catch(function (error) {
        console.warn("Could not clear old app caches:", error);
      });
    }
  });
}

buildLayout();
updateInstallUI();

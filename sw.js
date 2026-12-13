/* MathPhysics Hub service worker.
   Version changes create a waiting worker. It only activates after an
   explicit SKIP_WAITING message from the user's "Install update" action.
*/
const CACHE_NAME = "mathphysics-shell-v120";
const SHELL_FILES = [
  "./",
  "./index.html",
  "./404.html",
  "./about.html",
  "./formulas.html",
  "./question-bank-exam.html",
  "./quiz.html",
  "./sim-lab.html",
  "./simulation.html",
  "./topic.html",
  "./privacy.html",
  "./terms.html",
  "./js/formulas.js",
  "./js/question-bank-exam.js",
  "./js/quiz.js",
  "./js/sim-lab-three.js",
  "./js/sim-lab.js",
  "./js/simulation.js",
  "./js/topic.js",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon.svg",
  "./icons/maskable-512.png",
  "./icons/maskable.svg",
  "./icons/shortcut-practice.png",
  "./icons/shortcut-formulas.png",
  "./icons/shortcut-progress.png",
  "./screenshots/home-phone.png",
  "./screenshots/topic-desktop.png",
  "./offline.html",
  "./progress.html",
  "./manifest.webmanifest",
  "./css/style.css",
  "./images/students-classroom.png",
  "./js/layout.js",
  "./js/data.js",
  "./js/extra-topics.js",
  "./js/new-topics.js",
  "./js/topic-pack-2026.js",
  "./js/form4-topic-pack.js",
  "./js/extension-topic-pack.js",
  "./js/question-expansion-pack.js",
  "./js/question-expansion-pack-2.js",
  "./js/topic-expansion-120.js",
  "./js/advanced-topic-pack.js",
  "./js/topic-pack-2026-extension.js",
  "./js/senior-school-topics.js",
  "./js/senior-school-learning-units.js",
  "./js/math-senior-detailed-notes-1.js",
  "./js/math-senior-detailed-notes-2.js",
  "./js/math-senior-detailed-notes-3.js",
  "./js/physics-senior-detailed-notes-1.js",
  "./js/physics-senior-detailed-notes-2.js",
  "./js/physics-senior-detailed-notes-3.js",
  "./js/maths-form-notes-1.js",
  "./js/maths-form-notes-2.js",
  "./js/maths-form-notes-3.js",
  "./js/maths-form-notes-4.js",
  "./js/physics-form-notes-1.js",
  "./js/physics-form-notes-2.js",
  "./js/physics-form-notes-3.js",
  "./js/physics-form-notes-4.js",
  "./js/maths-form4-diagrams-1.js",
  "./js/maths-form4-diagrams-2.js",
  "./js/physics-form4-diagrams-1.js",
  "./js/physics-form4-diagrams-2.js",
  "./js/physics-form4-diagrams-3.js",
  "./js/maths-grade9-notes.js",
  "./js/maths-grade10-notes.js",
  "./js/maths-grade11-notes.js",
  "./js/maths-form4-extra-notes.js",
  "./js/physics-grade9-notes.js",
  "./js/physics-grade10-notes.js",
  "./js/physics-grade11-notes.js",
  "./js/physics-form4-extra-notes.js",
  "./js/physics-form4-extra-notes-2.js",
  "./js/physics-form4-extra-notes-3.js",
  "./js/physics-form4-revision-notes.js",
  "./js/physics-form4-revision-notes-2.js",
  "./js/physics-form4-revision-notes-3.js",
  "./js/senior-extension-maths-notes-1.js",
  "./js/senior-extension-maths-notes-2.js",
  "./js/senior-extension-maths-notes-3.js",
  "./js/senior-extension-maths-notes-4.js",
  "./js/senior-extension-physics-notes-1.js",
  "./js/senior-extension-physics-notes-2.js",
  "./js/senior-extension-physics-notes-3.js",
  "./js/senior-extension-physics-notes-4.js",
  "./js/senior-extension-physics-notes-5.js",
  "./js/senior-extension-physics-notes-6.js",
  "./js/senior-school-maths-notes-1.js",
  "./js/senior-school-maths-notes-2.js",
  "./js/senior-school-maths-notes-3.js",
  "./js/senior-school-maths-notes-4.js",
  "./js/senior-school-physics-notes-1.js",
  "./js/senior-school-physics-notes-2.js",
  "./js/senior-school-physics-notes-3.js",
  "./js/senior-school-physics-notes-4.js",
  "./js/kcse-extension-maths-notes-1.js",
  "./js/kcse-extension-maths-notes-2.js",
  "./js/kcse-extension-maths-notes-3.js",
  "./js/kcse-extension-maths-notes-4.js",
  "./js/kcse-extension-physics-notes-1.js",
  "./js/kcse-extension-physics-notes-2.js",
  "./js/kcse-extension-physics-notes-3.js",
  "./js/kcse-extension-physics-notes-4.js",
  "./js/kcse-extension-maths-notes-5.js",
  "./js/kcse-extension-maths-notes-6.js",
  "./js/kcse-extension-maths-notes-7.js",
  "./js/kcse-extension-maths-notes-8.js",
  "./js/kcse-extension-maths-notes-9.js",
  "./js/kcse-extension-maths-notes-10.js",
  "./js/kcse-extension-maths-notes-11.js",
  "./js/kcse-extension-physics-notes-5.js",
  "./js/kcse-extension-physics-notes-6.js",
  "./js/kcse-extension-physics-notes-7.js",
  "./js/kcse-extension-physics-notes-8.js",
  "./js/kcse-extension-physics-notes-9.js",
  "./js/kcse-extension-physics-notes-10.js",
  "./js/kcse-extension-physics-notes-11.js",
  "./js/kcse-extension-physics-notes-12.js",
  "./js/kcse-extension-physics-notes-13.js",
  "./js/kcse-extension-physics-notes-14.js",
  "./js/kcse-extension-physics-notes-15.js",
  "./js/kcse-extension-physics-notes-16.js",
  "./js/kcse-additional-maths-notes-1.js",
  "./js/kcse-additional-maths-notes-2.js",
  "./js/kcse-additional-physics-notes-1.js",
  "./js/kcse-additional-physics-notes-2.js",
  "./kcse.html",
  "./js/kcse-data.js",
  "./js/kcse.js",
  "./past-papers.html",
  "./past-quiz.html",
  "./js/past-paper-quizzes.js",
  "./js/archive-practice-papers.js",
  "./js/quiz-picker.js",
  "./js/past-papers.js",
  "./exam-room.html",
  "./js/past-papers-data.js",
  "./js/exam-room.js",
  "./structured-papers.html",
  "./js/structured-papers.js",
  "./js/additional-exams.js",
  "./js/kcse-2025-practice-papers.js",
  "./js/kcse-2024-practice-papers.js",
  "./js/kcse-new-question-papers.js",
  "./js/exam-library-filters.js",
  "./js/structured-exam.js",
  "./js/progress.js",
  "./js/cloud-sync.js",
  "./account.html",
  "./js/account.js",
  "./js/progress-page.js",
  "./js/exam-history-dashboard.js",
  "./js/question-difficulty.js",
  "./js/home.js",
  "./pdf-library.html",
  "./js/pdf-library-data.js",
  "./js/pdf-library-practice.js",
  "./js/pdf-library.js",
  "./mathematics.html",
  "./physics.html",
  "./js/subject-page.js"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return Promise.all(SHELL_FILES.map(function (path) {
        const request = new Request(new URL(path, self.registration.scope).href, { cache: "reload" });
        return cache.add(request).catch(function (error) {
          // Cache each asset independently so one optional file cannot prevent
          // the rest of the offline application shell from being installed.
          console.warn("Could not cache MathPhysics shell asset:", path, error);
        });
      }));
    })
  );
  // Deliberately do not call skipWaiting() here.
});

self.addEventListener("message", function (event) {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (names) {
      return Promise.all(names.map(function (name) {
        return name.startsWith("mathphysics-") && name !== CACHE_NAME
          ? caches.delete(name)
          : Promise.resolve(false);
      }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener("fetch", function (event) {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  const appScope = new URL(self.registration.scope);
  if (url.origin !== appScope.origin || !url.href.startsWith(appScope.href)) return;

  // Page navigations are served from the cache at once, so offline or on a
  // slow connection the page appears without waiting for a network timeout.
  // The network copy is fetched in the background and refreshes the cache for
  // the next visit. Query strings are ignored when matching, because pages
  // such as topic.html are static shells that read their parameters at runtime.
  if (request.mode === "navigate") {
    event.respondWith(
      caches.match(request, { ignoreSearch: true }).then(function (cached) {
        const network = fetch(request).then(function (response) {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then(function (cache) { return cache.put(request, copy); }).catch(function () {});
          }
          return response;
        });
        if (cached) {
          network.catch(function () {});
          return cached;
        }
        return network.catch(function () {
          return caches.match(new URL("offline.html", appScope).href).then(function (page) {
            return page || caches.match(new URL("index.html", appScope).href);
          });
        });
      })
    );
    return;
  }

  // Stale-while-revalidate: show a cached asset immediately, but fetch the
  // current version in the background whenever the device is online. This
  // prevents an old cached JavaScript file from pinning the site to an older
  // release indefinitely.
  const network = fetch(request).then(function (response) {
    if (response && response.ok) {
      const copy = response.clone();
      caches.open(CACHE_NAME).then(function (cache) {
        return cache.put(request, copy);
      }).catch(function () {});
    }
    return response;
  });

  event.respondWith(
    caches.match(request).then(function (cached) {
      if (cached) {
        network.catch(function () {});
        return cached;
      }
      return network.catch(function () {
        return caches.match(request).then(function (fallback) {
          return fallback || Response.error();
        });
      });
    })
  );
});

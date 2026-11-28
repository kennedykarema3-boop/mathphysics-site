/* Temporary pass-through service worker.
   Clears previous application caches and immediately activates.
   It deliberately does not intercept requests while launch is being stabilized. */
self.addEventListener("install", function (event) {
  self.skipWaiting();
});
self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (names) {
      return Promise.all(names.map(function (name) { return caches.delete(name); }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

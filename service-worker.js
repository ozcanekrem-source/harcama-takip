const CACHE_NAME = "harcama-takip-v3";
const FILES_TO_CACHE = [
  "./harcama-takip.html",
  "./manifest.json",
  "./icon.svg"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(FILES_TO_CACHE).then(function () { return self.skipWaiting(); });
    })
  );
});

self.addEventListener("activate", function (event) { event.waitUntil(caches.keys().then(function (names) { return Promise.all(names.filter(function (name) { return name.startsWith("harcama-takip-") && name !== CACHE_NAME; }).map(function (name) { return caches.delete(name); })); }).then(function () { return self.clients.claim(); })); }); self.addEventListener("fetch", function (event) {
  event.respondWith(
    caches.match(event.request).then(function (cachedFile) {
      return cachedFile || fetch(event.request);
    })
  );
});

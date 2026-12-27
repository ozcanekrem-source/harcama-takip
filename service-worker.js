const CACHE_NAME = "harcama-takip-v2";
const FILES_TO_CACHE = [
  "./harcama-takip.html",
  "./manifest.json",
  "./icon.svg"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(FILES_TO_CACHE);
    })
  );
});

self.addEventListener("fetch", function (event) {
  event.respondWith(
    caches.match(event.request).then(function (cachedFile) {
      return cachedFile || fetch(event.request);
    })
  );
});

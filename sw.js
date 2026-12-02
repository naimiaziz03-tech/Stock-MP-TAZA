const CACHE_NAME = "mustawda3i-stock-mp-taza-v2";
const APP_SHELL = [
  "/Stock-MP-TAZA/",
  "/Stock-MP-TAZA/index.html",
  "/Stock-MP-TAZA/manifest.webmanifest",
  "/Stock-MP-TAZA/icons/icon-192.png",
  "/Stock-MP-TAZA/icons/icon-512.png"
];
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
    if (response && response.ok) { const copy = response.clone(); caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy)); }
    return response;
  }).catch(() => caches.match("/Stock-MP-TAZA/"))));
});

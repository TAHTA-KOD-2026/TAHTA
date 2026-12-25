// Sayfayi telefonda saklar: ilk acilistan sonra internetsiz de calisir.
const DEPO = "okul-kilit-1";
self.addEventListener("install", e => {
  self.skipWaiting();
  e.waitUntil(caches.open(DEPO).then(d => d.add("./")));
});
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.mode !== "navigate") return;
  e.respondWith(fetch(e.request).catch(() => caches.match("./")));
});

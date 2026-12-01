// Barış Tekstil — uygulama olarak yüklenebilmesi için basit service worker.
// Önbellek kullanmaz: her zaman en güncel sayfa ve veri gelir.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});

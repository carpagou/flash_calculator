const CACHE = "flash-field-v10.8-cautions";
const VERSION = "field10-8-cautions";
const APP = ["./", "./index.html", "./manifest.webmanifest?v=field10-8-cautions", "./icon-192.png", "./icon-512.png", "./icon-maskable.png", "./apple-touch-icon.png", "./icon.svg", "./toy-photos.jpg", ...["styles.css","camera-data.js","flash-data.js","sensitivity-data.js","toy-data.js","range-meter.js","range-support.js","app.js"].map(name => "./" + name + "?v=" + VERSION)];
self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(APP.map(url => new Request(url, {cache:"reload"})));
    await self.skipWaiting();
  })());
});
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith("flash-field-") && key !== CACHE) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET" || !event.request.url.startsWith(self.registration.scope)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    if (event.request.mode === "navigate") {
      try {
        const response = await fetch(event.request);
        if (response.ok) return response;
      } catch {}
      return await cache.match("./index.html") || Response.error();
    }
    return await cache.match(event.request) || fetch(event.request);
  })());
});

// Pitch Ready service worker.
// Pages are fetched from the network first, so a new version shows up straight
// away; the copies kept here are only for opening with no signal. The front page
// (/) is the landing page; every other page (/app, /join/<academy>, ...) is the app.
// Fonts, icons and pictures come from the cache and refresh in the background.
// Calls to the academy's database are never cached.
const CACHE = "pitch-ready-v6";
const SHELL = ["/app", "/manifest.webmanifest", "/icon-192.png", "/icon-512.png", "/apple-touch-icon.png",
  "/media/bolt-300.webp", "/media/logo.webp", "/media/app-coach.webp", "/media/app-family.webp"];

self.addEventListener("install", function (event) {
  event.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (event) {
  event.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener("fetch", function (event) {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  if (req.mode === "navigate" && url.origin === self.location.origin) {
    const key = url.pathname === "/" ? "/" : "/app";
    event.respondWith(fetch(req).then(function (res) {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(key, copy); }); }
      return res;
    }).catch(function () {
      return caches.match(key).then(function (hit) { return hit || caches.match("/app"); });
    }));
    return;
  }

  // videos stream in pieces and are private: never kept by this worker
  if (url.pathname.startsWith("/v/") || url.pathname.startsWith("/api/")) return;
  const cacheable = url.origin === self.location.origin || url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com";
  if (!cacheable) return;
  event.respondWith(caches.match(req).then(function (hit) {
    const fresh = fetch(req).then(function (res) {
      if (res.ok || res.type === "opaque") { const copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); }
      return res;
    }).catch(function () { return hit; });
    return hit || fresh;
  }));
});

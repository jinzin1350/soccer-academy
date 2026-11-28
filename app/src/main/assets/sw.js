// Pitch Ready service worker.
// The page itself is fetched from the network first, so a new version shows up
// straight away; the copy kept here is only for opening the app with no signal.
// Fonts and icons are served from the cache and refreshed in the background.
// Calls to the academy's database are never cached.
const CACHE = "pitch-ready-v1";
const SHELL = ["/", "/manifest.webmanifest", "/icon-192.png", "/icon-512.png", "/apple-touch-icon.png"];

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

  // every page of the app is the same file: /, /join/<academy>, ...
  if (req.mode === "navigate" && url.origin === self.location.origin) {
    event.respondWith(fetch(req).then(function (res) {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(function (c) { c.put("/", copy); }); }
      return res;
    }).catch(function () { return caches.match("/"); }));
    return;
  }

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

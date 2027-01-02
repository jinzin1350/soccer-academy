// Pitch Ready service worker.
// Pages are fetched from the network first, so a new version shows up straight
// away; the copies kept here are only for opening with no signal. The front page
// (/) is the landing page; every other page (/app, /join/<academy>, ...) is the app.
// Fonts, icons and pictures come from the cache and refresh in the background.
// Calls to the academy's database are never cached.
const CACHE = "pitch-ready-v13";
// "/a/<academy>/" when this copy runs as one academy's own worker, "" for the site's
const ACADEMY = (new URL(self.registration.scope).pathname.match(/^\/a\/[a-z0-9-]+\/$/i) || [""])[0];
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
  // the games open in a frame and stream their lesson clips: left to the network
  if (url.pathname.startsWith("/game/") || url.pathname.startsWith("/audio/")) return;

  if (req.mode === "navigate" && url.origin === self.location.origin) {
    // the free games, the blog and the other public pages are ordinary web pages: never kept as "the app"
    if (/^\/(play|learn|blog|manual|soccer|swim|basketball|karate|baseball|flag-football|hockey|news|players|world-cup|awards)(\/|$)/.test(url.pathname)) return;
    // each academy's app keeps its own copy (its own name, icon and colours), the rest share /app
    const own = url.pathname.match(/^\/a\/[a-z0-9-]+\//i);
    const key = url.pathname === "/" ? "/" : own ? own[0] : "/app";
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

// ---- push notifications: reminders for families, news for coaches
// Each message also reports back what happened on the phone (received, shown, or the error),
// so a message that arrives but doesn't show can be looked into.
self.addEventListener("push", function (event) {
  event.waitUntil((async function () {
    let d = {}, stage = "shown";
    try { d = event.data ? event.data.json() : {}; } catch (e) { d = { body: event.data ? event.data.text() : "" }; stage = "shown_text"; }
    try {
      await self.registration.showNotification(d.title || "Kickademy", {
        body: d.body || "",
        icon: ACADEMY ? ACADEMY + "icon-192.png" : "/icon-192.png",
        badge: "/badge-96.png",
        tag: d.tag || undefined,
        renotify: !!d.tag,
        data: { url: d.url || "/app" }
      });
    } catch (e) {
      stage = "error: " + (e && e.message || e);
      try { await self.registration.showNotification(d.title || "Kickademy", { body: d.body || "" }); stage += " (plain one shown)"; } catch (e2) { /* nothing more to try */ }
    }
    try {
      const sub = await self.registration.pushManager.getSubscription();
      let perm = "";
      try { perm = Notification.permission; } catch (e) { perm = "?"; }
      await fetch("/api/push/ack", { method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ endpoint: sub ? sub.endpoint : "", stage: stage, tag: d.tag || "", perm: perm }) });
    } catch (e) { /* the report is a bonus */ }
  })());
});

// a tap opens the page it points to, in the app if it is already open
self.addEventListener("notificationclick", function (event) {
  event.notification.close();
  const target = new URL((event.notification.data && event.notification.data.url) || "/app", self.location.origin).href;
  event.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (list) {
    // two academies can be installed side by side: a tap opens the academy's own app, never
    // turns the other academy's window into this one
    const home = (new URL(target).pathname.match(/^\/a\/[a-z0-9-]+\//i) || [""])[0];
    for (const c of list) {
      const at = new URL(c.url);
      if (at.origin === self.location.origin && "navigate" in c && (!home || at.pathname.indexOf(home) === 0)) {
        return c.navigate(target).then(function (w) { return (w || c).focus(); }).catch(function () { return self.clients.openWindow(target); });
      }
    }
    return self.clients.openWindow(target);
  }));
});

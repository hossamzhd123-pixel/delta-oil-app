// App-shell cache only. Firestore/Auth traffic (googleapis, firestore, securetoken)
// always goes to the network; the Firestore SDK handles its own offline queue.
const SHELL = "delta-oil-courier-final-r22intake";
const ASSETS = ["./", "index.html", "adapter.js?v=r22intake", "shellapp.js?v=r22intake", "config.js", "manifest.webmanifest",
  "../12-icon-192.png", "../13-icon-512.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(SHELL).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.indexOf("delta-oil-courier-final-") === 0 && k !== SHELL).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (url.hostname.endsWith("googleapis.com") || url.hostname.endsWith("firebaseio.com")) return; // network
  if (e.request.mode === "navigate") {
    e.respondWith(fetch(e.request).catch(() => caches.match("index.html")));
    return;
  }
  // network-first for same-origin files so a new deploy is never masked by a stale cache
  // (the repo-root worker also covers this path; this scope is more specific and wins once installed).
  e.respondWith(fetch(e.request).then((res) => {
    if (res && res.ok && url.origin === location.origin) { const copy = res.clone(); caches.open(SHELL).then((c) => c.put(e.request, copy)); }
    return res;
  }).catch(() => caches.match(e.request)));
});

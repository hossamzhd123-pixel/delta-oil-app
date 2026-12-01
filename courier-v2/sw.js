// App-shell cache only. Firestore/Auth traffic (googleapis, firestore, securetoken)
// always goes to the network; the Firestore SDK handles its own offline queue.
const SHELL = "delta-oil-courier-v2";
const ASSETS = ["./", "index.html", "adapter.js", "shell.js", "config.js", "manifest.webmanifest",
  "../12-icon-192.png", "../13-icon-512.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(SHELL).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== SHELL).map((k) => caches.delete(k))))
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
  e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request)));
});

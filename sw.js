const VERSION = "20261208e";

self.addEventListener("install", event => {
  self.skipWaiting();
});

self.addEventListener("message", event => {
  if (event.data === "skip") self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  const html = req.mode === "navigate" || (req.headers.get("accept") || "").includes("text/html");
  const vital = html || /(?:index\.html|sw\.js|manifest\.json)(?:\?|$)/.test(req.url);
  if (!vital) return;
  event.respondWith(fetch(new Request(req, { cache: "no-store" })).catch(() => fetch(req)));
});

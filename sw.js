const scope = new URL(self.registration.scope);
const prefix = `toddler-paint:${scope.pathname}:`;
const cacheName = prefix + "v1";
const appFiles = [
  "./", "./index.html", "./manifest.webmanifest",
  "./icons/paint-192.png", "./icons/paint-512.png"
];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(cacheName).then(cache =>
    cache.addAll(appFiles.map(path => new Request(new URL(path, scope), { cache: "reload" })))
  ));
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(prefix) && key !== cacheName)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET" || url.origin !== scope.origin ||
      !url.pathname.startsWith(scope.pathname)) return;

  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    const cached = await cache.match(event.request, { ignoreSearch: true });
    if (cached) return cached;
    if (event.request.mode === "navigate") return await cache.match(scope) || fetch(event.request);
    return fetch(event.request);
  })());
});

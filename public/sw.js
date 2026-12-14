// Carriage app shell: installable and writable offline (research idea 6).
// Drafts already live in this browser's storage; this worker only keeps the
// app's own files so it opens without a connection. Topics (topics.json) and
// Query's reading stay online-only: they are never cached here, so offline
// topics fall back to the curated Evergreen desk and Query says it needs a
// connection.
const CACHE = 'carriage-shell-v3';
const scope = new URL(self.registration.scope);
const SHELL = ['./', 'manifest.webmanifest', 'favicon.svg', 'icons/icon-192.png', 'sounds/typewriter-strikes.wav', 'sounds/typewriter-return.wav'].map(p => new URL(p, scope).href);
const ONLINE_ONLY = /\/topics\.json$|\/api\//;

self.addEventListener('install', event => {
  // The shell, the sounds and every built file (precache.json, written by the
  // build), so views never opened online still work offline.
  event.waitUntil((async () => {
    const built = await fetch(new URL('precache.json', scope), { cache: 'no-cache' }).then(r => r.ok ? r.json() : []).catch(() => []);
    const cache = await caches.open(CACHE);
    await cache.addAll([...SHELL, ...built.filter(f => f !== 'index.html' && f !== 'precache.json').map(f => new URL(f, scope).href)]);
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('carriage-shell-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== scope.origin || !url.href.startsWith(scope.href) || ONLINE_ONLY.test(url.pathname)) return;
  if (request.mode === 'navigate') {
    // Network first, so a new version arrives as soon as it's online.
    event.respondWith(fetch(request).then(response => {
      if (response.ok) caches.open(CACHE).then(cache => cache.put(new URL('./', scope).href, response.clone()));
      return response;
    }).catch(() => caches.match(new URL('./', scope).href, { ignoreVary: true })));
    return;
  }
  // Hashed build files, sounds, textures and icons: cache first, filled as used.
  // ignoreVary: module scripts are requested with an Origin header, and a
  // server's Vary: Origin would otherwise miss files cached at install.
  event.respondWith(caches.match(request, { ignoreVary: true }).then(hit => hit || fetch(request).then(response => {
    if (response.ok && response.type === 'basic') { const copy = response.clone(); caches.open(CACHE).then(cache => cache.put(request, copy)); }
    return response;
  })));
});

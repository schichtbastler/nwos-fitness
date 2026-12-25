const VERSION = '{{VERSION}}';
const CACHE_NAME = 'fitness-planer-v' + VERSION + '-{{PRUEFSUMME}}';
const CORE_ASSETS = [
  './',
  './index.html',
  './three.min.js',
  './lebensmittel.json',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS.map((u) => new Request(u, { cache: 'reload' }))))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k.startsWith('fitness-planer-') && k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Die App fragt, welche Version bereitliegt
self.addEventListener('message', (event) => {
  if (event.data === 'version' && event.ports[0]) event.ports[0].postMessage(VERSION);
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const isNav = req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('.html');

  if (isNav) {
    // Network-First with 2.5s timeout so weak basement-gym signal falls back instantly to cache
    event.respondWith(
      new Promise((resolve) => {
        let settled = false;
        const timer = setTimeout(() => {
          if (settled) return;
          caches.match(req).then((c) => c || caches.match('./index.html')).then((hit) => {
            if (hit && !settled) { settled = true; resolve(hit); }
          });
        }, 2500);

        // no-cache: beim Server nachfragen, sonst liefert der Browser bis zu 10 Minuten lang die alte Seite
        fetch(new Request(req, { cache: 'no-cache' })).then((res) => {
          clearTimeout(timer);
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          if (!settled) { settled = true; resolve(res); }
        }).catch(() => {
          clearTimeout(timer);
          if (!settled) {
            settled = true;
            caches.match(req).then((c) => resolve(c || caches.match('./index.html')));
          }
        });
      })
    );
    return;
  }

  // Static assets (three.min.js, icons, manifest): Cache-First with background refresh
  event.respondWith(
    caches.match(req).then((cached) => {
      const netFetch = fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        }
        return res;
      }).catch(() => cached);
      return cached || netFetch;
    })
  );
});

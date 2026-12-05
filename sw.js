// Lernano – Offline-Speicher und Updates. Version wird vom Build-Skript gesetzt.
const CACHE = 'lernano-v18';
const ASSETS = ['./', 'index.html', 'art.js', 'scene.js', 'topics.js', 'topics2.js', 'mathgen.js', 'room.js', 'land-stadt.jpg', 'land-dschungel.jpg', 'land-wueste.jpg', 'look-o1.webp', 'look-o2.webp', 'look-o3.webp', 'mary.png', 'alpstein.jpg', 'manifest.webmanifest', 'pet-koala-body.webp', 'pet-koala-head.webp', 'pet-koala-lid0.webp', 'pet-koala-lid1.webp', 'pet-panther-body.webp', 'pet-panther-head.webp', 'pet-panther-lid0.webp', 'pet-panther-lid1.webp', 'pet-panther-tail.webp', 'pet-cat-body.webp', 'pet-cat-head.webp', 'pet-cat-lid0.webp', 'pet-cat-lid1.webp', 'pet-cat-tail.webp', 'pet-dog-body.webp', 'pet-dog-head.webp', 'pet-dog-lid0.webp', 'pet-dog-lid1.webp', 'pet-dog-tail.webp',
  'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // immer frisch vom Server holen, nicht aus dem Browser-Zwischenspeicher
    await cache.addAll(ASSETS.map(u => new Request(u, {cache: 'reload'})));
    // Wechsel von alten Versionen ohne Update-Knopf: sofort übernehmen
    const keys = await caches.keys();
    if (keys.some(k => /^lernano-v[123]$/.test(k))) self.skipWaiting();
  })());
});
self.addEventListener('message', e => {
  if (e.data === 'skipWaiting') self.skipWaiting();
  if (e.data && e.data.type === 'version' && e.ports && e.ports[0]) e.ports[0].postMessage(CACHE);
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const isFont = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (url.origin !== location.origin && !isFont) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const key = req.mode === 'navigate' ? 'index.html' : req;
    const hit = await cache.match(key, {ignoreSearch: true});
    if (hit) return hit;
    try {
      const res = await fetch(req);
      if (res && (res.ok || res.type === 'opaque') && isFont) cache.put(req, res.clone());
      return res;
    } catch (err) {
      return (await cache.match('index.html')) || Response.error();
    }
  })());
});

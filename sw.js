// Önce ağ, olmazsa önbellek: internet varken hep güncel, yokken son sürüm açılır.
// Dosya eklersen FILES listesine de ekle; listeyi değiştirince CACHE adını artır.
const CACHE = 'pilotluk-2';
const FILES = ['./', 'index.html', 'app.css', 'manifest.webmanifest',
  'js/content-en.js', 'js/content-vocab2.js', 'js/content-exam1.js', 'js/content-exam2.js', 'js/content-math.js', 'js/content-phys.js', 'js/core.js', 'js/drills.js', 'js/english.js', 'js/views.js', 'js/pwa.js',
  'fonts/overpass-latin-400-normal.woff2', 'fonts/overpass-latin-700-normal.woff2', 'fonts/overpass-latin-ext-400-normal.woff2', 'fonts/overpass-latin-ext-700-normal.woff2', 'fonts/b612-mono-latin-400-normal.woff2', 'fonts/b612-mono-latin-700-normal.woff2',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));

// Yalnızca bu uygulamanın eski önbellekleri silinir; aynı alan adındaki başka projelere dokunulmaz.
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('pilotluk-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || !r.url.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const saved = await cache.match(r, { ignoreSearch: true }) || (r.mode === 'navigate' ? await cache.match('./') : undefined);
    const net = fetch(r, { cache: 'no-cache' }).then(res => { if (res.ok) cache.put(r, res.clone()); return res; });
    if (!saved) return net;
    net.catch(() => {});
    // Zayıf bağlantıda en çok 2,5 saniye bekle
    return Promise.race([net.then(res => res.ok ? res : saved), new Promise(ok => setTimeout(ok, 2500, saved))]).catch(() => saved);
  })());
});

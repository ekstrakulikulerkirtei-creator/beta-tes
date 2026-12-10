/* Service worker Keuangan Wirausaha KIR TEI.
   - Halaman utama: jaringan dulu (supaya pembaruan langsung terlihat), cadangan dari cache bila offline.
   - Ikon dan manifest: cache.
   - Permintaan ke Google Apps Script (data keuangan) TIDAK pernah disimpan atau dicegat. */
const CACHE = 'kas-wirausaha-v3.12.0';
const INTI = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(INTI)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== self.location.origin) return; // data Google Script dibiarkan lewat
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r).then((res) => { const salin = res.clone(); caches.open(CACHE).then((c) => c.put('./index.html', salin)); return res; })
      .catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(r).then((hit) => hit || fetch(r).then((res) => {
    if (res.ok) { const salin = res.clone(); caches.open(CACHE).then((c) => c.put(r, salin)); }
    return res;
  })));
});

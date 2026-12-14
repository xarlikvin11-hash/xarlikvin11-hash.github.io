// Кэш оболочки приложения: Lyrqon открывается мгновенно, даже при плохом интернете
const V = 'lyrix-v13';
const SHELL = ['./', 'index.html', 'app.js?v=13', 'manifest.webmanifest', 'logo.png?v=13', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png',
  'fonts/unbounded-latin-wght-normal.woff2', 'fonts/unbounded-cyrillic-wght-normal.woff2', 'fonts/manrope-latin-wght-normal.woff2', 'fonts/manrope-cyrillic-wght-normal.woff2'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(V).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin || e.request.method !== 'GET') return;
  // свежая версия из сети, при отсутствии сети — из кэша
  e.respondWith(fetch(e.request, { cache: 'no-store' }).then((r) => { const cp = r.clone(); caches.open(V).then((c) => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request).then((r) => r || caches.match('index.html'))));
});

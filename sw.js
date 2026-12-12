/* Nutrio service worker: keeps the app working offline. Bump CACHE and V when files change.
   The page itself comes from the network first, so an update shows on the next open.
   Files are matched by their exact address (with ?v=), so a new page never gets an old app.js. */
const CACHE = 'nutrio-v2.4.2', V = '?v=2.4.2';
const FILES = ['./', './index.html', './styles.css' + V, './app.js' + V, './manifest.webmanifest',
  './icon-180.png' + V, './icon-192.png' + V, './icon-512.png' + V, './icon-512-maskable.png' + V, './favicon-32.png' + V];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r, { cache: 'no-cache' }).then(res => { if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put('./index.html', copy)); } return res; })
      .catch(() => caches.match('./index.html').then(h => h || caches.match('./'))));
    return;
  }
  e.respondWith(caches.match(r).then(hit => hit || fetch(r, { cache: 'no-cache' }).then(res => {
    if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(r, copy)); } return res; })));
});

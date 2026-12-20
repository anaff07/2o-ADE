/* Copia sin conexión de la libreta (solo cuando se abre fuera de Claude). */
const V = 'libreta-v2';
const FILES = [
  './',
  "./app.js",
  "./data/dpo/d1.js",
  "./data/dpo/d2.js",
  "./data/dpo/d3.js",
  "./data/dpo/d4.js",
  "./data/dpo/d5.js",
  "./data/dpo/d6.js",
  "./data/dpo/d7.js",
  "./data/dpo/d8.js",
  "./data/dpo/d9.js",
  "./data/em/w1.js",
  "./data/em/w2.js",
  "./data/em/w3.js",
  "./data/em/w4.js",
  "./data/em/w5.js",
  "./data/em/w6.js",
  "./data/em/w7.js",
  "./data/figs.js",
  "./data/macro/m1.js",
  "./data/macro/m2.js",
  "./data/macro/m3.js",
  "./data/macro/m4.js",
  "./data/macro/m5.js",
  "./data/macro/m6.js",
  "./data/mee/e1.js",
  "./data/mee/e10.js",
  "./data/mee/e11.js",
  "./data/mee/e2.js",
  "./data/mee/e3.js",
  "./data/mee/e4.js",
  "./data/mee/e5.js",
  "./data/mee/e6.js",
  "./data/mee/e7.js",
  "./data/mee/e8.js",
  "./data/mee/e9.js",
  "./data/pgc.js",
  "./data/t1.js",
  "./data/t2.js",
  "./data/t3.js",
  "./data/t4.js",
  "./data/t5.js",
  "./data/t6.js",
  "./icons/icon-180.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./index.html",
  "./manifest.webmanifest",
  "./styles.css",
];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
/* primero la red (para recibir las actualizaciones); sin conexión, la copia guardada */
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok && new URL(e.request.url).origin === location.origin) { const cp = r.clone(); caches.open(V).then(c => c.put(e.request, cp)); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./index.html'))));
});

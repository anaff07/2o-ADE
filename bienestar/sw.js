/* Copia sin conexión. Cambia V al publicar una versión nueva. */
const V = 'bienestar-v5', BASE = ['./', 'index.html', 'styles.css', 'app.js', 'manifest.webmanifest', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', ...['ingredientes', 'recetas-baja', 'recetas-alta', 'normales-baja', 'normales-alta', 'menus', 'suplementos', 'alimentos', 'deporte', 'siluetas'].map(x => `data/${x}.js`), ...['serif-latin-400-normal', 'serif-latin-400-italic', 'sans-latin-400-normal', 'sans-latin-600-normal'].map(x => `fonts/instrument-${x}.woff2`), ...['nutricion', 'deporte', 'rutinas', 'suplementos', 'compra', 'recetas', 'menus', 'alimentos', 'normales', 'fodmap', 'correr', 'dia1', 'dia2', 'dia3', 'cuando', 'progreso', 'risa'].map(x => `sec/${x}.webp`)];
const N = { LD: 10, LS: 5, LC: 30, LN: 30, LX: 20, HD: 10, HS: 5, HC: 30, HN: 30 }, IMG = Object.entries(N).flatMap(([s, n]) => [[s, n], ['N' + s, n]]).flatMap(([s, n]) => Array.from({ length: n }, (_, i) => `img/${s}${String(i + 1).padStart(2, '0')}.webp`));
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(BASE)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('bienestar-') && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim()).then(() => { caches.open(V).then(c => IMG.forEach(u => c.add(u).catch(() => {}))); })));
/* Red primero para el código; copia primero para las imágenes */
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const red = () => fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(V).then(c => c.put(e.request, k)); } return r; });
  e.respondWith(u.pathname.includes('/img/') ? caches.match(e.request).then(r => r || red()) : red().catch(() => caches.match(e.request, { ignoreSearch: true })));
});

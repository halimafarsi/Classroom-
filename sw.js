// Garde le site disponible hors ligne une fois ouvert une première fois.
const CACHE = 'tableau-classe-v22';
const FICHIERS = ['./', './index.html', './manifest.webmanifest', './icon.svg', './lib/peerjs.min.js', './lib/qrcode.js', './exemple/estacion1.jpg', './exemple/estacion2.jpg', './exemple/estacion3.jpg', './firebase-config.js', './lib/firebase-app-compat.js', './lib/firebase-auth-compat.js', './lib/firebase-database-compat.js', './fonts/fredoka-latin-wght-normal.woff2', './fonts/nunito-latin-wght-normal.woff2', './fonts/nunito-latin-wght-italic.woff2'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(r => { const copie = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copie)); return r; })
      .catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
  );
});

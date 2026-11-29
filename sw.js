/* Chemipad · service worker v1 */
const CACHE = 'chemipad-v4';
const BASE = ['./', './index.html', './juegos.js', './idiomas.js', './manifest.webmanifest',
  './img/vera.jpg', './img/numi.jpg', './img/cromi.jpg', './img/lira.jpg', './img/brini.jpg',
  './img/ami.jpg', './img/inti.jpg', './img/nati.jpg', './img/coni.jpg', './img/grupo.jpg',
  './img/chema-1.png', './img/chema-2.png', './img/jamjam.jpg', './img/chematron.jpg',
  './img/icon-192.png', './img/icon-512.png', './img/angly.jpg', './img/frenchi.jpg', './img/nihao.jpg',
  './img/sprites/inti-01.jpg', './img/sprites/inti-06.jpg', './img/sprites/inti-13.jpg',
  './img/sprites/angly-16.jpg', './img/sprites/frenchi-12.jpg', './img/sprites/nihao-08.jpg',
  './img/sprites/numi-06.jpg', './img/sprites/brini-04.jpg', './img/sprites/frenchi-11.jpg',
  './img/sprites/brini-12.jpg', './img/sprites/coni-04.jpg', './img/sprites/cromi-05.jpg', './img/oasis-albatros.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if(e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request).then(res => {
    const copia = res.clone();
    if(new URL(e.request.url).origin === location.origin) caches.open(CACHE).then(c => c.put(e.request, copia));
    return res;
  }).catch(() => caches.match('./index.html'))));
});

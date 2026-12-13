const CACHE_NAME = 'granboard-liga-v8';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.jpg',
  './icon-512.jpg',
  './Bull-laut.wav',
  './Bull-lauter.wav',
  './Bull.wav',
  './Doppel-lauter.wav',
  './Einfach-pip.wav',
  './Gewonnen.wav',
  './Trippel-pip.wav',
  './Trippel17-lauter.wav',
  './Trippel18-lauter.wav',
  './Trippel19-lauter.wav',
  './Trippel20-lauter.wav',
  './Vorbei.wav',
  './spielerwechsel.wav',
  './überworfen.wav'
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME) {
            return caches.delete(cache);
          }
        })
      );
    })
  );
  return self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      return cachedResponse || fetch(event.request);
    })
  );
});

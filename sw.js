const CACHE_NAME = 'cografya-11-atlas-v4';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './manifest.webmanifest',
  './js/icons.js',
  './js/data-units-1-3.js',
  './js/data-units-4-5.js',
  './js/data-units-6-7.js',
  './js/data-exams-u1.js',
  './js/data-exams-u2.js',
  './js/data-exams-u3.js',
  './js/data-exams-u4.js',
  './js/data-exams-u5.js',
  './js/data-exams-u6.js',
  './js/data-exams-u7.js',
  './js/data-exams.js',
  './js/labs.js',
  './js/homework.js',
  './js/print-center.js',
  './js/mock-exam.js',
  './js/whiteboard.js',
  './js/book.js',
  './js/zoom.js',
  './js/reinforce.js',
  './js/app.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
  './icons/desktop-icon-256.png',
  './images/unit1.jpg',
  './images/unit2.jpg',
  './images/unit3.jpg',
  './images/unit4.jpg',
  './images/unit5.jpg',
  './images/unit6.jpg',
  './images/unit7.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const reqUrl = new URL(event.request.url);
  if (reqUrl.origin !== self.location.origin) return;

  const isAppCode =
    event.request.mode === 'navigate' ||
    /\.(html|js|css)$/i.test(reqUrl.pathname);

  if (isAppCode) {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          if (response && response.status === 200 && response.type === 'basic') {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      });
    })
  );
});

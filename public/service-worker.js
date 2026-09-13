const cacheName = 'EvanPortfolio-v3';

const cachedFiles = [
  '/',
  '/contact',
  '/projects',
  '/add-project',
  '/site.webmanifest',
  '/styles.css',
  '/script.js',
  '/installPrompt.js',
  '/sanitize.js',
  '/tv4.min.js',
  '/generateCSRFToken.js',
  '/validationMethods.js',
  '/notify.js',
  '/NewPFP-Photoroom.png',
  '/projects.json',
  '/apple-touch-icon.png',
  '/favicon-96x96.png',
  '/favicon.ico',
  '/favicon.svg',
  '/web-app-manifest-192x192.png',
  '/web-app-manifest-512x512.png',
  '/Check_icon.png',
];

const cacheFilesIndividually = async (cache, files) => {
  for (const file of files) {
    try {
      await cache.add(file);
    } catch (error) {
      console.error(`Failed to cache: ${file}`, error);
    }
  }
};

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(cacheName)
      .then((cache) => cacheFilesIndividually(cache, cachedFiles))
      .then(() => self.skipWaiting())
      .catch((err) => console.log('Cache Failed:', err))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keyList) => {
      return Promise.all(
        keyList.map((key) => {
          if (key !== cacheName) {
            return caches.delete(key);
          }
          return null;
        })
      );
    })
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') {
    return;
  }

  const url = new URL(event.request.url);

  if (url.origin !== self.location.origin) {
    return;
  }

  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          const cloned = response.clone();
          caches.open(cacheName).then((cache) => cache.put(event.request, cloned));
          return response;
        })
        .catch(() => caches.match('/') || caches.match('/index.html'))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((response) => {
      if (response) {
        return response;
      }

      return fetch(event.request)
        .then((networkResponse) => {
          const responseClone = networkResponse.clone();
          caches.open(cacheName).then((cache) => cache.put(event.request, responseClone));
          return networkResponse;
        })
        .catch(() => caches.match('/'));
    })
  );
});

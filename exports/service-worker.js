const cacheName = 'CSv8';

// Cache the browser-side app shell only. EJS templates are rendered by Express,
// so they are not served directly by the service worker.
const cachedFiles = [
  '/',
  '/icons/site.webmanifest',
  '/styles/styles.css',
  '/exports/script.js',
  '/exports/sanitize.js',
  '/exports/notify.js',
  '/exports/installPrompt.js',
  '/exports/generateCSRFToken.js',
  '/exports/validationMethods.js',
  '/exports/tv4.min.js',
  '/components/FunFact/Fun-Fact-Component.js',
  '/exports/FunFactFetch.js',
  '/exports/projectFactory.js',
  '/exports/projectClass.js',
  '/icons/favicon-96x96.png',
  '/icons/apple-touch-icon.png',
  '/icons/web-app-manifest-192x192.png',
  '/icons/web-app-manifest-512x512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(cacheName)
      .then(async (cache) => {
        console.log('Caching app shell...');

        await Promise.all(
          cachedFiles.map(async (file) => {
            try {
              await cache.add(new Request(file, { cache: 'reload' }));
              console.log(`Cached successfully: ${file}`);
            } catch (error) {
              console.warn(`Failed to cache: ${file}`, error);
            }
          })
        );
      })
      .then(() => {
        console.log('Service worker installed');
        return self.skipWaiting();
      })
      .catch((err) => {
        console.error('Cache failed:', err);
      })
  );
});

self.addEventListener('activate', (event) => {
  console.log('Service worker activated');
  event.waitUntil(
    caches.keys().then((keyList) => {
      return Promise.all(
        keyList.map((key) => {
          if (key !== cacheName) {
            console.log('Deleting old cache:', key);
            return caches.delete(key);
          }
          return null;
        })
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;

  if (request.method !== 'GET') {
    return;
  }

  const url = new URL(request.url);

  // Ignore requests to other origins.
  if (url.origin !== self.location.origin) {
    return;
  }

  // Handle browser navigation requests (home, contact, projects, etc.).
  // Express still renders these EJS pages on the server; the service worker only
  // provides a cache/network fallback for navigation requests.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(cacheName).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => {
          return caches.match('/').then((cachedResponse) => {
            if (cachedResponse) {
              return cachedResponse;
            }
            return Response.error();
          });
        })
    );
    return;
  }

  // Cache-first for static assets such as JS, CSS, images, and manifest files.
  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }

      return fetch(request).then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200) {
          const responseClone = networkResponse.clone();
          caches.open(cacheName).then((cache) => cache.put(request, responseClone));
        }
        return networkResponse;
      }).catch(() => {
        return caches.match('/');
      });
    })
  );
});
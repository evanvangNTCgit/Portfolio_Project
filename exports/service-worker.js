const cacheName = 'CSv9';

// Cache the browser-side app shell only. EJS templates are rendered by Express,
// so they are not served directly by the service worker.
const cachedFiles = [
  '/',
  '/views/dist/home.dist.css',
  '/views/dist/home.bundle.js',
  '/views/dist/addProj.bundle.js',
  '/views/dist/contactRegEx.bundle.js',
  '/views/dist/filterProj.bundle.js',
  '/icons/site.webmanifest',
  '/icons/favicon-96x96.png',
  '/icons/apple-touch-icon.png',
  '/icons/web-app-manifest-192x192.png',
  '/icons/web-app-manifest-512x512.png',
  '/icons/NewPFP-Photoroom.png',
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

self.addEventListener("fetch", (event) => {
  const { request } = event;

  // Only handle GET requests.
  if (request.method !== "GET") {
    return;
  }

  const url = new URL(request.url);

  // Ignore requests to other origins.
  if (url.origin !== self.location.origin) {
    return;
  }

  // Network-first for EJS pages rendered by Express.
  if (request.mode === "navigate") {
    event.respondWith(
      (async () => {
        try {
          const response = await fetch(request);

          if (response.ok) {
            const cache = await caches.open(cacheName);
            await cache.put(request, response.clone());
          }

          return response;
        } catch {
          // First, try the exact page that was requested.
          const cachedPage = await caches.match(request);

          if (cachedPage) {
            return cachedPage;
          }

          // If that page isn't cached, try the homepage.
          const cachedHome = await caches.match("/");

          if (cachedHome) {
            return cachedHome;
          }

          return Response.error();
        }
      })()
    );

    return;
  }

  // Cache-first for static assets.
  event.respondWith(
    (async () => {
      const cachedResponse = await caches.match(request);

      if (cachedResponse) {
        return cachedResponse;
      }

      try {
        const response = await fetch(request);

        if (response.ok) {
          const cache = await caches.open(cacheName);
          await cache.put(request, response.clone());
        }

        return response;
      } catch {
        // Don't return HTML for a missing CSS or JS file.
        return Response.error();
      }
    })()
  );
});
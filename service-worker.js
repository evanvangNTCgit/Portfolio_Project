let cacheName = 'CSv3';

// Files to cache.
const cachedFiles = [
  '/',
  '/site.webmanifest',
  '/index.html',
  '/styles.css',
  '/addProjectForm.html',
  '/addProjectForm.js',
  '/contactForm.html',
  '/contactForm.js',
  '/generateCSRFToken.js',
  '/NewPFP-Photoroom.png',
  '/projects.json',
  '/projectsList.html',
  '/projectsList.js',
  '/sanitize.js',
  '/script.js',
  '/server.js',
  '/tv4.min.js',
  '/installPrompt.js',
  '/validationMethods.js',
  '/notify.js',
  '/apple-touch-icon.png',
  '/favicon-96x96.png',
  '/favicon.ico',
  '/favicon.svg',
  '/web-app-manifest-192x192.png',
  '/web-app-manifest-512x512.png',
  '/Check_icon.png',
  '/exports/FunFactFetch.js',
  '/exports/projectFactory.js',
  '/exports/projectClass.js',
  '/components/FunFact/Fun-Fact-Component.js',
]

// Justice Code
// Lets me see the individual files that failed to cache.
// Function to cache files one by one and log results.
const cacheFilesIndividually = async (cache, files) => {
  for (const file of files) {
    try {
      await cache.add(file);
      console.log(`Cached successfully: ${file}`);
    } catch (error) {
      console.error(`Failed to cache: ${file}`, error);
    }
  }
};

// Install service worker and cahe files.
self.addEventListener('install', (event) => {
  event.waitUntil(
    // Open the cache
    caches
      .open(cacheName)
      .then((cache) => {
        console.log('Caching Files...');
        // Now all the files get cached.
        // return cache.addAll(cachedFiles);
        cacheFilesIndividually(cache, cachedFiles);
      })
      .then(() => {
        // Now force the service worker to activate.
        console.log('All files should be cached service worker installed');
        // self.skipWaiting();
      })
      .catch((err) => {
        console.log('Cache Failed:', err);
      })
  );
});

self.addEventListener('activate', (event) => {
  console.log('Service worker is activated');
  event.waitUntil(
    // Get all the cache keys or cache names
    // Then delete the old ones.
    caches.keys().then((keyList) => {
      return Promise.all(
        keyList.map((key) => {
          if (key !== cacheName) {
            console.log('Deleting old cache:', key);
            return caches.delete(key);
          }
        })
      );
    })
  );
});


// Now to handle for when service worker fetches files.
self.addEventListener('fetch', (event) => {
  // console.log('Fetched for', event.request.url);
  console.log('Fetching', event.request.url);
  event.respondWith(
    // Match the request to a cached file.
    caches.match(event.request).then((response) => {
      // Return for if we have the file/request cached other wise try to go through the network.
      return response || fetch(event.request)
    })
      .catch((err) => {
        console.log('A fetch has failed', err);
      })
  );
});
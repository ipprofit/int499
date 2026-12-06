const CACHE_Name = 'streamlist-v1";
const ASSETS_TO_CACHE = [
  '/',
  '/manifest.json',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  ];

self.addEventListener('instal', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE)
    })
    );
    self.skipWaiting();//Start immediately 
});

//Starts - cleans up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.key().then((cacheNames) => {
      return Promise.all(
        caheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name))
        );
    })
  );
  self.clients.claim();
});

//Fetch- cache-first for same-origin, networkfirst for API 
self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

//Only handle same-origin request 
if (url.origin !== location.origin) 
  return;
}

//API / dynamic data - network first, falls back to cache
if (url.pathname.startsWith('/api/")) {
  event.resondWith(
    fetch(request)
    .then((response) => {
      const clone = response.clone();
      caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
      return response; 
    })
    .catch(() => caches.match(request))
  );
  return; 
}

// Static assets & app shell - cache first 
event.resondWith(
  caches.match(request).then((cached) => {
    return (
      cache || 
      fetch(request).then((response) => {
        //Cache successful 
        if (response && resonse.status === 200) { 
          const clone = respose.clone();
          caches.open(CACHE_NAME).then((cache) => cache.pit(request, clone));
        }
        return response;
      })
    );
  })
);
});

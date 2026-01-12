const CACHE_NAME = "academic-test-platform-v1"
const urlsToCache = ["/", "/offline", "/manifest.json"]

// INSTALL
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(urlsToCache)
    })
  )
  self.skipWaiting()
})

// FETCH
self.addEventListener("fetch", (event) => {
  const { request } = event

  // ❌ Ignore non-GET requests (POST, PUT, DELETE)
  if (request.method !== "GET") {
    return
  }

  // ❌ Never cache API calls
  if (request.url.includes("/api/")) {
    return
  }

  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse
      }

      return fetch(request)
        .then((networkResponse) => {
          if (
            !networkResponse ||
            networkResponse.status !== 200 ||
            networkResponse.type !== "basic"
          ) {
            return networkResponse
          }

          const responseToCache = networkResponse.clone()

          caches.open(CACHE_NAME).then((cache) => {
            cache.put(request, responseToCache)
          })

          return networkResponse
        })
        .catch(() => caches.match("/offline"))
    })
  )
})

// ACTIVATE
self.addEventListener("activate", (event) => {
  const whitelist = [CACHE_NAME]

  event.waitUntil(
    caches.keys().then((cacheNames) =>
      Promise.all(
        cacheNames.map((name) => {
          if (!whitelist.includes(name)) {
            return caches.delete(name)
          }
        })
      )
    )
  )

  self.clients.claim()
})

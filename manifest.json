const CACHE_NAME = 'aziza-beldi-v25';
const ASSETS = [
  './',
  './index.html',
  './manifest.json'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then(response => {
        const clone = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone)).catch(() => {});
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});

self.addEventListener('message', event => {
  const d = event.data || {};
  if (d.type === 'SHOW_CUSTOM_NOTIFICATION' || d.type === 'SHOW_REMEMBER_NOTIFICATION') {
    const title = d.title || '💌 تفكّرني — من راجلك';
    const body = d.body || 'حلّ التطبيق وطّل على راجلك راهو يتوحشك برشا 💕';
    self.registration.showNotification(title, {
      body,
      vibrate: [200, 100, 200, 100, 300],
      tag: d.tag || 'rajlek-msg-' + Date.now(),
      renotify: true
    });
  }
});

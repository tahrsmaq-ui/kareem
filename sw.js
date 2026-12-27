const CACHE_NAME = 'kareem-center-v1';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim());
});

self.addEventListener('fetch', (event) => {
  // نجلب البيانات دائماً من السيرفر أولاً عشان الأسعار والطلبات تكون محدثة لحظياً
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});

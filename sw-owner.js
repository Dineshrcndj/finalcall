const CACHE_NAME = 'support-owner-v1';

self.addEventListener('install', (event) => {
  console.log('Service Worker installing for owner console');
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  console.log('Service Worker activating for owner');
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Network-first for dynamic content
  event.respondWith(fetch(event.request));
});
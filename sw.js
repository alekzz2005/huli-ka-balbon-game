// Raise VERSION (here and in index.html) and add to changelog.json on every release
const VERSION = '2.8.2', APP = 'app-' + VERSION, LIBS = 'libs';
const FILES = ['./', 'index.html', 'manifest.json', 'icon.svg', 'icon-192.png', 'icon-512.png', 'unno-icon-192.png', 'changelog.json'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(APP).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== APP && k !== LIBS).map(k => caches.delete(k))))
      .then(() => clients.claim())
  );
});

self.addEventListener('message', e => {
  if (e.data === 'skip') self.skipWaiting();
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || (url.protocol !== 'http:' && url.protocol !== 'https:') || url.search.includes('fresh')) return;
  const own = url.origin === location.origin;
  e.respondWith(
    caches.match(e.request, { cacheName: own ? APP : LIBS }).then(hit => {
      if (hit) return hit;
      return fetch(e.request).then(res => {
        if (!own && (res.ok || res.type === 'opaque')) {
          const copy = res.clone();
          e.waitUntil(caches.open(LIBS).then(c => c.put(e.request, copy)));
        }
        return res;
      }).catch(err => {
        if (own && e.request.mode === 'navigate') {
          return caches.match('./', { cacheName: APP }).then(fallback => {
            if (fallback) return fallback;
            throw err;
          });
        }
        throw err;
      });
    })
  );
});

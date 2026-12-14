const CACHE = 'tapsafe-v10';
const ASSETS = ['./','./index.html','./css/style.css','./data/scams.js','./data/i18n.js','./js/app.js','./js/radar.js','./js/scene3d.js'];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  e.respondWith(fetch(e.request).then(r => {
    const copy = r.clone();
    caches.open(CACHE).then(c => c.put(e.request, copy)).catch(()=>{});
    return r;
  }).catch(() => caches.match(e.request)));
});
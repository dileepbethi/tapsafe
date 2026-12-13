const CACHE='tapsafe-v6';
const ASSETS=['./','./index.html','./css/style.css','./data/scams.js','./data/i18n.js','./js/app.js','./js/radar.js','./js/scene3d.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));

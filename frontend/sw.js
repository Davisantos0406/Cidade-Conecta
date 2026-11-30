const CACHE_NAME='cidade-conecta-v9-mobile';
const ASSETS=['./offline.html','./icon-192.png','./icon-512.png','./icon-192-maskable.png','./icon-512-maskable.png','./favicon.png','./marca-completa.png','./preview-mapa.jpg','./manifest.json'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('cidade-conecta-')&&k!==CACHE_NAME).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==self.location.origin||u.pathname.includes('/api/'))return;if(r.mode==='navigate'){e.respondWith(fetch(r).catch(()=>caches.match('./offline.html')));return;}if(ASSETS.some(a=>new URL(a,self.registration.scope).href===u.href)){e.respondWith(caches.match(r).then(c=>c||fetch(r)));}});

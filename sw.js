// Önce ağ, olmazsa kayıtlı kopya: güncellemeler hemen gelir, internetsiz de açılır
const C='cini-kelime';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','bolumler.js','sozluk.js','manifest.json','icon-180.png','icon-512.png'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open(C).then(c=>c.put(e.request,k)).catch(()=>{});return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});

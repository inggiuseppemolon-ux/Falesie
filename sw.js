const C='falesie-v10',A=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
// risponde dalla copia salvata e intanto scarica la versione nuova
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;
 const net=fetch(e.request,{cache:'no-cache'}).then(async r=>{if(r.ok||r.type=='opaque'){const c=await caches.open(C);await c.put(e.request,r.clone())}return r});
 e.waitUntil(net.catch(()=>{}));
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(h=>h||net))});

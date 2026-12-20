const version='living-earth-v1.0.0';
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.add(new Request('./index.html',{cache:'reload'}))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('living-earth-')&&k!==version)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{
 if(e.request.mode!=='navigate'||!e.request.url.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{const c=await caches.open(version);try{const r=await fetch(e.request);if(r.ok){await c.put('./index.html',r.clone());return r}return (await c.match('./index.html'))||r}catch{return c.match('./index.html')}})())
});

const V='lqcv-bed67feaa9',FOTOS='lqcv-fotos2';
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(['./','index.html','manifest.webmanifest','icono-180.png','icono-192.png'])));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!==FOTOS).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
 if(u.hostname==='lh3.googleusercontent.com'){e.respondWith(caches.open(FOTOS).then(c=>c.match(e.request).then(r=>r||fetch(e.request.url,{mode:'cors',referrerPolicy:'no-referrer'}).then(n=>{if(n.ok)c.put(e.request,n.clone());return n}))));return}
 if(u.origin===location.origin&&e.request.method==='GET'){e.respondWith(fetch(e.request).then(n=>{const k=n.clone();caches.open(V).then(c=>c.put(e.request,k));return n}).catch(()=>caches.match(e.request).then(r=>r||caches.match('./'))))}
});

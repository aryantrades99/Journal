self.addEventListener('install',e=>e.waitUntil(caches.open('j1').then(c=>c.addAll(['./','index.html','icon.png']))));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const x=r.clone();caches.open('j1').then(c=>c.put(e.request,x))}return r}).catch(()=>caches.match(e.request)))});

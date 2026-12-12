const cacheName='signal04-v6'
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(['./','./index.html','./classic.html','./pilot0.webp','./pilot1.webp','./pilot2.webp','./pilot3.webp']))))
self.addEventListener('fetch',e=>{
 if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))
 e.respondWith(fetch(e.request).catch(()=>caches.open(cacheName).then(c=>c.match(e.request,{ignoreSearch:true}))))
})



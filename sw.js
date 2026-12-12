const cacheName='signal04-public-v13'
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(['./','./index.html','./classic.html','./pilot0.webp','./pilot1.webp','./pilot2.webp','./pilot3.webp','./game.webmanifest','./game-192.png','./game-512.png'])).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))
 e.respondWith(fetch(e.request,e.request.mode==='navigate'?{cache:'no-cache'}:undefined).catch(()=>caches.open(cacheName).then(c=>c.match(e.request,{ignoreSearch:true}))))
})

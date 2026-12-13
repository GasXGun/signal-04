const cacheName='signal04-public-v36-1';
const files=['./','./index.html','./legacy.html','./classic.html','./astra.html','./pilot0.webp','./pilot1.webp','./pilot2.webp','./pilot3.webp','./game.webmanifest','./game-192.png','./game-512.png'];
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(cacheName);
 await cache.addAll(files.map(s=>new Request(new URL(s,self.registration.scope),{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 const names=await caches.keys();
 await Promise.all(names.filter(n=>n.startsWith('signal04-public-v')&&n!==cacheName).map(n=>caches.delete(n)));
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 const url=new URL(e.request.url);
 if(url.pathname.endsWith('/release.json')){e.respondWith(fetch(e.request,{cache:'no-store'}));return;}
 const nav=e.request.mode==='navigate';
 e.respondWith((async()=>{
  try{const response=await fetch(e.request,nav?{cache:'no-store'}:undefined);if(response.ok||!nav)return response;}
  catch{}
  return (await (await caches.open(cacheName)).match(e.request,{ignoreSearch:true}))||Response.error();
 })());
});

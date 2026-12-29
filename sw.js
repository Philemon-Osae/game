const CACHE='phil-nitro-v49';
const CORE=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./apple-touch-icon.png'];
const CDN='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(async c=>{
 await Promise.allSettled(CORE.map(f=>c.add(f)));
 try{const r=await fetch(CDN,{mode:'cors'});if(r.ok)await c.put(CDN,r);}catch(_){}
}).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put('./index.html',c));return r;}).catch(()=>caches.match('./index.html')));return;}
 if(e.request.url===CDN){e.respondWith(caches.match(CDN).then(c=>c||fetch(e.request)));return;}
 if(new URL(e.request.url).origin===self.location.origin){
  e.respondWith(caches.match(e.request).then(cached=>{
   const net=fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));}return r;}).catch(()=>cached);
   return cached||net;
  }));
 }
});
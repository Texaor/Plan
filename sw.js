const prefix='peak-human-2027-',cache=prefix+'v1.0.0';
const assets=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(assets)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==cache).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!assets.some(f=>new URL(f,self.registration.scope).href===e.request.url))return;
 e.respondWith((async()=>{const c=await caches.open(cache);try{const result=await fetch(e.request);if(result.ok){await c.put(e.request,result.clone());return result}return await c.match(e.request)||result}catch{return await c.match(e.request)||Response.error()}})())
});

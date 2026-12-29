const CACHE='shoppos-offline-standalone-v15';
const root=new URL('./',self.registration.scope);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll([new URL('./',root).href,new URL('app.html',root).href])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(Promise.all([self.clients.claim(),caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('shoppos-')&&k!==CACHE).map(k=>caches.delete(k))))])));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==root.origin||!u.pathname.startsWith(root.pathname)||/\.(?:apk|exe|zip)$/.test(u.pathname))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy)).catch(()=>{})}return r}).catch(async()=>{const cached=await caches.match(e.request)||await caches.match(u.origin+u.pathname);return cached||(e.request.mode==='navigate'?await caches.match(new URL('app.html',root).href):null)||Response.error()}))});

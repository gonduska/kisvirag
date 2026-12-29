/* Lets Kisvirág open with no connection. Keep it next to index.html and audio.js. */
const C='kisvirag-1',F=['./','audio.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('kisvirag-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const key=e.request.mode==='navigate'?'./':e.request;
 /* the page: newest first, saved copy if offline. The voices: saved copy first, refreshed quietly. */
 if(u.pathname.endsWith('audio.js')){e.respondWith(caches.open(C).then(async c=>{const h=await c.match('audio.js');const n=fetch(e.request).then(r=>{if(r.ok)c.put('audio.js',r.clone());return r});if(h){n.catch(()=>{});return h}return n}));return}
 e.respondWith(fetch(e.request).then(r=>{if(r.ok&&e.request.mode==='navigate'){const k=r.clone();caches.open(C).then(c=>c.put('./',k))}return r}).catch(()=>caches.match(key).then(r=>r||Response.error())))});

/* minimal service worker: network-first for pages so updates arrive at once; falls back to cache only when offline */
const C='shemy-v1';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('.mp3'))return;
 e.respondWith(fetch(r).then(res=>{if(res.ok&&(r.mode==='navigate'||u.pathname.match(/\.(png|webmanifest)$/))){const cp=res.clone();caches.open(C).then(c=>c.put(r.mode==='navigate'?'/':r,cp))}return res}).catch(()=>caches.match(r.mode==='navigate'?'/':r)));
});

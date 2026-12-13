const C='naramichi-v2';
const SHELL=['./','./index.html','./manifest.json','./icon.svg','https://unpkg.com/leaflet@1.9.4/dist/leaflet.css','https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C&&k!==C+'-tiles').map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// 通信できればいつも最新を取り、圏外のときだけ保存済みを使う
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const tile=/cyberjapandata|openstreetmap/.test(new URL(e.request.url).host);
  e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const cp=r.clone();caches.open(tile?C+'-tiles':C).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request)));
});

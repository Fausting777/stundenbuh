// Offline-Cache für die Web-Version (GitHub Pages)
const C='stundenbuch-v7';
const FILES=['./','index.html','xlsx.full.min.js','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
// Netz zuerst (neue Version sofort), bei Offline aus dem Cache
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||e.request.headers.has('range')||/\/guide-(?:(?:report|entries|today)-)?ru\.mp4$/.test(new URL(e.request.url).pathname))return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok&&new URL(e.request.url).origin===location.origin){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});

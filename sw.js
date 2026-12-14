const C='jrciclo-v10',SHELL=['./','index.html','fflate.js','maplibre-gl.js','maplibre-gl.css','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png','logo-jr-ciclo.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(u.origin!==location.origin)return;
  // red primero (datos y página siempre al día); si no hay conexión, lo último guardado
  e.respondWith(fetch(e.request).then(r=>{if(r.ok&&e.request.method==='GET'){const cp=r.clone();const key=u.pathname.endsWith('data.bin')?new Request('data.bin'):e.request;caches.open(C).then(c=>c.put(key,cp))}return r})
    .catch(()=>caches.match(u.pathname.endsWith('data.bin')?new Request('data.bin'):e.request)))});

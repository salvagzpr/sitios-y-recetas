// Permite instalar la aplicación y abrirla sin cobertura. Primero la red; si falla, la copia guardada.
const C='syr-3',FIJOS=['./','index.html','app.js','datos.js','manifest.json','icono-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FIJOS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.startsWith('syr-')&&k!=C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||!(u.origin==location.origin||u.host=='cdnjs.cloudflare.com'))return;
  e.respondWith((u.origin==location.origin?fetch(e.request.url,{cache:'no-cache'}):fetch(e.request)).then(r=>{if(r.ok&&!/ctexto|curl|ctitulo/.test(u.search)){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())))});

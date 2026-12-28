// Permite instalar la aplicación y abrirla sin cobertura. Primero la red; si falla, la copia guardada.
const C='syr-11',L='https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.',V='?v=11',
FIJOS=['./','estilo.css'+V,'datos.js'+V,...['dibujos','fachadas','reales','cielo','base','calle','mesa','cocina','app'].map(x=>`js/${x}.js${V}`),...['cinzel-latin-700','young-serif-latin-400','yeseva-one-latin-400','kalam-latin-400','kalam-latin-700','alegreya-sans-latin-400','alegreya-sans-latin-700','alegreya-sans-latin-800'].map(x=>`fuentes/${x}.woff2`),'manifest.json','icono-192.png',L+'js',L+'css'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FIJOS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.startsWith('syr-')&&k!=C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
// Primero la copia exacta. Ignorar la búsqueda (?id=, ?v=recetas) solo vale para la página: en los .js serviría una versión vieja.
const copia=async r=>await caches.match(r)||(r.mode=='navigate'?await caches.match('./'):null)||Response.error();
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),mia=u.origin==location.origin;if(e.request.method!='GET'||!(mia||u.host=='cdnjs.cloudflare.com'))return;
  if(/\.woff2$/.test(u.pathname)||!mia)return e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r})));
  e.respondWith(fetch(e.request.url,{cache:'no-cache',signal:AbortSignal.timeout(8000)}).then(r=>{if(r.ok&&!u.search.match(/ctexto|curl|ctitulo|id=/)){const k=r.clone();caches.open(C).then(c=>c.put(e.request.mode=='navigate'?'./':e.request,k))}return r}).catch(()=>copia(e.request)))});

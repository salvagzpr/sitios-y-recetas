// Prueba del script con una hoja y una red simuladas: node pruebas/prueba_script.js
const fs=require('fs'),assert=require('assert');
class Hoja{constructor(n){this.n=n;this.d=[];this.mr=1000}
 getLastRow(){for(let i=this.d.length;i--;)if((this.d[i]||[]).some(x=>x!==''&&x!==undefined))return i+1;return 0}getLastColumn(){return Math.max(0,...this.d.map(f=>(f||[]).length))}
 getMaxRows(){return this.mr}getMaxColumns(){return 26}insertColumnsAfter(){}insertRowsAfter(a,n){this.mr+=n}deleteRow(i){this.d.splice(i-1,1)}setFrozenRows(){}
 getRange(r,c,R=1,C=1){const s=this,o={getValues:()=>Array.from({length:R},(_,i)=>Array.from({length:C},(_,j)=>s.d[r-1+i]?.[c-1+j]??'')),getDisplayValues:()=>o.getValues().map(f=>f.map(String)),setValues:v=>{assert(v.length==R&&v.every(f=>f.length==C));v.forEach((f,i)=>f.forEach((x,j)=>(s.d[r-1+i]??=[])[c-1+j]=x));return o}};for(const k of['setNumberFormat','setFontWeight','setVerticalAlignment'])o[k]=()=>o;return o}}
const L={h:[],getSheetByName:n=>L.h.find(h=>h.n==n)||null,insertSheet(n){const h=new Hoja(n);L.h.push(h);return h}},P={},RED={};
global.SpreadsheetApp={getActive:()=>L,flush(){}};global.PropertiesService={getScriptProperties:()=>({getProperty:k=>P[k]||null,setProperty:(k,v)=>P[k]=v,deleteProperty:k=>delete P[k]})};
global.Utilities={base64Encode:()=>'QUJD',getUuid:()=>'12345678-1234-1234-1234-123456789012'};global.LockService={getScriptLock:()=>({tryLock:()=>true,releaseLock(){}})};global.ContentService={MimeType:{JSON:1},createTextOutput:t=>({setMimeType:()=>JSON.parse(t)})};
const resp=u=>{const k=Object.keys(RED).find(k=>u.startsWith(k)),v=RED[k]||{c:404,t:''};return{getResponseCode:()=>v.c||200,getContentText:()=>v.t||'',getBlob:()=>({getContentType:()=>'image/jpeg',getBytes:()=>v.foto||[]}),getHeaders:()=>v.l?{Location:v.l}:{}}};
global.UrlFetchApp={fetch:resp,fetchAll:l=>l.map(x=>resp(x.url))};
const S=new Function(fs.readFileSync(__dirname+'/../script/Codigo.gs','utf8')+';return{preparar,doPost,doGet}')();S.preparar();S.preparar();assert.equal(L.h.length,3);
const pide=(op,x)=>S.doPost({postData:{contents:JSON.stringify({k:P.CLAVE,op,...x})}});
assert.equal(S.doPost({postData:{contents:'{"k":"no","op":"todo"}'}}).error,'clave');
assert(pide('lote',{h:'sitios',c:[{id:'s1',d:{id:'s1',n:'Bar Uno',lat:'37.1',lng:'-5.98',op:'=1+1',nota:'privada'}},{id:'s2',d:{id:'s2',n:'Dos',est:'Visitado'}},{id:'mal id',d:{}}]}).ok);
assert(pide('lote',{h:'recetas',c:[{id:'r1',d:{id:'r1',n:'Receta',ing:'- a\n- b'}}]}).ok);
let r=pide('todo').r;assert.deepEqual([r.sitios.length,r.sitios[0].op,r.sitios[0].lng,r.recetas[0].ing],[2,'=1+1','-5.98','- a\n- b']);
const g=JSON.stringify(S.doGet());assert(!/privada|1\+1|- a/.test(g)&&/Bar Uno/.test(g)&&!/Dos/.test(g));assert(!pide('lote',{h:'constructor',c:[]}).ok);
// Datos estructurados
RED['https://a.es/r']={t:'<meta property="og:site_name" content="Web A"><script type="application/ld+json">{"@graph":[{"@type":"WebPage"},{"@type":["Recipe"],"name":"Solomillo &amp; whisky","recipeYield":["4","4 personas"],"totalTime":"PT1H15M","image":["https://a.es/f.jpg"],"recipeIngredient":["1 kg de carne","Sal"],"recipeInstructions":[{"@type":"HowToSection","name":"Salsa","itemListElement":[{"@type":"HowToStep","text":"<b>Fr\u00ede</b>."}]}]}]}</script>'};
r=pide('leer',{u:'https://a.es/r'}).r;assert.deepEqual([r.n,r.rac,r.t,r.img,r.ing.length,r.pas.join('|'),r.fue],['Solomillo & whisky','4 personas','1 h 15 min','https://a.es/f.jpg',2,'Salsa:|Fríe.','Web A']);
RED['https://b.es/r']={t:'<title>Sopa</title><h2>Ingredientes para la sopa</h2><ul><li>Agua<li>Sal</ul><h2>Preparación</h2><ol><li>Hervir</li><li>Servir</li></ol>'};
r=pide('leer',{u:'https://b.es/r'}).r;assert.deepEqual([r.n,r.ing,r.pas],['Sopa',['Agua','Sal'],['Hervir','Servir']]);assert(!pide('leer',{u:'http://b.es'}).ok);assert(!pide('leer',{u:'https://127.0.0.1/x'}).ok);
RED['https://c.es/r']={t:'<script type="application/ld+json">{"@type":"Recipe","name":"C","recipeIngredient":["aceite","ajo"]}</script><ul class="ingredientes"><li>1 ajo</li><li>2 l de aceite</li></ul><strong>Receta</strong><ol class="instrucciones"><li>Uno</li><li>Dos</li></ol>'};
r=pide('leer',{u:'https://c.es/r'}).r;assert.deepEqual([r.ing,r.pas],[['1 ajo','2 l de aceite'],['Uno','Dos']]);
RED['https://d.es/r']={t:'<h3>Cómo hacer otra cosa</h3><h3>Ingredientes</h3><ul><li>1 a</li><li>2 b</li></ul><h2>Cómo hacer solomillo</h2><h3>Sellamos la carne</h3><ul><li>Cortar</li><li>Dorar</li></ul><h3>Salsa</h3><ul><li>Reducir</li></ul><h2>Cómo acompañar</h2><ul><li>Patatas</li></ul>'};
r=pide('leer',{u:'https://d.es/r'}).r;assert.deepEqual(r.pas,['Sellamos la carne:','Cortar','Dorar','Salsa:','Reducir']);
RED['https://f.es/r']={t:'<h3>Ingredientes</h3><ul><li>250 g de jamón</li><li>1 cebolla</li></ul><p>Bechamel</p><ul><li>500 ml de leche</li></ul><ul><li>3 huevos</li></ul><h2>Cómo hacer croquetas</h2><h3>Masa</h3><ul><li>Calentar</li></ul><ul><li>Mezclar</li></ul>'};
r=pide('leer',{u:'https://f.es/r'}).r;assert.deepEqual([r.ing.length,r.pas],[4,['Masa:','Calentar','Mezclar']]);
// Datos de un sitio: OpenStreetMap, su web e IA; solo se admiten valores conocidos
assert(pide('lote',{h:'sitios',c:[{id:'s1',d:{id:'s1',tel:'954000000',fach:'{"pared":"#ffffff"}'}}]}).ok);assert(pide('lote',{h:'sitios',c:[{id:'s1',d:{id:'s1',n:'Bar Uno'}}]}).ok);
r=pide('todo').r.sitios[0];assert.deepEqual([r.tel,r.nota,r.n],['954000000','privada','Bar Uno']);
{const h=L.h[0],c=h.d[0].length;h.d.forEach(f=>f.length=Math.min(f.length,13));S.preparar();S.preparar();assert.equal(h.d[0].length,c);assert.equal(new Set(h.d[0]).size,c)}
RED['https://overpass-api.de']={t:JSON.stringify({elements:[{tags:{name:'Bar Otro',phone:'1'}},{tags:{name:'Bar Baratillo',phone:'+34 954 21 91 43',opening_hours:'Mo-Fr 12:00-16:00; Su off',website:'https://bar.es'}}]})};
RED['https://bar.es']={t:'<p>Tapas desde 1965</p><a href="tel:600">x</a>'};
r=pide('datos',{s:{n:'Bar Baratillo',lat:'37.1',lng:'-5.9'}}).r;assert.deepEqual([r.tel,r.hor,r.ano,r.web,r.fuen,r.ia],['+34954219143','lun-vie 12:00-16:00; dom cerrado','1965','https://bar.es','OpenStreetMap, su web',false]);
P.GEMINI='x'.repeat(30);RED['https://overpass-api.de']={c:504};{const GG='https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5',ia=t=>RED[GG]={t:JSON.stringify({candidates:[{content:{parts:[{text:t}]}}]})},foto=Array(20000).fill(1);
RED['https://barx.es/f.jpg']={foto};RED['https://barx.es/nosotros']={t:'<p>Abrimos en 1890. Tel. 955 11 22 33</p>'};RED['https://barx.es']={t:'<a href="/nosotros">Nosotros</a><p>Bar Xiluca, calle Pez</p><img src="/logo.png"><img src="/f.jpg">'};
ia('{"tel":"955112233","ano":"1890","dato":"<b>Uno</b>","fach":{"pared":"#ffffff","pl":9,"hueco":"\\"><script>","rot":{"t":"toldo","f":"#112233","l":"red"}}}');
r=pide('datos',{s:{n:'Bar Xiluca',web:'https://barx.es'}}).r;assert.deepEqual([r.tel,r.ano,r.dato,r.fach.pl,r.fach.hueco,r.fach.rot.l,r.fach.o,r.fuen],['955112233','1890','Uno',2,undefined,undefined,'foto','su web']);
ia('{"tel":"600000000","ano":"1700"}');r=pide('datos',{s:{n:'Bar Xiluca',web:'https://barx.es'}}).r;assert.deepEqual([r.tel,r.ano],[undefined,undefined]);// lo que no consta en la web no entra
ia('{"webs":["https://barx.es"]}');assert.equal(pide('datos',{s:{n:'Bar Xiluca',dir:'Calle Pez, 3, Sevilla'}}).r.web,'https://barx.es');assert.equal(pide('datos',{s:{n:'Bar Xiluca',dir:'Calle Otra, 3, Sevilla'}}).r.web,undefined);
delete P.GEMINI;delete RED[GG]}
RED['https://www.pequerecetas.com']={t:JSON.stringify([{title:'Menú semanal con solomillo',url:'https://x.es/1'},{title:'Solomillo al whisky',url:'https://x.es/2'},{title:'Tarta',url:'https://x.es/3'}])};
r=pide('buscar',{q:'solomillo al whisky'}).r;assert.deepEqual(r.map(x=>x.n),['Solomillo al whisky']);
RED['https://maps.app.goo.gl/x']={l:'https://www.google.com/maps/place/Bar+Baratillo,+C.+Adriano,+20,+Sevilla/data=!4m2'};
assert.deepEqual(pide('enlace',{u:'https://maps.app.goo.gl/x'}).r,{n:'Bar Baratillo',dir:'C. Adriano, 20, Sevilla',maps:'https://maps.app.goo.gl/x'});
assert(!pide('enlace',{u:'https://malo.es/maps/place/x'}).ok);// Veces y fotos
assert(pide('lote',{h:'veces',c:[{id:'v1',d:{id:'v1',rec:'r1',como:'Densa',cam:'- patata'}}]}).ok);assert.equal(pide('todo').r.veces[0].cam,'- patata');assert(!/Densa|patata/.test(JSON.stringify(S.doGet())));
const G='https://generativelanguage.googleapis.com/v1beta/models/',dice=o=>({t:JSON.stringify({candidates:[{content:{parts:[{thought:true,text:'x'},{text:typeof o=='string'?o:JSON.stringify(o)}]}}]})});
assert.equal(pide('foto',{b:['QUJD']}).error,'sin clave de Gemini');const GM=G.slice(0,-1)+'?';RED[GM]={c:400,t:'{"error":{"message":"API key not valid"}}'};assert(/not valid/.test(pide('gemini',{g:'A'.repeat(39)}).error));assert(!P.GEMINI);assert(!pide('gemini',{g:'corta'}).ok);
RED[GM]={c:503,t:'<html>'};assert(pide('gemini',{g:'B'.repeat(39)}).ok&&pide('gemini',{g:''}).ok);RED[GM]={t:'{}'};RED[G]=dice('bien');assert(pide('gemini',{g:'A'.repeat(39)}).ok&&P.GEMINI);
delete RED[G];RED[G+'gemini-3.6']={c:429,t:'{}'};RED[G+'gemini-3.5']=dice('```json\n{"receta":true,"n":"Tortilla","rac":4,"ing":["3 patatas","2 huevos [?]"],"pas":["Freír\\ntodo"],"dudas":["2 o 7 huevos"]}\n```');
r=pide('foto',{b:['QUJD','QUJD']}).r;assert.deepEqual([r.n,r.rac,r.ing,r.pas,r.dudas],['Tortilla','4',['3 patatas','2 huevos [?]'],['Freír todo'],['2 o 7 huevos']]);
RED[G+'gemini-3.5']=dice({receta:false});assert(/No encuentro/.test(pide('foto',{b:['QUJD']}).error));assert(!pide('foto',{b:['<x>']}).ok);assert(!pide('foto',{b:Array(5).fill('QUJD')}).ok);assert(pide('gemini',{g:''}).ok&&!P.GEMINI);console.log('script correcto');
// Ámbitos: el widget solo recibe lo de comer; lo antiguo, sin ámbito, lo es
assert(pide('lote',{h:'sitios',c:[{id:'s8',d:{id:'s8',n:'Hotel Ocho',gr:'hotel',img:'https://upload.wikimedia.org/a.jpg'}},{id:'s9',d:{id:'s9',n:'Bar Nueve',gr:'comer'}}]}).ok);
{const g=JSON.stringify(S.doGet());assert(!/Hotel Ocho/.test(g)&&/Bar Nueve/.test(g)&&/Bar Uno/.test(g));assert.equal(pide('todo').r.sitios.find(x=>x.id=='s8').gr,'hotel')}
console.log('ámbitos correctos');

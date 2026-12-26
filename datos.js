// Conexión con la hoja privada. Sin enlace personal no hay datos: la página pública está vacía.
// Cada cambio se guarda primero en el dispositivo y después se envía: se puede usar sin cobertura.
const DATOS=(()=>{
const G=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},P=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
const lee=t=>{const m=String(t).match(/#enlace=(.+)$/);if(!m)return;let a;try{a=decodeURIComponent(m[1].trim()).split('|')}catch{return}
  if(/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(a[0])&&/^\w{20,}$/.test(a[1]||''))return{u:a[0],k:a[1]}};
const n=lee(location.hash);if(n){P('syr-enlace',n);history.replaceState(null,'',location.pathname+location.search)}
let E=G('syr-enlace'),temp,enviando=false,avisa=()=>{};
const pide=async(op,x)=>{if(!E)throw Error('Falta su enlace personal.');const r=await fetch(E.u,{method:'POST',body:JSON.stringify({k:E.k,op,...x})}).then(r=>r.json());if(!r.ok)throw Error(r.error);return r.r};
const luego=t=>{clearTimeout(temp);temp=setTimeout(envia,t)};
const almacen=h=>{const kd='syr-'+h,kc='syr-cola-'+h;let D=G(kd,{}),cola=G(kc,{});return{todas:()=>Object.values(D),una:id=>D[id],pend:()=>Object.keys(cola).length,
  pon(d){d={...d,id:String(d.id)};D[d.id]=d;cola[d.id]=d;const ok=P(kc,cola)&&P(kd,D);luego(700);return ok},
  quita(id){delete D[id];cola[id]=null;P(kc,cola);P(kd,D);luego(700)},
  recibe(r){D=Object.fromEntries(r.map(x=>[x.id,x]));for(const[i,d]of Object.entries(cola))if(d)D[i]=d;else delete D[i];P(kd,D)},
  async envia(){for(let l;(l=Object.keys(cola).slice(0,40)).length;){const c=l.map(id=>({id,d:cola[id]})),antes=c.map(x=>JSON.stringify(x.d));await pide('lote',{h,c});l.forEach((id,i)=>{if(JSON.stringify(cola[id])==antes[i])delete cola[id]});P(kc,cola)}}}};
const S=almacen('sitios'),R=almacen('recetas'),V=almacen('veces'),pend=()=>S.pend()+R.pend()+V.pend();
const estado=e=>avisa(e?(e.message=='clave'?'El enlace personal ya no es válido.':pend()?'Cambios guardados en este dispositivo, pendientes de enviar a la hoja.':'Sin conexión con la hoja. Se muestran los últimos datos.'):'');
async function envia(){clearTimeout(temp);if(enviando||!E)return;enviando=true;let err;try{await S.envia();await R.envia();await V.envia()}catch(e){err=e;temp=setTimeout(envia,30000)}enviando=false;estado(err)}
return{hay:()=>!!E,sitios:S,recetas:R,veces:V,pide,envia,pendientes:pend,al(f){avisa=f},
  enlace:()=>E?location.origin+location.pathname+'#enlace='+encodeURIComponent(E.u+'|'+E.k):'',
  conecta(t){const n=lee(t);if(!n)return false;P('syr-enlace',E=n);return true},
  async trae(){if(!E)return;try{const r=await pide('todo');S.recibe(r.sitios);R.recibe(r.recetas);if(r.veces)V.recibe(r.veces);await envia()}catch(e){estado(e)}}}
})();
addEventListener('online',()=>DATOS.envia());

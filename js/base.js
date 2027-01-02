// Utilidades y ventana. Todo lo que se abre es una hoja de papel sobre la escena; el botón Atrás del móvil la retira.
const $=s=>document.querySelector(s),e=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const llano=t=>String(t??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''),S=DATOS.sitios,R=DATOS.recetas,V=DATOS.veces,web=u=>/^https:\/\/[^\s"'<>]+$/.test(u||'')?u:'';
const hoy=()=>new Date().toLocaleDateString('sv'),nuevoId=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,5),lineas=t=>String(t??'').split('\n').map(x=>x.trim()).filter(Boolean),num=x=>x===''||x==null||isNaN(x)?null:+x;
const dia=(f,l='short')=>f?new Date(f+'T12:00').toLocaleDateString('es-ES',{day:'numeric',month:l,year:'numeric'}):'Sin fecha',quieto=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const cats=l=>[...new Set(l.map(x=>x.cat).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'es'));
let vista='sitios';
// Aviso breve, con una acción opcional (deshacer).
const M=$('#msg'),di=(t,ms=3500,acc,f)=>{const m=M;m.innerHTML=`<span>${e(t)}</span>${acc?`<button>${e(acc)}</button>`:''}`;const fin=()=>{try{m.hidePopover()}catch{}};fin();(D.open?D:document.body).append(m);m.showPopover?.();if(acc)m.querySelector('button').onclick=()=>{fin();f()};clearTimeout(di.t);di.t=setTimeout(fin,ms)};
// Cambio animado entre dos estados de la página, si el navegador lo permite.
const transita=(f,clase='')=>{if(!document.startViewTransition||quieto()||document.hidden)return void f();document.documentElement.dataset.paso=clase;const t=document.startViewTransition(f);t.finished.finally(()=>delete document.documentElement.dataset.paso);t.ready.catch(()=>{})};

const D=$('#dlg');let alCerrar=null,sucio=false,vuelve=0;
// Con una ventana abierta, el navegador bloquea lo que queda fuera: el aviso tiene que estar dentro para poder tocarlo.
const conAviso=f=>{const viva=M.matches(':popover-open');document.body.append(M);f();if(viva){(D.open?D:document.body).append(M);M.showPopover()}};
const Q=s=>D.querySelector(s),al=(s,f)=>{const b=Q(s);if(b)b.onclick=f};
// clase: comanda (sitio), receta, hoja (formularios) o cocina.
const pinta=(t,h,clase='hoja')=>{D.className=clase;conAviso(()=>{D.innerHTML=`<div class="cab"><h2>${t}</h2><button data-c class="cerrar" aria-label="Cerrar">${ico('x')}</button></div><div class="cu">${h}</div>`;if(!D.open){D.showModal();if(!vuelve)history.pushState({d:1},'')}});sucio=false;D.scrollTop=0;al('[data-c]',()=>cierra())};
const fuera=()=>{sucio=false;conAviso(()=>{if(D.open)D.close();D.innerHTML=''});D.className='';Cocina.apaga();const f=alCerrar;alCerrar=null;f?.()};
// Con cambios sin guardar no se cierra a la primera: se avisa y se ofrece salir.
const reten=()=>{if(!sucio)return false;di('Hay cambios sin guardar.',6000,'Salir sin guardar',()=>{sucio=false;cierra()});return true};
const cierra=()=>{if(reten())return;const h=history.state?.d;fuera();if(h){vuelve++;history.back()}};
addEventListener('popstate',()=>{if(vuelve){vuelve--;if(D.open&&!vuelve)history.pushState({d:1},'');return}if(!D.open)return;if(reten())return history.pushState({d:1},'');fuera()});
D.addEventListener('cancel',x=>{x.preventDefault();cierra()});D.addEventListener('input',x=>{if(x.target.closest('[data-form]'))sucio=true});
const ocupa=async(b,f,txt='Buscando…')=>{const t=b.innerHTML;b.disabled=true;b.classList.add('ocupado');b.textContent=txt;try{return await f()}finally{b.disabled=false;b.classList.remove('ocupado');b.innerHTML=t}};
const doble=(b,txt,f)=>{if(!b)return;b.onclick=()=>{if(!b.dataset.x){b.dataset.x=1;b.textContent=txt;return}f()}};
const guarda=(al_,d)=>{if(!al_.pon(d))di('Este dispositivo no tiene espacio: el cambio puede perderse si cierra antes de enviarse a la hoja.',8000)};

const estrellas=v=>`<div class="pun" role="group" aria-label="Valoración">${[1,2,3,4,5].map(i=>`<button type="button" data-p="${i}" class="${i<=v?'si':''}" aria-label="${i} de 5" aria-pressed="${i==v}">★</button>`).join('')}</div>`;
const uneEstrellas=v=>{let p=+v||0;const u=()=>D.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{p=+b.dataset.p==p?0:+b.dataset.p;sucio=true;Q('#zp').innerHTML=estrellas(p);u()});u();return()=>p?String(p):''};
const selCat=(l,v,g='comer')=>`<div class="tipos" data-cc>${[...new Set(l)].map(c=>`<button type="button" aria-pressed="${c==v}" data-v="${e(c)}">${ico(g=='comer'?tipo(c).ico:GRUPOS[g].ico)}${e(c)}</button>`).join('')}</div>`;
const uneCat=()=>D.querySelectorAll('[data-cc] button').forEach(b=>b.onclick=()=>{sucio=true;Q('#c').value=b.dataset.v;D.querySelectorAll('[data-cc] button').forEach(x=>x.setAttribute('aria-pressed',x==b))});
async function comparte(o){if(navigator.share)try{return await navigator.share(o)}catch(x){if(x.name=='AbortError')return}try{await navigator.clipboard.writeText([o.text,o.url].filter(Boolean).join('\n\n'));di('Copiado. Ya puede pegarlo en un mensaje.')}catch{di('No se ha podido compartir.')}}

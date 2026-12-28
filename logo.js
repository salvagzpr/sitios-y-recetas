// Logo nuevo sin desinstalar. Chrome solo cambia el icono de una aplicación instalada si se parece mucho al que tiene (menos de un 11 % de diferencia).
// Por eso se llega al nuevo por pasos: cada manifiesto lleva un icono intermedio, y se pasa al siguiente cuando el móvil confirma el anterior.
(()=>{const FIN='manifest-logo.json',SIG={"logo-a1.json":"logo-a2.json","logo-b1.json":"logo-b2.json","logo-a2.json":"manifest-logo.json","logo-b2.json":"manifest-logo.json"},K='comida-logo',P=[...Object.keys(SIG),FIN],l=document.querySelector('link[rel=manifest]');
const lee=()=>{try{return JSON.parse(localStorage.getItem(K))||{}}catch{return{}}},pon=x=>{try{localStorage.setItem(K,JSON.stringify(x))}catch{}};
addEventListener('appinstalled',()=>pon({fin:1}));const e=lee();if(!l||e.fin||!matchMedia('(display-mode:standalone)').matches)return;
const i=(e.i||0)%P.length,m=P[i];l.href=m;
addEventListener('load',async()=>{let ya=false;try{ya=(await navigator.getInstalledRelatedApps()).some(a=>a.url===l.href)}catch{}
if(ya)pon(m===FIN?{fin:1}:{i:P.indexOf(SIG[m]),fijo:15});else if(e.fijo>1)pon({i,fijo:e.fijo-1});else pon({i:(i+1)%P.length})})})();

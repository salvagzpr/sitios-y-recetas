// El cielo sigue el sol de verdad: amanecer y ocaso calculados para la fecha y la zona que muestra el mapa.
const Cielo=(()=>{
const mez=(a,b,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-k)+parseInt(b.slice(i,i+2),16)*k).toString(16).padStart(2,'0')).join('');
// Altura del sol en grados → tres colores del cielo, de arriba abajo.
const TRAMOS=[[-14,'#0b1030','#1b1d4d','#3a2a5e'],[-6,'#1d2158','#5a3670','#c1586a'],[0,'#3f5a9c','#e08268','#ffc06b'],[8,'#4d8fc9','#a9cfdc','#ffe0a3'],[25,'#2f86cf','#8cc6e6','#e6f2ea'],[60,'#2079c7','#7cc0ea','#dff1f3']];
let lat=37.38,lng=-5.99,alt=0,az=0;
function sol(d=new Date()){const R=Math.PI/180,n=(d-Date.UTC(2000,0,1,12))/864e5,L=(280.46+.9856474*n)%360,g=(357.528+.9856003*n)*R,l=(L+1.915*Math.sin(g)+.02*Math.sin(2*g))*R,ob=23.439*R,dec=Math.asin(Math.sin(ob)*Math.sin(l)),ar=Math.atan2(Math.cos(ob)*Math.sin(l),Math.cos(l)),h=((18.697374558+24.06570982441908*n)*15+lng)*R-ar;
  alt=Math.asin(Math.sin(lat*R)*Math.sin(dec)+Math.cos(lat*R)*Math.cos(dec)*Math.cos(h))/R;az=Math.sin(h);return alt}
function pinta(d){sol(d);let i=TRAMOS.findIndex(t=>alt<t[0]);if(i<0)i=TRAMOS.length;const a=TRAMOS[Math.max(0,i-1)],b=TRAMOS[Math.min(TRAMOS.length-1,i)],k=a===b?0:(alt-a[0])/(b[0]-a[0]),s=document.documentElement.style,noche=Math.max(0,Math.min(1,(4-alt)/12));
  [1,2,3].forEach(j=>s.setProperty('--c'+j,mez(a[j],b[j],k)));s.setProperty('--noche',noche.toFixed(3));
  const dia=alt>-3;s.setProperty('--astro-x',(50+az*42).toFixed(1)+'%');s.setProperty('--astro-y',dia?Math.max(6,70-alt*1.4).toFixed(1)+'%':'14%');
  document.documentElement.dataset.luz=noche>.55?'noche':'dia';document.documentElement.dataset.astro=dia?'sol':'luna';return noche}
return{pinta,zona(a,b){lat=a;lng=b},altura:()=>alt}})();

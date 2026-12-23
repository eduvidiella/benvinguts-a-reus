// Barra de carga: avanza con lo que de verdad se ha hecho. El movimiento va por transform, asi sigue fluido aunque el juego este trabajando
const b=typeof document==='undefined'?null:document.getElementById('barra'); let ara=0;
// f: hasta donde llega la barra mientras dura la etapa que empieza (0-1); s: cuanto suele durar
export const avis=(f,s=1)=>{ if(!b)return Promise.resolve(); if(f>ara){ ara=f; b.style.transitionDuration=s+'s'; b.style.transform='translateX('+(f*100-100)+'%)'; b.parentNode.parentNode.setAttribute('aria-valuenow',Math.round(f*100)); }
  return new Promise(r=>{ const t=setTimeout(r,60); requestAnimationFrame(()=>setTimeout(()=>{ clearTimeout(t); r(); })); }); };

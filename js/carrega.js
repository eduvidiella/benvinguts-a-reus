// Progres de la carrega: no hi ha barra, pero es deixa respirar el navegador entre etapes i els lectors de pantalla en saben el percentatge.
const b=typeof document==='undefined'?null:document.getElementById('car'); let ara=0;
export const avis=f=>{ if(!b)return Promise.resolve(); performance.mark("c"+f); if(f>ara){ ara=f; b.setAttribute('aria-valuenow',Math.round(f*100)); }
  return new Promise(r=>{ const t=setTimeout(r,60); requestAnimationFrame(()=>setTimeout(()=>{ clearTimeout(t); r(); })); }); };

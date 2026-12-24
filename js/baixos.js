// Plantes baixes amb relleu: obertures enfonsades entre murs, fusteria, retol i detalls propis de cada local.
import {sombra,sombraLado} from './kit.js';
export const rotula=(R,F,u0,u1,v0,v1,n,fons,pinta)=>R.pon(F,u0,u1,v0,v1,n,(g,w,h)=>{ if(fons){ g.fillStyle=fons; g.fillRect(0,0,w,h); } g.textAlign='center'; g.textBaseline='middle'; pinta(g,w,h); });
export const lletra=(g,w,h,t,color,font='bold Zpx Arial',k=.7,x=.5,y=.53,ample=.92)=>{ let z=h*k; g.font=font.replace('Z',z); const a=g.measureText(t).width; if(a>w*ample){ z*=w*ample/a; g.font=font.replace('Z',z); } g.fillStyle=color; g.fillText(t,w*x,h*y); };

// obertures: [u0,u1,tipus] amb tipus a=aparador, p=porta de vidre, f=porta de fusta, b=barra oberta al carrer, r=persiana abaixada
export function baixos(F,{interior},u0,u1,H,obertures,o={}){ const {mur='#d8c8a8',mur2='#c3b08c',socol='#9c8b70',marc='#3a2c26',marc2,g='comer',pared='#d8b98c',suelo=0,id='baixos',G=.3,vh=.55,sv=.5,filades=.52,tarja=0,f=5}=o;
  const M2=marc2||marc,loc={u0,u1,h:H-.1,f,g,pared,suelo,id}; const O=[...obertures].sort((a,b)=>a[0]-b[0]); let x=u0;
  const pany=(a,b)=>{ if(b-a<.04)return; F.caja(a,b,0,H,0,G,mur); F.caja(a,b,0,sv,0,G+.05,socol); F.caja(a,b,sv,sv+.05,0,G+.08,mur2); for(let v=sv+filades;filades&&v<H-.25;v+=filades)F.caja(a,b,v,v+.02,0,G+.006,mur2); };
  for(const [a,b,t='a',h=H-vh] of O){ pany(x,a); x=b; F.caja(a,b,h,H,0,G,mur); F.caja(a-.05,b+.05,h-.02,h+.07,0,G+.05,mur2); F.caja(a,b,0,.04,0,G+.1,socol); F.caja(a,b,.04,h,0,.02,'#1f1916');
    for(const u of [a,b])sombraLado(F,u===a?a:b,u===a?a+.22:b-.22,.04,h,.17,.45);
    if(t==='r'){ F.caja(a,b,.04,h,0,.1,'#8e9296'); for(let v=.12;v<h-.05;v+=.13)F.caja(a+.02,b-.02,v,v+.02,0,.112,'#74787c'); continue; }
    if(t==='f'){ const c=(a+b)/2,ft=h-.62; F.caja(a,b,.04,h,0,.07,marc); for(const s of [0,1]){ const p=s?c+.03:a+.08,q=s?b-.08:c-.03; for(const [v0,v1] of [[.2,.75],[.88,1.55],[1.68,ft-.1]]){ F.caja(p+.06,q-.06,v0,v1,0,.1,M2); F.caja(p+.13,q-.13,v0+.07,v1-.07,0,.13,marc); } } F.caja(c-.03,c+.03,.04,ft,0,.13,M2); F.caja(a,b,ft,ft+.09,0,.15,M2); interior(F,a+.1,b-.1,ft+.13,h-.06,.085,g,loc); for(let u=a+.3;u<b-.15;u+=.24)F.caja(u,u+.025,ft+.1,h-.04,.08,.11,marc); F.caja(c+.08,c+.13,1.05,1.25,.1,.17,'#d6b45c'); F.caja(c-.13,c-.08,1.05,1.25,.1,.17,'#d6b45c'); continue; }
    if(t==='b'){ interior(F,a,b,1.06,h,.04,g,loc); F.caja(a,b,.04,1.02,0,G+.02,marc); F.caja(a+.08,b-.08,.16,.9,0,G+.035,M2); F.caja(a-.04,b+.04,1.02,1.08,0,G+.16,'#e6ddcb'); sombra(F,a,b,h-.5,h,.06,.5); continue; }
    const base=t==='p'?.12:.46,top=h-(tarja||.07),n=Math.max(1,Math.round((b-a)/1.25)),w=(b-a)/n; if(t!=='p'){ F.caja(a,b,.04,base,0,.15,M2); F.caja(a+.08,b-.08,.12,base-.08,0,.17,marc); }
    for(let i=0;i<n;i++){ const p=a+i*w,q=p+w; interior(F,p+.055,q-.055,base+.05,top,.045,g,loc); F.caja(p,p+.055,base,top,.02,.13,marc); F.caja(q-.055,q,base,top,.02,.13,marc); F.caja(p,q,base,base+.055,.02,.13,marc); if(t==='p'){ const e=i%2?p+.12:q-.15; F.caja(e,e+.03,.95,1.45,.12,.18,'#c9c3b4'); } }
    F.caja(a,b,top,h,0,.13,marc); if(tarja){ interior(F,a+.06,b-.06,top+.07,h-.05,.135,g,loc); for(let i=1;i<n;i++)F.caja(a+i*w-.025,a+i*w+.025,top+.05,h,.1,.17,marc); } sombra(F,a,b,h-.55,h,.15,.42); }
  pany(x,u1); }
// cavallet de pissarra al costat de la porta
export function cavallet(m,circulos,x,z,g,hex='#b98a55'){ const c=Math.cos(g),s=Math.sin(g); for(const d of [-1,1])m.caja(x+s*d*.13,.02,z+c*d*.13,.55,.92,.03,hex,g); m.caja(x+s*.16,.14,z+c*.16,.45,.7,.02,'#2a2d2c',g); for(let i=0;i<4;i++)m.caja(x+s*.175,.28+i*.13,z+c*.175,[.3,.22,.32,.18][i],.025,.012,['#e9e4d4','#f0c95a','#e9e4d4','#e08a6a'][i],g); circulos.push({x,z,r:.3,h:.9}); }

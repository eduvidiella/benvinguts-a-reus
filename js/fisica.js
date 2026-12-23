// Colisiones en planta (paredes, circulos y cajas con altura: se puede saltar encima) y camara que no atraviesa edificios
import {dentro} from './kit.js';
import {altura as calle} from './piso.js';
import {enNavas,sueloNavas} from './navas.js';
const altura=(x,z)=>x>1500&&!enNavas(x,z)?0:enNavas(x,z)?sueloNavas(x,z):calle(x,z);
export const R=.32; const paredes=[],circ=[],caj=[],sol=[]; const T=6,mapa=new Map(); const K=(i,j)=>i*1000+j;
const casas=new Map(),ahi=(x,z)=>casas.get(K(Math.floor(x/12),Math.floor(z/12)))||[];
const mete=(o,x0,x1,z0,z1)=>{ for(let i=Math.floor((x0-1)/T);i<=Math.floor((x1+1)/T);i++)for(let j=Math.floor((z0-1)/T);j<=Math.floor((z1+1)/T);j++){ const k=K(i,j); if(!mapa.has(k))mapa.set(k,[]); mapa.get(k).push(o);} };
const cerca=(x,z)=>mapa.get(K(Math.floor(x/T),Math.floor(z/T)))||[];
export function prepara(solidos,circulos,cajas,muros=[]){ for(const {a,b} of muros)mete({t:0,a,b},Math.min(a[0],b[0]),Math.max(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[1],b[1])); for(const s of solidos){ const xs=s.p.map(q=>q[0]),zs=s.p.map(q=>q[1]); const o={...s,x0:Math.min(...xs),x1:Math.max(...xs),z0:Math.min(...zs),z1:Math.max(...zs)}; sol.push(o); for(let i=Math.floor((o.x0-.4)/12);i<=Math.floor((o.x1+.4)/12);i++)for(let j=Math.floor((o.z0-.4)/12);j<=Math.floor((o.z1+.4)/12);j++){ const k=K(i,j); if(!casas.has(k))casas.set(k,[]); casas.get(k).push(o); } if(s.y0===0)s.p.forEach((a,i)=>{ const b=s.p[(i+1)%s.p.length]; mete({t:0,a,b},Math.min(a[0],b[0]),Math.max(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[1],b[1])); }); }
  for(const c of circulos)pon(c); for(const c of cajas){ const r=Math.hypot(c.hx,c.hz); mete({t:2,...c,c:Math.cos(c.g),s:Math.sin(c.g)},c.x-r,c.x+r,c.z-r,c.z+r); } }
export function pon(c){ c.t=1; mete(c,c.x-c.r,c.x+c.r,c.z-c.r,c.z+c.r); return c; }
// empuja p={x,y,z} fuera de todo; devuelve altura del suelo bajo los pies
export function resuelve(p,r=R,ignora=null){ let toca=false; for(let v=0;v<3;v++){ let mov=false; for(const o of cerca(p.x,p.z)){ if(o===ignora)continue; let qx,qz,lim=r;
    if(o.t===0){ const dx=o.b[0]-o.a[0],dz=o.b[1]-o.a[1],l=dx*dx+dz*dz||1,k=Math.max(0,Math.min(1,((p.x-o.a[0])*dx+(p.z-o.a[1])*dz)/l)); qx=o.a[0]+dx*k; qz=o.a[1]+dz*k; }
    else { if(p.y>=o.h-.22)continue; if(o.t===1){ qx=o.x;qz=o.z;lim=r+o.r; } else { const X=(p.x-o.x)*o.c-(p.z-o.z)*o.s,Z=(p.x-o.x)*o.s+(p.z-o.z)*o.c; let cx=Math.max(-o.hx,Math.min(o.hx,X)),cz=Math.max(-o.hz,Math.min(o.hz,Z)); if(cx===X&&cz===Z){ if(o.hx-Math.abs(X)<o.hz-Math.abs(Z))cx=X>=0?o.hx+r:-o.hx-r; else cz=Z>=0?o.hz+r:-o.hz-r; p.x=o.x+cx*o.c+cz*o.s; p.z=o.z-cx*o.s+cz*o.c; mov=toca=true; continue; } qx=o.x+cx*o.c+cz*o.s; qz=o.z-cx*o.s+cz*o.c; } }
    const dx=p.x-qx,dz=p.z-qz,d=Math.hypot(dx,dz); if(d<lim-1e-4){ const e=(lim-d)/(d||1); p.x+=(d?dx:1)*e; p.z+=dz*e; mov=toca=true; } } if(!mov)break; } return toca; }
export function suelo(x,z,y){ let h=altura(x,z); for(const o of cerca(x,z)){ if(o.t===0||o.h>3||o.h>y+.24)continue; if(o.t===1){ if(Math.hypot(x-o.x,z-o.z)<o.r+.14)h=Math.max(h,o.h); } else { const X=(x-o.x)*o.c-(z-o.z)*o.s,Z=(x-o.x)*o.s+(z-o.z)*o.c; if(Math.abs(X)<o.hx+.14&&Math.abs(Z)<o.hz+.14)h=Math.max(h,o.h); } } return h; }
export function enPared(x,z){ return ahi(x,z).some(s=>s.y0===0&&x>s.x0&&x<s.x1&&z>s.z0&&z<s.z1&&dentro(x,z,s.p)); }
export function macizo(x,y,z){ for(const s of ahi(x,z))if(y>s.y0-.25&&y<s.y1+.3&&x>s.x0-.3&&x<s.x1+.3&&z>s.z0-.3&&z<s.z1+.3&&dentro(x,z,s.p))return true; return false; }

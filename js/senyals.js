// Passos de zebra, semafors (amb fases) i senyals verticals als llocs reals; tambe diu per on pot creuar la gent.
import * as T from '../lib/three.module.js';
import {color} from './kit.js';
import {VIAS,enCalzada} from './piso.js';
import {enCasa,zona} from './calles.js';
import {SENDAS} from './datos_ciudad.js';
import {OQUES} from './recorrido.js';
import {enRampa} from './hoyos.js';
import {TRAMS} from './transit_dades.js';
import {PASSOS,SEMAFORS,CEDIU} from './senyals_dades.js';
const seg=(x,z,a,b)=>{ const dx=b[0]-a[0],dz=b[1]-a[1],k=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1))); return [Math.hypot(x-a[0]-dx*k,z-a[1]-dz*k),k]; };
// tram de calçada mes proper: punt a l'eix, direccio i mig ample
const via=(x,z,lim=7,min=0)=>{ let m=lim,r=null; for(const v of VIAS)if(v.c>min)for(const s of v.s){ const [d,k]=seg(x,z,s.a,s.b); if(d<m){ m=d; r={v,s,c:v.c,x:s.a[0]+(s.b[0]-s.a[0])*k,z:s.a[1]+(s.b[1]-s.a[1])*k}; } } return r; };
export const ZEBRES=SENDAS.filter(s=>s.k==='cebra').map(s=>({p:s.p,sem:false}));
for(const [x,z,s] of PASSOS){ if(!zona(x,z)&&!zona(x+4,z)&&!zona(x,z+4))continue; const q=via(x,z,5); if(!q)continue; const v=ZEBRES.find(o=>seg(q.x,q.z,o.p[0],o.p[o.p.length-1])[0]<5); if(v){ v.sem=v.sem||!!s; continue; } const w=q.c+.35,nx=-q.s.uz,nz=q.s.ux; ZEBRES.push({p:[[q.x-nx*w,q.z-nz*w],[q.x+nx*w,q.z+nz*w]],sem:!!s}); }
for(const q of ZEBRES){ const a=q.p[0],b=q.p[q.p.length-1],L=Math.hypot(b[0]-a[0],b[1]-a[1])||1,e=.9; q.A=[a[0]-(b[0]-a[0])/L*e,a[1]-(b[1]-a[1])/L*e]; q.B=[b[0]+(b[0]-a[0])/L*e,b[1]+(b[1]-a[1])/L*e]; q.x=(a[0]+b[0])/2; q.z=(a[1]+b[1])/2; }
const aprop=(x,z,m)=>ZEBRES.some(q=>Math.abs(q.x-x)<18&&Math.abs(q.z-z)<18&&seg(x,z,q.A,q.B)[0]<m);
const RAV=/^(Plaça de Prim|Raval de )/; const GRANS=VIAS.filter(v=>(v.c>=2.05||v.c>1.5&&RAV.test(v.n))&&!/Cailà/.test(v.n)).flatMap(v=>v.s.map(s=>({s,c:v.c})));
const PETITS=VIAS.filter(v=>v.c>0&&v.c<2.05&&!RAV.test(v.n)||/Cailà/.test(v.n)).flatMap(v=>v.s.map(s=>({s,c:v.c||2.5})));
// carrer amb transit (o illa de la rotonda): a peu nomes s'hi passa per la zebra
export const vetat=(x,z)=>{ if(enRampa(x,z,.4))return true; if(Math.hypot(x-OQUES[0],z-OQUES[1])<15.4)return true; const ca=enCalzada(x,z); if(ca>-.15)return false; let ample=false; for(const {s,c} of GRANS){ if(Math.abs(s.a[0]-x)>s.L+c+6||Math.abs(s.a[1]-z)>s.L+c+6)continue; const d=seg(x,z,s.a,s.b)[0]; if(d<c-.1)return !aprop(x,z,1.9); if(d<c+6)ample=true; }
  // cruilles i rotondes: la calcada es mes ampla que el carril
  return ample&&ca<-.45&&!aprop(x,z,1.9)&&!PETITS.some(({s,c})=>Math.abs(s.a[0]-x)<s.L+c&&Math.abs(s.a[1]-z)<s.L+c&&seg(x,z,s.a,s.b)[0]<c+.4); };
export const zebraDe=(x,z,r)=>{ let m=r,o=null; for(const q of ZEBRES)for(const e of [0,1]){ const p=e?q.B:q.A,d=Math.hypot(p[0]-x,p[1]-z); if(d<m){ m=d; o=e?[q.B,q.A]:[q.A,q.B]; } } return o; };
// ---- semafors: dues fases per cruilla segons l'eix del carrer
export const LLUMS=[]; const CICLE=26; let hora=0; const estat=q=>{ const t=(hora+(q.eix?CICLE/2:0))%CICLE; return t<10?2:t<12?1:0; }; // 2 verd, 1 ambre, 0 vermell
export const vermell=q=>estat(q)===0;
export function senyals(m,d,{libre,circulos,sentit}){ const G='#8d9296',N='#23272a',W='#f4f4f0',V='#c4262c',B='#1f58a8'; const PER=[];
  const lloc=(x,z,ux,uz)=>{ for(const k of [0,-1.2,1.2,-2.4,2.4,-3.6])for(const f of [0,.35]){ const a=x+ux*k-uz*f,b=z+uz*k+ux*f; if(!enCasa(a,b)&&enCalzada(a,b)>.12&&libre(a,b,.3))return [a,b]; } return null; };
  const cara=(M,x,y,z,fx,fz,n,P,c)=>{ const k=color(c),q=P.map(([a,b])=>[x+fz*a+fx*n,y+b,z-fx*a+fz*n]); for(let i=1;i+1<q.length;i++)M.tri(q[0],q[i],q[i+1],k); };
  const pol=(n,r,g=0)=>Array.from({length:n},(_,i)=>[Math.cos(i/n*6.283+g)*r,Math.sin(i/n*6.283+g)*r]);
  const placa=(x,y,z,fx,fz,caps)=>{ const P=caps[0][0]; cara(m,x,y,z,-fx,-fz,-.05,P,G); caps.forEach(([q,c],i)=>cara(i?d:m,x,y,z,fx,fz,.075+i*.008,q,c)); };
  const pal=(x,z,h)=>{ m.prisma(x,z,.045,.045,0,h,6,G); circulos.push({x,z,r:.1,h}); };
  const TRI=r=>[[-r,r*.58],[0,-r*1.16],[r,r*.58]],QUA=r=>[[-r,-r],[r,-r],[r,r],[-r,r]],REC=(a,b)=>[[-a,-b],[a,-b],[a,b],[-a,b]];
  const cap=[]; const nou=(x,z,r=5)=>{ if(cap.some(q=>Math.hypot(q[0]-x,q[1]-z)<r))return false; cap.push([x,z]); return true; };
  // semafors de cotxes: columna a la dreta, cares cap al que arriba
  for(const [x,z,e] of SEMAFORS){ const q=via(x,z,5); if(!q||!zona(q.x,q.z))continue; const s=q.s,se=sentit(q.x,q.z,s.ux,s.uz)||e,ux=s.ux*se,uz=s.uz*se,p=lloc(q.x-uz*(q.c+.5),q.z+ux*(q.c+.5),ux,uz); if(!p||!nou(...p,3))continue; const [a,b]=p,g=Math.atan2(-ux,-uz); m.prisma(a,b,.09,.07,0,3.3,8,'#3a3f42'); m.caja(a-ux*.12,2.32,b-uz*.12,.32,.98,.2,N,g); circulos.push({x:a,z:b,r:.14,h:3.4}); const L={x:q.x,z:q.z,dx:ux,dz:uz,eix:Math.abs(ux)>Math.abs(uz),b:[]}; [2.5,2.81,3.12].forEach((y,i)=>L.b.push([a-ux*.235,y,b-uz*.235,-ux,-uz,.105,[2,1,0][i]])); LLUMS.push(L); }
  // passos: amb semafor de vianants o amb el quadrat blau
  for(const q of ZEBRES){ if(!zona(q.x,q.z))continue; const v=via(q.x,q.z,5); if(!v||v.c<2.05)continue; const s=v.s; if(q.sem){ for(const [P,O] of [[q.A,q.B],[q.B,q.A]]){ const L=Math.hypot(O[0]-P[0],O[1]-P[1])||1,fx=(O[0]-P[0])/L,fz=(O[1]-P[1])/L,p=lloc(P[0]-fz*1.95-fx*.1,P[1]+fx*1.95-fz*.1,-fx,-fz); if(!p)continue; m.prisma(p[0],p[1],.07,.06,0,2.7,8,'#3a3f42'); m.caja(p[0]+fx*.1,2,p[1]+fz*.1,.27,.62,.18,N,Math.atan2(fx,fz)); circulos.push({x:p[0],z:p[1],r:.12,h:2.8}); PER.push({eix:Math.abs(s.ux)<=Math.abs(s.uz),via:v,b:[[p[0]+fx*.2,2.16,p[1]+fz*.2,fx,fz,.09,2],[p[0]+fx*.2,2.45,p[1]+fz*.2,fx,fz,.09,0]]}); } continue; }
    const se=sentit(v.x,v.z,s.ux,s.uz); for(const e of se?[se]:[1,-1]){ const ux=s.ux*e,uz=s.uz*e,p=lloc(v.x-uz*(v.c+.45)-ux*2,v.z+ux*(v.c+.45)-uz*2,ux,uz); if(!p||!nou(...p,4))continue; pal(...p,2.75); placa(p[0],2.45,p[1],-ux,-uz,[[QUA(.3),B],[[[-.23,-.2],[.23,-.2],[0,.22]],W],[[[-.05,-.16],[.05,-.16],[.03,.06],[-.03,.06]],N]]); } }
  // cediu el pas i stop
  for(const [x,z,st] of CEDIU){ const q=via(x,z,5); if(!q||!zona(q.x,q.z))continue; const s=q.s,e=sentit(q.x,q.z,s.ux,s.uz)||1,ux=s.ux*e,uz=s.uz*e,p=lloc(q.x-uz*(q.c+.45),q.z+ux*(q.c+.45),ux,uz); if(!p||!nou(...p,3))continue; pal(...p,2.7); placa(p[0],2.42,p[1],-ux,-uz,st?[[pol(8,.33,.39),W],[pol(8,.3,.39),V],[REC(.2,.05),W]]:[[TRI(.36),V],[TRI(.22),W]]); // linia de cediu
    for(let n=sentit(q.x,q.z,s.ux,s.uz)?-q.c+.35:.4;n<q.c-.2;n+=.8){ const a=q.x-uz*n,b=q.z+ux*n; if(enCalzada(a,b)>-.2)continue; const k=color(W),f=(i,j)=>[a-uz*i+ux*j,-.096,b+ux*i+uz*j]; m.quad(f(-.22,-.2),f(-.22,.2),f(.22,.2),f(.22,-.2),k); } }
  // direccio prohibida al final dels carrers d'un sol sentit
  const grau=n=>TRAMS.filter(t=>t[0]===n||t[1]===n).length; for(const t of TRAMS){ const P=t[3],b=P[P.length-1]; if(TRAMS.some(o=>o[0]===t[1]&&o[1]===t[0])||grau(t[1])<3)continue; let i=P.length-2,l=0; while(i>0&&(l=Math.hypot(b[0]-P[i][0],b[1]-P[i][1]))<7)i--; const a=P[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]); if(L<9)continue; const ux=(b[0]-a[0])/L,uz=(b[1]-a[1])/L,q=via(b[0]-ux*7,b[1]-uz*7,4); if(!q||!zona(q.x,q.z)||Math.abs(q.s.ux*ux+q.s.uz*uz)<.85||sentit(q.x,q.z,ux,uz)!==1)continue; const p=lloc(q.x+uz*(q.c+.45),q.z-ux*(q.c+.45),ux,uz); if(!p||!nou(...p,9))continue; pal(...p,2.8); placa(p[0],2.5,p[1],ux,uz,[[pol(18,.32),V],[REC(.22,.055),W]]); }
  LLUMS.vianants=PER; }
// les llums son una sola malla de discos que nomes canvia de color quan toca
export function llums(esc){ const L=[...LLUMS,...(LLUMS.vianants||[])],n=L.reduce((a,q)=>a+q.b.length,0),K=['#ff3b2f','#ffb52e','#3dea7c'].map(c=>new T.Color(c)),OFF=['#3a1614','#3a2a12','#12301f'].map(c=>new T.Color(c)); if(!n)return ()=>{}; const m=new T.InstancedMesh(new T.CircleGeometry(1,12),new T.MeshBasicMaterial(),n),o=new T.Object3D(); let i=0; for(const q of L)for(const [x,y,z,fx,fz,r] of q.b){ o.position.set(x,y,z); o.rotation.y=Math.atan2(fx,fz); o.scale.setScalar(r); o.updateMatrix(); m.setMatrixAt(i,o.matrix); m.setColorAt(i++,OFF[0]); } m.frustumCulled=false; esc.add(m);
  let ant=-1; return dt=>{ hora+=dt; const f=Math.floor(hora*2); if(f===ant)return; ant=f; let i=0; for(const q of L){ let e=estat(q); if(q.via)e=e===1?0:e; for(const b of q.b)m.setColorAt(i++,b[6]===e?K[e]:OFF[b[6]]); } m.instanceColor.needsUpdate=true; }; }

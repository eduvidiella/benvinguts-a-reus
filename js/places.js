// Places petites refetes segons fotos del carrer (nomes referencia): Sabater i Esteve / les Aigues i la de Josep Anselm Clave
import {Marco,acabado,color,azar,semilla} from './kit.js';
import {arbol} from './flora.js';
const PI=Math.PI;
export function placesPetites(X,{circulos,cajas},AREAS){ const {m,d}=X; semilla(341);
  const banc=(x,z,g)=>{ m.caja(x,0,z,2,.4,.5,'#d9d9d4',g); m.caja(x,.4,z,2.1,.08,.6,'#f0f0ec',g); cajas.push({x,z,hx:1.05,hz:.3,g,h:.5}); };
  // ---- anell de gespa amb muret de formigo, palmeres i la font de mosaic blau
  const a=AREAS.find(q=>q.id===761248490).p,G='#bfc0bd'; for(let i=0;i<a.length;i++){ const p=a[i],q=a[(i+1)%a.length],L=Math.hypot(q[0]-p[0],q[1]-p[1]); if(L<.3)continue; for(const [u,v] of [[p,q],[q,p]]){ const F=Marco.entre(m,u,v); F.caja(-.06,L+.06,0,.66,-.04,.14,G); F.caja(-.06,L+.06,.66,.72,-.1,.18,'#d3d4d1'); for(let x=2;x<L-.5;x+=2)F.plano(x-.015,x+.015,.02,.64,.15,'#8f918e'); } }
  for(const [x,z,e] of [[-52.4,-336.6,1.15],[-49.4,-330.6,1.05],[-45.8,-326.6,1.2],[-41.6,-324.7,1.05],[-36.4,-328.4,1.2],[-31,-333.2,1.1],[-25.9,-337.8,1.2],[-23.2,-342.2,1.05],[-27.2,-347.7,1.15],[-32.6,-352.4,1.05],[-45.4,-343.9,1.15],[-40.4,-348.8,1.05]]){ arbol(m,d,x,z,'palmera',e); circulos.push({x,z,r:.4,h:8}); }
  { const x=-43.6,z=-334.8,g=-2.301,c=Math.cos(g),s=Math.sin(g),C=(u,y,n,w,h,p,k)=>m.caja(x+c*u+s*n,y,z-s*u+c*n,w,h,p,k,g),B='#5f93b8',W='#eef2f2'; C(0,0,0,10,.5,4.2,'#e4e8e6'); C(0,.5,0,10.2,.08,4.4,W); C(0,.52,0,9.5,.09,3.7,'#6fc0d2'); C(-.6,.5,-.5,7,.62,1.9,'#dfe7ea'); C(-.6,1.05,-.5,6.6,.1,1.5,'#7fcbd9'); for(const [q,n] of [[[x,z],2.13]]){ void q; for(const e of [-1,1])for(let u=-4.6;u<4.8;u+=.8){ C(u,.1,e*n,.36,.3,.06,B); C(u+.4,.18,e*n,.14,.14,.06,'#7fb0cc'); } } for(let i=0;i<9;i++){ const u=-3.4+i*.72,h=i%4===1?1.9:.85,px=x+c*u-s*.5,pz=z-s*u-c*.5; for(let k=0;k<(i%4===1?1:3);k++)d.prisma(px+(azar()-.5)*.35,pz+(azar()-.5)*.35,.05,.02,1.1,1.1+h*(.8+azar()*.25),5,'#f4fafb'); } cajas.push({x,z,hx:5.1,hz:2.2,g,h:1.2}); }
  for(const [x,z] of [[-36.4,-337.6],[-33.8,-340],[-31.2,-342.4],[-37,-344.6]])banc(x,z,.73);
  // ---- Josep Anselm Clave: pavimentada, amb arbres, bancs i paperera
  for(const [x,z] of [[3,-287.6],[8.6,-292.8],[13.6,-297.6]]){ m.caja(x,0,z,1.2,.05,1.2,'#8a7a62',.73); arbol(m,d,x,z,'om',1.05); circulos.push({x,z,r:.3,h:7}); }
  for(const [x,z] of [[.4,-283.2],[6.2,-289.4],[16.4,-299.2]])banc(x,z,.73); m.prisma(4.6,-282.4,.28,.28,0,.85,10,'#6b7076'); }

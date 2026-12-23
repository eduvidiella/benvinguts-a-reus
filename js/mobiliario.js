// Farolas, bancos, terrazas, jardineras y cierres de calle. Posiciones de farolas, bancos, contenedores y buzon: OpenStreetMap.
import {RECORTE} from './hoyos.js';
import {Malla,Marco,azar,semilla} from './kit.js';
import * as T from '../lib/three.module.js';
const NEGRO='#2c2c31';
export const FAROLAS=[[.8,-19.6],[18,.9],[-2,19.8],[-22,-1.8]];
export const BANCOS=[[3.5,-15.5],[14.5,2.3],[.4,15.7],[-1.3,-16.7],[-4.5,16.2],[-17.9,1.6],[14.7,-2.1],[-17.3,-3.8]];
export const cajas=[]; // {x,z,hx,hz,g,h}
export const circulos=[]; // {x,z,r,h}
export const sillas=[]; // sitios para sentar vecinos
export function amuebla(){
  semilla(42); const m=Malla.crece(60000),luz=new Malla();
  const farola=(x,z)=>{ m.prisma(x,z,.75,.7,0,.35,8,'#5b5a5c'); m.prisma(x,z,.55,.5,.35,1.35,8,'#4a494c'); m.prisma(x,z,.62,.62,1.35,1.5,8,'#5b5a5c'); m.prisma(x,z,.3,.13,1.5,2.4,8,NEGRO); m.prisma(x,z,.11,.09,2.4,4.6,6,NEGRO); m.prisma(x,z,.24,.24,3,3.15,6,NEGRO); m.prisma(x,z,.22,.22,4.1,4.25,6,NEGRO);
    const fl=(a,b,c)=>{ luz.prisma(a,b,.14,.26,c,c+.5,6,'#ffe3a6'); m.prisma(a,b,.3,.12,c+.5,c+.72,6,NEGRO); m.prisma(a,b,.05,0,c+.7,c+.95,4,NEGRO); m.prisma(a,b,.08,.15,c-.12,c,6,NEGRO); };
    for(let i=0;i<5;i++){ const a=i/5*6.283+.3,c=Math.cos(a),s=Math.sin(a); m.caja(x+c*.5,4.05,z+s*.5,1,.07,.07,NEGRO,-a); m.caja(x+c*.3,3.75,z+s*.3,.6,.05,.05,NEGRO,-a); m.caja(x+c*.6,3.75,z+s*.6,.05,.33,.05,NEGRO,-a); m.caja(x+c*.98,4.05,z+s*.98,.07,.35,.07,NEGRO,-a); fl(x+c*.98,z+s*.98,4.4); } fl(x,z,5); circulos.push({x,z,r:.75,h:1.5}); };
  FAROLAS.forEach(p=>farola(...p));
  const puestos=[],banco=(x,z,g)=>{ if(puestos.some(q=>Math.hypot(q[0]-x,q[1]-z)<1.3))return false; puestos.push([x,z]); for(let i=0;i<4;i++){ const d=-.2+i*.14; m.caja(x+Math.sin(g)*d,.44,z+Math.cos(g)*d,1.9,.05,.1,'#3a3433',g); } for(let i=0;i<4;i++)m.caja(x-Math.sin(g)*(.27+i*.03),.56+i*.12,z-Math.cos(g)*(.27+i*.03),1.9,.05,.05,'#3a3433',g); for(const s of [-.92,0,.92]){ const X=x+Math.cos(g)*s,Z=z-Math.sin(g)*s; m.caja(X,0,Z,.07,.44,.5,NEGRO,g); m.caja(X-Math.sin(g)*.33,.44,Z-Math.cos(g)*.33,.07,.58,.07,NEGRO,g); if(s)m.caja(X,.66,Z,.07,.05,.5,NEGRO,g); } cajas.push({x,z,hx:.98,hz:.34,g,h:.5}); return true; };
  // el respaldo da a la farola y se mira hacia el centro
  BANCOS.forEach(([x,z])=>banco(x,z,Math.atan2(-1.3-x,-.2-z)));
  // jardineras redondas
  const maceta=(x,z,r=.85,flor='#c23a4a')=>{ m.prisma(x,z,.25,.3,0,.18,8,NEGRO); m.prisma(x,z,.4,r,.18,.62,10,'#3f4145'); m.prisma(x,z,r*.93,r*.93,.62,.66,10,'#5a4634'); m.bola(x,.85,z,r*.55,'#5f8a4b',7,4,.95); m.bola(x+.1,1.05,z-.05,r*.4,'#74a058',6,4,.9); for(let i=0;i<9;i++){ const a=i/9*6.283+azar()*.3; m.bola(x+Math.cos(a)*r*.72,.74,z+Math.sin(a)*r*.72,.11,i%3?flor:'#f3ead6',4,3); } circulos.push({x,z,r:r*.95,h:.66}); };
  const U=(a,b,n,d)=>{ const L=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/L,(b[1]-a[1])/L]; return Array.from({length:n},(_,i)=>{const k=n===1?.5:i/(n-1);return[a[0]+(b[0]-a[0])*k-u[1]*d,a[1]+(b[1]-a[1])*k+u[0]*d];}); };
  U([-14.6,25.2],[-20,18.8],4,2.6).forEach(p=>maceta(...p)); [[-24.6,-4.4],[2.9,-22.2],[20.6,-1.6],[.9,21.7]].forEach(p=>maceta(...p,.8,'#e0a63a'));
  // mesas, sillas y sombrillas
  const mesa=(x,z)=>{ m.prisma(x,z,.24,.22,0,.05,6,'#8d8f92'); m.prisma(x,z,.035,.035,.05,.7,5,'#8d8f92'); m.prisma(x,z,.37,.37,.7,.745,9,'#d9d4c8'); circulos.push({x,z,r:.4,h:.75}); if(azar()<.55){ m.prisma(x+.1,z,.045,.05,.745,.88,5,'#b5472e'); m.prisma(x-.12,z+.1,.05,.05,.745,.83,5,'#f4efe2'); } };
  const silla=(x,z,g,c)=>{ m.caja(x,.42,z,.4,.045,.4,c,g); m.caja(x-Math.sin(g)*.19,.5,z-Math.cos(g)*.19,.4,.36,.035,c,g); for(const a of [-.17,.17]){ m.caja(x+Math.cos(g)*a+Math.sin(g)*.16,0,z-Math.sin(g)*a+Math.cos(g)*.16,.035,.42,.035,'#a9adb1',g); m.caja(x+Math.cos(g)*a-Math.sin(g)*.18,0,z-Math.sin(g)*a-Math.cos(g)*.18,.035,.86,.035,'#a9adb1',g);} };
  const grupo=(x,z,g,c,n=3)=>{ mesa(x,z); for(let i=0;i<n;i++){ const a=g+i*6.283/n; const X=x+Math.sin(a)*.72,Z=z+Math.cos(a)*.72; silla(X,Z,a+Math.PI,c); sillas.push({x:X,z:Z,g:a+Math.PI}); circulos.push({x:X,z:Z,r:.24,h:.45}); } };
  const sombrilla=(x,z,r=1.75,g=0,hex='#efe8d8',h=2.55)=>{ m.prisma(x,z,.3,.3,0,.08,6,NEGRO); m.prisma(x,z,.045,.045,.08,h+.5,5,'#d8d3c6'); m.prisma(x,z,r*1.41,.05,h,h+.72,4,hex,{giro:g+Math.PI/4,tapa:false}); m.prisma(x,z,r*1.41,r*1.41,h-.18,h,4,'#e2d9c5',{giro:g+Math.PI/4,tapa:false}); const k=.02; m.prisma(x,z,.05,r*1.4,h+.7-k,h-k,4,'#cfc4ad',{giro:g+Math.PI/4,tapa:false}); circulos.push({x,z,r:.14,h:9}); };
  const plegada=(x,z)=>{ m.prisma(x,z,.3,.3,0,.08,6,NEGRO); m.prisma(x,z,.05,.05,.08,1,5,NEGRO); m.prisma(x,z,.24,.17,.95,1.7,6,'#e9e0cd'); m.prisma(x,z,.17,.03,1.7,2.95,6,'#efe8d8'); circulos.push({x,z,r:.26,h:3}); };
  const terraza=(a,b,d,cols,filas,c,o={})=>{ const L=Math.hypot(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/L,uz=(b[1]-a[1])/L,g=Math.atan2(-uz,ux),P=(u,n)=>[a[0]+ux*u-uz*n,a[1]+uz*u+ux*n]; for(let i=0;i<cols;i++)for(let j=0;j<filas;j++){ const u=(i+.5)*L/cols,p=P(u,d+j*2); grupo(...p,g+(azar()-.5)*.8,c,3); } const s=o.somb||0; for(let i=0;i<s;i++){ const p=P((i+.5)*L/s,d+(filas-1)); (o.cerr?plegada:(x,z)=>sombrilla(x,z,Math.min(1.75,L/s/2-.12),g))(...p); } return P; };
  // Casa Navas -> Gaudi Centre (lado suroeste)
  terraza([-22,16.5],[-28.2,10],1.5,3,2,'#8a4a3a',{somb:2}); terraza([-29.4,8.7],[-36.8,1],1.5,4,2,'#3f5f7a',{somb:3});
  // delante del Gaudi Centre
  terraza([-34.6,-7.8],[-25.2,-14.9],1.5,4,2,'#d8a14e',{somb:3});
  // Florida y Barbera
  terraza([-18.4,-20.1],[-13.6,-23.7],1.4,2,1,'#5b4438',{somb:1}); terraza([-12.8,-24.2],[-9.9,-26.4],1.4,1,1,'#8c3a34',{somb:1});
  // Pinyol y Coder con pantalla de cristal baja
  { const P=terraza([18.6,-25.1],[29.6,-12.4],1.7,6,2,'#6b3f3a',{somb:6,cerr:true}); const L=16.8,F=new Marco(m,...P(0,4.6),(29.6-18.6)/16.8,(12.7)/16.8); for(let u=.2;u<15;u+=2.4){ if(Math.abs(u-7.4)<1)continue; F.caja(u,u+2.1,.05,.62,0,.06,'#4b4d52',true); F.caja(u,u+2.1,.62,1,0.01,.05,'#a9bcc0',true); const q=F.P(u+1.05,0,.03); cajas.push({x:q[0],z:q[2],hx:1.05,hz:.07,g:Math.atan2(-F.uz,F.ux),h:1}); } }
  // lado sureste
  terraza([24.8,11.8],[19.3,17],1.3,3,1,'#8c3a34',{somb:2}); terraza([6.2,29.4],[2.4,33],1.4,2,2,'#8c3a34',{somb:1}); terraza([39,-1.6],[30,6.8],1.4,4,2,'#4f5963',{somb:3});
  // contenedores y buzon
  [[12,20.3],[13.9,18.6],[15.6,16.9]].forEach(([x,z],i)=>{ x-=.8;z-=.8; const g=.76; m.caja(x,.1,z,1.25,1,1,['#d6b23c','#4a7fa8','#5d8a55'][i],g); m.caja(x,1.1,z,1.33,.14,1.08,'#4c4f52',g); cajas.push({x,z,hx:.66,hz:.54,g,h:1.24}); });
  { const x=33.7,z=-11.4; m.prisma(x,z,.3,.3,.1,1.25,9,'#e8bf2f'); m.prisma(x,z,.33,.1,1.25,1.5,9,'#e8bf2f'); m.caja(x-.25,1,z+.05,.1,.06,.3,NEGRO,-.8); circulos.push({x,z,r:.34,h:1.5}); }
  // quiosco de flores no: solo un caballete de menu
  for(const [x,z,g] of [[-21.4,12.6,2.2],[8.2,24.4,-2.4]]){ m.caja(x,0,z,.55,.95,.08,'#6b4a34',g); m.caja(x+Math.sin(g)*.05,.12,z+Math.cos(g)*.05,.45,.75,.02,'#2f3f38',g); circulos.push({x,z,r:.32,h:.95}); }
  // ---- cierres de calle: cada uno distinto
  const bolardos=(a,b,n)=>U(a,b,n,0).forEach(([x,z])=>{ m.prisma(x,z,.11,.09,0,.85,6,NEGRO); m.bola(x,.9,z,.12,NEGRO,6,4); circulos.push({x,z,r:.13,h:1}); });
  const muro=(a,b,h=9)=>{ const x=(a[0]+b[0])/2,z=(a[1]+b[1])/2; cajas.push({x,z,hx:Math.hypot(b[0]-a[0],b[1]-a[1])/2+.6,hz:.35,g:Math.atan2(-(b[1]-a[1]),b[0]-a[0]),h}); };
  const setos=(a,b,n)=>{ U(a,b,n,0).forEach(([x,z])=>{ const g=Math.atan2(-(b[1]-a[1]),b[0]-a[0]); m.caja(x,0,z,1.15,.6,.6,'#8a5b3c',g); m.caja(x,.6,z,1.02,.75,.48,'#5f8a4b',g); m.bola(x,1.4,z,.42,'#74a058',6,4); }); muro(a,b); };
  const obra=(a,b,n)=>{ U(a,b,n,0).forEach(([x,z],i)=>{ const g=Math.atan2(-(b[1]-a[1]),b[0]-a[0]); for(const y of [.45,.85])m.caja(x,y,z,1.25,.2,.06,(i%2?'#d9553b':'#f1e8d8'),g); for(const s of [-.5,.5])m.caja(x+Math.cos(g)*s,0,z-Math.sin(g)*s,.07,1.1,.4,'#d9a53b',g); }); muro(a,b); };
  const furgo=(x,z,g,c)=>{ m.caja(x,.35,z,2,1.75,4.4,c,g); m.caja(x+Math.sin(g)*2.6,.35,z+Math.cos(g)*2.6,1.95,.85,1,c,g); m.caja(x+Math.sin(g)*2.25,1.2,z+Math.cos(g)*2.25,1.8,.8,.5,'#5a6b76',g); for(const a of [-1.4,1.9])for(const s of [-.92,.92]){ m.caja(x+Math.sin(g)*a+Math.cos(g)*s,0,z+Math.cos(g)*a-Math.sin(g)*s,.24,.7,.7,'#29292c',g);} m.caja(x+Math.cos(g)*1.01,1,z-Math.sin(g)*1.01,.02,.5,2.6,'#c9553f',g); m.caja(x-Math.cos(g)*1.01,1,z+Math.sin(g)*1.01,.02,.5,2.6,'#c9553f',g); cajas.push({x,z,hx:1.05,hz:3.1,g,h:2.1}); };
  const cierre={setos,obra,furgo,muro,bolardos};
  return {m,luz,cierre,maceta,grupo,sombrilla,banco,circulos};
}
// Suelo: losas grises alrededor y piedra calida en el centro, como en las fotos
export function suelos(){
  semilla(5); const g=new T.Group();
  const lienzo=(w,h,f)=>{ const c=document.createElement('canvas'); c.width=w;c.height=h; f(c.getContext('2d'),w,h); const t=new T.CanvasTexture(c); t.colorSpace=T.SRGBColorSpace; t.anisotropy=8; return t; };
  const mezcla=(a,b,k)=>{ const p=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)),x=p(a),y=p(b); return `rgb(${x.map((v,i)=>Math.round(v+(y[i]-v)*k)).join()})`; };
  const gris=lienzo(1024,1024,(q,w,h)=>{ q.fillStyle='#82868a'; q.fillRect(0,0,w,h); const f=32,a=w/16; for(let j=0;j<f;j++)for(let i=-1;i<16;i++){ q.fillStyle=mezcla('#8f9498','#a5a8a8',azar()); q.fillRect(i*a+(j%2)*a/2+1,j*h/f+1,a-2,h/f-2); if(i===-1&&j%2){q.fillRect(15.5*a+1,j*h/f+1,a-2,h/f-2);} } });
  gris.wrapS=gris.wrapT=T.RepeatWrapping; gris.repeat.set(150,150);
  const base=new T.Mesh(new T.PlaneGeometry(1500,1500).rotateX(-Math.PI/2).rotateY(-.85),new T.MeshLambertMaterial({map:gris})); base.receiveShadow=true; base.material.onBeforeCompile=s=>{ s.vertexShader='varying vec2 vPz;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvPz=position.xz;'); s.fragmentShader='varying vec2 vPz;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n'+RECORTE('vPz')); }; base.position.y=-.26; g.add(base);
  // centro: cuadrado girado de esquinas redondeadas que pasa por fuera de las farolas
  const c=[-1.3,-.2],k=1.17,es=FAROLAS.map(p=>[c[0]+(p[0]-c[0])*k,c[1]+(p[1]-c[1])*k]),forma=(d)=>{ const s=new T.Shape(),r=4.5; es.forEach((p,i)=>{ const a=es[(i+3)%4],b=es[(i+1)%4],q=(t)=>{const L=Math.hypot(t[0]-p[0],t[1]-p[1]);return[p[0]+(t[0]-p[0])*r/L,p[1]+(t[1]-p[1])*r/L];},x=q(a),y=q(b),e=v=>[c[0]+(v[0]-c[0])*d,c[1]+(v[1]-c[1])*d]; const X=e(x),P=e(p),Y=e(y); i?s.lineTo(X[0],-X[1]):s.moveTo(X[0],-X[1]); s.quadraticCurveTo(P[0],-P[1],Y[0],-Y[1]); }); s.closePath(); return s; };
  const S=50; const piedra=lienzo(2048,2048,(q,w,h)=>{ q.fillStyle='#8a7a6c'; q.fillRect(0,0,w,h); const f=100,al=h/f; const ruido=(x,y)=>(Math.sin(x*.9+Math.sin(y*.7)*1.7)+Math.sin(y*1.1+x*.35))*.25+.5; for(let j=0;j<f;j++){ let x=-azar()*40; while(x<w){ const a=(.55+azar()*.75)*w/S; const n=ruido(x/w*9,j/f*9)+(azar()-.5)*.75; q.fillStyle=n<.3?mezcla('#a69a90','#b5aaa0',azar()):n<.62?mezcla('#b39c86','#bda891',azar()):n<.92?mezcla('#c2a688','#cab197',azar()):mezcla('#cfb795','#bb9474',azar()); q.fillRect(x+1,j*al+1,a-2,al-2); x+=a; } } });
  const pon=(d,y,mat,uv)=>{ const G=new T.ShapeGeometry(forma(d),6).rotateX(-Math.PI/2); if(uv){ const p=G.attributes.position,u=G.attributes.uv,ca=Math.cos(.84),sa=Math.sin(.84); for(let i=0;i<p.count;i++){ const x=p.getX(i),z=p.getZ(i); u.setXY(i,.5+(x*ca+z*sa)/S,.5+(-x*sa+z*ca)/S); } } const M=new T.Mesh(G,mat); M.position.y=y; M.receiveShadow=true; g.add(M); };
  pon(1.018,.012,new T.MeshLambertMaterial({color:'#c9b48c'})); pon(1,.022,new T.MeshLambertMaterial({map:piedra}),true);
  // tapa de registro y placas
  const tp=new T.Mesh(new T.CircleGeometry(.45,12).rotateX(-Math.PI/2),new T.MeshLambertMaterial({color:'#5d5a58'})); tp.position.set(-6,.03,24.5); tp.receiveShadow=true; g.add(tp);
  return g;
}

// Piezas basicas para construir la plaza con colores planos (todo acaba en una sola malla)
import * as T from '../lib/three.module.js';
export const C = new Map();
// 2 sillares, 6 ladrillo o baldosa, 7 azulejo en rombos (Casa Laguna)
// tipo de superficie segun el color: 0 lisa, 1 estuco o piedra, 3 teja, 4 madera, 5 hojas (el material le pone la textura)
const TIPO=new Map(); for(const h of '#b96f4c #ad6a4c #b9795a #c08a68 #a8603f #b0603f #b4694a #a8685a #a35d50 #b06e52 #a9674a #c08057'.split(' '))TIPO.set(h,3); for(const h of '#7a4a30 #8a5a3c #6b4630 #5a3a34 #8a6a44 #8c6644 #9a6a38 #7a5028 #4a3226 #35241c #3a2a24 #2a1e1a #b98a4c #6d5646 #a8683a #8a5a34 #6d4327 #7a4324 #5d331c #5b3522 #c2a578 #a98a64 #9a6f42 #6b4a34 #5a4334 #8a5b3c #8c3f34 #3f7a55 #4a5a50'.split(' '))TIPO.set(h,4); for(const h of '#5f8a4b #74a058 #4f7a44 #527a42 #5b7f4a #6e9152'.split(' '))TIPO.set(h,5); for(const h of '#2f2d33 #2c2c31'.split(' '))TIPO.set(h,0); for(const h of '#46586a #6f8796 #4d5d6c #6f7f8a #5d6b76 #7f919c #8fa2ae #54697c #8c7a5e #4a4744 #7f939e'.split(' '))TIPO.set(h,9);
for(const [t,l] of [[2,'#d8c39a #cbb48a #d9caa8 #d3bd94 #c3b08c'],[6,'#9c594e #55a794'],[7,'#6f8cc8']])for(const h of l.split(' '))TIPO.set(h,t);
// color con acabado propio (cambia una milesima el tono si ese color ya tiene otro)
export function acabado(h,t){ let n=parseInt(h.slice(1),16); for(;;n^=1,n+=2){ const k='#'+n.toString(16).padStart(6,'0'); if(!TIPO.has(k)&&!C.has(k)){TIPO.set(k,t);return k;} if(TIPO.get(k)===t)return k; } }
export function color(h){ let c=C.get(h); if(!c){ const k=new T.Color(h); c=[k.r,k.g,k.b]; c.m=TIPO.has(h)?TIPO.get(h):(k.r+k.g+k.b<.12?0:1); C.set(h,c);} return c; }
let s=7; export const azar=()=>{ s=(s*16807)%2147483647; return s/2147483647; };
export const semilla=n=>{ s=(n*7919)%2147483646+1; };
export const elige=a=>a[Math.floor(azar()*a.length)];

// sombras pintadas: degradados que caen de cada saliente sobre la pared (una sola malla transparente)
export const SOMBRA={p:[],a:[]};
const degrada=(A,B,C,D,ab,ar)=>{ SOMBRA.p.push(...A,...B,...C,...A,...C,...D); SOMBRA.a.push(ab,ab,ar,ab,ar,ar); };
export function sombra(F,u0,u1,v0,v1,n,arriba,abajo=0){ degrada(F.P(u0,v0,n),F.P(u1,v0,n),F.P(u1,v1,n),F.P(u0,v1,n),abajo,arriba); }
export function sombraLado(F,u0,u1,v0,v1,n,a){ SOMBRA.p.push(...F.P(u0,v0,n),...F.P(u1,v0,n),...F.P(u1,v1,n),...F.P(u0,v0,n),...F.P(u1,v1,n),...F.P(u0,v1,n)); SOMBRA.a.push(a,0,0,a,0,a); }
export function mallaSombras(t=34){ const z=new Map(),{p,a}=SOMBRA; for(let i=0;i<a.length;i+=6){ const k=Math.floor(p[i*3]/t)*1000+Math.floor(p[i*3+2]/t); if(!z.has(k))z.set(k,[]); z.get(k).push(i); } const M=new T.MeshBasicMaterial({color:'#25101c',transparent:true,depthWrite:false,vertexColors:true,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),g=new T.Group(); for(const l of z.values()){ const P=new Float32Array(l.length*18),C=new Uint8Array(l.length*24).fill(255); l.forEach((i,j)=>{ for(let k=0;k<18;k++)P[j*18+k]=p[i*3+k]; for(let k=0;k<6;k++)C[j*24+k*4+3]=Math.round(a[i+k]*255); }); const G=new T.BufferGeometry(); G.setAttribute('position',new T.BufferAttribute(P,3)); G.setAttribute('color',new T.BufferAttribute(C,4,true)); G.computeBoundingSphere(); ligera(G); const m=new T.Mesh(G,M); m.matrixAutoUpdate=false; g.add(m); } SOMBRA.p=[];SOMBRA.a=[]; return g; }

// una vez en la grafica, la copia en memoria sobra
export const ligera=g=>{ const f=function(){ this.array=null; }; for(const k in g.attributes)g.attributes[k].onUpload(f); if(g.index)g.index.onUpload(f); };
function copiaL(us,n,p,m,c,a,P,N,C){ for(let k=0;k<n;k++){ const u=us[k]|0,v=u*3|0,e=k*3|0,f=k*4|0; P[e]=p[v];P[e+1]=p[v+1];P[e+2]=p[v+2]; N[f]=(m[v]*127+128.5|0)-128; N[f+1]=(m[v+1]*127+128.5|0)-128; N[f+2]=(m[v+2]*127+128.5|0)-128; const r=c[v],g=c[v+1],b=c[v+2]; C[f]=r>=1?255:r*255+.5|0; C[f+1]=g>=1?255:g*255+.5|0; C[f+2]=b>=1?255:b*255+.5|0; C[f+3]=(a[u]|0)*25; } }
function hazGeo(P,N,C,idx,n){ const g=new T.BufferGeometry(); g.setAttribute('position',new T.BufferAttribute(P,3)); g.setAttribute('normal',new T.BufferAttribute(N,4,true)); g.setAttribute('color',new T.BufferAttribute(C,4,true)); g.setIndex(n>65535?new T.BufferAttribute(new Uint32Array(idx),1):new T.BufferAttribute(new Uint16Array(idx),1)); return g; }
export class Malla{
  static celda(l){ let v=0,i=0; for(const s of l){v+=s[0].V;i+=s[0].I;} const m=new Fija(16); m.tope=v; m.p=new Float32Array(v*3); m.n=new Int8Array(v*4); m.c=new Uint8ClampedArray(v*4); m.i=new Uint32Array(i); m.vistas(); m.acaba=()=>hazGeo(m.p,m.n,new Uint8Array(m.c.buffer),m.i,v); return m; }
  static fija(v){ return new Fija(v); }
  static crece(v){ return new Crece(v); }
  nv(){ return this.p.length/3; }
  tira(){ this.p=this.n=this.c=this.i=this.a=null; }
  constructor(){ this.p=[]; this.n=[]; this.c=[]; this.i=[]; this.a=[]; }
  tri(a,b,c,k,kb,kc){
    const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];
    let x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx; const l=Math.hypot(x,y,z)||1; x/=l;y/=l;z/=l;
    const v=this.p.length/3; const t=k.m||0; this.a.push(t,t,t); this.i.push(v,v+1,v+2); this.p.push(...a,...b,...c); for(let i=0;i<3;i++)this.n.push(x,y,z); this.c.push(...k,...(kb||k),...(kc||k));
  }
  quad(a,b,c,d,k,arriba){ const q=arriba||k,ux=c[0]-a[0],uy=c[1]-a[1],uz=c[2]-a[2],vx=d[0]-b[0],vy=d[1]-b[1],vz=d[2]-b[2]; let x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx; const l=Math.hypot(x,y,z)||1; x/=l;y/=l;z/=l;
    const v=this.p.length/3; const t=k.m||0; this.a.push(t,t,t,t); this.i.push(v,v+1,v+2,v,v+2,v+3); this.p.push(a[0],a[1],a[2],b[0],b[1],b[2],c[0],c[1],c[2],d[0],d[1],d[2]); this.n.push(x,y,z,x,y,z,x,y,z,x,y,z); this.c.push(k[0],k[1],k[2],k[0],k[1],k[2],q[0],q[1],q[2],q[0],q[1],q[2]); }
  // caja en ejes del mundo girada "g" alrededor de y
  caja(x,y,z,w,h,d,hex,g=0){ const c=Math.cos(g),n=Math.sin(g); new Marco(this,x-c*w/2,z+n*w/2,c,-n,y).caja(0,w,0,h,-d/2,d/2,hex,true); }
  // prisma/cono de n lados
  prisma(x,z,r0,r1,y0,y1,n,hex,{giro=0,tapa=true,base=false,ini=0,fin=Math.PI*2}={}){
    const k=color(hex),P=(r,y,a)=>[x+Math.cos(a+giro)*r,y,z+Math.sin(a+giro)*r];
    for(let i=0;i<n;i++){ const a=ini+(fin-ini)*i/n,b=ini+(fin-ini)*(i+1)/n;
      if(r1>0) this.quad(P(r0,y0,b),P(r0,y0,a),P(r1,y1,a),P(r1,y1,b),k); else this.tri(P(r0,y0,b),P(r0,y0,a),[x,y1,z],k);
      if(tapa&&r1>0) this.tri([x,y1,z],P(r1,y1,b),P(r1,y1,a),k);
      if(base) this.tri([x,y0,z],P(r0,y0,a),P(r0,y0,b),k); } }
  bola(x,y,z,r,hex,n=6,m=4,ay=1){ const k=color(hex),P=(i,j)=>{const a=i/n*Math.PI*2,b=j/m*Math.PI;return[x+Math.sin(b)*Math.cos(a)*r,y+Math.cos(b)*r*ay,z+Math.sin(b)*Math.sin(a)*r]};
    const n0=this.nv(); for(let i=0;i<n;i++)for(let j=0;j<m;j++){ if(j>0)this.tri(P(i,j),P(i+1,j),P(i+1,j+1),k); if(j<m-1)this.tri(P(i,j),P(i+1,j+1),P(i,j+1),k); } for(let v=n0,Q=this.nv();v<Q;v++){ const q=v*3,a=this.p[q]-x,b=(this.p[q+1]-y)/ay,c=this.p[q+2]-z,l=Math.sqrt(a*a+b*b+c*c)||1; this.nor(v,a/l,b/l,c/l); } }
  // poligono (x,z) extruido
  bloque(poli,y0,y1,hex,{techo=null,suelo=false}={}){
    const k=color(hex),osc=Object.assign(k.map(v=>v*.86),{m:k.m}),A=area(poli); const p=A>0?poli:[...poli].reverse();
    for(let i=0;i<p.length;i++){ const a=p[i],b=p[(i+1)%p.length]; this.quad([b[0],y0,b[1]],[a[0],y0,a[1]],[a[0],y1,a[1]],[b[0],y1,b[1]],osc,k); }
    const v=p.map(q=>new T.Vector2(q[0],q[1])),t=T.ShapeUtils.triangulateShape(v,[]),kt=color(techo||hex);
    for(const [a,b,c] of t){ this.tri([p[a][0],y1,p[a][1]],[p[c][0],y1,p[c][1]],[p[b][0],y1,p[b][1]],kt); if(suelo)this.tri([p[a][0],y0,p[a][1]],[p[b][0],y0,p[b][1]],[p[c][0],y0,p[c][1]],k); } }
  // reparte los triangulos en trozos de "t" metros para descartar los que quedan fuera de camara
  trozos(t){ const z=new Map(),{p,i:I}=this; for(let k=0;k<I.length;k+=3){ const a=I[k]*3,b=I[k+1]*3,c=I[k+2]*3,q=Math.floor((p[a]+p[b]+p[c])/3/t)*1000+Math.floor((p[a+2]+p[b+2]+p[c+2])/3/t); let o=z.get(q); if(!o){o=[];z.set(q,o);} o.push(I[k],I[k+1],I[k+2]); }
    const ma=new Int32Array(p.length/3).fill(-1); return [...z.values()].map(o=>{ const us=[]; for(let k=0;k<o.length;k++){ const v=o[k]; if(ma[v]<0){ma[v]=us.length;us.push(v);} o[k]=ma[v]; } const g=this.saca(us,o); for(const v of us)ma[v]=-1; return g; }); }
  // normales y colores en bytes: ocupa menos de la mitad
  saca(us,idx){ const n=us.length,P=new Float32Array(n*3),N=new Int8Array(n*4),C=new Uint8Array(n*4); copiaL(us,n,this.p,this.n,this.c,this.a,P,N,C); return hazGeo(P,N,C,idx,n); }
  nor(v,x,y,z){ const q=v*3; this.n[q]=x;this.n[q+1]=y;this.n[q+2]=z; }
  eje(v,k){ return this.n[v*3+k]; }
  tinta(v,r,g,b){ const q=v*3; this.c[q]=r;this.c[q+1]=g;this.c[q+2]=b; }
  geo(){ return this.saca(Array.from({length:this.p.length/3},(_,i)=>i),this.i); }
}
// Almacen fijo que se reutiliza de una manzana a otra: escribe directo en memoria y no deja basura que recoger
class Fija extends Malla{
  constructor(v){ super(); this.tope=v; this.V=0; this.I=0; this.reserva(v); this.ma=new Int32Array(v).fill(-1); this.max=0; }
  // normal y color ya en bytes, de cuatro en cuatro (el cuarto del color es el tipo de superficie): 28 bytes por vertice y copia directa a la grafica
  reserva(v){ this.p=new Float32Array(v*3); this.n=new Int8Array(v*4); this.c=new Uint8ClampedArray(v*4); this.i=new Uint32Array(v*2); this.a=null; this.vistas(); }
  vistas(){ this.nw=new Int32Array(this.n.buffer); this.cw=new Int32Array(this.c.buffer); }
  // ya esta todo en la grafica: suelta tambien las vistas, que si no retienen la memoria entera
  tira(){ this.p=this.n=this.c=this.i=this.a=this.nw=this.cw=this.ma=null; }
  vacia(){ this.max=Math.max(this.max,this.V); this.V=this.I=0; return this; }
  nv(){ return this.V; }
  nor(v,x,y,z){ const q=v*4,n=this.n; n[q]=Math.round(x*127); n[q+1]=Math.round(y*127); n[q+2]=Math.round(z*127); }
  eje(v,k){ return this.n[v*4+k]/127; }
  tinta(v,r,g,b){ const q=v*4,c=this.c; c[q]=r*255; c[q+1]=g*255; c[q+2]=b*255; }
  // motlles: una pieza ya hecha se guarda y se estampa girada, escalada y (si lleva "f") tenida
  molde(){ const {V,I}=this; return {V,I,p:this.p.slice(0,V*3),n:this.n.slice(0,V*4),c:this.c.slice(0,V*4),i:this.i.slice(0,I)}; }
  estampa(M,x,y,z,g,s=1,k=null){ const {V,I}=M; if(!V||!this.cabe(V))return; const v0=this.V,c=Math.cos(g),n=Math.sin(g),cs=c*s,ns=n*s,{p,n:N,c:C,i:X}=this,P=M.p,Q=M.n,B=M.c,f=k&&M.f; for(let v=0,e=v0*3,q=v0*4,a=0,b=0;v<V;v++,e+=3,q+=4,a+=3,b+=4){ const u=P[a],w=P[a+2]; p[e]=x+cs*u+ns*w; p[e+1]=y+P[a+1]*s; p[e+2]=z+cs*w-ns*u; const r=Q[b],t=Q[b+2]; N[q]=Math.round(c*r+n*t); N[q+1]=Q[b+1]; N[q+2]=Math.round(c*t-n*r); if(f&&f[v]>=0){ const h=f[v]; C[q]=k[0]*h; C[q+1]=k[1]*h; C[q+2]=k[2]*h; C[q+3]=B[b+3]; } else { C[q]=B[b];C[q+1]=B[b+1];C[q+2]=B[b+2];C[q+3]=B[b+3]; } } for(let h=0,e=this.I;h<I;h++)X[e++]=M.i[h]+v0; this.V+=V; this.I+=I; }
  cabe(n){ if(this.V+n<=this.tope)return true; if(!this.aviso){this.aviso=true;console.warn('almacen lleno');} return false; }
  cara(v,n,x,y,z){ const l=127/(Math.sqrt(x*x+y*y+z*z)||1),q=v*4,N=this.n; N[q]=Math.round(x*l); N[q+1]=Math.round(y*l); N[q+2]=Math.round(z*l); const w=this.nw,b=w[v]; for(let k=1;k<n;k++)w[v+k]=b; }
  pinta(v,k,t){ const q=v*4,c=this.c; c[q]=k[0]*255; c[q+1]=k[1]*255; c[q+2]=k[2]*255; c[q+3]=t; }
  tri(a,b,c,k,kb=k,kc=k){ if(!this.cabe(3))return; const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2],v=this.V,{p,i}=this,t=(k.m||0)*25,o=v*3; i[this.I++]=v;i[this.I++]=v+1;i[this.I++]=v+2;
    p[o]=a[0];p[o+1]=a[1];p[o+2]=a[2];p[o+3]=b[0];p[o+4]=b[1];p[o+5]=b[2];p[o+6]=c[0];p[o+7]=c[1];p[o+8]=c[2]; this.cara(v,3,uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx); this.pinta(v,k,t); const w=this.cw; if(kb===k)w[v+1]=w[v]; else this.pinta(v+1,kb,t); if(kc===k)w[v+2]=w[v]; else this.pinta(v+2,kc,t); this.V+=3; }
  quad(a,b,c,d,k,r){ if(!this.cabe(4))return; const ux=c[0]-a[0],uy=c[1]-a[1],uz=c[2]-a[2],vx=d[0]-b[0],vy=d[1]-b[1],vz=d[2]-b[2],v=this.V,{p,i}=this,t=(k.m||0)*25,o=v*3,e=this.I; i[e]=v;i[e+1]=v+1;i[e+2]=v+2;i[e+3]=v;i[e+4]=v+2;i[e+5]=v+3; this.I=e+6;
    p[o]=a[0];p[o+1]=a[1];p[o+2]=a[2];p[o+3]=b[0];p[o+4]=b[1];p[o+5]=b[2];p[o+6]=c[0];p[o+7]=c[1];p[o+8]=c[2];p[o+9]=d[0];p[o+10]=d[1];p[o+11]=d[2]; this.cara(v,4,uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx); this.pinta(v,k,t); const w=this.cw; w[v+1]=w[v]; if(r&&r!==k)this.pinta(v+2,r,t); else w[v+2]=w[v]; w[v+3]=w[v+2]; this.V+=4; }
  saca(us,idx){ const n=us.length,P=new Float32Array(n*3),N=new Int32Array(n),C=new Int32Array(n),{p,nw,cw}=this; for(let k=0,e=0;k<n;k++,e+=3){ const u=us[k],v=u*3; P[e]=p[v];P[e+1]=p[v+1];P[e+2]=p[v+2]; N[k]=nw[u]; C[k]=cw[u]; } return hazGeo(P,new Int8Array(N.buffer),new Uint8Array(C.buffer),idx,n); }
  // trozos de "t" metros, uno por vez: quien llama puede ceder el paso entre medias
  *porTrozos(t){ const {p,i:I,I:N,ma}=this,z=new Map(),q=new Int32Array(N/3),cu=[]; for(let k=0,f=0;k<N;k+=3,f++){ const a=I[k]*3,b=I[k+1]*3,c=I[k+2]*3,g=Math.floor((p[a]+p[b]+p[c])/3/t)*1000+Math.floor((p[a+2]+p[b+2]+p[c+2])/3/t); let o=z.get(g); if(o===undefined){o=cu.length;z.set(g,o);cu.push(0);} q[f]=o; cu[o]+=3; }
    yield null; for(let o=0;o<cu.length;o++){ const ix=new Uint32Array(cu[o]),us=new Uint32Array(Math.min(this.V,cu[o])); let e=0,n=0; for(let f=0;f<q.length;f++)if(q[f]===o)for(let k=0;k<3;k++){ const v=I[f*3+k]; if(ma[v]<0){ma[v]=n;us[n++]=v;} ix[e++]=ma[v]; } for(let k=0;k<n;k++)ma[us[k]]=-1; yield this.saca(us.subarray(0,n),ix); } }
  trozos(t){ return [...this.porTrozos(t)].filter(Boolean); }
}
// Almacen que crece: para lo que se monta una sola vez. Gasta la mitad que las listas y apenas deja basura
class Crece extends Fija{
  constructor(v=12000){ super(v); this.dif=null; }
  // con "dif" las piezas estampadas no se escriben: se apuntan por celdas y cada celda se hace al acercarse
  difiere(t){ this.dif=new Map(); this.dt=t; }
  estampa(M,x,y,z,g,s=1,k=null){ if(!this.dif)return super.estampa(M,x,y,z,g,s,k); if(!M.V)return; const c=Math.floor(x/this.dt)*4096+Math.floor(z/this.dt); let l=this.dif.get(c); if(!l)this.dif.set(c,l=[]); l.push([M,x,y,z,g,s,k]); }
  cabe(n){ if(this.V+n<=this.tope)return true; const v=Math.ceil(this.tope*(this.tope>1e6?1.15:1.6))+n,mas=(a,t)=>{ const b=new a.constructor(t); b.set(a); return b; }; this.p=mas(this.p,v*3); this.n=mas(this.n,v*4); this.c=mas(this.c,v*4); this.i=mas(this.i,v*2); this.vistas(); this.ma=null; this.tope=v; return true; }
  geo(){ const us=new Uint32Array(this.V); for(let k=0;k<us.length;k++)us[k]=k; return this.saca(us,this.i.subarray(0,this.I)); }
  trozos(t){ const {p,i:I,I:N}=this,z=new Map(),q=new Int32Array(N/3),cu=[]; for(let k=0,f=0;k<N;k+=3,f++){ const a=I[k]*3,b=I[k+1]*3,c=I[k+2]*3,g=Math.floor((p[a]+p[b]+p[c])/3/t)*1000+Math.floor((p[a+2]+p[b+2]+p[c+2])/3/t); let o=z.get(g); if(o===undefined){o=cu.length;z.set(g,o);cu.push(0);} q[f]=o; cu[o]++; }
    const de=[0]; for(const n of cu)de.push(de[de.length-1]+n); const pos=de.slice(),or=new Uint32Array(q.length); for(let f=0;f<q.length;f++)or[pos[q[f]]++]=f; const ma=new Int32Array(this.V).fill(-1),r=[]; for(let o=0;o<cu.length;o++){ const ix=new Uint32Array(cu[o]*3),us=new Uint32Array(cu[o]*3); let e=0,n=0; for(let h=de[o];h<de[o+1];h++)for(let k=0;k<3;k++){ const v=I[or[h]*3+k]; if(ma[v]<0){ma[v]=n;us[n++]=v;} ix[e++]=ma[v]; } for(let k=0;k<n;k++)ma[us[k]]=-1; r.push(this.saca(us.subarray(0,n),ix)); } return r; }
}
export function area(p){ let a=0; for(let i=0;i<p.length;i++){const q=p[(i+1)%p.length];a+=p[i][0]*q[1]-q[0]*p[i][1];} return a/2; }
export function dentro(x,z,p){ let r=false; for(let i=0,j=p.length-1;i<p.length;j=i++){ if((p[i][1]>z)!==(p[j][1]>z)&&x<(p[j][0]-p[i][0])*(z-p[i][1])/(p[j][1]-p[i][1])+p[i][0])r=!r;} return r; }

// Marco de fachada: u = hacia la derecha mirando la fachada, v = altura, n = hacia fuera
// dues peces al mateix pla fan pampallugues, sobretot al mobil: la que es dibuixa despres s'avanca un centimetre
let PLANS=new Map(); export const netejaPlans=()=>{ PLANS=new Map(); };
function avanca(F,u0,u1,v0,v1,n,hex,apunta=true){ if(u1-u0<.03||v1-v0<.03)return n; const s0=F.x*F.ux+F.z*F.uz,d0=F.z*F.ux-F.x*F.uz,a0=s0+u0,a1=s0+u1,b0=F.y+v0,b1=F.y+v1,dir=Math.round(Math.atan2(F.uz,F.ux)*300)*1e7; const E=.009,A=(u1-u0)*(v1-v0);
  for(let i=0;i<5;i++){ const d=d0+n,k=Math.round(d/E); let topa=0; for(let q=k-1;q<=k+1&&!topa;q++){ const L=PLANS.get(dir+q); if(!L)continue; for(const l of L)for(const r of l)if(r[5]!==hex&&Math.abs(r[4]-d)<E&&Math.min(a1,r[1])-Math.max(a0,r[0])>.02&&Math.min(b1,r[3])-Math.max(b0,r[2])>.02){ topa=A>3*(r[1]-r[0])*(r[3]-r[2])&&n>.03?-1:1; break; } } if(!topa)break; n+=.012*topa; }
  if(apunta){ const d=d0+n,k=dir+Math.round(d/E); let L=PLANS.get(k); if(!L)PLANS.set(k,L=[[],[]]); const g=(a1-a0)*(b1-b0)>.4?0:1; L[g].push([a0,a1,b0,b1,d,hex]); if(L[g].length>(g?16:60))L[g].shift(); } return n; }
export class Marco{
  constructor(m,x,z,ux,uz,y=0){ this.m=m;this.x=x;this.z=z;this.ux=ux;this.uz=uz;this.y=y; }
  static entre(m,a,b){ const L=Math.hypot(b[0]-a[0],b[1]-a[1]); const f=new Marco(m,a[0],a[1],(b[0]-a[0])/L,(b[1]-a[1])/L); f.L=L; return f; }
  P(u,v,n){ return [this.x+this.ux*u-this.uz*n,this.y+v,this.z+this.uz*u+this.ux*n]; }
  avanca(...a){ return avanca(this,...a); }
  caja(u0,u1,v0,v1,n0,n1,hex,tras=false,hexArriba){ n1=avanca(this,u0,u1,v0,v1,n1,hex);
    if(this.m.sombrea&&n0<.3&&n0>-.4&&n1-n0>.07&&n1<1.7&&u1-u0>.35&&this.y+v0>.7){ const w=Math.max(n0,0),h=Math.min(1.25,.16+(n1-w)*1.15); sombra(this,u0+.02,u1+Math.min(.12,(n1-w)*.3),v0-h,v0,w+.024,Math.min(.62,.26+(n1-w)*.6)); } const k=color(hex),P=(u,v,n)=>this.P(u,v,n),m=this.m,ko=Object.assign(k.map(v=>v*.93),{m:k.m});
    m.quad(P(u0,v0,n1),P(u1,v0,n1),P(u1,v1,n1),P(u0,v1,n1),k);
    m.quad(P(u1,v0,n1),P(u1,v0,n0),P(u1,v1,n0),P(u1,v1,n1),ko);
    m.quad(P(u0,v0,n0),P(u0,v0,n1),P(u0,v1,n1),P(u0,v1,n0),ko);
    m.quad(P(u0,v1,n1),P(u1,v1,n1),P(u1,v1,n0),P(u0,v1,n0),hexArriba?color(hexArriba):k);
    m.quad(P(u0,v0,n0),P(u1,v0,n0),P(u1,v0,n1),P(u0,v0,n1),ko);
    if(tras) m.quad(P(u1,v0,n0),P(u0,v0,n0),P(u0,v1,n0),P(u1,v1,n0),k);
  }
  plano(u0,u1,v0,v1,n,hex,arr){ n=avanca(this,u0,u1,v0,v1,n,hex); this.m.quad(this.P(u0,v0,n),this.P(u1,v0,n),this.P(u1,v1,n),this.P(u0,v1,n),color(hex),arr&&color(arr)); }
  // anillo o disco en el plano de la fachada
  arco(u,v,r0,r1,n0,n1,hex,a0=0,a1=Math.PI*2,k=14){ if(r1>.05)n1=avanca(this,u-r1,u+r1,v+Math.min(Math.sin(a0),Math.sin(a1))*r1,v+r1,n1,hex,false); const c=color(hex),m=this.m,Q=(r,a,n)=>this.P(u+Math.cos(a)*r,v+Math.sin(a)*r,n);
    for(let i=0;i<k;i++){ const a=a0+(a1-a0)*i/k,b=a0+(a1-a0)*(i+1)/k;
      if(r0>0) m.quad(Q(r0,a,n1),Q(r1,a,n1),Q(r1,b,n1),Q(r0,b,n1),c); else m.tri(this.P(u,v,n1),Q(r1,a,n1),Q(r1,b,n1),c);
      if(n1-n0>.02) m.quad(Q(r1,a,n1),Q(r1,a,n0),Q(r1,b,n0),Q(r1,b,n1),c); } }
  columna(u,n,r0,r1,v0,v1,hex,k=8,op){ const p=this.P(u,0,n); this.m.prisma(p[0],p[2],r0,r1,this.y+v0,this.y+v1,k,hex,op); }
}
// Rotulos: un solo lienzo compartido
export class Rotulos{
  constructor(w=512,H=2048){ this.H=this.h0=H; this.B=0; this.w=w; this.col=0; this.y=0; this.cv=document.createElement('canvas'); this.cv.width=1024; this.cv.height=H; this.g=this.cv.getContext('2d'); this.p=[];this.n=[];this.t=[]; }
  // full ple: es dobla l'alcada i es continua a la meitat nova
  creix(){ const v=this.cv,c=document.createElement('canvas'),H=this.H; c.width=1024; c.height=H*2; this.g=c.getContext('2d'); this.g.drawImage(v,0,0); v.width=v.height=1; this.cv=c; for(let i=1;i<this.t.length;i+=2)this.t[i]=1-(1-this.t[i])/2; this.B=H; this.H=H*2; this.col=0; this.y=0; }
  pon(F,u0,u1,v0,v1,n,pinta){ n=F.avanca(u0,u1,v0,v1,n,'text',false); const w=this.w,e=Math.min(w,Math.max(64,Math.round((u1-u0)*360))),h=Math.max(20,Math.round(e*(v1-v0)/(u1-u0))); let hh=h,ww=e; const tope=Math.min(520,this.h0-10); if(h>tope){hh=tope;ww=Math.round(tope*(u1-u0)/(v1-v0));}
    if(this.y+hh+6>this.h0*(1+this.col)){ this.col++; this.y=this.h0*this.col; } if((this.col+1)*w>1024&&!this.B&&this.H<=2048)this.creix(); if((this.col+1)*w>1024){ this.llenos=(this.llenos||0)+1; return; } const X=this.col*w,Y=this.y%this.h0+3+this.B; this.g.save(); this.g.translate(X,Y); this.g.beginPath(); this.g.rect(0,0,ww,hh); this.g.clip(); pinta(this.g,ww,hh); this.g.restore(); this.g.drawImage(this.cv,X,Y,ww,1,X,Y-3,ww,3); this.g.drawImage(this.cv,X,Y+hh-1,ww,1,X,Y+hh,ww,3); this.y+=hh+6;
    const a=F.P(u0,v0,n),b=F.P(u1,v0,n),c=F.P(u1,v1,n),d=F.P(u0,v1,n),x0=X/1024,x1=(X+ww)/1024,y1=1-Y/this.H,y0=1-(Y+hh)/this.H,N=[-F.uz,0,F.ux];
    this.p.push(...a,...b,...c,...a,...c,...d); for(let i=0;i<6;i++)this.n.push(...N); this.t.push(x0,y0,x1,y0,x1,y1,x0,y0,x1,y1,x0,y1); }
  texto(F,u0,u1,v0,v1,n,t,letra,fondo,fuente='bold 60px Georgia'){ this.pon(F,u0,u1,v0,v1,n,(g,w,h)=>{ g.fillStyle=fondo; g.fillRect(0,0,w,h); g.fillStyle=letra; const m=/(\d+)px/.exec(fuente); let z=h*.72; g.font=fuente.replace(m[0],z+'px'); const a=g.measureText(t).width; if(a>w*.94){z*=w*.94/a; g.font=fuente.replace(m[0],z+'px');} g.textAlign='center'; g.textBaseline='middle'; g.fillText(t,w/2,h*.54); }); }
  malla(){ const t=new T.CanvasTexture(this.cv); t.colorSpace=T.SRGBColorSpace; t.anisotropy=4; t.onUpdate=()=>{ this.cv.width=this.cv.height=1; t.onUpdate=null; }; const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(this.p,3)); g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3)); g.setAttribute('uv',new T.Float32BufferAttribute(this.t,2)); const M=new T.MeshLambertMaterial({map:t}); M.onBeforeCompile=s=>{ s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>','outgoingLight+=diffuseColor.rgb*vec3(.34,.22,.13)*.6;\n#include <opaque_fragment>'); }; const m=new T.Mesh(g,M); m.receiveShadow=true; return m; }
}

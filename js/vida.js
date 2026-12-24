// Palomas y particulas
import * as T from '../lib/three.module.js';
import {Malla} from './kit.js';
import {material} from './gente.js';
import {enPared,suelo,resuelve} from './fisica.js';
import {zona} from './calles.js';
import {altura,enCalzada} from './piso.js';
import * as S from './sonido.js';
const obj=new T.Object3D(),M4=new T.Matrix4(),W=new T.Matrix4();
const MERC={x:-1.3,z:-.2,r:15,torre:true};
// la segona colla viu a la placa que es tingui mes a prop
export const PLACES=[{x:-164,z:-110,r:13},{x:-256,z:-344,r:13},{x:-262,z:-318,r:12},{x:-470,z:-134,r:11},{x:-392,z:-458,r:11}];
const lliure=C=>{ for(let i=0;i<60;i++){ const a=Math.random()*6.283,r=Math.sqrt(Math.random())*C.r; const p={x:C.x+Math.cos(a)*r,y:0,z:C.z+Math.sin(a)*r}; if(C.torre){ if(!resuelve(p,.2))return p; } else if(zona(p.x,p.z)&&!enPared(p.x,p.z)&&enCalzada(p.x,p.z)>.6&&!resuelve(p,.25)){ p.y=altura(p.x,p.z); return p; } } return {x:C.x,y:C.torre?0:altura(C.x,C.z),z:C.z}; };
export class Palomas{
  constructor(esc,n=26,C=MERC){ this.C=C; const libre=()=>lliure(this.C); this.n=n; const cuerpo=new Malla(); cuerpo.bola(0,.15,0,.105,'#8b93a3',7,5,.9); cuerpo.prisma(0,.09,.06,.045,.18,.3,6,'#5f7f80'); cuerpo.bola(0,.33,.11,.055,'#69708a',6,4); cuerpo.caja(0,.32,.175,.025,.02,.05,'#3a3536'); cuerpo.caja(0,.13,-.14,.1,.03,.17,'#6d7484'); for(const x of [-.035,.035])cuerpo.caja(x,0,.01,.015,.08,.015,'#c0675a');
    const ala=s=>{ const m=new Malla(); m.caja(s*.12,-.012,-.01,.22,.022,.17,'#a4abb8'); m.caja(s*.27,-.012,-.03,.12,.02,.12,'#5b6070'); return m; };
    this.mc=new T.InstancedMesh(cuerpo.geo(),material,n); this.mi=new T.InstancedMesh(ala(-1).geo(),material,n); this.md=new T.InstancedMesh(ala(1).geo(),material,n); for(const m of [this.mc,this.mi,this.md]){ m.castShadow=true; m.receiveShadow=true; m.frustumCulled=false; esc.add(m); }
    this.a=Array.from({length:n},(_,i)=>{ const p=libre(),c=i%3; if(c&&i>2){ const q=this.gr||p; p.x=q.x+Math.random()*3-1.5; p.z=q.z+Math.random()*3-1.5; resuelve(p,.2);} else this.gr=p; return {...p,g:Math.random()*6.28,e:0,t:Math.random()*3,v:0,ab:0,f:Math.random()*6,pi:0}; }); }
  mou(j){ if(this.C.torre)return; let m=1e9,c=null; for(const p of PLACES){ const d=Math.hypot(p.x-j.x,p.z-j.z); if(d<m){m=d;c=p;} } this.on=m<62; if(this.on&&c!==this.C&&Math.hypot(this.C.x-j.x,this.C.z-j.z)>(m<9?22:34)){ this.C=c; let g=null; this.a.forEach((b,i)=>{ let p=lliure(c); if(i%3&&g){ const q={x:g.x+Math.random()*3-1.5,y:0,z:g.z+Math.random()*3-1.5}; if(zona(q.x,q.z)&&enCalzada(q.x,q.z)>.5&&!enPared(q.x,q.z)&&!resuelve(q,.2)){ q.y=altura(q.x,q.z); p=q; } } else g=p; Object.assign(b,{x:p.x,y:p.y,z:p.z,e:0,v:0,ab:0,t:Math.random()*2}); }); } for(const q of [this.mc,this.mi,this.md])q.visible=this.on; }
  vuela(b,lejos){ const libre=()=>lliure(this.C); b.e=1; b.k=0; b.p0={x:b.x,y:b.y,z:b.z}; let d; for(let i=0;i<12;i++){ d=libre(); if(!lejos||Math.hypot(d.x-lejos.x,d.z-lejos.z)>8)break; } if(this.C.torre&&Math.random()<.22){ const u=6+Math.random()*15; d={x:-5.1+u*.9957-.02,y:14.72,z:-29.3-u*.0933+.05}; } b.p1=d; const l=Math.hypot(d.x-b.x,d.z-b.z); b.d=1.5+l*.085+(d.y||0)*.09; b.al=2.2+l*.13+Math.random()*1.6; }
  asusta(p,r){ let n=0; for(const b of this.a)if(b.e===0&&Math.hypot(b.x-p.x,b.z-p.z)<r&&b.y<5){ this.vuela(b,p); n++; } if(n)S.aleteo(); return n; }
  paso(dt,jug,vel){ if(!this.C.torre){ if((this.tm=(this.tm||0)-dt)<0){ this.tm=.8; this.mou(jug); } if(!this.on)return; } const C=this.C,r=vel>4.5?3.4:vel>.3?1.7:.8; let hubo=false; this.a.forEach((b,i)=>{ b.t-=dt; let abre=0;
      if(b.e===0){ if(b.y<5&&Math.hypot(b.x-jug.x,b.z-jug.z)<r+(i%4)*.25&&jug.y<2){ this.vuela(b,jug); hubo=true; } else { if(b.t<0){ b.m=Math.random(); b.t=.6+Math.random()*2.2; if(b.m<.5)b.obj=b.g+(Math.random()-.5)*2.4; if(b.y>5&&Math.random()<.12)this.vuela(b); } const anda=b.m<.5&&b.y<5; b.v+=((anda?.55:0)-b.v)*Math.min(1,dt*6); if(anda){ b.g+=((b.obj||b.g)-b.g)*Math.min(1,dt*3); } const p={x:b.x+Math.sin(b.g)*b.v*dt,y:0,z:b.z+Math.cos(b.g)*b.v*dt}; if(b.v>.01&&b.y<5){ if(resuelve(p,.15)||Math.hypot(p.x-C.x,p.z-C.z)>C.r+4||!C.torre&&(!zona(p.x,p.z)||enCalzada(p.x,p.z)<.35)){ b.obj=b.g+1.8; b.t=1.2; } b.x=p.x;b.z=p.z; } b.pi+=((b.m>.62?Math.max(0,Math.sin(b.f*1.6))*.75:0)-b.pi)*Math.min(1,dt*12); b.f+=dt*5; } }
      else { b.k+=dt/b.d; const k=Math.min(1,b.k),s=k*k*(3-2*k),y1=b.p1.y||0; const nx=b.p0.x+(b.p1.x-b.p0.x)*s,nz=b.p0.z+(b.p1.z-b.p0.z)*s; if(Math.hypot(nx-b.x,nz-b.z)>1e-4){ const o=Math.atan2(nx-b.x,nz-b.z); let d=o-b.g; d=Math.atan2(Math.sin(d),Math.cos(d)); b.g+=d*Math.min(1,dt*9); } b.x=nx;b.z=nz; b.y=b.p0.y+(y1-b.p0.y)*s+Math.sin(Math.PI*Math.pow(k,.75))*b.al; abre=1; b.pi*=.9; b.f+=dt*(k<.75?27:19); if(k>=1){ b.e=0; b.y=y1; b.t=1; b.v=0; b.obj=b.g; } }
      b.ab+=(abre-b.ab)*Math.min(1,dt*10);
      obj.position.set(b.x,b.y+.02,b.z); obj.rotation.set(b.pi-b.ab*.25,b.g,0,'YXZ'); obj.scale.setScalar(1.15); obj.updateMatrix(); M4.copy(obj.matrix); this.mc.setMatrixAt(i,M4);
      const al=b.ab*Math.sin(b.f)*.95; for(const [m,q] of [[this.mi,-1],[this.md,1]]){ obj.position.set(q*.055,.21,0); obj.rotation.set(0,(1-b.ab)*q*1.35,q*(al-(1-b.ab)*.55),'YXZ'); obj.scale.set(.45+b.ab*.75,1,1); obj.updateMatrix(); W.multiplyMatrices(M4,obj.matrix); m.setMatrixAt(i,W); } });
    if(hubo&&(!this.u||performance.now()-this.u>350)){ this.u=performance.now(); S.aleteo(); } for(const m of [this.mc,this.mi,this.md])m.instanceMatrix.needsUpdate=true; }
}
export class Particulas{
  constructor(esc,n=520){ this.n=n; this.m=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.MeshBasicMaterial(),n); this.m.frustumCulled=false; this.l=[]; this.c=new T.Color(); for(let i=0;i<n;i++)this.m.setColorAt(i,this.c.set('#fff')); this.m.count=0; esc.add(this.m); }
  pon(x,y,z,vx,vy,vz,r,vida,hex,g=0,crece=0){ if(this.l.length>=this.n)this.l.shift(); this.l.push({x,y,z,vx,vy,vz,r,vida,t:0,hex,g,crece}); }
  paso(dt){ let j=0; this.l=this.l.filter(p=>(p.t+=dt)<p.vida); for(const p of this.l){ p.vy-=p.g*dt; p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt; if(p.y<.05){p.y=.05;p.vy*=-.3;p.vx*=.6;p.vz*=.6;} const k=p.t/p.vida,f=Math.min(1,p.t*14)*(1-k*k); obj.position.set(p.x,p.y,p.z); obj.rotation.set(p.t*3,p.t*2,0); obj.scale.setScalar(Math.max(.001,p.r*(1+p.crece*k)*f)); obj.updateMatrix(); this.m.setMatrixAt(j,obj.matrix); this.m.setColorAt(j,this.c.set(p.hex)); j++; } this.m.count=j; this.m.instanceMatrix.needsUpdate=true; if(this.m.instanceColor)this.m.instanceColor.needsUpdate=true; }
}

// Transit: cotxes que segueixen els carrers amb el sentit real, giren a les cruilles, guarden distancia i frenen per la gent.
import {TRAMS} from './transit_dades.js';
import {pieza} from './gente.js';
import {HONDO,enCalzada} from './piso.js';
import {enCasa} from './calles.js';
import {resuelve} from './fisica.js';
import {LLUMS,vermell} from './senyals.js';
const el=l=>l[Math.floor(Math.random()*l.length)];
// com de transitat es cada carrer i a quina velocitat s'hi va (m/s)
const PES=n=>/Prat de la Riba|Santa Anna|Companys|Carrer (de )?Sant Joan|Cailà/.test(n)?3:/Sunyer|Rebull|Mata|Vilaseca|Oques|Robuster|Folguera|Jesus|Pallol|Sant Pere/.test(n)?2:1;
const VEL=n=>/Vilaseca|Sunyer|Passeig de Mata/.test(n)?9:/Prat|Companys|Sant Joan|Cailà|Riudoms/.test(n)?7.6:/Raval|Prim|Amargura|Vapor|Llorenç/.test(n)?5.6:6.6;
export const VIES=TRAMS.filter(t=>!/Cailà/.test(t[2])).map(([a,b,n,P])=>{ const l=[0]; for(let i=1;i<P.length;i++)l.push(l[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1])); return {a,b,n,P,l,L:l[l.length-1],pes:PES(n),vel:VEL(n),seg:[],ant:[]}; });
for(const v of VIES)for(const w of VIES)if(v.b===w.a&&!(w.b===v.a&&VIES.some(o=>o.a===v.b&&o!==w))){ v.seg.push(w); w.ant.push(v); }
const punt=(v,l)=>{ let i=1; while(i<v.l.length-1&&v.l[i]<l)i++; const t=(l-v.l[i-1])/(v.l[i]-v.l[i-1]||1),a=v.P[i-1],b=v.P[i]; return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]; };
const tria=l=>{ let s=0; for(const v of l)s+=v.pes; s*=Math.random(); for(const v of l)if((s-=v.pes)<=0)return v; return l[0]; };
export function transit(esc,{ciu,tactil}){
  const N=tactil?9:18,TIP=[0,2,7,11,10,5,1,3,8,4,9,12,0,2,8,1,10,5],PT=[]; for(const v of VIES)for(let l=4;l<v.L-3;l+=7){ const [x,z]=punt(v,l); PT.push({v,l,x,z}); }
  const C=[]; for(let i=0;i<N;i++){ const o=pieza(q=>ciu.coche(0,0,0,ciu.COL[(i*5+2)%14],q,0,TIP[i%TIP.length])); o.visible=false; esc.add(o); C.push({i,o,v:null,x:0,z:0,dx:0,dz:1,s:0,t:0,atur:0,per:null}); }
  // punt del recorregut a "d" metres del cotxe: tram anterior, actual i els dos seguents ja triats
  const lloc=(c,d)=>{ let l=c.l+d; if(l<0)return c.ant?punt(c.ant,c.ant.L+l):punt(c.v,l); let v=c.v,k=0; while(l>v.L&&k<c.cua.length){ l-=v.L; v=c.cua[k++]; } return punt(v,l); };
  const omple=c=>{ let v=c.cua.length?c.cua[c.cua.length-1]:c.v,L=0; for(const q of c.cua)L+=q.L; while((c.cua.length<2||L<26)&&v.seg.length){ v=tria(v.seg); c.cua.push(v); L+=v.L; } };
  const posa=c=>{ let ax=0,az=0,bx=0,bz=0; for(const d of [.4,1.7,3.1]){ const p=lloc(c,d),q=lloc(c,-d); ax+=p[0]/3; az+=p[1]/3; bx+=q[0]/3; bz+=q[1]/3; } const dx=ax-bx,dz=az-bz,L=Math.hypot(dx,dz)||1; c.x=(ax+bx)/2; c.z=(az+bz)/2; c.dx=dx/L; c.dz=dz/L; };
  // es veu el punt des de la camera? (darrere, o tapat per una casa, no)
  const F={x:0,z:1},esVeu=(cam,x,z)=>{ const dx=x-cam.x,dz=z-cam.z,L=Math.hypot(dx,dz); if((dx*F.x+dz*F.z)/L<.25)return false; for(let k=3;k<L-2;k+=2.5)if(enCasa(cam.x+dx*k/L,cam.z+dz*k/L))return false; return true; };
  let prop=[],tp=0,ini=true;
  const neix=(c,j,cam)=>{ let m=null,mv=1e9; for(let i=0;i<10&&prop.length;i++){ const p=el(prop); if(Math.random()*3>p.v.pes)continue; const d=Math.hypot(p.x-j.x,p.z-j.z); if(d<(ini?14:30)||C.some(o=>o.v&&Math.hypot(o.x-p.x,o.z-p.z)<13))continue; if(!ini&&esVeu(cam,p.x,p.z)&&d<125)continue; const q=punt(p.v,Math.min(p.v.L,p.l+45)),val=Math.hypot(q[0]-j.x,q[1]-j.z)-d*.5+Math.random()*50; if(val<mv){mv=val;m=p;} }
    if(!m)return; c.v=m.v; c.l=m.l; c.ant=m.v.ant.length?tria(m.v.ant):null; c.cua=[]; omple(c); c.s=c.v.vel*.8; c.atur=0; posa(c); c.o.rotation.y=Math.atan2(c.dx,c.dz); };
  return {C,VIES,punt,paso(dt,j,cam,G){ const e=cam.matrixWorld?cam.matrixWorld.elements:null; if(e){ F.x=-e[8]; F.z=-e[10]; const L=Math.hypot(F.x,F.z)||1; F.x/=L; F.z/=L; } else { const x=j.x-cam.x,z=j.z-cam.z,L=Math.hypot(x,z)||1; F.x=x/L; F.z=z/L; }
    if((tp-=dt)<0){ tp=1; prop=PT.filter(p=>Math.hypot(p.x-j.x,p.z-j.z)<165); } let nous=0; const gent=[j]; for(const g of G)if(g.v)gent.push(g.o.position);
    for(const c of C){ const o=c.o; if(!c.v){ o.visible=false; if((c.t-=dt)<0&&(ini||nous<1)){ nous++; c.t=.5+Math.random(); neix(c,j,cam); } if(!c.v)continue; }
      const cd=Math.hypot(c.x-cam.x,c.z-cam.z); if(cd>200||c.l>=c.v.L&&!c.cua.length||c.atur>25&&!esVeu(cam,c.x,c.z)){ c.v=null; o.visible=false; c.t=Math.random()*1.5; continue; }
      // quin espai lliure hi ha al davant
      let lliure=30; const abast=5+c.s*1.7; let per=null; const gp=gent.filter(p=>Math.abs(p.x-c.x)<abast+2&&Math.abs(p.z-c.z)<abast+2),cp=C.filter(b=>b!==c&&b.v&&Math.abs(b.x-c.x)<abast+5&&Math.abs(b.z-c.z)<abast+5&&!(b.per===c&&c.i<b.i)); const lp=LLUMS.filter(b=>Math.abs(b.x-c.x)<abast+4&&Math.abs(b.z-c.z)<abast+4&&b.dx*c.dx+b.dz*c.dz>.5&&vermell(b)); if(gp.length||cp.length||lp.length)for(let d=2.6;d<abast;d+=1.3){ const [x,z]=lloc(c,d); for(const b of lp)if(Math.hypot(b.x-x,b.z-z)<1.5&&d-3<lliure){ lliure=d-3; per=b; } for(const p of gp)if(Math.hypot(p.x-x,p.z-z)<1.3&&(p!==j||p.y<1.2)&&d-3.1<lliure){ lliure=d-3.1; per=p; } for(const b of cp){ if(Math.abs(b.x-x)>5||Math.abs(b.z-z)>5)continue; for(const k of [-1.5,0,1.5])if(Math.hypot(b.x+b.dx*k-x,b.z+b.dz*k-z)<1.8&&d-3.6<lliure){ lliure=d-3.6; per=b; } } if(per)break; }
      c.per=per; const q=lloc(c,7),gx=q[0]-c.x,gz=q[1]-c.z,gl=Math.hypot(gx,gz)||1,rev=Math.max(0,1-(gx*c.dx+gz*c.dz)/gl); let vo=c.v.vel*(.88+c.i%5*.06)*Math.max(.42,1-rev*2.6); if(per)vo=Math.min(vo,lliure<.6?0:Math.sqrt(lliure*5)); c.s+=(vo-c.s)*(1-Math.exp(-dt*(vo<c.s?6:1.1))); if(c.s<.05&&!vo)c.s=0; c.atur=c.s<.3?c.atur+dt:0;
      c.l+=c.s*dt; while(c.l>c.v.L&&c.cua.length){ c.l-=c.v.L; c.ant=c.v; c.v=c.cua.shift(); omple(c); } posa(c); o.position.set(c.x,enCalzada(c.x,c.z)<0?-HONDO:0,c.z); o.rotation.y=Math.atan2(c.dx,c.dz); o.visible=cd<185; const om=cd<42; if(o.castShadow!==om)o.castShadow=om;
      const jx=j.x-c.x,jz=j.z-c.z,u=jx*c.dx+jz*c.dz,n=-jx*c.dz+jz*c.dx; if(Math.abs(u)<2.45&&Math.abs(n)<1.2&&j.y<1.2){ const a=2.45-Math.abs(u),b=1.2-Math.abs(n); if(a<b){ const e=a*(u<0?-1:1); j.x+=c.dx*e; j.z+=c.dz*e; } else { const e=b*(n<0?-1:1); j.x+=-c.dz*e; j.z+=c.dx*e; } resuelve(j); } }
    if(ini&&prop.length)ini=false; if(!prop.length)ini=true; } };
}
// cert si el punt cau al mig del carril: ningu s'hi queda dret
export const enCarril=(x,z)=>VIES.some(v=>v.P.some((b,i)=>{ if(!i)return false; const a=v.P[i-1],dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1))); return Math.hypot(x-a[0]-dx*t,z-a[1]-dz*t)<1.7; }));

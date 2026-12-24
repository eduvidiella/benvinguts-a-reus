// Racons refets mirant fotos del carrer (nomes com a referencia): esglesia de Sant Joan amb la tanca i el pati, i les terrasses a l'absis de la Prioral.
import {Marco,acabado,color,azar,semilla} from './kit.js';
import {enCasa} from './calles.js';
import {talla} from './talla.js';
import {VIDA} from './ambiente.js';
const PI=Math.PI,vive=(t,x,z,g,pose=null,props=[],look={})=>VIDA.push({t,x,z,g,pose,props,look,y:0});
// ---- Sant Joan Baptista: neogotica de pedra irregular, sense acabar
export function santJoan(X,{cajas,paredes,circulos,libre},arbol){ const {m,d}=X; semilla(1912);
  const A=[-432.4,-246.6],B=[-409.8,-251.7],C=[-404,-226.3],D=[-426.6,-221.1],P=acabado('#b9996c',2),Q='#d0b98f',Q2='#a98d63',VI='#38444f',VI2='#5d7180',H=12.6;
  const parell=(a,b)=>[Marco.entre(m,a,b),Marco.entre(d,a,b)],q2=(a,b,c,e,k)=>{ m.quad(a,b,c,e,k); m.quad(e,c,b,a,k); };
  // arc apuntat: dos sectors amb centre a cada peu
  const punta=(F,u,v,w,n0,n1,hex,r0=0,r1=w)=>{ F.arco(u+w/2,v,r0,r1,n0,n1,hex,2*PI/3,PI,7); F.arco(u-w/2,v,r0,r1,n0,n1,hex,0,PI/3,7); };
  const finestral=(F,Z,u,v,h,w,marc=.28)=>{ F.plano(u-w/2,u+w/2,v,v+h,.03,VI,VI2); punta(F,u,v+h,w,.02,.035,VI2); punta(Z,u,v+h,w,.02,.24,Q,w,w+marc); for(const s of [-1,1])Z.caja(u+s*(w/2+marc/2)-marc/2,u+s*(w/2+marc/2)+marc/2,v-.1,v+h,.02,.24,Q); Z.caja(u-w/2-marc,u+w/2+marc,v-.3,v-.08,.02,.34,Q);
    if(w<1.4)return; const e=w/2; Z.caja(u-.06,u+.06,v,v+h+.1,.035,.13,Q); for(const s of [-1,1])punta(Z,u+s*e/2,v+h-.35,e-.1,.035,.13,Q,e-.2,e-.08); Z.arco(u,v+h+w*.42,w*.15,w*.21,.035,.13,Q,0,2*PI,12); };
  const pinacle=(x,z,y,h,r=.34)=>{ m.prisma(x,z,r,r,y,y+h*.45,4,Q2); m.prisma(x,z,r*1.35,r*1.35,y+h*.45,y+h*.5,4,Q); m.prisma(x,z,r*1.05,.04,y+h*.5,y+h*.95,4,Q); m.bola(x,y+h*.97,z,.13,Q,6,5); for(const k of [.62,.75])m.prisma(x,z,r*1.2*(1.4-k),r*.8*(1.4-k),y+h*k,y+h*k+.09,4,Q2); };
  const contra=(F,u,w=.95,y=H+1.5,pin=3)=>{ F.caja(u-w/2,u+w/2,0,1,0,1.55,Q2); F.caja(u-w/2,u+w/2,1,6.6,0,1.35,P); F.caja(u-w/2-.06,u+w/2+.06,6.6,6.85,0,1.42,Q); F.caja(u-w/2,u+w/2,6.85,10.9,0,.95,P); F.caja(u-w/2-.06,u+w/2+.06,10.9,11.12,0,1.02,Q); F.caja(u-w/2+.08,u+w/2-.08,11.12,y,0,.62,P); const p=F.P(u,0,.3); pinacle(p[0],p[2],y,pin); };
  // costats llargs: quatre finestrals amb gablet i contraforts amb pinacles
  for(const [a,b] of [[A,D],[C,B]]){ const [F,Z]=parell(a,b),L=F.L,n=4,w=L/n; F.caja(0,L,0,H,0,.06,P); F.caja(0,L,0,.8,0,.2,Q2); F.caja(0,L,3,3.16,0,.14,Q); F.caja(0,L,H-.2,H+.12,-.35,.26,Q);
    for(let i=0;i<n;i++){ const c=(i+.5)*w; finestral(F,Z,c,3.7,4.5,2.6); const f=(u,v,o)=>F.P(u,v,o),k=color(P),k2=color(Q); q2(f(c-2.35,H,.1),f(c+2.35,H,.1),f(c,15.3,.1),f(c,15.3,.1),k); q2(f(c-2.35,H,-.3),f(c+2.35,H,-.3),f(c,15.3,-.3),f(c,15.3,-.3),k); for(const s of [-1,1]){ q2(f(c+s*2.5,H-.05,.28),f(c,15.32,.28),f(c,15.65,.28),f(c+s*2.5,H+.3,.28),k2); q2(f(c+s*2.5,H+.3,.28),f(c,15.65,.28),f(c,15.65,-.35),f(c+s*2.5,H+.3,-.35),k2); } Z.arco(c,13.45,.3,.48,.1,.2,Q,0,2*PI,12); Z.arco(c,13.45,0,.3,.1,.12,VI,0,2*PI,10); const p=f(c,0,0); pinacle(p[0],p[2],15.4,1.7,.2); }
    for(let i=0;i<=n;i++)contra(F,Math.min(L-.5,Math.max(.5,i*w))); }
  // darrere, enganxat a les cases
  { const [F]=parell(D,C); F.caja(0,F.L,0,H+.2,0,.05,P); }
  // teulada baixa
  { const k=color('#a9644a'),mig=(a,b,y)=>[(a[0]+b[0])/2,y,(a[1]+b[1])/2],V=(a,y=H)=>[a[0],y,a[1]],r0=mig(A,B,15),r1=mig(D,C,15); q2(V(A),V(D),r1,r0,k); q2(V(C),V(B),r0,r1,k); q2(V(D),V(C),r1,r1,color(P)); }
  // facana de Prat de la Riba: coronament corbat, porta de fusta amb mosaic i finestral
  { const [F,Z]=parell(B,A),L=F.L,c=L/2,f=(u,v,n)=>F.P(u,v,n),k=color(P),k2=color(Q),dalt=u=>{ const a=Math.abs(u-c)/(c-1.6); return a>=1?13.2:13.2+4.3*Math.sqrt(1-a*a); },N=36; for(let i=0;i<N;i++){ const a=L*i/N,b=L*(i+1)/N,ya=dalt(a),yb=dalt(b); q2(f(a,0,.07),f(b,0,.07),f(b,yb,.07),f(a,ya,.07),k); q2(f(a,H-1,-.7),f(b,H-1,-.7),f(b,yb,-.7),f(a,ya,-.7),k); q2(f(a,ya-.35,.3),f(b,yb-.35,.3),f(b,yb,.3),f(a,ya,.3),k2); q2(f(a,ya,.3),f(b,yb,.3),f(b,yb,-.75),f(a,ya,-.75),k2); q2(f(a,ya-.35,.3),f(b,yb-.35,.3),f(b,yb-.35,.07),f(a,ya-.35,.07),color(Q2)); }
    F.caja(0,L,0,.8,.07,.22,Q2); for(const e of [c-4.6,c+4.6]){ F.caja(e-.45,e+.45,0,8.6,.07,.85,P); F.caja(e-.52,e+.52,8.6,8.85,.07,.92,Q); F.caja(e-.35,e+.35,8.85,12.4,.07,.5,P); F.caja(e-.4,e+.4,12.4,12.6,.07,.56,Q); }
    for(const u of [.55,L-.55])contra(F,u,1.05,14.6,3.4); { const p=f(c,0,-.2); pinacle(p[0],p[2],17.4,2.2,.28); }
    F.caja(c-2.3,c+2.3,.8,4.5,.07,.16,Q); F.caja(c-1.75,c+1.75,0,.16,.07,1.5,'#c8bda6'); F.caja(c-1.55,c+1.55,.16,.32,.07,1.1,'#c8bda6'); F.plano(c-1.35,c+1.35,.32,3.95,.18,'#7d4425','#935430'); for(const x of [-1.35,-.68,0,.68,1.35])Z.caja(c+x-.05,c+x+.05,.32,3.95,.18,.25,'#5e321b'); for(const y of [1.3,2.6])Z.caja(c-1.35,c+1.35,y,y+.08,.18,.24,'#5e321b'); Z.caja(c-1.6,c+1.6,3.95,4.25,.1,.42,Q); for(const s of [-1,1])Z.caja(c+s*1.5-.15,c+s*1.5+.15,.32,3.95,.1,.4,Q);
    // mosaic del timpa
    punta(F,c,4.3,3.1,.17,.19,'#d6b56b'); punta(Z,c,4.3,3.1,.1,.42,Q,3.1,3.42); F.caja(c-1.4,c+1.4,4.3,4.7,.19,.2,'#4b7a94'); for(const [x,h,t] of [[-.75,1.0,'#a8423a'],[0,1.55,'#f0e6d2'],[.75,1.0,'#3f6d8c']]){ Z.plano(c+x-.27,c+x+.27,4.55,4.55+h,.21,t); Z.arco(c+x,4.68+h,0,.24,.205,.215,'#f3cf62',0,2*PI,10); Z.arco(c+x,4.68+h,0,.14,.216,.226,'#d9a57c',0,2*PI,8); }
    finestral(F,Z,c,8.7,3.4,2.5,.34); for(const s of [-1,1]){ finestral(F,Z,c+s*7.5,5,2.2,.85,.2); } }
  // tanca: muret amb reixa negra a l'avinguda i reixa grisa amb pilars de pedra cap a Josep Sarda i Caila
  { const porta=[-424.9,-258.7],T=[[-408.9,-260.65],[-424.9,-258.7],[-447.3,-255.3],[-440.1,-219.9]]; for(let i=1;i<T.length;i++){ const a=T[i-1],b=T[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]),g=Math.atan2(-(b[1]-a[1]),b[0]-a[0]),pt=u=>[a[0]+(b[0]-a[0])*u/L,a[1]+(b[1]-a[1])*u/L],muret=i===1,u0=i===2?1.75:0,u1=i===1?L-1.75:L,NE=muret?'#24262a':'#8e969a',l=u1-u0,mig=pt((u0+u1)/2),y0=muret?.62:.22,y1=muret?1.7:2; paredes.push({a:pt(u0),b:pt(u1)});
      m.caja(mig[0],0,mig[1],l,y0-.08,muret?.42:.3,muret?acabado('#a98a66',2):'#c4bdb0',g); m.caja(mig[0],y0-.08,mig[1],l,.08,muret?.5:.36,muret?'#c4ad88':'#d2ccbf',g); for(const y of [y0+.12,y1-.14])m.caja(mig[0],y,mig[1],l,.045,.045,NE,g); for(let u=u0+.1;u<u1;u+=.155){ const p=pt(u); d.caja(p[0],y0,p[1],.026,y1-y0,.026,NE,g); if(muret)d.prisma(p[0],p[1],.035,.004,y1,y1+.12,4,NE); }
      const n=Math.max(1,Math.round(l/(muret?5.2:4.6))); for(let k=0;k<=n;k++){ const p=pt(u0+l*k/n); if(muret&&k)m.caja(p[0],0,p[1],.09,y1+.1,.09,NE,g); else { m.caja(p[0],0,p[1],.58,2.05,.58,acabado('#bfa27c',2),g); m.caja(p[0],2.05,p[1],.72,.14,.72,'#d2c3a4',g); } } }
    for(const [q,s] of [[[-423.2,-258.95],.5],[[-426.6,-258.45],-.5]])for(let k=0;k<8;k++){ const x=q[0]+s*k*.05,z=q[1]+.2+k*.2; d.caja(x,.1,z,.035,1.85,.035,'#24262a'); } void porta; }
  // pati: platans darrere el muret, xiprerets retallats entre contraforts i l'olivera dins del parterre
  for(const [x,z,e] of [[-411.6,-257.6,.95],[-417.2,-256.9,1.05],[-430.8,-254.4,1],[-441.5,-251.2,1.1]])if(libre(x,z,.5))arbol(x,z,'platan',e);
  { const F=Marco.entre(m,A,D); for(let i=0;i<4;i++){ const p=F.P((i+.5)*F.L/4,0,2.5); if(libre(p[0],p[2],.5))arbol(p[0],p[2],'llorer',1.15); } const o=F.P(8,0,8.2),g=Math.atan2(-F.uz,F.ux); m.caja(o[0],0,o[2],4.6,.42,3.2,acabado('#b89a72',2),g); m.caja(o[0],.42,o[2],4.8,.07,3.4,'#d2c3a4',g); m.caja(o[0],.49,o[2],4.2,.03,2.8,'#7a5f46',g); arbol(o[0],o[2],'om',.62); cajas.push({x:o[0],z:o[2],hx:2.35,hz:1.65,g,h:.5});
    const w=(u,n)=>{ const p=F.P(u,0,n); return [p[0],p[2]]; }; const c1=w(14.5,6.8),c2=w(15.2,7.4); vive('mayor',...c1,.8,'charla'); vive('',...c2,-2.3,'escucha'); vive('nino',...w(19,7),2,'juega'); vive('nino',...w(20.3,6.4),-1.6,'juega'); }
  { const f=Marco.entre(m,B,A),p=f.P(f.L/2+1.9,0,2.6),q=f.P(f.L/2+1.1,0,3.1); vive('mayor',p[0],p[2],-1.6,'charla'); vive('mayor',q[0],q[2],1.7,'escucha'); } void circulos; }

// ---- terrasses del Midtown, el 4 Latas i l'Esquitx, tocant la pedra de l'absis de la Prioral
export function terrassesPrioral(X,{circulos,libre}){ const {m,d}=X; semilla(407); const ABS=[[89.42,63.33],[93.36,60.78],[97.89,59.12],[103.92,61.17],[107.06,64.27],[107.24,67.52],[107.18,71.41],[106.3,72.71],[103.71,76.34]],C=[92,74]; let t=0; const bs=(M,x,z,g,a,y,b,w,h,e,c)=>M.caja(x+Math.cos(g)*a+Math.sin(g)*b,y,z-Math.sin(g)*a+Math.cos(g)*b,w,h,e,c,g);
  // cadira de vimet de respatller rodo, cadira blava de resina, o negra
  const cadira=(x,z,g,e)=>{ const c=['#c9a468','#2e62b4','#2d2e33'][e],c2=['#a98448','#244f94','#1f2024'][e]; bs(m,x,z,g,0,.41,.02,.43,.05,.42,c); bs(m,x,z,g,0,.46,-.19,.4,.4,.04,c); if(e<2)for(const s of [-1,1]){ bs(d,x,z,g,s*.21,.46,-.03,.035,.2,.34,c2); } bs(d,x,z,g,0,.86,-.19,.3,.04,.045,c2); for(const s of [-1,1])for(const b of [-.17,.18])bs(d,x,z,g,s*.18,0,b,.03,.42,.03,e===1?'#b4b9bd':c2); circulos.push({x,z,r:.24,h:.46}); };
  const taula=(x,z,g,k)=>{ m.caja(x,.7,z,.72,.04,.72,'#3b3430',g); m.prisma(x,z,.035,.035,.04,.7,6,'#26262a'); m.prisma(x,z,.26,.22,0,.04,8,'#26262a'); circulos.push({x,z,r:.42,h:.75}); const L=[[.18,.14],[-.17,.12],[.02,-.2],[-.2,-.16]]; for(let i=0;i<3+k%2;i++){ const [a,b]=L[i],o=(k+i)%5; if(o===0||o===3){ d.prisma(x+a,z+b,.03,.037,.74,.87,8,'#e9b23a'); d.prisma(x+a,z+b,.038,.038,.87,.895,8,'#fbf6e8'); } else if(o===1){ d.prisma(x+a,z+b,.09,.1,.74,.76,10,'#f4f1ea'); d.bola(x+a,.775,z+b,.055,'#c98a3f',6,4); } else if(o===2)d.prisma(x+a,z+b,.036,.028,.74,.84,8,'#b5472e'); else { d.prisma(x+a,z+b,.045,.05,.74,.755,8,'#f4f1ea'); d.prisma(x+a,z+b,.03,.035,.755,.81,8,'#f4f1ea'); } } };
  const TIP=['joven','','mayor','joven','turista','','traje','joven'],POS=[null,null,'movilS',null,null]; let gent=0; const quants=[0,0,0];
  for(let i=1;i<ABS.length;i++){ let a=ABS[i-1],b=ABS[i]; let F=Marco.entre(m,a,b); const c=F.P(F.L/2,0,1); if(Math.hypot(c[0]-C[0],c[2]-C[1])<Math.hypot((a[0]+b[0])/2-C[0],(a[1]+b[1])/2-C[1])){ F=Marco.entre(m,b,a); }
    const g=Math.atan2(F.P(0,0,1)[0]-F.P(0,0,0)[0],F.P(0,0,1)[2]-F.P(0,0,0)[2]); for(let u=.95;u<F.L+.3;u+=1.95)for(const n of [.95,3.05]){ const p=F.P(u,0,n),x=p[0],z=p[2],lluny=F.P(u,0,n+2.6); if(!libre(x,z,.95)||enCasa(lluny[0],lluny[2]))continue; const e=i<4?2:i<6?0:1,k=t++; taula(x,z,g,k); const S=n<2?[PI/2,-PI/2,0]:[PI/2,-PI/2,0,PI]; S.forEach((o,j)=>{ if(j>1&&(k+j)%3===0)return; const w=g+o,X2=x+Math.sin(w)*.72,Z2=z+Math.cos(w)*.72; if(enCasa(X2,Z2))return; cadira(X2,Z2,w+PI,e); if((k*3+j*2)%5!==0&&quants[e]<[17,17,12][e]){ gent++; quants[e]++; const mb=(k+j)%7===0; vive(TIP[(k*3+j)%8],X2,Z2,w+PI,mb?'movilS':null,mb?['movil']:[],{sentado:true,mochila:null}); } }); }
  }
  // cambrers de cada bar
  for(const [x,z,g] of [[101.5,55,2.4],[111,61.5,-1.9],[111.6,71,-1.6]])if(libre(x,z,.4))vive('camarero',x,z,g,'bandeja',['bandeja']); }

// ---- dona de bronze amb els bracos alcats, sobre un pedestal amb barana, al costat de la Prioral (cami de les Peixateries Velles)
export function donaBronze(X,{circulos,cajas,libre}){ const {m,d}=X,x=110.05,z=78.15,g=-.15,B='#3d3f3a',B2='#4c4f47',PE=acabado('#bfae90',2);
  m.caja(x,0,z,1.05,.5,1.05,PE,g); m.caja(x,.5,z,1.15,.08,1.15,'#d2c3a4',g); m.caja(x,.58,z,.62,.16,.62,PE,g); cajas.push({x,z,hx:.56,hz:.56,g,h:2.4});
  const t=talla(m,x,.74,z,g+Math.PI/2,1.02),T=(p,n=9)=>t.tubo(p,B,{n,sub:2,ref:[0,0,1]});
  // tunica llisa i cenyida, un genoll endavant, tors arquejat
  T([[.02,.0,0,.15,.13],[.03,.3,.0,.125,.12],[.05,.62,.01,.135,.13],[.02,.9,.0,.165,.14],[-.03,1.02,-.01,.16,.135],[-.01,1.22,-.01,.115,.1],[.05,1.42,.0,.15,.12],[.05,1.54,.0,.165,.095],[.03,1.62,.0,.07,.065],[.03,1.72,.0,.05,.05]],11); t.bola(.05,1.83,.0,.105,B,1.18,10,8); t.bola(-.04,1.87,-.01,.1,B2,1.05,9,7); t.bola(-.13,1.84,-.01,.06,B2,1,8,6);
  T([[.04,1.53,.15,.055],[.06,1.68,.27,.045],[.1,1.9,.3,.04],[.13,2.1,.2,.032],[.15,2.22,.1,.026],[.17,2.27,.02,.014]],7); T([[.04,1.53,-.15,.055],[.08,1.6,-.3,.045],[.16,1.72,-.42,.038],[.24,1.86,-.5,.03],[.28,1.9,-.58,.014]],7); for(const e of [-.07,.08])T([[-.05,.02,e,.05],[.06,.03,e,.05,.04],[.17,.02,e,.02,.02]],7); t.caja(0,-.02,0,.5,.05,.42,B2);
  // baranes de ferro amb passama i testos arran de paret
  const ba=(a,b)=>{ const L=Math.hypot(b[0]-a[0],b[1]-a[1]),h=Math.atan2(-(b[1]-a[1]),b[0]-a[0]),c=[(a[0]+b[0])/2,(a[1]+b[1])/2]; d.caja(c[0],.92,c[1],L,.05,.05,'#24262a',h); d.caja(c[0],.12,c[1],L,.035,.035,'#24262a',h); for(let u=0;u<=L+.01;u+=.16){ const k=u/L; d.caja(a[0]+(b[0]-a[0])*k,.02,a[1]+(b[1]-a[1])*k,.024,.92,.024,'#24262a',h); } cajas.push({x:c[0],z:c[1],hx:L/2,hz:.06,g:h,h:.95}); }; ba([110.7,77.9],[111.7,77.2]); ba([109.45,78.5],[108.5,79.2]); void circulos; }

// Los edificios de la Placa del Mercadal. Planta: OpenStreetMap. Alturas y huecos: medidos sobre fotos libres de Wikimedia Commons.
import {firma} from './firma.js';
import {interior} from './interiores.js';
import {sombra,sombraLado,mallaSombras,acabado,Malla,Marco,Rotulos,area,dentro,azar,semilla,elige} from './kit.js';
import {EDIFICIOS,PLAZA} from './datos_osm.js';
import {calles} from './calles.js';
import {coder} from './coder.js';
const E=id=>EDIFICIOS.find(e=>e.id===id);
const TEJA='#b96f4c',HIERRO='#2f2d33',VIDRIO='#46586a',VIDRIO2='#6f8796',MADERA='#7a4a30',VERDE='#3f7a55';
export const solidos=[]; // {p:poligono,y0,y1}  para camara y paredes
export const columnas=[]; // {x,z,r,h}

export function construye(){
  const m=Malla.crece(430000),R=new Rotulos(); m.sombrea=true;
  // ---------- piezas de fachada
  function ventana(F,u,v,w,h,o={}){ const {marco='#e8dcc4',hoja=MADERA,vidrio=VIDRIO,persiana=null,baja=.45,g=.13,n=0}=o;
    if(marco){ F.caja(u-w/2-g,u-w/2,v,v+h,n,n+.09,marco); F.caja(u+w/2,u+w/2+g,v,v+h,n,n+.09,marco); F.caja(u-w/2-g-.04,u+w/2+g+.04,v+h,v+h+g*1.3,n,n+.13,marco); }
    F.plano(u-w/2,u+w/2,v,v+h,n+.02,vidrio,VIDRIO2);
    F.caja(u-.035,u+.035,v,v+h,n+.02,n+.05,hoja); F.caja(u-w/2,u+w/2,v+h*.7,v+h*.7+.06,n+.02,n+.05,hoja); F.caja(u-w/2,u-w/2+.07,v,v+h,n+.02,n+.05,hoja); F.caja(u+w/2-.07,u+w/2,v,v+h,n+.02,n+.05,hoja);
    if(persiana){ F.caja(u-w/2,u+w/2,v+h*(1-baja),v+h,n+.02,n+.075,persiana); if(F.m!==m)for(let y=v+h*(1-baja)+.05;y<v+h-.04;y+=.1)sombra(F,u-w/2,u+w/2,y,y+.045,n+.079,.24,.02); } F.caja(u-w/2-g-.03,u+w/2+g+.03,v-.07,v,n,n+.15,marco||hoja); sombra(F,u-w/2,u+w/2,v+h-Math.min(.75,h*.4),v+h,n+.082,.58); sombraLado(F,u-w/2,u-w/2+.2,v,v+h,n+.083,.42); }
  function balcon(F,u0,u1,v,o={}){ const {fondo=.75,losa='#d9ccb4',hierro=HIERRO,alto=1,paso=.24}=o;
    F.caja(u0,u1,v-.16,v,0,fondo,losa); F.caja(u0+.1,u1-.1,v-.3,v-.16,0,fondo*.6,losa);
    F.caja(u0,u1,v+alto-.05,v+alto,fondo-.07,fondo-.01,hierro,true); F.caja(u0,u0+.05,v+alto-.05,v+alto,0,fondo,hierro,true); F.caja(u1-.05,u1,v+alto-.05,v+alto,0,fondo,hierro,true);
    F.caja(u0,u1,v+.08,v+.12,fondo-.06,fondo-.02,hierro,true);
    const k=Math.max(2,Math.round((u1-u0)/paso)); for(let i=0;i<=k;i++){ const u=u0+.02+(u1-u0-.04)*i/k; F.caja(u-.018,u+.018,v,v+alto,fondo-.055,fondo-.02,hierro,true); }
    for(let i=1;i<3;i++){ const n=fondo*i/3; F.caja(u0,u0+.03,v,v+alto,n,n+.03,hierro,true); F.caja(u1-.03,u1,v,v+alto,n,n+.03,hierro,true);} }
  function cornisa(F,u0,u1,v,hex,s=.35,dientes=0){ F.caja(u0,u1,v,v+.18,0,s*.6,hex); F.caja(u0-.05,u1+.05,v+.18,v+.36,0,s,hex); if(dientes)for(let u=u0+.15;u<u1-.1;u+=dientes)F.caja(u,u+.16,v-.16,v,0,s*.5,hex); }
  function balaustrada(F,u0,u1,v,hex,n=.1,alto=1){ F.caja(u0,u1,v,v+.15,n-.3,n,hex,true); F.caja(u0,u1,v+alto-.15,v+alto,n-.3,n,hex,true); const k=Math.round((u1-u0)/3.2)||1;
    for(let i=0;i<=k;i++){const u=u0+(u1-u0-.3)*i/k;F.caja(u,u+.3,v,v+alto+.05,n-.32,n+.02,hex,true);} for(let u=u0+.42;u<u1-.3;u+=.36)F.caja(u,u+.15,v+.15,v+alto-.15,n-.2,n-.08,hex,true); }
  function toldo(F,u0,u1,v,hex,s=1.3){ const P=(u,v,n)=>F.P(u,v,n); F.m.quad(P(u0,v-.5,s),P(u1,v-.5,s),P(u1,v,0),P(u0,v,0),col(hex)); F.m.quad(P(u1,v-.5,s),P(u0,v-.5,s),P(u0,v,0),P(u1,v,0),col(hex)); F.caja(u0,u1,v-.72,v-.5,s-.03,s,hex,true); }
  const col=h=>{ const F=new Marco(new Malla(),0,0,1,0); F.plano(0,1,0,1,0,h); return F.m.c.slice(0,3); };
  function escaparate(F,u0,u1,h,o={}){ const {marco='#4a3a33',zocalo='#5a5350',g='comer',pared,suelo,id}=o; F.caja(u0,u1,0,h,0,.06,marco); const k=Math.max(1,Math.round((u1-u0)/1.6)),w=(u1-u0-.2)/k; const loc={u0,u1,h:h-.1,f:4.6,g,pared:pared||'#c9a888',suelo:suelo??0,id:id||('plaza'+Math.round(F.x*3))};
    for(let i=0;i<k;i++){ const a=u0+.1+i*w,p0=a+.06,p1=a+w-.06,puerta=i===(k>>1),b=puerta?.05:.45; interior(F,p0,p1,b,h-.55,.08,g,loc); F.caja(p0-.05,p0+.01,.12,h-.5,.06,.15,marco); F.caja(p1-.01,p1+.05,.12,h-.5,.06,.15,marco); F.caja(p0,p1,h-.62,h-.55,.08,.2,marco); if(puerta)F.caja(p1-.2,p1-.16,.9,1.5,.08,.15,'#d8c48a'); sombra(F,p0,p1,h-1.05,h-.6,.13,.4); } F.caja(u0,u1,0,.12,0,.1,zocalo); }

  // ---------- cuerpo de edificio con soportal opcional en la fachada A->B
  function cuerpo(p,H,hex,o={}){ const {porche=0,fondo=3,A,B,techo=TEJA,pared0}=o;
    if(!porche){ m.bloque(p,0,H,hex,{techo}); solidos.push({p,y0:0,y1:H}); return; }
    const F=Marco.entre(m,A,B),cerca=q=>{ const dx=q[0]-A[0],dz=q[1]-A[1],n=-dx*F.uz+dz*F.ux,u=dx*F.ux+dz*F.uz; return Math.abs(n)<1.0&&u>-1&&u<F.L+1; };
    const b=p.map(q=>cerca(q)?[q[0]+F.uz*fondo,q[1]-F.ux*fondo]:q);
    m.bloque(b,0,porche,pared0||hex); m.bloque(p,porche,H,hex,{techo,suelo:true}); solidos.push({p:b,y0:0,y1:porche},{p,y0:porche,y1:H}); }
  const pilares=(F,us,h,o={})=>{ const {hex='#cbbda4',r=.32,n=-.36,redondo=false,ancho=.32}=o; for(const u of us){ const q=F.P(u,0,n);
      if(redondo){ F.columna(u,n,r*1.25,r*1.25,0,.35,hex); F.columna(u,n,r,r*.92,.35,h-.45,hex); F.columna(u,n,r,r*1.5,h-.45,h-.12,hex); F.caja(u-r*1.6,u+r*1.6,h-.12,h,n-r*1.6,n+r*1.6,hex,true); }
      else { F.caja(u-ancho-.06,u+ancho+.06,0,.5,n-ancho-.06,n+ancho+.06,hex,true); F.caja(u-ancho,u+ancho,.5,h,n-ancho,n+ancho,hex,true); F.caja(u-ancho-.08,u+ancho+.08,h-.35,h-.1,n-ancho-.08,n+ancho+.08,hex,true); }
      columnas.push({x:q[0],z:q[2],r:(redondo?r*1.25:ancho+.1),h:porAlto(h)}); } };
  const porAlto=h=>h;
  const usados=new Set(),frentes=[]; // aristas con fachada propia
  const frente=(id,A,B)=>{ usados.add(id); const pp=E(id).p,ll=Math.hypot(B[0]-A[0],B[1]-A[1]),dx=(B[0]-A[0])/ll,dz=(B[1]-A[1])/ll; for(const q of pp){ const u=(q[0]-A[0])*dx+(q[1]-A[1])*dz,n=-(q[0]-A[0])*dz+(q[1]-A[1])*dx; if(u>-.3&&u<ll+.3&&Math.abs(n)<.8){q[0]+=dz*n;q[1]-=dx*n;} } frentes.push([A,B]); return Marco.entre(m,A,B); };
  const rep=(n,a,b)=>Array.from({length:n},(_,i)=>a+(b-a)*(n===1?.5:i/(n-1)));

  // ===================== AJUNTAMENT
  { const e=E(128929896),A=[-5.1,-29.3],B=[17.3,-31.4],P='#e6dcc6',P2='#d6c9ae',GR='#8f2f2d'; const F=frente(e.id,A,B); const H=13.6;
    m.bloque(e.p,0,H,P,{techo:'#b9ab94'}); solidos.push({p:e.p,y0:0,y1:H});
    const lado=(F,us,tor)=>{ const L=F.L; F.caja(-.05,L+.05,0,.7,0,.14,P2);
      for(let v=1.15;v<4.9;v+=.48)F.caja(0,L,v,v+.045,0,.03,'#c4b799'); // almohadillado
      F.caja(-.1,L+.1,4.9,5.25,0,.28,P); F.caja(-.1,L+.1,10.1,10.35,0,.2,P); cornisa(F,-.1,L+.1,13.1,P,.6,.55);
      for(const [u,t] of us){ if(t!=='p')ventana(F,u,1.55,1.15,2.3,{marco:P,hoja:GR,persiana:GR,baja:.12,g:.18});
        ventana(F,u,5.35,1.25,3.05,{marco:P,hoja:GR,persiana:'#9c3a35',baja:.3,g:.2}); F.caja(u-1.05,u+1.05,8.95,9.12,0,.35,P);
        if(t==='t'){ for(let i=0;i<4;i++)F.caja(u-.95+i*.22,u+.95-i*.22,9.12+i*.13,9.25+i*.13,0,.3,P); } else F.arco(u,8.75,0,1.0,0,.3,P,.42,Math.PI-.42,8);
        ventana(F,u,11.1,1.35,1.05,{marco:P,hoja:GR,persiana:'#7d2b2a',baja:.2,g:.12}); } };
    const X=2.6,us=[[X,'t'],[7.6],[10.9],[14.1,'p'],[17.1],[20.1]];
    lado(F,us); for(const u of [.35,5.1])F.caja(u-.3,u+.3,.7,13.1,0,.12,P);
    balcon(F,X-1.1,X+1.1,5.3,{losa:P,fondo:.6}); balcon(F,6.4,12.6,5.3,{losa:P,fondo:.6}); balcon(F,15.8,21.4,5.3,{losa:P,fondo:.6});
    // portal con columnas y balcon de piedra
    F.caja(12.7,15.5,0,4.3,0,.12,P2); F.plano(13.3,14.9,.05,3.6,.14,'#8a5a34','#6d4327'); F.caja(14.05,14.15,.05,3.6,.14,.18,'#4f2f1c');
    for(const u of [12.75,15.45]){ F.columna(u,.75,.42,.42,0,.5,P2); F.columna(u,.75,.34,.3,.5,4.2,P); F.columna(u,.75,.3,.48,4.2,4.5,P); const q=F.P(u,0,.75); columnas.push({x:q[0],z:q[2],r:.42,h:4.5}); }
    F.caja(12.2,16,4.5,5.3,0,1.35,P); balaustrada(F,12.2,16,5.3,P,1.3,.95);
    for(const u of [9.25,15.75+.55]){ F.caja(u-.05,u+.05,3.1,3.2,0,.6,HIERRO); const q=F.P(u,0,.6); m.prisma(q[0],q[2],.12,.2,3,3.5,6,'#ffe2a0'); m.prisma(q[0],q[2],.24,0,3.5,3.75,6,HIERRO); }
    balaustrada(F,5.4,F.L-.05,13.65,P,.25);
    // lado este (carrer de les Carnisseries) y oeste (Metge Fortuny)
    const E1=Marco.entre(m,[17.5,-31.1],[30.8,-40.2]); frentes.push([[17.5,-31.1],[24.4,-35.9]],[[24.4,-35.9],[30.8,-40.2]]); lado(E1,rep(4,2.2,14).map(u=>[u])); balaustrada(E1,.1,E1.L,13.65,P,.25);
    const W1=Marco.entre(m,[-7,-46.2],[-5.1,-29.3]); lado(W1,rep(5,2.2,14.6).map(u=>[u])); balaustrada(W1,.1,W1.L-5,13.65,P,.25);
    // mirador trasero con arcos
    { const G=Marco.entre(m,[11.2,-36.9],[17.6,-37.5]); const q=[G.P(0,0,0),G.P(6.4,0,0),G.P(6.4,0,-5),G.P(0,0,-5)].map(a=>[a[0],a[2]]); m.bloque(q,H,H+4,P,{techo:'#b9ab94'});
      for(let k=0;k<4;k++){ const a=q[k],b=q[(k+1)%4],S=Marco.entre(m,a,b); for(const u of rep(3,S.L/2-1.4,S.L/2+1.4)){ S.plano(u-.4,u+.4,H+1.3,H+2.6,.03,VIDRIO); S.arco(u,H+2.6,0,.4,0,.03,VIDRIO,0,Math.PI,6); S.caja(u-.7,u+.7,H+1.1,H+1.3,0,.12,P); } cornisa(S,0,S.L,H+3.7,P,.35); balaustrada(S,0,S.L,H+4.05,P,.1,.8);} }
    // TORRE DEL RELLOTGE
    { const t=5.1,v0=13.6,v1=18.6; const q=[F.P(.1,0,.02),F.P(t,0,.02),F.P(t,0,-t+.1),F.P(.1,0,-t+.1)].map(a=>[a[0],a[2]]); m.bloque(q,v0-.5,v1,P);
      for(let k=0;k<4;k++){ const S=Marco.entre(m,q[k],q[(k+1)%4]),c=S.L/2; S.caja(0,.6,v0,v1,0,.1,P); S.caja(S.L-.6,S.L,v0,v1,0,.1,P); cornisa(S,-.1,S.L+.1,v1-.1,P,.45); for(let i=0;i<5;i++)S.caja(.3+i*.45,S.L-.3-i*.45,v1+.26+i*.18,v1+.44+i*.18,-.4,.35,P);
        S.arco(c,v0+3.35,.72,.95,0,.14,P2); S.arco(c,v0+3.35,0,.72,0,.08,'#f6f1e2',0,Math.PI*2,16); for(let h=0;h<12;h++){const a=h/12*6.283,x=c+Math.cos(a)*.6,y=v0+3.35+Math.sin(a)*.6;S.caja(x-.035,x+.035,y-.05,y+.05,.08,.1,'#3a3330');}
        S.caja(c-.03,c+.03,v0+3.35,v0+3.9,.08,.12,'#2b2523'); for(let i=0;i<7;i++){const x=c-.06*i,y=v0+3.35-.055*i;S.caja(x-.05,x+.05,y-.05,y+.05,.08,.12,'#2b2523');}
        // escudo
        S.caja(c-.45,c+.45,v0+.5,v0+1.5,0,.22,P2); S.caja(c-.75,c+.75,v0+.4,v0+.75,0,.18,P2); S.arco(c,v0+1.55,0,.4,0,.24,P2,0,Math.PI,6); }
      const o=F.P(t/2+.05,0,-t/2+.06),x=o[0],z=o[2],g=Math.PI/4+Math.atan2(F.uz,F.ux);
      m.prisma(x,z,2.45*1.18,1.42,v1+.3,v1+4.3,4,P,{giro:g}); m.prisma(x,z,1.42,1.42,v1+4.3,v1+4.65,8,P2);
      for(let i=0;i<8;i++){ const a=i/8*6.283+.39; m.prisma(x+Math.cos(a)*1.02,z+Math.sin(a)*1.02,.2,.18,v1+4.65,v1+6.5,5,P); } m.prisma(x,z,.55,.55,v1+4.65,v1+6.5,8,'#6b5e4d');
      m.prisma(x,z,1.35,1.35,v1+6.5,v1+6.85,8,P); m.prisma(x,z,1.12,.95,v1+6.85,v1+7.5,8,P); m.prisma(x,z,.95,.3,v1+7.5,v1+8.15,8,P2); m.prisma(x,z,.05,.03,v1+8.1,v1+10.4,4,HIERRO); }
  }

  // ===================== CASA PINYOL (verde palido, modernista)
  { const e=E(1152390606),A=[17.3,-26.7],B=[23.9,-19.1],W='#eee6d2',V='#b9c4a0',F=frente(e.id,A,B),H=15.9; cuerpo(e.p,H,V); const L=F.L,us=[1.95,5.05,8.15];
    F.caja(0,L,0,3.7,0,.08,'#d8cdb6'); escaparate(F,.5,3.3,3.1,{marco:'#1c6f7c',luz:'#7fc6cc'}); escaparate(F,3.7,6.5,3.1,{marco:'#1c6f7c',luz:'#7fc6cc'}); F.plano(7,9.4,.05,3,.1,'#7a4324','#5d331c'); F.caja(8.17,8.23,.05,3,.1,.13,'#3c2012'); R.texto(F,.6,3.2,2.6,3.05,.12,'cafè','#ffffff','#1c8a98','bold 60px Arial');
    for(const [v,t] of [[3.95,1],[8.5,0],[12.1,0]]){ const h=t?2.9:2.45; for(const u of us){ ventana(F,u,v,1.15,h,{marco:W,hoja:'#6b3b26',persiana:'#7c4630',baja:t?.25:.55,g:.22}); F.arco(u,v+h+.12,0,.78,0,.2,W,.1,Math.PI-.1,7); F.caja(u-1,u+1,v+h+.1,v+h+.24,0,.22,W); if(!t)balcon(F,u-1.05,u+1.05,v,{losa:W,hierro:'#c9c6bb',fondo:.7}); F.caja(u-.2,u+.2,v+h+.5,v+h+1,0,.26,W); }
      if(t)balcon(F,-.05,L+.05,v,{losa:W,hierro:'#c9c6bb',fondo:.95,paso:.28}); }
    F.caja(0,.5,7.5,15.9,0,.2,W); F.caja(L-.5,L,7.5,15.9,0,.2,W); cornisa(F,0,L,15.3,W,.45,.5);
    F.caja(0,L,15.66,16.5,-.4,.12,V); F.caja(0,L,16.5,16.65,-.45,.2,W); for(const [a,b,h] of [[0,.9,17.4],[L-.9,L,17.4],[3,L-3,17.6],[3.5,L-3.5,18.4]]){ F.caja(a,b,15.7,h,-.4,.16,W); } F.arco(L/2,18.2,0,1.62,-.4,.16,W,0,Math.PI,10); F.arco(L/2,17.7,.62,.85,0,.3,'#fffaf0'); F.arco(L/2,17.7,0,.62,0,.22,V); F.caja(1.2,2.6,16.6,17,-.3,.18,W); F.caja(L-2.6,L-1.2,16.6,17,-.3,.18,W); }

  // ===================== CASA CODER (ocre con despiece) + EDIFICI taronja
  { const e=E(1223492672),A=[23.9,-19.1],B=[30.8,-10.8],C2=[35.4,-14.02],BL=[31.16,-10.73],O='#c6b087',O2='#dfd0a8',F=frente(e.id,A,B),H=15.6; cuerpo(e.p,H,O,{techo:'#b9795a'}); const L=F.L,md=5.3;
    const sill=(F,L,a=3.6)=>{ for(let v=a;v<H-.3;v+=.62){ const d=Math.round(v/.62)%2; F.caja(0,L,v,v+.05,0,.025,O2); for(let u=.35+d*.45;u<L;u+=.9)F.caja(u,u+.045,v,v+.62,0,.02,O2);} cornisa(F,0,L,H-.1,'#e6cf99',.4,.36); F.caja(0,L,H+.26,H+1.1,-.35,.05,'#e3cb92',true); };
    sill(F,L); F.caja(md-.05,md+.05,3.6,H,0,.1,'#8a7350'); F.caja(0,md,3.35,3.6,0,.2,'#e6cf99');
    for(const [v,h,b] of [[3.7,2.4,1],[6.5,2.5,2],[9.8,2.2,0],[12.6,1.7,3]]) for(const u of [1.45,3.75]){ ventana(F,u,v,1.15,h,{marco:'#e8d5a6',persiana:VERDE,baja:v<9?.98:.5}); if(b===0)balcon(F,u-.95,u+.95,v); if(b===3)F.caja(u-.6,u+.6,v+.8,v+.86,.05,.12,HIERRO,true); if(b===2&&u<2)balcon(F,.15,md-.25,v); if(b===1)balcon(F,u-1,u+1,v); }
    const c=(md+L)/2; for(const [v,h] of [[4.35,2.7],[8,2.4],[11.2,2.3]]){ ventana(F,c,v,1.25,h,{marco:'#e8d5a6',persiana:VERDE,baja:v<5?.98:.5}); for(const d of [-1.85,1.85])ventana(F,c+d,v+.7,.65,1.35,{marco:'#e8d5a6',hoja:'#5a4334'}); balcon(F,v<5?md+.15:c-1.3,v<5?L:c+1.3,v,{fondo:.8}); }
    for(const d of [-1.85,0,1.85])ventana(F,c+d,14.4,d?.7:1.3,.75,{marco:'#e8d5a6',hoja:'#5a4334',g:.08});
    coder(F,{R,interior,u0:md+.12,u1:L-.02});
    escaparate(F,.5,md-.4,3,{marco:'#5a3b26',luz:'#f3bf70'}); toldo(F,.3,md-.3,3.1,'#efe9dc',1.7); R.texto(F,1.6,3.8,2.38,2.6,1.72,'· D ·','#b5342e','#efe9dc','bold 60px Arial');
    const S=Marco.entre(m,BL,C2); frentes.push([BL,C2]); sill(S,S.L); for(const v of [4.35,8,11.2])for(const u of [1.7,4.1]){ if(u<2){ventana(S,u,v,1.2,2.4,{marco:'#e8d5a6',persiana:VERDE,baja:.4});balcon(S,u-.95,u+.95,v,{fondo:.55});}else ventana(S,u,v+.7,.7,1.4,{marco:'#e8d5a6'}); } for(const [a,b] of [[0,.6],[3,S.L]]){ S.caja(a,b,0,3.3,0,.1,'#e2d3b4'); S.caja(a,b,0,.72,0,.16,'#bda983'); S.caja(a,b,.72,.8,0,.2,'#cfbd98'); } S.caja(.6,3,2.8,3.3,0,.1,'#e2d3b4'); S.caja(0,S.L,3.3,3.5,0,.34,'#e2d3b4'); escaparate(S,.6,3,2.8,{marco:'#47232a'}); toldo(S,.5,3.1,2.95,'#7d6a58',.9); S.caja(3.7,4.75,0,2.5,0,.15,'#cfbd98'); S.plano(3.82,4.63,.05,2.38,.16,'#6f7377','#8a8e92');
    // edificio naranja
    const e2=E(1223492674),A2=[35.4,-14],B2=[39.3,-9.9],Q=frente(e2.id,A2,B2),H2=15.8,N='#c08560'; cuerpo(e2.p,H2,N,{techo:'#a9674a'}); for(const [v] of [[4.2],[7.3],[10.2],[13]])for(const u of [1.55,4.05]){ ventana(Q,u,v,1.1,v>12?1.9:2.3,{marco:'#e2b27e',persiana:v>9?'#8a8f8c':VERDE,baja:.4}); if(u<2&&v<16)balcon(Q,.3,Q.L-.3,v,{fondo:.6,losa:'#d9a473'}); } cornisa(Q,-.1,Q.L+.1,H2-.2,'#e2b27e',.5); Q.caja(.2,Q.L-.2,2.75,3.4,0,.2,'#4d4a78'); R.texto(Q,.5,Q.L-.5,2.8,3.35,.22,'La Caseta','#ffffff','#4d4a78','bold 60px Arial'); escaparate(Q,.4,Q.L-.4,2.7,{marco:'#6f6a90'}); }

  // ===================== GAUDI CENTRE
  { const e=E(128929897),A=[-36.5,-6.4],B=[-22.7,-16.8],F=frente(e.id,A,B),h0=4,H=16.6,N='#33302f',M='#4a4340'; cuerpo(e.p,H,M,{porche:h0,fondo:3.2,A,B,techo:'#8b8680',pared0:'#56555a'}); const L=F.L;
    F.caja(0,L,h0-.25,H,0,.5,N); const vb=h0+4.35; F.caja(.35,L-.35,h0+.15,vb,.5,.58,'#a9d0c0'); 
    R.pon(F,.35,L-.35,h0+.15,vb,.6,(g,w,h)=>{ g.fillStyle='#a5d2c2'; g.fillRect(0,0,w,h); firma(g,w,h,'#8d7d72'); { const x=w*.137,y=h*.83,k=h*.115; g.fillStyle='#b3202c'; g.fillRect(x,y,k,k); g.fillStyle='#2b2624'; g.fillRect(x+k*.3,y+k*.3,k*.42,k*.42); g.font=`bold ${h*.1}px Arial`; g.textBaseline='middle'; let u=x+k*1.35; for(const [q,c] of [['gaudí','#2b2624'],['centre','#b3202c'],['reus','#2b2624']]){ g.fillStyle=c; g.fillText(q,u,y+k*.55); u+=g.measureText(q).width; } } });
    const cu=8,cv=8; for(let i=0;i<cu;i++)for(let j=0;j<cv;j++){ const w=(L-.7)/cu,a=.35+i*w,hh=(H-.25-vb-.1)/cv,b=vb+.1+j*hh; F.plano(a+.04,a+w-.04,b+.04,b+hh-.04,.53,(i*3+j*5)%7<3?'#2c3349':'#333b53',(i+j)%2?'#3a435c':'#343d57'); }
    for(const [i,j] of [[6,1.0],[6,6]]){ const w=(L-.7)/cu,x=.35+i*w,y=vb+.1+j*(H-.25-vb-.1)/cv; F.caja(x-.3,x+.3,y-.03,y+.03,.53,.57,'#c2352f'); F.caja(x-.03,x+.03,y-.3,y+.3,.53,.57,'#c2352f'); }
    F.caja(0,.35,h0-.25,H+.1,.5,.62,'#8f99a3'); F.caja(L-.35,L,h0-.25,H+.1,.5,.62,'#8f99a3'); F.caja(0,L,H,H+.15,-.2,.62,'#8f99a3');
    // laterales de malla metalica
    for(const [a,b] of [[[-22.7,-16.8],[-32.4,-29.1]],[[-52,-25.2],[-36.5,-6.4]]]){ const S=Marco.entre(m,a,b); frentes.push([a,b]); for(let u=0;u<S.L-.8;u+=1.5)for(let v=h0;v<H-1;v+=3.15)S.caja(u+.03,u+1.47,v+.04,v+3.1,0,.12,(Math.round(u+v)%2)?'#55493f':'#4d423a'); if(a[0]===-22.7)for(let u=1;u<S.L-1.5;u+=2.4)S.plano(u,u+2.1,.3,3.6,.06,'#6b7f86','#46525a'); }
    frentes.push([[-32.4,-29.1],[-38.5,-37.6]]);
    const D=new Marco(m,F.P(1,0,-3.2)[0],F.P(1,0,-3.2)[2],F.ux,F.uz); escaparate(D,0,5.2,3.6,{marco:'#26262a',g:'museo',suelo:3,pared:'#e8e2d8'}); escaparate(D,5.2,L-2,3.6,{marco:'#e4e6e8',g:'ordenadores',suelo:3,pared:'#f6f6f4'}); R.texto(D,.8,4.4,3.1,3.5,.12,'GAUDÍ CENTRE','#ffffff','#26262a','bold 60px Arial'); D.caja(5.3,L-2.1,3,3.58,.06,.14,'#f4f5f6'); R.texto(D,6.6,L-3.4,3.06,3.52,.15,'INTECAT','#17171a','#f4f5f6','bold 60px Arial');
    { const y=.95; for(const u of [6.2,8.2,10.2,12.2]){ if(u>L-3.2)break; D.caja(u-.62,u+.62,y-.06,y,.16,.5,'#d9b98a',true); for(const d of [-.55,.5])D.caja(u+d,u+d+.05,.02,y-.06,.2,.46,'#c9a878',true); for(let i=-2;i<3;i++){ if(i===0){ D.caja(u-.16,u+.16,y,y+.015,.24,.44,'#c9ced4'); D.caja(u-.16,u+.16,y+.015,y+.22,.23,.245,'#c9ced4',true); D.plano(u-.14,u+.14,y+.03,y+.205,.25,'#5a7ac8','#c86aa0'); } else { D.caja(u+i*.24-.035,u+i*.24+.035,y,y+.15,.3,.315,'#1c1c22',true); D.plano(u+i*.24-.028,u+i*.24+.028,y+.01,y+.14,.318,['#e08a5a','#6ac0e8','','#8a6ad0','#70c090'][i+2],'#e8e8f0'); } } } }
    // lateral del carrer de Monterols: tot vidre, amb la botiga a dins i el retol blanc sobre negre
    { const S=Marco.entre(m,[-52,-25.2],[-36.5,-6.4]),Q=S.L-3.3; S.caja(0,S.L,3.3,h0,-.1,.1,'#1d1c1e',true); S.caja(0,Q,0,.14,-.05,.1,'#3a3836'); const loc={u0:.3,u1:Q,h:3.2,f:5.2,g:'ordenadores',pared:'#ece7de',suelo:3,id:'intecat'}; for(let i=0,k=9,w=(Q-.3)/k;i<k;i++){ const a=.3+i*w; interior(S,a+.03,a+w-.03,.14,3.3,.02,i%4===2?'libros':'ordenadores',loc); S.caja(a-.02,a+.02,.14,3.3,.03,.07,'#8f959a'); }
      R.texto(S,Q-7.2,Q-.6,3.42,3.92,.12,'INTECAT  iStore','#f4f4f2','#1d1c1e','bold 70px Arial'); R.texto(S,1.2,6.4,3.42,3.92,.12,'gaudí centre','#f4f4f2','#1d1c1e','70px Arial'); }
    pilares(F,[.6,5.9,11.2,L-.6],h0,{hex:'#3a3533',ancho:.38,n:-.45});
    // terraza de la azotea
    F.caja(1,L-1,H,H+.06,-14,-1,'#b7a78f'); F.caja(1.4,L-6,H+2.6,H+2.75,-8.5,-1.6,'#e9ddc3',true); for(const u of [1.6,5.5,9.4])for(const n of [-1.8,-8.3])F.caja(u,u+.12,H,H+2.6,n,n+.12,'#8f99a3',true); F.caja(L-5.5,L-2,H,H+2.6,-9,-4,'#6d6a69',true); for(let i=0;i<7;i++){ const q=F.P(2+i*2,0,-1.2); m.bola(q[0],H+.7,q[2],.6,i%2?'#5b7f4a':'#6e9152',5,3,1.2);} }

  // ===================== EDIFICI BARBERA (salmon) + RESTAURANT FLORIDA (granate)
  { const e=E(1223628488),A=[-19,-19.7],B=[-13.6,-23.7],F=frente(e.id,A,B),h0=4,H=14.8,S='#e3a88a'; cuerpo(e.p,H,S,{porche:h0,fondo:2.6,A,B,pared0:'#8c6450'}); const L=F.L; 
    for(const v of [4.6,8]){ F.caja(1,L-.35,v,v+3,0,.55,S); F.caja(.95,L-.3,v+2.75,v+2.95,0,.62,'#f0c9ae'); F.caja(.95,L-.3,v+.75,v+.95,0,.62,'#f0c9ae'); sombra(F,.8,L-.2,v-1.3,v,.03,.62); sombra(F,1,L-.35,v+2.2,v+2.75,.565,.45); F.caja(1.06,L-.42,v+.12,v+.16,.55,.58,'#c98a72'); F.caja(1.06,L-.42,v+.6,v+.64,.55,.58,'#c98a72'); for(const a of [1.06,2.53,4.12]){ F.caja(a,a+.04,v+.12,v+.64,.55,.58,'#c98a72'); } for(const a of [1.15,3,4.9])F.caja(a,a+.2,v-.34,v,0,.48,'#e0a284'); for(const u of [1.75,3.35,4.95+.0]){ if(u+.6<L-.3){ const a=v+.95,b=v+2.75; F.plano(u-.62,u+.62,a,b,.56,'#54697c','#6f8796'); // ventana con marco, persiana de lamas, alfeizar y cortina
      for(const x of [-.62,0,.55])F.caja(u+x,u+x+.07,a,b,.56,.62,'#f4f1e8'); F.caja(u-.62,u+.62,a,a+.07,.56,.63,'#f4f1e8'); F.caja(u-.72,u-.62,a-.02,b,.55,.68,'#f0c9ae'); F.caja(u+.62,u+.72,a-.02,b,.55,.68,'#f0c9ae'); F.caja(u-.76,u+.76,a-.1,a,.55,.74,'#f3d6c0'); const pr=[.5,.28,.72,.4][Math.round(u*3+v)%4]*(b-a); F.caja(u-.6,u+.6,b-pr,b,.565,.61,'#e4e2d8'); for(let y=b-pr;y<b;y+=.085)sombra(F,u-.6,u+.6,y,y+.05,.614,.3,.02); F.caja(u-.6,u+.6,b-pr-.05,b-pr,.565,.63,'#c9c7bd'); for(let x=.1;x<.34;x+=.08)F.caja(u-.6+x,u-.6+x+.05,a+.07,b-pr-.05,.562,.575,'#efe6d8'); sombra(F,u-.62,u+.62,b-.65,b,.635,.6); sombraLado(F,u-.62,u-.4,a,b,.636,.45); sombra(F,u-.72,u+.72,a-.5,a-.1,.575,.42); } } }
    for(const u of [2,4.6]){ventana(F,u,11.7,1.05,2.1,{marco:'#f0c9ae',persiana:'#e9e6dc',baja:.4});} balcon(F,1,L-.4,11.6,{losa:'#f0c9ae',fondo:.6}); cornisa(F,0,L,H-.15,'#f0c9ae',.4); F.caja(0,L,H+.2,H+.9,-.3,.04,S,true);
    R.pon(F,.05,.75,7,13.4,.5,(g,w,h)=>{ g.fillStyle='#7c2436'; g.fillRect(0,0,w,h); g.strokeStyle='#fff'; g.lineWidth=3; g.strokeRect(4,4,w-8,h-8); g.fillStyle='#fff'; g.font=`bold ${w*.6}px Georgia`; g.textAlign='center'; 'TOMÀS BARBERÀ'.split('').forEach((c,i)=>g.fillText(c,w/2,h*(.065+i*.073)));}); F.caja(.05,.75,7,13.4,0,.48,'#7c2436');
    const D=Marco.entre(m,[F.P(0,0,-2.6)[0],F.P(0,0,-2.6)[2]],[F.P(L,0,-2.6)[0],F.P(L,0,-2.6)[2]]); escaparate(D,.3,L-.2,3.3,{marco:'#5a2f2a',g:'libros',pared:'#efe2cc'}); R.texto(D,.8,L-.8,2.85,3.3,.1,'TOMÀS BARBERÀ','#f3e3c4','#5a2f2a'); pilares(F,[.5,L-.45],h0,{hex:'#d5a78c'});
    const c=Marco.entre(m,[-26.6,-29.4],[-19,-19.7]); frentes.push([[-26.6,-29.4],[-19,-19.7]],[[-28.7,-32],[-26.6,-29.4]]); for(const v of [5.3,8.6,11.7])for(const u of [3,6.3,9.6])ventana(c,u,v,.9,1.6,{marco:'#f0c9ae'}); c.caja(0,c.L,H-.1,H+.25,0,.3,'#f0c9ae'); }
  { const e=E(1223628491),G='#9c2f35',W='#e9e4d6',h0=4.1,H=15,A=[-13.6,-23.7],B=[-9.6,-26.75]; usados.add(e.id);
    // esquina redondeada: sustituye la punta por un arco
    const cx=-10.9,cz=-28.6,r=2.3,arco=[]; for(let i=0;i<=7;i++){const a=Math.PI*.294-(i/7)*Math.PI*.34; arco.push([cx+Math.cos(a)*r,cz+Math.sin(a)*r]);}
    const resto=e.p.filter(q=>!(Math.hypot(q[0]+8.7,q[1]+27.8)<1.2)),k=resto.findIndex(q=>Math.hypot(q[0]+13.6,q[1]+23.7)<.3); const orden=area(e.p); const arc=(resto[(k+1)%resto.length][1]>-26||dist(resto[(k+1)%resto.length],[-8.5,-31.8])>dist(resto[(k-1+resto.length)%resto.length],[-8.5,-31.8]))?arco.slice().reverse():arco;
    const p=[...resto]; if(arc===arco)p.splice(k+1,0,...arc); else p.splice(k,0,...arc);
    const F=Marco.entre(m,A,B); frentes.push([A,B]); cuerpo(p,H,G,{porche:h0,fondo:2.6,A,B:[-8.8,-27.4],pared0:'#4b3b3a',techo:'#a89a8a'});
    const lado=(F,us,L)=>{ for(const [v,b] of [[4.4,1],[8.1,0],[11.4,0]]){ F.caja(0,L,v+3,v+3.3,0,.12,W); for(const u of us){ ventana(F,u,v,1.05,2.4,{marco:W,hoja:'#a8683a',persiana:v>5&&v<9?'#5fae8a':null,baja:.3,g:.22}); F.caja(u-.85,u+.85,v+2.6,v+2.95,0,.24,W); if(!b)balcon(F,u-.95,u+.95,v,{losa:W}); } } F.caja(0,L,h0,h0+.3,0,.2,W); cornisa(F,0,L,H-.75,W,.7,.6); };
    lado(F,[1.25,3.65],F.L); F.caja(0,.3,h0,H-.7,0,.14,W); balcon(F,.05,F.L,4.4,{losa:W,fondo:.95});
    R.texto(F,.5,F.L-.1,4.95,5.35,1.0,'RESTAURANT','#e6cf5a','#2b2a2e','bold 60px Arial');
    for(let i=0;i<7;i++){ const S=Marco.entre(m,arco[i],arco[i+1]); S.caja(-.02,S.L+.02,h0,h0+.3,0,.2,W); S.caja(-.05,S.L+.05,4.24,4.4,0,.95,W); S.caja(-.05,S.L+.05,5.35,5.4,.88,.94,HIERRO,true); for(let u=.05;u<S.L;u+=.24)S.caja(u,u+.035,4.4,5.4,.9,.93,HIERRO,true);
      for(const v of [4.5,8.1,11.4]){ if(i%2){ S.plano(-.02,S.L+.02,v+.4,v+2.4,.05,VIDRIO,VIDRIO2);} else S.caja(0,S.L,v,v+3,0,.14,W); S.caja(-.02,S.L+.02,v+2.4,v+2.7,0,.18,W); S.caja(-.02,S.L+.02,v-.1,v+.4,0,.12,W);} cornisa(S,-.05,S.L+.05,H-.75,W,.7); S.caja(0,S.L,H,H+.8,-.2,.05,W,true); } F.caja(0,F.L,H,H+.8,-.2,.05,W,true);
    pilares(F,[.35,2.5,4.75],h0,{hex:W,ancho:.3}); { const q=[-8.95,-28.4]; m.caja(q[0],0,q[1],.7,h0,.7,W); columnas.push({x:q[0],z:q[1],r:.42,h:h0}); }
    const D=Marco.entre(m,[F.P(0,0,-2.6)[0],F.P(0,0,-2.6)[2]],[F.P(4.6,0,-2.6)[0],F.P(4.6,0,-2.6)[2]]); escaparate(D,.2,4.4,3.2,{marco:'#24344a'}); }
  function dist(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1]);}

  // ===================== CASA NAVAS (como esta desde 2026: con torre y remate recuperados)
  { const e=E(128929900),A=[-13.2,26.7],B=[-21.1,17.5],S='#d8c09a',S2='#c5ab85',S3='#e2cfae',OS='#4a3a34',h0=4.35,H=11.6; const F=frente(e.id,A,B),L=F.L;
    const q=e.p.filter(a=>Math.hypot(a[0]+16.9,a[1]-22.4)>.5); cuerpo(q,H,S,{porche:h0,fondo:3.2,A,B,techo:'#c08057',pared0:'#2f4a48'});
    for(let v=4.9;v<11;v+=.62)F.caja(0,L,v,v+.035,0,.02,S2);
    // columnas con capitel que se abre y roseton
    const us=[.5,3.45,6.1,8.85,11.6]; us.forEach((u,i)=>{ const r=i?.3:.42; F.columna(u,-.35,r*1.35,r*1.3,0,.45,S2); F.columna(u,-.35,r,r*.95,.45,2.7,i%2?'#c9a78f':'#d3b597'); F.columna(u,-.35,r,r*1.5,2.7,3.05,S3); F.caja(u-.42,u+.42,3.05,3.5,-.7,.02,S3,true); F.caja(u-.72,u+.72,3.5,3.85,-.7,.05,S3,true); F.caja(u-1,u+1,3.85,h0+.12,-.7,.08,S3,true); if(i)F.arco(u,3.85,0,.3,0,.16,S2,0,6.283,8); const p=F.P(u,0,-.35); columnas.push({x:p[0],z:p[2],r:r*1.35,h:h0}); });
    F.caja(0,L,h0-.05,h0+.3,0,.14,S3);
    const D=new Marco(m,F.P(0,0,-3.2)[0],F.P(0,0,-3.2)[2],F.ux,F.uz); escaparate(D,1.6,7.9,3.2,{marco:'#24413f',g:'telas',pared:'#d8b890'}); R.texto(D,2,7.5,3.25,3.8,.08,'JOAQUIM NAVÀS','#c9ab63','#24413f'); D.plano(8.7,10.8,.02,3.2,.03,'#e9b95c','#c98a3a'); D.caja(8.95,10.55,.02,.1,.03,.5,'#f1ede4'); for(let i=0;i<4;i++)D.caja(9.1,10.4,.25+i*.17,.4+i*.17,.031+0*i,.05,i%2?'#f1ede4':'#7fa08a'); D.arco(9.75,1.9,.5,.62,.03,.09,S3,0,Math.PI,12); for(const s of [-1,1]){ const u=9.75+s*1.02; D.caja(u-.05,u+.05,.02,3.1,.03,.95,'#5b3522',true); for(const [a,b] of [[.2,1.2],[1.4,2.9]])D.caja(u-.08,u+.08,a,b,.15,.82,'#42261a',true); } { const w=D.P(9.75,0,.25); m.prisma(w[0],w[2],.03,.03,2.75,3.2,5,'#8a6a34'); m.bola(w[0],2.62,w[2],.16,acabado('#ffe9b8',10),8,6); } D.caja(8.5,8.7,0,3.4,0,.14,S2); D.caja(10.8,11,0,3.4,0,.14,S2);
    // calado de piedra
    const calado=(F,a,b,v,h,n0,n)=>{ F.caja(a,b,v,v+.14,n0,n,S3,true); F.caja(a,b,v+h-.14,v+h,n0,n+.04,S3,true); for(let u=a+.08;u<b-.1;u+=.42){ F.caja(u,u+.12,v+.14,v+h-.14,n-.12,n,S3,true); F.arco(u+.26,v+h*.55,0,.13,n-.05,n+.02,S2,0,6.283,6);} };
    // balcon de esquina redondo
    { const c=F.P(.9,0,-.5); const R0=2.35; for(let i=0;i<11;i++){ const a0=-2.3+i*.38,a1=a0+.38,g=Math.atan2(F.ux,-F.uz); const Q=(a,r)=>[c[0]+Math.cos(g+a)*r,c[2]+Math.sin(g+a)*r]; if(dentro(...Q((a0+a1)/2,R0-.2),q))continue; const s=Marco.entre(m,Q(a1,R0),Q(a0,R0)); s.caja(-.02,s.L+.02,h0+.1,h0+.45,-1.2,0,S3); calado(s,0,s.L,h0+.45,.95,-.16,0); } m.prisma(c[0],c[2],.7,2.2,h0-.5,h0+.12,10,S2,{tapa:false}); }
    // ventanas ornamentadas
    const orn=(F,u,v,w,h)=>{ F.plano(u-w/2,u+w/2,v,v+h,.03,'#4d3a33','#3b3230'); for(let k=.15;k<h;k+=.2)F.caja(u-w/2,u+w/2,v+k,v+k+.05,.03,.06,'#5d463b'); for(const d of [-w/2-.13,w/2+.13]){ F.caja(u+d-.1,u+d+.1,v,v+h+.55,0,.2,S3); F.caja(u+d-.16,u+d+.16,v+h+.55,v+h+.8,0,.24,S2); F.caja(u+d-.08,u+d+.08,v+h+.8,v+h+1.15,0,.18,S3);} F.caja(u-w/2,u+w/2,v+h,v+h+.4,0,.18,S3); F.arco(u,v+h+.4,0,w*.42,0,.18,S3,0,Math.PI,7); F.arco(u,v+h+.5,0,.2,.1,.24,S2,0,6.283,6); };
    orn(F,2.55,h0+.45,1.05,2.4); orn(F,10,h0+.55,1.05,2.4); calado(F,9.2,10.8,h0+.35,.85,0,.4);
    // tribuna central acristalada
    { const c=6.1,pts=[[c-1.75,0],[c-1.15,1.05],[c+1.15,1.05],[c+1.75,0]].map(([u,n])=>{const p=F.P(u,0,n);return[p[0],p[2]];}),v0=h0+.55,v1=9.35; m.bloque(pts,h0+.1,v0,S3,{suelo:true}); m.bloque(pts,v0,v1,S3); m.bloque(pts,v1,v1+.6,S3); m.prisma(...[F.P(c,0,.3)].map(p=>[p[0],p[2]])[0],.5,1.5,h0-.75,h0+.12,8,S2,{tapa:false});
      for(let i=0;i<3;i++){ const s=Marco.entre(m,pts[i],pts[i+1]); s.plano(.12,s.L-.12,v0+.9,v1-1,.02,'#e2ae68','#7d949c'); s.arco(s.L/2,v1-1.05,0,s.L*.3,0,.05,'#6d8d98',0,Math.PI,8); for(const u of i===1?[0,s.L/2,s.L]:[0,s.L]){ s.caja(u-.1,u+.1,v0,v1,-.05,.14,S3); s.caja(u-.17,u+.17,v1-1.2,v1-.9,0,.2,S2);} for(let u=.25;u<s.L-.15;u+=.45){ s.arco(u+.1,v1-.45,0,.17,0,.14,S2,0,6.283,6);} s.caja(0,s.L,v1-.9,v1-.7,0,.1,S3); calado(s,-.1,s.L+.1,v0-.1,.95,0,.35); calado(s,-.05,s.L+.05,v1+.1,.95,-.12,.14);} }
    // ventanal redondo
    F.arco(6.1,10.95,1.28,1.6,0,.22,S2,-.45,Math.PI+.45,16); F.arco(6.1,10.95,0,1.28,0,.09,'#7fa3a6',-.45,Math.PI+.45,16); for(const d of [-.62,0,.62])F.caja(6.1+d-.05,6.1+d+.05,10.2,12.1-Math.abs(d)*.6,.09,.14,OS); F.caja(4.95,7.25,11.05,11.13,.09,.14,OS); F.caja(5.05,7.15,10.05,10.4,.0,.1,S3);
    // galeria alta
    const gal=(F,us)=>{ for(const u of us){ F.plano(u-.42,u+.42,9.25,10.6,.03,'#4d3a33','#3b3230'); for(let k=.15;k<1.3;k+=.2)F.caja(u-.42,u+.42,9.25+k,9.3+k,.03,.06,'#5d463b'); F.caja(u-.45,u+.45,10.75,10.95,0,.14,S2); for(const d of [-.58,.58]){F.caja(u+d-.11,u+d+.11,9.25,10.6,0,.2,S3);F.caja(u+d-.18,u+d+.18,10.4,10.65,0,.26,S2);} } }; gal(F,[2.2,3.38,8.85,10.03]); F.caja(1.5,4.2,9.02,9.22,0,.3,S3); F.caja(8,10.9,9.02,9.22,0,.3,S3);
    for(const [a,b] of [[1.2,4.15],[8.05,L]]){ for(let u=a+.1;u<b-.2;u+=.42)F.caja(u,u+.24,11.05,11.3,0,.32,S2); cornisa(F,a,b,11.3,S3,.5); }
    // remate escalonado con pinaculos
    for(const [w,t] of [[2.0,12.9],[1.2,13.8],[.45,14.6]]){ F.caja(6.1-w,6.1+w,H-.2,t,-.4,.06,w>1.9?S:S3,true); for(const d of [-w,w]){ F.caja(6.1+d-.13,6.1+d+.13,t-1,t+.35,-.35,.14,S3,true); const p=F.P(6.1+d,0,-.1); m.prisma(p[0],p[2],.2,0,t+.35,t+.85,5,S2);} for(let u=6.1-w+.25;u<6.1+w-.3;u+=.3)F.caja(u,u+.16,t-.55,t-.2,.06,.13,S2); } F.caja(5.85,6.35,12.95,13.45,.06,.18,S2);
    // TORRE de esquina
    { const p=F.P(.75,0,-.55),x=p[0],z=p[2]; m.prisma(x,z,.3,.27,h0+.45,7.1,8,S3); m.prisma(x,z,.27,.95,7.1,7.9,8,S2); m.prisma(x,z,.95,.95,7.9,8.2,8,S3); m.prisma(x,z,.82,.82,8.2,15.4,8,S); for(let i=0;i<8;i++){ const a=i/8*6.283+.393; for(const v of [8.9,11.6,13.6])m.caja(x+Math.cos(a)*.75,v,z+Math.sin(a)*.75,.26,v>13?1:1.5,.08,'#4a4f56',-a+Math.PI/2); } for(const v of [11,13.2,15.4])m.prisma(x,z,.95,.95,v,v+.25,8,S3); m.prisma(x,z,.85,.72,15.65,16,8,S3);
      for(let i=0;i<8;i++){const a=i/8*6.283; m.prisma(x+Math.cos(a)*.62,z+Math.sin(a)*.62,.05,.04,16,17.2,4,'#4c5a58'); m.prisma(x+Math.cos(a)*.8,z+Math.sin(a)*.8,.13,0,17,17.4,4,'#4c5a58');} m.prisma(x,z,.07,.04,16,19.3,4,HIERRO); m.caja(x,18.2,z,.95,.14,.12,HIERRO,.6); m.caja(x,18.34,z,.08,.7,.5,HIERRO,.6); m.caja(x+.2,19,z,.55,.3,.05,HIERRO,.6);
      }
    // lateral de Carrer de Jesús
    const J=Marco.entre(m,[-36.7,46.9],[-13.2,26.7]); frentes.push([[-36.7,46.9],[-25.3,37.1]],[[-25.3,37.1],[-13.2,26.7]]); gal(J,rep(14,2,J.L-3)); for(const u of [8,13,18,J.L-6])orn(J,u,h0+.7,1,2.2); for(let u=1;u<J.L-3;u+=1.3)J.caja(u,u+.4,1.2+(Math.round(u)%3)*.7,1.6+(Math.round(u)%3)*.7,0,.12,S3); cornisa(J,0,J.L-.6,11.3,S3,.5); for(let u=2.5;u<J.L-3;u+=4)m.bola(...J.P(u,12,-.3),.22,S2,5,4); }

  // ===================== NUMEROS 4, 5 Y 6 (soportales junto a la Casa Navas)
  { const e=E(997384326),A=[-21.1,17.5],B=[-38.8,-1],K=[-40.5,-3.1],h0=4.1; const F0=Marco.entre(m,A,B),L=F0.L; usados.add(e.id); frentes.push([A,B],[B,K]);
    const at=(u,n=0)=>{const p=F0.P(u,0,n);return[p[0],p[2]];}; const T=[[0,5.7,13.2,'#d2a97e'],[5.7,13,15,'#c7ad8a'],[13,20.6,13.6,'#c0a29a'],[20.6,L,13.4,'#c3bdb0']];
    const atras=e.p.map(q=>{ const dx=q[0]-A[0],dz=q[1]-A[1],n=-dx*F0.uz+dz*F0.ux; return n>-9?[q[0]+F0.uz*(9+n),q[1]-F0.ux*(9+n)]:q; }); m.bloque(atras,0,12.4,'#c9b08c',{techo:TEJA}); solidos.push({p:atras,y0:0,y1:12.4});
    T.forEach(([a,b,H,hex],i)=>{ const pa=at(a),pb=i===3?K:at(b),p=[pa,pb,...(i===3?[at(L+2.6,-10.5)]:[at(b,-10.5)]),at(a,-10.5)]; if(i===3)p.splice(1,0,B); cuerpo(p,H,hex,{porche:h0,fondo:3,A:pa,B:i===3?at(L+2.6):pb,pared0:'#a98a6c'}); const F=Marco.entre(m,pa,at(b)),l=F.L; const D=new Marco(m,...at(a,-3),F.ux,F.uz);
      escaparate(D,.3,l-.3,3.1,{marco:['#5a4632','#7c2f2a','#33403c','#2f3a4a'][i],luz:'#f2be72'}); R.texto(D,.8,l-.8,3.12,3.6,.1,['VIVARI','CAFÈ','EL MESTRAL','SAITAMA'][i],'#fff3da',['#3a2d22','#7c2f2a','#33403c','#2f3a4a'][i],'bold 60px Arial');
      if(i===0){ const M='#e3cfa0'; pilares(F,[.35,l-.3],h0,{hex:'#c9ab84'}); for(const v of [4.5,7.6,10.6])for(const u of [1.55,4.15]){ ventana(F,u,v,1.15,2.2,{marco:M,persiana:v<5?'#c9a877':'#6d6a6a',baja:v>10?.15:.6}); if(v>5)balcon(F,u-1,u+1,v); } balcon(F,.2,l-.2,4.5); cornisa(F,0,l,H-.3,'#ddc190',.45,.7); F.caja(0,.8,H,H+1.6,-1.2,0,hex,true); {const y=H+.05;F.caja(1,l,y+.9,y+.96,-.1,-.05,HIERRO,true);for(let u=1;u<l;u+=.3)F.caja(u,u+.035,y,y+.9,-.1,-.06,HIERRO,true);} }
      if(i===1){ pilares(F,[.4,3.7,l-.35],h0,{hex:'#c2ab8c'}); for(const v of [4.4,7.4,10.1])for(const u of [1.4,3.6,5.95])ventana(F,u,v,1.05,2.1,{marco:'#d9c5a4',persiana:v<5?'#6aa593':null,hoja:'#e7e2d6'}); balcon(F,.2,l-.2,4.4); for(const v of [7.4,10.1]){balcon(F,.6,4.5,v);balcon(F,5.1,6.9,v);} for(const u of [1.4,3.6,5.95])ventana(F,u,12.7,1.35,1.25,{marco:'#d9c5a4',persiana:'#57a48d',baja:.6}); cornisa(F,0,l,H-.35,'#a98f70',.4,.3); }
      if(i===2){ const M='#4a302a'; pilares(F,[.4,3.8,l-.4],h0,{hex:'#cbb898',redondo:true}); for(const v of [4.1,4.5,7.4,7.8,10.5,10.8])F.caja(0,l,v,v+.18,0,.12,M); for(const u of [.05,2.45,4.95,l-.2])F.caja(u,u+.16,4.1,H-.2,0,.1,M); for(const v of [4.8,8])for(const u of [1.3,3.75,6.25]){ ventana(F,u,v,1.15,2.2,{marco:M,hoja:'#3b2620',g:.08}); balcon(F,u-.85,u+.85,v,{fondo:.5,losa:M}); } for(const u of [1.3,3.75,6.25])ventana(F,u,11.1,1.3,1.3,{marco:M,hoja:'#3b2620',g:.08}); const P=(u,v,n)=>F.P(u,v,n); m.quad(P(-.1,H-.25,.75),P(l+.1,H-.25,.75),P(l+.1,H+1.1,-3),P(-.1,H+1.1,-3),col('#b4694a')); F.caja(-.1,l+.1,H-.4,H-.22,0,.75,M,true); }
      if(i===3){ pilares(F,[.4,l-.5],h0,{hex:'#cfc8ba'}); for(const v of [6.6,8.9,11.1]){ ventana(F,l/2,v,2.6,1.9,{marco:null,vidrio:'#3f4648'}); balcon(F,.5,l-.3,v,{fondo:.8,losa:'#d8d2c4'}); } F.caja(.3,l-.3,4.6,6,0,.12,'#e4ded0'); for(let u=.5;u<l-.6;u+=.9)F.plano(u,u+.7,4.8,5.8,.13,'#4b5458',VIDRIO2); F.caja(0,l,H-.15,H+.1,0,.2,'#d8d2c4'); F.caja(0,l,H+.8,H+.85,-.1,-.05,'#c9c6bb',true);for(let u=.05;u<l;u+=.4)F.caja(u,u+.04,H,H+.8,-.1,-.06,'#c9c6bb',true); } });
    { const p=[-38.9,-2.9]; m.caja(p[0]-.6,0,p[1]+.6,.6,h0,.6,'#cfc8ba'); columnas.push({x:p[0]-.6,z:p[1]+.6,r:.4,h:h0}); } }

  // ===================== LADO SURESTE, del 15 al 8
  { const h0=4,cr='#e6d9c2';
    { const e=E(1223486867),A=[40.4,-2.9],B=[34.8,2.2],F=frente(e.id,A,B),L=F.L,H=13.8,c='#d8c3a0'; cuerpo(e.p,H,c,{porche:h0,fondo:2.6,A,B}); pilares(F,[.45,L/2,L-.35],h0,{hex:'#d3c4a8'}); for(const v of [4.4,7.6,10.6])for(const u of [1.95,5.6]){ventana(F,u,v,1.15,2.3,{marco:cr,persiana:'#7c5a44',baja:.5});balcon(F,v<5?.3:u-1.1,v<5?L-.3:u+1.1,v);} cornisa(F,0,L,H-.2,cr,.5); }
    { const e=E(1223486866),A=[34.8,2.2],B=[28.6,8.1],F=frente(e.id,A,B),L=F.L,H=14.2,c='#ddd0b6'; cuerpo(e.p,H,c,{porche:h0,fondo:2.6,A,B}); pilares(F,[.4,L/2,L-.45],h0,{hex:'#d8ccb4'}); for(const v of [4.4,7.6,10.7]){ F.caja(1.2,L-1.2,v,v+2.9,0,.5,c); F.plano(1.6,L-1.6,v+.9,v+2.5,.52,VIDRIO,VIDRIO2); for(let u=1.6;u<L-1.5;u+=1.3)F.caja(u,u+.1,v+.9,v+2.5,.5,.56,'#ece6d8'); F.caja(.7,L-.7,v-.1,v+.85,.5,1.1,'#e9e1d0',true,'#e9e1d0'); } cornisa(F,0,L,H-.2,'#ece2cc',.4); }
    { const e=E(1227039145),A=[25.9,10.7],B=[18.4,17.8],F=frente(e.id,A,B),L=F.L,H=14.4,c='#e2d3b4',md=5; cuerpo(e.p,H,c,{porche:h0,fondo:2.6,A,B,techo:'#a8685a'}); F.caja(md,L,h0,H-.6,0,.05,'#b9bba6');
      for(const v of [4.4,7.1,9.7,12]){ F.caja(.5,md-.4,v,v+2.3,0,.55,c); F.plano(.7,md-.6,v+.85,v+2,.57,VIDRIO,'#8fa3ad'); for(const u of [.7,1.75,2.8,3.8])F.caja(u,u+.12,v+.85,v+2,.55,.62,'#efe6d2'); F.caja(.45,md-.35,v+2.05,v+2.25,0,.66,'#efe6d2'); if(v<12){ventana(F,7.6,v+.15,2.2,2,{marco:'#d6d5c4',persiana:'#e5e2d4',baja:.4}); balcon(F,md+.4,L-.3,v+.15,{fondo:.75,hierro:'#6b9a86',losa:'#cfcdbb',paso:.16});} } ventana(F,7.6,12.1,2.2,1.1,{marco:'#d6d5c4'}); cornisa(F,0,L,H-.2,'#efe6d2',.45); pilares(F,[.4,md,L-.4],h0,{hex:'#d8ccb4'}); }
    { const e=E(721766667),A=[18.4,17.8],B=[15.1,21],F=frente(e.id,A,B),L=F.L,H=13.7,c='#c8ab88'; cuerpo(e.p,H,c,{porche:h0,fondo:2.6,A,B}); pilares(F,[.35,L-.3],h0,{hex:'#c2a98a'}); for(const v of [4.4,7.6,10.6])for(const u of [1.25,3.35]){ventana(F,u,v,1,2.2,{marco:'#dcc6a2',persiana:v>7&&v<8?VERDE:'#8a5a3c',baja:.45});} for(const v of [4.4,7.6,10.6])balcon(F,.2,L-.2,v); for(let v=5;v<13;v+=.6)F.caja(0,L,v,v+.04,0,.02,'#b0936f'); cornisa(F,0,L,H-.3,'#b99b77',.5,.5); }
    { const e=E(1227039097),A=[15.1,21],B=[10.8,25.1],F=frente(e.id,A,B),L=F.L,H=11.9,c='#cfcbaa'; cuerpo(e.p,H,c,{porche:h0-.2,fondo:2.6,A,B,techo:'#a35d50'}); pilares(F,[.4,L-.4],h0-.2,{hex:'#c9c0a4'}); for(const v of [4,6.8,9.4])for(const u of [1.6,4.35]){ ventana(F,u,v,1,2,{marco:'#dedabd',persiana:'#9aa294',baja:.98}); if(v>5){F.caja(u-.95,u-.6,v,v+2,.02,.1,'#8b9486');F.caja(u+.6,u+.95,v,v+2,.02,.1,'#8b9486');balcon(F,u-1.05,u+1.05,v);} } balcon(F,.15,L-.15,4); // remate ondulado
      for(let i=0;i<24;i++){ const u=i*L/24,h=.55+.4*Math.cos(u/L*4*Math.PI+Math.PI); F.caja(u,u+L/24+.01,H-.1,H+h,-.3,.02,c,true); F.caja(u,u+L/24+.01,H+h,H+h+.12,-.35,.1,'#e4dfc6',true); } const p=[F.P(.2,0,-3),F.P(L-.2,0,-3),F.P(L-.2,0,-8),F.P(.2,0,-8)].map(a=>[a[0],a[2]]); m.bloque(p,H,H+2.6,'#a85f55'); }
    { const e=E(1227039134),A=[10.8,25.1],B=[7.1,28.6],F=frente(e.id,A,B),L=F.L,H=15.2,c='#dba668',M='#efd3a0'; cuerpo(e.p,H,c,{porche:h0,fondo:2.6,A,B,techo:'#b06e52'}); pilares(F,[.4,L-.4],h0,{hex:'#cfae80'}); for(const v of [4.3,7.1,9.9,12.6])for(const u of [1.35,3.75]){ventana(F,u,v,1,2,{marco:M,persiana:'#8c3f34',baja:.6}); if(v>5)balcon(F,u-.95,u+.95,v,{losa:M}); F.caja(u-.8,u+.8,v+2.15,v+2.3,0,.16,M);} balcon(F,.1,L-.1,4.3,{losa:M}); F.caja(0,L,12.3,12.45,0,.08,M); F.caja(0,.8,H,H+.5,-.3,.05,c,true);F.caja(L-.8,L,H,H+.5,-.3,.05,c,true); F.arco(L/2,H-.55,0,2,-.3,.05,c,.1,Math.PI-.1,12); F.arco(L/2,H-.55,1.95,2.15,-.32,.14,M,.12,Math.PI-.12,12); F.arco(L/2,H+.45,0,.42,0,.12,M,0,6.283,10); }
    { const e=E(1227039128),A=[7.1,28.6],B=[1.3,34.2],F=frente(e.id,A,B),L=F.L,H=14.2,c='#ddd0bd',M='#efe7d8'; cuerpo(e.p,H,c,{porche:h0+.2,fondo:2.4,A,B}); pilares(F,[.4,L-.45],h0+.2,{hex:'#e3d9c6',ancho:.45});
      for(const v of [4.7,8.1,11.2])for(const u of [2.1,6]){ F.caja(u-1.05,u+1.05,v,v+2.75,0,.04,M); ventana(F,u,v,1.3,2.2,{marco:M,persiana:v<5?null:'#5a5552',baja:.98}); if(v>5)balcon(F,u-1.2,u+1.2,v,{losa:M}); } for(const u of [0,3.9,L-.35])F.caja(u,u+.35,4.6,H-.3,0,.06,M); balcon(F,0,L+.1,4.7,{losa:M,fondo:1}); cornisa(F,0,L,H-.3,'#d2c4b0',.4); F.caja(0,L,H+.05,H+.7,-.3,.05,'#d6cab8',true);
      F.caja(.2,L-.2,3.5,4.25,-.05,.1,M); R.texto(F,1.2,L-1.2,3.6,4.12,.12,'FARMÀCIA','#4a4038','#efe7d8','bold 60px Arial'); const D=new Marco(m,F.P(0,0,-2.4)[0],F.P(0,0,-2.4)[2],F.ux,F.uz); escaparate(D,.6,L-.6,3.2,{marco:'#8c7a66',luz:'#f3e2b4'}); R.texto(D,2,L-2,2.7,3.15,.1,'FARMÀCIA','#2ea35a','#efe7d8','bold 60px Arial');
      const S=Marco.entre(m,B,[3.8,37.2]); S.caja(1,2.2,4.9-.9,5.9-.7,.55,.65,'#2fd06a',true); S.caja(1.2,2.0,4.6,4.75,0,.6,HIERRO); frentes.push([B,[3.8,37.2]]); for(const v of [8.1,11.2]){ventana(S,2,v,1,2.1,{marco:M});balcon(S,1.1,2.9,v,{fondo:.5});} } 
    for(const id of [1223486867,1223486866,1227039145,721766667,1227039097,1227039134]){ const f=frentes[frentes.length-1]; } }
  // tiendas al fondo de los soportales del sureste
  for(const [A,B,t,c,f] of [[[40.4,-2.9],[34.8,2.2],'PATATERIA','#7a4a2c',2.6],[[34.8,2.2],[28.6,8.1],'COMPÀ CALABRESE','#8c3b2a',2.6],[[25.9,10.7],[18.4,17.8],'DITALY','#2f5d43',2.6],[[18.4,17.8],[15.1,21],'VERMUTERIA','#7c2f2a',2.6],[[15.1,21],[10.8,25.1],'CUINA DE PLAÇA','#3a4a58',2.6],[[10.8,25.1],[7.1,28.6],'POKÉ','#2f6d6a',2.6]]){ const F=Marco.entre(m,A,B),D=new Marco(m,F.P(0,0,-f)[0],F.P(0,0,-f)[2],F.ux,F.uz); escaparate(D,.35,F.L-.35,3,{marco:c}); R.texto(D,.8,F.L-.8,3.02,3.5,.1,t,'#fff3da',c,'bold 60px Arial'); }

  // ===================== CASA entre Carrer Major i Carrer de Jesús (crema con despiece)
  { const e=E(176876211),A=[-3.1,38.6],B=[-11,31.1],F=frente(e.id,A,B),L=F.L,H=13.2,c='#e4d3b0',M='#efe5cc'; cuerpo(e.p,H,c); F.caja(0,L,0,3.9,0,.1,'#d9cbb0'); F.caja(-.1,L+.1,3.9,4.2,0,.3,M); for(const k of [0,L-1.6])for(let v=4.4;v<12.5;v+=.6)for(let i=0;i<2;i++)F.caja(k+i*.8+.03,k+i*.8+.77,v,v+.54,0,.06,(i+Math.round(v/.6))%2?'#c9ac7c':'#d5ba8c');
    for(const v of [4.5,7.5,10.2]){ for(const [x0,x1,n] of [[4,7,.95],[3.6,7.4,.55]])F.caja(x0,x1,v-.1,v+2.75,0,n,x0>3.8?c:M); for(const u of [4.75,6.25])F.plano(u-.62,u+.62,v+.7,v+2.25,.97,VIDRIO,'#9fb2b8'); for(const u of [4.05,5.45,6.85])F.caja(u,u+.1,v+.6,v+2.4,.9,1,M); F.caja(3.95,7.05,v+2.35,v+2.6,0,1.05,M); F.caja(3.95,7.05,v+.45,v+.65,0,1.02,M); }
    for(const v of [4.5,7.6,10.3])for(const u of [2.6,8.4]){ventana(F,u,v,1.05,2,{marco:M,persiana:'#8b867c',baja:.5}); balcon(F,u-.9,u+.9,v,{losa:M});} cornisa(F,-.1,L+.1,H-.2,M,.6,.5); F.caja(0,L,H+.2,H+1,-.3,.05,M,true); {const G=new Marco(m,F.P(0,0,.1)[0],F.P(0,0,.1)[2],F.ux,F.uz);for(const u of [.5,4,7.5])escaparate(G,u,u+2.9,3.2,{marco:'#40352e'});} R.texto(F,3.6,7.3,3.25,3.75,.14,'MODES MERCADAL','#fff3da','#40352e'); }

  // ===================== CALLES DE ALREDEDOR (planta, plantas y comercios de OSM)
  const extra=calles({m,ventana,balcon,cornisa,toldo,balaustrada,usados,frentes,toca,solidos,columnas});
  function toca(a,b,x,y){ const mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2,L=dist(x,y),ux=(y[0]-x[0])/L,uz=(y[1]-x[1])/L,dx=mx-x[0],dz=mz-x[1],u=dx*ux+dz*uz; return u>-.6&&u<L+.6&&Math.abs(dx*uz-dz*ux)<.9; }

  // ===================== CAMPANARIO DE SANT PERE (en la esquina de la fachada, segun la planta)
  { const x=75.6,z=97,P='#d3bd94',P2='#bda478'; m.prisma(x,z,5.4,5,0,40,6,P); for(const y of [20,32,40])m.prisma(x,z,5.6,5.6,y,y+.8,6,P2); m.prisma(x,z,4.7,4.6,40,52,6,P); for(let i=0;i<6;i++){ const a=(i+.5)/6*6.283,b=i/6*6.283; m.caja(x+Math.cos(a)*4.05,42,z+Math.sin(a)*4.05,2,7.5,.3,'#5b4a3c',-a+Math.PI/2); m.prisma(x+Math.cos(b)*4.7,z+Math.sin(b)*4.7,.75,.65,38,54,5,P2); m.prisma(x+Math.cos(b)*4.7,z+Math.sin(b)*4.7,.75,0,54,58.5,5,P2); } m.prisma(x,z,4.8,4.8,52,53,6,P2); m.prisma(x,z,3.5,3.4,53,60,6,P); m.prisma(x,z,3.7,3.7,60,60.6,6,P2); m.prisma(x,z,2.9,2.2,60.6,61.4,6,P); for(let i=0;i<6;i++){ const a=(i+.5)/6*6.283,b=i/6*6.283; m.caja(x+Math.cos(a)*3,54.6,z+Math.sin(a)*3,1.4,4,.3,'#5b4a3c',-a+Math.PI/2); m.prisma(x+Math.cos(b)*3.5,z+Math.sin(b)*3.5,.5,.42,53,61,5,P2); m.prisma(x+Math.cos(b)*3.5,z+Math.sin(b)*3.5,.55,0,61,64,5,P2); } }
  return {malla:m,rotulos:R,sombras:mallaSombras(),...extra};
}

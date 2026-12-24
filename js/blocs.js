// Blocs moderns del centre refets segons fotos del carrer (nomes referencia): el dels arcs de vidre de la placa de Prim i el de pedra de Sant Joan / Vapor Nou
import {acabado,azar,semilla} from './kit.js';
const PI=Math.PI,B='#eeebe4',B2='#dcd8cf',VI='#3f505e',VI2='#8aa0b0',MA='#7a4630';
export const primArcs=K=>{ const {F,D,R,W,H,f}=K,n=Math.max(1,Math.round(W/4.6)),w=W/n,front=W>30,v0=Math.min(6.1,H*.3),np=Math.max(1,Math.round((H-v0)/3)),hp=(H-v0-.3)/np; semilla(1379+Math.round(W)); F.plano(0,W,0,H,.0125,'#c9b493');
  const ocup={}; if(front)for(const t of f.t){ let i=Math.max(0,Math.min(n-1,Math.floor(t.u/w))); while(ocup[i]&&i<n-1)i++; ocup[i]=t.s; }
  for(let i=0;i<n;i++){ const a=i*w,c=a+w/2,r=w/2-.42,s=3.35;
    if(w>2.6){ // arc gran de vidre amb la paret blanca retallada
      F.plano(c-r,c+r,s,s+.02,.05,VI); F.arco(c,s,0,r,.03,.06,'#46607a',0,PI,18); D.arco(c,s,r-.07,r,.06,.13,'#2f3438',0,PI,18); D.caja(c-.025,c+.025,s,s+r,.06,.11,'#2f3438'); F.arco(c,s,r,r+.3,.0,.42,B,0,PI,18);
      const N=9; for(let q=0;q<N;q++){ const x0=-w/2+w*q/N,x1=x0+w/N,m=Math.min(Math.abs(x0),Math.abs(x1)),y=m<r+.2?s+Math.sqrt(Math.max(0,(r+.2)*(r+.2)-m*m)):s; if(v0-y>.03)F.caja(c+x0,c+x1,y,v0,0,.38,B); }
      F.caja(c-r,c+r,s-.16,s,.02,.3,MA);
      if(ocup[i]){ K.local(a+.42,a+w-.42,ocup[i]); }
      else if(front){ F.plano(c-r,c+r,.08,s-.16,.03,'#54757c','#a9c4c4'); for(const u of [-r+.04,-r/3,r/3,r-.04])D.caja(c+u-.04,c+u+.04,0,s-.16,.03,.13,i%3===1?'#2f3438':MA); if(i%3!==1)D.caja(c-r,c+r,0,.14,.03,.13,MA); if(i>=2&&i<=6)R.texto(F,c-1.25,c+1.25,s+.42,s+.86,.075,'CaixaBank','#f4f6f8','#46607a','bold 60px Arial'); }
      else { F.caja(c-r,c+r,0,s-.16,.02,.05,'#b9b2a4'); if(i%2)F.plano(c-r+.2,c+r-.2,.05,2.6,.07,'#8d9296','#a4a8aa'); } } }
  F.caja(0,W,v0-.12,v0+.1,0,.62,B2);
  // plantes: terrassa enfonsada, barana blanca de dues barres i plafons de granet torrat amb finestres dobles
  for(let j=0;j<np;j++){ const v=v0+.1+j*hp; F.caja(0,W,v+hp-.42,v+hp-.02,0,.5,B2); for(let i=0;i<n;i++){ const a=i*w+.2,b=(i+1)*w-.2,q=b-a; if(q<.8)continue;
      if((i+j)%3===0||j===0){ F.plano(a,b,v,v+hp-.42,.03,'#5b564f','#7a746a'); F.plano(a+q*.12,a+q*.62,v,v+2.1,.05,VI,VI2); D.caja(a+q*.37-.03,a+q*.37+.03,v,v+2.1,.05,.1,B); if(azar()<.4)D.plano(a+q*.13,a+q*.36,v+.7,v+2.1,.08,'#dcd5c4'); F.caja(a,b,v,v+.34,.44,.54,B,true); for(const y of [.55,.86])D.caja(a,b,v+y,v+y+.09,.44,.54,B,true); D.caja((a+b)/2-.05,(a+b)/2+.05,v+.34,v+.86,.44,.54,B,true); }
      else { F.plano(a,b,v,v+hp-.42,.03,'#c4ab86'); const m=(a+b)/2+(i%2?.25:-.25),h=Math.min(1.55,hp-1.15); F.caja(m-1.02,m+1.02,v+.62,v+.72+h+.1,.03,.16,B); F.plano(m-.92,m-.05,v+.72,v+.72+h,.17,VI,VI2); F.plano(m+.05,m+.92,v+.72,v+.72+h,.17,VI,VI2); for(const e of [-1,1])if(azar()<.45){ const y=.35+azar()*.8; D.plano(m+e*.485-.42,m+e*.485+.42,v+.72+h-y,v+.72+h,.185,'#d8d0bf'); } } } }
  for(let i=0;i<=n;i++){ const u=Math.max(.17,Math.min(W-.17,i*w)); F.caja(u-.17,u+.17,0,H,0,.72,B); if(w>2.6)F.caja(u-.3,u+.3,0,s0(v0),0,.6,B); }
  F.caja(-.05,W+.05,H-.25,H+.5,-.3,.78,B,true); };
const s0=v=>Math.min(3.2,v*.55);
// Sant Joan / Vapor Nou: pedra ratllada, finestres de tres en tres amb balconet de ferro i tendals marrons als baixos
export const pedraTrios=K=>{ const {F,D,W,H,pb,hp,pis}=K,n=Math.max(1,Math.round(W/4.3)),w=W/n; semilla(1079+Math.round(W)); F.plano(0,W,pb-.1,H,.0125,'#d2c1a0'); for(let y=pb+.2;y<H-.4;y+=.46)F.plano(0,W,y,y+.035,.02,'#b7a481'); F.caja(-.04,W+.04,pb-.05,pb+.2,0,.55,'#cbb893'); F.caja(-.05,W+.05,H-.3,H+.3,-.3,.6,'#c5b28d',true);
  for(let j=0;j<pis;j++)for(let i=0;i<n;i++){ const c=(i+.5)*w,v=pb+.45+j*hp,h=Math.min(1.95,hp-.75),q=Math.min(1.35,w/2-.35); F.caja(c-q,c+q,v-.05,v+h+.12,.0,.04,'#a8946f'); for(let k=-1;k<2;k++){ const u=c+k*q*.66,e=q*.25; F.plano(u-e,u+e,v,v+h,.055,'#3b4048','#66727c'); if(azar()<.5)D.plano(u-e,u+e,v+h-.3-azar()*.9,v+h,.07,'#8a6a4c'); D.caja(u-.018,u+.018,v,v+h,.055,.09,'#5a3c28'); } for(const k of [-.33,.33])F.caja(c+k*q-.1,c+k*q+.1,v,v+h,.04,.2,'#d2c1a0'); F.caja(c-q-.1,c+q+.1,v-.18,v-.04,0,.5,'#c5b28d'); for(const y of [.12,.82])D.caja(c-q-.05,c+q+.05,v+y,v+y+.05,.42,.47,'#4b2f26'); for(let u=c-q;u<=c+q+.01;u+=.11)D.caja(u-.013,u+.013,v+.12,v+.84,.43,.46,'#4b2f26'); for(const e of [-1,1])D.caja(c+e*(q+.03)-.02,c+e*(q+.03)+.02,v+.12,v+.87,.04,.47,'#4b2f26'); } };

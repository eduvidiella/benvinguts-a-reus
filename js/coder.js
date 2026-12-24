// Casa Coder, "la casa dels menjars": planta baixa de pedra amb pilastres i terrassa. Proporcions mirades sobre fotografies.
import {sombra,sombraLado,Malla,Marco} from './kit.js';
const P1='#e2d3b4',P2='#cfbd98',P3='#bda983',GR='#47232a',GR2='#5b3238',NEG='#1b2429',LL='#efe3bd';
const lletra=(g,w,h,t,k=.62,x=w/2,y=h/2)=>{ let z=h*k; g.font=`bold ${z}px Georgia`; const a=g.measureText(t).width; if(a>w*.84){ z*=w*.84/a; g.font=`bold ${z}px Georgia`; } g.fillText(t,x,y); };
const placa=(R,F,u0,u1,v0,v1,n,pinta)=>{ F.caja(u0-.045,u1+.045,v0-.045,v1+.045,0,n,P2); F.caja(u0-.015,u1+.015,v0-.015,v1+.015,0,n+.012,'#c9b67e'); R.pon(F,u0,u1,v0,v1,n+.03,(g,w,h)=>{ g.fillStyle=NEG; g.fillRect(0,0,w,h); g.strokeStyle='#8f875f'; g.lineWidth=Math.max(1,Math.min(w,h)*.025); const q=Math.min(w,h)*.08; g.strokeRect(q,q,w-2*q,h-2*q); g.fillStyle=LL; g.textAlign='center'; g.textBaseline='middle'; pinta(g,w,h); }); };

export function coder(F,{R,interior,u0,u1}){ const c=(u0+u1)/2,dw=1.16,a=c-dw,b=c+dw,HC=2.78;
  // ---- murs de pedra: filades grans i socol gruixut; la porta queda enfonsada entre les pilastres
  for(const [x0,x1] of [[u0,a],[b,u1]]){ F.caja(x0,x1,0,HC,0,.2,P1); F.caja(x0,x1,0,.72,0,.27,P3); F.caja(x0,x1,.72,.8,0,.33,P2); for(const v of [1.28,1.76,2.24])F.caja(x0,x1,v,v+.022,0,.207,P3); F.caja(x0,x1,.36,.38,0,.277,'#a8946f'); }
  // ---- quatre pilastres amb base i capitell de volutes
  const pil=(u,w=.17)=>{ F.caja(u-w-.05,u+w+.05,0,.72,0,.4,P2); F.caja(u-w-.08,u+w+.08,.72,.82,0,.46,P1); F.caja(u-w-.045,u+w+.045,.82,.9,0,.41,P2); F.caja(u-w,u+w,.9,2.46,0,.35,P1); for(const d of [-.075,0,.075])F.caja(u+d-.012,u+d+.012,1.02,2.34,0,.357,P3); sombraLado(F,u+w,u+w+.13,.9,2.46,.212,.42);
    F.caja(u-w-.03,u+w+.03,2.42,2.47,0,.385,P2); F.caja(u-w-.02,u+w+.02,2.47,2.66,0,.39,P1); for(const s of [-1,1]){ F.arco(u+s*(w+.0),2.56,0,.1,.2,.43,P2,0,Math.PI*2,10); F.arco(u+s*(w+.0),2.56,.045,.065,.2,.445,P3,0,Math.PI*2,8); } F.caja(u-w-.12,u+w+.12,2.66,HC,0,.45,P1); };
  const us=[u0+.27,a-.23,b+.23,u1-.27]; us.forEach(u=>pil(u));
  // ---- porta granat: dues fulles batents i dos laterals fixos, amb tarja d'ovals
  F.caja(a,b,0,.13,0,.42,'#a5654a'); F.caja(a,b,.13,HC,0,.02,'#2a1518'); const loc={u0:a,u1:b,h:2.7,f:5.2,g:'comer',pared:'#d8b98c',suelo:0,id:'coder'};
  const ft=2.16,w=(b-a-.16)/4; for(let i=0;i<4;i++){ const x0=a+.08+i*w,x1=x0+w,g0=x0+.075,g1=x1-.075; interior(F,g0,g1,.86,ft-.1,.05,'comer',loc);
    F.caja(x0,g0,.13,ft,.02,.12,GR); F.caja(g1,x1,.13,ft,.02,.12,GR); F.caja(g0,g1,.13,.86,.02,.1,GR); F.caja(g0,g1,ft-.1,ft,.02,.12,GR); F.caja(g0+.05,g1-.05,.24,.5,.02,.135,GR2); F.caja(g0+.05,g1-.05,.58,.78,.02,.135,GR2); for(const s of [0,1])for(let k=0;k<3;k++){ const q=.09-k*.032,y=ft-.1-(k+1)*.032; F.caja(s?g1-q:g0,s?g1:g0+q,y,y+.034,.05,.115,GR); } sombra(F,g0,g1,ft-.42,ft-.1,.062,.4); }
  F.caja(c-.022,c+.022,.13,ft,.1,.15,GR2); for(const s of [-1,1]){ F.caja(c+s*.11-.016,c+s*.11+.016,1.02,1.4,.13,.19,'#d6b45c'); F.caja(c+s*.11-.04,c+s*.11+.04,1.18,1.22,.12,.2,'#e3c674'); }
  F.caja(a,b,ft,ft+.12,0,.2,GR2); F.caja(a,b,ft+.12,HC,0,.09,GR); F.caja(c-.42,c+.42,ft+.2,HC-.12,0,.115,GR2); F.plano(c-.37,c+.37,ft+.24,HC-.16,.122,'#8b8d86','#c4c2b4'); for(const s of [-1,1]){ const x=c+s*.77; for(const [k,n,h] of [[1,.115,GR2],[.8,.125,'#6d726f']]){ const Q=t=>F.P(x+Math.cos(t)*.29*k,ft+.36+Math.sin(t)*.185*k,n); const p=[...Array(14)].map((_,i)=>Q(i/14*6.2832)); for(let i=1;i<13;i++)F.m.tri(p[0],p[i],p[i+1],kol(h)); } }
  F.caja(a,a+.09,.13,HC,0,.17,GR); F.caja(b-.09,b,.13,HC,0,.17,GR); sombra(F,a,b,HC-.35,HC,.21,.5); sombraLado(F,a,a+.3,.13,ft,.14,.4);
  // carta de preus a la porta
  F.caja(b-.5,b-.28,1.42,1.78,.05,.128,'#f4f1e8'); F.caja(a+.2,a+.36,1.3,1.42,.05,.128,'#3c7fb0'); F.caja(a+.22,a+.34,1.14,1.26,.05,.128,'#c9453a');
  // ---- entaulament: fris amb tres plaques, cornisa motllurada i atic amb el retol gran
  F.caja(u0,u1,HC,HC+.09,0,.4,P2); F.caja(u0,u1,HC+.09,3.3,0,.34,P1); F.caja(u0-.03,u1+.03,3.3,3.36,0,.44,P2); F.caja(u0-.06,u1+.06,3.36,3.43,0,.54,P1); F.caja(u0-.1,u1+.1,3.43,3.5,0,.64,P1);
  for(let u=u0+.12;u<u1-.1;u+=.19)F.caja(u,u+.09,3.235,3.3,0,.4,P2);
  F.caja(u0+.12,u1-.12,3.5,4.03,0,.24,P1); F.caja(u0+.12,u1-.12,3.96,4.04,0,.33,P2); for(const s of [-1,1])F.caja(c+s*1.62-.09,c+s*1.62+.09,3.5,4.0,0,.31,P2);
  placa(R,F,c-1.12,c+1.12,2.91,3.2,.36,(g,w,h)=>lletra(g,w,h,'CASA CODER',.66)); placa(R,F,c-1.42,c+1.42,3.58,3.9,.26,(g,w,h)=>lletra(g,w,h,'LA CASA DELS MENJARS',.64));
  placa(R,F,u0+.18,u0+.93,2.91,3.2,.36,(g,w,h)=>lletra(g,w,h,'ANTIGA',.6)); placa(R,F,u1-.93,u1-.18,2.91,3.2,.36,(g,w,h)=>{ lletra(g,w,h,'FUNDADA',.36,w/2,h*.33); lletra(g,w,h,'EL 1790',.36,w/2,h*.69); });
  // ---- plaques verticals entre pilastres
  const vert=(u,t)=>placa(R,F,u-.135,u+.135,1.0,2.28,.225,(g,w,h)=>{ const k=h*.94/t.length,z=Math.min(k*.86,w*.62); g.font=`bold ${z}px Georgia`; [...t].forEach((l,i)=>g.fillText(l,w/2,h*.03+k*(i+.5))); }); vert((us[0]+us[1])/2,'RESTAURANT'); vert((us[2]+us[3])/2,'TAPES');
  { const x=(us[2]+us[3])/2; F.caja(x-.1,x+.1,2.4,2.58,0,.23,'#f2f0e6'); R.pon(F,x-.085,x+.085,2.415,2.565,.245,(g,w,h)=>{ g.fillStyle='#2f78a8'; g.fillRect(0,0,w,h); g.fillStyle='#fff'; g.textAlign='center'; g.textBaseline='middle'; lletra(g,w,h,'RB',.5); }); }
  // ---- fanals sobre la cornisa
  for(const s of [-1,1]){ const p=F.P(c+s*1.85,0,.46),m=F.m,[x,,z]=p; m.prisma(x,z,.09,.06,3.5,3.56,8,NEG); m.prisma(x,z,.05,.13,3.56,3.64,8,NEG); m.prisma(x,z,.12,.17,3.64,3.86,8,'#f6e6b8'); m.prisma(x,z,.19,.19,3.86,3.9,8,NEG); m.prisma(x,z,.16,.05,3.9,4.0,8,NEG); m.bola(x,4.03,z,.045,NEG,6,4); }
}
const memo={}; function kol(h){ if(!memo[h]){ const f=new Marco(new Malla(),0,0,1,0); f.plano(0,1,0,1,0,h); memo[h]=f.m.c.slice(0,3); } return memo[h]; }

// taules llargues de sobre clar i butaques fosques de rata trenada, amb pas lliure davant de la porta
export function terrassa(m,F,c,{circulos,sillas}){ const g=Math.atan2(-F.uz,F.ux),cg=Math.cos(g),sg=Math.sin(g),RT='#3b2c28',RT2='#54413a';
  const butaca=(u,n,s)=>{ const p=F.P(u,0,n),h=s>0?g:g+Math.PI,q=(a,b)=>[p[0]+Math.cos(h)*a+Math.sin(h)*b,p[2]-Math.sin(h)*a+Math.cos(h)*b],C=(a,b,y,w,al,d,co)=>{ const [x,z]=q(a,b); m.caja(x,y,z,w,al,d,co,h); }; C(0,0,.36,.5,.09,.48,RT2); C(0,-.22,.45,.46,.42,.06,RT); C(0,-.24,.83,.38,.06,.07,RT2); for(const e of [-1,1]){ C(e*.235,0,.45,.05,.2,.44,RT); C(e*.235,.01,.65,.075,.035,.46,RT2); for(const b of [-.2,.2])C(e*.2,b,0,.035,.36,.035,'#a9adb1'); } for(const y of [.53,.61,.69,.77])C(0,-.188,y,.4,.018,.008,RT2); sillas.push({x:p[0],z:p[2],g:h}); circulos.push({x:p[0],z:p[2],r:.26,h:.45}); };
  [[-1.78,1.95],[1.78,1.95],[-1.78,3.95],[1.78,3.95],[-1.78,5.95],[1.78,5.95]].forEach(([d,n],i)=>{ const u=c+d,B=(a,b,y,w,h,dd,co)=>{ const p=F.P(u+a,0,n+b); m.caja(p[0],y,p[2],w,h,dd,co,g); };
    for(const a of [-.4,.4]){ B(a,0,0,.07,.03,.55,'#8d8f92'); B(a,0,.03,.05,.67,.05,'#8d8f92'); } B(0,0,.7,1.24,.045,.7,i%3?'#efeae0':'#d9bd92');
    if(i%3!==1)for(const a of [-.3,.3])for(const b of [-.18,.18]){ B(a,b,.745,.4,.006,.27,'#c98a9b'); B(a+.02,b,.751,.17,.012,.17,'#f7f5ee'); } B(0,.02,.745,.11,.13,.09,'#f3f1ea'); B(.12,-.02,.745,.05,.16,.05,'#b5342e'); if(i%2)B(-.12,.05,.745,.05,.1,.05,'#cfe0e4');
    for(const a of [-.31,.31]){ butaca(u+a,n-.6,1); butaca(u+a,n+.6,-1); } for(const a of [-.35,.35]){ const p=F.P(u+a,0,n); circulos.push({x:p[0],z:p[2],r:.38,h:.75}); } });
  // para-sols grans plegats i lligats
  for(const [d,n] of [[-1.78,2.95],[1.78,4.95]]){ const p=F.P(c+d,0,n),[x,,z]=p; m.caja(x,0,z,.5,.09,.5,'#8f9091',g); m.prisma(x,z,.04,.04,.09,3.55,6,'#efede6'); const f=[[.33,.27,1.05,1.65],[.27,.15,1.65,2.2],[.17,.19,2.25,2.5],[.19,.1,2.5,3.15],[.1,.03,3.15,3.5]]; for(const [r0,r1,y0,y1] of f){ m.prisma(x,z,r0,r1,y0,y1,5,'#f1ecdf',{giro:g}); m.prisma(x,z,r0*.93,r1*.93,y0,y1,5,'#d8cfbb',{giro:g+.628}); } m.prisma(x,z,.18,.18,2.19,2.26,8,'#8a8172'); m.prisma(x,z,.36,.33,.98,1.06,7,'#e2dac8',{giro:g}); circulos.push({x,z,r:.24,h:3.4}); }
}

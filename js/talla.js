// Figuras talladas: tubos suaves de seccion ovalada que siguen un recorrido, para esculturas con cuerpo de verdad
import {color} from './kit.js';
// a = hacia delante, y = arriba, b = a un lado; k = escala
export function talla(m,x,y0,z,g,k=1){ const co=Math.cos(g),si=Math.sin(g); const W=(a,y,b)=>[x+(co*a+si*b)*k,y0+y*k,z+(-si*a+co*b)*k],V=(a,y,b)=>[co*a+si*b,y,-si*a+co*b];
  const cat=(p,q,r,s,t)=>{ const o=[]; for(let i=0;i<5;i++){ const A=p[i],B=q[i],C=r[i],D=s[i]; o.push(.5*(2*B+(C-A)*t+(2*A-5*B+4*C-D)*t*t+(3*B-A-3*C+D)*t*t*t)); } return o; };
  // puntos [a,y,b,radio a lo ancho,radio en el otro sentido]
  const tubo=(pts,hex,{n=8,sub=2,ref=[0,0,1]}={})=>{ const c=color(hex),P=pts.map(p=>[p[0],p[1],p[2],p[3],p[4]??p[3]]),L=[]; for(let i=0;i+1<P.length;i++)for(let j=0;j<sub;j++)L.push(cat(P[Math.max(0,i-1)],P[i],P[i+1],P[Math.min(P.length-1,i+2)],j/sub)); L.push(P[P.length-1]);
    const R=L.map((p,i)=>{ const u=L[Math.max(0,i-1)],v=L[Math.min(L.length-1,i+1)]; let t=[v[0]-u[0],v[1]-u[1],v[2]-u[2]],l=Math.hypot(...t)||1; t=t.map(q=>q/l); const e=ref[0]*t[0]+ref[1]*t[1]+ref[2]*t[2]; let s=ref.map((q,j)=>q-t[j]*e); l=Math.hypot(...s)||1; s=s.map(q=>q/l); const o=[t[1]*s[2]-t[2]*s[1],t[2]*s[0]-t[0]*s[2],t[0]*s[1]-t[1]*s[0]],r1=Math.max(.004,p[3]),r2=Math.max(.004,p[4]),F=[]; for(let h=0;h<n;h++){ const w=h/n*6.2832,C=Math.cos(w),S=Math.sin(w); const nn=[0,1,2].map(j=>s[j]*C/r1+o[j]*S/r2),q=Math.hypot(...nn); F.push({p:W(p[0]+s[0]*C*r1+o[0]*S*r2,p[1]+s[1]*C*r1+o[1]*S*r2,p[2]+s[2]*C*r1+o[2]*S*r2),n:V(nn[0]/q,nn[1]/q,nn[2]/q)}); } return F; });
    const cara=(...v)=>{ const n0=m.nv()*3; if(v.length===4)m.quad(v[0].p,v[1].p,v[2].p,v[3].p,c); else m.tri(v[0].p,v[1].p,v[2].p,c); v.forEach((q,i)=>{ m.n[n0+i*3]=q.n[0]; m.n[n0+i*3+1]=q.n[1]; m.n[n0+i*3+2]=q.n[2]; }); };
    for(let i=0;i+1<R.length;i++)for(let h=0;h<n;h++){ const j=(h+1)%n; cara(R[i][h],R[i][j],R[i+1][j],R[i+1][h]); } for(let h=1;h+1<n;h++){ cara(R[0][0],R[0][h+1],R[0][h]); const E=R[R.length-1]; cara(E[0],E[h],E[h+1]); } };
  return {W,tubo,bola:(a,y,b,r,hex,ay=1,n=9,q=7)=>{ const p=W(a,y,b); m.bola(p[0],p[1],p[2],r*k,hex,n,q,ay); },caja:(a,y,b,w,h,e,hex,G=0)=>{ const p=W(a,y,b); m.caja(p[0],p[1],p[2],w*k,h*k,e*k,hex,g+G); },
    // tronco de piramide: medio largo y medio ancho abajo y arriba
    pir:(y,y1,A,B,A1,B1,hex)=>{ const c=color(hex),q=(a,b,u)=>W(a,u,b),f=[[-1,1],[1,1],[1,-1],[-1,-1]]; for(let i=0;i<4;i++){ const [s,t]=f[i],[u,v]=f[(i+1)%4]; m.quad(q(s*A,t*B,y),q(u*A,v*B,y),q(u*A1,v*B1,y1),q(s*A1,t*B1,y1),c); } m.quad(q(-A1,B1,y1),q(A1,B1,y1),q(A1,-B1,y1),q(-A1,-B1,y1),c); } }; }

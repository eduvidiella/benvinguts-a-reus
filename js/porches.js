// Plaça de les Peixateries Velles: se recortan 3,2 m de planta baja a cada lado para que se pueda andar por debajo de los arcos.
import {EDIFICIOS} from './datos_osm.js';
import {EDIFICIOS2} from './datos_ciudad.js';
export const PEIX={S:{A:[137.4,123.4],B:[105.94,101.4]},N:{A:[114.16,89.79],B:[145.7,111.8]},g:3.2};
for(const k of ['S','N']){ const {A,B}=PEIX[k],L=Math.hypot(B[0]-A[0],B[1]-A[1]),ux=(B[0]-A[0])/L,uz=(B[1]-A[1])/L,n=q=>-(q[0]-A[0])*uz+(q[1]-A[1])*ux+PEIX.g,u=q=>(q[0]-A[0])*ux+(q[1]-A[1])*uz;
  for(const e of [...EDIFICIOS,...EDIFICIOS2]){ if(!e.p.some(q=>u(q)>-1&&u(q)<L+1&&n(q)>.5&&n(q)<PEIX.g+.6)||!e.p.some(q=>n(q)<-2)||e.p.some(q=>n(q)>PEIX.g+1.5))continue; const o=[]; e.p.forEach((a,i)=>{ const b=e.p[(i+1)%e.p.length],x=n(a),y=n(b); if(x<=0)o.push(a); if(x<0!==y<0&&x&&y){ const t=x/(x-y); o.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]); } }); if(o.length>2)e.p=o; } }

// Huecos por debajo del suelo: el nivel inferior del Pallol y las vias de la estacion. [centro, direccion, medio largo, medio ancho]
export const PALLOL={c:[184.7,-72],u:[.711,-.703]};
export const EST={A:[-752,-584],u:[.7316,-.6817],L:60}; // linea del anden pegada al edificio; hacia las vias, n negativo
const eP=(u,n)=>[EST.A[0]+EST.u[0]*u-EST.u[1]*n,EST.A[1]+EST.u[1]*u+EST.u[0]*n];
export const ptoEst=eP;
export const VIA={u0:-120,u1:180,n0:-9.2,n1:-46};
// rampes de parquing: de dalt (a) a la boca (b), amplada util; murs segons OpenStreetMap (ODbL)
export const FONS=2.9;
export const RAMPES=[{a:[-142.05,-121.6],b:[-154.9,-138.3],w:2.45,n:'Plaça Prim'},{a:[-168.55,-86.8],b:[-181.5,-103.35],w:4,n:'Plaça Prim',surt:true},{a:[-140,-446.2],b:[-163.2,-425.8],w:7,n:'Llibertat',doble:true},{a:[-18.4,-567.9],b:[-39,-549.1],w:6.6,n:'Llibertat',doble:true},{a:[-570.5,-66],b:[-570.5,-91.5],w:3.2,n:'Les Oques'}].map(r=>{ const L=Math.hypot(r.b[0]-r.a[0],r.b[1]-r.a[1]); return {...r,L,u:[(r.b[0]-r.a[0])/L,(r.b[1]-r.a[1])/L]}; });
export const enRampa=(x,z,m=0)=>{ for(const r of RAMPES){ const dx=x-r.a[0],dz=z-r.a[1],t=dx*r.u[0]+dz*r.u[1]; if(t>-m-.01&&t<r.L+.4+m&&Math.abs(-dx*r.u[1]+dz*r.u[0])<r.w/2+m)return Math.min(1,Math.max(.0001,t/r.L)); } return 0; };
export const HOYOS=[...[-11,11].map(d=>({c:[PALLOL.c[0]+PALLOL.u[0]*d,PALLOL.c[1]+PALLOL.u[1]*d],u:PALLOL.u,hx:8,hz:3})),{c:eP((VIA.u0+VIA.u1)/2,(VIA.n0+VIA.n1)/2),u:EST.u,hx:(VIA.u1-VIA.u0)/2,hz:(VIA.n0-VIA.n1)/2},...RAMPES.map(r=>({c:[(r.a[0]+r.b[0])/2,(r.a[1]+r.b[1])/2],u:r.u,hx:r.L/2,hz:r.w/2}))];
export const enHoyo=(x,z,m=0)=>HOYOS.some(h=>{const dx=x-h.c[0],dz=z-h.c[1];return Math.abs(dx*h.u[0]+dz*h.u[1])<h.hx+m&&Math.abs(-dx*h.u[1]+dz*h.u[0])<h.hz+m;});
const f=v=>v.toFixed(4);
// trozo de shader: quita el suelo dentro de los huecos
export const RECORTE=v=>HOYOS.map(h=>`{vec2 e=${v}-vec2(${f(h.c[0])},${f(h.c[1])});if(abs(dot(e,vec2(${f(h.u[0])},${f(h.u[1])})))<${f(h.hx)}&&abs(dot(e,vec2(${f(-h.u[1])},${f(h.u[0])})))<${f(h.hz)})discard;}`).join('\n');

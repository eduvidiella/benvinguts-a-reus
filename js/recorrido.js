// Por donde se puede pasear fuera del casco del Mercadal: ejes con su anchura y plazas enteras (metros; x=este, z=sur).
import {ptoEst} from './hoyos.js';
export const EJES=[ // nombre, radio, puntos
 ['Monterols',9,[[-58,-29],[-125,-109]]],['Santa Anna',10,[[-125,-109],[-81,-138],[-46,-157]]],['Raval de Jesús',12,[[-168,-76],[-158,-46],[-147,-14]]],['Perla',7,[[-161,-48],[-134,-60],[-119,-41],[-96,-10]]],
 ['Llovera',8,[[-125,-109],[-272,-285]]],['Boule',6,[[-207,-211],[-280,-154]]],['Lleona',6,[[-247,-259],[-300,-239]]],['Recs',8,[[-309,-279],[-270,-109],[-264,-84]]],['Sant Joan',13,[[-189,-104],[-504,-122]]],['Gras',6,[[-290,-198],[-359,-181]]],['Santa Teresa',7,[[-344,-275],[-307,-111]]],['Sant Elies',7,[[-379,-271],[-343,-113]]],
 ['Prat',14,[[-272,-285],[-309,-279],[-458,-261],[-526,-252]]],['Cailà',13,[[-458,-261],[-428,-118]]],['Companys',14,[[-526,-252],[-504,-122],[-503,-104]]],['Sant Jordi',21,[[-122,-484],[-40,-556],[-28,-566]]],['Llibertat',11,[[-268,-290],[-232,-330],[-119,-433]]],
 // los ravals que rodean el casco
 ['Raval de Santa Anna',11,[[-46,-157],[-37,-163],[20,-184],[56,-178],[132,-160],[173,-151],[202,-139]]],['Pallol',12,[[202,-139],[240,-100],[255,-85],[269,-70],[270,-53]]],['Raval de Sant Pere',11,[[270,-53],[222,17],[177,78],[163,96]]],['Robuster',11,[[163,96],[145,121],[125,152],[108,178],[87,202],[17,254],[-11,263]]],['Martí Folguera',11,[[-11,263],[-55,199],[-100,140],[-125,107]]],['Raval de Jesús 2',11,[[-125,107],[-130,99],[-142,44],[-146,25],[-147,-14]]],
 // camino de la estacion
 ['Prat 2',14,[[-526,-252],[-604,-243],[-612,-244]]],['Sunyer',22,[[-612,-244],[-682,-450]]],['Rebull',25,[[-684,-462],[-676,-476]]],['Mata',19,[[-674,-482],[-640,-525],[-588,-592]]],['Ample',11,[[-322,-345],[-329,-355],[-379,-411],[-421,-458],[-447,-487],[-552,-605]]],['Ample a Mata',9,[[-552,-605],[-574,-608],[-590,-594]]],['Segle XX',11,[[-600,-580],[-614,-573],[-672,-619]]],
 // del Mercat a la plaça del Nen de les Oques y toda la avinguda del Doctor Vilaseca
 ['Sant Joan oest',13,[[-503,-122],[-558,-125]]],['Vilaseca',14,[[-578,-126],[-640,-127],[-702,-132],[-750,-135],[-786,-137],[-814,-141],[-859,-154],[-883,-162],[-926,-176],[-946,-182],[-978,-193],[-1002,-200]]],['Sunyer nord',26,[[-580,-140],[-590,-190],[-608,-240]]],
 // Sant Llorenç y el barri de Santa Anna
 ['Sant Llorenç',7,[[-180,-93],[-227,-64],[-256,-47],[-288,-28],[-337,2],[-341,5]]],['Vapor Nou',7,[[-341,5],[-347,-51],[-352,-107],[-353,-114]]],['Pere Odena',6,[[-288,-28],[-307,-111]]],
 ['Carrer de Santa Anna',7,[[-9,-179],[-39,-224],[-58,-226]]],['Nolla',5,[[-37,-163],[-40,-168],[-80,-228]]],['Amargura',7,[[-58,-226],[-80,-228],[-148,-245],[-213,-262],[-253,-275]]],['Sant Vicenç',7,[[-58,-226],[-115,-291],[-148,-330],[-186,-372]]]];
export const OQUES=[-577.5,-126];
export const CAMPOS=[ // plazas y parque
 Array.from({length:20},(_,i)=>[OQUES[0]+Math.cos(i*Math.PI/10)*36,OQUES[1]+Math.sin(i*Math.PI/10)*36]),
 [[-405,-112],[-364,-112],[-364,-80],[-391,-79],[-405,-89]],
 [[-206,-112],[-189,-90],[-176,-74],[-160,-76],[-122,-106],[-126,-114],[-157,-150]],
 [[-312,-274],[-262,-281],[-250,-300],[-118,-424],[-98,-440],[-98,-464],[-126,-492],[-152,-503],[-172,-484],[-225,-428],[-296,-372],[-322,-368],[-306,-320]],
 [[-151,-504],[-136,-497],[-52,-562],[-16,-592],[-21,-640],[-46,-668],[-197,-545.5]],
 [[-513,-150],[-442,-158],[-428,-116],[-505,-114]],
 // todo el casco antiguo, de raval a raval
 [[-125,-109],[-37,-163],[20,-184],[56,-178],[132,-160],[173,-151],[202,-139],[240,-100],[255,-85],[269,-70],[270,-53],[222,17],[177,78],[163,96],[134,138],[108,178],[87,202],[17,254],[-11,263],[-55,199],[-100,140],[-125,107],[-142,44],[-147,-14],[-161,-48],[-168,-76]],
 // plaça del Víctor
 [[-395,-485],[-374,-463],[-398,-436],[-425,-462],[-407,-482]],
 // plaça de Catalunya y plaça de l'Estació
 [[154,-138],[159,-151],[196,-150],[201,-174],[217,-155],[202,-134]],
 [[-655,-612],[-690,-630],[-764,-577],[-772,-545],[-745,-530],[-712,-540],[-690,-585]],
 // anden de la estacion y el paso hasta el
 [[-45.5,1],[60,1],[60,16.5],[68.5,16.5],[68.5,1],[110.5,1],[110.5,-9.3],[-45.5,-9.3]].map(q=>ptoEst(...q))];
const den=(x,z,p)=>{ let r=false; for(let i=0,j=p.length-1;i<p.length;j=i++){ if((p[i][1]>z)!==(p[j][1]>z)&&x<(p[j][0]-p[i][0])*(z-p[i][1])/(p[j][1]-p[i][1])+p[i][0])r=!r; } return r; };
export const lejosEje=(x,z)=>{ let m=1e9; for(const [,r,p] of EJES)for(let i=1;i<p.length;i++){ const a=p[i-1],b=p[i],dx=b[0]-a[0],dz=b[1]-a[1],k=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz))),d=Math.hypot(x-a[0]-dx*k,z-a[1]-dz*k)-r; if(d<m)m=d; } return m; };
// indice por celdas: solo se miran los tramos y campos que pueden tocar la celda
const celdas=new Map(),LC=16,BC=CAMPOS.map(p=>[Math.min(...p.map(q=>q[0])),Math.max(...p.map(q=>q[0])),Math.min(...p.map(q=>q[1])),Math.max(...p.map(q=>q[1]))]);
const celda=(x,z)=>{ const i=Math.floor(x/LC),j=Math.floor(z/LC),k=i*4096+j; let c=celdas.get(k); if(!c){ const cx=(i+.5)*LC,cz=(j+.5)*LC; c={s:[],p:CAMPOS.filter((p,n)=>BC[n][0]<=(i+1)*LC&&BC[n][1]>=i*LC&&BC[n][2]<=(j+1)*LC&&BC[n][3]>=j*LC)}; for(const [,r,p] of EJES)for(let q=1;q<p.length;q++){ const a=p[q-1],b=p[q],dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((cx-a[0])*dx+(cz-a[1])*dz)/(dx*dx+dz*dz))); if(Math.hypot(cx-a[0]-dx*t,cz-a[1]-dz*t)-r<LC*.71+.01)c.s.push([a[0],a[1],dx,dz,dx*dx+dz*dz,r]); } celdas.set(k,c); } return c; };
export const enRecorrido=(x,z,h=0)=>{ if(h)return lejosEje(x,z)<h||CAMPOS.some(p=>den(x,z,p)); const c=celda(x,z); for(const s of c.s){ const k=Math.max(0,Math.min(1,((x-s[0])*s[2]+(z-s[1])*s[3])/s[4])); if(Math.hypot(x-s[0]-s[2]*k,z-s[1]-s[3]*k)<s[5])return true; } for(const p of c.p)if(den(x,z,p))return true; return false; };

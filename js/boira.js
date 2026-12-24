// El final del recorregut: mes enlla d'on es pot passejar la ciutat es dissol a poc a poc en la calitja de la tarda.
import * as T from '../lib/three.module.js';
import {zona} from './calles.js';
const PAS=5,X0=-1180,Z0=-800,NX=324,NZ=264; // 1620 x 1320 m
const cam=(A,m)=>{ // distancia (en metres) a la cel·la mes propera amb A=1, en dues passades
  const D=new Float32Array(NX*NZ).fill(1e6),a=PAS,b=PAS*1.4142; for(let i=0;i<D.length;i++)if(A(i))D[i]=0;
  for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){ const k=j*NX+i; let d=D[k]; if(i&&D[k-1]+a<d)d=D[k-1]+a; if(j){ if(D[k-NX]+a<d)d=D[k-NX]+a; if(i&&D[k-NX-1]+b<d)d=D[k-NX-1]+b; if(i<NX-1&&D[k-NX+1]+b<d)d=D[k-NX+1]+b; } D[k]=d; }
  for(let j=NZ-1;j>=0;j--)for(let i=NX-1;i>=0;i--){ const k=j*NX+i; let d=D[k]; if(i<NX-1&&D[k+1]+a<d)d=D[k+1]+a; if(j<NZ-1){ if(D[k+NX]+a<d)d=D[k+NX]+a; if(i<NX-1&&D[k+NX+1]+b<d)d=D[k+NX+1]+b; if(i&&D[k+NX-1]+b<d)d=D[k+NX-1]+b; } D[k]=d; } return D; };
export function mapaBoira(){ const z=new Uint8Array(NX*NZ); for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++)z[j*NX+i]=zona(X0+(i+.5)*PAS,Z0+(j+.5)*PAS)?1:0;
  // els forats entre carrers (l'interior de les illes) no son el final de res: es tanquen abans de mesurar
  const R=32,d1=cam(i=>z[i]),d2=cam(i=>d1[i]>R),d3=cam(i=>z[i]||d2[i]>R),B=new Uint8Array(NX*NZ); for(let i=0;i<B.length;i++){ const t=Math.max(0,Math.min(1,(d3[i]-9)/41)); B[i]=Math.round(255*t*t*(3-2*t)); } return B; }
export function boira(){ const t=new T.DataTexture(mapaBoira(),NX,NZ,T.RedFormat); t.minFilter=t.magFilter=T.LinearFilter; t.unpackAlignment=1; t.needsUpdate=true; t.clone=()=>t; // la mateixa textura per a tots els materials
  const u={value:t}; T.UniformsLib.fog.boira=u; for(const k in T.ShaderLib)if(T.ShaderLib[k].uniforms.fogColor)T.ShaderLib[k].uniforms.boira=u;
  const C=T.ShaderChunk; C.fog_pars_vertex=C.fog_pars_vertex.replace('varying float vFogDepth;','varying float vFogDepth;\n varying vec2 vBoira;'); C.fog_vertex=C.fog_vertex.replace('#endif',` vBoira=((mvPosition.xyz*mat3(viewMatrix)).xz+cameraPosition.xz-vec2(${X0}.,${Z0}.))/vec2(${NX*PAS}.,${NZ*PAS}.);\n#endif`);
  C.fog_pars_fragment=C.fog_pars_fragment.replace('varying float vFogDepth;','varying float vFogDepth;\n varying vec2 vBoira;\n uniform sampler2D boira;'); C.fog_fragment=C.fog_fragment.replace('gl_FragColor.rgb = mix','if(vBoira.x>0.&&vBoira.x<1.&&vBoira.y>0.&&vBoira.y<1.)fogFactor=max(fogFactor,texture2D(boira,vBoira).r);\n\tgl_FragColor.rgb = mix'); }

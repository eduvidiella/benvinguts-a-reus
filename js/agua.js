// Agua: reflejo del cielo con ondas suaves y brillo de sol, sin texturas ni pasadas de mas
import * as T from '../lib/three.module.js';
const hora={value:0}; export const materialAgua=new T.MeshLambertMaterial({color:'#4f9a92',emissive:'#1c4446'});
materialAgua.onBeforeCompile=s=>{ s.uniforms.hora=hora;
  s.vertexShader='varying vec3 vA;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvA=(modelMatrix*vec4(position,1.)).xyz;');
  s.fragmentShader='uniform float hora;varying vec3 vA;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`{ vec2 p=vA.xz; vec3 e=vA-cameraPosition,v=normalize(e); float k=.05*smoothstep(45.,12.,length(e));
   vec2 o=k*vec2(cos(p.x*2.1+p.y*.9+hora*1.1)+.6*cos(p.y*3.4-p.x*1.3-hora*1.6),cos(p.y*2.3-p.x*1.1+hora*.9)+.6*cos(p.x*3.1+p.y*1.7+hora*1.4));
   vec3 n=normalize(vec3(o.x,1.,o.y)),r=reflect(v,n); float fr=.08+.72*pow(1.-max(-dot(v,n),0.),4.);
   outgoingLight=mix(outgoingLight,mix(vec3(.86,.74,.62),vec3(.30,.54,.84),smoothstep(0.,.6,r.y)),fr)+vec3(1.6,1.2,.7)*smoothstep(.985,.998,dot(r,vec3(-.624,.707,.332))); }
#include <opaque_fragment>`); };
materialAgua.onBeforeRender=()=>{ hora.value=performance.now()/1000%1000; };

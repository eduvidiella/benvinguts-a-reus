// Solo sonido ambiente, generado aqui mismo. Sin musica.
let c,vol,on=true; export const activo=()=>on;
export function inicia(){ if(c){c.resume();return;} c=new (window.AudioContext||window.webkitAudioContext)(); vol=c.createGain(); vol.gain.value=on?.5:0; vol.connect(c.destination); }
export function alterna(){ on=!on; if(vol)vol.gain.setTargetAtTime(on?.5:0,c.currentTime,.05); return on; }
function nota(f,t,d,g,tipo='triangle',dest=vol){ const o=c.createOscillator(),a=c.createGain(); o.type=tipo; o.frequency.value=f; a.gain.setValueAtTime(0,t); a.gain.linearRampToValueAtTime(g,t+.012); a.gain.exponentialRampToValueAtTime(.0008,t+d); o.connect(a); a.connect(dest); o.start(t); o.stop(t+d+.02); }
function ruido(d,f,g,q=1,t0=0,tipo='bandpass'){ if(!c)return; const n=c.sampleRate*d,b=c.createBuffer(1,n,c.sampleRate),x=b.getChannelData(0); for(let i=0;i<n;i++)x[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.2); const s=c.createBufferSource(),fi=c.createBiquadFilter(),a=c.createGain(); s.buffer=b; fi.type=tipo; fi.frequency.value=f; fi.Q.value=q; a.gain.value=g; s.connect(fi); fi.connect(a); a.connect(vol); s.start(c.currentTime+t0); }
export const pisada=()=>ruido(.06,700+Math.random()*350,.16,1.2);
export const aleteo=()=>{ for(let i=0;i<7;i++)ruido(.07,900+Math.random()*500,.13,.8,i*.075); };
export const salto=()=>{ if(!c)return; const o=c.createOscillator(),a=c.createGain(),t=c.currentTime; o.type='sine'; o.frequency.setValueAtTime(260,t); o.frequency.exponentialRampToValueAtTime(520,t+.12); a.gain.setValueAtTime(.12,t); a.gain.exponentialRampToValueAtTime(.001,t+.16); o.connect(a);a.connect(vol);o.start(t);o.stop(t+.17); };
export const campana=n=>{ if(c)for(let i=0;i<n;i++)for(const [m,g,d] of [[1,.2,3],[2.02,.1,2],[2.7,.06,1.4]])nota(330*m,c.currentTime+i*1.4,d,g,'sine',vol); };

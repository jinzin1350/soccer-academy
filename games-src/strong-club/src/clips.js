// Movements made in Blender (strong-club/blender), played on the players here. A clip is the place of the hips and the turn of every bone, 24 times a second.
import * as T from 'three'; import info from './moves.json'; import meta from './player-meta.json'; import {rigOf} from './rig.js';
const Q=T.Quaternion,V=T.Vector3,{min,max,floor,PI}=Math,N=info.bones.length,STEP=3+N*4+2; let D=null; export const load=b=>{D=new Int16Array(b)};
export const FPS=info.fps,BONES=info.bones,length=(k,n)=>info.clips[k+':'+n][1]/FPS,has=(k,n)=>!!info.clips[k+':'+n];
const PAR={spine:'hips',chest:'spine',neck:'chest',head:'neck'};for(const s of 'LR')Object.assign(PAR,{['clav'+s]:'chest',['arm'+s]:'clav'+s,['fore'+s]:'arm'+s,['fore2'+s]:'fore'+s,['hand'+s]:'fore'+s,['thigh'+s]:'hips',['shin'+s]:'thigh'+s,['foot'+s]:'shin'+s,['toe'+s]:'foot'+s});
const ix=n=>meta.names.indexOf(n),B=BONES.map(n=>({n,i:ix(n),p:PAR[n]?ix(PAR[n]):-1})),SW=BONES.map(n=>BONES.indexOf(/[LR]$/.test(n)?n.slice(0,-1)+(n.at(-1)==='L'?'R':'L'):n));
export const pose=()=>({h:new V,q:B.map(()=>new Q),c:[0,0]}); const a=new Q,b=new Q,c=new V,A35=35*PI/180,Z=new V(0,0,1),t=new V;
// the pose at a time; loops when asked; mir: left and right change places
export function sample(o,kind,name,time,loop=false,mir=false){ const [off,n]=info.clips[kind+':'+name],O=off/2;let f=time*FPS;if(loop){f%=n;if(f<0)f+=n}else f=max(0,min(n-1,f)); const i=floor(f),u=f-i,j=loop?(i+1)%n:min(n-1,i+1),p=O+i*STEP,r=O+j*STEP;
 o.h.set(D[p],D[p+1],D[p+2]).lerp(c.set(D[r],D[r+1],D[r+2]),u).divideScalar(8000); if(mir)o.h.x*=-1;
 for(let k=0;k<N;k++){const e=3+k*4;a.set(D[p+e],D[p+e+1],D[p+e+2],D[p+e+3]);b.set(D[r+e],D[r+e+1],D[r+e+2],D[r+e+3]);a.slerp(b,u).normalize();if(mir)o.q[SW[k]].set(a.x,-a.y,-a.z,a.w);else o.q[k].copy(a)}
 const e=3+N*4;for(const k of [0,1])o.c[mir?1-k:k]=(D[p+e+k]*(1-u)+D[r+e+k]*u)/8000; return o }
export function blend(o,x,y,w){ if(w<=0)return copy(o,x);if(w>=1)return copy(o,y);o.h.lerpVectors(x.h,y.h,w);for(let k=0;k<N;k++)o.q[k].slerpQuaternions(x.q[k],y.q[k],w);o.c[0]=x.c[0]+(y.c[0]-x.c[0])*w;o.c[1]=x.c[1]+(y.c[1]-x.c[1])*w;return o }
export function copy(o,x){o.h.copy(x.h);for(let k=0;k<N;k++)o.q[k].copy(x.q[k]);o.c[0]=x.c[0];o.c[1]=x.c[1];return o}
// put a pose on the bones of a player
const FN=['index','middle','ring','pinky'];
export function wear(bones,kind,o){ const R=rigOf(kind).rest;
 for(let k=0;k<N;k++){const m=B[k],e=bones[m.i];e.quaternion.copy(o.q[k]);if(m.p<0)e.position.copy(o.h);else e.position.copy(t.copy(R[m.i]).sub(R[m.p]).applyQuaternion(bones[m.p].quaternion)).add(bones[m.p].position)}
 for(const [s,k] of [['L',0],['R',1]]){const sg=k?-1:1,H=ix('hand'+s),h=bones[H],cu=o.c[k],kid=(n,par,q)=>{const i=ix(n),p=ix(par),e=bones[i];e.position.copy(t.copy(R[i]).sub(R[p]).applyQuaternion(bones[p].quaternion)).add(bones[p].position);e.quaternion.copy(bones[p].quaternion);if(q)e.quaternion.multiply(q)};
  for(const f of FN){a.setFromAxisAngle(Z,-sg*cu);kid(f+'1'+s,'hand'+s,a);kid(f+'2'+s,f+'1'+s,a);a.setFromAxisAngle(Z,-sg*cu*.7);kid(f+'3'+s,f+'2'+s,a)}
  a.setFromAxisAngle(c.set(sg*Math.sin(A35),-Math.cos(A35),0),-sg*max(0,min(1,(.14-cu)/.08)));kid('thumb1'+s,'hand'+s,a);a.setFromAxisAngle(Z,-sg*max(0,cu-.5)*.8);kid('thumb2'+s,'thumb1'+s,a);kid('thumb3'+s,'thumb2'+s,a) }
 const hp=bones[0];for(let i=0;i<bones.length;i++)if(/^(belt|band)/.test(meta.names[i])){bones[i].quaternion.copy(hp.quaternion);bones[i].position.copy(t.copy(R[i]).sub(R[0]).applyQuaternion(hp.quaternion)).add(hp.position)} }

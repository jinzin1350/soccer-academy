// turns clips of the "Universal Animation Library" 1 and 2 by Quaternius (CC0) into poses of our fighters. Runs in node.
import * as T from 'three'; import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'; import {readFileSync,writeFileSync} from 'fs'; import {F,ANK,defaultPose,makeBones,applyPose,rigOf} from '../src/rig.js';
const V=T.Vector3,Q=T.Quaternion,E=T.Euler,FPS=30; globalThis.self=globalThis;
const MAP={Hips:'pelvis',Spine2:'spine_03',Head:'Head',LeftUpLeg:'thigh_l',LeftLeg:'calf_l',LeftFoot:'foot_l',LeftToe:'ball_l',LeftArm:'upperarm_l',LeftForeArm:'lowerarm_l',LeftHand:'hand_l',RightUpLeg:'thigh_r',RightLeg:'calf_r',RightFoot:'foot_r',RightToe:'ball_r',RightArm:'upperarm_r',RightForeArm:'lowerarm_r',RightHand:'hand_r'};
const load=f=>new Promise((ok,no)=>{const b=readFileSync(f);new GLTFLoader().parse(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'',ok,no)});
const wp=o=>o.getWorldPosition(new V),wq=o=>o.getWorldQuaternion(new Q);
function prep(g){ const N={};g.scene.traverse(o=>{if(o.name)N[o.name]=o});let sk;g.scene.traverse(x=>{if(x.isSkinnedMesh&&!sk)sk=x.skeleton});sk.pose();g.scene.updateMatrixWorld(true);const R={};for(const b of sk.bones)R[b.name]={p:wp(b),q:wq(b)};
 // the hand: where fingers and palm look, in the frame of the hand bone
 const H={};for(const s of 'lr'){const h=R['hand_'+s],fg=R['middle_01_'+s].p.clone().sub(h.p).normalize(),ac=R['index_01_'+s].p.clone().sub(R['pinky_01_'+s].p),pm=new V().crossVectors(fg,ac).normalize().multiplyScalar(s==='l'?1:-1),i=h.q.clone().invert();H[s]={fg:fg.applyQuaternion(i),pm:pm.applyQuaternion(i),c:null}}
 return {g,N,R,H,mx:new T.AnimationMixer(g.scene)} }
const G=[prep(await load('/tmp/ual/UAL1.glb')),prep(await load('/tmp/ual/UAL2.glb'))]; const D=Math.PI/180;
{const R=G[0].R,H=G[0].H;console.log('rest: head',R.Head.p.toArray().map(x=>+x.toFixed(2)),'toe-foot',R.ball_l.p.clone().sub(R.foot_l.p).toArray().map(x=>+x.toFixed(2)),'left hand',R.hand_l.p.toArray().map(x=>+x.toFixed(2)),'palm rest',H.l.pm.clone().applyQuaternion(R.hand_l.q).toArray().map(x=>+x.toFixed(2)))}
const turnTo=(g)=>{const R=g.R,d=R.ball_l.p.clone().sub(R.foot_l.p);return -Math.atan2(d.x,d.z)};
export function bake(clip,yaw=0){ const g=G.find(g=>g.g.animations.some(a=>a.name===clip));if(!g)throw 'no '+clip;const a=g.g.animations.find(a=>a.name===clip),R=g.R,N=g.N; g.mx.stopAllAction();const ac=g.mx.clipAction(a);ac.play();
 const rg=rigOf('M'),rest=rg.rest,L=rg.LEN,b=makeBones('M'),id=n=>b.findIndex(x=>x.name===n),d=(x,y)=>R[MAP[x]].p.distanceTo(R[MAP[y]].p),leg=d('LeftUpLeg','LeftLeg')+d('LeftLeg','LeftFoot'),arm=d('LeftArm','LeftForeArm')+d('LeftForeArm','LeftHand'),s=(L.th+L.sh)/leg,sa=(L.ua+L.fa)/arm,a0=R.foot_l.p.y,t0=R.ball_l.p.y;
 const Gq=new Q().setFromAxisAngle(new V(0,1,0),0+yaw*D),n=Math.round(a.duration*FPS)+1,out=[]; let th0=0;
 for(let i=0;i<n;i++){ g.mx.setTime(Math.min(i/FPS,a.duration-.0005));g.scene?.updateMatrixWorld?.(true);g.g.scene.updateMatrixWorld(true); const P=new Float32Array(F.N);P.set(defaultPose());
  // how far the whole body lies: that part goes to the tilt, the rest is a pose near to standing
  const rq=k=>Gq.clone().multiply(wq(N[MAP[k]])).multiply(R[MAP[k]].q.clone().invert()),rp=k=>{const p=wp(N[MAP[k]]).applyQuaternion(Gq);return new V(p.x*s,ANK+(p.y-a0)*s,p.z*s)};
  const up=new V(0,1,0).applyQuaternion(rq('Hips').slerp(rq('Spine2'),.5));let th=Math.atan2(up.z,up.y);while(th-th0>Math.PI)th-=2*Math.PI;while(th-th0<-Math.PI)th+=2*Math.PI;th0=th;const m0=.55,tilt=Math.sign(th)*Math.max(0,Math.abs(th)-m0*Math.exp(-Math.max(0,Math.abs(th)-m0)*1.2));
  const pel=rp('LeftUpLeg').add(rp('RightUpLeg')).multiplyScalar(.5),w=Math.min(1,Math.abs(tilt)/.6),Ry=(pel.y-.775*Math.cos(tilt))*w; const Tq=new Q().setFromAxisAngle(new V(1,0,0),-tilt),dq=k=>Tq.clone().multiply(rq(k)),pos=k=>{const p=rp(k);p.y-=Ry;return p.applyQuaternion(Tq)},e=k=>new E().setFromQuaternion(dq(k),'YXZ');
  P[F.rpitch]=tilt;P[F.ry]=Ry; const h=e('Hips'),c=e('Spine2'),hd=e('Head');P[F.pyaw]=h.y;P[F.ppitch]=h.x;P[F.proll]=h.z;P[F.cyaw]=c.y;P[F.cpitch]=c.x;P[F.croll]=c.z;P[F.hyaw]=hd.y;P[F.hpitch]=hd.x;
  const m=pos('LeftUpLeg').add(pos('RightUpLeg')).multiplyScalar(.5),rm=rest[id('thighL')].clone().add(rest[id('thighR')]).multiplyScalar(.5).sub(rest[0]).applyQuaternion(dq('Hips'));P[F.px]=m.x-rm.x-rest[0].x;P[F.py]=m.y-rm.y-rest[0].y;P[F.pz]=m.z-rm.z-rest[0].z;
  for(const [k,o,sg,ko] of [['Left',F.L,1,F.KL],['Right',F.R,-1,F.KR]]){const A=pos(k+'Foot'),f=e(k+'Foot');P[o]=A.x;P[o+1]=A.y;P[o+2]=A.z;P[o+3]=f.x;P[o+4]=sg*f.y;P[o+5]=sg*f.z;if(w<.05){const tq=new Q().setFromEuler(new E(f.x,f.y,f.z,'YXZ')),iT=id('thigh'+k[0]),off=rest[iT+3].clone().sub(rest[iT+2]);off.applyQuaternion(tq);const lift=Math.max(0,(wp(N[MAP[k+'Toe']]).y-t0)*s),want=rest[iT+3].y+lift,fr=Math.min(1,lift/.08);let y=Math.max(want-off.y,ANK*Math.cos(f.x)*.9);P[o+1]=y*(1-fr)+P[o+1]*fr}
   const hp=pos(k+'UpLeg'),kn=pos(k+'Leg'),u=A.clone().sub(hp).normalize(),q=kn.sub(hp);q.addScaledVector(u,-q.dot(u));const l=q.length();q.normalize().multiplyScalar(Math.min(1,l/.03));P[ko]=q.x;P[ko+1]=q.y;P[ko+2]=q.z;P[o+6]=.15}
  applyPose(b,P,'M');const my=k=>b[id(k)].position.clone();
  for(const [k,o,sg,eo,an,z] of [['Left',F.HL,1,F.EL,'armL','l'],['Right',F.HR,-1,F.ER,'armR','r']]){const sh=pos(k+'Arm'),el=pos(k+'ForeArm'),wr=pos(k+'Hand'),v=wr.clone().sub(sh).multiplyScalar(sa/s).add(my(an)),hq=Tq.clone().multiply(Gq).multiply(wq(N[MAP[k+'Hand']])),pm=g.H[z].pm.clone().applyQuaternion(hq),fg=g.H[z].fg.clone().applyQuaternion(hq);P[o]=1;P[o+1]=v.x;P[o+2]=v.y;P[o+3]=v.z;P[o+4]=pm.x;P[o+5]=pm.y;P[o+6]=pm.z;P[o+7]=fg.x;P[o+8]=fg.y;P[o+9]=fg.z;
   // how closed the hand is
   const a1=wp(N['middle_01_'+z]).sub(wp(N['hand_'+z])).normalize(),a3=wp(N['middle_03_'+z]).sub(wp(N['middle_02_'+z])).normalize(),cl=Math.min(1,Math.acos(Math.max(-1,Math.min(1,a1.dot(a3))))/2.2);P[o+11]=.15+1.35*cl;P[o+12]=.15+1.45*cl;P[o+13]=.25+.7*cl;
   const u=wr.sub(sh).normalize(),q=el.sub(sh);q.addScaledVector(u,-q.dot(u));const l=q.length();q.normalize().multiplyScalar(Math.min(1,l/.03));P[eo]=q.x;P[eo+1]=q.y;P[eo+2]=q.z}
  out.push(Array.from(P)) }
 for(const j of [F.pyaw,F.proll,F.cyaw,F.croll,F.hyaw,F.L+4,F.R+4,F.L+5,F.R+5,F.L+3,F.R+3,F.ppitch,F.cpitch])for(let i=1;i<n;i++){while(out[i][j]-out[i-1][j]>Math.PI)out[i][j]-=2*Math.PI;while(out[i][j]-out[i-1][j]<-Math.PI)out[i][j]+=2*Math.PI}
 return out }
const LIST=(process.argv[2]||'').split(',').filter(Boolean),O=process.argv[3]||'/tmp/ual/all';const C={},A=[];let o=0;for(const c of LIST){const [n,y]=c.split(':'),r=bake(n,+(y||0));C[n]=[o,r.length];o+=r.length;A.push(...r)}
let mx=0;const n=F.N,q=new Int16Array(n*o);for(let i=0;i<o;i++)for(let j=0;j<n;j++){const v=A[i][j];mx=Math.max(mx,Math.abs(v));q[j*o+i]=Math.max(-32767,Math.min(32767,Math.round(v*4096)))}
writeFileSync(O+'.bin',Buffer.from(q.buffer));writeFileSync(O+'.json',JSON.stringify({n,f:o,c:C}));console.log('frames',o,'max',mx.toFixed(2),'KB',q.byteLength/1024|0);

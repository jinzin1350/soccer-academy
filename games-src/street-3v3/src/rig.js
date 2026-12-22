// The player's skeleton. A pose is one flat array of numbers (see F), so poses blend, smooth and record easily.
// The rig turns a pose into bones: two-bone IK for the legs (and arms when asked), so feet land where they should.
import * as T from 'three';
import meta from './player-meta.json';
const V=T.Vector3,Q=T.Quaternion,E=T.Euler;
export const F={px:0,py:1,pz:2,pyaw:3,ppitch:4,proll:5,cyaw:6,cpitch:7,croll:8,hyaw:9,hpitch:10,
 L:11,R:18, AL:25,AR:29, ry:33,rroll:34,rpitch:35, hold:36,hx:37,hy:38,hz:39,spread:40, N:41};
// leg block: 0 x,1 y,2 z (ankle, root space),3 toe-down,4 foot yaw (outward +),5 foot roll,6 knee yaw (outward +)
// arm block: 0 swing forward,1 out to the side,2 twist,3 elbow
export const ANK=.085;
const B=meta.names,rest=B.map(n=>new V(...meta.bones[n]));
const id=n=>B.indexOf(n);
const X=new V(1,0,0),Y=new V(0,1,0),Zax=new V(0,0,1);
const A35=35*Math.PI/180;
const LEN={th:rest[id('thighL')].distanceTo(rest[id('shinL')]),sh:rest[id('shinL')].distanceTo(rest[id('footL')]),
 ua:rest[id('armL')].distanceTo(rest[id('foreL')]),fa:rest[id('foreL')].distanceTo(rest[id('handL')])};
const t1=new V,t2=new V,t3=new V,t4=new V,t5=new V,q1=new Q,q2=new Q,q3=new Q,e1=new E,m1=new T.Matrix4;
function basis(out,down,fwd){ // down is the bone's direction, fwd roughly where its front faces
 t4.copy(down).negate(); t5.crossVectors(t4,fwd).normalize(); const f=t3.crossVectors(t5,t4).normalize(); m1.makeBasis(t5,t4,f); return out.setFromRotationMatrix(m1)}
export const defaultPose=()=>{const p=new Float32Array(F.N);p[F.L]=.095;p[F.R]=-.095;p[F.L+1]=p[F.R+1]=ANK;return p};
export function makeBones(){return B.map((n,i)=>{const b=new T.Bone;b.name=n;b.position.copy(rest[i]);return b})}
export const boneInverses=()=>rest.map(r=>new T.Matrix4().makeTranslation(-r.x,-r.y,-r.z));
const pelvisQ=new Q,chestQ=new Q,spineQ=new Q,headQ=new Q,hip=new V,knee=new V,ank=new V,foot=new Q,dir=new V,pole=new V;
export function applyPose(b,p){
 pelvisQ.setFromEuler(e1.set(p[F.ppitch],p[F.pyaw],p[F.proll],'YXZ')); chestQ.setFromEuler(e1.set(p[F.cpitch],p[F.cyaw],p[F.croll],'YXZ'));
 spineQ.slerpQuaternions(pelvisQ,chestQ,.5);
 const H=b[0]; H.position.copy(rest[0]).add(t1.set(p[F.px],p[F.py],p[F.pz])); H.quaternion.copy(pelvisQ);
 const S=b[1]; S.position.copy(rest[1]).sub(rest[0]).applyQuaternion(pelvisQ).add(H.position); S.quaternion.copy(spineQ);
 const C=b[2]; C.position.copy(rest[2]).sub(rest[1]).applyQuaternion(spineQ).add(S.position); C.quaternion.copy(chestQ);
 headQ.setFromEuler(e1.set(p[F.hpitch],p[F.hyaw],0,'YXZ'));
 const N=b[3]; N.position.copy(rest[3]).sub(rest[2]).applyQuaternion(chestQ).add(C.position); N.quaternion.slerpQuaternions(chestQ,headQ,.45);
 const D=b[4]; D.position.copy(rest[4]).sub(rest[3]).applyQuaternion(N.quaternion).add(N.position); D.quaternion.copy(headQ);
 for(let k=0;k<2;k++){
  const s=k?-1:1,o=k?F.R:F.L,n=k?'R':'L',iT=k?LG.R:LG.L;
  hip.copy(rest[iT]).sub(rest[0]).applyQuaternion(pelvisQ).add(H.position); ank.set(p[o],p[o+1],p[o+2]);
  dir.subVectors(ank,hip); let d=dir.length(); const max=(LEN.th+LEN.sh)*.9995; if(d>max){dir.multiplyScalar(max/d);ank.copy(hip).add(dir);d=max} dir.divideScalar(d);
  const ky=s*p[o+6]; pole.set(Math.sin(ky),0,Math.cos(ky)).applyQuaternion(q1.setFromAxisAngle(Y,p[F.pyaw]*.6));
  // keep the knee pointing forward even when the leg swings high behind or in front
  pole.addScaledVector(dir,-pole.dot(dir)); if(pole.lengthSq()<.02)pole.set(0,dir.z>0?1:-1,0).addScaledVector(dir,-dir.y*(dir.z>0?1:-1)); pole.normalize();
  const a=(LEN.th*LEN.th+d*d-LEN.sh*LEN.sh)/(2*d),h=Math.sqrt(Math.max(0,LEN.th*LEN.th-a*a));
  knee.copy(hip).addScaledVector(dir,a).addScaledVector(pole,h);
  const Th=b[iT],Sh=b[iT+1],Ft=b[iT+2],Tt=b[iT+3];
  Th.position.copy(hip); basis(Th.quaternion,t1.subVectors(knee,hip).normalize(),pole); Sh.position.copy(knee); basis(Sh.quaternion,t1.subVectors(ank,knee).normalize(),pole);
  foot.setFromEuler(e1.set(p[o+3],s*p[o+4],s*p[o+5],'YXZ')); Ft.position.copy(ank); Ft.quaternion.copy(foot);
  // toes stay flat while the heel lifts off the ground
  Tt.position.copy(rest[iT+3]).sub(rest[iT+2]).applyQuaternion(foot).add(ank); const bend=ank.y<.24&&p[o+3]>0?Math.min(p[o+3],.75)*T.MathUtils.smoothstep(.26-ank.y,0,.08):0; Tt.quaternion.copy(foot).multiply(q1.setFromAxisAngle(X,-bend));
  // arms
  const w=k?F.AR:F.AL,iA=k?LG.AR:LG.AL,Ua=b[iA],Fa=b[iA+1],Hd=b[iA+2]; Ua.position.copy(rest[iA]).sub(rest[2]).applyQuaternion(chestQ).add(C.position);
  q2.setFromAxisAngle(Zax,s*p[w+1]).multiply(q1.setFromAxisAngle(X,-p[w])).multiply(q1.setFromAxisAngle(Y,-s*p[w+2])); q3.copy(chestQ).multiply(q2);
  const fix=q1.setFromAxisAngle(Zax,-s*A35); Ua.quaternion.copy(q3).multiply(fix); t1.set(0,-LEN.ua,0).applyQuaternion(q3).add(Ua.position); Fa.position.copy(t1);
  q2.copy(q3).multiply(q1.setFromAxisAngle(X,-p[w+3])); Fa.quaternion.copy(q2).multiply(q1.setFromAxisAngle(Zax,-s*A35)); Hd.position.set(0,-LEN.fa,0).applyQuaternion(q2).add(Fa.position); Hd.quaternion.copy(Fa.quaternion);
  if(p[F.hold]>.001){ // hands reach a point (saves, holding the ball)
   const w2=p[F.hold]; t2.set(p[F.hx]+s*p[F.spread],p[F.hy],p[F.hz]).sub(Ua.position); let l=t2.length(); const mx=(LEN.ua+LEN.fa)*.995; if(l>mx){t2.multiplyScalar(mx/l);l=mx} const u=t2.clone().divideScalar(l),pl=new V(s*.75,-.55,-.35).applyQuaternion(chestQ); pl.addScaledVector(u,-pl.dot(u)).normalize();
   const aa=(LEN.ua**2+l*l-LEN.fa**2)/(2*l),hh=Math.sqrt(Math.max(0,LEN.ua**2-aa*aa)),el=Ua.position.clone().addScaledVector(u,aa).addScaledVector(pl,hh),wr=Ua.position.clone().add(t2);
   const fw=pl.clone().negate(),qa=basis(new Q,el.clone().sub(Ua.position).normalize(),fw).multiply(q1.setFromAxisAngle(Zax,-s*A35)),qf=basis(new Q,wr.clone().sub(el).normalize(),fw).multiply(q1.setFromAxisAngle(Zax,-s*A35));
   Ua.quaternion.slerp(qa,w2); t1.set(s*Math.sin(A35),-Math.cos(A35),0).applyQuaternion(Ua.quaternion); Fa.position.copy(Ua.position).addScaledVector(t1,LEN.ua); Fa.quaternion.slerp(qf,w2); t1.set(s*Math.sin(A35),-Math.cos(A35),0).applyQuaternion(Fa.quaternion); Hd.position.copy(Fa.position).addScaledVector(t1,LEN.fa); Hd.quaternion.copy(Fa.quaternion);
  }
 }
}
const LG={L:id('thighL'),R:id('thighR'),AL:id('armL'),AR:id('armR')};
export const HEAD=id('head'),HANDL=id('handL'),HANDR=id('handR'),HIPS=0;

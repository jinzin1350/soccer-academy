// The player's skeleton. A pose is one flat array of numbers (see F), so poses blend, smooth and record easily.
// The rig turns a pose into bones: two-bone IK for the legs (and arms when asked), so feet land where they should.
import * as T from 'three';
import meta from './player-meta.json';
const V=T.Vector3,Q=T.Quaternion,E=T.Euler;
export const F={px:0,py:1,pz:2,pyaw:3,ppitch:4,proll:5,cyaw:6,cpitch:7,croll:8,hyaw:9,hpitch:10,
 L:11,R:18, AL:25,AR:29, ry:33,rroll:34,rpitch:35, HL:41,HR:57, EL:73,ER:76, N:79};
// a hand: 0 how much it is led by its target,1-3 wrist (root space),4-6 where the palm looks,7-9 where the fingers point,10 elbow out,11 finger curl,12 finger tips,13 thumb,14 collar bone,15 wrist bend when the arm hangs free
// EL, ER: where the elbow points, seen from the line shoulder-wrist (root space); 0,0,0: the rig decides
// leg block: 0 x,1 y,2 z (ankle, root space),3 toe-down,4 foot yaw (outward +),5 foot roll,6 knee yaw (outward +)
// arm block: 0 swing forward,1 out to the side,2 twist,3 elbow
export const ANK=.085;
const B=meta.names; const FN=['index','middle','ring','pinky'];
const id=n=>B.indexOf(n);
const X=new V(1,0,0),Y=new V(0,1,0),Zax=new V(0,0,1);
const A35=35*Math.PI/180;
// every kind of body has its own rest pose
const RIG={}; for(const k in meta.kinds){const rest=B.map(n=>new V(...meta.kinds[k].bones[n]));RIG[k]={rest,LEN:{th:rest[id('thighL')].distanceTo(rest[id('shinL')]),sh:rest[id('shinL')].distanceTo(rest[id('footL')]),ua:rest[id('armL')].distanceTo(rest[id('foreL')]),fa:rest[id('foreL')].distanceTo(rest[id('handL')])}}}
export const rigOf=k=>RIG[k];
const t1=new V,t2=new V,t3=new V,t4=new V,t5=new V,q1=new Q,q2=new Q,q3=new Q,e1=new E,m1=new T.Matrix4;
function basis(out,down,fwd){ // down is the bone's direction, fwd roughly where its front faces
 t4.copy(down).negate(); t5.crossVectors(t4,fwd).normalize(); const f=t3.crossVectors(t5,t4).normalize(); m1.makeBasis(t5,t4,f); return out.setFromRotationMatrix(m1)}
export const defaultPose=()=>{const p=new Float32Array(F.N);p[F.L]=.095;p[F.R]=-.095;p[F.L+1]=p[F.R+1]=ANK;for(const h of [F.HL,F.HR]){p[h+11]=.35;p[h+12]=.35;p[h+13]=.25;p[h+8]=-1;p[h+4]=h===F.HL?-1:1}return p};
export function makeBones(k){return B.map((n,i)=>{const b=new T.Bone;b.name=n;b.position.copy(RIG[k].rest[i]);return b})}
export const boneInverses=k=>RIG[k].rest.map(r=>new T.Matrix4().makeTranslation(-r.x,-r.y,-r.z));
const pelvisQ=new Q,chestQ=new Q,spineQ=new Q,headQ=new Q,hip=new V,knee=new V,ank=new V,foot=new Q,dir=new V,pole=new V;
export function applyPose(b,p,k_='M'){ const {rest,LEN}=RIG[k_];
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
  const bf=p[o+6]>5;if(bf){pole.set(-s*.30,-1,.10);pole.addScaledVector(dir,-pole.dot(dir)).normalize()}
  const a=(LEN.th*LEN.th+d*d-LEN.sh*LEN.sh)/(2*d),h0=Math.sqrt(Math.max(0,LEN.th*LEN.th-a*a));
  knee.copy(hip).addScaledVector(dir,a).addScaledVector(pole,h0);
  const Th=b[iT],Sh=b[iT+1],Ft=b[iT+2],Tt=b[iT+3];
  if(bf)pole.set(-s*.12,.10,1);Th.position.copy(hip); basis(Th.quaternion,t1.subVectors(knee,hip).normalize(),pole); Sh.position.copy(knee); basis(Sh.quaternion,t1.subVectors(ank,knee).normalize(),pole);
  foot.setFromEuler(e1.set(p[o+3],s*p[o+4],s*p[o+5],'YXZ')); Ft.position.copy(ank); Ft.quaternion.copy(foot);
  // toes stay flat while the heel lifts off the ground
  Tt.position.copy(rest[iT+3]).sub(rest[iT+2]).applyQuaternion(foot).add(ank); const bend=ank.y<.24&&p[o+3]>0?Math.min(p[o+3],.75)*T.MathUtils.smoothstep(.26-ank.y,0,.08):0; Tt.quaternion.copy(foot).multiply(q1.setFromAxisAngle(X,-bend));
  // arms
  const w=k?F.AR:F.AL,h=k?F.HR:F.HL,iA=k?LG.AR:LG.AL,Ua=b[iA],Fa=b[iA+1],Hd=b[iA+2],J=X2[n],Cl=b[J.clav],W2=p[h];
  Cl.position.copy(rest[J.clav]).sub(rest[2]).applyQuaternion(chestQ).add(C.position); Cl.quaternion.copy(chestQ).multiply(q1.setFromAxisAngle(Zax,s*p[h+14]));
  Ua.position.copy(rest[iA]).sub(rest[J.clav]).applyQuaternion(Cl.quaternion).add(Cl.position);
  q2.setFromAxisAngle(Zax,s*p[w+1]).multiply(q1.setFromAxisAngle(X,-p[w])).multiply(q1.setFromAxisAngle(Y,-s*p[w+2])); q3.copy(chestQ).multiply(q2);
  const un=R35[n]; Ua.quaternion.copy(q3).multiply(un); t1.set(0,-LEN.ua,0).applyQuaternion(q3).add(Ua.position); Fa.position.copy(t1);
  q2.copy(q3).multiply(q1.setFromAxisAngle(X,-p[w+3])); Fa.quaternion.copy(q2).multiply(un); Hd.position.set(0,-LEN.fa,0).applyQuaternion(q2).add(Fa.position); Hd.quaternion.copy(Fa.quaternion).multiply(q1.setFromAxisAngle(Zax,-s*p[h+15]));
  if(W2>.001){ // the hand goes to its target, the elbow follows
   t2.set(p[h+1],p[h+2],p[h+3]).sub(Ua.position); let l=t2.length(); const mx=(LEN.ua+LEN.fa)*.997,mn=.10; if(l>mx){t2.multiplyScalar(mx/l);l=mx}if(l<mn){t2.multiplyScalar(mn/l);l=mn}
   u.copy(t2).divideScalar(l); pl.set(0,-1,(u.y>0?.75:-.75)*Math.abs(u.y)).applyQuaternion(chestQ); pl.addScaledVector(u,-pl.dot(u)).normalize().applyQuaternion(q1.setFromAxisAngle(u,s*p[h+10]*(u.z>-.2||u.y>.3?-1:-1)*-1));
   {const o=k?F.ER:F.EL,w=Math.min(1,Math.hypot(p[o],p[o+1],p[o+2]));if(w>.01){t1.set(p[o],p[o+1],p[o+2]);t1.addScaledVector(u,-t1.dot(u));if(t1.lengthSq()>1e-4){pl.multiplyScalar(1-w).addScaledVector(t1.normalize(),w);if(pl.lengthSq()<1e-4)pl.copy(t1);pl.normalize()}}}
   const aa=(LEN.ua**2+l*l-LEN.fa**2)/(2*l),hh=Math.sqrt(Math.max(0,LEN.ua**2-aa*aa)); el.copy(Ua.position).addScaledVector(u,aa).addScaledVector(pl,hh); wr.copy(Ua.position).add(t2); fw.copy(pl).negate();
   basis(qa,t1.subVectors(el,Ua.position).normalize(),fw).multiply(un); basis(qf,t1.subVectors(wr,el).normalize(),fw).multiply(un);
   Ua.quaternion.slerp(qa,W2); t1.copy(ADIR[n]).applyQuaternion(Ua.quaternion); Fa.position.copy(Ua.position).addScaledVector(t1,LEN.ua); Fa.quaternion.slerp(qf,W2); t1.copy(ADIR[n]).applyQuaternion(Fa.quaternion); Hd.position.copy(Fa.position).addScaledVector(t1,LEN.fa);
   fg.set(p[h+7],p[h+8],p[h+9]);if(fg.lengthSq()<1e-4)fg.copy(t1);fg.normalize();pm.set(p[h+4],p[h+5],p[h+6]).addScaledVector(fg,-(p[h+4]*fg.x+p[h+5]*fg.y+p[h+6]*fg.z));if(pm.lengthSq()<1e-4)pm.set(-s,0,0);pm.normalize();
   th.crossVectors(pm,fg).multiplyScalar(s); basis(qa,fg,th).multiply(un); Hd.quaternion.slerp(qa,W2) }
  // the sleeve goes where the arm goes, and hangs down from it: it does not turn round with the arm
  if(J.slv>=0){const Sv=b[J.slv];u.copy(ADIR[n]).applyQuaternion(Ua.quaternion); // the arm, in root space
   t1.set(-s*.6,0,0).applyQuaternion(chestQ);t1.y-=1;t1.addScaledVector(u,-t1.dot(u));const l=t1.length(); q2.setFromUnitVectors(ADIR[n],t2.copy(u).applyQuaternion(q1.copy(chestQ).invert()));qf.copy(chestQ).multiply(q2);
   if(l>.05){t1.divideScalar(l);t2.crossVectors(u,t1);m1.makeBasis(u,t1,t2);qa.setFromRotationMatrix(m1).multiply(SLV[n]);qf.slerp(qa,Math.min(1,Math.max(0,(l-.15)*2.5)))}Sv.quaternion.copy(qf).slerp(Ua.quaternion,.10);Sv.position.copy(Ua.position)}
  // the forearm turns with the hand, more and more towards the wrist
  q1.copy(Fa.quaternion).invert().multiply(Hd.quaternion); const ax=ADIR[n],dt=q1.x*ax.x+q1.y*ax.y+q1.z*ax.z; q2.set(ax.x*dt,ax.y*dt,ax.z*dt,q1.w); if(q2.lengthSq()<1e-6)q2.identity();else q2.normalize(); if(q2.w<0)q2.set(-q2.x,-q2.y,-q2.z,-q2.w); q3.identity().slerp(q2,.62);
  b[J.fore2].position.copy(rest[J.fore2]).sub(rest[iA+1]).applyQuaternion(Fa.quaternion).add(Fa.position); b[J.fore2].quaternion.copy(Fa.quaternion).multiply(q3);
  // the fingers: every joint bends; the thumb comes across them when they close
  const c1=p[h+11],c2=p[h+12],th0=p[h+13],fist=Math.min(1,Math.max(0,(c1+c2-.5)/2.4)),pt=(b0,i0,par,ip)=>{b0.position.copy(rest[i0]).sub(rest[ip]).applyQuaternion(par.quaternion).add(par.position)};
  for(let f=0;f<4;f++){const n1=J.f[f],a1=b[n1],a2=b[n1+1],a3=b[n1+2]; pt(a1,n1,Hd,iA+2);a1.quaternion.copy(Hd.quaternion).multiply(q1.setFromAxisAngle(Zax,-s*(c1*(1+.05*f)))).multiply(q1.setFromAxisAngle(X,(f-1.5)*.03*fist));
   pt(a2,n1+1,a1,n1);a2.quaternion.copy(a1.quaternion).multiply(q1.setFromAxisAngle(Zax,-s*c2*1.08));pt(a3,n1+2,a2,n1+1);a3.quaternion.copy(a2.quaternion).multiply(q1.setFromAxisAngle(Zax,-s*c2*.78)) }
  {const n1=J.thumb,a1=b[n1],a2=b[n1+1],a3=b[n1+2],k0=Math.max(0,th0-.25); pt(a1,n1,Hd,iA+2); a1.quaternion.copy(Hd.quaternion).multiply(q1.setFromAxisAngle(ADIR[n],s*TH.a*k0)).multiply(q1.setFromAxisAngle(Zax,s*(TH.b+(TH.f-TH.b)*fist))); pt(a2,n1+1,a1,n1);a2.quaternion.copy(a1.quaternion).multiply(q1.setFromAxisAngle(SDX[n],s*(TH.c*k0+.62*fist)));pt(a3,n1+2,a2,n1+1);a3.quaternion.copy(a2.quaternion).multiply(q1.setFromAxisAngle(SDX[n],s*(TH.e*k0*.5+.55*fist)))}
 }
}
const u=new V,pl=new V,el=new V,wr=new V,fw=new V,fg=new V,pm=new V,th=new V,qa=new Q,qf=new Q,X2={},R35={},ADIR={},SLV={},SDX={}; for(const n of 'LR'){const s=n==='L'?1:-1;X2[n]={slv:id('belt'+n+'1'),clav:id('clav'+n),fore2:id('fore2'+n),f:FN.map(f=>id(f+'1'+n)),thumb:id('thumb1'+n)};R35[n]=new Q().setFromAxisAngle(Zax,-s*A35);SDX[n]=new V(s*Math.cos(A35),Math.sin(A35),0);ADIR[n]=new V(s*Math.sin(A35),-Math.cos(A35),0);{const a=ADIR[n],c=new V(-s*Math.cos(A35),-Math.sin(A35),0),m=new T.Matrix4().makeBasis(a,c,new V().crossVectors(a,c));SLV[n]=new Q().setFromRotationMatrix(m).invert()}}
export const TH={a:.8,b:.55,f:.34,c:.55,d:.2,e:.9};
const LG={L:id('thighL'),R:id('thighR'),AL:id('armL'),AR:id('armR')};
export const HEAD=id('head'),HANDL=id('handL'),HANDR=id('handR'),HIPS=0;

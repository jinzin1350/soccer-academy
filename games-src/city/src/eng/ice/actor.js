// One player on the ice. Each frame a movement writes the pose it wants; the actor goes there softly, looks around, blinks, and carries his stick.
import * as T from 'three'; import {Player} from './player.js'; import {F,defaultPose} from './rig.js'; import * as M from './moves.js'; import {stickMesh} from './puck.js'; const {sin,cos,exp,min,max,hypot,atan2,PI}=Math; const TAU=PI*2;
export const turn=(a,b)=>{let d=(b-a)%TAU;if(d>PI)d-=TAU;if(d<-PI)d+=TAU;return d}; export const LIFT=.055;   // the blades under the boots
const V=()=>new T.Vector3,a1=V(),a2=V(),b1=V(),b2=V(),dn=V(),to=V(),fc=V(),up=V(),m4=new T.Matrix4,q0=new T.Quaternion,GA=new T.Vector3(.5736,-.8192,0),GN=new T.Vector3(-.8192,-.5736,0),GB=new T.Vector3(0,0,1);
export class Actor{
 constructor(scene,look){this.scene=scene;this.look=look;this.pl=new Player(look);scene.add(this.pl.group);this.P=defaultPose();this.T=defaultPose();this.S=defaultPose();this.f=1;this.ft=.15;this.x=0;this.z=0;this.yaw=0;this.vx=this.vz=0;this.ph=Math.random();this.time=Math.random()*20;this.smile=.3;this.brow=0;this.K=look.scale||1;this.k='';this.px=this.pz=null;this.sk=null;if(look.stick!==0){this.st=stickMesh(look);scene.add(this.st)}}
 at(x,z,yaw){this.x=x;this.z=z;if(yaw!==undefined)this.yaw=yaw;this.px=x;this.pz=z;return this}
 to(k,ft=.16){if(this.k!==k){this.k=k;this.S.set(this.P);this.f=0;this.ft=ft}return this}
 get speed(){return hypot(this.vx,this.vz)}
 step(dt,fn,o={}){ this.time+=dt;const c=cos(this.yaw),s=sin(this.yaw);if(this.px!==null&&dt>0){const k=min(1,dt*14);this.vx+=((this.x-this.px)/dt-this.vx)*k;this.vz+=((this.z-this.pz)/dt-this.vz)*k}this.px=this.x;this.pz=this.z; this.lx=this.vx*c-this.vz*s;this.lz=this.vx*s+this.vz*c;
  const P=this.T;P.set(BASE0);P.sk=null;P.heel=P.toe=P.face=null;fn(P,this);if(o.mir)M.mirror(P);this.sk=P.sk;this.heel=P.heel;this.toe=P.toe;this.fc=P.face; if(this.f<1){this.f=min(1,this.f+dt/this.ft);const w=M.ss(0,1,this.f);M.lerpPose(this.P,this.S,P,w)}else this.P.set(P);
  this.pl.set(this.P,this.x,this.z,this.yaw);this.pl.group.position.y=LIFT; const u=this.pl.mat.userData.u;u.smile.value+=(this.smile-u.smile.value)*min(1,dt*7);u.brow.value+=(this.brow-u.brow.value)*min(1,dt*9);this.pl.face(0,dt);this.stick() }
 // the point inside a closed fist, and which way the thumb looks
 grip(k,p,b){const B=this.pl.bones[this['i'+k]??=this.pl.bones.findIndex(b=>b.name==='hand'+k)];B.updateWorldMatrix(true,false);const s=k==='R'?-1:1;p.set(s*(GA.x*.066+GN.x*.036),GA.y*.066+GN.y*.036,0).applyMatrix4(B.matrixWorld);this.scene.worldToLocal(p);if(b)b.copy(GB).transformDirection(B.matrixWorld).transformDirection(IV.copy(this.scene.matrixWorld).invert());return p}
 stick(){const S=this.st;if(!S)return;const k=this.sk,g=this.pl.group.visible;S.visible=g&&!!k;if(!S.visible)return;const L=S.userData.L*this.K;
  if(k.one){this.grip(k.one,a1,dn);if(k.goalie&&!k.free||k.one==='L'&&this.heel){/* the end of the stick is on the ice where the move wants it */const h=this.world([this.heel[0],0,this.heel[2]]);b1.set(h[0],.012,h[2]);if(this.f>=.6)dn.copy(b1).sub(a1).normalize()}else if(k.up)dn.multiplyScalar(1);
   const off=k.goalie?null:.055;if(k.goalie){const d=k.free?.30:0;if(k.free)a2.copy(a1).addScaledVector(dn,-d);else a2.copy(a1).addScaledVector(dn,-(L-a1.distanceTo(b1)))}else if(k.one==='L')a2.copy(a1).addScaledVector(dn,-off);else a2.copy(a1).addScaledVector(dn,-.30)}
  else{this.grip('L',a1);this.grip('R',b2);dn.copy(b2).sub(a1).normalize();if(this.heel&&this.heel[1]<.06){/* on the ice the heel is where the move wants it; the lower hand hides what is left */const h=this.world(this.heel);b1.set(h[0],.010,h[2]).sub(a1).normalize();const w=min(1,max(0,(this.f-.5)*2));dn.lerp(b1,w).normalize()}a2.copy(a1).addScaledVector(dn,-.055)}
  // the blade points on where the shaft points, seen from above; the shaft meets it at the lie
  to.set(dn.x,0,dn.z);if(to.lengthSq()<1e-4)to.set(sin(this.yaw),0,cos(this.yaw));to.normalize();up.copy(dn).negate();fc.crossVectors(up,to).normalize();to.crossVectors(fc,up).normalize();if(k.roll){q0.setFromAxisAngle(up,-k.roll);fc.applyQuaternion(q0);to.applyQuaternion(q0)}
  /* the blade lies flat on the ice, whatever the shaft does */const bl=S.userData.blade;{const hy=a2.y+dn.y*L,th=Math.asin(max(-1,min(1,to.y))),flat=hy<.10?1:hy<.35?1-(hy-.10)/.25:0,want=.72*(1-flat)+max(.20,min(1.15,th))*flat;bl.rotation.x=want}
  S.position.copy(a2);m4.makeBasis(fc,up,to);S.quaternion.setFromRotationMatrix(m4);S.scale.setScalar(this.K) }
 world(b,o=[]){const c=cos(this.yaw),s=sin(this.yaw),k=this.K;o[0]=this.x+(b[0]*c+b[2]*s)*k;o[1]=(b[1]+(this.P[F.ry]))*k+LIFT;o[2]=this.z+(-b[0]*s+b[2]*c)*k;return o}
 local(x,y,z){const c=cos(this.yaw),s=sin(this.yaw),k=this.K,dx=x-this.x,dz=z-this.z;return [(dx*c-dz*s)/k,(y-LIFT)/k-this.P[F.ry],(dx*s+dz*c)/k]}
 // where the puck lies on his blade, in the world. The heel is LIFT lower than the skates' own ground
 blade(side=1,u=.13){const H=this.heel,t=this.toe,g=this.fc;if(!H)return null;return this.world([H[0]+t[0]*u+g[0]*side*.062,0,H[2]+t[2]*u+g[2]*side*.062])}
 face(x,z,dt,k=9){this.yaw+=turn(this.yaw,atan2(x-this.x,z-this.z))*(dt?min(1,dt*k):1)}
 hide(v){this.pl.group.visible=!v;if(this.st)this.st.visible=!v} lod(hi){this.pl.detail(hi)}
 dispose(){if(this.st){this.st.removeFromParent();this.st.geometry.dispose();this.st.userData.blade.geometry.dispose();this.st.material.dispose()}this.pl.group.removeFromParent();this.pl.mat.userData.u.kit.value?.dispose();this.pl.mat.dispose();this.pl.skel.dispose()} }
const BASE0=defaultPose(),IV=new T.Matrix4;

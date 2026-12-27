// One player on the field. Each frame a movement writes the pose it wants; the actor walks there softly, looks around, blinks, and knows where the hands and the ball are.
import * as T from 'three'; import {ribbon} from './ball.js'; import {Player} from './player.js'; import {F,defaultPose} from './rig.js'; import * as M from './moves.js'; const {sin,cos,exp,min,max,hypot,atan2,PI}=Math; const TAU=PI*2;
export const turn=(a,b)=>{let d=(b-a)%TAU;if(d>PI)d-=TAU;if(d<-PI)d+=TAU;return d};
export class Actor{
 constructor(scene,look){this.scene=scene;this.look=look;this.pl=new Player(look);scene.add(this.pl.group);this.P=defaultPose();this.T=defaultPose();this.S=defaultPose();this.f=1;this.ft=.15;this.x=0;this.z=0;this.yaw=0;this.vx=this.vz=0;this.ph=Math.random();this.time=Math.random()*20;this.smile=.3;this.brow=0;this.K=look.scale||1;this.k='';this.px=this.pz=null;this.fl=[1,1];this.hf=null}
 at(x,z,yaw){this.x=x;this.z=z;if(yaw!==undefined)this.yaw=yaw;this.px=x;this.pz=z;return this}
 // a new kind of movement starts: blend from where the body is now
 to(k,ft=.16){if(this.k!==k){this.k=k;this.S.set(this.P);this.f=0;this.ft=ft}return this}
 get speed(){return hypot(this.vx,this.vz)}
 // fn(pose) writes the pose; mir: left-handed. The place comes from x, z, yaw, and the speed from how they change
 step(dt,fn,o={}){ this.time+=dt;const c=cos(this.yaw),s=sin(this.yaw);if(this.px!==null&&dt>0){const k=min(1,dt*14);this.vx+=((this.x-this.px)/dt-this.vx)*k;this.vz+=((this.z-this.pz)/dt-this.vz)*k}this.px=this.x;this.pz=this.z; const v=this.speed;this.lx=this.vx*c-this.vz*s;this.lz=this.vx*s+this.vz*c; this.ph=(this.ph+(v>.12?v/(2*(.42+.17*v)):0)*dt)%1;
  const P=this.T;P.set(BASE0);fn(P,this);const b=P.ball||null;P.ball=null;P.bat=null;if(o.mir)M.mirror(P);this.b=b?(o.mir?[-b[0],b[1],b[2],-(b[3]||0),b[4]||0,b[5]||0]:b):null; this.ry=P[F.ry];if(this.f<1){this.f=min(1,this.f+dt/this.ft);const w=M.ss(0,1,this.f);M.lerpPose(this.P,this.S,P,w)}else this.P.set(P);
  this.pl.set(this.P,this.x,this.z,this.yaw); const u=this.pl.mat.userData.u;u.smile.value+=(this.smile-u.smile.value)*min(1,dt*7);u.brow.value+=(this.brow-u.brow.value)*min(1,dt*9);this.pl.face(0,dt);this.flags(dt) }
 // the two flags hang on the belt and lag behind when he runs. fl: which are still there
 flags(dt){if(!this.look.flagC)return;if(!this.fm){this.fm=[1,-1].map(()=>{const r=ribbon(this.look.flagC);this.scene.add(r);return r});this.hm=ribbon(this.look.flagC);this.scene.add(this.hm);this.hm.visible=false;this.fv=[0,0]}
  const H=this.pl.bones[0];H.updateWorldMatrix(true,false);const v=this.pl.group.visible,K=this.K,kx=min(1,dt*7);this.fv[0]+=(this.vx-this.fv[0])*kx;this.fv[1]+=(this.vz-this.fv[1])*kx;const sp=hypot(this.fv[0],this.fv[1]),yaw=sp>.4?atan2(this.fv[0],this.fv[1]):this.yaw;
  this.fm.forEach((m,i)=>{m.visible=v&&!!this.fl[i];if(!m.visible)return;const s=i?-1:1;TV.set(s*(sp>.4?.182:.198),-.016,sp>.4?.004:.03).applyMatrix4(H.matrixWorld);this.scene.worldToLocal(TV);m.position.copy(TV);const w=sp*.13+(sp>.4?.07*sin(this.time*11+i*2):.02*sin(this.time*1.7+i));m.rotation.set(0,yaw+(sp>.4?0:-s*PI*.30),sp>.4?s*.20*Math.sign(cos(yaw-this.yaw)||1):0,'YXZ');m.rotation.x=min(1.05,max(sp>.4?.18:.20,w));const u=m.userData.u;u.bend.value=min(1.1,.12*sp)+.10*sin(this.time*9+i);u.tw.value=this.time*(3+sp*1.6)+i;m.scale.setScalar(K)});
  const h=this.hm;h.visible=v&&!!this.hf;if(h.visible){h.material.color.set(this.hf);const b=this.pl.bones[this.hb??=this.pl.bones.findIndex(b=>b.name==='handR')];b.updateWorldMatrix(true,false);TV.set(-.05,-.085,.03).applyMatrix4(b.matrixWorld);h.position.copy(TV);h.rotation.set(.08+.05*sin(this.time*5),this.yaw,0,'YXZ');h.userData.u.bend.value=.15*sin(this.time*4);h.userData.u.tw.value=this.time*5} }
 // running, for the speed he really has
 run(P){const v=this.speed;return v>.25?M.runner(P,this.time,v,this.ph):M.idle(P,this.time,1)}
 // a point of his own frame in the world
 world(b,o=[]){const c=cos(this.yaw),s=sin(this.yaw),k=this.K;o[0]=this.x+(b[0]*c+b[2]*s)*k;o[1]=(b[1]+(this.P[F.ry]))*k;o[2]=this.z+(-b[0]*s+b[2]*c)*k;return o}
 local(x,y,z){const c=cos(this.yaw),s=sin(this.yaw),k=this.K,dx=x-this.x,dz=z-this.z;return [(dx*c-dz*s)/k,y/k-this.P[F.ry],(dx*s+dz*c)/k]}
 ball(){return this.b?this.world(this.b):null} axis(){const b=this.b;if(!b||b.length<6)return [0,0,1];const c=cos(this.yaw),s=sin(this.yaw);return [b[3]*c+b[5]*s,b[4],-b[3]*s+b[5]*c]}
 // the place of a flag in the world
 flagAt(i){const m=this.fm?.[i];return m?[m.position.x,m.position.y-.12,m.position.z]:[this.x,.8,this.z]}
 face(x,z,dt,k=9){this.yaw+=turn(this.yaw,atan2(x-this.x,z-this.z))*(dt?min(1,dt*k):1)}
 // go towards a place at a speed; true when there
 go(x,z,sp,dt,look){const dx=x-this.x,dz=z-this.z,d=hypot(dx,dz);if(d<.03)return true;const v=min(sp,d*4+.15),q=min(d,v*dt);this.x+=dx/d*q;this.z+=dz/d*q;if(look)this.face(look[0],look[1],dt);else if(d>.15)this.yaw+=turn(this.yaw,atan2(dx,dz))*min(1,dt*10);return d-q<.05}
 hide(v){this.pl.group.visible=!v;if(this.fm)for(const m of this.fm)m.visible=!v} lod(hi){this.pl.detail(hi)}
 dispose(){for(const m of [...(this.fm||[]),this.hm])if(m){m.removeFromParent();m.material.dispose()}this.pl.group.removeFromParent();this.pl.mat.userData.u.kit.value?.dispose();this.pl.mat.dispose();this.pl.skel.dispose()} }
const BASE0=defaultPose(),UP=new T.Vector3(0,1,0),TV=new T.Vector3;

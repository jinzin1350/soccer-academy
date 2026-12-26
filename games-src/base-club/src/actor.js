// One player on the field. Each frame a movement writes the pose it wants; the actor walks there softly, looks around, blinks, and knows where the hands and the ball are.
import * as T from 'three'; import {batMesh} from './ball.js'; import {Player} from './player.js'; import {F,defaultPose} from './rig.js'; import * as M from './moves.js'; const {sin,cos,exp,min,max,hypot,atan2,PI}=Math; const TAU=PI*2;
export const turn=(a,b)=>{let d=(b-a)%TAU;if(d>PI)d-=TAU;if(d<-PI)d+=TAU;return d};
export class Actor{
 constructor(scene,look){this.scene=scene;this.look=look;this.pl=new Player(look);scene.add(this.pl.group);this.P=defaultPose();this.T=defaultPose();this.S=defaultPose();this.f=1;this.ft=.15;this.x=0;this.z=0;this.yaw=0;this.vx=this.vz=0;this.ph=Math.random();this.time=Math.random()*20;this.smile=.3;this.brow=0;this.K=look.scale||1;this.k='';this.px=this.pz=null}
 at(x,z,yaw){this.x=x;this.z=z;if(yaw!==undefined)this.yaw=yaw;this.px=x;this.pz=z;return this}
 // a new kind of movement starts: blend from where the body is now
 to(k,ft=.16){if(this.k!==k){this.k=k;this.S.set(this.P);this.f=0;this.ft=ft}return this}
 get speed(){return hypot(this.vx,this.vz)}
 // fn(pose) writes the pose; mir: left-handed. The place comes from x, z, yaw, and the speed from how they change
 step(dt,fn,o={}){ this.time+=dt;const c=cos(this.yaw),s=sin(this.yaw);if(this.px!==null&&dt>0){const k=min(1,dt*14);this.vx+=((this.x-this.px)/dt-this.vx)*k;this.vz+=((this.z-this.pz)/dt-this.vz)*k}this.px=this.x;this.pz=this.z; const v=this.speed;this.lx=this.vx*c-this.vz*s;this.lz=this.vx*s+this.vz*c; this.ph=(this.ph+(v>.12?v/(2*(.42+.17*v)):0)*dt)%1;
  const P=this.T;P.set(BASE0);fn(P,this);const b=P.ball||null;P.ball=null;const bt=P.bat||null;P.bat=null;this.bt=bt;if(o.mir)M.mirror(P);this.b=b?(o.mir?[-b[0],b[1],b[2]]:b):null; this.ry=P[F.ry];if(this.f<1){this.f=min(1,this.f+dt/this.ft);const w=M.ss(0,1,this.f);M.lerpPose(this.P,this.S,P,w)}else this.P.set(P);
  this.pl.set(this.P,this.x,this.z,this.yaw); const u=this.pl.mat.userData.u;u.smile.value+=(this.smile-u.smile.value)*min(1,dt*7);u.brow.value+=(this.brow-u.brow.value)*min(1,dt*9);this.pl.face(0,dt);this.club(bt,o.mir) }
 // the bat goes where the hands are
 club(b,mir){if(!b){if(this.batM)this.batM.visible=false;return}if(!this.batM){this.batM=batMesh(this.look.batC,this.look.gripC);this.scene.add(this.batM)}const m=this.batM,s=mir?-1:1,p=this.world([b[0]*s,b[1],b[2]]),q=this.world([b[0]*s+b[3]*s,b[1]+b[4],b[2]+b[5]]);m.visible=this.pl.group.visible;m.position.set(...p);m.quaternion.setFromUnitVectors(UP,TV.set(q[0]-p[0],q[1]-p[1],q[2]-p[2]).normalize());m.scale.setScalar(this.K)}
 // a point along the bat
 barrel(k=.62){const m=this.batM;if(!m)return null;TV.set(0,k,0).applyQuaternion(m.quaternion).add(m.position);return [TV.x,TV.y,TV.z]}
 // running, for the speed he really has
 run(P){const v=this.speed;return v>.25?M.runner(P,this.time,v,this.ph):M.idle(P,this.time,1)}
 // a point of his own frame in the world
 world(b,o=[]){const c=cos(this.yaw),s=sin(this.yaw),k=this.K;o[0]=this.x+(b[0]*c+b[2]*s)*k;o[1]=(b[1]+(this.P[F.ry]))*k;o[2]=this.z+(-b[0]*s+b[2]*c)*k;return o}
 local(x,y,z){const c=cos(this.yaw),s=sin(this.yaw),k=this.K,dx=x-this.x,dz=z-this.z;return [(dx*c-dz*s)/k,y/k-this.P[F.ry],(dx*s+dz*c)/k]}
 ball(){return this.b?this.world(this.b):null}
 face(x,z,dt,k=9){this.yaw+=turn(this.yaw,atan2(x-this.x,z-this.z))*(dt?min(1,dt*k):1)}
 // go towards a place at a speed; true when there
 go(x,z,sp,dt,look){const dx=x-this.x,dz=z-this.z,d=hypot(dx,dz);if(d<.03)return true;const v=min(sp,d*4+.15),q=min(d,v*dt);this.x+=dx/d*q;this.z+=dz/d*q;if(look)this.face(look[0],look[1],dt);else if(d>.15)this.yaw+=turn(this.yaw,atan2(dx,dz))*min(1,dt*10);return d-q<.05}
 hide(v){this.pl.group.visible=!v;if(this.batM)this.batM.visible=!v&&!!this.bt} lod(hi){this.pl.detail(hi)}
 dispose(){if(this.batM){this.batM.removeFromParent();this.batM.geometry.dispose();this.batM.material.dispose()}this.pl.group.removeFromParent();this.pl.mat.userData.u.kit.value?.dispose();this.pl.mat.dispose();this.pl.skel.dispose()} }
const BASE0=defaultPose(),UP=new T.Vector3(0,1,0),TV=new T.Vector3;

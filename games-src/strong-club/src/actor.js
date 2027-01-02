// One child in the gym. He plays clips, slides softly from one into the next, and can carry a little of a mistake.
import {Player} from './player.js'; import {defaultPose,HEAD} from './rig.js'; import * as C from './clips.js'; const {min,max,exp,cos,sin,random}=Math,ss=x=>x*x*(3-2*x);
export class Actor{
 constructor(scene,look){this.look=look;this.pl=new Player(look);scene.add(this.pl.group);this.kind=this.pl.kind;this.P=C.pose();this.A=C.pose();this.B=C.pose();this.S=C.pose();this.f=1;this.ft=.2;this.x=this.z=this.yaw=0;this.time=random()*9;this.smile=.3;this.brow=0;this.K=look.scale||1;this.name='';this.t=0;this.w={};this.D0=defaultPose()}
 at(x,z,yaw=this.yaw){this.x=x;this.z=z;this.yaw=yaw;return this}
 // a new movement begins: start from where the body is now
 to(name,t=0,ft=.25){if(this.name){C.copy(this.S,this.P);this.f=0;this.ft=ft}this.name=name;this.t=t;this.w={};return this}
 len(n=this.name){return C.length(this.kind,n)}
 // show the clip at time t. w: {mistake: how much 0..1}
 show(dt,t=this.t,o={}){ this.time+=dt;this.t=t;C.sample(this.A,this.kind,this.name,t,o.loop,o.mir); for(const k in this.w){const w=this.w[k];if(w>.002){C.sample(this.B,this.kind,this.name+':'+k,t,o.loop,o.mir);C.blend(this.A,this.A,this.B,min(1,w))}}
  if(this.f<1){this.f=min(1,this.f+dt/this.ft);C.blend(this.P,this.S,this.A,ss(this.f))}else C.copy(this.P,this.A);
  const g=this.pl;g.group.position.set(this.x,0,this.z);g.group.rotation.y=this.yaw;C.wear(g.bones,this.kind,this.P);g.bones[HEAD].scale.setScalar(g.headS);const u=g.mat.userData.u;u.smile.value+=(this.smile-u.smile.value)*min(1,dt*7);u.brow.value+=(this.brow-u.brow.value)*min(1,dt*9);g.face(0,dt) }
 // where a bone is in the gym
 bone(n,o=[]){const b=this.pl.bones.find(b=>b.name===n).position,c=cos(this.yaw),s=sin(this.yaw),k=this.K;o[0]=this.x+(b.x*c+b.z*s)*k;o[1]=b.y*k;o[2]=this.z+(-b.x*s+b.z*c)*k;return o}
 lod(hi){this.pl.detail(hi)} hide(v){this.pl.group.visible=!v}
 dispose(){this.pl.group.removeFromParent();this.pl.mat.userData.u.kit.value?.dispose();this.pl.mat.dispose();this.pl.skel.dispose()} }

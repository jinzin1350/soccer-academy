// The footballers of both shooting games: the skinned players of Street 3v3, scaled to a full-size goal.
// Everything here turns game state (a kick plan, a dive, a wall) into poses. Nothing here decides a result.
import * as T from 'three';
import {Player} from './player.js';
import {F,ANK,defaultPose} from './rig.js';
import * as A from './anim.js';
const {sin,cos,abs,min,max,PI,hypot,atan2,sign}=Math,{ss,sat,mix,angle,key,lerpPose}=A;
export const U=1.17;
const SKIN=['#f6cfae','#e8b48c','#c98d5e','#a36a40','#7a4a2c','#553220'],HAIRC=['#17100c','#3a2215','#7a4522','#c98a3a','#17100c','#b03a24'],HAIR=['short','side','curly','flat','short','curly'];
export const css=c=>typeof c==='number'?'#'+c.toString(16).padStart(6,'0'):c;
// kit: shirt, trim, shorts, socks, boots, skin, hair (colour), cut, gloves, band, number, name, style, girl, sleeves
export function makePlayer(kit,seed=0){
 const cut=kit.cut||HAIR[seed%6],P=new Player({head:kit.head,iris:kit.iris,freckles:kit.freckles,skin:css(kit.skin)||SKIN[(seed*5+1)%6],hair:cut,hairColor:css(kit.hair)||HAIRC[(seed*7+3)%6],girl:kit.girl??cut==='tail',a:css(kit.shirt),b:css(kit.trim??0xffffff),shorts:css(kit.shorts),socks:css(kit.socks??kit.shirt),boots:css(kit.boots)||['#ff5a1f','#19e0c5','#ffe600','#f4f7fb'][seed%4],
  gloves:css(kit.gloves),sleeves:kit.sleeves,bootKind:kit.bootKind,band:css(kit.band),number:kit.number??2+seed%9,name:kit.name,style:kit.style||'plain',ink:kit.ink,outline:kit.outline});
 const H={P,root:P.group,u:P.mat.userData.u,a:defaultPose(),b:defaultPose(),c:defaultPose(),mood:null,moodT:0,free(){P.group.removeFromParent();P.mat.userData.u.kit.value?.dispose();P.mat.dispose();P.skel.dispose()}};
 P.group.scale.setScalar(U); H.u.rimP.value=.7; return H }
export function put(H,pose,x,y,z,yaw){ const g=H.root,P=H.P; P.set(pose,0,0,yaw); g.position.set(x,y,z); g.rotation.set(0,yaw,0) }
export const smile=(H,v,brow=0)=>{H.u.smile.value=v;H.u.brow.value=brow};
export const eyes=(H,x,y=0)=>{H.u.look.value.set(max(-.006,min(.006,x)),max(-.004,min(.004,y)))};
export function blink(H,dt){H.P.face(0,dt);H.moodT=H.mood?H.moodT+dt:0}

// ---- the kicker
export const KICK_AT=.8512; const FWD=.42*U;
export function strikeType(shot,s){ if(shot.chip)return 'chip'; if(shot.knuckle)return 'knuckle'; if(shot.top&&abs(shot.wy)<28)return 'dip'; if(shot.wy*s>12)return 'inside'; if(shot.wy*s<-12)return 'outside'; return 'laces' }
import {kick,take,foot} from './kicks.js';
export const waitSpot=(ball,f,s)=>new T.Vector3(ball[0],0,ball[2]).addScaledVector(f,-2.1).addScaledVector(new T.Vector3(-f.z,0,f.x),-s*.82);
export function planKick(ball,shot,s,from){ const type=strikeType(shot,s),yaw=atan2(shot.v[0],shot.v[2]),K={...kick(type,s),yaw,from:from.clone(),ball:[ball[0],ball[2]]},p=defaultPose();
 K.app=0; let a=rootAt(K,-KICK_AT,p); K.app=max(-.6,min(.6,angle(atan2(a[0]-ball[0],a[1]-ball[2]),atan2(from.x-ball[0],from.z-ball[2])))); a=rootAt(K,-KICK_AT,p); K.gap=[from.x-a[0],from.z-a[1]]; return K }
function rootAt(K,q,p){ const {W,s,yaw}=K,r=take(K,q,p); let x=r[0]-s*W.side,z=r[1]+W.fwd; const b=K.app*(1-ss(-.66,-.15,q)),co=cos(b),si=sin(b),x1=co*x+si*z,z1=-si*x+co*z,c=cos(yaw),n=sin(yaw); return [K.ball[0]+(c*x1+n*z1)*U,K.ball[1]+(-n*x1+c*z1)*U,yaw+r[2]+b] }
export const fitPlan=(H,K)=>K;
export function kickerIdle(H,spot,ball,time,s){ const p=H.a,yaw=atan2(ball[0]-spot.x,ball[2]-spot.z); A.idle(p,time,s,.10);
 // light on the toes, eyes from the ball to the goal and back
 const b=max(0,sin(time*5.2))*.018; p[F.py]+=b-.01; p[F.L+3]=p[F.R+3]=b*6; const g=ss(.2,.5,sin(time*.8)); p[F.hpitch]=mix(.26,.02,g); p[F.hyaw]=s*.12*g; p[F.AL]=p[F.AR]=.2;p[F.AL+3]=p[F.AR+3]=.62;p[F.AL+1]=p[F.AR+1]=.30; p[F.L+2]=-s*.05;p[F.R+2]=s*.05;
 put(H,p,spot.x,0,spot.z,yaw); H.mood=null; smile(H,.12,.05) }
export function kickerAt(H,K,t){ const a=H.a,c=H.c,q=t-KICK_AT,{s}=K; let [x,z,yaw]=rootAt(K,q,a); const go=ss(0,.30,t),lag=1-ss(.02,.44,t); x+=K.gap[0]*lag;z+=K.gap[1]*lag; if(go<1){ A.idle(c,t,0,.10);lerpPose(a,c,a,go) }
 foot(K,a,q);
 const end=ss(1.0,1.3,q); if(end>0){A.idle(c,t,0,.05);lerpPose(a,a,c,end)}
 let turn=0; if(H.mood&&q>.5){ const w=ss(.5,.78,q)*ss(0,.28,H.moodT); mood(c,H.mood,H.moodT); lerpPose(a,a,c,w); if(H.mood==='jump')turn=-s*2.5*w*ss(.1,.75,H.moodT) }
 put(H,a,x,0,z,yaw+turn); const e=ss(-.4,-.1,q)*(1-ss(.05,.2,q)); smile(H,H.mood==='sad'?0:H.mood?mix(.2,1,ss(.5,.8,q)):.15*(1-e),e*.12+(H.mood==='sad'?-.25*ss(.5,.9,q):0)); eyes(H,0,-.004*e) }
function mood(p,m,t){ return A.cheer(p,m,t) }

// ---- goal celebrations, one for each move in the shop. t runs 0..1 over about a second and a half
export function celebrate(H,v,t,x,z,yaw){ const p=H.a,T0=t*1.45,g=ss(0,.12,t); smile(H,1,.1); let y=0,yy=yaw,zz=0;
 if(v===2){ A.cheer(p,'slide',T0+.05); zz=1.1*ss(0,.55,t) }
 else if(v===3){ A.idle(p,0); const k=Math.floor(T0*4),e=ss(0,.35,(T0*4)%1),st=[[1.5,.2,1.5,.2],[0,1.5,1.5,1.5],[1.5,1.5,0,1.5],[1.5,.1,0,.1],[0,1.5,0,1.5],[1.5,.2,1.5,.2],[0,.1,1.5,.1]],q=st[k%7],n=st[(k+1)%7]; p[F.AL]=mix(q[0],n[0],e);p[F.AR]=mix(q[2],n[2],e);p[F.AL+1]=.9;p[F.AR+1]=.9;p[F.AL+3]=mix(q[1],n[1],e);p[F.AR+3]=mix(q[3],n[3],e);p[F.hyaw]=mix(k%2?.5:-.5,k%2?-.5:.5,e);p[F.cyaw]=p[F.hyaw]*.35;p[F.py]=-.07+(k%2?.02:0) }
 else if(v===4){ A.idle(p,T0); const f=ss(.1,.35,t),j=sin(PI*sat((t-.12)/.6)); p[F.AR]=mix(.2,2.95,f);p[F.AR+1]=.12;p[F.AR+3]=.1;p[F.AL]=.45*f;p[F.AL+1]=.75*f;p[F.AL+3]=1.9*f; p[F.ry]=.42*j;p[F.L+1]=ANK+.30*j;p[F.L+2]=.18*j;p[F.R+3]=.7*j;p[F.R+2]=-.12*j;p[F.cpitch]=-.12*f;p[F.hpitch]=-.35*f }
 else if(v===1){ const cr=ss(0,.14,t)*(1-ss(.14,.24,t))+ss(.74,.80,t)*(1-ss(.84,.97,t)),u=ss(.17,.78,t),j=sin(PI*sat((t-.17)/.61)),tk=ss(.2,.36,t)*(1-ss(.56,.72,t)); A.idle(p,T0); p[F.py]-=.22*cr;p[F.cpitch]+=.3*cr; p[F.AL]=p[F.AR]=mix(mix(.2,2.7,ss(.1,.22,t)*(1-ss(.8,.95,t))),1.2,tk);p[F.AL+3]=p[F.AR+3]=mix(.3,1.2,tk);p[F.AL+1]=p[F.AR+1]=.25; for(const [o,k] of [[F.L,1],[F.R,-1]]){p[o+1]=ANK+.42*tk;p[o+2]=.26*tk;p[o+3]=.5*j} p[F.cpitch]+=.7*tk;p[F.hpitch]=.5*tk;
  // turn about the middle of the body, not the feet
  const a=-2*PI*u,h=.80; p[F.rpitch]=a;p[F.ry]=h*(1-cos(a))+.55*j; p[F.pz]+=0; H.spin=-h*sin(a)*U; }
 else if(v===5){ A.cheer(p,'jump',T0+.16); p[F.AL]=p[F.AR]=.1;p[F.AL+1]=p[F.AR+1]=1.6*g;p[F.AL+3]=p[F.AR+3]=.05;p[F.croll]=.35*sin(T0*7);p[F.proll]=.12*sin(T0*7);yy=yaw+2*PI*ss(.1,.8,t) }
 else A.cheer(p,'jump',T0+.16);
 const sp=v===1?H.spin||0:0; put(H,p,x+sin(yaw)*(zz+sp),y,z+cos(yaw)*(zz+sp),yy) }

// ---- the wall: arms crossed low, chin down, a twitch as the ball is struck
export function wallAt(H,x,z,yaw,time,seed,brace=0){ const p=H.a; A.idle(p,time*.8,seed*1.7,.16+.2*brace); p[F.L]=.10;p[F.R]=-.10; p[F.hold]=1;p[F.hx]=(seed%2?.012:-.012);p[F.hy]=.80+.02*brace;p[F.hz]=.165;p[F.spread]=.035; p[F.AL+2]=p[F.AR+2]=.5; p[F.hpitch]=-.02+.22*brace;p[F.hyaw]=sin(time*.6+seed*2)*.12*(1-brace);p[F.croll]=brace*(seed%2?.08:-.08);
 put(H,p,x,0,z,yaw); smile(H,.02,brace?-.2:-.08); H.u.blink.value=max(H.u.blink.value,brace>.6?1:0) }

export {keeperPose,penaltyKeeper} from './keeper.js';

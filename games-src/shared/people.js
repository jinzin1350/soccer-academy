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
 const cut=kit.cut||HAIR[seed%6],P=new Player({skin:css(kit.skin)||SKIN[(seed*5+1)%6],hair:cut,hairColor:css(kit.hair)||HAIRC[(seed*7+3)%6],girl:kit.girl??cut==='tail',a:css(kit.shirt),b:css(kit.trim??0xffffff),shorts:css(kit.shorts),socks:css(kit.socks??kit.shirt),boots:css(kit.boots)||['#ff5a1f','#19e0c5','#ffe600','#f4f7fb'][seed%4],
  gloves:css(kit.gloves),sleeves:kit.sleeves,band:css(kit.band),number:kit.number??2+seed%9,name:kit.name,style:kit.style||'plain',ink:kit.ink,outline:kit.outline});
 const H={P,root:P.group,u:P.mat.userData.u,a:defaultPose(),b:defaultPose(),c:defaultPose(),mood:null,moodT:0,free(){P.group.removeFromParent();P.mat.userData.u.kit.value?.dispose();P.mat.dispose();P.skel.dispose()}};
 P.group.scale.setScalar(U); H.u.rimP.value=.7; return H }
export function put(H,pose,x,y,z,yaw){ const g=H.root,P=H.P; P.set(pose,0,0,yaw); g.position.set(x,y,z); g.rotation.set(0,yaw,0) }
export const smile=(H,v,brow=0)=>{H.u.smile.value=v;H.u.brow.value=brow};
export const eyes=(H,x,y=0)=>{H.u.look.value.set(max(-.006,min(.006,x)),max(-.004,min(.004,y)))};
export function blink(H,dt){H.P.face(0,dt);H.moodT=H.mood?H.moodT+dt:0}

// ---- the kicker
export const KICK_AT=.8512; const FWD=.42*U;
export function strikeType(shot,s){ if(shot.chip)return 'chip'; if(shot.knuckle)return 'knuckle'; if(shot.top&&abs(shot.wy)<28)return 'dip'; if(shot.wy*s>12)return 'inside'; if(shot.wy*s<-12)return 'outside'; return 'laces' }
// Every kick is a recorded one: players filmed with motion capture (CMU Graphics Lab Motion Capture Database),
// fitted to our player in kicks.json. A style picks a recording and says how the foot meets the ball:
// ankle to ball (fwd, side: towards the kicking side), its height, foot angles in degrees (pitch: toe down, yaw: toe out, roll). The run-up bends by itself to start where he stands.
import KICKS from './kicks.json';
const CLIP={}; for(const [k,c] of Object.entries(KICKS)){const b=atob(c.d),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);CLIP[k]={q0:c.q0,n:c.n,d:new Int16Array(u.buffer)}} const COL=44;
const HOW={
 inside: {clip:'wrap', run:'firm',fwd:-.128,side:.050,h:.150,pitch:12,yaw:56,roll:-12,knee:.30,across:.05,rise:.06},
 outside:{clip:'power',fwd:-.145,side:-.056,h:.165,pitch:36,yaw:-44,roll:12,knee:-.46,hold:.12,across:.20,rise:-.12},
 laces:  {clip:'power',fwd:-.150,side:.012,h:.180,pitch:44,yaw:10,roll:0,knee:0,across:0,rise:0},
 dip:    {clip:'firm', fwd:-.150,side:.012,h:.180,pitch:40,yaw:12,roll:0,knee:0,across:0,rise:0},
 knuckle:{clip:'low',  fwd:-.145,side:.020,h:.165,pitch:26,yaw:26,roll:0,knee:.05,across:-.04,rise:0},
 chip:   {clip:'low',  fwd:-.135,side:.012,h:.112,pitch:10,yaw:18,roll:0,knee:0,across:-.05,rise:.05}};
export const waitSpot=(ball,f,s)=>new T.Vector3(ball[0],0,ball[2]).addScaledVector(f,-2.1).addScaledVector(new T.Vector3(-f.z,0,f.x),-s*.82);
// a frame of a recording as one of our poses, mirrored for a left-footed kick
function frame(p,c,q,s){ const f=max(0,min(c.n-1.001,(q-c.q0)*60)),i=f|0,k=f-i,a=i*COL,b=a+COL,d=c.d,g=j=>(d[a+j]+(d[b+j]-d[a+j])*k)/4000; const r=s>0;
 for(let j=0;j<41;j++)p[j]=0; for(let j=0;j<11;j++)p[j]=g(j); for(let j=0;j<7;j++){p[(r?F.L:F.R)+j]=g(11+j);p[(r?F.R:F.L)+j]=g(18+j)} for(let j=0;j<4;j++){p[(r?F.AL:F.AR)+j]=g(25+j);p[(r?F.AR:F.AL)+j]=g(29+j)}
 if(!r)for(const j of [F.px,F.pyaw,F.proll,F.cyaw,F.croll,F.hyaw,F.L,F.R])p[j]=-p[j]; return [g(41)*s,g(42),g(43)*s] }
// s: 1 right foot, -1 left foot
// where the body is, measured from the kicking ankle at contact. A kick may borrow its run-up from another recording:
// both are aligned at contact, and one turns into the other during the last stride
function origin(c,s){ const p=defaultPose(),r=frame(p,c,0,s),k=s>0?F.R:F.L,co=cos(r[2]),si=sin(r[2]); return [-(r[0]+co*p[k]+si*p[k+2]),-(r[1]-si*p[k]+co*p[k+2])] }
const tmp=defaultPose();
function take(K,q,p){ const r=frame(p,K.c,q,K.s); r[0]+=K.o[0];r[1]+=K.o[1]; if(K.run&&q<-.12){ const w=1-ss(-.40,-.12,q),m=frame(tmp,K.run,q,K.s); lerpPose(p,p,tmp,w); r[0]=mix(r[0],m[0]+K.ro[0],w);r[1]=mix(r[1],m[1]+K.ro[1],w);r[2]=mix(r[2],m[2],w) } return r }
export function planKick(ball,shot,s,from){ const type=strikeType(shot,s),W=HOW[type],c=CLIP[W.clip],yaw=atan2(shot.v[0],shot.v[2]),K={type,W,c,s,yaw,run:W.run&&CLIP[W.run],from:from.clone(),ball:[ball[0],ball[2]]}; const p=defaultPose(),r=frame(p,c,0,s),k=s>0?F.R:F.L,D=PI/180;
 // what has to be added at contact so the foot meets the ball the way this kick asks for
 K.fix={y:W.h-p[k+1],pitch:W.pitch*D-p[k+3],yaw:W.yaw*D-(p[k+4]+(s>0?-1:1)*r[2]),roll:W.roll*D-p[k+5]*.6,knee:W.knee}; K.o=origin(c,s); if(K.run)K.ro=origin(K.run,s); K.app=0; let a=rootAt(K,-KICK_AT,p); K.app=max(-.6,min(.6,angle(atan2(a[0]-ball[0],a[1]-ball[2]),atan2(from.x-ball[0],from.z-ball[2])))); a=rootAt(K,-KICK_AT,p); K.gap=[from.x-a[0],from.z-a[1]]; return K }
function rootAt(K,q,p){ const {W,s,yaw}=K,r=take(K,q,p); let x=r[0]-s*W.side,z=r[1]+W.fwd; const b=K.app*(1-ss(-.66,-.15,q)),co=cos(b),si=sin(b),x1=co*x+si*z,z1=-si*x+co*z,c=cos(yaw),n=sin(yaw); return [K.ball[0]+(c*x1+n*z1)*U,K.ball[1]+(-n*x1+c*z1)*U,yaw+r[2]+b] }
export const fitPlan=(H,K)=>K;
export function kickerIdle(H,spot,ball,time,s){ const p=H.a,yaw=atan2(ball[0]-spot.x,ball[2]-spot.z); A.idle(p,time,s,.10);
 // light on the toes, eyes from the ball to the goal and back
 const b=max(0,sin(time*5.2))*.018; p[F.py]+=b-.01; p[F.L+3]=p[F.R+3]=b*6; const g=ss(.2,.5,sin(time*.8)); p[F.hpitch]=mix(.26,.02,g); p[F.hyaw]=s*.12*g; p[F.AL]=p[F.AR]=.2;p[F.AL+3]=p[F.AR+3]=.62;p[F.AL+1]=p[F.AR+1]=.30; p[F.L+2]=-s*.05;p[F.R+2]=s*.05;
 put(H,p,spot.x,0,spot.z,yaw); H.mood=null; smile(H,.12,.05) }
export function kickerAt(H,K,t){ const a=H.a,c=H.c,q=t-KICK_AT,{W,s}=K,X=K.fix; let [x,z,yaw]=rootAt(K,q,a); const go=ss(0,.30,t),lag=1-ss(.02,.44,t); x+=K.gap[0]*lag;z+=K.gap[1]*lag; if(go<1){ A.idle(c,t,0,.10);lerpPose(a,c,a,go) }
 // the kicking foot: turned and locked for this kind of strike just before contact, released through the follow-through
 const k=s>0?F.R:F.L,o=s>0?F.L:F.R,on=ss(-.13,-.015,q)*(1-ss(.05+(W.hold||0),.34+(W.hold||0),q)),hit=ss(-.075,-.005,q)*(1-ss(.0,.09,q)),lock=ss(-.13,-.015,q)*(1-ss(.10,.46,q)),fol=ss(.01,.20,q)*(1-ss(.34,.62,q));
 a[k+1]+=X.y*hit+W.rise*fol; a[k+3]+=X.pitch*lock; a[k+4]+=X.yaw*on; a[k+5]=mix(a[k+5],W.roll*PI/180,on); a[k+6]+=X.knee*ss(-.16,-.02,q)*(1-ss(.10,.36,q)); a[k]+=s*W.across*fol; a[k+1]=max(a[k+1],ANK*.95+max(0,sin(a[k+3]))*.105);
 if(K.type==='outside'){ a[F.cyaw]+=s*.16*fol;a[F.proll]+=0 } if(K.type==='chip'){a[F.cpitch]-=.14*ss(-.1,.02,q)*(1-ss(.2,.5,q));a[k+3]-=.5*ss(.0,.10,q)*(1-ss(.3,.5,q))}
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

// ---- free-kick keeper. k is the physics keeper: feet at (bx,by), body angle th, crouch, mode
export function keeperPose(H,k,time){ const p=H.a,s=sign(k.th)||1,lean=abs(k.th),c=k.crouch||0; const fly=k.mode==='dive'?ss(.05,.7,lean):k.mode==='jump'?ss(0,.25,k.by+lean):0; const step=sin(time*6.5);
 A.idle(p,time,0,.72+.5*c); p[F.L]=.17;p[F.R]=-.17; const hop=max(0,step)*.02*(1-fly)*(1-c); p[F.py]+=hop; p[F.AL]=p[F.AR]=.75+.35*c;p[F.AL+1]=p[F.AR+1]=.62-.25*c;p[F.AL+3]=p[F.AR+3]=.95-.4*c;p[F.hpitch]=-.10; let ry=0;
 if(k.caught){ A.holdBall(p,1);p[F.hy]=1.0 }
 else if(fly>0||k.mode==='jump'){ const lay=fly*(k.mode==='dive'?1:.2),near=s>0?F.L:F.R,o=s>0?F.R:F.L; p[F.py]=mix(p[F.py],-.045,fly);p[F.cpitch]=mix(p[F.cpitch],.06,fly);p[F.ppitch]=mix(p[F.ppitch],0,fly);p[F.croll]=-s*.16*lay; p[near+1]=mix(ANK,.24,lay);p[near+2]=mix(0,-.20,lay);p[near+3]=mix(0,.8,fly);p[o+1]=mix(ANK,.42,lay);p[o]=mix(p[o],-s*.05,lay);p[o+2]=mix(0,.13,lay);p[o+3]=mix(0,.6,fly);
  p[F.hold]=ss(0,.35,max(fly,k.by*2));p[F.hx]=s*.04*lay;p[F.hy]=mix(1.25,1.70,fly);p[F.hz]=mix(.3,.13,fly);p[F.spread]=.105; p[F.hpitch]=-.15*fly; ry=.115*lay*sin(min(PI/2,lean)) }
 else if(lean>.02){p[F.hold]=ss(.02,.2,lean);p[F.hx]=s*.10;p[F.hy]=mix(1.35,.35,c);p[F.hz]=.36;p[F.spread]=.10}
 p[F.rroll]=-k.th; p[F.ry]=ry+k.by/U; put(H,p,k.bx+(fly?0:step*.03*(1-c)),0,k.z,0); smile(H,.05,-.1); eyes(H,0,-.001) }

// ---- penalty keeper: the skeleton the server tests saves against (dive.js), dressed in the skinned player
const m=new T.Matrix4,V3=T.Vector3,Q=T.Quaternion,v=()=>new V3,X=new V3(1,0,0),Z=new V3(0,0,1),A35=35*PI/180; const q1=new Q,q2=new Q,t4=v(),t5=v(),t3=v();
function basis(out,down,fwd){t4.copy(down).negate();t5.crossVectors(t4,fwd).normalize();t3.crossVectors(t5,t4).normalize();m.makeBasis(t5,t4,t3);return out.setFromRotationMatrix(m)}
function bend(a,to,pole,l1,l2){ const d=v().subVectors(to,a);let l=d.length();const k=max(1,l/((l1+l2)*.998));l1*=k;l2*=k;d.divideScalar(l);const x=(l*l+l1*l1-l2*l2)/(2*l),h=Math.sqrt(max(0,l1*l1-x*x));pole.addScaledVector(d,-pole.dot(d)).normalize();return v().copy(a).addScaledVector(d,x).addScaledVector(pole,h)}
export function keeperFrom(H,g,time=0){ const P=H.P,b=P.bones,n=Object.fromEntries(b.map((x,i)=>[x.name,i])),R0=P.rest||(P.rest=b.map(x=>x.position.clone())); if(!H.rest){const d=defaultPose();P.set(d,0,0,0);H.rest=REST} const R=H.rest;
 P.group.position.set(g.base[0],0,g.base[2]);P.group.rotation.set(0,0,0);P.tilt.position.set(0,0,0);P.tilt.rotation.set(0,0,0); const L=a=>new V3((a[0]-g.base[0])/U,a[1]/U,(a[2]-g.base[2])/U);
 const pq=new Q().setFromRotationMatrix(m.makeBasis(new V3(...g.right),new V3(...g.up),new V3(...g.front))),base=L(g.base),up=v().set(...g.up); const place=(i,par,from,q)=>{b[i].position.copy(R[i]).sub(R[par]).applyQuaternion(from).add(b[par].position);b[i].quaternion.copy(q)};
 // the torso is a little shorter than the skeleton: shoulders are what the arms need, so lift it by half the gap
 b[0].position.copy(base).addScaledVector(up,-.02);b[0].quaternion.copy(pq); place(1,0,pq,pq);place(2,1,pq,pq);b[2].position.addScaledVector(up,.03);place(3,2,pq,pq); const hq=new Q().copy(pq).slerp(new Q(),.35); place(4,3,pq,hq);
 for(const a of g.arms){ const k=a.s>0?'L':'R',s=a.s,i=n['arm'+k],sh=v().copy(R[i]).sub(R[2]).applyQuaternion(pq).add(b[2].position),elb=L(a.elbow),palm=L(a.palm),dir=v().subVectors(palm,elb).normalize(),wr=palm.addScaledVector(dir,-.05),pole=v().subVectors(elb,sh).add(new V3(0,-.02,-.02)); const LU=R[n['fore'+k]].distanceTo(R[i]),LF=R[n['hand'+k]].distanceTo(R[n['fore'+k]]),el=bend(sh,wr,pole,LU,LF);
  const fw=v().set(...g.front),fix=q1.setFromAxisAngle(Z,-s*A35).clone(); b[i].position.copy(sh);basis(b[i].quaternion,v().subVectors(el,sh).normalize(),fw).multiply(fix); b[i+1].position.copy(el);basis(b[i+1].quaternion,v().subVectors(wr,el).normalize(),fw).multiply(fix); b[i+2].position.copy(wr);b[i+2].quaternion.copy(b[i+1].quaternion);b[i+2].scale.setScalar(1.28) }
 for(const l of g.legs){ const k=l.s>0?'L':'R',i=n['thigh'+k],hp=v().copy(R[i]).sub(R[0]).applyQuaternion(pq).add(b[0].position),an=L(l.foot),kn0=L(l.knee); const fq=new Q().setFromEuler(new T.Euler(l.tilt*.75,l.s*(.19+l.tilt*.31),l.s*l.tilt*.86)); an.add(new V3(0,ANK-.071/U,0).applyQuaternion(fq)); const pole=v().subVectors(kn0,hp).addScaledVector(v().set(...g.front),.12),kn=bend(hp,an,pole,R[i].distanceTo(R[i+1]),R[i+1].distanceTo(R[i+2])); const kf=v().copy(pole);
  b[i].position.copy(hp);basis(b[i].quaternion,v().subVectors(kn,hp).normalize(),kf);b[i+1].position.copy(kn);basis(b[i+1].quaternion,v().subVectors(an,kn).normalize(),kf);b[i+2].position.copy(an);b[i+2].quaternion.copy(fq);b[i+3].position.copy(R[i+3]).sub(R[i+2]).applyQuaternion(fq).add(an);b[i+3].quaternion.copy(fq) } }
import meta from './player-meta.json';
const REST=meta.names.map(k=>new V3(...meta.bones[k]));

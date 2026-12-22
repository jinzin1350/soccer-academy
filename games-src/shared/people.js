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
const HOW={inside:['curl',34,.85],outside:['laces',12,.8],laces:['laces',24,1],dip:['laces',20,.75],knuckle:['laces',16,.6],chip:['chip',22,.6]};
export const waitSpot=(ball,f,s)=>new T.Vector3(ball[0],0,ball[2]).addScaledVector(f,-2.35).addScaledVector(new T.Vector3(-f.z,0,f.x),-s*.78);
// s: 1 right foot, -1 left foot
export function planKick(ball,shot,s,from){
 const type=strikeType(shot,s),[style,app,pow]=HOW[type],yaw=atan2(shot.v[0],shot.v[2]),C=A.CONTACT[style],foot=-s,dx=sin(yaw),dz=cos(yaw),lx=dz,lz=-dx;
 const K={type,style,pow,yaw,C,foot,from:from.clone(),ball:[ball[0],ball[2]],h:sat((shot.v[1]/hypot(shot.v[0],shot.v[2])-.1)/.25),T:[]};
 // body behind the ball at contact, the ball just inside the kicking foot
 const ex=ball[0]-dx*FWD-lx*foot*.10*U,ez=ball[2]-dz*FWD-lz*foot*.10*U,a=yaw+foot*-app*PI/180,cx=ex-sin(a)*1.0,cz=ez-cos(a)*1.0;
 const at=u=>{const v=1-u;return [v*v*from.x+2*u*v*cx+u*u*ex,v*v*from.z+2*u*v*cz+u*u*ez]}; const arc=[0];let L=0,p=at(0);for(let i=1;i<=40;i++){const q=at(i/40);L+=hypot(q[0]-p[0],q[1]-p[1]);arc.push(L);p=q}
 const dt=1/120,shape=t=>{const q=t-KICK_AT;return ss(0,.26,t)*(1-.66*ss(-C*1.05,.02,q))*(1-ss(.02,.55,q))}; let D=0;for(let t=0;t<KICK_AT;t+=dt)D+=shape(t)*dt; const V=L/D; let d=0,ph=0;const rows=K.T;
 for(let i=0;i<=240;i++){ const t=i*dt,v=V*shape(t); let x,z,y; if(d<=L){let k=1;while(k<40&&arc[k]<d)k++;const u=(k-1+(d-arc[k-1])/(arc[k]-arc[k-1]||1))/40,q=at(sat(u)),n=at(sat(u+.02)),m=at(sat(u-.02));x=q[0];z=q[1];y=atan2(n[0]-m[0],n[1]-m[1])}else{x=ex+dx*(d-L);z=ez+dz*(d-L);y=yaw}
  rows.push([x,z,y,v,ph]); d+=v*dt; ph+=A.strideRate(v/U)*dt*(v>.15?1:0) }
 // the kicking foot has just pushed off when the swing starts
 const i0=Math.round((KICK_AT-C)/dt),want=foot>0?.42:.92,off=want-rows[i0][4]; for(const r of rows)r[4]+=off; K.V=V; return K }
export const fitPlan=(H,K)=>K;
export function kickerIdle(H,spot,ball,time,s){ const p=H.a,yaw=atan2(ball[0]-spot.x,ball[2]-spot.z); A.idle(p,time,s,.10);
 // light on the toes, eyes from the ball to the goal and back
 const b=max(0,sin(time*5.2))*.018; p[F.py]+=b-.01; p[F.L+3]=p[F.R+3]=b*6; const g=ss(.2,.5,sin(time*.8)); p[F.hpitch]=mix(.26,.02,g); p[F.hyaw]=s*.12*g; p[F.AL]=p[F.AR]=.2;p[F.AL+3]=p[F.AR+3]=.62;p[F.AL+1]=p[F.AR+1]=.30; p[F.L+2]=-s*.05;p[F.R+2]=s*.05;
 put(H,p,spot.x,0,spot.z,yaw); H.mood=null; smile(H,.12,.05) }
export function kickerAt(H,K,t){ const n=K.T.length-1,f=max(0,min(n-.001,t*120)),i=f|0,k=f-i,r0=K.T[i],r1=K.T[i+1]; const x=mix(r0[0],r1[0],k),z=mix(r0[1],r1[1],k),v=mix(r0[3],r1[3],k),ph=mix(r0[4],r1[4],k); const q=t-KICK_AT,ts=q+K.C,len=A.KICKLEN[K.style]*1.06;
 // the body squares up to the shot during the last stride, and opens a little first
 const tan=r0[2]+angle(r0[2],r1[2])*k,yaw=tan+angle(tan,K.yaw)*ss(-K.C*1.15,.05,q); const a=H.a,b=H.b,c=H.c; A.idle(b,t,0,.05); A.run(a,v/U,0,1,((ph%1)+1)%1); lerpPose(a,b,a,ss(.2,1.0,v));
 a[F.hpitch]+=.30*ss(.05,.3,t)*(1-ss(.1,.3,q)); // watching the ball
 if(ts>0){ const wx=K.ball[0]-x,wz=K.ball[1]-z,co=cos(yaw),si=sin(yaw),bx=(wx*co-wz*si)/U,bz=(wx*si+wz*co)/U; b.set(a); const tt=min(ts,len); A.strike(b,{style:K.style,foot:K.foot,dir:angle(yaw,K.yaw),bx,bz,h:K.h,pow:K.pow,slip:0},tt);
  if(K.type==='outside'){const o=K.foot>0?F.L:F.R,w=ss(.35,.9,tt/K.C)*(1-ss(1.5,2.4,tt/K.C));b[o+4]-=.42*w;b[o]+=K.foot*.16*ss(1,1.7,tt/K.C)*(1-ss(2,3,tt/K.C))}
  power(b,K,tt/K.C);
  // after the plant the standing foot lets go once the body has passed it
  lerpPose(a,a,b,ss(0,.10,ts)*(1-ss(len-.26,len,ts))) }
 let turn=0; if(H.mood&&q>.5){ const w=ss(.5,.78,q)*ss(0,.28,H.moodT); mood(c,H.mood,H.moodT); lerpPose(a,a,c,w); if(H.mood==='jump')turn=K.foot*2.5*w*ss(.1,.75,H.moodT) }
 put(H,a,x,0,z,yaw+turn); const e=ss(-.4,-.1,q)*(1-ss(.05,.2,q)); smile(H,H.mood==='sad'?0:H.mood?mix(.2,1,ss(.5,.8,q)):.15*(1-e),e*.12+(H.mood==='sad'?-.25*ss(.5,.9,q):0)); eyes(H,0,-.004*e) }
// the free kick is a bigger strike than one in a street match: heel up to the hip, chest open, arms wide,
// then a full follow-through that lifts him onto his toes
function power(p,K,u){ const s=K.foot,k=s>0?F.L:F.R,o=s>0?F.R:F.L,ar=s>0?F.AR:F.AL,ak=s>0?F.AL:F.AR,w=K.pow,back=ss(.12,.55,u)*(1-ss(.60,.93,u)),thru=ss(1.05,1.6,u)*(1-ss(2.1,3,u));
 p[k+1]+=.20*w*back; p[k+2]-=.05*w*back; p[k+3]+=.35*w*back; p[F.cpitch]+=(-.26*back+.16*ss(.7,1.05,u)*(1-ss(1.3,2,u)))*w; p[F.cyaw]+=s*.24*w*back; p[F.croll]+=s*.13*w*ss(.3,.9,u)*(1-ss(1.6,2.6,u)); p[F.proll]+=s*.07*w*ss(.3,.9,u)*(1-ss(1.6,2.6,u)); p[F.py]-=.035*back*w;
 p[ar+1]=mix(p[ar+1],1.55,.8*w*back); p[ar]=mix(p[ar],-.35,.6*w*back); p[ar+3]=mix(p[ar+3],.25,w*back); p[ar]=mix(p[ar],1.25,.7*w*thru); p[ar+1]=mix(p[ar+1],.55,.6*w*thru);
 p[ak]=mix(p[ak],.85,.7*w*back); p[ak]=mix(p[ak],-1.15,.7*w*thru);p[ak+1]=mix(p[ak+1],.95,.7*w*thru);
 p[o+1]+=.035*w*thru; p[o+3]+=.42*w*thru; p[F.py]+=.03*w*thru; p[F.cpitch]+=.10*w*thru }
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

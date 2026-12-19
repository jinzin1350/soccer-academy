import * as THREE from "three";
import { SOLE, atContact } from "./boots.js";
import { R } from "./physics.js";

// Coordinates are metres in a shot frame. X points to the kicking side, Z to the target.
// The same plans are sampled directly by the live match and by the goal replay.
export const RUN=.7, STRIKE=.36, KICK_AT=RUN+STRIKE*.42;
const V=THREE.Vector3,Q=THREE.Quaternion,E=THREE.Euler,D=Math.PI/180;
const blend=(a,b,t)=>a+(b-a)*t;
const sat=t=>Math.min(1,Math.max(0,t));
function smooth(t){t=sat(t);return t*t*(3-2*t)}
const right=d=>new V(-d.z,0,d.x);
const yaw=d=>Math.atan2(d.x,d.z);
const rotate=(yaw,pitch=0,roll=0)=>new Q().setFromEuler(new E(pitch,yaw,roll,'YXZ'));
const plus=(a,b)=>a.clone().add(b);
const along=(K,x,z)=>K.d.clone().multiplyScalar(z).addScaledVector(K.r,x);
function pos(K,x,y,z){const p=along(K,x,z).add(K.B);p.y=y;return p}
function orient(K,turn,pitch,roll=0){return rotate(K.yaw-K.s*turn*D,pitch*D,-K.s*roll*D)}
function limbs(j,s){
  const pair=k=>({hip:j['hip'+k],knee:j['kn'+k],boot:j['boot'+k],arm:j['sh'+k],elbow:j['el'+k]});
  return s===1?[pair('L'),pair('R')]:[pair('R'),pair('L')]
}
// Approach, target boot yaw and pitch, lateral offset, contact height, support foot,
// finish across the body (negative) or outwards (positive), swing height and reach.
const STYLE={
 inside:  {app:36,turn:55,point: 9,x: .038,h:.104,stand:-.217,across:-.34,high:.60,reach:.51,lean:.14,knee:34},
 outside: {app: 9,turn:-23,point:31,x:-.060,h:.153,stand:-.335,across:.43,high:.54,reach:.39,lean:.19,knee:-8},
 laces:   {app:20,turn: 6,point:47,x: .006,h:.191,stand:-.225,across:-.13,high:.76,reach:.685,lean:.24,knee:6},
 dip:     {app:16,turn: 4,point:41,x: .008,h:.190,stand:-.223,across:-.09,high:.39,reach:.34,lean:.32,knee:5},
 knuckle: {app:12,turn: 1,point:39,x: .004,h:.173,stand:-.220,across:-.04,high:.26,reach:.20,lean:.28,knee:3}
};
export function strikeType(shot,s){
  if(shot.knuckle)return 'knuckle';
  if(shot.top&&Math.abs(shot.wy)<28)return 'dip';
  if(shot.wy*s>12)return 'inside';
  if(shot.wy*s<-12)return 'outside';
  return 'laces'
}
export function waitSpot(ball,toGoal,s){
  return new V(ball[0],0,ball[2]).addScaledVector(toGoal,-2.1).addScaledVector(right(toGoal),-s*1.15)
}
export function planKick(ball,shot,s,from){
  const type=strikeType(shot,s),st=STYLE[type],d=new V(shot.v[0],0,shot.v[2]).normalize();
  const K={type,st,s,from:from.clone(),B:new V(ball[0],0,ball[2]),d,r:right(d).multiplyScalar(s),yaw:yaw(d),
    lift:sat((shot.v[1]/Math.hypot(shot.v[0],shot.v[2])-.1)/.25)};
  K.stand=pos(K,st.stand,SOLE,-.155);
  K.app=along(K,Math.sin(st.app*D),Math.cos(st.app*D));
  K.plant=pos(K,st.stand+.067,0,-.474);
  K.W=K.plant.clone().addScaledVector(K.app,-.84);
  return K
}

// Monotone cubic interpolation. The velocity at impact comes from both adjoining arcs.
function curve(rows,t){
  let i=0;while(i<rows.length-2&&t>rows[i+1][0])i++;
  const a=rows[i],b=rows[i+1],span=b[0]-a[0],u=sat((t-a[0])/span);
  function slope(i,j){
    if(!i||i===rows.length-1)return 0;
    const l=rows[i-1],m=rows[i],r=rows[i+1];
    const p=(m[j]-l[j])/(m[0]-l[0]),q=(r[j]-m[j])/(r[0]-m[0]);
    return p*q<=0?0:2*p*q/(p+q)
  }
  return a.map((v,j)=>blend(v,b[j],smooth(u))+span*u*(1-u)*((1-u)*slope(i,j)-u*slope(i+1,j)))
}
export function fitPlan(P,K,ball){
  const [leg]=limbs(P.j,K.s),a=K.st,contact=orient(K,a.turn,a.point);
  const z=atContact(leg.boot,contact,pos(K,a.x,a.h,0),a.h,K.d,new V(...ball),R);
  K.contact=pos(K,a.x,a.h,z);
  const A=a.across,H=a.high+K.lift*.053,F=a.reach;
  const x=a.x,y=a.h,T=a.turn,p=a.point;
  const wind=K.type==='inside'?.10:K.type==='outside'?-.14:-.026;
  // Time relative to impact, ankle X Y Z, horizontal turn, toe-down pitch, knee direction.
  K.arc=[
    [-.282,wind-.09,.112,-.963, a.app,19, a.app],
    [-.214,wind-.06,.371,-1.065, a.app,83, a.app],
    [-.1512,wind,.768,-1.142, a.app,126, a.app],
    [-.115,wind+.032,.942,-1.039, T*.50,143,a.knee*.65],
    [-.078,wind+.041,.775,-.896,T*.71,126,a.knee*.78],
    [-.044,blend(wind,x,.49),.431,-.734,T*.9,91,a.knee*.91],
    [-.019,x-A*.08,y+.047,z-.271,T,p+21,a.knee],
    [0,x,y,z,T,p,a.knee],
    [.025,x+A*.18,y+.064,z+.294,T*.95,p*.63,a.knee*.90],
    [.078,x+A*.61,blend(y,H,.78),F*.79,T*.68,p*.18,a.knee*.63],
    [.145,A,H,F,T*.37,-8,0],
    [.220,A*.91,H*.86,F+.017,T*.24,-6,0],
    [.302,blend(A,.072,.75),.258,.47,T*.12,-5,4],
    [.355,.070,SOLE,.477,4,0,5],
    [.62,.070,SOLE,.477,4,0,5]
  ];
  return K
}
// Footfalls along the original curved approach, fixed while carrying weight.
function route(K,t){
  const u=sat(t/RUN),v=1-u;
  return K.from.clone().multiplyScalar(v*v).addScaledVector(K.W,2*u*v).addScaledVector(K.plant,u*u)
}
function runningFoot(K,t,kick){
  const starts=kick?[0,.185,.532]:[0,.355,RUN];
  const anchors=starts.map((v,i)=>{
    if(!kick&&i===2)return K.stand.clone();
    const p=route(K,v).addScaledVector(K.r,kick?.113:-.113);
    p.addScaledVector(K.app,i?.082:kick?-.08:.065);p.y=SOLE;return p
  });
  let i=t>starts[1]?1:0;
  let u=sat((t-starts[i]-(i||!kick?.095:0))/(starts[i+1]-starts[i]-(i||!kick?.095:0)));
  let lift=Math.sin(u*Math.PI),pt=anchors[i].lerp(anchors[i+1],smooth(u));
  pt.y+=lift*lift*(i?.194:.108);
  return {pt,rot:orient(K,K.st.app, lift*lift*(u<.5?33:33-76*(u-.5)))}
}
const down=new V(0,-1,0);
const rotTo=(a,b)=>new Q().setFromUnitVectors(down,b.clone().sub(a).normalize());
// Two-link inverse kinematics with an explicit bending plane. The knee points
// forward even when the trailing heel is higher than the hips.
function legPose(leg,hip,target,bootRot,parent,forward){
  const ray=target.clone().sub(hip),length=ray.length(),d=ray.normalize();
  const l1=.42,l2=.40;
  const a=(length*length+l1*l1-l2*l2)/(2*length);
  const h=Math.sqrt(Math.max(0,l1*l1-a*a));
  const side=right(forward),pole=side.clone().cross(d).normalize();
  const knee=hip.clone().addScaledVector(d,a).addScaledVector(pole,h);
  const thigh=rotTo(hip,knee),shin=rotTo(knee,target);
  leg.hip.quaternion.copy(parent).invert().multiply(thigh);
  leg.knee.quaternion.copy(thigh).invert().multiply(shin);
  leg.boot.quaternion.copy(shin).invert().multiply(bootRot)
}
function legs(P,K,feet,hipY){
  const {root,j}=P,pelvis=j.pelvis,links=limbs(j,K.s);
  const parent=root.quaternion.clone().multiply(pelvis.quaternion);
  const hips=links.map(l=>l.hip.position.clone().applyQuaternion(parent).add(root.position));
  // The front studs, toe and heel can each be the lowest point during rollover.
  for(const f of feet){
    const normal=new V(0,1,0).applyQuaternion(f.rot.clone().invert());
    const height=(z,depth)=>depth*normal.y-z*normal.z;
    f.pt.y=Math.max(f.pt.y,height(.136,SOLE),height(-.050,SOLE),
      height(.170,.049),height(.197,.037),height(-.075,.049))
  }
  // Constrain the pelvis to the reachable volume instead of stretching either knee.
  for(let i=0;i<2;i++){
    const h=hips[i],f=feet[i].pt;
    const z=.816**2-(h.x-f.x)**2-(h.z-f.z)**2;
    hipY=Math.min(hipY,f.y-h.y+Math.sqrt(Math.max(.001,z)))
  }
  pelvis.position.y=hipY;
  for(let i=0;i<2;i++){
    hips[i].y+=hipY;
    const f=feet[i],kneeDir=along(K,Math.sin(f.pole*D),Math.cos(f.pole*D));
    legPose(links[i],hips[i],f.pt,f.rot,parent,kneeDir)
  }
}
export function kickerIdle(P,spot,ball,time,s){
  const d=new V(ball[0]-spot.x,0,ball[2]-spot.z).normalize();
  const K={d,r:right(d).multiplyScalar(s),yaw:yaw(d),s,B:spot};
  const {root,j}=P,b=Math.sin(time*2.2);
  root.position.copy(spot);root.rotation.set(0,K.yaw,0);j.pelvis.rotation.set(0,0,0);
  legs(P,K,[{pt:pos(K,.113,SOLE,-.08),rot:orient(K,6,0),pole:6},
    {pt:pos(K,-.113,SOLE,.065),rot:orient(K,-6,0),pole:-6}],.94+b*.004);
  const [k,l]=limbs(j,s);
  for(const [arm,sign] of [[k,-s],[l,s]]){
    arm.arm.rotation.set(.1,0,sign*(.15+b*.02));arm.elbow.rotation.set(-.4,0,0)
  }
  j.torso.rotation.set(.12,0,0);j.head.rotation.set(.12,0,0)
}
export function kickerAt(P,K,t){
  const {root,j}=P,[kick,stand]=limbs(j,K.s),s=K.s,a=K.st;
  const q=t-KICK_AT,load=smooth((q+.282)/.1308),finish=smooth((q-.06)/.41);
  const u=smooth((q+.152)/.274),recover=smooth((q-.26)/.34);
  const phase=4*Math.PI*t/RUN,run=Math.sin(phase)*(1-load);
  const plant=smooth((q+.25)/.19);
  const runDir=K.plant.clone().sub(K.W).multiplyScalar(sat(t/RUN))
    .addScaledVector(K.W.clone().sub(K.from),1-sat(t/RUN)).normalize();
  const runningAngle=Math.atan2(runDir.dot(K.r),runDir.dot(K.d));
  // Body carries over the loaded leg, then steps forward to regain balance.
  const body=curve([
    [-.1512,a.stand+.067,-.474,.888,a.app+10,.082],
    [-.071,a.stand+.084,-.407,.904,a.app*.77,.142],
    [0,a.stand+.119,-.343,.939,3,.192],
    [.112,a.stand+.139,-.139,.939,-18,.134],
    [.240,a.stand+.162,.014,.92,-24,.09],
    [.402,-.067,.184,.917,-13,.04],
    [.60,-.038,.296,.939,-5,0]
  ],q);
  const [,x,z,up,hipTurn,roll]=body;
  root.position.copy(route(K,t));
  if(t>RUN)root.position.copy(pos(K,x,0,z));
  root.rotation.set(0,K.yaw,0);
  j.pelvis.rotation.set(0,-s*blend(runningAngle,hipTurn*D,load),-s*roll*load,'YXZ');
  const f=runningFoot(K,t,true),g=runningFoot(K,t,false);
  const [,ax,ay,az,turn,pitch,pole]=curve(K.arc,q);
  f.pt.lerp(pos(K,ax,ay,az),load);
  f.rot.slerp(orient(K,turn,pitch),load);f.pole=blend(a.app,pole,load);
  g.pole=blend(a.app,-3,plant);
  g.rot.slerp(orient(K,0,0),smooth((q+.235)/.0838));
  if(t>=RUN){g.pt.copy(K.stand);g.rot.copy(orient(K,0,0))}
  if(q>.148){
    const step=sat((q-.305)/.285),arc=Math.sin(step*Math.PI);
    const heel=32*smooth((q-.148)/.157)*(1-smooth(step)),rad=heel*D;
    const pivot=pos(K,a.stand,.136*Math.sin(rad)+SOLE*Math.cos(rad),
      -.155+.136*(1-Math.cos(rad))+SOLE*Math.sin(rad));
    g.pt.copy(pivot).lerp(pos(K,-.158,SOLE,.185),smooth(step));g.pt.y+=arc*arc*.151;
    g.rot.copy(orient(K,-3*smooth(step),heel))
  }
  legs(P,K,[f,g],blend(.907+.031*Math.cos(phase*2),up,load));
  const balance=load*(1-recover),lift=K.lift*.085;
  j.torso.rotation.set(blend(.17,a.lean-lift+.1*u,balance),
    s*balance*blend(.29,-.205,u),-s*balance*(.055+.09*plant),'YXZ');
  j.head.rotation.set(.13+.187*balance*(1-finish),s*balance*(hipTurn*D*.62-.14),s*.16*balance);
  stand.arm.rotation.set(.66*run+balance*blend(-.88,.43,u),0,s*(.16+balance*blend(.96,.59,u)));
  kick.arm.rotation.set(-.66*run+balance*blend(.75,-.54,u),0,-s*(.16+balance*blend(.36,.72,u)));
  stand.elbow.rotation.set(blend(-.93,-.35,balance)+.47*recover,0,0);
  kick.elbow.rotation.set(blend(-.93,-.48,balance)+.47*recover,0,0)
}

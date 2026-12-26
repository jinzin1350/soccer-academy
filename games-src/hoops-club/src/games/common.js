// What several games share: somebody who shoots, floor marks, little helpers.
import {R} from '../ball.js'; import {shot,soft} from '../world.js'; import {look} from '../looks.js'; import {RIM} from '../place.js';
const {sin,cos,abs,min,max,PI,hypot,atan2,random}=Math; export const clamp=(v,a,b)=>max(a,min(b,v)),mix=(a,b,t)=>a+(b-a)*t,pick=a=>a[random()*a.length|0]; export const D=PI/180;
export const spot=(deg,d)=>[sin(deg*D)*d,cos(deg*D)*d]; // degrees from straight ahead, metres from the ring
export const seeded=s=>()=>{s=(s*16807+11)%2147483647;return s/2147483647};
export const PRAISE=['NICE!','SPLASH!','GOOD SHOT!','PERFECT!','BUCKETS!'];
// hold: he bends and rises. let go at the top. The nearer to the top, the straighter it flies
export class Shooter{ constructor(X,o={}){this.X=X;this.a=o.actor||X.actor(o.look||look('You'));this.b=o.ball||X.ball();this.jump=o.jump||0;this.win=o.win||.075;this.deg=o.deg;this.st='wait';this.t=-1.05;this.start=this.jump?-.86:-1.0;this.o={};this.err={side:0,long:0};this.speed=o.speed||1;this.auto=0;this.bank=!!o.bank;this.mir=!!o.mir}
 place(x,z){this.a.at(x,z,atan2(-x,-z));this.st='wait';this.t=-1.05;this.a.to('hold'+this.X.time,.2);this.rel=null}
 press(){if(this.st!=='wait')return false;this.st='go';this.t=this.start;this.rel=null;this.a.to('shot'+this.X.time,.14);return true}
 // k: how far the ring still has to close (0: now)
 get k(){return this.st==='go'?max(0,-this.t/(-this.start)):1}
 release(){if(this.st!=='go'||this.rel!==null)return null;this.rel=this.t;const e=this.t/this.win;this.q=max(0,1-max(0,abs(e)-1)/3);this.e=e;return e}
 fire(p){ const e=this.e,x=abs(e)<=1?0:(abs(e)-1)*Math.sign(e),d=hypot(p[0],p[2]);const n=()=>(random()+random()-1);const long=x*.11*(.6+d*.12)+this.err.long+n()*.035,side=this.err.side+n()*.03;const s=shot(p,{long,side,bank:this.bank,deg:this.deg});this.b.flight.go(p,s.vec);this.st='fly';this.f=0;this.dist=d;this.long=long;this.side=side;this.X.FX.whoosh();return s}
 step(dt){ const M=this.X.M,a=this.a,o=this.o,b=this.b; if(this.st==='go'){this.t+=dt*this.speed;if(this.rel===null&&this.t>this.win*1.5+.05){this.rel=this.t;this.e=this.t/this.win;this.q=max(0,1-(this.e-1)/3)}if(this.t>=0&&this.rel!==null){this.shootNow=true}} else if(this.st==='fly'){this.t+=dt*this.speed;this.f+=dt}
  a.step(dt,P=>this.st==='wait'?(this.idle?this.idle(P,a):M.holdPose(P,a.time)):M.shoot(P,this.st==='go'?min(0,this.t):max(.001,this.t),{jump:this.jump,time:a.time,...o,fault:o.fault}),{mir:this.mir});
  if(this.shootNow){this.shootNow=false;this.t=0;const p=a.ball();b.position.set(...p);this.fire(p)} if(this.st==='wait'||this.st==='go'){const p=a.ball();if(p){b.position.set(...p);b.visible=true}} else if(b.flight.on){b.flight.step(dt);b.flight.place(b)} }
}
// a glowing ring on the floor
export function mark(X,x,z,r=.42,col='#ffc83d',o=.85){const T=X.T,m=new T.Mesh(new T.RingGeometry(r*.80,r,40).rotateX(-PI/2),new T.MeshBasicMaterial({color:col,transparent:true,opacity:o,depthWrite:false}));m.position.set(x,.012,z);return X.thing(m)}
export function disc(X,x,z,r=.42,col='#ffc83d',o=.35){const T=X.T,m=new T.Mesh(new T.CircleGeometry(r,36).rotateX(-PI/2),new T.MeshBasicMaterial({color:col,transparent:true,opacity:o,depthWrite:false}));m.position.set(x,.010,z);return X.thing(m)}
export function arrow3(X,col='#ffc83d'){const T=X.T,s=new T.Shape;s.moveTo(-.16,0);s.lineTo(.16,0);s.lineTo(.16,.55);s.lineTo(.34,.55);s.lineTo(0,1);s.lineTo(-.34,.55);s.lineTo(-.16,.55);s.closePath();const m=new T.Mesh(new T.ShapeGeometry(s).rotateX(-PI/2),new T.MeshBasicMaterial({color:col,transparent:true,opacity:.9,side:T.DoubleSide,depthWrite:false}));m.position.y=.014;return X.thing(m)}
// the ring on the screen that closes round a point
export function ringUI(e,x,y,k,now){e.style.left=x+'px';e.style.top=y+'px';e.style.setProperty('--k',(1+min(1.3,k*1.3)).toFixed(3));e.classList.toggle('now',!!now)}
export const goalsMade=(k,k2,k3)=>[[`Make ${k}`,r=>r.made>=k],[`Make ${k2}`,r=>r.made>=k2],k3];
// The run to the ring: dribble, right, left, up. s: 1 from his right, -1 from his left (left hand). t: seconds from letting go
export class Drive{ constructor(X,o={}){Object.assign(this,{X,s:1,deg:38,dist:6.2,rate:1,win:.09,rx:.62,rz:.72,H:null},o);this.a=o.actor||X.actor(o.look||look('You'));this.b=o.ball||X.ball();this.H=this.H||new X.M.Handle({T:.52,hi:.74,x:.25,z:.34});this.reset()}
 reset(){const M=this.X.M;this.v=M.LAY.v;const u=[this.s*sin(this.deg*D),cos(this.deg*D)];this.u=u;this.t0=-1.05-(this.dist+M.layZ(-1.05))/this.v;this.t=this.t0;this.st='ready';this.err={side:0,long:0};this.e=null;this.H.side=-this.s;this.H.to=-this.s;this.H.want=this.H.go=null;this.H.t=0;const p=this.at(this.t);this.a.at(p[0],p[1],atan2(-u[0],-u[1]));this.a.to('ready'+this.X.time,.2);this.b.flight.on=false;this.b.visible=true}
 at(t){const M=this.X.M,z=t<-1.05?M.layZ(-1.05)+this.v*(t+1.05):M.layZ(t);return [this.s*this.rx-this.u[0]*z,this.rz-this.u[1]*z]}
 // where a foot will land, and when
 foot(i){const M=this.X.M,q=[[-.98,-.70,-.09],[-.66,-.36,.08]][i],z=M.layZ((q[0]+q[1])/2)+.02+M.layZ(0)*0,x=q[2]*this.s,p=this.at(-9);const cx=this.s*this.rx-this.u[0]*z,cz=this.rz-this.u[1]*z,yaw=atan2(-this.u[0],-this.u[1]);return [cx+x*cos(yaw),cz-x*sin(yaw)]}
 up(){if(this.e!==null||this.t<-.45)return null;this.e=this.t/this.win;return this.e}
 fire(){const X=this.X,p=this.a.ball(),e=this.e??2.5,x=abs(e)<=1?0:(abs(e)-1)*Math.sign(e),n=()=>random()+random()-1;const w=soft(p,!this.front),s=shot(p,{bank:!this.front,side:w.side+this.s*x*.09+this.err.side+n()*.015,long:w.long+x*.10+this.err.long,deg:w.deg});this.b.position.set(...p);this.b.flight.go(p,s.vec);this.st='fly';this.f=0}
 step(dt){ const X=this.X,M=X.M,a=this.a,H=this.H,b=this.b; if(this.st==='ready'){H.step(dt);for(const e of H.ev.splice(0))if(e==='floor')X.FX.bounce(.4);a.step(dt,P=>{M.dribbleBody(P,H,a.time,.35);return H.pose(P)});b.position.set(...a.ball());return}
  if(this.st==='run'){const k=this.t>-1.05?this.rate:1;this.t+=dt*k;if(this.t<-1.05){H.step(dt);for(const e of H.ev.splice(0))if(e==='floor')X.FX.bounce(.7)}if(this.t>=0&&(this.e!==null||this.t>this.win*1.6)){if(this.e===null)this.e=2.5;this.go=true}} else if(this.st==='fly'){this.t+=dt;this.f+=dt}
  const p=this.at(this.t);a.x=p[0];a.z=p[1];a.yaw=atan2(-this.u[0],-this.u[1]);const run=this.t<-1.05;a.to(run?'run':'lay'+this.n0,run?.2:.16);a.step(dt,P=>{if(run){a.legs(P,.35);const q=H.pose(P,{fwd:.6});return q}const tt=this.st==='run'?min(0,this.t):this.t;return M.layup(P,tt===0&&this.st==='fly'?.001:tt,{time:a.time})},{mir:!run&&this.s<0});
  if(this.go){this.go=false;this.t=0;this.fire()} else if(this.st==='run')b.position.set(...(a.ball()||[0,0,0])); else {b.flight.step(dt);b.flight.place(b)} }
}
// pull the ball through the air from p to q. kind: chest, bounce, over. u: 0..1
export function passPath(p,q,kind,u){const x=mix(p[0],q[0],u),z=mix(p[2],q[2],u);let y;if(kind==='bounce'){const k=.62;y=u<k?mix(p[1],R,(u/k)**1.35):R+(q[1]-R)*sin((u-k)/(1-k)*PI/2)}else y=mix(p[1],q[1],u)+(kind==='over'?1.05:.16)*sin(PI*u);return [x,y,z]}

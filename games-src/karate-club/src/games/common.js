// What the games share: a student who can do every technique, targets to hit, and little helpers.
import {look,side} from '../looks.js'; import * as M from '../moves.js';
const {sin,cos,abs,min,max,PI,hypot,atan2,random}=Math; export const clamp=(v,a,b)=>max(a,min(b,v)),mix=(a,b,t)=>a+(b-a)*t,pick=a=>a[random()*a.length|0],D=PI/180; const F=M.F;
export const seeded=s=>()=>{s=(s*16807+11)%2147483647;return s/2147483647};
export const HAND=['jab','reverse','lunge','backfist','hammer','knifestrike','palmheel','uppercut','elbow'],KICK=['front','round','side','back','crescent','axe','hook'],BLOCK=['rising','outside','down','inside','knifeblock'];
export const NAME=k=>M.T[k].name; export const LAST=a=>a[a.length-1];
// where a technique touches: x, y, z from the place he stands on
const OFF={jab:.085,reverse:.085,lunge:.085,uppercut:.02,backfist:.03,hammer:.075,knifestrike:.10,palmheel:.03,front:.07,round:.03,side:.05,back:.06,hook:.0,crescent:.02,axe:.02},cache={};
export function contact(k,h){ const id=k+(h??''); if(cache[id])return cache[id]; const P=M.defaultPose?M.defaultPose():new Float32Array(F.N); M.tech(P,k,M.T[k].hit,{h}); const kick=M.T[k].kind==='kick',left=M.T[k].LH&&(k==='jab'||k==='backfist'); let o; if(k==='elbow')o=[.02,1.10,.52]; else if(kick)o=[P[F.R],P[F.R+1]+(k==='front'?.05:0),P[F.R+2]+OFF[k]]; else {const q=left?F.HL:F.HR;o=[P[q+1],P[q+2]+(k==='uppercut'?.09:0),P[q+3]+OFF[k]]} return cache[id]=o }
export const reach=(k,h)=>contact(k,h)[2];
// ---- one student on the mat
export class Fighter{ constructor(X,o={}){this.X=X;this.a=o.actor||X.actor(o.look||look('You',o.belt||'white'),o.x||0,o.z||0,o.yaw||0);this.st='guard';this.t=0;this.mir=!!o.mir;this.rate=1;this.v=0;this.on=null;this.o={};this.calm=o.calm}
 get x(){return this.a.x} get z(){return this.a.z}
 at(x,z,yaw){this.a.at(x,z,yaw);this.free();return this} free(){this.st='guard';this.k=null;this.a.to('g'+this.X.time,.2)}
 get busy(){return this.st!=='guard'&&this.st!=='pose'}
 // k: technique. aim: a point [x,z] that the hand or foot should reach; he slides up to `max` metres to get there
 do(k,o={}){ const a=this.a,m=M.T[k];this.k=k;this.st='tech';this.t=o.from||0;this.o=o;this.rate=o.rate||1;this.hit=false;this.gx=this.gz=0;if(o.aim){const dx=o.aim[0]-a.x,dz=o.aim[1]-a.z,d=hypot(dx,dz),q=clamp(d-reach(k,o.h)*a.K,-(o.max??.5),o.max??.5);this.gx=dx/d*q;this.gz=dz/d*q}this.gT=max(.05,m.hit-this.t);a.to('t'+this.X.time,o.ft||.09);return this }
 pose(fn,ft=.22){this.st='pose';this.fn=fn;this.t=0;this.a.to('p'+this.X.time,ft);return this}
 hurt(where){this.st='hurt';this.where=where;this.t=0;this.rate=1;this.a.to('h'+this.X.time,.05);this.a.brow=.4;return this}
 // hold a block for a moment
 block(k,o={}){this.do(k,{rate:1.5,...o});this.st='block';return this}
 step(dt){ const a=this.a,m=this.k?M.T[this.k]:null,t0=this.t; if(this.st==='tech'||this.st==='block'){ let r=this.rate;if(this.hold!==undefined&&this.t<this.hold)r=0; if(this.st==='block'&&this.t>=m.hit&&this.keep){r=0} this.t+=dt*r; const u=min(this.t,m.hit),u0=min(t0,m.hit),q=(u-u0)/this.gT;if(q>0){a.x+=this.gx*q;a.z+=this.gz*q} if(!this.hit&&this.t>=m.hit){this.hit=true;if(this.on&&this.st==='tech')this.on(this.k,this)} if(this.t>=m.dur&&(this.st==='tech'||this.st==='block')){if(m.step){a.shift(.64);this.mir=!this.mir}this.free();this.done?.()} }
  else if(this.st==='hurt'){this.t+=dt;if(this.t>.55){a.brow=0;this.free()}} else this.t+=dt;
  const st=this.st;a.step(dt,P=>{if(st==='tech'||st==='block'){if(this.st==='guard')return a.legs(P,{mir:this.mir,calm:this.calm})&&null;M.tech(P,this.k,this.t,this.o);this.mod?.(P)}else if(st==='hurt')M.hurt(P,this.where,this.t,a.time);else if(st==='pose')return this.fn(P,this.t,a)&&null;else a.legs(P,{mir:this.mir,calm:this.calm});return null},{mir:this.mir&&st!=='pose'}) }
}
// ---- a pad somebody holds. kind: wall (upright), up (face down), top (face up)
export function pad(X){ const T=X.T,g=new T.Group,mt=(c,r=.55)=>new T.MeshStandardMaterial({color:c,roughness:r}); const s=new T.Shape,w=.15,h=.19,r=.07;s.moveTo(-w+r,-h);s.lineTo(w-r,-h);s.quadraticCurveTo(w,-h,w,-h+r);s.lineTo(w,h-r);s.quadraticCurveTo(w,h,w-r,h);s.lineTo(-w+r,h);s.quadraticCurveTo(-w,h,-w,h-r);s.lineTo(-w,-h+r);s.quadraticCurveTo(-w,-h,-w+r,-h); const b=new T.Mesh(new T.ExtrudeGeometry(s,{depth:.07,bevelEnabled:true,bevelSize:.014,bevelThickness:.014,bevelSegments:3,curveSegments:8}),mt('#b3202a',.42));b.position.z=-.084;b.castShadow=true;g.add(b);const c1=new T.Mesh(new T.CircleGeometry(.105,32),mt('#f6f6f2'));c1.position.z=.002;const c2=new T.Mesh(new T.CircleGeometry(.062,32),mt('#d3202c'));c2.position.z=.004;g.add(c1,c2);{const st=mt('#f0dcc0',.8);for(let i=0;i<34;i++){const u=i/34*4,k=u%1,e=u|0,X0=[-.128+.256*k,.128,.128-.256*k,-.128][e],Y0=[-.168,-.168+.336*k,.168,.168-.336*k][e],m=new T.Mesh(pad.sg||=new T.CapsuleGeometry(.0028,.014,2,5),st);m.position.set(X0,Y0,.0035);m.rotation.z=e%2?0:PI/2;g.add(m)}}g.userData.c=c2;X.thing(g);return g }
export class Holder{ constructor(X,who='Sensei',o={}){this.X=X;this.a=X.actor(look(who,o.belt||'black'),0,0,PI);this.p=pad(X);this.y=1.05;this.yy=1.05;this.k=0;this.tilt=0;this.tt=0;this.kick=0}
 // sets the pad for a technique
 set(k,h){const c=contact(k,h);this.y=c[1];this.tt=k==='uppercut'?1:k==='hammer'||k==='axe'?-.75:0;return this}
 bump(p=1){this.k=p}
 // where the front of the pad is
 get face(){const a=this.a,d=.42;return [a.x+sin(a.yaw)*d,a.z+cos(a.yaw)*d]}
 step(dt){const a=this.a;this.yy+=(this.y-this.yy)*min(1,dt*9);this.tilt+=(this.tt-this.tilt)*min(1,dt*9);this.k*=Math.exp(-dt*9);const S=a.K;a.step(dt,P=>{M.hold(P,this.yy/S,a.time,{kick:this.k});return null});const c=cos(a.yaw),s=sin(a.yaw),d=.42-.10*this.k;this.p.position.set(a.x+s*d,this.yy,a.z+c*d);this.p.rotation.set(0,a.yaw,0);this.p.rotateX(this.tilt)} hide(v){this.a.hide(v);this.p.visible=!v} }
// a glowing ring on the mat
export function mark(X,x,z,r=.42,col='#d3202c',o=.85){const T=X.T,m=new T.Mesh(new T.RingGeometry(r*.80,r,40).rotateX(-PI/2),new T.MeshBasicMaterial({color:col,transparent:true,opacity:o,depthWrite:false}));m.position.set(x,.012,z);return X.thing(m)}
// a soft ball of light on a body part
export function glow(X,r=.13,col='#ff3b30',o=.5){const T=X.T,m=new T.Mesh(new T.SphereGeometry(r,20,14),new T.MeshBasicMaterial({color:col,transparent:true,opacity:o,depthWrite:false,depthTest:false}));m.renderOrder=5;m.visible=false;return X.thing(m)}
// the small star of a light touch
export function flash(X,p,col='#ffffff',s=1){const T=X.T,sh=new T.Shape;for(let i=0;i<16;i++){const a=i/16*PI*2,r=i%2?.05:.16;sh[i?'lineTo':'moveTo'](cos(a)*r,sin(a)*r)}const m=new T.Mesh(new T.ShapeGeometry(sh),new T.MeshBasicMaterial({color:col,transparent:true,depthTest:false,side:T.DoubleSide}));m.renderOrder=9;m.position.set(...p);X.thing(m);let t=0;return {step(dt){t+=dt;const k=t/.28;m.visible=k<1;m.scale.setScalar(s*(.5+k*1.3));m.material.opacity=1-k*k;m.lookAt(X.cam.position);return k<1}}}
export function ringUI(e,x,y,k,now){e.style.left=x+'px';e.style.top=y+'px';e.style.setProperty('--k',(1+min(.95,k)).toFixed(3));e.classList.toggle('now',!!now)}
export const ref=(X,x,z,yaw)=>{const a=X.actor(look('Sam','black',{a:'#20242e',b:'#d8dbe2',shorts:'#6b7280',tip:0}),x,z,yaw);return a};
export {look,side,M,F};

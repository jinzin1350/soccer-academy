// What the games share: the men on the field, the ball between them, marks on the grass, and little helpers.
import {R,ballMesh} from '../ball.js'; import {Flight,lob,G,aim} from '../world.js'; import {look,NAMES,TEAMS} from '../looks.js'; import {YD,W,HW,GOAL,MID,EZ,NR} from '../place.js';
const {sin,cos,abs,min,max,PI,hypot,atan2,random,sqrt,round}=Math; export const clamp=(v,a,b)=>max(a,min(b,v)),mix=(a,b,t)=>a+(b-a)*t,pick=a=>a[random()*a.length|0]; export const D=PI/180; export const nz=()=>random()+random()-1; export const shuffleA=a=>a.map(x=>[random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
export const seeded=s=>()=>{s=(s*16807+11)%2147483647;return s/2147483647}; export const el=q=>document.querySelector(q);
export const PRAISE=['WHAT A THROW!','ON THE MONEY!','BEAUTIFUL!','LIKE A PRO!','PERFECT SPIN!'];
const ring=(X,r0,r,col,o)=>{const T=X.T,m=new T.Mesh((r0?new T.RingGeometry(r0,r,44):new T.CircleGeometry(r,36)).rotateX(-PI/2),new T.MeshBasicMaterial({color:col,transparent:true,opacity:o,depthWrite:false}));m.renderOrder=2;return X.thing(m)};
export function mark(X,x,z,r=.42,col='#ffc629',o=.9){const m=ring(X,r*.80,r,col,o);m.position.set(x,.03,z);return m}
export function disc(X,x,z,r=.42,col='#ffc629',o=.35){const m=ring(X,0,r,col,o);m.position.set(x,.028,z);return m}
// a line on the grass through points [x,z]
export function trail(X,pts,col='#ffffff',w=.14,o=.85,arrow=true,dash=0){ const T=X.T,g=new T.Group,mt=new T.MeshBasicMaterial({color:col,transparent:true,opacity:o,depthWrite:false,side:T.DoubleSide});const seg=(a,b)=>{const l=hypot(b[0]-a[0],b[1]-a[1]);if(l<.01)return;const n=dash?max(1,round(l/dash)):1;for(let i=0;i<n;i++){const L=dash?l/n*.6:l+w*.5,u=(i+.5)/n,m=new T.Mesh(new T.PlaneGeometry(w,L).rotateX(-PI/2),mt);m.position.set(mix(a[0],b[0],dash?u:.5),.034,mix(a[1],b[1],dash?u:.5));m.rotation.y=atan2(b[0]-a[0],b[1]-a[1]);m.renderOrder=3;g.add(m)}};for(let i=1;i<pts.length;i++)seg(pts[i-1],pts[i]); if(arrow){const a=pts[pts.length-2],b=pts[pts.length-1],s=new T.Shape;s.moveTo(-w*2.4,0);s.lineTo(w*2.4,0);s.lineTo(0,w*4.4);s.closePath();const m=new T.Mesh(new T.ShapeGeometry(s).rotateX(PI/2),mt);m.position.set(b[0],.036,b[1]);m.rotation.y=atan2(b[0]-a[0],b[1]-a[1]);m.renderOrder=3;g.add(m)} g.userData.mt=mt;return X.thing(g) }
export function cone(X,x,z,col='#ff7a1a',k=1){const T=X.T,g=new T.ConeGeometry(.15,.40,14);g.translate(0,.2,0);const m=new T.Mesh(g,new T.MeshStandardMaterial({color:col,roughness:.5}));m.position.set(x,0,z);m.scale.setScalar(k);m.castShadow=true;return X.thing(m)}
export function ringUI(e,x,y,k,now){e.style.left=x+'px';e.style.top=y+'px';e.style.setProperty('--k',(1+min(1.3,max(0,k)*1.3)).toFixed(3));e.classList.toggle('now',!!now)}
export const row=(list,c='')=>`<div class="row ${c}">${list.map(([k,t])=>`<button data-b="${k}">${t}</button>`).join('')}</div>`;
export const others=n=>NAMES.filter(x=>x!==n);
// ---------------------------------------------------------------- somebody on the field
export class Man{ constructor(X,l,x,z,yaw=0){this.X=X;this.a=X.actor(l,x,z,yaw);this.m='ready';this.t=0;this.sp=5.2;this.acc=11;this.v=[0,0];this.jk=0;this.ju=1;this.o={}}
 set(m,ft=.16){if(this.m!==m){this.m=m;this.t=0;this.a.to(m+this.X.time,ft)}return this}
 place(x,z,yaw=0){this.a.at(x,z,yaw);this.v=[0,0];this.a.vx=this.a.vz=0;this.to=null;this.way=null;this.faceTo=null;this.ju=1;return this}
 go(x,z,sp){this.to=[x,z,sp||this.sp];return this} stop(){this.to=null;this.way=null;return this}
 // run through points
 path(p,sp){this.way=p.map(q=>[...q]);this.wsp=sp||this.sp;return this}
 // where he will be in t seconds if he keeps to his path
 ahead(t){let x=this.a.x,z=this.a.z,l=t*(this.wsp||this.sp)*.97;for(const q of this.way||[]){const d=hypot(q[0]-x,q[1]-z);if(d>=l){return [x+(q[0]-x)/d*l,z+(q[1]-z)/d*l]}l-=d;x=q[0];z=q[1]}return [x,z]}
 // a quick step to a side. dir +1: his left when he runs up the field (+x)
 juke(dir,pw=6.4){if(this.ju<.75)return false;this.jd=dir;this.jp=pw;this.ju=0;this.X.FX.step();return true}
 // take, catch, tuck
 take(b,g=1){this.b=b;b.flight.on=false;this.g=g;return this} lose(){const b=this.b;this.b=null;return b}
 hands(p){this.pt=p;return this}
 throwTo(q,T,cb,o={}){this.thr={q,T,cb,...o};this.set('pass',.12);this.t=o.quick?-.46:-.62;return this}
 step(dt){const X=this.X,M=X.M,a=this.a;this.t+=dt;let wx=0,wz=0;const free=!['pass','sign','snap','cheer'].includes(this.m)||this.m==='pass'&&this.t<-.4;
  if(this.way&&free){const q=this.way[0],dx=q[0]-a.x,dz=q[1]-a.z,d=hypot(dx,dz);if(d<.35&&(this.way.length>1||d<.12)){this.way.shift();this.n=(this.n||0)+1;if(!this.way.length){this.way=null;this.done?.()}}else{const v=this.way.length>1?this.wsp:min(this.wsp,d*4+.4);wx=dx/d*v;wz=dz/d*v}}
  else if(this.to&&free){const dx=this.to[0]-a.x,dz=this.to[1]-a.z,d=hypot(dx,dz);if(d<.05)this.to=null;else{const v=min(this.to[2],d*4+.3);wx=dx/d*v;wz=dz/d*v}} else if(this.want&&free){wx=this.want[0];wz=this.want[1]}
  if(this.ju<1){this.ju+=dt/.42;const w=max(0,1-this.ju*1.15);wx+=this.jd*this.jp*w;if(this.ju<.5){wz*=.55;const k=min(1,dt*22);this.v[0]+=(wx-this.v[0])*k}}
  const ax=wx-this.v[0],az=wz-this.v[1],l=hypot(ax,az),q=min(l,this.acc*(wx||wz?1:1.5)*dt);if(l>1e-5){this.v[0]+=ax/l*q;this.v[1]+=az/l*q}a.x+=this.v[0]*dt;a.z+=this.v[1]*dt;const sp=hypot(...this.v);
  if(this.faceTo)a.face(this.faceTo[0],this.faceTo[1],dt,9);else if(sp>.8&&this.m!=='pass'&&this.m!=='hold')a.face(a.x+this.v[0]*(this.ju<1?.35:1),a.z+this.v[1]+(this.ju<1?sp*.8:0),dt,9);
  const run=sp>.45,p=this.pt?a.local(...this.pt):[0,1.2,.42];if(this.b&&this.g<1)this.g=min(1,this.g+dt/.42);
  a.step(dt,P=>{const m=this.m;
   if(m==='pass')M.pass(P,min(this.thr?-1e-4:.62,this.t),{time:a.time,...this.o});else if(m==='snap')M.snap(P,this.t,a.time);else if(m==='sign')M.sign(P,this.sg,min(1,this.t/.28),a.time);else if(m==='cheer')M.cheer(P,a.time);
   else if(m==='grab')M.grab(P,a.time,p,min(1,this.t/.20),this.b?max(.001,this.g):0,{...this.o,run:run?[sp,a.ph]:null});
   else if(m==='pull')M.pull(P,this.t+(this.t0||-.18),p,{time:a.time,...this.o,run:run?[sp,a.ph]:null});
   else if(m==='give')M.give(P,a.time,min(1,this.t/.25));else if(m==='pocket')M.pocket(P,a.time,max(1,sp),a.ph,min(1,this.t/.2));
   else if(this.b&&m==='hold')M.hold(P,a.time,this.o);else if(this.b)run?M.carry(P,a.time,sp,a.ph,this.o):M.stand(P,a.time,this.o);
   else if(run){const c=cos(a.yaw),s=sin(a.yaw),lx=(this.v[0]*c-this.v[1]*s)/sp,lz=(this.v[0]*s+this.v[1]*c)/sp;if(lz<.35)M.shuffle(P,a.time,sp,lx,lz,a.ph);else a.run(P)}
   else if(m==='idle')M.idle(P,a.time,1);else M.ready(P,a.time,m==='wait'?.5:.9);
   if(this.ju<1&&run)M.cut(P,this.jd*(cos(a.yaw)>=0?1:-1),min(1,this.ju*1.2)); if(m!=='pass'&&m!=='snap'&&!this.b)P.ball=null;if(P.flag&&this.hf)a.hf=this.hf},{});
  if(this.m==='grab'&&this.b&&this.g>=1)this.set('run',.12);
  if(this.m==='pass'){if(this.thr&&this.t>=0){const {q,T,cb,grav}=this.thr,b=this.b,p0=a.ball()||a.world([-.32,1.75,.45]);this.thr=null;this.t=0;this.b=null;if(b){b.flight.go(p0,lob(p0,q,T,grav??G),{grav,wob:this.o.fault?.10:0});b.flight.T=T;X.FX.whoosh()}cb?.(T)}else if(this.t>.62)this.set('idle',.25)}
  if(this.b){const w=a.ball();if(w){this.b.position.set(...w);aim(this.b,a.axis())}this.b.visible=true} } }
// a referee: dark shirt with stripes
export const ref=(X,x,z,yaw)=>{const m=new Man(X,look('Coach','me',true,{a:'#f4f5f7',b:'#1b1f29',style:'stripes',shorts:'#1b1f29',ink:'#1b1f29',outline:'#ffffff',socks:'#1b1f29',boots:'#1b1f29',number:'R',hat:'cap',brim:'#1b1f29',capInk:'#fff',flagC:null}),x,z,yaw);m.set('idle');m.show=k=>{m.sg=k;m.m='';m.set('sign',.16);X.FX.whistle?.()};m.rest=()=>m.set('idle',.25);return m};
// a ball in the air, step by step. fn(ball) when it comes near q
export const fly=(X,b,dt)=>{const f=b.flight;if(f.on){f.step(dt);f.place(b);X.hear(b)}};
// letters over heads must not cover each other: the later one goes up
export const spread=B=>{const P=B.filter(b=>!b.hidden).map(b=>[b,parseFloat(b.style.left),parseFloat(b.style.top)]);for(let i=1;i<P.length;i++)for(let k=0;k<3;k++)for(let j=0;j<i;j++){const dx=P[i][1]-P[j][1],dy=P[i][2]-P[j][2];if(abs(dx)<50&&abs(dy)<50){P[i][1]=max(34,min(innerWidth-34,P[j][1]+(dx>0||P[j][1]<90?58:-58)));P[i][0].style.left=P[i][1]+'px'}}};
// arrows for the buttons
export const AR={l:'<svg viewBox="0 0 40 40"><path d="M34 20H8M18 9 7 20l11 11"/></svg>',r:'<svg viewBox="0 0 40 40"><path d="M6 20h26M22 9l11 11-11 11"/></svg>',u:'<svg viewBox="0 0 40 40"><path d="M20 34V8M9 18 20 7l11 11"/></svg>',d:'<svg viewBox="0 0 40 40"><path d="M20 6v26M9 22l11 11 11-11"/></svg>',lu:'<svg viewBox="0 0 40 40"><path d="M31 32 11 11M11 25V10h15"/></svg>',ru:'<svg viewBox="0 0 40 40"><path d="M9 32 29 11M29 25V10H14"/></svg>',ld:'<svg viewBox="0 0 40 40"><path d="M31 9 11 29M11 15v15h15"/></svg>',rd:'<svg viewBox="0 0 40 40"><path d="M9 9l20 20M29 15v15H14"/></svg>'};
export {look,NAMES,TEAMS,Flight,lob,aim,YD,W,HW,GOAL,MID,EZ,NR,R,G};

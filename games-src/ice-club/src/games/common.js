// What the games share: skaters, the goalie, the puck between them, marks on the ice, and little helpers.
import {R} from '../puck.js'; import {Slide,G,aimAt} from '../world.js'; import {look,NAMES,TEAMS} from '../looks.js'; import {HW,HL,GL,BL,NW,NH,CR,FX as FXX,FZ} from '../place.js';
const {sin,cos,abs,min,max,PI,hypot,atan2,random,sqrt,round,sign}=Math; export const clamp=(v,a,b)=>max(a,min(b,v)),mix=(a,b,t)=>a+(b-a)*t,pick=a=>a[random()*a.length|0]; export const D=PI/180; export const nz=()=>random()+random()-1; export const shuffleA=a=>a.map(x=>[random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
export const seeded=s=>()=>{s=(s*16807+11)%2147483647;return s/2147483647}; export const el=q=>document.querySelector(q);
const ring=(X,r0,r,col,o)=>{const T=X.T,m=new T.Mesh((r0?new T.RingGeometry(r0,r,44):new T.CircleGeometry(r,36)).rotateX(-PI/2),new T.MeshBasicMaterial({color:col,transparent:true,opacity:o,depthWrite:false}));m.renderOrder=2;return X.thing(m)};
export function mark(X,x,z,r=.42,col='#ffb400',o=.95){const m=ring(X,r*.80,r,col,o);m.position.set(x,.03,z);return m}
export function disc(X,x,z,r=.42,col='#ffb400',o=.4){const m=ring(X,0,r,col,o);m.position.set(x,.028,z);return m}
export function trail(X,pts,col='#1668b8',w=.12,o=.9,arrow=true,dash=0){ const T=X.T,g=new T.Group,mt=new T.MeshBasicMaterial({color:col,transparent:true,opacity:o,depthWrite:false,side:T.DoubleSide});const seg=(a,b)=>{const l=hypot(b[0]-a[0],b[1]-a[1]);if(l<.01)return;const n=dash?max(1,round(l/dash)):1;for(let i=0;i<n;i++){const L=dash?l/n*.6:l+w*.5,u=(i+.5)/n,m=new T.Mesh(new T.PlaneGeometry(w,L).rotateX(-PI/2),mt);m.position.set(mix(a[0],b[0],dash?u:.5),.034,mix(a[1],b[1],dash?u:.5));m.rotation.y=atan2(b[0]-a[0],b[1]-a[1]);m.renderOrder=3;g.add(m)}};for(let i=1;i<pts.length;i++)seg(pts[i-1],pts[i]); if(arrow){const a=pts[pts.length-2],b=pts[pts.length-1],s=new T.Shape;s.moveTo(-w*2.4,0);s.lineTo(w*2.4,0);s.lineTo(0,w*4.4);s.closePath();const m=new T.Mesh(new T.ShapeGeometry(s).rotateX(PI/2),mt);m.position.set(b[0],.036,b[1]);m.rotation.y=atan2(b[0]-a[0],b[1]-a[1]);m.renderOrder=3;g.add(m)} g.userData.mt=mt;return X.thing(g) }
export function cone(X,x,z,col='#ff7a1a',k=1){const T=X.T,g=new T.ConeGeometry(.17,.42,14);g.translate(0,.21,0);const m=new T.Mesh(g,new T.MeshStandardMaterial({color:col,roughness:.5}));m.position.set(x,0,z);m.scale.setScalar(k);m.castShadow=true;return X.thing(m)}
export function pin(X){const T=X.T;return X.thing(new T.Mesh(new T.ConeGeometry(.55,1.25,4).rotateX(PI),new T.MeshStandardMaterial({color:'#ffb400',emissive:'#ffb400',emissiveIntensity:.45,roughness:.4})))}
export function ringUI(e,x,y,k,now){e.style.left=x+'px';e.style.top=y+'px';e.style.setProperty('--k',(1+min(1.3,max(0,k)*1.3)).toFixed(3));e.classList.toggle('now',!!now)}
export const row=(list,c='')=>`<div class="row ${c}">${list.map(([k,t])=>`<button data-b="${k}">${t}</button>`).join('')}</div>`;
export const others=n=>NAMES.filter(x=>x!==n);
export const turnTo=(a,b)=>{let d=(b-a)%(PI*2);if(d>PI)d-=PI*2;if(d<-PI)d+=PI*2;return d};
// ---------------------------------------------------------------- a skater
export class Man{ constructor(X,l,x,z,yaw=0){this.X=X;this.a=X.actor(l,x,z,yaw);this.m='free';this.t=0;this.sp=5;this.acc=6.5;this.v=[0,0];this.o={};this.hs=0;this.hr=0;this.co=0;this.tr=0;this.py=yaw;this.sd=1;this.mk='';this.mt=9;this.loud=0}
 set(m,ft=.16){if(this.m!==m){this.m=m;this.t=0;this.mk='';this.a.to(m+this.X.time,ft)}return this}
 place(x,z,yaw=0){this.a.at(x,z,yaw);this.v=[0,0];this.a.vx=this.a.vz=0;this.to=null;this.way=null;this.want=null;this.faceTo=null;this.py=yaw;return this}
 go(x,z,sp){this.to=[x,z,sp||this.sp];return this} stop(){this.to=null;this.way=null;this.want=null;return this}
 path(p,sp){this.way=p.map(q=>[...q]);this.wsp=sp||this.sp;return this}
 take(b,g=1){this.b=b;b.flight.on=false;this.g=g;this.gp=[b.position.x,b.position.y,b.position.z];return this} lose(){const b=this.b;this.b=null;return b}
 // shoot or pass: v is the speed the puck leaves with (or a function that gives it), pw 0 pass .. 1 shot
 shoot(v,o={}){this.sh={v,...o};this.so={pow:o.pow??1,h:o.h??.14,fault:o.fault};this.set(o.back?'bshot':'shot',.10);this.t=-(o.wind??.42);return this}
 pass(q,sp=11,o={}){return this.shoot(p=>aimAt(p,[q[0],q[2]??0,q[1]],sp),{pow:0,h:.05,wind:.34,...o})}
 near(b,d=1){return hypot(b.position.x-this.a.x,b.position.z-this.a.z)<d}
 step(dt){const X=this.X,M=X.M,a=this.a;this.t+=dt;let wx=0,wz=0;const m=this.m,free=!['sign','cheer','face','hstop'].includes(m);
  if(this.way&&free){const q=this.way[0],dx=q[0]-a.x,dz=q[1]-a.z,d=hypot(dx,dz);if(d<(this.way.length>1?.8:.25)){this.way.shift();this.n=(this.n||0)+1;if(!this.way.length){this.way=null;this.done?.()}}else{const v=this.way.length>1?this.wsp:min(this.wsp,d*2.2+.3);wx=dx/d*v;wz=dz/d*v}}
  else if(this.to&&free){const dx=this.to[0]-a.x,dz=this.to[1]-a.z,d=hypot(dx,dz);if(d<.06)this.to=null;else{const v=min(this.to[2],d*2.4+.15);wx=dx/d*v;wz=dz/d*v}} else if(this.want&&free){wx=this.want[0];wz=this.want[1]}
  const ax=wx-this.v[0],az=wz-this.v[1],l=hypot(ax,az),s0=hypot(...this.v),brake=(wx||wz)?1:.75,q=min(l,this.acc*brake*dt*(m==='hstop'?1.6:1));if(l>1e-5&&!this.coast){this.v[0]+=ax/l*q;this.v[1]+=az/l*q}else if(this.coast){const k=1-.12*dt;this.v[0]*=k;this.v[1]*=k}a.x+=this.v[0]*dt;a.z+=this.v[1]*dt;a.x=clamp(a.x,-HW+.45,HW-.45);a.z=clamp(a.z,-HL+.45,HL-.45);const sp=hypot(...this.v),push=(wx*this.v[0]+wz*this.v[1])/(sp||1)>sp*.86&&!this.coast;
  if(this.faceTo)a.face(this.faceTo[0],this.faceTo[1],dt,8);else if(sp>.6&&!['shot','bshot','hstop'].includes(m))a.face(a.x+this.v[0],a.z+this.v[1],dt,7);
  const tr=dt>0?turnTo(this.py,a.yaw)/dt:0;this.py=a.yaw;this.tr+=(tr-this.tr)*min(1,dt*6);this.co+=((push||sp<.5?0:1)-this.co)*min(1,dt*7);const c=cos(a.yaw),s=sin(a.yaw),lz=(this.v[0]*s+this.v[1]*c)/(sp||1);
  // how the legs move
  let k='st';if(m==='free'||m==='hand'){if(sp>.45){k=lz<-.35?'bk':this.co>.55?'gl':'sk';if(k!=='bk'&&abs(this.tr)>1.15&&sp>2.2&&!this.b)k='cr'}this.mt+=dt;if(k!==this.mk&&(this.mt>.28||!this.mk)){if(this.mk)a.to(k+X.time,.24);this.mk=k;this.mt=0}k=this.mk}
  const rate=k==='sk'?.55+.13*sp:k==='bk'?.55+.10*sp:k==='cr'?.9+.06*sp:m!=='free'&&m!=='hand'&&push?.55+.13*sp:0,p0=a.ph;a.ph=(a.ph+rate*dt)%1;if(rate&&this.loud&&(p0%.5)>(a.ph%.5)&&sp>1)X.FX.skate(this.loud*min(1,sp/5));
  // the puck on the stick goes from side to side
  if(this.b&&this.g<1)this.g=min(1,this.g+dt/.16);const hv=this.hz??(sp>1?1.0:1.35),ht=a.time*hv*PI*2;if(this.hx===undefined){const h=sin(ht)*(this.ha??.55);this.hr+=(cos(ht)-this.hr)*min(1,dt*12);this.hs+=(h-this.hs)*min(1,dt*14)}else{const h=this.hs;this.hs+=(this.hx-this.hs)*min(1,dt*(this.hk||11));this.hr+=(clamp((this.hs-h)/dt*.22,-1,1)-this.hr)*min(1,dt*12)}if(abs(this.hr)>.12)this.sd=this.hr>0?1:-1;
  const legs=sp>.45?[sp,a.ph]:null,pt=this.pt?a.local(this.pt[0],0,this.pt[1]):null;
  a.step(dt,P=>{
   if(m==='shot')M.sweep(P,this.t,{time:a.time,...this.so,...this.o});else if(m==='bshot')M.backhand(P,this.t,{time:a.time,...this.so,...this.o});else if(m==='recv')M.receive(P,a.time,pt?clamp(pt[0],-.75,.7):-.2,min(1,this.t/.16),this.b?this.g2=min(1,(this.g2||0)+dt/.4):this.g2=0,{skate:legs,...this.o});
   else if(m==='poke'){M.poke(P,this.t-.17,{time:a.time,x:pt?clamp(pt[0],-.8,.7):0,back:lz<-.3&&sp>.5?[sp,a.ph]:null})}else if(m==='hstop')M.stop(P,a.time,this.o.hold?min(.5,this.t/.55):min(1,this.t/.75),this.o.dir||1);else if(m==='face')M.faceoff(P,a.time,this.fu||0);else if(m==='sign')M.sign(P,this.sg,min(1,this.t/.28),a.time);else if(m==='cheer')M.cheer(P,a.time,this.o.s||0);
   else if(m==='idle')M.idle(P,a.time);
   else if(this.b||m==='hand')k==='gl'&&!this.hx?M.handle(P,a.time,this.hs,this.hr,{skate:[1.2,a.ph],...this.o}):M.handle(P,a.time,this.hs,this.hr,{skate:legs,...this.o});
   else if(k==='bk')M.back(P,a.time,sp,a.ph,this.o);else if(k==='cr')M.cross_(P,a.time,sp,a.ph,this.tr>0?1:-1,this.o);else if(k==='gl')M.glide(P,a.time,sp,clamp(this.tr*.45,-1,1),this.o);else if(k==='sk')M.skate(P,a.time,sp,a.ph,this.o);else M.ready(P,a.time,this.low??.7,this.o)});
  if(m==='hstop'&&this.t>.75&&!this.o.hold)this.set('free',.2); if(m==='poke'&&this.t>.6)this.set('free',.2); if(m==='recv'&&this.b&&this.g2>=1)this.set('free',.18);
  if((m==='shot'||m==='bshot')){if(this.sh&&this.t>=0){const {v,cb}=this.sh,b=this.b,p0=a.blade(m==='shot'?1:-1,.12);this.sh=null;this.b=null;if(b){const w=typeof v==='function'?v(p0):v;b.position.set(...p0);b.flight.go(p0,w);X.FX.stick(this.so.pow>.5?1:.55)}cb?.(p0)}else if(this.t>.52)this.set('free',.2)}
  if(this.b){const b=this.b,w=a.blade(m==='shot'?1:m==='bshot'?-1:this.sd,.13);if(w){if(this.ssd===undefined)this.ssd=1;this.ssd+=((m==='shot'?1:m==='bshot'?-1:this.sd)-this.ssd)*min(1,dt*16);const q=a.blade(this.ssd,.13),g=M.ss(0,1,this.g);b.position.set(mix(this.gp[0],q[0],g),max(0,mix(this.gp[1],q[1]-.055,g)),mix(this.gp[2],q[2],g));if(this.m!=='shot'&&this.m!=='bshot'&&b.position.y<.05)b.position.y=0}b.visible=true} } }
// ---------------------------------------------------------------- the goalie. He looks to -z (his net is at +GL) unless side = -1
export class Goalie{ constructor(X,l,side=1){this.X=X;this.side=side;this.a=X.actor({...l,goalie:1},0,side*(GL-.95),side>0?PI:0);this.m='';this.u=0;this.t=0;this.x=0;this.out=.95;this.slow=2.6;this.want=0;this.free=true}
 track(px,pz){const s=this.side,gz=s*GL,dx=px,dz=(gz-pz)*s,d=hypot(dx,dz)||1;this.want=clamp(dx/d*this.out*1.15,-.74,.74);this.fz=[px,pz]}
 // a save at a world point after s seconds
 save(k,p,s=.2){this.k=k;this.p=p;this.dur=max(.08,s);this.t=0;this.m='save';this.a.to('s'+this.X.time,min(.14,s*.6));return this}
 kind(x,y){/* what he uses for a shot at x (world), y */const l=this.a.local(x,y,this.a.z);return y<.36?'pad':abs(l[0])<.26&&y<1.0?'chest':l[0]>0?'glove':'block'}
 rest(){this.m='';this.a.to('r'+this.X.time,.3);return this}
 step(dt){const X=this.X,M=X.M,a=this.a,s=this.side;this.t+=dt;if(this.m!=='save'&&this.free){const dx=this.want-this.x;this.x+=clamp(dx,-this.slow*dt,this.slow*dt)}else if(this.m==='save'&&this.k==='pad'&&this.p){const w=clamp(this.p[0],-.72,.72);this.x+=clamp(w*.6-this.x*.6,-1.4*dt,1.4*dt)}const oz=this.out*(1-.25*abs(this.x));a.x=this.x;a.z=s*(GL-oz);if(this.fz&&this.m!=='save')a.face(this.fz[0],this.fz[1],dt,8);
  a.step(dt,P=>{if(this.m==='save'){const u=min(1,this.t/this.dur),l=a.local(...this.p);l[0]=clamp(l[0],-.95,.95);l[1]=clamp(l[1],.1,1.45);l[2]=.42;M.save(P,a.time,this.k,l,u)}else if(this.m==='down')M.butterfly(P,a.time,min(1,this.t/.2),this.sd||0);else if(this.m==='cheer')M.goalie(P,a.time);else M.goalie(P,a.time)})} }
// a referee: black and white stripes
export const ref=(X,x,z,yaw)=>{const m=new Man(X,look('Coach','me',true,{a:'#f4f5f7',b:'#17191f',band:'#17191f',style:'stripes',shorts:'#17191f',ink:'#17191f',outline:'#ffffff',socks:'#17191f',boots:'#17191f',gloves:'#17191f',helmet:'#17191f',number:'R',stick:0,ref:1}),x,z,yaw);m.set('idle');m.show=k=>{m.sg=k;m.m='';m.set('sign',.16)};m.rest=()=>m.set('idle',.25);return m};
export const fly=(X,b,dt)=>{const f=b.flight;if(f.on){f.step(dt);f.place(b);return X.hear(b)}return []};
export const AR={l:'<svg viewBox="0 0 40 40"><path d="M34 20H8M18 9 7 20l11 11"/></svg>',r:'<svg viewBox="0 0 40 40"><path d="M6 20h26M22 9l11 11-11 11"/></svg>',u:'<svg viewBox="0 0 40 40"><path d="M20 34V8M9 18 20 7l11 11"/></svg>',d:'<svg viewBox="0 0 40 40"><path d="M20 6v26M9 22l11 11 11-11"/></svg>'};
export const spread=B=>{const P=B.filter(b=>!b.hidden).map(b=>[b,parseFloat(b.style.left),parseFloat(b.style.top)]);for(let i=1;i<P.length;i++)for(let k=0;k<3;k++)for(let j=0;j<i;j++){const dx=P[i][1]-P[j][1],dy=P[i][2]-P[j][2];if(abs(dx)<50&&abs(dy)<50){P[i][1]=max(34,min(innerWidth-34,P[j][1]+(dx>0||P[j][1]<90?58:-58)));P[i][0].style.left=P[i][1]+'px'}}};
export {look,NAMES,TEAMS,Slide,aimAt,HW,HL,GL,BL,NW,NH,CR,FXX,FZ,R,G};

// where a finger points on the plane of the goal (z): x, height
export function planeHit(X,cx,cy,z){const T=X.T,v=new T.Vector3(cx/innerWidth*2-1,1-cy/innerHeight*2,.5).unproject(X.cam).sub(X.cam.position);if(abs(v.z)<1e-4)return null;const t=(z-X.cam.position.z)/v.z;if(t<0)return null;return [X.cam.position.x+v.x*t,X.cam.position.y+v.y*t]}
// a round target in the net
export function plate(X,x,y,z,r=.17){const T=X.T,g=new T.Group;const c=(r,col,d)=>{const m=new T.Mesh(new T.CircleGeometry(r,30),new T.MeshBasicMaterial({color:col,side:T.DoubleSide,transparent:true,opacity:.96}));m.rotation.y=PI;m.position.z=-d;g.add(m);return m};c(r,'#c8102e',0);c(r*.70,'#ffffff',.006);c(r*.42,'#c8102e',.012);g.position.set(x,y,z);return X.thing(g)}

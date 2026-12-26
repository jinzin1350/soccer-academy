// What several games share: the pitcher, the batter, a fielder, the runner, and little helpers.
import {R} from '../ball.js'; import {Flight,pitchTo,hit,lob,G,DRAG,inZone,carry} from '../world.js'; import {look,NAMES} from '../looks.js'; import {MOUND,ZONE,BAG,BASE,K} from '../place.js';
const {sin,cos,abs,min,max,PI,hypot,atan2,random,sqrt}=Math; export const clamp=(v,a,b)=>max(a,min(b,v)),mix=(a,b,t)=>a+(b-a)*t,pick=a=>a[random()*a.length|0]; export const D=PI/180; export const nz=()=>random()+random()-1;
export const seeded=s=>()=>{s=(s*16807+11)%2147483647;return s/2147483647}; export const el=q=>document.querySelector(q);
export const PRAISE=['CRACK!','GREAT HIT!','BEAUTIFUL!','WHAT A SWING!','SWEET!'];
export function mark(X,x,z,r=.42,col='#ffc83d',o=.85){const T=X.T,m=new T.Mesh(new T.RingGeometry(r*.78,r,40).rotateX(-PI/2),new T.MeshBasicMaterial({color:col,transparent:true,opacity:o,depthWrite:false}));m.position.set(x,.03,z);m.renderOrder=2;return X.thing(m)}
export function disc(X,x,z,r=.42,col='#ffc83d',o=.35){const T=X.T,m=new T.Mesh(new T.CircleGeometry(r,36).rotateX(-PI/2),new T.MeshBasicMaterial({color:col,transparent:true,opacity:o,depthWrite:false}));m.position.set(x,.028,z);m.renderOrder=1;return X.thing(m)}
export function arrow3(X,col='#ffc83d'){const T=X.T,s=new T.Shape;s.moveTo(-.16,0);s.lineTo(.16,0);s.lineTo(.16,.55);s.lineTo(.34,.55);s.lineTo(0,1);s.lineTo(-.34,.55);s.lineTo(-.16,.55);s.closePath();const m=new T.Mesh(new T.ShapeGeometry(s).rotateX(PI/2),new T.MeshBasicMaterial({color:col,transparent:true,opacity:.92,side:T.DoubleSide,depthWrite:false}));m.position.y=.04;m.renderOrder=3;return X.thing(m)}
export function ringUI(e,x,y,k,now){e.style.left=x+'px';e.style.top=y+'px';e.style.setProperty('--k',(1+min(1.3,max(0,k)*1.3)).toFixed(3));e.classList.toggle('now',!!now)}
// the strike zone as a frame of light. cells: 3 x 3 squares
export function zoneBox(X,o=.55){const T=X.T,g=new T.Group,w=ZONE.w*2,h=ZONE.hi-ZONE.lo,m=new T.LineBasicMaterial({color:'#ffffff',transparent:true,opacity:o}),L=[];for(let i=0;i<=3;i++){const x=-w/2+w*i/3,y=ZONE.lo+h*i/3;L.push(x,ZONE.lo,0,x,ZONE.hi,0,-w/2,y,0,w/2,y,0)}const b=new T.BufferGeometry;b.setAttribute('position',new T.Float32BufferAttribute(L,3));g.add(new T.LineSegments(b,m));const f=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.10,side:T.DoubleSide,depthWrite:false}));f.position.y=ZONE.lo+h/2;g.add(f);g.position.z=.22;return X.thing(g)}
export const cell=(i,j)=>[-ZONE.w+ZONE.w*2*(i+.5)/3,ZONE.lo+(ZONE.hi-ZONE.lo)*(j+.5)/3]; // i 0..2 from -x, j 0..2 from low
// ---------------------------------------------------------------- the pitcher
export class Pitcher{ constructor(X,o={}){this.X=X;this.a=o.actor||X.actor(o.look||look('Kai','Robins',true,{mitt:1}),0,MOUND,PI);this.b=o.ball||X.ball();this.b.visible=false;this.f=this.b.flight;this.t=-1.42;this.st='wait';this.rate=1;this.o={}}
 // q: where it crosses the plate [x,y], s: speed, drop
 throw(q,s,drop=0){this.q=q;this.s=s;this.drop=drop;this.st='go';this.t=-1.42;this.a.to('p'+this.X.time,.12)}
 // seconds until the ball is where the bat meets it
 get due(){return this.st==='go'?-this.t/this.rate+this.T0:this.st==='fly'?this.T-this.f.t:9} get T0(){return 12.7/this.s}
 step(dt){const X=this.X,M=X.M;if(this.st==='go'){this.t+=dt*this.rate;if(this.t>=0){this.t=0;this.now=true}}else if(this.st==='fly')this.t+=dt;else if(this.st==='done'){this.t+=dt;if(this.t>1.2)this.st='wait'}
  this.a.step(dt,P=>M.pitch(P,this.st==='wait'?-1.42:this.st==='go'?min(-1e-4,this.t):min(.75,max(.001,this.t)),{time:this.a.time,...this.o})); if(this.st==='wait'||this.st==='go'){const p=this.a.ball();if(p&&this.st==='go'&&this.t>-.72){this.b.visible=true;this.b.position.set(...p)}else this.b.visible=false}
  if(this.now){this.now=false;const p=this.a.ball()||[-.38,1.5,MOUND-.95];const w=pitchTo(p,[this.q[0],this.q[1],.32],this.s,this.drop);this.f.go(p,w.v,{grav:w.g,wall:false});this.T=w.T;this.st='fly';X.FX.whoosh();this.on?.('release')} if(this.f.on){this.f.step(dt);this.f.place(this.b)} }
 rest(){this.st='done';this.t=max(this.t,.01)} }
// ---------------------------------------------------------------- the batter. x .80: the bat meets the ball over the plate
export const BX=.91,REACH=.10;
export class Batter{ constructor(X,o={}){this.X=X;this.a=o.actor||X.actor(o.look||look('You','me',true,{hat:'helmet'}),BX,0,0);this.st='ready';this.t=-1.1;this.y=.80;this.o={}}
 // the ball is on its way: due seconds from now. He lifts the foot and steps, and waits
 load(due){if(this.st==='swing')return;this.st='load';this.due=due}
 swing(y=this.y,x){if(this.st==='swing')return false;this.st='swing';this.y=y;this.x=x;this.from=max(-.24,min(-.13,this.t));this.t=this.from;this.sw=0;this.X.FX.whoosh();return true}
 ready(){if(this.st!=='swing'||this.t>.5){this.st='ready';this.a.to('r'+this.X.time,.25);this.t=-1.1}}
 step(dt){const M=this.X.M;if(this.st==='load'){this.due-=dt;this.t=clamp(-this.due-.02,-.62,-.18)}else if(this.st==='swing'){const a=this.sw;this.sw+=dt;this.t=this.sw<REACH?mix(this.from,0,this.sw/REACH):this.sw-REACH;if(a<REACH&&this.sw>=REACH)this.on?.();if(this.t>1.15){this.st='ready';this.t=-1.1;this.a.to('r'+this.X.time,.3)}}
  this.a.step(dt,P=>M.swing(P,this.st==='ready'?-1.1:min(.45,this.t),{time:this.a.time,y:this.y,...this.o}),{mir:this.mir}) } }
// ---------------------------------------------------------------- somebody on the field. He runs, catches, picks up, throws
export class Man{ constructor(X,l,x,z,yaw=PI){this.X=X;this.a=X.actor(l,x,z,yaw);this.m='ready';this.t=0;this.sp=5.6;this.home=[x,z]}
 set(m,ft=.16){if(this.m!==m){this.m=m;this.t=0;this.a.to(m+this.X.time,ft)}return this}
 go(x,z,sp){this.to=[x,z,sp||this.sp];return this} get there(){return !this.to}
 // where the glove is wanted, in the world
 reach(p){this.pt=p;return this} give(b){this.ball=b;return this}
 toss(q,sp,cb){this.thr={q,sp,cb};this.set('throw',.10);this.t=-.50;this.a.yaw=atan2(q[0]-this.a.x,q[2]-this.a.z);return this}
 step(dt){const X=this.X,M=X.M,a=this.a;this.t+=dt;let run=false;if(this.hold>0)this.hold-=dt;else if(this.to&&this.m!=='throw'){run=!a.go(this.to[0],this.to[1],this.to[2],dt,this.faceTo);if(!run)this.to=null}else if(this.faceTo&&this.m!=='throw')a.face(this.faceTo[0],this.faceTo[1],dt,8);
  const p=this.pt?a.local(...this.pt):[0,1,.4],u=min(1,this.t/.18);
  a.step(dt,P=>{const mv=a.speed>.5&&(this.m==='ready'||this.m==='idle'||this.m==='run'); if(mv){a.run(P);return} const m=this.m;if(m==='ready')M.ready(P,a.time,.9);else if(m==='idle'||m==='run')M.idle(P,a.time,1);else if(m==='ground')M.grounder(P,a.time,p,u,this.g||0,this.o||{});else if(m==='fly')M.fly(P,a.time,p,u,this.g||0,this.o||{});else if(m==='stretch')M.stretch(P,a.time,p,u,this.g||0);else if(m==='throw')M.toss(P,this.t,{time:a.time});else if(m==='cheer')M.cheer(P,a.time);else if(m==='squat')M.squat(P,a.time,this.pt?p:null);if(m!=='throw'&&!this.ball)P.ball=null});
  if(this.g!==undefined&&this.gg){this.g=min(1,this.g+dt/.22)} if(this.m==='throw'&&this.thr&&this.t>=0){const {q,sp,cb}=this.thr,p0=a.world([-.30,1.50,.62]),d=hypot(q[0]-p0[0],q[2]-p0[2]),T=max(.18,d/sp);this.thr=null;if(this.ball){const b=this.ball;this.ball=null;b.flight.go(p0,lob(p0,q,T),{wall:false});b.flight.T=T;X.FX.whoosh()}cb?.(T)} if(this.m==='throw'&&this.t>.6)this.set('ready');
  if(this.ball){const q=a.ball();if(q)this.ball.position.set(...q);else{const w=a.world([.14,.95,.34]);this.ball.position.set(...w)}this.ball.visible=true} }
 catch(b){this.ball=b;b.flight.on=false;this.g=0;this.gg=true;this.X.FX.mitt(.8)} free(){this.g=undefined;this.gg=false;this.pt=null} }
// ---------------------------------------------------------------- a runner on the path from base to base. s: 0 home, 1 first ... 4 home again
export const path=s=>{s=clamp(s,0,4);const i=min(3,Math.floor(s)),k=s-i,P=[BAG.home,BAG.first,BAG.second,BAG.third,BAG.home],a=P[i],b=P[i+1],w=sin(PI*k)*.9,dx=b[0]-a[0],dz=b[1]-a[1],l=hypot(dx,dz);return [a[0]+dx*k-dz/l*w,a[1]+dz*k+dx/l*w,atan2(dx,dz)]};
export class Runner{ constructor(X,l,s=0){this.X=X;this.a=X.actor(l,0,0,0);this.s=s;this.v=0;this.max=6.0;this.goal=s;this.sl=-1;this.safe=false;this.put()}
 put(){const p=path(this.s);this.a.at(p[0],p[1],p[2])}
 run(g){this.goal=g} get running(){return abs(this.goal-this.s)>.004}
 step(dt){const a=this.a,X=this.X,M=X.M,dir=this.goal>this.s?1:-1,left=abs(this.goal-this.s)*BASE;const want=left<.01?0:this.sl>=0?max(1.2,this.max*(1-this.sl*1.1)):this.max;this.v+=clamp(want-this.v,-14*dt,(9-this.v*.9)*dt);if(left>0){this.s+=dir*min(left,this.v*dt)/BASE;if(abs(this.goal-this.s)*BASE<.03){this.s=this.goal;if(this.sl<0)this.v=0}}
  const p=path(this.s);a.x=p[0];a.z=p[1];let y=p[2]+(dir<0?PI:0);let d=(y-a.yaw)%(2*PI);if(d>PI)d-=2*PI;if(d<-PI)d+=2*PI;a.yaw+=d*min(1,dt*9);if(this.sl>=0){this.sl+=dt;if(this.sl>1.3)this.sl=-1}
  a.step(dt,P=>{if(this.sl>=0)M.slide(P,this.sl);else if(a.speed>.4)a.run(P);else if(this.s===0)M.idle(P,a.time,1);else M.lead(P,a.time)}) }
 slide(){if(this.sl<0){this.sl=0;this.a.to('sl'+this.X.time,.1);this.X.FX.slide()}} }
// a thumb that steers. v: which way, seen by the camera, 0..1
export class Stick{ constructor(X){this.X=X;this.v=[0,0];this.k={}} down(x,y,id){this.o=[x,y,id]} move(x,y,id){if(this.o&&id===this.o[2]){const dx=x-this.o[0],dy=y-this.o[1],l=hypot(dx,dy),r=52,q=min(1,l/r);if(l>r*1.6){this.o[0]+=dx*(1-r*1.6/l);this.o[1]+=dy*(1-r*1.6/l)}this.v=l>8?[dx/l*q,dy/l*q]:[0,0]}} up(id){if(this.o&&(id===undefined||id===this.o[2])){this.o=null;this.v=[0,0]}} key(k,d){this.k[k]=d;const g=(a,b)=>(this.k[a]?1:0)-(this.k[b]?1:0);this.v=[g('ArrowRight','ArrowLeft'),g('ArrowDown','ArrowUp')]}
 // in the world, for a camera that looks along f
 world(){const C=window.__cam||this.X.cam,e=C.matrixWorld.elements;let fx=-e[8],fz=-e[10];const l=hypot(fx,fz)||1;fx/=l;fz/=l;const [a,b]=this.v;return [-fz*a-fx*b,fx*a-fz*b]} }
// the television camera: from the side of the plate, close to what happens
export function tv(X,x,z,d=8.5,h=3.1,k=4,fov=0,up=.95){const a=-x*.55,b=-(z+9),l=hypot(a,b)||1,t=X.tall?1.35:1;X.look([x+a/l*d*t,h*t,z+b/l*d*t],[x,X.tall?up-.35:up,z],fov||(X.tall?50:42),k)}
// the little map: the diamond with its bases as buttons, the runners and the ball as dots
export class Map{ constructor(X,o={}){this.X=X;const g=document.createElement('div');g.className='map'+(o.view?' view':'');const at={home:[50,88],first:[86,50],second:[50,12],third:[14,50]};g.innerHTML='<svg viewBox="0 0 100 100"><path d="M50 88 86 50 50 12 14 50Z"/><g></g><circle class="bl" r="3.4"/></svg>'+Object.entries(at).map(([k,p])=>`<button data-b="${k}" style="left:${p[0]}%;top:${p[1]}%">${o.names?.[k]||{home:'HOME',first:'1st',second:'2nd',third:'3rd'}[k]}</button>`).join('');document.querySelector('#gm').append(g);this.g=g;this.s=g.querySelector('g');this.bl=g.querySelector('.bl');this.b={};for(const e of g.querySelectorAll('button'))this.b[e.dataset.b]=e}
 xy(x,z){return [50-x/K*36,88-z/K*38]} step(rs,ball,sel,hint){let h='';for(const r of rs){const q=this.xy(r.a.x,r.a.z);h+=`<circle class="${r.out?'o':r.me?'m':''}" cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="4.6"/>`}if(this.h!==h){this.h=h;this.s.innerHTML=h}this.bl.style.display=ball?'':'none';const q=ball?this.xy(ball.x,ball.z):[0,0];this.bl.setAttribute('cx',clamp(q[0],-20,120).toFixed(1));this.bl.setAttribute('cy',max(-14,q[1]).toFixed(1));for(const b in this.b){this.b[b].classList.toggle('sel',b===sel);this.b[b].classList.toggle('hint',b===hint)}} }
// buttons at the bottom
export const row=(list,c='')=>`<div class="row ${c}">${list.map(([k,t])=>`<button data-b="${k}">${t}</button>`).join('')}</div>`;
export const others=n=>NAMES.filter(x=>x!==n);
export const ump=(X,x,z,yaw)=>{const a=X.actor(look('Coach','me',true,{a:'#24344f',shorts:'#8d939c',b:'#141a26',ink:'#24344f',outline:'#24344f',brim:'#141a26',number:0}),x,z,yaw);a.sg='';a.su=0;a.show=(k)=>{a.sg=k;a.su=0;a.to('sg'+k+X.time,.18)};a.tick=dt=>{a.su=min(1,a.su+dt/.28);a.step(dt,P=>a.sg?X.M.sign(P,a.sg,a.su,a.time):X.M.idle(P,a.time,1))};return a};
export const POSN={pitcher:'The pitcher throws the ball to the batter.',catcher:'The catcher sits behind home plate and catches the pitches.',first:'The first baseman gets the most throws: a good catcher of the ball.',second:'He plays between first and second base.',short:'The shortstop plays between second and third. Many balls come here.',third:'Third base: hard hits come fast, so be quick.',left:'Left field is on the left when you look out from home.',center:'Center field: the fastest runner plays here.',right:'Right field: a strong arm for the long throw to third.'};
export {look,NAMES,hit,carry,DRAG,Flight,inZone,ZONE,BAG,BASE,MOUND,R,lob,G};

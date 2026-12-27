// The rules of a match on a field of the city: football, ice hockey and basketball.
// No pictures in here. One phone runs it, the others only see what it says.
// a = along the field (team 0 plays towards +a), b = across it, h = height above the ground.
const {sin,cos,abs,min,max,hypot,atan2,PI,sign,sqrt,random}=Math;
export const G=9.8,RIM=2.9,cl=(v,a,b)=>max(a,min(b,v)); const ang=(a,b)=>{let d=(b-a)%(PI*2);if(d>PI)d-=PI*2;if(d<-PI)d+=PI*2;return d};
const near=(l,a,b,ok)=>{let q=null,D=1e9;for(const p of l){if(ok&&!ok(p))continue;const d=hypot(p.a-a,p.b-b);if(d<D){D=d;q=p}}return q};
// field: {sport,A,B (half size), ga (where the goals stand), gw, gh, e (roundness), half (one basket)}
export class Sim{
 constructor(F,size,lev=1,time=120){ this.F=F;this.size=size;this.lev=lev;this.hoop=F.sport==='hoop';this.puck=F.sport==='puck';this.R=this.puck?.1:.135;this.score=[0,0];this.left=time;this.time=time;this.ph='count';this.t=3.4;this.ev=[];this.n=0;this.first=random()<.5?0:1;
  const K=this.hoop?0:1;this.p=[];for(let t=0;t<2;t++)for(let i=0;i<size+K;i++)this.p.push({i:this.p.length,t,s:i,k:i===size,who:null,a:0,b:0,y:0,vy:0,yaw:0,v:0,st:1,cd:0,stun:0,act:0,an:0,ix:0,iy:0,run:0,think:random()*.5,call:0,q:0,lag:0});
  this.ball={a:0,b:0,h:0,va:0,vb:0,vh:0,own:-1,free:0,last:-1,u:0,st:'free'};this.kick(this.first) }
 dir(t){return t?-1:1} goal(t){const F=this.F;return this.hoop&&F.half?F.ga:this.dir(t)*F.ga}   // where team t scores
 say(k,o={}){this.ev.push({k,...o});if(this.ev.length>24)this.ev.shift()}
 do(p,act){p.act=act;p.an=(p.an+1)%100}
 // everyone back to the start
 kick(t){ const F=this.F,b=this.ball,n=this.size;b.own=-1;b.va=b.vb=b.vh=0;b.h=this.R;b.st='free';b.free=0;b.shot=null;this.clear=null;
  for(const p of this.p){const s=this.dir(p.t),w=n===1?0:(p.s/(n-1)-.5)*F.B*1.05;p.v=0;p.stun=0;p.q=0;p.ch=0;p.y=0;p.vy=0;p.st=1;p.act=0;
   if(this.hoop&&F.half){const top=F.ga-min(6.2,F.ga+F.A-1.6);p.a=p.t===t?top-(p.s?-1.2:0):top+2.0+(p.s?1:0);p.b=n===1?0:p.s?(F.B*.6)*(p.s%2?1:-1):0}
   else if(p.k){p.a=-s*(F.ga-.55);p.b=0}else if(p.t===t&&p.s===0){p.a=-s*.75;p.b=0}else{p.a=-s*(p.t===t?2.6+p.s*.5:3.2);p.b=p.t===t?(p.s%2?1:-1)*F.B*.55:n===1?0:w}
   p.yaw=atan2(0,1);p.fa=this.hoop&&F.half?(p.t===t?1:-1):s;p.fb=0}
  const c=this.p.find(p=>p.t===t&&p.s===0);if(this.hoop){this.take(c)}else{b.a=0;b.b=0} this.turn=t }
 take(p){const b=this.ball;b.own=p.i;b.st='held';b.last=p.i;b.free=0;b.shot=null;p.hold=0;p.ch=0;if(this.hoop&&this.F.half&&this.poss!==undefined&&this.poss!==p.t)this.clear=p.t;this.poss=p.t}
 drop(va,vb,vh,free=.35){const b=this.ball;b.own=-1;b.va=va;b.vb=vb;b.vh=vh;b.st='free';b.free=free}
 bound(o,r){const F=this.F;if(F.e){const A=F.A-r,B=F.B-r,u=o.a/A,w=o.b/B,l=(abs(u)**F.e+abs(w)**F.e)**(1/F.e);if(l>1){o.a=u/l*A;o.b=w/l*B;const na=sign(u)*abs(u)**(F.e-1)/A,nb=sign(w)*abs(w)**(F.e-1)/B,m=hypot(na,nb);return [na/m,nb/m]}return null}
  let n=null;if(abs(o.a)>F.A-r){o.a=sign(o.a)*(F.A-r);n=[sign(o.a),0]}if(abs(o.b)>F.B-r){o.b=sign(o.b)*(F.B-r);n=[0,sign(o.b)]}return n}
 // what a hand on the buttons means: A = shoot or win the ball, B = pass, call or jump
 press(i,k){ const p=this.p[i],b=this.ball;if(this.ph!=='play'||!p||p.stun>0)return; const mine=b.own===i;
  if(k==='A'){if(mine){if(!this.hoop)this.shoot(p)}else if(b.own>=0&&this.p[b.own].t!==p.t||b.own<0)this.tackle(p);else this.call(p)}
  else if(k==='B'){if(mine)this.pass(p);else if(b.own>=0&&this.p[b.own].t===p.t)this.call(p);else if(this.hoop)this.jump(p);else this.tackle(p)}
  else if(k==='S'&&mine&&this.hoop)this.throw(p,.0);else if(k&&k[0]==='S'&&mine&&this.hoop)this.throw(p,+k.slice(1)) }
 call(p){p.call=1.6;this.do(p,'wave')}
 jump(p){if(p.y>0||p.cd>.6)return;p.vy=4.7;p.y=.01;p.cd=max(p.cd,.5);this.do(p,'shot')}
 tackle(p){ if(p.cd>0)return;const b=this.ball;p.cd=this.hoop?1.0:.9;this.do(p,this.hoop?'slap':this.puck?'slap':'tackle');const o=b.own>=0?this.p[b.own]:null,d=hypot(b.a-p.a,b.b-p.b);
  if(!this.hoop){p.lunge=.22}
  if(o&&o.t!==p.t&&!(o.k&&!this.hoop)&&d<(this.hoop?1.25:1.55)){const human=p.who!==null,c=(this.hoop?.32:.72)+(human?.14:-.16+.03*this.lev)-(o.who!==null?.12:0)-(o.run?0.06:0);if(random()<c){const s=random()<.5?1:-1;if(human&&random()<.75){this.take(p);o.stun=.45}else{this.drop(p.fa*3.2+s*p.fb*1.5,p.fb*3.2-s*p.fa*1.5,this.hoop?1.5:.4,.2);o.stun=.4}this.say('steal',{i:p.i});b.last=p.i}} 
  else if(!o&&d<1.35&&b.h<1.3&&b.st==='free')this.take(p) }
 // how open is the way to the goal
 open(p,ga,gb){let m=9;for(const q of this.p){if(q.t===p.t||q.k)continue;const da=ga-p.a,db=gb-p.b,l=hypot(da,db)||1,t=((q.a-p.a)*da+(q.b-p.b)*db)/l;if(t<0||t>l)continue;m=min(m,abs((q.a-p.a)*db-(q.b-p.b)*da)/l)}return m}
 shoot(p){ const F=this.F,g=this.goal(p.t),d=hypot(g-p.a,p.b),human=p.who!==null; // aim: the stick chooses the side
  let aim=abs(p.iy)>.25?sign(p.iy)*F.gw*.36:(random()<.5?-1:1)*F.gw*(.18+random()*.2);const pr=near(this.p,p.a,p.b,q=>q.t!==p.t&&!q.k),cr=pr&&hypot(pr.a-p.a,pr.b-p.b)<1.3?1.5:1;aim+=(random()-.5)*(d*.10+.2)*cr*(human?.85:1.25-.05*this.lev);
  const v=this.puck?min(23,15+d*.5):min(18,11.5+d*.42),da=g-this.ball.a,db=aim-this.ball.b,l=hypot(da,db)||1,t=l/v,h=this.puck?random()*.7:F.gh*(.12+random()*.55);this.do(p,this.puck?'slap':'kick');p.fa=da/l;p.fb=db/l;p.stun=.18;this.drop(da/l*v,db/l*v,(h-this.R)/t+G*t/2,.28);this.ball.shot={t:p.t,i:p.i};this.ball.last=p.i;this.say('shoot',{i:p.i}) }
 // the friend that the stick points to, or the best one
 mate(p){let q=null,S=-1e9;const l=hypot(p.ix,p.iy),fa=l>.3?p.ix/l:p.fa,fb=l>.3?p.iy/l:p.fb;for(const o of this.p){if(o.t!==p.t||o===p||(o.k&&!this.hoop))continue;const da=o.a-p.a,db=o.b-p.b,d=hypot(da,db)||1,op=near(this.p,o.a,o.b,z=>z.t!==p.t),s=(da*fa+db*fb)/d*(p.who!==null?3:1)+min(3,op?hypot(op.a-o.a,op.b-o.b):3)*.5+min(1.6,this.open(p,o.a,o.b))*.8-d*.05+(o.call>0?2.5:0)+(o.who!==null?.5:0);if(s>S){S=s;q=o}}return q}
 pass(p){ const o=this.mate(p);if(!o){if(this.hoop)return;/* alone: a push past the other one */const v=8;this.do(p,this.puck?'slap':'kick');this.drop(p.fa*v,p.fb*v,.6,.32);this.ball.last=p.i;this.say('pass',{i:p.i});return}
  const v=this.puck?15:this.hoop?10.5:11.5;let ta=o.a,tb=o.b;const d0=hypot(ta-p.a,tb-p.b),t0=d0/v;ta=o.a+o.fa*o.v*t0*.9;tb=o.b+o.fb*o.v*t0*.9;const da=ta-this.ball.a,db=tb-this.ball.b,l=hypot(da,db)||1,t=l/v;p.fa=da/l;p.fb=db/l;this.do(p,this.hoop?'throw':this.puck?'slap':'kick');this.drop(da/l*v,db/l*v,this.hoop?(1.1-1.25)/t+G*t/2:.5,.22);if(this.hoop){this.ball.h=1.25}this.ball.to=o.i;this.ball.last=p.i;o.call=0;o.wait=1.1;this.say('pass',{i:p.i}) }
 // basketball: q is how well the button was let go (1 = in the green)
 throw(p,q){ const g=this.goal(p.t),da=g-p.a,db=-p.b,d=hypot(da,db)||.01;p.fa=da/d;p.fb=db/d;const b=this.ball;if(this.clear===p.t){this.say('clear',{i:p.i});return}
  const o=near(this.p,p.a,p.b,z=>z.t!==p.t),od=o?hypot(o.a-p.a,o.b-p.b):9,front=o?((o.a-p.a)*p.fa+(o.b-p.b)*p.fb)/(od||1):0,press=od<1.7&&front>.2?(1.7-od)/1.7:0;p.vy=4.4;p.y=.01;const pts=d>5.6?3:2;
  if(o&&o.y>.12&&od<1.35&&front>.3&&random()<(p.who!==null?.45:.72)){this.do(p,'shot');this.drop(-p.fa*3+p.fb*2*(random()-.5),-p.fb*3+p.fa*2*(random()-.5),2,.25);b.h=1.9;b.last=o.i;this.say('block',{i:o.i});return}
  if(d<2.1){if(o&&od<1.25&&front>.1&&random()<(p.who!==null?.16:.42)){this.do(p,'shot');this.drop(-p.fa*3+p.fb*(random()-.5)*3,-p.fb*3+p.fa*(random()-.5)*3,2,.25);b.h=2;b.last=o.i;this.do(o,'shot');this.say('block',{i:o.i});return}this.do(p,'dunk');b.own=-1;b.st='jam';b.t=.46;b.shot={t:p.t,i:p.i,pts:2,good:q>.05||random()<.8,from:[p.a,p.b],dunk:1};b.last=p.i;p.jam=.46;p.vy=6.2;return}
  const c=cl((q>=1?.97:q*.62)-press*.42*(q>=1?.6:1)-max(0,d-7.5)*.09,.03,.98),good=random()<c;this.do(p,'shot');let ta=g,tb=0;if(!good){const s=random()<.5?-1:1,k=.26+random()*.12;ta+=k*s*.9;tb+=(random()-.5)*.5}
  b.own=-1;b.st='air';b.h=p.y+1.72;b.a=p.a+p.fa*.12;b.b=p.b+p.fb*.12;const top=max(b.h,RIM)+.85+d*.085;b.vh=sqrt(2*G*(top-b.h));const t=b.vh/G+sqrt(2*(top-RIM)/G);b.va=(ta-b.a)/t;b.vb=(tb-b.b)/t;b.shot={t:p.t,i:p.i,pts,good};b.last=p.i;b.free=.3;this.say('shoot',{i:p.i}) }
 goalIn(t,i,o={}){ const own=this.p[i]&&this.p[i].t!==t;this.score[t]+=o.pts||1;this.ph='goal';this.t=this.hoop?1.5:2.7;this.ball.st='in';this.say('goal',{t,i,own,...o});this.next=1-t;for(const p of this.p)if(p.t===t&&!p.k)this.do(p,'cheer') }
 step(dt){ this.n++;const b=this.ball;if(this.ph==='count'){this.t-=dt;if(this.t<=0){this.ph='play';this.say('go')}this.pose(dt);return}
  if(this.ph==='end'){for(const p of this.p)p.v*=1-min(1,dt*6);this.fly(dt);this.pose(dt);return}
  if(this.ph==='goal'){this.t-=dt;for(const p of this.p){p.v*=1-min(1,dt*4);this.go(p,dt)}this.fly(dt);if(this.t<=0){if(this.left<=0&&this.score[0]!==this.score[1])this.end();else{this.kick(this.next);this.ph='play';this.say('go')}}return}
  if(this.left>0){this.left-=dt;if(this.left<=0){this.left=0;if(this.score[0]===this.score[1])this.say('golden');else if(b.st!=='air'&&b.st!=='jam'){this.end();return}else this.last=1}}else if((this.gold=(this.gold||0)+dt)>45&&b.st!=='air'&&b.st!=='jam'){this.end();return}else if(this.last&&b.st!=='air'&&b.st!=='jam'&&this.score[0]!==this.score[1]){this.end();return}
  const h=dt;for(const p of this.p){p.cd=max(0,p.cd-h);p.stun=max(0,p.stun-h);p.call=max(0,p.call-h);p.wait=max(0,(p.wait||0)-h);if(p.k)this.keep(p,h);else if(p.who===null)this.bot(p,h);
   if(this.jamming(p,h))continue;let l=hypot(p.ix,p.iy);if(l>1){p.ix/=l;p.iy/=l;l=1}const own=b.own===p.i,ice=this.puck,S=(p.k?3.7:p.who===null?4.15+.09*this.lev:4.9)*(ice?1.3:1)*(own?.93:1);p.run_=p.run&&p.st>.02&&l>.3&&!p.k;p.st=cl(p.st+(p.run_?-h/3.2:h/5),0,1);if(p.st<=.02)p.run=0;
   const want=p.stun>0?0:l*S*(p.run_?1.32:1)*(p.ch?.35:1)*(own&&this.hoop?this.body(p):1);if(l>.12&&p.stun<=0){const t=atan2(p.iy,p.ix),c=atan2(p.fb,p.fa),n=c+ang(c,t)*min(1,h*(ice?6:14));p.fa=cos(n);p.fb=sin(n)}
   p.v+=(want-p.v)*min(1,h*(ice?3:want>p.v?8:11));if(p.lunge>0){p.lunge-=h;p.v=max(p.v,6.4)}this.go(p,h)}
  // nobody stands inside another one
  for(let i=0;i<this.p.length;i++)for(let j=i+1;j<this.p.length;j++){const p=this.p[i],q=this.p[j],da=q.a-p.a,db=q.b-p.b,d=hypot(da,db);if(d<.62&&d>1e-4){const k=(.62-d)/d/2;p.a-=da*k;p.b-=db*k;q.a+=da*k;q.b+=db*k}}
  if(b.own>=0){const p=this.p[b.own];p.hold=(p.hold||0)+h;b.u=(b.u||0)+h;const f=this.puck?.78:this.hoop?.34:.50+.10*abs(sin(b.u*7))*min(1,p.v/3);b.a=p.a+p.fa*f-(this.hoop?-p.fb*.36:0)*1;b.b=p.b+p.fb*f+(this.hoop?-p.fa*.36:0);if(this.hoop){b.b=p.b+p.fb*f+p.fa*.36*this.F.hand;b.a=p.a+p.fa*f-p.fb*.36*this.F.hand}b.h=this.hoop?this.R+.62*abs(cos(PI*b.u*1.9)):this.R;b.va=p.fa*p.v;b.vb=p.fb*p.v;
   if(this.hoop&&this.F.half&&this.clear===p.t&&hypot(this.F.ga-p.a,p.b)>this.far()){this.clear=null;this.say('cleared',{t:p.t})}
   if(p.k&&!this.hoop){b.h=p.hold<.9?.9:b.h;if(p.hold>1.1)this.pass(p)}
   // a bot that wants the ball pokes at it now and then
   }else this.fly(h);
  this.pick();this.pose(h) }
 // a defender who stands in the way slows the one with the ball
 body(p){let k=p.who!==null?1:.86;for(const q of this.p){if(q.t===p.t)continue;const a=q.a-p.a,b=q.b-p.b,d=hypot(a,b);if(d<1.25&&(a*p.ix+b*p.iy)/(d||1)>.35)k*=p.who!==null?.72:.42}return k}
 far(){return min(5.4,this.F.ga+this.F.A-1.6)}
 end(){this.ph='end';this.t=0;const w=this.score[0]===this.score[1]?-1:this.score[0]>this.score[1]?0:1;this.say('end',{t:w});for(const p of this.p)if(p.t===w)this.do(p,'cheer')}
 go(p,h){p.a+=p.fa*p.v*h;p.b+=p.fb*p.v*h;this.bound(p,.34)} pose(h){for(const p of this.p)if(p.y>0||p.vy>0){p.vy-=14*h;p.y+=p.vy*h;if(p.y<=0){p.y=0;p.vy=0}}}
 jamming(p,h){if(!(p.jam>0))return false;p.jam-=h;const g=this.goal(p.t),d=hypot(g-p.a,p.b)||1,k=max(0,d-.42)*min(1,h*9)/d;p.a+=(g-p.a)*k;p.b+=-p.b*k;p.v=0;return true}
 fly(h){ const b=this.ball,F=this.F;b.free=max(0,b.free-h);
  if(b.st==='jam'){const p=this.p[b.shot.i];b.t-=h;b.a=p.a+p.fa*.38;b.b=p.b+p.fb*.38;b.h=min(RIM+.1,p.y+1.75);if(b.t<=0){b.a=this.goal(p.t);b.b=0;b.h=RIM;this.swish()}return}
  if(b.st==='net'||b.st==='in'&&this.hoop){b.vh-=G*h;b.h+=b.vh*h;b.a+=(b.va||0)*h;if(b.h<this.R){b.h=this.R;b.vh=abs(b.vh)>1.2?-b.vh*.6:0}return}
  if(b.st==='air'){b.vh-=G*h;b.a+=b.va*h;b.b+=b.vb*h;b.h+=b.vh*h;if(b.vh<0&&b.h<=RIM+.02){if(b.shot.good){b.a=this.goal(b.shot.t);b.b=0;this.swish()}else{this.say('rim');b.st='free';b.h=RIM+.12;const g=this.goal(b.shot.t),da=b.a-g,db=b.b,l=hypot(da,db)||1,f=1.2+random()*1.8,back=-sign(g)*(.8+random()*1.6);b.va=da/l*f+back;b.vb=db/l*f+(random()-.5)*2;b.vh=2+random()*1.6;b.free=.12;b.shot=null}}return}
  const n=Math.ceil(h/.012),d=h/n;for(let i=0;i<n;i++){const oa=b.a;b.vh-=G*d;b.a+=b.va*d;b.b+=b.vb*d;b.h+=b.vh*d;if(b.h<this.R){b.h=this.R;if(b.vh<-1.1){b.vh*=this.puck?-.2:this.hoop?-.72:-.55;b.va*=.93;b.vb*=.93;this.bounce=1}else b.vh=0}const fr=b.h<this.R+.02?(this.puck?.32:this.hoop?.7:.95):.1;b.va*=1-fr*d;b.vb*=1-fr*d;
   if(b.st==='in'){const g=sign(b.a)*F.ga,s=sign(b.a);if((b.a-g)*s>.7){b.a=g+.7*s;b.va*=-.1}if((b.a-g)*s<this.R){b.a=g+this.R*s;b.va=abs(b.va)*s}b.b=cl(b.b,-F.gw/2+this.R,F.gw/2-this.R);b.va*=1-3*d;b.vb*=1-3*d;continue}
   if(!this.hoop&&this.ph==='play'&&abs(b.a)>F.ga&&abs(oa)<=F.ga){if(abs(b.b)<F.gw/2-.04&&b.h<F.gh-.04){const t=b.a>0?0:1;this.goalIn(t,b.last);continue}if(abs(b.b)<F.gw/2+.14&&b.h<F.gh+.14){b.a=oa;b.va*=-.55;this.say('post')}}
   // the back and the sides of the goal are closed
   if(!this.hoop&&abs(b.a)>F.ga&&abs(b.a)<F.ga+1&&abs(b.b)<F.gw/2+.1&&b.h<F.gh){b.b=sign(b.b||1)*(F.gw/2+.12)}
   const w=this.bound(b,this.R);if(w){const k=b.va*w[0]+b.vb*w[1];if(k>0){b.va-=1.6*k*w[0];b.vb-=1.6*k*w[1];if(k>3)this.say('wall')}}} }
 swish(){const b=this.ball,s=b.shot;b.st='net';b.vh=-2;b.va=0;b.vb=0;if(s.dunk&&!s.good){b.st='free';b.vh=3;b.va=-sign(this.goal(s.t))*2.4;b.free=.2;this.say('rim');return}if(this.ph==='play')this.goalIn(s.t,s.i,{pts:s.pts,dunk:s.dunk})}
 pick(){ const b=this.ball;if(b.own>=0||b.st!=='free'||this.ph!=='play')return;let q=null,D=1e9;for(const p of this.p){if(p.stun>0||(b.free>0&&(p.i===b.last||b.shot&&b.shot.t===p.t)))continue;const d=hypot(b.a-p.a,b.b-p.b),v=hypot(b.va,b.vb),hi=p.k?1.85:this.hoop?1.75+p.y:1.0+p.y;if(b.h>hi)continue;let r=this.hoop?.72:p.i===b.to?.95:.66;if(p.k){r=.62+.06*this.lev;if(b.shot&&b.shot.t!==p.t&&!b.shot['k'+p.i]&&d<r+.35){b.shot['k'+p.i]=1;p.safe=random()<this.save(v);if(d<r+.35)this.do(p,'save')}if(b.shot&&b.shot.t!==p.t&&!p.safe)continue}else if(b.shot&&v>9&&p.t!==b.shot.t&&!p.k&&random()<.6)continue;else if(v>9.5&&p.i!==b.to&&p.who===null&&random()<.55)continue;if(d<r&&d<D){D=d;q=p}}
  if(q){if(q.k&&b.shot&&b.shot.t!==q.t){this.say('save',{i:q.i});if(random()<.45){const s=random()<.5?1:-1;b.va=-sign(b.va)*(2.5+random()*2);b.vb=s*(3+random()*3);b.vh=1.6;b.free=.3;b.last=q.i;b.shot=null;b.to=-1;return}}b.to=-1;this.take(q)} }
 save(v){return cl(.50+.035*this.lev-(v-14)*.02,.35,.85)}
 keep(p,h){ const F=this.F,b=this.ball,s=-this.dir(p.t),g=s*F.ga;let ta=g-s*.55,tb=cl(b.b*.42,-F.gw*.36,F.gw*.36);if(b.shot&&b.shot.t!==p.t&&b.va*s>2){const t=(g-b.a)/b.va;tb=cl(b.b+b.vb*t,-F.gw/2,F.gw/2)}else if(b.own<0&&hypot(b.a-g,b.b)<2.4){ta=b.a;tb=b.b}const own=b.own===p.i;if(own){ta=g-s*.8;tb=p.b}const da=ta-p.a,db=tb-p.b,d=hypot(da,db);p.ix=d>.08?da/d*min(1,d*2.4):0;p.iy=d>.08?db/d*min(1,d*2.4):0;if(d<.2){p.fa=-s;p.fb=0}}
 bot(p,h){ const F=this.F,b=this.ball,L=this.lev,o=b.own>=0?this.p[b.own]:null,g=this.goal(p.t),s=this.dir(p.t);p.think-=h;let ta=p.a,tb=p.b,run=0,k=1;p.ch=0;
  if(o===p){ const d=hypot(g-p.a,p.b),fo=near(this.p,p.a,p.b,q=>q.t!==p.t&&!q.k),fd=fo?hypot(fo.a-p.a,fo.b-p.b):9;ta=g;tb=0;if(this.hoop){if(this.clear===p.t){ta=F.ga-this.far()-.8;tb=p.b*.6}else if(p.think<=0){p.think=.35+random()*.5;if(d<2&&(fd>1||random()<.5)||(d<7&&(fd>1.5||p.hold>2.6)&&random()<.5+.03*L)){this.throw(p,random()<.16+.05*L?1:.35+random()*.4);return}if(fd<1.5&&this.size>1&&random()<.55){this.pass(p);return}}}
   else{const op=this.open(p,g,0);if(p.think<=0){p.think=.28+random()*.5;if(d<F.ga*.95&&op>.45&&p.hold>.35&&random()<(d<5?.85:.35+.03*L)){p.iy=0;this.shoot(p);return}const m=near(this.p,p.a,p.b,q=>q.call>0&&q.t===p.t&&q!==p);if(m&&random()<.85||fd<1.7&&this.size>1&&random()<.5){this.pass(p);return}}if(d<2)tb=p.b*.5}
   if(fo&&fd<2.6){const ga=ta-p.a,gb=tb-p.b,l=hypot(ga,gb)||1,x=((fo.a-p.a)*ga+(fo.b-p.b)*gb)/l;if(x>-.3){const side=(ga*(fo.b-p.b)-gb*(fo.a-p.a))>0?1:-1;/* go round on the free side */ta=p.a+ga/l*1.6+gb/l*side*1.5;tb=p.b+gb/l*1.6-ga/l*side*1.5}run=fd<1.8&&p.st>.5} }
  else if(!o||o.t!==p.t){ const c=b.own<0&&b.to>=0&&this.p[b.to].t===p.t&&b.free>=0&&hypot(b.va,b.vb)>3?this.p[b.to]:near(this.p,b.a,b.b,q=>q.t===p.t&&!q.k&&q.stun<=0); // the nearest goes to the ball, the others stay between it and the goal
   if(c===p||p.wait>0){const t=min(.6,hypot(b.a-p.a,b.b-p.b)/9);ta=b.a+b.va*t;tb=b.b+b.vb*t;if(o){const gg=this.goal(1-p.t),l=hypot(gg-o.a,o.b)||1;ta=o.a+(gg-o.a)/l*.95;tb=o.b-o.b/l*.95;const d=hypot(b.a-p.a,b.b-p.b);if(d<1.35&&p.cd<=0&&p.think<=0){p.think=(this.hoop?1.5:.75)+random()*(1.5-L*.08);this.tackle(p)}if(this.hoop&&o.act==='shot'&&d<1.5&&p.y<=0&&random()<h*6)this.jump(p);run=d>4&&p.st>.6}else run=p.st>.5&&hypot(ta-p.a,tb-p.b)>2.5}
   else{const m=this.p.filter(q=>q.t!==p.t&&!q.k&&q!==o)[(p.s+(this.size>2?1:0))%max(1,this.size-1)],gg=this.goal(1-p.t);if(m){ta=m.a+(gg-m.a)*.3;tb=m.b*.72}else{ta=(b.a+gg)/2;tb=b.b*.5}} }
  else{ // a friend has it: find a free place
   if(p.think<=0){p.think=.8+random()*1.1;const w=(p.s%2?1:-1)*(random()<.25?-1:1);if(this.hoop){const r=2.6+random()*3.2,an=(w*(.35+random()*.8));p.ta=cl(g-sign(g)*r*cos(an),-F.A+1,F.A-1);p.tb=cl(r*sin(an)*1.3,-F.B+1,F.B-1)}else{p.ta=cl(o.a+s*(1.5+random()*4),-F.ga+1.5,F.ga-1.5);p.tb=w*F.B*(.35+random()*.35)}}ta=p.ta??p.a;tb=p.tb??p.b;k=.85 }
  const da=ta-p.a,db=tb-p.b,d=hypot(da,db);k*=min(1,d*1.4);if(d>.15){p.ix=da/d*k;p.iy=db/d*k}else{p.ix=p.iy=0;const x=b.a-p.a,y=b.b-p.b,l=hypot(x,y)||1,c=atan2(p.fb,p.fa),n=c+ang(c,atan2(y/l,x/l))*min(1,h*8);p.fa=cos(n);p.fb=sin(n)}p.run=run?1:0 }
 // small numbers for the others
 pack(){const r=v=>Math.round(v*100)/100,b=this.ball;return {n:this.n,ph:this.ph,t:r(this.t),l:r(this.left),s:this.score,b:[r(b.a),r(b.b),r(b.h),r(b.va),r(b.vb),r(b.vh),b.own,b.st,b.last],c:this.clear??-1,p:this.p.map(p=>[r(p.a),r(p.b),r(p.y),r(p.fa),r(p.fb),r(p.v),p.act||0,p.an,r(p.st),p.who])}}
 unpack(m,soft){this.ph=m.ph;this.t=m.t;this.left=m.l;this.score=m.s;const b=this.ball;b.own=m.b[6];b.st=m.b[7];b.last=m.b[8];this.clear=m.c<0?null:m.c;if(soft)b.tg=m.b;else[b.a,b.b,b.h,b.va,b.vb,b.vh]=m.b;m.p.forEach((q,i)=>{const p=this.p[i];if(!p)return;p.act=q[6];p.an=q[7];p.st=q[8];p.who=q[9];if(soft)p.tg=q;else[p.a,p.b,p.y,p.fa,p.fb,p.v]=q})}
 // between two messages: go on as before, and drift to where the other phone says
 glide(dt,me){const b=this.ball,k=1-Math.exp(-dt*11);for(const p of this.p){const q=p.tg;if(!q)continue;q[0]+=q[3]*q[5]*dt;q[1]+=q[4]*q[5]*dt;p.y+=(q[2]-p.y)*min(1,dt*14);if(p.i===me){const e=hypot(q[0]-p.a,q[1]-p.b),c=e>2.2?1:dt*1.6;p.a+=(q[0]-p.a)*min(1,c);p.b+=(q[1]-p.b)*min(1,c);continue}p.a+=(q[0]-p.a)*k;p.b+=(q[1]-p.b)*k;const c=atan2(p.fb,p.fa),n=c+ang(c,atan2(q[4],q[3]))*k;p.fa=cos(n);p.fb=sin(n);p.v+=(q[5]-p.v)*k}
  const q=b.tg;if(q){q[0]+=q[3]*dt;q[1]+=q[4]*dt;q[2]=max(this.R,q[2]+q[5]*dt);q[5]-=G*dt;if(b.own>=0){const p=this.p[b.own],f=this.puck?.78:this.hoop?.34:.55;b.u=(b.u||0)+dt;const s=this.hoop?.36*this.F.hand:0;b.a=p.a+p.fa*f-p.fb*s;b.b=p.b+p.fb*f+p.fa*s;b.h=this.hoop?this.R+.62*abs(cos(PI*b.u*1.9)):q[2]>.5?q[2]:this.R}else{const g=1-Math.exp(-dt*18);b.a+=(q[0]-b.a)*g;b.b+=(q[1]-b.b)*g;b.h+=(q[2]-b.h)*g}} }
 // this phone's own runner answers at once
 self(p,dt){let l=min(1,hypot(p.ix,p.iy));const S=4.9*(this.puck?1.3:1)*(this.ball.own===p.i?.93:1)*(p.run&&p.st>.03?1.32:1);if(l>.12){const c=atan2(p.fb,p.fa),n=c+ang(c,atan2(p.iy,p.ix))*min(1,dt*(this.puck?6:14));p.fa=cos(n);p.fb=sin(n)}p.v+=(l*S-p.v)*min(1,dt*(this.puck?3:8));this.go(p,dt)}
}

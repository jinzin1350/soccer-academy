// The match itself, with no drawing in it: movement, ball, rivals, keepers, rules. Team 0 is the child's and attacks +z.
// Facing yaw 0 looks along +z; a player's left is +x.
import {CONTACT,KICKLEN,DIVE_AT,angle,ss,sat,mix} from './anim.js';
const {sin,cos,abs,min,max,hypot,atan2,PI,sign,sqrt,exp}=Math;
export let W=8,L=14; export const setCourt=(w,l)=>{W=w;L=l}; // half width and length
export let GW=2.05,GH=2.0,N=4; export const setGoal=(w,h)=>{GW=w;GH=h}; // half width and height of the goal; players a side, the keeper last
export const R=.115,G=9.8,WALL=1.05,POST=.05,NETZ=1.15;
// The button sits by the right edge, so there is little room to slide right: a slide picks the side, and a thumb's width reaches the corner
export const across=(base,dx)=>{const d=Math.abs(dx);if(d<14)return base;return -Math.sign(dx)*(d<112?Math.min(1.81,.45+(d-14)/33):Math.min(2.7,1.81+(d-112)/30))};
export const RIVALS=[ // speed, reaction, tackling, shot aim, keeper
 {id:'rookies',name:'Park Rookies',stars:1,sp:.78,think:.85,tackle:.18,aim:.22,gk:.40,press:.5},
 {id:'alley',name:'Alley Cats',stars:2,sp:.85,think:.66,tackle:.28,aim:.34,gk:.55,press:.65},
 {id:'night',name:'Night Owls',stars:3,sp:.91,think:.54,tackle:.40,aim:.46,gk:.68,press:.8},
 {id:'volt',name:'Volt Squad',stars:4,sp:.96,think:.44,tackle:.52,aim:.58,gk:.80,press:.92},
 {id:'legends',name:'Street Legends',stars:5,sp:.99,think:.38,tackle:.56,aim:.64,gk:.86,press:1}];
// the child picks how hard the rivals play. cut: how good they are at reading a pass
export const LEVELS=[{id:'easy',name:'Easy',sp:.92,think:1.35,tackle:.6,aim:.7,gk:.8,press:.8,cut:.25,mate:1.04},{id:'medium',name:'Medium',sp:1,think:1,tackle:1,aim:1,gk:1,press:1,cut:.5,mate:1},{id:'hard',name:'Hard',sp:1.07,think:.72,tackle:1.3,aim:1.25,gk:1.12,press:1.2,cut:.8,mate:.98}];
const MATE={sp:.95,think:.4,tackle:.5,aim:.7,gk:.86,press:.6};
let SPOT=[[0,-3.2],[3.6,2.6],[-3.6,2.6]]; export const setSide=(n,spots)=>{N=n;SPOT=spots};
const NONE={shot:0,dribble:0,pass:0,speed:0};
export class Sim{
 constructor(rival,rand=Math.random,level=1,grown=null){ this.rand=rand; const P=this.pw={shot:0,dribble:0,pass:0,speed:0,...grown},lift=max(0,(P.shot+P.dribble+P.pass+P.speed)/4); const V=LEVELS[level]||LEVELS[1],R0={...rival};this.level=level;R0.sp*=V.sp*(1+.05*lift);R0.think*=V.think*(1-.12*lift);for(const k of ['tackle','aim','gk','press'])R0[k]=min(.97,R0[k]*V[k]);R0.cut=V.cut; this.ai=[{...MATE,sp:MATE.sp*V.mate,cut:.6},R0]; this.score=[0,0]; this.clock=this.mins||120; this.golden=false; this.events=[]; this.t=0; this.stats={shots:0,passes:0,skills:0,steals:0};
  this.p=[]; for(let team=0;team<2;team++)for(let i=0;i<N;i++)this.p.push({id:team*N+i,team,i,gk:i===N-1,x:0,z:0,vx:0,vz:0,yaw:team?PI:0,ph:Math.random(),act:null,at:0,cool:0,think:rand(),tx:0,tz:0,lean:0,near:0,v:0});
  this.ball={x:0,y:R,z:0,vx:0,vy:0,vz:0,curl:0,owner:null,last:null,free:0,shot:null}; this.ctl=1; this.kickoff(0) }
 say(type,o={}){this.events.push({type,...o})}
 kickoff(team){ const d=team?-1:1; this.phase='ready'; this.pt=0; this.kick=team;
  for(const p of this.p){ const s=p.team?-1:1; p.vx=p.vz=0;p.act=null;p.cool=0;p.near=0; if(p.gk){p.x=0;p.z=-s*(L-.8)} else {p.x=s*SPOT[p.i][0]*(p.team===team?1:.55); p.z=p.i?-s*(p.team===team?.9:3.4):-s*(p.team===team?5:7)} p.yaw=p.team?PI:0 }
  const a=this.p[team*N+1]; a.x=0;a.z=-d*.5; const b=this.ball; Object.assign(b,{mine:null,x:0,y:R,z:0,vx:0,vy:0,vz:0,curl:0,owner:a,shot:null,free:0,last:a,target:null,mouth:false}); this.ctl=team?this.nearest(0,0,0).id:1 }
 nearest(team,x,z,not){ let m=null,d=1e9; for(const p of this.p)if(p.team===team&&!p.gk&&p!==not){const e=hypot(p.x-x,p.z-z);if(e<d){d=e;m=p}} return m}
 fwd(p){return [sin(p.yaw),cos(p.yaw)]}
 might(p){return p.team?NONE:p.pw||this.pw} // what this player's own skills add
 mine(p){return p.team===0&&p.id===this.ctl}
 busy(p){return p.act&&['strike','slide','dive','stumble','throw','hold'].includes(p.act.type)}
 // ---------------------------------------------------------------- the child's moves
 aimAt(p,tx,ty,pow){ const goal=p.team?-L:L,dx=tx-p.x,dz=goal-p.z,d=hypot(dx,dz); const style=ty>1.15&&pow<.55&&d>3.5?'chip':abs(tx)>.75&&pow<.86?'curl':'laces'; return {style,d}}
 shoot(p,tx,ty,pow){ if(this.ball.owner!==p||this.busy(p))return false; const {style,d}=this.aimAt(p,tx,ty,pow),goal=p.team?-L:L,yaw=atan2(tx-p.x,goal-p.z),side=sign(tx-p.x)*(p.team?-1:1)||1;
  // curling with the inside of the foot bends the ball toward the other side: pick the foot that suits the corner
  const foot=style==='curl'?-side:(abs(angle(p.yaw,yaw))>.5?-sign(angle(p.yaw,yaw)):-1)||-1; const rd=yaw-foot*(style==='curl'?.30:.16);
  p.act={type:'strike',style,foot,pow,t:0,shot:{tx,ty,yaw,style,pow},face:rd,hit:false,h:sat(ty/2),goal}; this.stats.shots+=p.team?0:1; this.say('windup',{p:p.id}); return true }
 // the path the ball would take, for the aiming line
 path(p,tx,ty,pow,n=22){ const {style}=this.aimAt(p,tx,ty,pow),b=this.ball,goal=p.team?-L:L,dz=goal-b.z,dx=tx-b.x,d=hypot(dx,dz),side=sign(tx-p.x)||1,gr=this.might(p).shot,sp=(1+.18*gr)*(style==='chip'?mix(8.5,11,pow):style==='curl'?mix(12,16.5,pow):mix(14,22,pow)),T=d/sp,c=style==='curl'?side*mix(5,8.5,pow)*(1+.35*gr)*min(1,d/7):0,pts=[]; for(let i=0;i<=n;i++){const t=T*i/n;pts.push([b.x+(dx/T-c*T/2)*t+c*t*t/2,max(R*.7,R+((ty-R)/T+G*T/2)*t-G*t*t/2),b.z+dz/T*t])} return {style,pts,foot:style==='curl'?-side:0} }
 // who a pass would go to: the player the stick points at, unless he is right behind a rival and another is nearly as straight
 pick(p,mx,mz){ let best=null,bs=-1e9; const aimed=hypot(mx,mz)>.25,aim=aimed?atan2(mx,mz):p.yaw; for(const q of this.p)if(q.team===p.team&&q!==p&&!q.gk){const dx=q.x-p.x,dz=q.z-p.z,d=hypot(dx,dz),a=abs(angle(aim,atan2(dx,dz)));let s=-a*(aimed?3:1.8)-abs(d-6)*.05;for(const o of this.p)if(o.team!==p.team&&!o.gk&&this.lane(p,q,o)<.7)s-=.35;if(s>bs){bs=s;best=q}} return best }
 pass(p,mx,mz){ if(this.ball.owner!==p||this.busy(p))return false; const q=this.pick(p,mx,mz); return q?this.passTo(p,q):false }
 // where the receiver and the ball meet: the ball slows at 2 m/s2 and should arrive at a pace he can control
 meet(x0,z0,q,lofted){ let x=q.x,z=q.z,v=9,T=.5; for(let i=0;i<4;i++){ const d=hypot(x-x0,z-z0); if(lofted){T=max(.55,d/10.5);v=d/T}else{const va=mix(5.2,7,sat(d/12));v=sqrt(va*va+4*d);T=(v-va)/2+.02} const k=min(.7,T)*.75;x=max(-W+.7,min(W-.7,q.x+q.vx*k));z=max(-L+.9,min(L-.9,q.z+q.vz*k)) } return {x,z,v,T} }
 lane(a,b,o){const dx=b.x-a.x,dz=b.z-a.z,l=dx*dx+dz*dz||1,t=sat(((o.x-a.x)*dx+(o.z-a.z)*dz)/l);return hypot(o.x-a.x-dx*t,o.z-a.z-dz*t)}
 passTo(p,q){ const {x,z}=this.meet(p.x,p.z,q),d=hypot(x-p.x,z-p.z),yaw=atan2(x-p.x,z-p.z); let block=9; for(const o of this.p)if(o.team!==p.team)block=min(block,this.lane(p,{x,z},o)); const da=angle(p.yaw,yaw),foot=da>0?-1:1;
  p.act={type:'strike',style:'pass',foot,pow:.4,t:0,pass:{q,x,z,loft:block<.95&&d>3},face:yaw-foot*.35,hit:false,h:0}; if(!p.team)this.stats.passes++; return true }
 fool(o,k){ if(o&&!o.gk&&this.rand()<k){o.cool=max(o.cool,.55+.35*k);o.slow=.45+.3*k} } // he bites: he goes the wrong way for a moment
 trick(p){ return p.trick||p.pw||{} } // his own move, and how sure he is of it
 // ---- sprinting. Energy runs out in about four seconds and comes back in seven; an empty tank has to fill a little first
 energy(p,want,dt){ if(p.en===undefined)p.en=1; const s=max(0,this.might(p).speed),mv=hypot(p.mx||0,p.mz||0)>.3,go=want&&mv&&!p.tired&&!this.busy(p)&&!(p.act&&p.act.type==='stumble'); p.sprint=go; if(go){p.en-=dt/(3.6+2.2*s);if(p.en<=0){p.en=0;p.tired=true;p.sprint=false}} else {p.en=min(1,p.en+dt/(7-2.5*min(1,s)));if(p.en>.28)p.tired=false} return go?(this.ball.owner===p?1.24:1.32):1 }
 // through his legs, or over his head: the ball leaves the foot, nobody else can touch it for a moment, and the player runs round to it
 past(p,o,kind,k){ const b=this.ball,dx=o.x-p.x,dz=o.z-p.z,d=hypot(dx,dz)||1,go=d+(kind==='rain'?2.5:2.0),x=p.x+dx/d*go,z=p.z+dz/d*go; if(abs(x)>W-.7||abs(z)>L-1.2)return false; const ok=this.rand()<(kind==='rain'?.50:.54)+.46*k;
  p.act={type:kind,t:0,len:.46,C:.14,hit:false,to:[x,z],o,ok,side:this.rand()<.5?1:-1}; p.yaw+=angle(p.yaw,atan2(dx,dz))*.8; return true }
 release(p,a){ const b=this.ball,T=a.type==='rain'?.98:.42,dx=a.to[0]-b.x,dz=a.to[1]-b.z; b.owner=null;b.last=p;b.target=p;b.passT=0;b.shot=null;b.curl=0;b.free=a.type==='rain'?.42:.2;b.vx=dx/T*.94;b.vz=dz/T*.94;b.vy=a.type==='rain'?(R-b.y)/T+G*T/2:0;b.mine=a.ok?p:null;b.mineT=a.type==='rain'?1.3:.8; if(!a.ok){const f=a.type==='rain'?.45:.40;b.vx*=f;b.vz*=f;b.vy*=.55;b.target=null;b.free=.05;p.cool=.35} else p.burst=max(p.burst||0,1.0+.3*(this.trick(p).mv||0)); if(a.ok){a.o.cool=max(a.o.cool,.75);if(!this.busy(a.o))a.o.act={type:'stumble',t:0,len:.55};this.say('beat',{p:p.id,kind:a.type})} }
 skill(p){ if(this.ball.owner!==p||this.busy(p)||p.skillCool>0)return false; const Q=this.trick(p),M=Q.move,mk=Q.mv||0; let o=null,d=1e9;for(const q of this.p)if(q.team!==p.team){const e=hypot(q.x-p.x,q.z-p.z);if(e<d){d=e;o=q}} const [fx,fz]=this.fwd(p),side=o?sign((o.x-p.x)*fz-(o.z-p.z)*fx)||1:1; const ahead=o&&((o.x-p.x)*fx+(o.z-p.z)*fz)/(d||1);
  if((M==='meg'||M==='rain')&&o&&!o.gk&&d>.55&&d<(M==='rain'?3.0:2.6)&&ahead>.55&&this.past(p,o,M,mk)){ p.safe=.35;p.skillCool=3-1.3*mk;if(!p.team)this.stats.skills++;this.say('skill',{p:p.id,kind:M});return true }
  if(M==='drag'){ this.fool(o,.25+.72*mk); p.act={type:'drag',t:0,side:o?-side:1,yaw0:p.yaw,len:.50};p.safe=.65+.6*mk;p.skillCool=1.9-.9*mk;p.burst=1.0+.35*mk;if(!p.team)this.stats.skills++;this.say('skill',{p:p.id,kind:M});return true }
  this.fool(o,.15+.8*mk);
  const spin=M==='step'?false:M==='spin'?true:hypot(p.vx,p.vz)>2.2&&this.rand()<.55;
  p.act={type:spin?'spin':'step',t:0,side:-side,yaw0:p.yaw,len:spin?.52:.42}; const dr=(this.mine(p)?this.might(p).dribble:0)+.35*mk;p.safe=.60+.50*dr;p.skillCool=max(.6,1.85-.7*dr-.45*mk); p.burst=.95+.35*dr; if(!p.team)this.stats.skills++; this.say('skill',{p:p.id,kind:p.act.type}); return true }
 tackle(p,big){ if(this.ball.owner===p||this.busy(p)||p.cool>0)return false; const b=this.ball,d=hypot(b.x-p.x,b.z-p.z); const yaw=atan2(b.x-p.x,b.z-p.z); p.yaw+=angle(p.yaw,yaw)*.8;
  if(d>1.25||big){p.act={type:'slide',t:0,foot:-1,len:.95,done:false};const v=7.2;p.vx=sin(yaw)*v;p.vz=cos(yaw)*v;p.cool=1.15;this.say('slide',{p:p.id})} else {p.act={type:'poke',t:0,foot:-1,len:.42,done:false};p.cool=.55} return true }
 switchTo(){ const b=this.ball,c=this.p[this.ctl]; const q=this.nearest(0,b.x+b.vx*.25,b.z+b.vz*.25,c); if(q)this.ctl=q.id }
 // ---------------------------------------------------------------- one step
 step(dt,inp){ this.t+=dt; const b=this.ball;
  if(this.phase==='ready'){ this.pt+=dt; if(this.pt>.9){this.phase='play';this.say('whistle')} }
  else if(this.phase==='play'){ if(!this.golden){const was=this.clock;this.clock=max(0,this.clock-dt);if(was>10&&this.clock<=10)this.say('ten');if(this.clock<=0){ if(this.score[0]===this.score[1]){this.golden=true;this.say('golden')} else if(!b.shot||b.owner)return this.finish() }} }
  else this.pt+=dt;
  const live=this.phase==='play'; for(const p of this.p){ p.cool=max(0,p.cool-dt);p.safe=max(0,(p.safe||0)-dt);p.skillCool=max(0,(p.skillCool||0)-dt);p.burst=max(0,(p.burst||0)-dt);if(p.slow)p.slow=max(0,p.slow-dt); if(p.act){p.act.t+=dt;this.action(p,dt)} }
  if(live){ this.user(inp,dt); for(const p of this.p)if(p.gk)this.keeper(p,dt);else if(p.id!==this.ctl||inp.auto)this.think(p,dt) } else for(const p of this.p)if(!p.act||p.act.type!=='cheer'){p.mx=p.mz=0}
  for(const p of this.p)this.move(p,dt); this.apart(); this.moveBall(dt); if(live)this.contest(dt) }
 finish(){ this.phase='end';this.pt=0;const win=this.score[0]>this.score[1];this.say('end',{win});for(const p of this.p){p.act={type:'cheer',kind:(p.team===0)===win?(p.i===1?'pump':'jump'):'sad',t:0};p.vx=p.vz=0} }
 user(inp,dt){ const p=this.p[this.ctl],b=this.ball; if(!inp.auto){ const own=b.owner===p; p.mx=inp.mx;p.mz=inp.mz; p.top=(own?5.0:5.5)*(1+.15*this.might(p).speed)*(p.burst>0?1.22:1)*(inp.aim?.55:1); {const e=this.energy(p,!!inp.run&&!inp.aim,dt);p.top*=p.burst>0?max(1,e/1.12):e}
   if(b.target===p&&!b.owner){ const v=hypot(b.vx,b.vz)||1,ux=b.vx/v,uz=b.vz/v,al=max(.2,(p.x-b.x)*ux+(p.z-b.z)*uz),x=b.x+ux*al-p.x,z=b.z+uz*al-p.z,off=hypot(x,z),k=min(1,off/.5); let ax=x/(off||1)*k,az=z/(off||1)*k; if(al<2.2||off<.35){ax+=inp.mx*.35;az+=inp.mz*.35} p.mx=ax;p.mz=az;return }
   // help to reach a loose ball or an incoming pass when the stick is idle
   if(!own&&hypot(inp.mx,inp.mz)<.15&&(!b.owner)&&hypot(b.x-p.x,b.z-p.z)<5){const T=.35,x=b.x+b.vx*T,z=b.z+b.vz*T,d=hypot(x-p.x,z-p.z);if(d>.25){p.mx=(x-p.x)/d;p.mz=(z-p.z)/d}} }
  // hand control to whoever matters now
  if(b.owner&&b.owner.team===0&&!b.owner.gk&&b.owner.id!==this.ctl)this.ctl=b.owner.id;
  else if((!b.owner||b.owner.team===1)&&!(b.target&&b.target.team===0)){ const q=this.nearest(0,b.x,b.z),c=this.p[this.ctl]; this.swap=(this.swap||0)-dt; if(q&&q!==c&&this.swap<0&&hypot(c.x-b.x,c.z-b.z)>hypot(q.x-b.x,q.z-b.z)+2.6){this.ctl=q.id;this.swap=.8} }
  else if(b.target&&b.target.team===0&&!b.owner)this.ctl=b.target.id }
 // ---------------------------------------------------------------- rivals and team mates
 think(p,dt){ const A=this.ai[p.team],b=this.ball,s=p.team?-1:1,own=b.owner,mine=own&&own.team===p.team; p.think-=dt; p.top=5.2*A.sp*(p.burst>0?1.2:1); if(p.en!==undefined){this.energy(p,false,dt)} if(p.team&&own&&own.sprint&&hypot(own.x-p.x,own.z-p.z)<6)p.top*=[1.04,1.12,1.19][this.level]??1.1; const go=(x,z,k=1,stop=.25)=>{const dx=x-p.x,dz=z-p.z,d=hypot(dx,dz);if(d<stop){p.mx=p.mz=0;return}const q=min(1,d/.9)*k;p.mx=dx/d*q;p.mz=dz/d*q};
  if(own===p){ const gz=s*L,dg=hypot(p.x,gz-p.z); let o=null,od=9; for(const q of this.p)if(q.team!==p.team&&!q.gk){const d=hypot(q.x-p.x,q.z-p.z),ahead=(q.z-p.z)*s;if(ahead>-.6&&d<od){od=d;o=q}}
   // run at the goal, bending round the nearest defender
   let ax=(p.x>0?1:-1)*min(1.6,abs(p.x)*.6)-p.x*.4,dx=(-p.x*.35)+(p.i===1?.8:-.8)*s*.6,dz=s*3; if(o&&od<2.6){const side=sign(p.x-o.x)||(this.rand()<.5?1:-1);const room=side>0?W-p.x:W+p.x;dx+=(room<1.2?-side:side)*3.4*(2.8-od)/2} const l=hypot(dx,dz);p.mx=dx/l;p.mz=dz/l;p.top*=.90;
   if(p.think<0){ p.think=A.think*(.6+this.rand()*.8); const lane=o&&od<1.3; const r=this.rand();
    if(dg<8.6&&(r<.35+.4*(1-dg/8.6)||dg<4.2)){ const k=this.p[(1-p.team)*N+N-1],far=sign(-(k.x)||(this.rand()-.5))||1,good=this.rand()<A.aim; const tx=(good?far*mix(.9,1.72,this.rand()):(this.rand()-.5)*4.9),ty=good?mix(.25,1.55,this.rand()):mix(.2,2.7,this.rand()); this.shoot(p,tx,ty,mix(.5,.95,this.rand())); return }
    if(lane&&r<.30+.3*A.press){ if(this.rand()<.45&&this.skill(p))return; if(this.pass(p,p.mx,p.mz))return }
    else if(r<.14||p.z*s>L-3&&abs(p.x)>4){ if(this.pass(p,-p.x*.3,s))return } }
   return }
  if(mine||(!own&&b.target&&b.target.team===p.team&&b.target!==p)){ // support: get open, ahead and to the side
   const c=own||b.target,late=p.i; const wide=(p.i===0||p.i===3?0:(p.i===1?1:-1)*s)*3.9*W/8; let x=wide+sin(this.t*.7+p.id)*.8,z=c.z+s*(p.i===0?-3.6*L/14:p.i===3?-.6:2.9*L/14+sin(this.t*.5+p.id*2)*1.1); z=max(-L+2,min(L-2.6,z)); if(p.i===0&&c.i!==0&&c.z*s<-4)x=-sign(c.x)*3; if(hypot(x-c.x,z-c.z)<2.6)x+=sign(x-c.x||1)*2.4; for(const o of this.p)if(o.team!==p.team&&this.lane(c,{x,z},o)<.7)x+=(x>o.x?1:-1)*1.1; go(max(-W+1,min(W-1,x)),z,.9); return }
  if(!own){ // loose ball
   const n=this.nearest(p.team,b.x,b.z),T=min(.8,hypot(b.x-p.x,b.z-p.z)/7); if(b.target===p){const v=hypot(b.vx,b.vz)||1,al=max(.2,((p.x-b.x)*b.vx+(p.z-b.z)*b.vz)/v);go(b.x+b.vx/v*al,b.z+b.vz/v*al,1,.12);return} if(n===p||(p.team===0&&n.id===this.ctl&&this.nearest(0,b.x,b.z,n)===p&&false)){go(b.x+b.vx*T,b.z+b.vz*T,1,.1);return} }
  // defend: one presses, the others stay goal side of a rival
  const t=own||b,n=this.nearest(p.team,t.x,t.z),press=p.team===1?n===p:(n===p&&n.id!==this.ctl); const gz=-s*L;
  if(press){ const d=hypot(t.x-p.x,t.z-p.z); const ahead=.45+min(.8,d*.12); go(t.x+(own?own.vx*.22:0),t.z+(own?own.vz*.22:0)-s*(d>1.6?ahead:0),mix(.72,1,A.press),.3); if(own&&d<1.35&&p.think<0){p.think=A.think*(1+this.rand());if(this.rand()<A.tackle*(own&&this.mine(own)?1-.40*this.might(own).dribble:1))this.tackle(p,d>1.05&&this.rand()<.35)} return }
  const foes=this.p.filter(q=>q.team!==p.team&&!q.gk&&q!==own); const m=foes[p.i%max(1,foes.length)]||t; const k=p.i===0?.42:.30; go(mix(m.x,0,k),mix(m.z,gz,k*.8),.88,.35) }
 keeper(p,dt){ const b=this.ball,s=p.team?-1:1,gz=-s*L,A=this.ai[p.team]; p.top=3.4; if(p.act){ if(p.act.type==='hold'){p.mx=p.mz=0;} return }
  const dz=(b.z-gz)*s,d=hypot(b.x,b.z-gz); let out=mix(.55,1.7,sat(1-d/12)); if(b.owner&&b.owner.team!==p.team&&d<4.4)out=2.0; const x=max(-GW+.35,min(GW-.35,b.x*out/max(1.2,dz)*1.05)),z=gz+s*out,ex=x-p.x,ez=z-p.z,e=hypot(ex,ez); p.mx=e>.06?ex/max(e,.35):0;p.mz=e>.06?ez/max(e,.35):0; p.face=atan2(b.x-p.x,b.z-p.z);
  // smother a slow ball near him
  if(!b.owner&&!b.shot&&!b.mine&&hypot(b.x-p.x,b.z-p.z)<2.4&&abs(b.x)<GW+1.2&&dz<2.6){const l=hypot(b.x-p.x,b.z-p.z)||1;p.top=4.6;p.mx=(b.x-p.x)/l;p.mz=(b.z-p.z)/l;if(l<.7&&b.y<1.3)this.catchBall(p)}
  if(b.owner&&b.owner.team!==p.team&&!this.busy(b.owner)&&hypot(b.x-p.x,b.z-p.z)<.75&&p.cool<=0){p.cool=1; if(this.rand()<A.gk*.55&&!(b.owner.safe>0))this.catchBall(p)} }
 catchBall(p){ const b=this.ball;b.owner=p;b.shot=null;b.target=null;b.vx=b.vy=b.vz=0;p.act={type:'hold',t:0,len:.9};this.say('catch',{p:p.id}) }
 // ---------------------------------------------------------------- actions over time
 action(p,dt){ const a=p.act,b=this.ball;
  if(a.type==='strike'){ const C=CONTACT[a.style],len=KICKLEN[a.style]; p.yaw+=angle(p.yaw,a.face)*(1-exp(-dt*(a.t<C?17:2))); if(!a.hit&&b.owner!==p){p.act=null;return}
   if(!a.hit&&a.t>=C){a.hit=true;this.strikeBall(p,a)} if(a.t>=len)p.act=null }
  else if(a.type==='poke'||a.type==='slide'){ const reach=a.type==='slide'?.95:.85; if(!a.done&&a.t<(a.type==='slide'?.5:.24)&&a.t>.05&&hypot(b.x-p.x-sin(p.yaw)*.25,b.z-p.z-cos(p.yaw)*.25)<reach&&b.y<.8&&!(b.owner&&b.owner.gk)){ const o=b.owner; if(!o||(o.team!==p.team&&!(o.safe>0))){ a.done=true; if(o){o.cool=.7;o.act=o.act&&o.act.type==='strike'&&o.act.hit?o.act:{type:'stumble',t:0,len:.75};b.free=.12} b.owner=null;b.last=p;b.target=null;b.shot=null; const k=a.type==='slide'?5.2:2.6;b.vx=sin(p.yaw)*k+p.vx*.25;b.vz=cos(p.yaw)*k+p.vz*.25;b.vy=.5; if(!p.team&&o)this.stats.steals++; this.say('tackle',{p:p.id,won:!!o}) } }
   if(a.t>=a.len)p.act=null }
  else if(a.type==='meg'||a.type==='rain'){ if(!a.hit&&b.owner!==p){p.act=null;return} if(!a.hit&&a.t>=a.C){a.hit=true;this.release(p,a)} if(a.t>=a.len)p.act=null }
  else if(a.type==='spin'||a.type==='step'||a.type==='drag'){ if(a.t>=a.len||b.owner!==p)p.act=null }
  else if(a.type==='hold'){ if(a.t>=a.len){ const s=p.team?-1:1; let q=null,bs=-9; for(const o of this.p)if(o.team===p.team&&!o.gk){let m=9;for(const e of this.p)if(e.team!==p.team)m=min(m,hypot(e.x-o.x,e.z-o.z));m-=abs(hypot(o.x-p.x,o.z-p.z)-7)*.2;if(m>bs){bs=m;q=o}} p.act={type:'throw',t:0,len:.5,q};p.face=atan2(q.x-p.x,q.z-p.z) } }
  else if(a.type==='throw'){ p.yaw+=angle(p.yaw,p.face)*(1-exp(-dt*14)); if(!a.hit&&a.t>.3){a.hit=true;const q=a.q,d=hypot(q.x-p.x,q.z-p.z),T=max(.45,d/11.5);b.owner=null;b.free=.05;b.last=p;p.cool=.8;b.target=q;b.passT=0;for(const e of this.p)e.reads=this.rand()<this.ai[e.team].cut;b.x=p.x+sin(p.yaw)*.4;b.z=p.z+cos(p.yaw)*.4;b.y=1.35;b.vx=(q.x+q.vx*T*.7-b.x)/T;b.vz=(q.z+q.vz*T*.7-b.z)/T;b.vy=(.2-b.y)/T+G*T/2;b.curl=0;this.say('throw')} if(a.t>=a.len)p.act=null }
  else if(a.type==='dive'){ if(a.t>=1.75)p.act=null; else if(a.move&&a.t>.1&&a.t<.62){p.x+=a.mx*dt;} }
  else if(a.type==='stumble'){ if(a.t>=a.len)p.act=null } }
 // where the ball sits in the striker's own frame just before contact
 // (he runs onto it, so until then it is further ahead by the ground he still has to cover)
 spot(p,a){ const s=a.foot,x=s*(a.style==='pass'?.13:.10),left=max(0,CONTACT[a.style]-a.t),z=(a.style==='pass'?.40:.38)+min(.5,left*mix(a.style==='pass'?2.6:1.9,min(4,p.v||0),.35)); const c=cos(p.yaw),n=sin(p.yaw); return [p.x+x*c+z*n,p.z-x*n+z*c] }
 strikeBall(p,a){ const b=this.ball; b.owner=null;b.last=p;p.cool=.35;b.free=.06;b.curl=0;b.shot=null;b.target=null;
  if(a.pass){ const q=a.pass,m=this.meet(b.x,b.z,q.q,q.loft),dx=m.x-b.x,dz=m.z-b.z,d=hypot(dx,dz)||1; b.target=q.q; b.passT=0; const pa=1-.6*this.might(p).pass;for(const o of this.p)o.reads=this.rand()<this.ai[o.team].cut*(o.team?pa:1); q.q.cool=0; b.vx=dx/d*m.v;b.vz=dz/d*m.v;b.vy=q.loft?G*m.T/2:0;b.y=R; this.say('pass',{p:p.id}); return }
  const o=a.shot,goal=a.goal,dz=goal-b.z,dx=o.tx-b.x,d=hypot(dx,dz),sp=o.style==='chip'?mix(8.5,11,o.pow):o.style==='curl'?mix(12,16.5,o.pow):mix(14,22,o.pow),gr=this.might(p).shot,T=d/(sp*(1+.18*gr)); b.y=R; b.vz=dz/T; const c=o.style==='curl'?-a.foot*(p.team?-1:1)*mix(5,8.5,o.pow)*(1+.35*gr)*min(1,d/7):0; b.curl=c; b.vx=dx/T-c*T/2; b.vy=(o.ty-b.y)/T+G*T/2;
  b.shot={by:p.id,team:p.team,tx:o.tx,ty:o.ty,T,t:0,goal,style:o.style}; this.say('shot',{p:p.id,style:o.style,pow:o.pow,kmh:Math.round(sp*(1+.18*gr)*4.2)}); this.plan(b.shot,d) }
 // the rival keeper reads the shot: does he get there in time?
 plan(s,d){ const k=this.p[(1-s.team)*N+N-1],A=this.ai[k.team]; if(k.act&&k.act.type==='dive')return; const on=abs(s.tx)<GW&&s.ty<GH; const tk=s.T*(1-abs(k.z-s.goal)/max(1,d)*1),kx=s.tx*.9; const across=kx-k.x,dist=max(0,abs(across)-.35),react=mix(.20,.09,A.gk),need=react+.06+dist/mix(4.4,7.4,A.gk)+(s.ty>1.45?.08:0); let p=on?ss(-.17,.09,tk-need)*mix(.62,.98,A.gk):0; if(s.team===0&&this.score[0]<this.score[1])p*=.85; const mt=this.might(this.p[s.by]).shot;p*=1-.30*mt;
  if(on)p=max(p,(1-ss(.15,1.0,dist))*mix(.6,.92,A.gk)*(1-.18*mt)); s.saved=this.rand()<p; const dir=max(-1,min(1,across/1.5))*(k.team?-1:1); const lead=max(.02,tk-DIVE_AT); s.keeper=k; s.when=tk; s.dive={at:s.saved?lead:max(lead,react*.8),dir:abs(dir)<.28?0:dir,high:sat((s.ty-.35)/1.4),mx:(max(0,abs(across)-1.15)*sign(across))/.5*(s.saved?1:.55)}; }
 // where his hands go, and when: to the ball for a save, short of it when he is beaten. Only for the picture
 reach(k,s){ const b=this.ball,g=s.goal>0?-1:1,v=hypot(b.vx,b.vz)||1,rem=max(.14,s.when-s.t-.28/v),x=b.x+b.vx*rem+.5*b.curl*rem*rem,y=max(R,b.y+b.vy*rem-G/2*rem*rem),d=x-k.x; let X=x,Y=min(GH-.1,y); if(!s.saved){ if(abs(d)>.85)X=k.x+sign(d)*max(.75,abs(d)*.80-.12);else Y=Y>1?Y-.45:Y+.40 } return {D:max(.24,rem),G:[X,Y,k.z+g*.28],x0:k.x,z0:k.z,saved:s.saved} }
 // ---------------------------------------------------------------- movement
 move(p,dt){ const a=p.act; let mx=p.mx||0,mz=p.mz||0,top=(p.top||5)*(p.slow>0?.45:1); const l=hypot(mx,mz);if(l>1){mx/=l;mz/=l} let acc=13;
  if(a){ if(a.type==='strike'){ const C=CONTACT[a.style]; const v=a.style==='pass'?2.6:a.t<C?1.9:.9; const f=[sin(a.face),cos(a.face)]; mx=f[0];mz=f[1];top=v;acc=a.style==='pass'?14:20 } else if(['stumble'].includes(a.type)){top=1.2} else if(['dive','hold','throw','cheer'].includes(a.type)){top=0;acc=16} else if(a.type==='slide'){ const k=exp(-dt*2.6);p.vx*=k;p.vz*=k;acc=0 } else if(a.type==='poke')top*=.8; else if(a.type==='drag'){ const y=a.yaw0+a.side*2.35*ss(.30,.85,a.t/a.len),go=a.t/a.len; top=go<.35?.4:4.6;acc=go<.35?30:22;mx=sin(y);mz=cos(y);p.yaw=y } else if((a.type==='meg'||a.type==='rain')&&a.o){ const s=a.side*.9,dx=a.to[0]-p.x,dz=a.to[1]-p.z,q=hypot(dx,dz)||1,near=hypot(a.o.x-p.x,a.o.z-p.z)<1.5?1:0; mx=dx/q+dz/q*s*near;mz=dz/q-dx/q*s*near;const e=hypot(mx,mz)||1;mx/=e;mz/=e;top=5.6 } else if(a.type==='spin'||a.type==='step'){top=a.type==='spin'?4.4:4;const c=cos(p.yaw0||a.yaw0),n=sin(a.yaw0);if(l<.2){mx=n;mz=c} mx+=c*a.side*.55;mz-=n*a.side*.55;const q=hypot(mx,mz);mx/=q;mz/=q} }
  const tx=mx*top,tz=mz*top,dx=tx-p.vx,dz=tz-p.vz,d=hypot(dx,dz),m=acc*dt; const ox=p.vx,oz=p.vz; if(d>m&&d>0){p.vx+=dx/d*m;p.vz+=dz/d*m}else if(acc){p.vx=tx;p.vz=tz}
  p.x+=p.vx*dt;p.z+=p.vz*dt; const r=.32; if(p.gk){p.x=max(-3.2,min(3.2,p.x))} if(abs(p.x)>W-r){p.x=sign(p.x)*(W-r);p.vx*=.2} if(abs(p.z)>L-r){p.z=sign(p.z)*(L-r);p.vz*=.2}
  p.v=hypot(p.vx,p.vz); if(!a||a.type==='poke'||a.type==='stumble'||a.type==='meg'||a.type==='rain'){ let y=p.yaw; if(p.gk)y=p.face??p.yaw; else if(p.v>.5)y=atan2(p.vx,p.vz); else if(this.ball.owner!==p)y=atan2(this.ball.x-p.x,this.ball.z-p.z); const turn=angle(p.yaw,y);p.yaw+=turn*(1-exp(-dt*11)) } else if(a.type==='spin'){p.yaw=a.yaw0+a.side*2*PI*ss(0,1,a.t/a.len)}
  // lean into turns
  const lat=((p.vx-ox)*cos(p.yaw)-(p.vz-oz)*sin(p.yaw))/max(dt,1e-3); p.lean=mix(p.lean,max(-1,min(1,lat/13)),1-exp(-dt*8)) }
 apart(){ const P=this.p; for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const a=P[i],b=P[j],dx=b.x-a.x,dz=b.z-a.z,d=hypot(dx,dz)||.01,m=.58-d;if(m>0){const w=a.act&&(a.act.type==='slide'||a.act.type==='dive')?.2:.5;a.x-=dx/d*m*w;a.z-=dz/d*m*w;b.x+=dx/d*m*(1-w);b.z+=dz/d*m*(1-w)}} }
 moveBall(dt){ const b=this.ball,o=b.owner; b.free=max(0,b.free-dt); b.px=b.x;b.py=b.y;b.pz=b.z;
  if(o){ let x,z,y=R; const a=o.act,[fx,fz]=this.fwd(o); if(a&&(a.type==='hold'||a.type==='throw')){x=o.x+fx*.33;z=o.z+fz*.33;y=1.02;if(a.type==='throw'){const u=a.t/.3;x=o.x+fx*mix(.3,-.05,u)+-cos(o.yaw)*.25*u;z=o.z+fz*mix(.3,-.05,u)+sin(o.yaw)*.25*u;y=mix(1.02,1.75,u)}}
   else if(a&&a.type==='strike'){[x,z]=this.spot(o,a)} else {const r=sat(o.v/5),saw=(o.ph*2+.15)%1,d=.40+.10*r+.30*r*sin(PI*saw)+(o.sprint?.16+.16*sin(PI*saw):0);const side=-.09;x=o.x+fx*d+cos(o.yaw)*side;z=o.z+fz*d-sin(o.yaw)*side;if(a&&a.type==='spin'){x=o.x+fx*.36;z=o.z+fz*.36} if(a&&a.type==='step'){x=o.x+fx*(.38);z=o.z+fz*.38}}
   const gs=o.team?-1:1; // walk it in: a ball dribbled over the line is a goal
   if(!o.gk&&this.phase==='play'&&!(a&&a.type==='strike')&&z*gs>L-R*.5&&abs(b.x)<GW-.2&&b.z*gs>L-.6){ b.owner=null;b.last=o;b.free=.5;b.shot=null;b.target=null;b.curl=0;b.y=R;b.vx=(x-b.x)*2;b.vy=0;b.vz=gs*5.5;this.say('pass',{p:o.id});return }
   const k=1-exp(-dt*(a&&a.type==='strike'?34:19)); const nx=mix(b.x,x,k),nz=mix(b.z,z,k),ny=mix(b.y,y,k); b.vx=(nx-b.x)/dt;b.vz=(nz-b.z)/dt;b.vy=0;b.x=max(-W+R,min(W-R,nx));b.z=max(-L+R,min(L-R,nz));b.y=ny; return }
  if(b.target){ b.passT=(b.passT||0)+dt; const H=this.home??2.6,q=b.target,v=hypot(b.vx,b.vz),dx=q.x+q.vx*.12-b.x,dz=q.z+q.vz*.12-b.z,d=hypot(dx,dz); if(b.passT>2.2||v<.6)b.target=null; else if(v>1&&d>.3){const a=atan2(b.vx,b.vz),t=max(-H*dt,min(H*dt,angle(a,atan2(dx,dz))));b.vx=sin(a+t)*v;b.vz=cos(a+t)*v} }
  const n=max(1,Math.ceil(hypot(b.vx,b.vy,b.vz)*dt/.07)),h=dt/n; for(let i=0;i<n;i++)this.sub(h);
  const s=b.shot; if(s){ s.t+=dt; const k=s.keeper; if(k&&!s.dove&&s.t>=s.dive.at){s.dove=true;k.act={type:'dive',t:0,dir:s.dive.dir,high:s.dive.high,mx:s.dive.mx,move:true,...this.reach(k,s)};k.vx=k.vz=0;this.say('dive')}
   if(k&&s.saved&&!s.met&&s.t>=s.when-.01){ s.met=true; const soft=hypot(b.vx,b.vz)<13.5&&this.rand()<.6; this.say('save',{p:k.id,soft}); const g=s.goal; if(soft&&abs(s.dive.dir)<.5){this.catchBall(k)} else {b.last=k;b.vx=(sign(b.x-k.x||s.tx)||1)*mix(2,4.5,this.rand());b.vz=-sign(g)*mix(3,6,this.rand());b.vy=mix(1.5,3.4,this.rand());b.curl=0} b.shot=null;b.free=.12 }
   else if(s.t>s.T+1.2)b.shot=null } }
 sub(h){ const b=this.ball; b.vy-=G*h; if(b.curl)b.vx+=b.curl*h; const pz=b.z; b.x+=b.vx*h;b.y+=b.vy*h;b.z+=b.vz*h;
  if(b.y<R){b.y=R;if(b.vy<-1.1){this.say('bounce',{v:-b.vy});b.vy*=-.60;b.vx*=.88;b.vz*=.88}else b.vy=0; b.curl*=.4;b.landed=true}
  if(b.y<=R+.01){const v=hypot(b.vx,b.vz),d=max(0,v-2.0*h)/(v||1);b.vx*=d;b.vz*=d}
  if(this.inNet){ // settle inside the net
   const g=this.inNet*L; if(abs(b.z)>L+NETZ-R){b.z=sign(b.z)*(L+NETZ-R);b.vz*=-.12;b.vx*=.5;b.vy*=.6} if(abs(b.x)>GW-R){b.x=sign(b.x)*(GW-R);b.vx*=-.15} if(b.y>GH-.1){b.y=GH-.1;b.vy*=-.1} if(abs(b.z)<L+R*1.5){b.z=this.inNet*(L+R*1.5);b.vz*=-.2} const k=exp(-h*2.2);b.vx*=k;b.vz*=k;return }
  if(abs(b.x)>W-R){ b.x=sign(b.x)*(W-R); const low=b.y<WALL; b.vx*=-(low?.72:.35);b.vz*=low?.94:.7;b.curl=0; this.say(low?'wall':'fence',{v:hypot(b.vx,b.vz),x:b.x,y:b.y,z:b.z}); if(b.shot)b.shot=null }
  if(b.mouth){ const s=sign(b.z); if(abs(b.z)<L-R){b.mouth=false;return} if(abs(b.x)>GW-R){b.x=sign(b.x)*(GW-R);b.vx*=-.4} if(b.y>GH-R){b.y=GH-R;b.vy*=-.3} if(abs(b.z)>L+R){b.mouth=false; if(this.phase==='play')this.goal(s>0?0:1);else{b.z=s*(L-R);b.vz*=-.5}} return }
  if(abs(b.z)>L-R){ const s=sign(b.z);
   // posts and bar
   const post=abs(abs(b.x)-GW)<R+POST&&b.y<GH+R,bar=abs(b.y-GH)<R+POST&&abs(b.x)<GW; if(post||bar){ const v=hypot(b.vx,b.vy,b.vz); if(post){b.vx=(abs(b.x)>GW?1:-1)*sign(b.x)*max(1.5,v*.4);b.vz=-s*abs(b.vz)*.6} else {b.vy=(b.y>GH?1:-1)*max(1.5,v*.35);b.vz=-s*abs(b.vz)*.55} b.z=s*(L-R);b.curl=0;b.shot=null;this.say('post',{v}); return }
   if(abs(b.x)<GW&&b.y<GH){ b.mouth=true; return }
   b.z=s*(L-R); const low=b.y<WALL; b.vz*=-(low?.70:.35);b.vx*=low?.94:.7;b.curl=0;this.say(low?'wall':'fence',{v:hypot(b.vx,b.vz),x:b.x,y:b.y,z:b.z}); if(b.shot){this.say('miss',{team:b.shot.team});b.shot=null} } }
 goal(team){ const b=this.ball; this.score[team]++; this.inNet=team?-1:1; this.phase='goal';this.pt=0; let by=b.last; if(!by||by.team!==team)by=b.shot?this.p[b.shot.by]:this.nearest(team,b.x,b.z); this.scorer=by; const sh=b.shot; b.shot=null; this.say('goal',{team,by:by.id,style:sh&&sh.style,over:this.golden}); this.conceded=1-team }
 celebrate(){ for(const p of this.p){ if(p.team===this.scorer.team)p.act={type:'cheer',kind:p===this.scorer?['slide','jump','pump'][this.score[p.team]%3]:'jump',t:0};else if(!p.gk)p.act={type:'cheer',kind:'sad',t:0}; p.vx=p.vz=0 } }
 restart(){ this.inNet=0; if(this.golden||this.clock<=0||this.score[0]>=5||this.score[1]>=5){this.finish();this.ball.owner=null;return false} this.kickoff(this.conceded); return true }
 // who wins a free ball, and slow steals when a defender stays tight
 contest(dt){ const b=this.ball; if(b.owner){ const o=b.owner; if(!o.gk&&!(o.safe>0)&&!(o.act&&o.act.type==='strike'))for(const p of this.p)if(p.team!==o.team&&!p.gk&&!this.busy(p)&&p.cool<=0){ const d=hypot(b.x-p.x,b.z-p.z); const user=p.id===this.ctl; if(d<.55){p.near+=dt*(user?2.0:this.ai[p.team].tackle*1.1);if(p.near>.42){p.near=0;o.cool=.55;o.act={type:'stumble',t:0,len:.6};b.owner=p;b.last=p;if(user)this.stats.steals++;this.say('steal',{p:p.id});return}} else p.near=max(0,p.near-dt) } return }
  if(b.mine&&((b.mineT-=dt)<0||b.owner))b.mine=null; if(b.free>0||b.y>1.35)return; const v=hypot(b.vx,b.vz); let best=null,bd=.62; for(const p of this.p){ if(p.gk||p.cool>0||this.busy(p)||b.mine&&b.mine!==p)continue; if(b.shot&&b.shot.team===p.team)continue; if(b.target&&b.target.team!==p.team&&!p.reads)continue; const d=hypot(b.x-p.x,b.z-p.z)-(b.target===p?.45:0); if(d<bd){bd=d;best=p} } if(!best)return; const p=best,rel=hypot(b.vx-p.vx,b.vz-p.vz);
  if(b.shot||(rel>12.5&&b.target!==p)){ if(p.blocked!==b.shot||!b.shot){ p.blocked=b.shot;p.cool=.25; if(this.rand()<.55){b.vx=b.vx*-.25+(this.rand()-.5)*3;b.vz*=-.3;b.vy=1.4;b.curl=0;b.shot=null;b.target=null;b.free=.1;this.say('block')} } return }
  b.owner=p;b.last=p;b.target=null;b.curl=0;b.shot=null;this.say('trap',{p:p.id}); if(p.team===0)this.ctl=p.id; else p.think=this.ai[1].think*(.5+this.rand()) }
}

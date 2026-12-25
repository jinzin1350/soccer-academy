// Football in the stadium: what the street match does not have. Passes into a runner's path, high balls, crosses,
// headers, volleys, first-time shots, a keeper who comes for the ball. Everything else is the street engine's.
import {Sim,W,L,GW,GH,N,R,G} from './sim.js'; import {CONTACT,KICKLEN,angle,ss,sat,mix} from './anim.js';
const {sin,cos,abs,min,max,hypot,atan2,PI,sign,sqrt,exp}=Math,clamp=(v,a,b)=>max(a,min(b,v));
export const HEAD_T=.30,CLAIM_T=.32,RUN=5.3; // seconds from the start of the jump to the ball; how fast a player closes on it
export const RUNX=1.5,RUNZ=2.1; // grass between the lines and the boards
const HEAD_LO=1.28,HEAD_HI=2.12,VOL_HI=1.02;
// a throw-in: where the hands (and the ball) are, seconds before and after letting go
const hands=(t,C)=>{const w=ss(0,C*.6,t)*(1-ss(C*.62,C,t)),g=ss(C*.62,C,t),f=ss(C,C+.2,t);return [1.70-.05*w+.02*g-.62*f,.04-.20*w+.26*g+.10*f]};
const NET=1.15;
export const BOX=[7.4,5.8],SMALL=[4.2,2.1],SPOT=3.6,WALLD=3.3; // the area, the penalty spot, and how far the wall stands from a free kick
// eleven a side, four three three. line: 0 defence, 1 midfield, 2 attack; x: how far out, plus is his own left.
// 1 is the child, up front in the middle. in: which run he makes when a cross is coming (near post, far post, edge, second ball)
export const FORM=[{line:0,x:.30},{line:2,x:0,run:0},{line:2,x:.86,run:1},{line:1,x:0},{line:2,x:-.86,run:1},{line:0,x:-.30},{line:0,x:.84},{line:0,x:-.84},{line:1,x:.48,run:2},{line:1,x:-.48,run:3}];
export class Match extends Sim{
 get cage(){return false} // true: the street court, with its walls. No lines to cross, no fouls
 constructor(...a){ super(...a); if(!this.cage){const A=this.ai[1];A.sp*=1.025;A.think*=.88;A.aim=min(.97,A.aim*1.08)} this.home=.5; this.want=null; this.fid=0; this.aerial={headers:0,crosses:0,volleys:0,claims:0} } // home: how much a pass bends to its man by itself (the street game bends 2.6)
 busy(p){ return super.busy(p)||p.act&&(p.act.type==='header'||p.act.type==='claim'||p.act.type==='throwin'||p.act.type==='fall') }
 kickoff(t){ super.kickoff(t); this.want=null;this.set=null;this.next=null;this.wall=null; if(!this.cage)for(const p of this.p)if(!p.gk&&!(p.team===t&&p.i===1)){ const s=p.team?-1:1,f=FORM[p.i],mine=p.team===t; p.x=s*f.x*W*(f.line===2?(mine?.72:.5):.70)+(p.i===1?s*1.2:0); p.z=-s*[L*.62,L*.32,mine?1.2:4.2][f.line]-(p.i===3?s*1.6:0); if(mine&&p.i===8){p.x=-s*2.6;p.z=-s*2.2} } this.ball.air=false; for(const p of this.p){p.go=null;p.run=0} }
 might(p){ return p.team&&p.pw?p.pw:super.might(p) } // a real club from the academy brings its own skills
 has(p,k){ return !!p.pw&&(p.pw.power===k||!!p.pw.powers&&p.pw.powers.includes(k)) } // a card's own power
 dir(p){ return p.team?-1:1 } toGoal(p){ return hypot(p.x,this.dir(p)*L-p.z) }
 // ---------------------------------------------------------------- passing
 // out wide in their half the pass becomes a cross, unless the stick asks for the way back
 wide(p,mz=0){ const s=this.dir(p),c=this.cage;return abs(p.x)>W*(c?.58:.46)&&p.z*s>L*(c?.40:.42)&&mz*s>-.45 }
 pick(p,mx,mz){ let best=null,bs=-1e9; const aimed=hypot(mx,mz)>.25,aim=aimed?atan2(mx,mz):p.yaw,s=this.dir(p); for(const q of this.p)if(q.team===p.team&&q!==p&&!q.gk){ const dx=q.x-p.x,dz=q.z-p.z,d=hypot(dx,dz),a=abs(angle(aim,atan2(dx,dz))); let v=-a*(aimed?3.2:1.6)-abs(d-7)*.04+(q.run>0?.35:0)+(aimed?0:dz*s*.03); for(const o of this.p)if(o.team!==p.team&&!o.gk&&this.lane(p,q,o)<.7)v-=.3; if(v>bs){bs=v;best=q} } return best }
 // The ball is played where he will be, not where he is. A man on the run gets it in front of him, as far as he can win it
 meet(x0,z0,q,loft){ const v=hypot(q.vx,q.vz),ux=v>1.2?q.vx/v:0,uz=v>1.2?q.vz/v:0,s=this.dir(q),fw=uz*s>.35; let best=null,bs=-1e9;
  for(let l=0;l<=(v>1.2?7:0);l+=.5){ const x=q.x+ux*l,z=q.z+uz*l; if(l&&(abs(x)>W-.7||abs(z)>L-1.6))break; const d=hypot(x-x0,z-z0); let V,T; if(loft){T=max(1.02,d/11.5);V=d/T}else{const e=mix(7.2,10.2,sat(d/13));V=sqrt(e*e+4*d);T=(V-e)/2+.01}
   const tr=l/(RUN*.96); let w=-abs(tr-T-(fw?.12:0))*2.2+(fw?l*.05:0); for(const o of this.p)if(o.team!==q.team){const t=max(0,hypot(o.x-x,o.z-z)-.5)/(o.gk?3.6:5.0)+.18;if(t<T+.05)w-=(T+.05-t)*1.5} if(w>bs){bs=w;best={x,z,v:V,T}} } return best }
 passTo(p,q,how='auto'){ const m=this.meet(p.x,p.z,q,how==='high'),d=hypot(m.x-p.x,m.z-p.z),yaw=atan2(m.x-p.x,m.z-p.z); let block=9; for(const o of this.p)if(o.team!==p.team)block=min(block,this.lane(p,m,o)); const foot=angle(p.yaw,yaw)>0?-1:1,loft=how==='high'||how==='auto'&&block<.62&&d>4.5;
  p.act={type:'strike',style:loft?'chip':'pass',foot,pow:.4,t:0,pass:{q,x:m.x,z:m.z,loft},face:yaw-foot*(loft?.16:.35),hit:false,h:0}; if(!p.team)this.stats.passes++; return true }
 pass(p,mx,mz,how){ if(this.ball.owner!==p||this.busy(p))return false; if(this.wide(p,mz))return this.cross(p,how==='high'); const q=this.pick(p,mx,mz); return q?this.passTo(p,q,how==='low'&&this.level===0?'auto':how):false }
 // where a team mate should attack a cross: near post, far post, or the edge of the area
 spots(side,s){ return [[side*1.3,s*(L-2.7)],[-side*1.7,s*(L-3.1)],[-side*.2,s*(L-6.2)],[side*.5,s*(L-4.4)]] }
 cross(p,low=false){ if(this.ball.owner!==p||this.busy(p))return false; const s=this.dir(p),side=sign(p.x),T0=.28; let best=null,bs=-1e9;
  for(const q of this.p)if(q.team===p.team&&q!==p&&!q.gk&&q.z*s>1)for(const [sx,sz] of (this.cage?this.spots(side,s).slice(0,3):q.i<8&&FORM[q.i].run===undefined?[]:this.spots(side,s))){ const d=hypot(sx-p.x,sz-p.z),T=low?d/13:max(.62,d/10.8),tr=hypot(sx-q.x,sz-q.z)/RUN,late=max(0,tr-T-T0); let near=9;for(const o of this.p)if(o.team!==p.team&&!o.gk)near=min(near,hypot(o.x-sx,o.z-sz)); const w=-late*5+min(near,2.5)*.22-abs(sz*s-(L-3))*.06+this.rand()*.25; if(w>bs){bs=w;best={q,x:sx,z:sz,T}} }
  if(!best){const q=this.pick(p,-p.x,s);return q?this.passTo(p,q):false} const yaw=atan2(best.x-p.x,best.z-p.z),foot=angle(p.yaw,yaw)>0?-1:1;
  p.act={type:'strike',style:low?'pass':'curl',foot,pow:.7,t:0,pass:{q:best.q,cross:true,low,...best},face:yaw-foot*(low?.35:.30),hit:false,h:.5}; if(!p.team){this.stats.passes++;this.aerial.crosses++;p.safe=max(p.safe||0,[.5,.35,.15][this.level])} return true }
 fly(q,low){ const b=this.ball; b.air=!low; b.fid=++this.fid; b.target=q; b.passT=0; for(const o of this.p){o.go=null;o.mind=null} }
 // ---------------------------------------------------------------- shooting
 // how far from the aim the ball may go: distance, a defender close by, turning, too much power. Skill takes most of it away
 wobble(p,tx,pow){ let near=9;for(const o of this.p)if(o.team!==p.team&&!o.gk)near=min(near,hypot(o.x-p.x,o.z-p.z)); const d=hypot(tx-p.x,this.dir(p)*L-p.z),turn=abs(angle(p.yaw,atan2(tx-p.x,this.dir(p)*L-p.z)))/PI; return (.05+.020*max(0,d-5)+.30*sat((1.7-near)/1.2)+.28*turn+.55*max(0,pow-.9))*(1-.6*max(0,this.might(p).shot))*(p.team?.8:[.55,.85,1.05][this.level])*(this.set&&this.set.direct?.6:1) }
 shoot(p,tx,ty,pow){ const e=this.wobble(p,tx,pow),n=()=>(this.rand()+this.rand()-1); return super.shoot(p,tx+n()*e*1.5,max(.12,ty+n()*e*.9),pow) }
 // ---------------------------------------------------------------- the ball in the air
 // its path until it lands (or, on the ground, for the next second)
 path1(){ const b=this.ball,o=[]; let x=b.x,y=b.y,z=b.z,vx=b.vx,vy=b.vy,vz=b.vz; const h=1/45; for(let i=1;i<=62;i++){ vy-=G*h;vx+=(b.curl||0)*h;x+=vx*h;y+=vy*h;z+=vz*h; if(y<R){y=R;if(vy<-1.1){vy*=-.6;vx*=.88;vz*=.88}else vy=0} if(y<=R+.01){const v=hypot(vx,vz),k=max(0,v-2*h)/(v||1);vx*=k;vz*=k} if(abs(x)>(this.cage?W-R:W+.2)||abs(z)>L-(this.cage?R:0))break; o.push([i*h,x,y,z]) } return o }
 // the first moment he can play it himself. head: with the forehead, foot: before or as it drops
 when(p,F,o){ const b=this.ball; for(const [t,x,y,z] of F){ const type=o.head&&y>=HEAD_LO&&y<=HEAD_HI?'header':o.foot&&y<=VOL_HI?'foot':null; if(!type)continue; const C=type==='header'?HEAD_T:CONTACT.volley; if(t<C*.45)continue; const back=type==='header'?.20:.36,yaw=this.look(p,x,z,o),bx=x-sin(yaw)*back,bz=z-cos(yaw)*back; if(hypot(bx-p.x,bz-p.z)<=.22+max(0,t-.05)*RUN*(p.team?this.ai[1].sp:1))return {type,t,x,y,z,bx,bz,yaw,C} } return null }
 look(p,x,z,o){ const s=this.dir(p); return o.kind==='clear'?atan2(sign(x)*.5||.3,s):atan2(-x,s*L-z) }
 kindFor(p){ const s=this.dir(p); return this.toGoal(p)<11.5?'shot':'clear' }
 // is there a ball coming that the child's player can meet first time? The button says which
 hint(){ const p=this.p[this.ctl],b=this.ball; if(this.phase!=='play'||b.owner||b.shot||this.busy(p))return null; if(!this.F)return null; const near=b.target===p||b.air||b.last&&b.last.team===0; if(!near)return null; const m=this.when(p,this.F,{head:true,foot:true,kind:this.kindFor(p)}); if(!m||m.t>1.15)return null; return m.type==='header'?'HEADER':m.y>.38?'VOLLEY':'SHOOT' }
 first(p,m,kind,q=1){ const a={first:true,kind,q,t:max(0,m.C-m.t),C:m.C,hit:false,bx:m.x,by:m.y,bz:m.z,px:m.bx,pz:m.bz,face:m.yaw,fid:this.ball.fid};
  if(m.type==='header')p.act={...a,type:'header',len:m.C+.5,lift:clamp(m.y-1.47,-.05,.62)};
  else { const side=(m.x-p.x)*cos(m.yaw)-(m.z-p.z)*sin(m.yaw),foot=side>0?1:-1; p.act={...a,type:'strike',style:'volley',foot,pow:.8,rise:max(0,m.y-R),h:.4,shot:{yaw:m.yaw,pow:.8}} } p.go=null; this.say('windup',{p:p.id}) }
 // everyone who may play a ball that is not on anyone's foot yet
 air(dt){ const b=this.ball; this.F=null; for(const p of this.p)p.go=null; if(b.owner||b.shot){if(b.owner){b.air=false;this.want=null}return} if(this.want&&(this.want.t-=dt)<0)this.want=null;
  if(b.air&&b.y<=R+.02&&b.landed)b.air=false; const F=this.F=this.path1(),me=this.p[this.ctl];
  for(const p of this.p){ if(p.gk||this.busy(p)||p.cool>0&&b.last===p)continue; const s=this.dir(p),dg=this.toGoal(p),own=hypot(p.x,p.z+s*L); let o=null,q=1;
   if(p===me&&!this.auto){ if(this.want)o={head:true,foot:true,kind:this.want.kind==='shot'?this.kindFor(p):this.want.kind}; else if(b.air&&b.target===p&&dg<8.5){o={head:true,kind:'shot',late:true};q=.45} } // he goes up by himself, only weaker, so a cross is never wasted
   else if(b.air){ if(p.mind===null||p.mind===undefined){const A=this.ai[p.team]; p.mind=this.rand()<(p.team?(.10+.62*A.tackle)*[.6,.85,1.1][this.level]:.62)} if(p.mind){ if(dg<9&&(b.target===p||!b.target||b.target.team!==p.team))o={head:true,foot:p.team===1,kind:'shot'}; else if(own<11&&b.last&&b.last.team!==p.team)o={head:true,kind:'clear'} } }
   if(!o)continue; const m=this.when(p,F,o); if(!m)continue; p.go=m; if(m.t<=m.C+dt)this.first(p,m,o.kind,q) } }
 step(dt,inp){ this.auto=!!inp.auto; if(this.phase==='dead')this.dead(dt); else if(this.set){this.waiting(dt);this.clock+=dt} if(this.drill&&this.phase==='play')this.clock+=dt; if(this.wall&&(this.wall.t-=this.set?0:dt)<0)this.wall=null; if(this.phase==='play')this.air(dt); else {this.F=null;this.want=null;for(const p of this.p)p.go=null} super.step(dt,inp) }
 // press Shoot, or Pass, before the ball arrives
 ask(kind){ if(this.phase!=='play'||this.ball.owner)return false; if(kind==='shot'?!this.hint():this.ball.target!==this.p[this.ctl])return false; this.want={kind,t:1.3};return true }
 user(inp,dt){ super.user(inp,dt); const p=this.p[this.ctl]; this.stick=[inp.mx||0,inp.mz||0]; if(this.set&&this.set.direct){p.mx=p.mz=0;return} if(!inp.auto)this.chase(p,.2,inp) }
 chase(p,w=0,inp){ const m=p.go; if(!m||this.busy(p))return; const x=m.bx-p.x,z=m.bz-p.z,d=hypot(x,z),need=d/max(.05,m.t-.06); p.top=clamp(need*1.15,1.5,6.2);p.mx=d>.08?x/d:0;p.mz=d>.08?z/d:0; if(w&&d<.6){p.mx+=inp.mx*w;p.mz+=inp.mz*w} }
 // ---------------------------------------------------------------- team mates and rivals
 think(p,dt){ const b=this.ball,own=b.owner,s=this.dir(p); if(this.set&&this.set.p===p)return; if(this.drill&&!this.drill.has(p.id)){p.mx=p.mz=0;return} p.run=max(0,(p.run||0)-dt); p.rest=max(0,(p.rest||0)-dt);
  if(own===p&&p.team&&!this.busy(p)&&this.wide(p,s)&&(p.hope=(p.hope||0)-dt)<0){ p.hope=.5; if(this.rand()<.34)if(this.cross(p,this.rand()<.3))return }
  if(this.set&&this.set.direct){ const h=p.hold;p.mx=p.mz=0;if(h){const x=h[0]-p.x,z=h[1]-p.z,d=hypot(x,z);if(d>.15){p.mx=x/d*min(1,d);p.mz=z/d*min(1,d);p.top=3}} return }
  if(this.set&&this.set.team!==p.team){ this.shape(p,true); return }
  super.think(p,dt); if(own===p||this.busy(p))return; if(p.go)return this.chase(p); if(b.target===p||this.cage&&!(own&&own.team===p.team))return;
  const ours=own?own.team===p.team:b.target?b.target.team===p.team:false; if(!ours&&this.nearest(p.team,(own||b).x,(own||b).z)===p)return; // he is the one who goes to the ball
  if(!this.cage)this.shape(p,!ours);
  if(!ours)return; const c=own||(b.target&&b.target.team===p.team?b.target:null); if(!c||c.team!==p.team||c===p)return;
  const go=(x,z,top)=>{const dx=x-p.x,dz=z-p.z,d=hypot(dx,dz),k=d<.25?0:min(1,d/.9);p.mx=dx/(d||1)*k;p.mz=dz/(d||1)*k;p.top=top};
  if(c.act&&c.act.pass&&c.act.pass.cross&&c.act.pass.q===p)return go(c.act.pass.x,c.act.pass.z,RUN*1.06); if(b.target===p)return;
  if(abs(c.x)>W*.42&&c.z*s>L*(this.cage?.36:.40)&&(this.cage||FORM[p.i].run!==undefined)&&(this.cage||abs(FORM[p.i].x)<.6||p.x*c.x<0)){ // someone has it out wide: arrive in the area, a step behind where the ball will go
   const S=this.spots(sign(c.x),s),k=this.cage?(p.i+c.i)%3:FORM[p.i].run,q=S[k],hold=own&&!own.act?1.3:0; return go(q[0]+sin(this.t*1.1+p.id)*.4,q[1]-s*hold,5.2*this.ai[p.team].sp) }
  // every few seconds someone goes in behind
  if(own&&!own.gk&&(this.cage?p.i:FORM[p.i].line&&p.i!==3)&&!p.run&&!p.rest&&p.z*s<L-6&&(p.z-c.z)*s>-3){ if(this.rand()<dt*(this.cage?.9:.45)){p.run=1.7;p.rest=3+this.rand()*2.5;p.lane=clamp(p.x+(this.rand()-.5)*3,-W+1.5,W-1.5)} }
  if(p.run>0){ if((p.z)*s>L-3.4)p.run=0; else go(p.lane,p.z+s*4,5.2*this.ai[p.team].sp*1.09) } }
 tackle(p,big){ if(!this.cage&&(p.team||this.auto||p.id!==this.ctl)&&this.inBox(p.x,p.z,p.team)){const b=this.ball;if(hypot(b.x-p.x,b.z-p.z)>1.25&&this.rand()<.85)return false;big=false} return super.tackle(p,big) }
 // ---- positions: four three three, a block that moves with the ball. z is along his own way up the pitch
 post(p,def){ const b=this.ball,own=b.owner,s=this.dir(p),A=this.ai[p.team],bz=clamp(b.z*s,-L,L),bx=clamp(b.x*s,-W,W),f=FORM[p.i],c=own||b.target; let x,z; // x, bx: in his own frame too
  if(def){ const back=-L+clamp((bz+L)*.52,5.2,L*.92),mid=clamp(back+7,back+3.2,max(back+3.2,bz-1.5)); // compact: the lines stay close and slide across
   x=f.x*W*(f.line?.66:.62)+bx*(f.line===2?.30:.42); z=f.line===0?back+(abs(f.x)>.6&&bx*f.x<0?.5:0):f.line===1?mid+(f.x?.6:-1.2):max(mid+4,min(bz-(p.i===1?-1.5:1.5),L*.45));
   if(f.line<2){ let m=null,md=f.line?3.6:4.8;for(const o of this.p)if(o.team!==p.team&&!o.gk&&o!==own){const ox=o.x*s,oz=o.z*s,d=hypot(ox-x,oz-z);if(d<md&&oz<bz+9){const me=hypot(p.x-o.x,p.z-o.z);let free=true;for(const q of this.p)if(q!==p&&q.team===p.team&&!q.gk&&hypot(q.x-o.x,q.z-o.z)+.6<me){free=false;break}if(free){md=d;m=o}}}
    if(m){const k=.5+.4*A.press;x=mix(x,m.x*s*.90,k);z=mix(z,(m.z*s+L)*.92-L,k)} }
   if(this.set){const dx=x-b.x*s,dz=z-bz||-1,d=hypot(dx,dz)||1;if(d<2.9){x=b.x*s+dx/d*3;z=bz+dz/d*3}} }
  else { const wide=abs(f.x)>.6,same=bx*f.x>0,near=abs(bx)>W*.3;
   if(f.line===0){ x=wide?f.x*W*.92:f.x*W*.9+bx*.28; z=wide?clamp(bz+(same||!near?-2.5:-6.5),-L+6,L-7):clamp(bz-11,-L+5.5,3) } // full backs go up on the ball side
   else if(f.line===1){ x=p.i===3?bx*.45:f.x*W*.80+bx*.35; z=clamp(bz+(p.i===3?-5:same?1.5:-1),-L+8,L-6) }
   else if(p.i===1){ x=bx*.35+1.4*sin(this.t*.35); z=clamp(bz+8,-4,L-4.6) }
   else { x=f.x*W*(same||!near?1.0:.62); z=clamp(bz+(same?5.5:7),-6,L-(same?5.5:4)) }
   if(c&&c!==p){ const cx=c.x*s,cz=c.z*s,d=hypot(x-cx,z-cz);if(d<4.2){const k=(4.2-d)/(d||1);x+=(x-cx)*k;z+=(z-cz)*k} // not on top of each other, and out of a rival's shadow
    for(const o of this.p)if(o.team!==p.team&&!o.gk&&this.lane(c,{x:x*s,z:z*s},o)<.8){x+=(x>o.x*s?1:-1)*1.3;break} }
   x+=sin(this.t*.8+p.id*2)*.5 }
  return [clamp(x,-W+.8,W-.8)*s,clamp(z,-L+1.5,L-2.4)*s] }
 shape(p,def){ const [x,z]=this.post(p,def),dx=x-p.x,dz=z-p.z,d=hypot(dx,dz),k=d<.3?0:min(1,d/2.2),b=this.ball,far=d>7?1.04:1; p.mx=dx/(d||1)*k;p.mz=dz/(d||1)*k;p.top=5.2*this.ai[p.team].sp*(def?1.02:.98)*far }
 // ---------------------------------------------------------------- out of play
 leave(end){ if(this.cage||this.phase!=='play'||this.set)return; if(this.drill){if(!this.lost){this.lost=true;this.say('lost')}return} const b=this.ball,by=b.last?b.last.team:0; let k; if(!end)k={kind:'throw',team:1-by,x:sign(b.x)*W,z:clamp(b.z,-L+1.2,L-1.2)}; else { const def=b.z>0?1:0,e=sign(b.z),side=sign(b.x)||1; k=by===def?{kind:'corner',team:1-def,x:side*W,z:e*L}:{kind:'goalkick',team:def,x:side*1.7,z:e*(L-1.8)} }
  if(b.shot)this.say('miss',{team:b.shot.team}); b.shot=null;b.target=null;b.air=false;b.curl=0;this.want=null; this.phase='dead';this.pt=0;this.next=k;this.count=this.count||{throw:0,corner:0,goalkick:0};this.count[k.kind]++; for(const p of this.p){p.go=null;p.run=0} this.say('out',{kind:k.kind,team:k.team}) }
 // ---------------------------------------------------------------- fouls
 inBox(x,z,team){ const s=team?-1:1;return abs(x)<BOX[0]&&z*-s>L-BOX[1] } // the area that team defends
 // about to touch the ball: from behind it is often the man he gets, with a slide more than with a foot
 judge(p,a){ const b=this.ball,o=b.owner; if(this.cage||this.drill||a.judged||a.done||this.set||this.phase!=='play'||!o||o.gk||o.team===p.team)return false; const slide=a.type==='slide',d=hypot(b.x-p.x-sin(p.yaw)*.25,b.z-p.z-cos(p.yaw)*.25); if(a.t<.05||a.t>(slide?.5:.24)||d>(slide?.95:.85))return false; a.judged=true;
  const behind=cos(angle(p.yaw,o.yaw))>.35,trick=o.safe>0&&hypot(o.x-p.x,o.z-p.z)<.8,q=(trick?(slide?.45:.05):slide?(behind?.36:.04):behind?.055:0)*(p.team?1.1:[.55,.8,1][this.level]); return this.rand()<q*(this.has(p,'lock')?.3:1) }
 foul(p,o){ const b=this.ball,team=o.team,s=team?-1:1; const pen=this.inBox(o.x,o.z,p.team),x=pen?0:clamp(b.x,-W+.6,W-.6),z=pen?s*(L-SPOT):clamp(b.z,-L+2.4,L-2.4),d=hypot(x,s*L-z),direct=pen||d<14.5&&z*s>2; b.owner=null;b.shot=null;b.target=null;b.air=false;b.curl=0;b.vx*=.4;b.vz*=.4;this.want=null;
  o.act={type:'fall',t:0,len:1.45,side:this.rand()<.5?1:-1};o.near=0; this.phase='dead';this.pt=0; this.next={kind:pen?'penalty':'freekick',team,x,z,direct,wait:1.55}; this.count=this.count||{throw:0,corner:0,goalkick:0};const k=this.next.kind+(direct&&!pen?'!':'');this.count[k]=(this.count[k]||0)+1; for(const q of this.p){q.go=null;q.run=0} this.say('foul',{by:p.id,on:o.id,team,kind:this.next.kind,direct}) }
 // free kicks in range and penalties: everyone in his place before the picture comes back
 stage(k){ const s=k.team?-1:1,e=s,b=this.ball,T=t=>i=>this.p[t*N+i],A=T(k.team),D=T(1-k.team),kp=D(N-1),ok=A(N-1),done=new Set([k.p,kp,ok]); b.x=k.x;b.z=k.z;b.y=R;b.vx=b.vy=b.vz=0;
  const put=(q,x,z)=>{q.x=clamp(x,-W+.5,W-.5);q.z=clamp(z,-L+.4,L-.2);q.hold=[q.x,q.z];done.add(q)}; ok.x=0;ok.z=-s*(L-3);ok.hold=[ok.x,ok.z]; const men=[2,4,8,9,3].map(A).filter(q=>q!==k.p),def=[0,5,3,6,7,8,9].map(D);
  if(k.kind==='penalty'){ const y=L-BOX[1]-.7; men.forEach((q,i)=>put(q,[-4.4,4.6,-1.5,1.9,.2][i],e*(y-(i>2?.9:0))));def.slice(0,5).forEach((q,i)=>put(q,[-2.9,3.2,.4,5.9,-5.8][i],e*(y-(i%2)*.5)));put(kp,0,e*(L-.28));this.wall=null }
  else { const side=sign(k.x)||1,g=e*L,near=side*GW*.62,yaw=atan2(near-k.x,g-k.z),n=hypot(k.x,g-k.z)<9.5?3:2,wx=k.x+sin(yaw)*WALLD,wz=k.z+cos(yaw)*WALLD,w=[2,3,4].slice(0,n).map(i=>def[i]); w.forEach((q,i)=>{const u=(i-(n-1)/2)*.56;put(q,wx+cos(yaw)*u,wz-sin(yaw)*u)}); this.wall={men:w,t:.9,x:wx,z:wz}; const S=[[-side*4.2,L-3.0],[side*4.6,L-4.4],[-side*6.4,L-6.0],[side*6.8,L-6.6]]; men.slice(0,4).forEach((q,i)=>put(q,S[i][0],e*S[i][1]));def.filter(q=>!w.includes(q)).forEach((q,i)=>{const m=men[i];if(m&&i<4)put(q,m.x+side*.6,m.z+e*.6)}); put(kp,-side*.55,e*(L-.65)) }
  for(const q of this.p)if(!done.has(q)){const [x,z]=this.post(q,q.team!==k.team),dx=x-k.x,dz=z-k.z,d=hypot(dx,dz)||1,m=k.kind==='penalty'&&this.inBox(x,z,1-k.team);put(q,d<3.2?k.x+dx/d*3.4:x,m?e*(L-BOX[1]-1.6):d<3.2?k.z+dz/d*3.4:z)}
  for(const q of this.p){q.vx=q.vz=0;q.v=0;q.act=null;q.yaw=atan2(k.x-q.x,k.z-q.z)} }
 // a shot at a dead ball: the plain one, or up and over the wall with topspin so it drops again
 line(p,tx,ty,pow){ const b=this.ball,goal=this.dir(p)*L,w=this.wall,{style}=this.aimAt(p,tx,ty,pow),d=hypot(tx-b.x,goal-b.z),gr=this.might(p).shot,sp=(style==='chip'?mix(8.5,11,pow):style==='curl'?mix(12,16.5,pow):mix(14,22,pow))*(1+.18*gr),T=d/sp; if(!w||style==='chip'||ty<1.0)return null; let hit=false;for(const m of w.men)if(this.lane({x:b.x,z:b.z},{x:tx,z:goal},m)<.55)hit=true; if(!hit)return null; const f=WALLD/d,t=f*T,g=clamp(2*(2.12-R-(ty-R)*f)/(t*(T-t)),G,46); return {T,g,style:'laces'} }
 path(p,tx,ty,pow,n=22){ const k=this.set&&this.set.direct&&this.line(p,tx,ty,pow); if(!k)return super.path(p,tx,ty,pow,n); const b=this.ball,goal=this.dir(p)*L,pts=[];for(let i=0;i<=n;i++){const t=k.T*i/n;pts.push([b.x+(tx-b.x)*i/n,max(R*.7,R+((ty-R)/k.T+k.g*k.T/2)*t-k.g*t*t/2),b.z+(goal-b.z)*i/n])} return {style:'dip',pts,foot:0} }
 reach(k,s){ const o=super.reach(k,s),b=this.ball; if(b.dip&&s.saved){const v=hypot(b.vx,b.vz)||1,rem=max(.14,s.when-s.t-.28/v);o.G[1]=clamp(b.y+b.vy*rem-(G+b.dip)/2*rem*rem,R,GH-.1)} return o }
 free(p,a,S){ // the strike of a direct kick
  const b=this.ball,o=a.shot,k=S.kind==='freekick'?this.line(p,o.tx,o.ty,o.pow):null; super.strikeBall(p,a); const s=b.shot; if(!s)return; b.last=p;
  if(k){ const goal=s.goal,T=k.T;b.curl=0;b.vx=(o.tx-b.x)/T;b.vz=(goal-b.z)/T;b.dip=k.g-G;b.vy=(o.ty-b.y)/T+k.g*T/2;s.T=T }
  if(this.wall)for(const m of this.wall.men){m.cool=.7;m.act={type:'hop',t:-.06-this.rand()*.05,len:.62}}
  if(S.kind==='freekick'&&s.saved&&this.rand()<.42*sat((abs(o.tx)-1.1)/.8)*(1+.3*max(0,this.might(p).shot))*(p.team?.8:[1.3,1,.8][this.level])){s.saved=false;s.dive.mx*=.55;s.dive.at+=.08} // a corner found from a dead ball is hard to reach
  if(S.kind==='penalty'&&abs(o.tx)<GW&&o.ty<GH){ const kp=s.keeper,gk=this.ai[kp.team].gk,side=abs(o.tx)<.5?0:sign(o.tx),g=this.guess; let q; if(kp.team===0&&!this.auto)q=g?(g===side||!side?.72:.06):.25+.15*gk; else q=(this.rand()<.5||!side?.25+.55*gk:.03)*(1-.25*max(0,this.might(p).shot))*[.7,1,1.1][this.level]; if(o.ty>1.45)q*=.55; if(abs(o.tx)>GW-.55)q*=.7; const was=s.saved;s.saved=this.rand()<q; if(s.saved&&!was){s.dive.at=max(.02,s.when-.34);s.dive.mx/=.55}else if(!s.saved){ const w=kp.team===0&&g?g:this.rand()<.5?side||1:-(side||1); if(w!==side){s.dive.dir=w*(kp.team?-1:1);s.dive.mx=w*2.2} s.dive.at=.05 } } }
 // who takes it, and where he stands
 pickTaker(k){ if(k.direct)return this.p[k.team*N+1]; if(k.kind==='goalkick')return this.p[k.team*N+N-1]; let m=null,d=1e9;for(const p of this.p)if(p.team===k.team&&!p.gk&&!(k.kind==='corner'&&p.i===0)){const e=hypot(p.x-k.x,p.z-k.z);if(e<d){d=e;m=p}} return m }
 dead(dt){ const k=this.next,b=this.ball,s=k.team?-1:1,W8=k.wait||.95; if(this.pt<W8-.35)return;
  if(!k.p){ const p=k.p=this.pickTaker(k); const fx=k.kind==='throw'?-sign(k.x):k.kind==='corner'?-sign(k.x)*.8:0,fz=k.kind==='throw'?0:k.kind==='corner'?-sign(k.z)*.35:s; k.face=k.direct?atan2(-k.x,s*L-k.z):atan2(fx,fz);const back=k.kind==='throw'?-.12:.38;k.px=k.x-sin(k.face)*(k.kind==='throw'?.12:back);k.pz=k.z-cos(k.face)*(k.kind==='throw'?0:back);
   for(const q of this.p){ if(q.act&&q.act.type!=='stumble'&&q.act.type!=='fall')q.act=null; q.cool=0 } }
  const p=k.p; if(k.kind==='corner'&&this.pt>.95&&!k.cut){ // the picture cuts to the corner: everyone is in place
   k.cut=true; this.say('cut'); b.x=k.x;b.z=k.z;b.y=R;b.vx=b.vz=b.vy=0; const e=sign(k.z),side=sign(k.x),S=[[side*1.7,L-4.6],[-side*2.4,L-5.0],[-side*.3,L-8.8],[side*.9,L-6.6],[-side*3.6,L-7.6]],men=[],used=new Set([p]); for(const i of [1,2,4,9,8,5]){const q=this.p[k.team*N+i];if(q!==p&&men.length<5){const c=S[men.length];q.x=c[0];q.z=e*c[1];men.push(q);used.add(q)}} let n=0; for(const i of [0,5,3,6,7,8,9]){const q=this.p[(1-k.team)*N+i];used.add(q);if(n<5){const m=men[n++];q.x=m.x*.85+.3;q.z=m.z+e*.9}else if(n++===5){q.x=side*W*.42;q.z=e*(L-3.4)}else{q.x=side*2.3;q.z=e*(L-1.2)}}
   for(const q of this.p)if(q.gk){q.x=q.team===k.team?0:side*.4;q.z=q.team===k.team?-e*(L-3):e*(L-.9)}else if(!used.has(q)){const [x,z]=this.post(q,q.team!==k.team);q.x=x;q.z=z}
   for(const q of this.p){q.vx=q.vz=0;q.yaw=atan2(k.x-q.x,k.z-q.z)} p.x=k.px;p.z=k.pz }
  if(k.direct&&this.pt>W8&&!k.cut){ k.cut=true;this.say('cut');this.stage(k);p.x=k.px;p.z=k.pz }
  if(this.pt>W8&&!k.down){k.down=true;Object.assign(b,{x:k.x,y:R,z:k.z,vx:0,vy:0,vz:0})}
  if(this.pt>W8&&(hypot(p.x-k.px,p.z-k.pz)<.2||this.pt>W8+2.5)){ p.x=k.px;p.z=k.pz;p.vx=p.vz=0;p.yaw=k.face;p.act=k.kind==='throw'?{type:'throwin',wait:true,t:0,h:hands(0,.3)}:null; b.owner=p;b.last=p;b.free=0;b.y=R; this.set={...k,t:0,due:p.team||this.auto?.7+this.rand()*.8:k.kind==='goalkick'?3.5:k.direct?9:6}; this.guess=0; if(k.direct&&(p.team||this.auto))this.set.due=k.kind==='penalty'?2.2:1.3; if(!k.direct)this.wall=null; this.next=null;this.phase='play';this.pt=0; if(!p.team&&!p.gk)this.ctl=p.id; this.say('set',{kind:k.kind,team:k.team}) } }
 waiting(dt){ const S=this.set,p=S.p; S.t+=dt; p.safe=.5; if(this.ball.owner!==p){this.set=null;return} if(S.kind==='penalty'&&p.team&&!this.auto&&this.stick&&abs(this.stick[0])>.35)this.guess=sign(this.stick[0]); if(!S.gone&&S.t>S.due)this.take(S.kind==='freekick'?this.rand()<.5?'short':'main':S.kind==='goalkick'?this.rand()<.6?'short':'main':S.kind==='corner'&&this.rand()<.15?'short':'main') }
 // main: the long throw, the cross, the long kick. short: to the man the stick points at
 take(how,mx=0,mz=0){ const S=this.set; if(!S||S.gone||S.t<.12)return false; const p=S.p,s=this.dir(p); let ok; if(S.direct&&how==='main'||S.direct&&S.t>S.due){ const A=this.ai[p.team],k=this.p[(1-p.team)*N+N-1],good=this.rand()<.35+.6*A.aim,side=S.kind==='penalty'?(this.rand()<.5?1:-1):(k.x>0?-1:1); const up=S.kind==='freekick'&&this.rand()<.5; ok=up?this.shoot(p,-side*(good?mix(1.2,GW-.4,this.rand()):this.rand()*GW*1.2),good?mix(1.2,1.7,this.rand()):mix(1.1,2.8,this.rand()),mix(.55,.8,this.rand())):this.shoot(p,side*(good?mix(S.kind==='freekick'?1.6:1.1,GW-.4,this.rand()):this.rand()*GW*1.15),good?mix(.35,1.5,this.rand()):mix(.3,2.6,this.rand()),mix(.5,.85,this.rand())); if(ok)S.gone=true; return ok } if(S.kind==='corner'&&how==='main')ok=this.cross(p,false);
  else { const st=hypot(mx,mz)>.25; let q=st||how==='short'?null:this.freest(p,s); if(!q)q=st?this.pick(p,mx,mz):this.freest(p,0); if(!q)return false; if(S.kind==='throw'){ p.act={type:'throwin',t:0,C:.30,len:.72,q,long:how==='main',h:hands(0,.3)};if(!p.team)this.stats.passes++;ok=true } else ok=this.passTo(p,q,how==='main'?'high':'low') }
  if(ok)S.gone=true; return ok }
 freest(p,fw){ let m=null,b=-1e9; for(const q of this.p)if(q.team===p.team&&q!==p&&!q.gk){let n=9;for(const o of this.p)if(o.team!==p.team)n=min(n,hypot(o.x-q.x,o.z-q.z),this.lane(p,q,o)*1.6);const d=hypot(q.x-p.x,q.z-p.z),v=min(n,4)+(fw?clamp((q.z-p.z)*fw,-6,9)*.30:0)-(fw?0:d*.12)-(d<2?2:0);if(v>b){b=v;m=q}} return m }
 letGo(p,a){ const b=this.ball,q=a.q,h=a.h,[fx,fz]=this.fwd(p); b.owner=null;b.last=p;p.cool=.8;b.free=.12;b.x=p.x+fx*h[1];b.z=p.z+fz*h[1];b.y=h[0]+.05;b.curl=0;b.shot=null;b.landed=false; const d0=hypot(q.x-b.x,q.z-b.z),T=clamp(d0/(a.long?9.5:8.2),.4,1.15); let x=q.x+q.vx*T*.8,z=q.z+q.vz*T*.8;const d=hypot(x-b.x,z-b.z),k=min(1,10.5/d);x=b.x+(x-b.x)*k;z=b.z+(z-b.z)*k; b.vx=(clamp(x,-W+.6,W-.6)-b.x)/T;b.vz=(clamp(z,-L+1,L-1)-b.z)/T;b.vy=(.35-b.y)/T+G*T/2; b.target=q;b.passT=0;this.reads();for(const o of this.p){o.go=null;o.mind=null} b.air=true;b.fid=++this.fid; this.set=null; this.say('throw') }
 keeper(p,dt){ if(this.set&&(this.set.p===p||this.set.direct)){ const h=p.hold;p.mx=p.mz=0;p.face=atan2(this.ball.x-p.x,this.ball.z-p.z);if(h&&this.set.p!==p){const x=h[0]+sin(this.t*2.6)*.18-p.x;p.mx=clamp(x*3,-1,1);p.top=1.6} return } const b=this.ball,s=this.dir(p),A=this.ai[p.team]; if(b.air&&!b.owner&&!b.shot&&!p.act&&b.last&&b.last.team!==p.team&&this.F){
   if(p.come!==b.fid){ p.come=b.fid; p.claim=this.rand()<.10+.52*A.gk }
   if(p.claim)for(const [t,x,y,z] of this.F){ if(y<1.15||y>2.4||t<.2||abs(x)>3.1||abs(-s*L-z)>3.6)continue; const d=hypot(x-p.x,z-p.z); if(d<=.3+max(0,t-.12)*4.6){ if(t<=CLAIM_T+dt)p.act={type:'claim',t:max(0,CLAIM_T-t),C:CLAIM_T,len:CLAIM_T+.55,bx:x,by:y,bz:z,px:x-sin(atan2(b.x-x,b.z-z))*.18,pz:z-cos(atan2(b.x-x,b.z-z))*.18,face:atan2(b.x-x,b.z-z),lift:clamp(y-1.75,0,.5),hit:false};else{p.top=4.6;p.mx=(x-p.x)/(d||1);p.mz=(z-p.z)/(d||1);p.face=atan2(b.x-p.x,b.z-p.z)} return } } }
  super.keeper(p,dt) }
 // ---------------------------------------------------------------- contact
 spot(p,a){ return a.first?[a.bx,a.bz]:super.spot(p,a) }
 action(p,dt){ const a=p.act,b=this.ball; if(a.type==='fall'||a.type==='hop'){ if(a.type==='hop')p.hop=a.t>0?.30*max(0,sin(PI*min(1,a.t/a.len))):0; if(a.t>=a.len){p.act=null;p.hop=0} return }
  if((a.type==='poke'||a.type==='slide')&&this.judge(p,a)){a.done=true;this.foul(p,b.owner);return}
  if(a.type==='throwin'){ if(a.wait){a.h=hands(0,.3);return} a.h=hands(a.t,a.C); p.yaw+=angle(p.yaw,atan2(a.q.x-p.x,a.q.z-p.z))*(1-exp(-dt*12)); if(!a.hit&&a.t>=a.C){a.hit=true;if(b.owner===p)this.letGo(p,a)} if(a.t>=a.len)p.act=null; return }
  if(!a.first&&a.type!=='claim'){ if((a.type==='poke'||a.type==='slide')&&!b.owner&&b.free>0&&b.last&&b.last.team!==p.team&&a.t<a.len)return; return super.action(p,dt) } // a ball that has just been struck is gone
  if(a.face!==undefined)p.yaw+=angle(p.yaw,a.face)*(1-exp(-dt*(a.t<a.C?16:2)));
  if(!a.hit&&a.t>=a.C){ a.hit=true; const off=hypot(b.x-a.bx,b.y-a.by,b.z-a.bz); if(!b.owner&&!b.shot&&off<.55)a.type==='claim'?this.gather(p,a):this.duel(p,a); else a.lost=true }
  if(a.t>=(a.type==='strike'?KICKLEN.volley:a.len))p.act=null }
 // two go up for the same ball: timing, strength and a bit of luck
 duel(p,a){ const b=this.ball,S=q=>{const t=q.act&&q.act.q||1;return (.55+this.rand())*(q.team?.62+.62*this.ai[1].tackle:[1.5,1.25,1.05][this.level]*(1+.25*max(0,this.might(q).shot))*(this.has(q,'sky')?1.6:1))*(t<1?.75:1)}; let win=p,bv=S(p); for(const o of this.p){const q=o.act;if(o.team!==p.team&&q&&q.first&&!q.hit&&q.C-q.t<.13&&hypot(q.bx-a.bx,q.bz-a.bz)<1){const v=S(o);if(v>bv){bv=v;win=o}}} if(win!==p){a.lost=true;return} for(const o of this.p)if(o!==p&&o.act&&o.act.first&&!o.act.hit)o.act.hit=o.act.lost=true; this.play(p,a) }
 play(p,a){ const b=this.ball,s=this.dir(p),head=a.type==='header',A=this.ai[p.team],mt=max(0,this.might(p).shot); b.owner=null;b.last=p;b.curl=0;b.shot=null;b.target=null;b.air=false;b.landed=false;b.free=.1;p.cool=.4;this.want=null; const [sx]=p===this.p[this.ctl]&&!this.auto?this.stick||[0]:[0];
  if(!p.team&&head)this.aerial.headers++; if(!p.team&&!head&&a.rise>.27)this.aerial.volleys++;
  if(a.kind==='shot'){ const k=this.p[(1-p.team)*N+N-1],goal=s*L,d=hypot(b.x,goal-b.z),side=abs(sx)>.35?sign(sx):sign(b.x-k.x)*-1||1,aim=p.team?.35+.6*A.aim:(a.q<1?.45:[.92,.82,.74][this.level]+.12*mt)+(this.has(p,'sky')&&head?.12:0),n=()=>this.rand()+this.rand()-1,e=(head?.62+.075*d:.46+.06*d)*(1.35-aim); let tx=side*mix(.75,GW-.42,aim*(.6+.4*this.rand()))+n()*e*1.9,ty=max(.14,(head?(this.rand()<.6?.45:1.35):.65)+n()*e*1.15);
   const v=(head?mix(11,14.5,aim):mix(16,22,aim))*(1+.12*mt),T=max(.16,d/v); b.vx=(tx-b.x)/T;b.vz=(goal-b.z)/T;b.vy=(ty-b.y)/T+G*T/2; b.shot={by:p.id,team:p.team,tx,ty,T,t:0,goal,style:head?'header':a.rise>.27?'volley':'laces'}; if(!p.team)this.stats.shots++; this.say('shot',{p:p.id,style:b.shot.style,pow:head?.45:.8,kmh:Math.round(v*4.2)}); this.plan(b.shot,d);
   const h=b.shot,on=abs(tx)<GW&&ty<GH; if(on&&h.dive&&!h.saved&&this.rand()<(.10+.46*this.ai[1-p.team].gk)*(1-.35*(a.q<1?0:aim))*(1-.25*mt)*(p.team?1:[.6,1,1.1][this.level])){h.saved=true;h.dive.at=max(.02,h.when-.34);h.dive.mx/=.55} } // from close in he saves by standing in the right place
  else if(a.kind==='pass'){ const [mx,mz]=this.stick||[0,0],q=this.pick(p,mx,mz)||this.nearest(p.team,p.x,p.z,p),d=hypot(q.x-b.x,q.z-b.z),T=clamp(d/9.5,.3,1.1); b.vx=(q.x+q.vx*T*.8-b.x)/T;b.vz=(q.z+q.vz*T*.8-b.z)/T;b.vy=(R-b.y)/T+G*T/2;b.target=q;b.passT=0;if(!p.team)this.stats.passes++;this.reads();this.say('pass',{p:p.id,head}) }
  else { const yaw=a.face+(this.rand()-.5)*.7,v=mix(7,10,this.rand()); b.vx=sin(yaw)*v;b.vz=cos(yaw)*v;b.vy=mix(2.6,4.4,this.rand());b.air=true;b.fid=++this.fid;for(const o of this.p)o.mind=null;this.reads();this.say('pass',{p:p.id,head,clear:true}) } }
 reads(){ for(const o of this.p)o.reads=this.rand()<this.ai[o.team].cut }
 gather(k,a){ const b=this.ball,A=this.ai[k.team]; let near=9;for(const o of this.p)if(o.team!==k.team&&!o.gk)near=min(near,hypot(o.x-k.x,o.z-k.z)); for(const o of this.p)if(o.act&&o.act.first&&!o.act.hit)o.act.hit=o.act.lost=true; this.aerial.claims++; b.air=false; if(this.rand()<.35+.5*A.gk-(near<.8?.35:0)){this.catchBall(k);k.act.from=a.by;return} b.last=k;b.target=null;const y=k.yaw+(this.rand()-.5)*1.1;b.vx=sin(y)*8;b.vz=cos(y)*8;b.vy=4.2;b.curl=0;b.free=.15;b.fid=++this.fid;this.say('save',{p:k.id,punch:true}) }
 strikeBall(p,a){ const q=a.pass,b=this.ball,S=this.set; if(S&&S.p===p){this.set=null;for(const o of this.p)o.hold=null; if(S.direct&&a.shot)return this.free(p,a,S); this.wall=null} if(!q)return super.strikeBall(p,a); if(!q.cross){super.strikeBall(p,a);b.free=.12;if(q.loft)this.fly(q.q,false);b.landed=false;return}
  b.owner=null;b.last=p;p.cool=.35;b.free=.2;b.shot=null;b.y=R;b.landed=false; const er=(1-.7*max(0,this.might(p).pass))*(p.team?1.1-this.ai[1].aim*.6:[.35,.6,.8][this.level]),x=q.x+(this.rand()-.5)*er*1.6,z=q.z+(this.rand()-.5)*er*1.6,d=hypot(x-b.x,z-b.z),T=q.low?d/13:max(.62,d/10.8); b.curl=q.low?0:-sign(b.x)*2.2*(d/9); b.vx=(x-b.x)/T-b.curl*T/2;b.vz=(z-b.z)/T;b.vy=q.low?.6:(1.66-R)/T+G*T/2; this.fly(q.q,q.low); this.reads(); this.say('cross',{p:p.id,low:q.low}) }
 // ---------------------------------------------------------------- movement and control
 move(p,dt){ const a=p.act,S=this.set,ox0=p.x,oz0=p.z;
  if(a&&a.type==='fall'){ const k=exp(-dt*3.2);p.vx*=k;p.vz*=k;p.x=clamp(p.x+p.vx*dt,-W+.32,W-.32);p.z=clamp(p.z+p.vz*dt,-L+.32,L-.32);p.v=0;p.lean*=.9;return } if(a&&a.type==='hop'){p.vx=p.vz=p.v=0;return}
  if(S&&S.p===p&&!(a&&a.type==='strike')){p.vx=p.vz=0;p.v=0;p.x=S.px;p.z=S.pz;if(!a||a.wait)p.yaw+=angle(p.yaw,S.face)*(1-exp(-dt*10));p.lean*=.9;return}
  if(this.phase==='dead'&&this.next&&this.next.p&&this.next.direct&&!a){p.mx=p.mz=0} else if(this.phase==='dead'&&this.next&&this.next.p&&!a){ const k=this.next; if(k.p===p){const dx=k.px-p.x,dz=k.pz-p.z,d=hypot(dx,dz),v=min(6.6,d*4+.4),q=1-exp(-dt*9);p.vx+=(dx/(d||1)*v-p.vx)*q;p.vz+=(dz/(d||1)*v-p.vz)*q;p.x+=p.vx*dt;p.z+=p.vz*dt;p.v=hypot(p.vx,p.vz);p.yaw+=angle(p.yaw,p.v>.8?atan2(p.vx,p.vz):k.face)*(1-exp(-dt*11));return} if(!p.gk&&k.kind!=='corner')this.shape(p,p.team!==k.team); else if(p.gk){const s=this.dir(p),dx=-p.x,dz=-s*(L-1.2)-p.z,d=hypot(dx,dz);p.top=3;p.mx=d>.2?dx/d:0;p.mz=d>.2?dz/d:0} }
  if(!a||!(a.first||a.type==='claim')){ super.move(p,dt); // coming back on from behind the line, he walks: he does not jump
   if(abs(ox0)>W-.32)p.x=sign(ox0)*max(W-.32,abs(ox0)-3*dt); if(abs(oz0)>L-.32)p.z=sign(oz0)*max(L-.32,abs(oz0)-3*dt);
   if(S&&p.team!==S.team){const dx=p.x-S.x,dz=p.z-S.z,d=hypot(dx,dz)||1,m=2.4-d;if(m>0){const q=min(m,4*dt);p.x=clamp(p.x+dx/d*q,-W+.32,W-.32);p.z=clamp(p.z+dz/d*q,-L+.32,L-.32)}} return }
  const pre=a.t<a.C&&!a.hit,ox=p.vx,oz=p.vz; let vx,vz; if(pre){const r=max(.035,a.C-a.t);vx=(a.px-p.x)/r;vz=(a.pz-p.z)/r;const v=hypot(vx,vz),m=6.4;if(v>m){vx*=m/v;vz*=m/v}}else{const k=a.type==='claim'?.2:1.1;vx=sin(a.face)*k;vz=cos(a.face)*k} const k=1-exp(-dt*(pre?26:6)); p.vx+=(vx-p.vx)*k;p.vz+=(vz-p.vz)*k; p.x=clamp(p.x+p.vx*dt,-W+.32,W-.32);p.z=clamp(p.z+p.vz*dt,-L+.32,L-.32);p.v=hypot(p.vx,p.vz);p.lean*=exp(-dt*6) }
 // the first touch: a high ball is taken down, not glued to the foot, and a pass asked for early goes straight on
 contest(dt){ if(this.set)return; {const o=this.ball.owner;if(o&&!o.gk&&!(o.safe>0))for(const p of this.p)if(p.team!==o.team&&this.has(p,'lock')&&hypot(p.x-o.x,p.z-o.z)<.8&&!this.busy(p))p.near+=dt*.9} const b=this.ball,was=b.owner,y0=b.y,sh=b.shot; super.contest(dt); if(sh&&!b.shot&&!b.owner)for(const p of this.p)if(p.blocked===sh)b.last=p; const o=b.owner; if(!o||o===was)return; if(y0>.45&&!o.gk)b.drop={y:y0,v:0}; b.air=false; if(o===this.p[this.ctl]&&!this.auto&&this.want){ const k=this.want.kind;this.want=null; const [mx,mz]=this.stick||[0,0]; if(k==='pass')this.pass(o,mx,mz,'low'); else {const g=this.p[N+N-1],side=abs(mx)>.35?sign(mx):-sign(g.x-o.x*.25)||1;this.shoot(o,side*1.75,.35+this.rand()*.7,.8)} } }
 moveBall(dt){ const b=this.ball,S=this.set,sh=b.shot,met=sh&&sh.met; if(S&&b.owner===S.p&&!(S.p.act&&S.p.act.type==='strike')){ const a=S.p.act; b.px=b.x;b.py=b.y;b.pz=b.z; if(a&&a.type==='throwin'){const [fx,fz]=this.fwd(S.p);b.x=S.p.x+fx*a.h[1];b.z=S.p.z+fz*a.h[1];b.y=a.h[0]+.05}else{b.x=S.x;b.z=S.z;b.y=R} b.vx=b.vy=b.vz=0;return }
  if(!b.owner)b.drop=null; super.moveBall(dt);
  if(sh&&!met&&sh.met&&!b.owner&&abs(b.x)>1.1&&this.rand()<.5){ const e=sign(sh.goal),x=sign(b.x);b.vx=x*mix(6,8.5,this.rand());b.vz=e*mix(1.2,2.4,this.rand());b.vy=mix(1.2,2.6,this.rand()) } /* turned round the post: a corner */ const d=b.drop; if(d){d.v-=G*dt;d.y+=d.v*dt;if(d.y<=R)b.drop=null;else b.y=d.y} }
 // the flight itself. No walls to play off: over the line is out, and the boards only stop the ball afterwards
 sub(h){ const b=this.ball; {const v=hypot(b.vx,b.vy,b.vz);if(!(v<48)){const k=v>0&&v<1e9?48/v:0;b.vx=b.vx*k||0;b.vy=b.vy*k||0;b.vz=b.vz*k||0}} if(this.inNet||this.cage)return super.sub(h); if(b.dip&&b.shot)b.vy-=b.dip*h;else b.dip=0; b.vy-=G*h;if(b.curl)b.vx+=b.curl*h; b.x+=b.vx*h;b.y+=b.vy*h;b.z+=b.vz*h; const az=abs(b.z),ax=abs(b.x),e=sign(b.z);
  if(this.wall&&b.shot)for(const m of this.wall.men){ const u=m.hop||0;if(hypot(b.x-m.x,b.z-m.z)<.34&&b.y<1.58+u&&b.y>u-.06){ b.vx=b.vx*-.2+(this.rand()-.5)*4;b.vz*=-.28;b.vy=mix(1,3,this.rand());b.curl=0;b.dip=0;b.shot=null;b.last=m;b.free=.1;this.wall=null;this.say('block',{wall:true});break } }
  if(b.y<R){b.y=R;if(b.vy<-1.1){this.say('bounce',{v:-b.vy});b.vy*=-.60;b.vx*=.88;b.vz*=.88}else b.vy=0;b.curl*=.4;b.landed=true}
  if(b.y<=R+.01){const v=hypot(b.vx,b.vz),d=max(0,v-(this.phase==='dead'?3.2:2.0)*h)/(v||1);b.vx*=d;b.vz*=d}
  if(b.mouth){ if(az<L-R){b.mouth=false;return} if(ax>GW-R){b.x=sign(b.x)*(GW-R);b.vx*=-.4} if(b.y>GH-R){b.y=GH-R;b.vy*=-.3} if(az>L+R){b.mouth=false;if(this.phase==='play')this.goal(e>0?0:1);else{b.z=e*(L-R);b.vz*=-.5}} return }
  if(az>L-R&&az<L+R&&b.vz*e>0){ const post=abs(ax-GW)<R+.05&&b.y<GH+R,bar=abs(b.y-GH)<R+.05&&ax<GW; if(post||bar){ const v=hypot(b.vx,b.vy,b.vz); if(post){b.vx=(ax>GW?1:-1)*sign(b.x)*max(1.5,v*.4);b.vz=-e*abs(b.vz)*.6}else{b.vy=(b.y>GH?1:-1)*max(1.5,v*.35);b.vz=-e*abs(b.vz)*.55} b.z=e*(L-R);b.curl=0;b.shot=null;this.say('post',{v});return } if(ax<GW&&b.y<GH){b.mouth=true;return} }
  if(az>L&&az<L+NET+R&&ax<GW+R&&b.y<GH+R){ if(b.y>GH-.35){b.y=GH+R;b.vy=abs(b.vy)*.2;b.vz+=e*.6*h*20}else if(ax>GW-.25){b.x=sign(b.x)*(GW+R);b.vx=sign(b.x)*abs(b.vx)*.3} } // on top of the net, or into its side
  if(az>L+R)this.leave(true); else if(ax>W+R)this.leave(false);
  if(abs(b.x)>W+RUNX-R){b.x=sign(b.x)*(W+RUNX-R);if(abs(b.vx)>2)this.say(b.y<1.05?'wall':'fence',{v:hypot(b.vx,b.vz),x:b.x,y:b.y,z:b.z});b.vx*=-.4;b.vz*=.7} if(abs(b.z)>L+RUNZ-R){b.z=sign(b.z)*(L+RUNZ-R);if(abs(b.vz)>2)this.say(b.y<1.05?'wall':'fence',{v:hypot(b.vx,b.vz),x:b.x,y:b.y,z:b.z});b.vz*=-.4;b.vx*=.7} }
}
// the street court: the same football, with walls to play off and no lines, throw-ins or fouls
export class Cage extends Match{ get cage(){return true} }

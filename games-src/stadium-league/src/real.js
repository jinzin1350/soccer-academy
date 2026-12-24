// Football in the stadium: what the street match does not have. Passes into a runner's path, high balls, crosses,
// headers, volleys, first-time shots, a keeper who comes for the ball. Everything else is the street engine's.
import {Sim,W,L,GW,GH,N,R,G} from '../../street-3v3/src/sim.js'; import {CONTACT,KICKLEN,angle,ss,sat,mix} from '../../street-3v3/src/anim.js';
const {sin,cos,abs,min,max,hypot,atan2,PI,sign,sqrt,exp}=Math,clamp=(v,a,b)=>max(a,min(b,v));
export const HEAD_T=.30,CLAIM_T=.32,RUN=5.3; // seconds from the start of the jump to the ball; how fast a player closes on it
const HEAD_LO=1.28,HEAD_HI=2.12,VOL_HI=1.02;
export class Match extends Sim{
 constructor(...a){ super(...a); this.home=.5; this.want=null; this.fid=0; this.aerial={headers:0,crosses:0,volleys:0,claims:0} } // home: how much a pass bends to its man by itself (the street game bends 2.6)
 busy(p){ return super.busy(p)||p.act&&(p.act.type==='header'||p.act.type==='claim') }
 kickoff(t){ super.kickoff(t); this.want=null; this.ball.air=false; for(const p of this.p){p.go=null;p.run=0} }
 dir(p){ return p.team?-1:1 } toGoal(p){ return hypot(p.x,this.dir(p)*L-p.z) }
 // ---------------------------------------------------------------- passing
 // out wide in their half the pass becomes a cross, unless the stick asks for the way back
 wide(p,mz=0){ const s=this.dir(p);return abs(p.x)>W*.46&&p.z*s>L*.30&&mz*s>-.45 }
 pick(p,mx,mz){ let best=null,bs=-1e9; const aimed=hypot(mx,mz)>.25,aim=aimed?atan2(mx,mz):p.yaw,s=this.dir(p); for(const q of this.p)if(q.team===p.team&&q!==p&&!q.gk){ const dx=q.x-p.x,dz=q.z-p.z,d=hypot(dx,dz),a=abs(angle(aim,atan2(dx,dz))); let v=-a*(aimed?3.2:1.6)-abs(d-7)*.04+(q.run>0?.35:0)+(aimed?0:dz*s*.03); for(const o of this.p)if(o.team!==p.team&&!o.gk&&this.lane(p,q,o)<.7)v-=.3; if(v>bs){bs=v;best=q} } return best }
 // The ball is played where he will be, not where he is. A man on the run gets it in front of him, as far as he can win it
 meet(x0,z0,q,loft){ const v=hypot(q.vx,q.vz),ux=v>1.2?q.vx/v:0,uz=v>1.2?q.vz/v:0,s=this.dir(q),fw=uz*s>.35; let best=null,bs=-1e9;
  for(let l=0;l<=(v>1.2?7:0);l+=.5){ const x=q.x+ux*l,z=q.z+uz*l; if(l&&(abs(x)>W-.7||abs(z)>L-1.6))break; const d=hypot(x-x0,z-z0); let V,T; if(loft){T=max(1.02,d/11.5);V=d/T}else{const e=mix(7.2,10.2,sat(d/13));V=sqrt(e*e+4*d);T=(V-e)/2+.01}
   const tr=l/(RUN*.96); let w=-abs(tr-T-(fw?.12:0))*2.2+(fw?l*.05:0); for(const o of this.p)if(o.team!==q.team){const t=max(0,hypot(o.x-x,o.z-z)-.5)/(o.gk?3.6:5.0)+.18;if(t<T+.05)w-=(T+.05-t)*1.5} if(w>bs){bs=w;best={x,z,v:V,T}} } return best }
 passTo(p,q,how='auto'){ const m=this.meet(p.x,p.z,q,how==='high'),d=hypot(m.x-p.x,m.z-p.z),yaw=atan2(m.x-p.x,m.z-p.z); let block=9; for(const o of this.p)if(o.team!==p.team)block=min(block,this.lane(p,m,o)); const foot=angle(p.yaw,yaw)>0?-1:1,loft=how==='high'||how==='auto'&&block<.62&&d>4.5;
  p.act={type:'strike',style:loft?'chip':'pass',foot,pow:.4,t:0,pass:{q,x:m.x,z:m.z,loft},face:yaw-foot*(loft?.16:.35),hit:false,h:0}; if(!p.team)this.stats.passes++; return true }
 pass(p,mx,mz,how){ if(this.ball.owner!==p||this.busy(p))return false; if(this.wide(p,mz))return this.cross(p,how==='high'); const q=this.pick(p,mx,mz); return q?this.passTo(p,q,how==='low'&&this.level===0?'auto':how):false }
 // where a team mate should attack a cross: near post, far post, or the edge of the area
 spots(side,s){ return [[side*1.3,s*(L-2.7)],[-side*1.7,s*(L-3.1)],[-side*.2,s*(L-6.2)]] }
 cross(p,low=false){ if(this.ball.owner!==p||this.busy(p))return false; const s=this.dir(p),side=sign(p.x),T0=.28; let best=null,bs=-1e9;
  for(const q of this.p)if(q.team===p.team&&q!==p&&!q.gk&&q.z*s>1)for(const [sx,sz] of this.spots(side,s)){ const d=hypot(sx-p.x,sz-p.z),T=low?d/13:max(.62,d/10.8),tr=hypot(sx-q.x,sz-q.z)/RUN,late=max(0,tr-T-T0); let near=9;for(const o of this.p)if(o.team!==p.team&&!o.gk)near=min(near,hypot(o.x-sx,o.z-sz)); const w=-late*5+min(near,2.5)*.22-abs(sz*s-(L-3))*.06+this.rand()*.25; if(w>bs){bs=w;best={q,x:sx,z:sz,T}} }
  if(!best){const q=this.pick(p,-p.x,s);return q?this.passTo(p,q):false} const yaw=atan2(best.x-p.x,best.z-p.z),foot=angle(p.yaw,yaw)>0?-1:1;
  p.act={type:'strike',style:low?'pass':'curl',foot,pow:.7,t:0,pass:{q:best.q,cross:true,low,...best},face:yaw-foot*(low?.35:.30),hit:false,h:.5}; if(!p.team){this.stats.passes++;this.aerial.crosses++;p.safe=max(p.safe||0,[.5,.35,.15][this.level])} return true }
 fly(q,low){ const b=this.ball; b.air=!low; b.fid=++this.fid; b.target=q; b.passT=0; for(const o of this.p){o.go=null;o.mind=null} }
 // ---------------------------------------------------------------- shooting
 // how far from the aim the ball may go: distance, a defender close by, turning, too much power. Skill takes most of it away
 wobble(p,tx,pow){ let near=9;for(const o of this.p)if(o.team!==p.team&&!o.gk)near=min(near,hypot(o.x-p.x,o.z-p.z)); const d=hypot(tx-p.x,this.dir(p)*L-p.z),turn=abs(angle(p.yaw,atan2(tx-p.x,this.dir(p)*L-p.z)))/PI; return (.05+.020*max(0,d-5)+.30*sat((1.7-near)/1.2)+.28*turn+.55*max(0,pow-.9))*(1-.6*max(0,this.might(p).shot))*(p.team?.8:[.55,.85,1.05][this.level]) }
 shoot(p,tx,ty,pow){ const e=this.wobble(p,tx,pow),n=()=>(this.rand()+this.rand()-1); return super.shoot(p,tx+n()*e*1.5,max(.12,ty+n()*e*.9),pow) }
 // ---------------------------------------------------------------- the ball in the air
 // its path until it lands (or, on the ground, for the next second)
 path1(){ const b=this.ball,o=[]; let x=b.x,y=b.y,z=b.z,vx=b.vx,vy=b.vy,vz=b.vz; const h=1/45; for(let i=1;i<=62;i++){ vy-=G*h;vx+=(b.curl||0)*h;x+=vx*h;y+=vy*h;z+=vz*h; if(y<R){y=R;if(vy<-1.1){vy*=-.6;vx*=.88;vz*=.88}else vy=0} if(y<=R+.01){const v=hypot(vx,vz),k=max(0,v-2*h)/(v||1);vx*=k;vz*=k} if(abs(x)>W-R||abs(z)>L-R)break; o.push([i*h,x,y,z]) } return o }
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
   else if(b.air){ if(p.mind===null||p.mind===undefined){const A=this.ai[p.team]; p.mind=this.rand()<(p.team?.22+.75*A.tackle:.62)} if(p.mind){ if(dg<9&&(b.target===p||!b.target||b.target.team!==p.team))o={head:true,foot:p.team===1,kind:'shot'}; else if(own<11&&b.last&&b.last.team!==p.team)o={head:true,kind:'clear'} } }
   if(!o)continue; const m=this.when(p,F,o); if(!m)continue; p.go=m; if(m.t<=m.C+dt)this.first(p,m,o.kind,q) } }
 step(dt,inp){ this.auto=!!inp.auto; if(this.phase==='play')this.air(dt); else {this.F=null;this.want=null;for(const p of this.p)p.go=null} super.step(dt,inp) }
 // press Shoot, or Pass, before the ball arrives
 ask(kind){ if(this.phase!=='play'||this.ball.owner)return false; if(kind==='shot'?!this.hint():this.ball.target!==this.p[this.ctl])return false; this.want={kind,t:1.3};return true }
 user(inp,dt){ super.user(inp,dt); const p=this.p[this.ctl]; this.stick=[inp.mx||0,inp.mz||0]; if(!inp.auto)this.chase(p,.2,inp) }
 chase(p,w=0,inp){ const m=p.go; if(!m||this.busy(p))return; const x=m.bx-p.x,z=m.bz-p.z,d=hypot(x,z),need=d/max(.05,m.t-.06); p.top=clamp(need*1.15,1.5,6.2);p.mx=d>.08?x/d:0;p.mz=d>.08?z/d:0; if(w&&d<.6){p.mx+=inp.mx*w;p.mz+=inp.mz*w} }
 // ---------------------------------------------------------------- team mates and rivals
 think(p,dt){ const b=this.ball,own=b.owner,s=this.dir(p); p.run=max(0,(p.run||0)-dt); p.rest=max(0,(p.rest||0)-dt);
  if(own===p&&p.team&&!this.busy(p)&&this.wide(p,s)&&(p.hope=(p.hope||0)-dt)<0){ p.hope=.5; if(this.rand()<.34)if(this.cross(p,this.rand()<.3))return }
  super.think(p,dt); if(own===p||this.busy(p))return; if(p.go)return this.chase(p);
  const c=own||(b.target&&b.target.team===p.team?b.target:null); if(!c||c.team!==p.team||c===p)return;
  const go=(x,z,top)=>{const dx=x-p.x,dz=z-p.z,d=hypot(dx,dz),k=d<.25?0:min(1,d/.9);p.mx=dx/(d||1)*k;p.mz=dz/(d||1)*k;p.top=top};
  if(p.i&&c.act&&c.act.pass&&c.act.pass.cross&&c.act.pass.q===p)return go(c.act.pass.x,c.act.pass.z,RUN*1.06); if(b.target===p)return;
  if(abs(c.x)>W*.42&&c.z*s>L*.22&&p.i){ // someone has it out wide: arrive in the area, a step behind where the ball will go
   const S=this.spots(sign(c.x),s),k=(p.i+c.i)%3,q=S[k],hold=own&&!own.act?1.3:0; return go(q[0]+sin(this.t*1.1+p.id)*.4,q[1]-s*hold,5.2*this.ai[p.team].sp) }
  // every few seconds someone goes in behind
  if(own&&!own.gk&&p.i&&!p.run&&!p.rest&&p.z*s<L-6&&(p.z-c.z)*s>-3){ if(this.rand()<dt*.9){p.run=1.5;p.rest=3+this.rand()*2.5;p.lane=clamp(p.x+(this.rand()-.5)*3,-W+1.5,W-1.5)} }
  if(p.run>0){ if((p.z)*s>L-3.4)p.run=0; else go(p.lane,p.z+s*4,5.2*this.ai[p.team].sp*1.09) } }
 keeper(p,dt){ const b=this.ball,s=this.dir(p),A=this.ai[p.team]; if(b.air&&!b.owner&&!b.shot&&!p.act&&b.last&&b.last.team!==p.team&&this.F){
   if(p.come!==b.fid){ p.come=b.fid; p.claim=this.rand()<.10+.52*A.gk }
   if(p.claim)for(const [t,x,y,z] of this.F){ if(y<1.15||y>2.4||t<.2||abs(x)>3.1||abs(-s*L-z)>3.6)continue; const d=hypot(x-p.x,z-p.z); if(d<=.3+max(0,t-.12)*4.6){ if(t<=CLAIM_T+dt)p.act={type:'claim',t:max(0,CLAIM_T-t),C:CLAIM_T,len:CLAIM_T+.55,bx:x,by:y,bz:z,px:x-sin(atan2(b.x-x,b.z-z))*.18,pz:z-cos(atan2(b.x-x,b.z-z))*.18,face:atan2(b.x-x,b.z-z),lift:clamp(y-1.75,0,.5),hit:false};else{p.top=4.6;p.mx=(x-p.x)/(d||1);p.mz=(z-p.z)/(d||1);p.face=atan2(b.x-p.x,b.z-p.z)} return } } }
  super.keeper(p,dt) }
 // ---------------------------------------------------------------- contact
 spot(p,a){ return a.first?[a.bx,a.bz]:super.spot(p,a) }
 action(p,dt){ const a=p.act,b=this.ball; if(!a.first&&a.type!=='claim'){ if((a.type==='poke'||a.type==='slide')&&!b.owner&&b.free>0&&b.last&&b.last.team!==p.team&&a.t<a.len)return; return super.action(p,dt) } // a ball that has just been struck is gone
  if(a.face!==undefined)p.yaw+=angle(p.yaw,a.face)*(1-exp(-dt*(a.t<a.C?16:2)));
  if(!a.hit&&a.t>=a.C){ a.hit=true; const off=hypot(b.x-a.bx,b.y-a.by,b.z-a.bz); if(!b.owner&&!b.shot&&off<.55)a.type==='claim'?this.gather(p,a):this.duel(p,a); else a.lost=true }
  if(a.t>=(a.type==='strike'?KICKLEN.volley:a.len))p.act=null }
 // two go up for the same ball: timing, strength and a bit of luck
 duel(p,a){ const b=this.ball,S=q=>{const t=q.act&&q.act.q||1;return (.55+this.rand())*(q.team?.62+.62*this.ai[1].tackle:[1.35,1.08,.95][this.level]*(1+.25*max(0,this.might(q).shot)))*(t<1?.75:1)}; let win=p,bv=S(p); for(const o of this.p){const q=o.act;if(o.team!==p.team&&q&&q.first&&!q.hit&&q.C-q.t<.13&&hypot(q.bx-a.bx,q.bz-a.bz)<1){const v=S(o);if(v>bv){bv=v;win=o}}} if(win!==p){a.lost=true;return} for(const o of this.p)if(o!==p&&o.act&&o.act.first&&!o.act.hit)o.act.hit=o.act.lost=true; this.play(p,a) }
 play(p,a){ const b=this.ball,s=this.dir(p),head=a.type==='header',A=this.ai[p.team],mt=max(0,this.might(p).shot); b.owner=null;b.last=p;b.curl=0;b.shot=null;b.target=null;b.air=false;b.landed=false;b.free=.1;p.cool=.4;this.want=null; const [sx]=p===this.p[this.ctl]&&!this.auto?this.stick||[0]:[0];
  if(!p.team&&head)this.aerial.headers++; if(!p.team&&!head&&a.rise>.27)this.aerial.volleys++;
  if(a.kind==='shot'){ const k=this.p[(1-p.team)*N+N-1],goal=s*L,d=hypot(b.x,goal-b.z),side=abs(sx)>.35?sign(sx):sign(b.x-k.x)*-1||1,aim=p.team?.35+.6*A.aim:(a.q<1?.45:[.92,.82,.74][this.level]+.12*mt),n=()=>this.rand()+this.rand()-1,e=(head?.62+.075*d:.46+.06*d)*(1.35-aim); let tx=side*mix(.75,GW-.42,aim*(.6+.4*this.rand()))+n()*e*1.9,ty=max(.14,(head?(this.rand()<.6?.45:1.35):.65)+n()*e*1.15);
   const v=(head?mix(11,14.5,aim):mix(16,22,aim))*(1+.12*mt),T=max(.16,d/v); b.vx=(tx-b.x)/T;b.vz=(goal-b.z)/T;b.vy=(ty-b.y)/T+G*T/2; b.shot={by:p.id,team:p.team,tx,ty,T,t:0,goal,style:head?'header':a.rise>.27?'volley':'laces'}; if(!p.team)this.stats.shots++; this.say('shot',{p:p.id,style:b.shot.style,pow:head?.45:.8,kmh:Math.round(v*4.2)}); this.plan(b.shot,d);
   const h=b.shot,on=abs(tx)<GW&&ty<GH; if(on&&h.dive&&!h.saved&&this.rand()<(.16+.52*this.ai[1-p.team].gk)*(1-.35*(a.q<1?0:aim))*(1-.25*mt)*(p.team?1:[.6,1,1.1][this.level])){h.saved=true;h.dive.at=max(.02,h.when-.34);h.dive.mx/=.55} } // from close in he saves by standing in the right place
  else if(a.kind==='pass'){ const [mx,mz]=this.stick||[0,0],q=this.pick(p,mx,mz)||this.nearest(p.team,p.x,p.z,p),d=hypot(q.x-b.x,q.z-b.z),T=clamp(d/9.5,.3,1.1); b.vx=(q.x+q.vx*T*.8-b.x)/T;b.vz=(q.z+q.vz*T*.8-b.z)/T;b.vy=(R-b.y)/T+G*T/2;b.target=q;b.passT=0;if(!p.team)this.stats.passes++;this.reads();this.say('pass',{p:p.id,head}) }
  else { const yaw=a.face+(this.rand()-.5)*.7,v=mix(7,10,this.rand()); b.vx=sin(yaw)*v;b.vz=cos(yaw)*v;b.vy=mix(2.6,4.4,this.rand());b.air=true;b.fid=++this.fid;for(const o of this.p)o.mind=null;this.reads();this.say('pass',{p:p.id,head,clear:true}) } }
 reads(){ for(const o of this.p)o.reads=this.rand()<this.ai[o.team].cut }
 gather(k,a){ const b=this.ball,A=this.ai[k.team]; let near=9;for(const o of this.p)if(o.team!==k.team&&!o.gk)near=min(near,hypot(o.x-k.x,o.z-k.z)); for(const o of this.p)if(o.act&&o.act.first&&!o.act.hit)o.act.hit=o.act.lost=true; this.aerial.claims++; b.air=false; if(this.rand()<.35+.5*A.gk-(near<.8?.35:0)){this.catchBall(k);k.act.from=a.by;return} b.last=k;b.target=null;const y=k.yaw+(this.rand()-.5)*1.1;b.vx=sin(y)*8;b.vz=cos(y)*8;b.vy=4.2;b.curl=0;b.free=.15;b.fid=++this.fid;this.say('save',{p:k.id,punch:true}) }
 strikeBall(p,a){ const q=a.pass,b=this.ball; if(!q)return super.strikeBall(p,a); if(!q.cross){super.strikeBall(p,a);b.free=.12;if(q.loft)this.fly(q.q,false);b.landed=false;return}
  b.owner=null;b.last=p;p.cool=.35;b.free=.2;b.shot=null;b.y=R;b.landed=false; const er=(1-.7*max(0,this.might(p).pass))*(p.team?1.1-this.ai[1].aim*.6:[.35,.6,.8][this.level]),x=q.x+(this.rand()-.5)*er*1.6,z=q.z+(this.rand()-.5)*er*1.6,d=hypot(x-b.x,z-b.z),T=q.low?d/13:max(.62,d/10.8); b.curl=q.low?0:-sign(b.x)*2.2*(d/9); b.vx=(x-b.x)/T-b.curl*T/2;b.vz=(z-b.z)/T;b.vy=q.low?.6:(1.66-R)/T+G*T/2; this.fly(q.q,q.low); this.reads(); this.say('cross',{p:p.id,low:q.low}) }
 // ---------------------------------------------------------------- movement and control
 move(p,dt){ const a=p.act; if(!a||!(a.first||a.type==='claim'))return super.move(p,dt);
  const pre=a.t<a.C&&!a.hit,ox=p.vx,oz=p.vz; let vx,vz; if(pre){const r=max(.035,a.C-a.t);vx=(a.px-p.x)/r;vz=(a.pz-p.z)/r;const v=hypot(vx,vz),m=6.4;if(v>m){vx*=m/v;vz*=m/v}}else{const k=a.type==='claim'?.2:1.1;vx=sin(a.face)*k;vz=cos(a.face)*k} const k=1-exp(-dt*(pre?26:6)); p.vx+=(vx-p.vx)*k;p.vz+=(vz-p.vz)*k; p.x=clamp(p.x+p.vx*dt,-W+.32,W-.32);p.z=clamp(p.z+p.vz*dt,-L+.32,L-.32);p.v=hypot(p.vx,p.vz);p.lean*=exp(-dt*6) }
 // the first touch: a high ball is taken down, not glued to the foot, and a pass asked for early goes straight on
 contest(dt){ const b=this.ball,was=b.owner,y0=b.y; super.contest(dt); const o=b.owner; if(!o||o===was)return; if(y0>.45&&!o.gk)b.drop={y:y0,v:0}; b.air=false; if(o===this.p[this.ctl]&&!this.auto&&this.want){ const k=this.want.kind;this.want=null; const [mx,mz]=this.stick||[0,0]; if(k==='pass')this.pass(o,mx,mz,'low'); else {const g=this.p[N+N-1],side=abs(mx)>.35?sign(mx):-sign(g.x-o.x*.25)||1;this.shoot(o,side*1.75,.35+this.rand()*.7,.8)} } }
 moveBall(dt){ const b=this.ball; if(!b.owner)b.drop=null; super.moveBall(dt); const d=b.drop; if(d){d.v-=G*dt;d.y+=d.v*dt;if(d.y<=R)b.drop=null;else b.y=d.y} }
}

// Acts out a play: runs the little scripts in plays.js. No drawing in it. World: x is minus u, z is v.
import {CONTACT,KICKLEN,angle,ss,sat,mix} from '../../street-3v3/src/anim.js'; const {sin,cos,abs,min,max,hypot,atan2,PI}=Math; const R=.115,G=9.8;
const LEN={step:.55,roll:.7,turn:.6,trap:.7,call:.8,head:.6};
export class Board{
 constructor(play){ this.play=play;this.events=[];this.reset() }
 reset(){ const P=this.play,o=P.o||[0,0];this.o=o;this.p=[];this.by={};this.t=0;const add=(k,q,team)=>{const w=this.w(q),b={key:k,id:this.p.length,team,x:w[0],z:w[1],vx:0,vz:0,v:0,yaw:team?PI/2:-PI/2,ph:(this.p.length*.37)%1,act:null,lean:0,near:0,go:null,home:null};this.p.push(b);this.by[k]=b}; for(const k of ['y','a','b','c','k'])if(P[k])add(k,P[k],0); (P.r||[]).forEach((q,i)=>add('r'+(i+1),q,1)); if(P.g)add('g',P.g,1);
  const b=this.ball={x:0,y:R,z:0,vx:0,vy:0,vz:0,owner:null,shot:null,fly:null,last:null};this.ends=null;if(Array.isArray(P.ball)){[b.x,b.z]=this.w(P.ball)}else{b.owner=this.by[P.ball];b.x=b.owner.x+sin(b.owner.yaw)*.42;b.z=b.owner.z+cos(b.owner.yaw)*.42}
  for(const p of this.p)if(p!==b.owner)p.yaw=atan2(b.x-p.x,b.z-p.z);this.steps=null;this.lines=[] }
 w([u,v]){return [-(u+this.o[0]),v+this.o[1]]}
 say(type,o={}){this.events.push({type,...o})}
 busy(p){return p.act&&p.act.type==='strike'}
 run(script){ this.steps=(script||'').split(';').map(s=>s.trim().split(/\s+/).filter(Boolean)).filter(s=>s.length);this.i=-1;this.next() }
 get done(){return !this.steps}
 next(){ this.i++;this.lines=[];if(this.i>=this.steps.length){this.steps=null;for(const p of this.p)p.go=null;return}this.now=this.steps[this.i].map(s=>this.begin(s)).filter(Boolean);this.st=0 }
 begin(s){ let m; const at=q=>q.split(',').map(Number);
  if(/^\.?\d/.test(s))return {k:'wait',t:+s};
  if(m=s.match(/^(\w+):(-?[\d.]+,-?[\d.]+)(!!|!|~)?$/)){const p=this.by[m[1]],q=this.w(at(m[2]));p.go={x:q[0],z:q[1],v:{'!!':6.3,'!':5.2,'~':1.7}[m[3]]||3.5};this.lines.push({p,q,run:1});return {k:'go',p}}
  if(m=s.match(/^(\w+)\?$/)){const p=this.by[m[1]];p.act={type:'look',t:0,len:1.1};this.say('look');return {k:'act',p,a:p.act}}
  if(m=s.match(/^(\w+)\*(\w+)$/)){const p=this.by[m[1]],k=m[2];p.act={type:k==='turn'?'spin':k==='roll'?'trap':k,kind:k,t:0,len:LEN[k],side:1,yaw0:p.yaw};this.say(k==='call'?'call':'skill',{p});return {k:'act',p,a:p.act}}
  if(m=s.match(/^(\w+)=(\w+|\.)$/)){const p=this.by[m[1]];return {k:'take',p,from:m[2]==='.'?null:this.by[m[2]],t:0}}
  if(m=s.match(/^(\w+)(>>|>-|>|\^)(.+)$/)){const p=this.by[m[1]],q=m[3],to=this.by[q]||null,goal=/^G|^H/.test(q)?q:null,loft=m[2]==='^';const spot=to?null:goal?[goal[0]==='G'?-17.5:17.5,(goal[1]==='L'?-1:1)*1.7,.4]:this.w(at(q));
   const f={k:'pass',p,to,spot,goal,loft,v:goal?15:m[2]==='>>'?11.5:m[2]==='>-'?4.2:8,fired:false};const t=to||{x:spot[0],z:spot[1]},yaw=atan2(t.x-p.x,t.z-p.z);
   if(this.play.throw&&p.key==='a'&&loft)p.act={type:'throw',t:0,len:.5,f};else{const foot=angle(p.yaw,yaw)>0?-1:1,style=goal?'laces':loft?'chip':'pass';p.act={type:'strike',style,foot,pow:goal?.8:.45,t:0,face:yaw-foot*.3,shot:goal?{yaw}:null,hit:false,h:.2,f}}this.lines.push({p,q:[t.x,t.z],to});return f}
  throw Error('Bad step '+s) }
 spot(p,a){ const s=a.foot,x=s*.12,left=max(0,CONTACT[a.style]-a.t),z=.40+min(.5,left*mix(2.2,min(4,p.v||0),.35)),c=cos(p.yaw),n=sin(p.yaw);return [p.x+x*c+z*n,p.z-x*n+z*c] }
 fire(p,f){ const b=this.ball;f.fired=true;b.owner=null;b.last=p;const t=f.to||{x:f.spot[0],z:f.spot[1]},d=hypot(t.x-b.x,t.z-b.z);b.fly={...f,t:0,T:f.loft?max(.7,d/8.4):d/f.v,x0:b.x,y0:b.y,z0:b.z,h:f.loft?min(3,.8+d*.16):0};this.say(f.goal?'shot':'pass',{p});const g=f.goal&&f.goal[0]==='G'?this.by.g:f.goal?this.by.k:null;if(g){const dx=f.spot[0]-g.x,dz=f.spot[1]-g.z;g.act={type:'dive',dir:(dx*cos(g.yaw)-dz*sin(g.yaw))<0?-1:1,high:.1,t:-.12,len:1.3}} }
 gain(p){ const b=this.ball,was=b.last;b.owner=p;b.fly=null;b.last=p;this.say(was&&was.team!==p.team?'steal':'trap',{p}) }
 step(dt){ this.t+=dt;const b=this.ball; for(const p of this.p){const a=p.act;if(!a)continue;a.t+=dt;if(a.type==='strike'){const C=CONTACT[a.style];p.yaw+=angle(p.yaw,a.face)*(1-exp(-dt*(a.t<C?17:2)));if(!a.hit&&a.t>=C){a.hit=true;if(b.owner===p)this.fire(p,a.f);else a.f.fired=true}if(a.t>=KICKLEN[a.style])p.act=null}else if(a.type==='throw'){if(!a.hit&&a.t>=.33){a.hit=true;b.y=1.9;this.fire(p,a.f)}if(a.t>=a.len)p.act=null}else if(a.t>=a.len)p.act=null}
  if(this.steps){this.st+=dt;let all=true;for(const s of this.now)if(!this.check(s,dt))all=false;if(all||this.st>7){if(!all)this.say('stuck',{i:this.i});this.next()}}
  for(const p of this.p)this.move(p,dt); for(let i=0;i<this.p.length;i++)for(let j=i+1;j<this.p.length;j++){const a=this.p[i],c=this.p[j],dx=c.x-a.x,dz=c.z-a.z,d=hypot(dx,dz)||.01,m=.56-d;if(m>0){a.x-=dx/d*m*.5;a.z-=dz/d*m*.5;c.x+=dx/d*m*.5;c.z+=dz/d*m*.5}} this.moveBall(dt) }
 check(s,dt){ const b=this.ball; if(s.k==='wait')return this.st>=s.t; if(s.k==='act')return s.p.act!==s.a; if(s.k==='go')return !s.p.go; if(s.k==='pass')return s.fired&&!b.fly;
  if(s.k==='take'){const p=s.p;if(b.owner===p)return true;if(b.fly)return false;const t=s.from||b,d=hypot(b.x-p.x,b.z-p.z);p.go={x:b.x+(t.vx||0)*.15,z:b.z+(t.vz||0)*.15,v:4.8,chase:1};if(d<.62){if(s.from){p.act={type:'poke',t:0,foot:-1,len:.42};if(!s.from.act)s.from.act={type:'stumble',t:0,len:.6}}this.gain(p);p.go=null;return true}return false} return true }
 move(p,dt){ let tx=0,tz=0;const g=p.go,a=p.act,still=a&&['strike','throw','look','trap','call','head','spin','dive'].includes(a.type)&&!(a.type==='head');if(g&&!still){const dx=g.x-p.x,dz=g.z-p.z,d=hypot(dx,dz);if(d<.16&&!g.chase){p.go=null}else{const v=min(g.v,max(.9,d*4.2))*(a&&a.type==='stumble'?.25:1);tx=dx/d*v;tz=dz/d*v}} if(a&&a.type==='strike'){const v=a.t<CONTACT[a.style]?1.6:.7;tx=sin(a.face)*v;tz=cos(a.face)*v}
  const ox=p.vx,oz=p.vz,ex=tx-p.vx,ez=tz-p.vz,e=hypot(ex,ez),m=15*dt;if(e>m){p.vx+=ex/e*m;p.vz+=ez/e*m}else{p.vx=tx;p.vz=tz}p.x+=p.vx*dt;p.z+=p.vz*dt;p.v=hypot(p.vx,p.vz); if(a&&a.type==='spin')p.yaw=a.yaw0+angle(a.yaw0,-PI/2)*ss(0,1,a.t/a.len);else if(!a||a.type!=='strike'){const b=this.ball,y=p.v>.5?atan2(p.vx,p.vz):b.owner===p?p.yaw:atan2(b.x-p.x,b.z-p.z);p.yaw+=angle(p.yaw,y)*(1-exp(-dt*10))} const lat=((p.vx-ox)*cos(p.yaw)-(p.vz-oz)*sin(p.yaw))/max(dt,1e-3);p.lean=mix(p.lean,max(-1,min(1,lat/13)),1-exp(-dt*8)) }
 moveBall(dt){ const b=this.ball,o=b.owner; if(o){ let x,z,y=R;const a=o.act;if(a&&a.type==='strike')[x,z]=this.spot(o,a);else if(a&&a.type==='throw'||this.play.throw&&o.key==='a'){x=o.x+sin(o.yaw)*.15;z=o.z+cos(o.yaw)*.15;y=a?1.9:1.05}else{const r=sat(o.v/5),d=a&&a.kind==='roll'?mix(.42,-.45,ss(.15,.8,a.t/a.len)):a&&a.type==='trap'?.32:.40+.10*r+.28*r*sin(PI*((o.ph*2+.15)%1));x=o.x+sin(o.yaw)*d-cos(o.yaw)*.09;z=o.z+cos(o.yaw)*d+sin(o.yaw)*.09} const k=1-exp(-dt*20),X=mix(b.x,x,k),Z=mix(b.z,z,k);b.vx=(X-b.x)/dt;b.vz=(Z-b.z)/dt;b.vy=0;b.x=X;b.z=Z;b.y=mix(b.y,y,k);return }
  const f=b.fly; if(f){ f.t+=dt;const t=f.to||{x:f.spot[0],z:f.spot[1]}; if(f.loft||f.goal){const k=min(1,f.t/f.T),px=b.x,pz=b.z,ey=f.goal?f.spot[2]:R;b.x=mix(f.x0,t.x,k);b.z=mix(f.z0,t.z,k);b.y=mix(f.y0,ey,k)+4*f.h*k*(1-k);b.vx=(b.x-px)/dt;b.vz=(b.z-pz)/dt;if(k>=1){if(f.goal){b.fly=null;b.vx*=.05;b.vz*=.05;b.y=max(R,b.y);this.ends='goal';this.say('goal',{side:f.goal[0],z:b.z,y:.5})}else if(f.to)this.gain(f.to);else{b.fly=null;b.vx*=.12;b.vz*=.12}}return}
   const dx=t.x-b.x,dz=t.z-b.z,d=hypot(dx,dz),v=f.v*(1-.25*min(1,f.t));if(f.to?d<.5:d<max(.12,v*dt)){if(f.to)this.gain(f.to);else{b.fly=null;b.vx=dx/(d||1)*.8;b.vz=dz/(d||1)*.8}return}b.vx=dx/d*v;b.vz=dz/d*v;b.x+=b.vx*dt;b.z+=b.vz*dt;b.y=R;return }
  b.x+=b.vx*dt;b.z+=b.vz*dt;b.vx*=exp(-dt*2);b.vz*=exp(-dt*2);if(b.y>R){b.vy-=G*dt;b.y+=b.vy*dt;if(b.y<R){b.y=R;b.vy*=-.4}} }
 out(){return abs(this.ball.z)>10.7||abs(this.ball.x)>17.1}
}
const exp=Math.exp;

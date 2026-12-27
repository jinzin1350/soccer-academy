// How the computer players think in the city: look for a free friend, shoot when it is worth it, run where the space is, and defend as a team.
import {W,L,GW,GH,N,R} from '../../../../street-3v3/src/sim.js'; import {FORM} from '../../../../street-3v3/src/real.js';
const {sin,cos,abs,min,max,hypot,atan2,PI,sign,exp}=Math,sat=v=>max(0,min(1,v)),mix=(a,b,k)=>a+(b-a)*k;
export const smart=Base=>class extends Base{
 // a child on another phone, or the child here
 human(p){return !!p.hum||p.id===this.ctl&&!this.auto} iq(p){return p.team?this.wit??.6:this.mateWit??.85}
 // the child is one player among the others: nobody waits for him to go to the ball
 nearest(t,x,z,not){let m=null,d=1e9;for(const p of this.p)if(p.team===t&&!p.gk&&p!==not){const e=hypot(p.x-x,p.z-z);if(this.asking&&this.human(p)&&e>1.5)continue;if(e<d){d=e;m=p}}return m||super.nearest(t,x,z,not)}
 room(x,z,team){let d=9;for(const o of this.p)if(o.team!==team&&!o.gk)d=min(d,hypot(o.x-x,o.z-z));return d}
 // how likely a goal from here is
 xg(x,z,p){const s=this.dir(p),dz=s*L-z,d=hypot(x,dz),c=this.cage;let v=exp(-d/(c?6.4:7.4))*1.25*max(.12,abs(dz)/d);if(d>(c?11:15))return 0;for(const o of this.p)if(o.team!==p.team&&!o.gk&&(o.z-z)*s>.2&&this.lane({x,z},{x:0,z:s*L},o)<.55)v*=.55;return sat(v)}
 // a ball from p to q: does it arrive, and what is it worth?
 option(p,q){const s=this.dir(p),d=hypot(q.x-p.x,q.z-p.z);if(d<1.6)return -9;const m=this.meet(p.x,p.z,q,false);let safe=9;for(const o of this.p)if(o.team!==p.team){const dx=m.x-p.x,dz=m.z-p.z,l=hypot(dx,dz)||1,al=max(0,min(l,((o.x-p.x)*dx+(o.z-p.z)*dz)/l)),off=hypot(o.x-p.x-dx/l*al,o.z-p.z-dz/l*al);safe=min(safe,off-.35-al*.085)}
  const ok=sat((safe+.05)/.85),near=this.room(m.x,m.z,p.team),v=this.xg(m.x,m.z,p)*1.1+max(-.10,min(.32,(m.z-p.z)*s*.026))+min(near,3.2)*.055+(this.cage?0:.02);
  let w=ok*(v+.10)-(1-ok)*.42;if(this.human(q)&&ok>.45){w+=.11;if(q.call>0)w+=.45}if(q===p.from&&p.had<.8)w-=.12;return w}
 // which way to run with the ball
 way(p){const s=this.dir(p),me=this.xg(p.x,p.z,p);let best=null,bs=-1e9;for(let i=0;i<13;i++){const a=(i-6)/6*2.3,x=sin(a),z=cos(a)*s,X=p.x+x*2.4,Z=p.z+z*2.4;if(abs(X)>W-.55||abs(Z)>L-.9)continue;let c=9;for(const o of this.p)if(o.team!==p.team&&!o.gk){const ox=o.x+o.vx*.25-p.x,oz=o.z+o.vz*.25-p.z,al=max(0,min(2.6,ox*x+oz*z));c=min(c,hypot(ox-x*al,oz-z*al)+al*.10)}
   const turn=1-cos(atan2(x,z)-p.yaw);const v=(this.xg(X,Z,p)-me)*2.2+z*s*.30+min(c,1.9)*.62-turn*.16-(abs(X)>W-1.6?.12:0);if(v>bs){bs=v;best=[x,z,c]}}return best||[0,s,1]}
 carry(p,dt){ const A=this.ai[p.team],iq=this.iq(p),s=this.dir(p),dg=hypot(p.x,s*L-p.z),od=this.room(p.x,p.z,p.team);p.had=(p.last===this.ball&&p.had||0)+dt;p.last=this.ball;p.top=5.2*A.sp*(p.burst>0?1.2:1)*.93;
  if((p.wt=(p.wt||0)-dt)<0||!p.way){p.wt=.10+.12*(1-iq);p.way=this.way(p)}const [x,z,c]=p.way;p.mx=x;p.mz=z;if(c<1&&od<1.5)p.top*=.86;
  if(this.busy(p)||(p.think-=dt)>0)return;p.think=mix(.34,.13,iq)*(.7+.6*this.rand());const n=()=>(this.rand()-.5)*(1-iq)*.55;
  const g=this.xg(p.x,p.z,p),face=cos(atan2(-p.x,s*L-p.z)-p.yaw);let shot=g*1.35+(face>.2?.02:-.25)+(dg<4.5?.25:0)+n();if(g<.10)shot=-1;
  let q=null,b=-9;for(const o of this.p)if(o.team===p.team&&o!==p&&!o.gk){const w=this.option(p,o)+n()*.8;if(w>b){b=w;q=o}}
  let run=.20+g*.55+min(c,2)*.13+(p.had<.45?.10:0)-max(0,p.had-2.2)*.10+n()*.5;if(od<1.05)run-=.22;if(!p.team&&this.mateWit)run-=.03;
  if(!this.cage&&this.wide(p,s)&&this.rand()<.30){if(this.cross(p,this.rand()<.35))return}
  if(shot>b&&shot>run){const k=this.p[(1-p.team)*N+N-1],far=-sign(k.x*1.2-p.x*.3||this.rand()-.5)||1,good=this.rand()<mix(.42,.86,iq),tx=good?far*mix(GW*.52,GW-.30,this.rand()):(this.rand()-.5)*GW*2.35,ty=good?mix(.2,GH*.66,this.rand()):mix(.2,GH*1.2,this.rand());if(this.shoot(p,tx,ty,min(.95,mix(.5,.85,this.rand())+dg*.012)))return}
  if(b>run&&q){let hi=false;for(const o of this.p)if(o.team!==p.team&&!o.gk&&this.lane(p,q,o)<.55)hi=hypot(q.x-p.x,q.z-p.z)>4;q.from=p;q.had=0;q.call=0;if(this.passTo(p,q,hi?'high':'low'))return}
  if(od<1.25&&c<.9&&this.rand()<.25+.45*iq)this.skill(p) }
 // without the ball, on a small court: a place where the ball can reach you
 free(p,c,dt){ const s=this.dir(p),i=p.i%3; if((p.sp=(p.sp||0)-dt)<0||!p.spot){p.sp=.30+.25*this.rand();let best=null,bs=-1e9;const back=i===0&&c.i!==0||c.i===0&&i===2;for(let k=0;k<12;k++){const a=k/12*2*PI+this.rand()*.4,r=3.0+this.rand()*3.2,x=c.x+sin(a)*r,z=c.z+cos(a)*r;if(abs(x)>W-.8||abs(z)>L-1.8)continue;let lane=9;for(const o of this.p)if(o.team!==p.team&&!o.gk)lane=min(lane,this.lane(c,{x,z},o));let mate=9;for(const o of this.p)if(o.team===p.team&&o!==p&&!o.gk&&o!==c){const q=o.spot||[o.x,o.z];mate=min(mate,hypot(q[0]-x,q[1]-z))}
    const f=(z-c.z)*s,v=min(lane,1.3)*.9+min(this.room(x,z,p.team),3)*.28+(back?-abs(f+2.2)*.16:min(f,4)*.12)+this.xg(x,z,p)*1.5+min(mate,3.4)*.22-hypot(x-p.x,z-p.z)*.085;if(v>bs){bs=v;best=[x,z]}}p.spot=best||[p.x,p.z]}return p.spot}
 go(p,x,z,k,top){const dx=x-p.x,dz=z-p.z,d=hypot(dx,dz);if(d<.18){p.mx=p.mz=0;return}const q=min(1,d/.8)*k;p.mx=dx/d*q;p.mz=dz/d*q;if(top)p.top=top}
 think(p,dt){ const b=this.ball,own=b.owner;if(p.call>0)p.call-=dt;
  if(own===p&&!(this.set&&this.set.p===p)&&!this.drill){if(p.en!==undefined)this.energy(p,false,dt);return this.carry(p,dt)}
  this.asking=1;super.think(p,dt);const S=!this.set&&!this.busy(p)&&!p.go&&b.target!==p;if(!S){this.asking=0;return}
  const t=own||b,n=this.nearest(p.team,t.x,t.z);this.asking=0;const s=this.dir(p),A=this.ai[p.team],ours=own?own.team===p.team:!!b.target&&b.target.team===p.team,top=5.2*A.sp;
  if(ours){const c=own||b.target;if(this.cage&&c&&c!==p&&!c.gk){const q=this.free(p,c,dt);this.go(p,q[0],q[1],1,top)}return}
  if(!own&&n===p)return;
  if(n===p){ // the one who presses: stand in the way first, then bite
   const gx=-t.x*.10,d=hypot(t.x-p.x,t.z-p.z),side=(t.z-p.z)*s;const X=t.x+(own?own.vx*.24:0)+gx*(d>1.4?.5:0),Z=t.z+(own?own.vz*.24:0)-s*(side<-.1?.9:d>1.5?.65:0);this.go(p,X,Z,1,top*1.03);return}
  if(!this.cage)return;
  // the others: each takes the most dangerous free rival, and stands between him and the goal
  const foes=this.p.filter(o=>o.team!==p.team&&!o.gk&&o!==own).sort((a,c)=>(a.z-c.z)*s),men=this.p.filter(o=>o.team===p.team&&!o.gk&&o!==n&&!this.human(o)),used=new Set;let m=null;for(const f of foes){let q=null,e=1e9;for(const o of men)if(!used.has(o)){const h=hypot(o.x-f.x,o.z-f.z);if(h<e){e=h;q=o}}if(q){used.add(q);if(q===p)m=f}}
  const gz=-s*L;if(m){let x=mix(m.x,0,.16),z=mix(m.z,gz,.17);x+=(t.x-m.x)*.16;z+=(t.z-m.z)*.10;this.go(p,x,z,1,top)}else this.go(p,t.x*.45,mix(t.z,gz,.5),1,top) }
};

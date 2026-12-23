// plays every neighbourhood's game without a screen
import {setCourt,setGoal} from '../../street-3v3/src/sim.js'; setCourt(5.5,9); const {Roam,focus,solid}=await import('../src/roam.js'); const {SPEC,HOODS,STICKERS,PEOPLE,at}=await import('../src/hoods.js'); const {hypot,sin,cos,abs,min,max,atan2,PI}=Math;
for(const [i,[x,z]] of [...STICKERS,...Object.values(PEOPLE).flatMap(p=>[p.ring,[p.x,p.z]]),...HOODS.map(h=>h.stop)].entries()){focus(1e4,0);focus(x,z);const o={x,z};solid(o,.32);if(hypot(o.x-x,o.z-z)>.02)console.log('BLOCKED',i,x,z,'->',o.x.toFixed(1),o.z.toFixed(1))}
for(const [id,sp] of Object.entries(SPEC)){focus(1e4,0);focus(...sp.c||at[id.slice(0,3)].m);for(const q of sp.path||[]){const o={x:q.x,z:q.z};solid(o,.4);if(hypot(o.x-q.x,o.z-q.z)>.02)console.log('GATE BLOCKED',id,q)}if(sp.items)for(const [x,z] of sp.items){const o={x:sp.c[0]+x,z:sp.c[1]+z},p={...o};solid(o,.32);if(hypot(o.x-p.x,o.z-p.z)>.3)console.log('ITEM BLOCKED',id,x,z)}}
const only=process.argv[2]; for(const id of Object.keys(SPEC)){ if(only&&only!==id)continue; const out=[]; for(let k=0;k<5;k++){ let sd=k*7919+13;const r=new Roam(()=>{sd=(sd*16807)%2147483647;return sd/2147483647});for(let i=0;i<k*3+2;i++)r.rand();{const f=PEOPLE[id];if(f){r.hero.x=f.ring[0];r.hero.z=f.ring[1]}}const g=r.start(id);g.wait=1;let t=0,done=null,hold=0;const h=r.hero,b=r.ball;let stuck=0,lx=0,lz=0,side=1,sidet=0; while(!done&&t<170){ let mx=0,mz=0,run=false;const to=(x,z)=>{const d=hypot(x-h.x,z-h.z);if(d>.1){mx=(x-h.x)/d;mz=(z-h.z)/d}return d};
  const gate=q=>{const off=abs((h.x-q.x)*cos(q.a)-(h.z-q.z)*sin(q.a)),al=(h.x-q.x)*sin(q.a)+(h.z-q.z)*cos(q.a),d=off>.7||al>0?-1.6:.9;b.owner===h?to(q.x+sin(q.a)*d,q.z+cos(q.a)*d):to(b.x,b.z)};
  if(g.kind==='gates'||g.kind==='race'){if(g.n<g.path.length)gate(g.path[g.n]);for(const q of g.barrels||[]){if(hypot(q.x-h.x,q.z-h.z)<1.9&&(q.x-h.x)*mx+(q.z-h.z)*mz>0){mx*=.1;mz*=.1}}run=g.kind==='race'}
  if(g.kind==='collect'){const q=g.items.filter(q=>!q.got).sort((a,c)=>hypot(a.x-h.x,a.z-h.z)-hypot(c.x-h.x,c.z-h.z))[0];if(q)b.owner===h?to(q.x,q.z):to(b.x,b.z);if(g.guards.some(p=>hypot(p.x-h.x,p.z-h.z)<1.4))r.skill()}
  if(g.kind==='memory'&&g.mode==='play'&&b.owner===h&&!h.act)r.passTo(h,g.mates[g.seq[g.k]]);
  if(g.kind==='steal'&&!(g.again>0)){const o=b.owner;if(b.target&&!o){to(b.x+b.vx*.35,b.z+b.vz*.35)}else if(o)to(o.x,o.z);run=true}
  if(g.kind==='hold'){let bx=0,bz=0,bs=-9;for(let i=0;i<16;i++){const a=i/16*2*PI,x=h.x+sin(a)*2.2,z=h.z+cos(a)*2.2,o=hypot(x-g.c[0],z-g.c[1]);const s=min(...g.foes.map(f=>hypot(f.x-x,f.z-z)))-max(0,o-5.4)*2;if(s>bs){bs=s;bx=sin(a);bz=cos(a)}}mx=bx;mz=bz;run=true;if(g.foes.some(f=>hypot(f.x-h.x,f.z-h.z)<1.2))r.skill()}
  if(g.kind==='aim'&&b.owner===h&&!h.act&&g.live[0]&&g.gone===0){const p=g.pos(g.live[0]),z=g.zone();r.shoot([z.x,p.y,z.z-p.u],0,.7)}
  if(g.kind==='land'&&b.owner===h&&!h.act&&!g.fired&&t>1.2){const q=g.boats[(10-g.balls)%3],T=1.5;r.shoot([q.x,.3,q.z],0,.5)}
  if(g.kind==='pass'){hold=b.owner===h?hold+1:0;if(hold>30&&!h.act){const f=g.foes[0];r.passTo(h,g.mates.slice().sort((a,c)=>hypot(c.x-f.x,c.z-f.z)-hypot(a.x-f.x,a.z-f.z))[0])}}
  if(g.kind==='pins'&&b.owner===h&&!h.act&&!g.fired&&t>1.2){const u=g.pins.filter(p=>p.up);const q=u[0]||{x:g.c[0],z:g.c[1]};r.shoot([q.x+(r.rand()-.5)*.3,.2,q.z],0,.8)}
  if(g.kind==='deliver'&&!g.over){const q=g.path[g.n];b.owner===h?to(q.x,q.z):to(b.x,b.z);run=r.energy>.4}
  if(g.kind==='paint'){let bk=-1,bd=99;for(let i=0;i<49;i++)if(!g.on[i]){const [x,z]=g.mid(i),d=hypot(x-h.x,z-h.z);if(d<bd){bd=d;bk=i}}if(bk>=0){const [x,z]=g.mid(bk);to(x,z)}}
  if(g.kind==='keepy'&&g.off()>-.05+(r.rand()-.5)*.1)g.tap();
  if(g.kind==='light'&&g.state==='red'&&g.grace<.45)g.tap();if(g.kind==='light'&&g.state!=='red')to(g.c[0],g.c[1]-g.from*(g.L+.5));
  if(g.kind==='saves'&&g.fly&&!g.fly.done&&g.fly.t>.22){const d=g.fly.x-h.x;mx=Math.sign(d)*min(1,abs(d)/.2);if(abs(d)>1&&g.fly.t>g.fly.T-.3)g.dive()}
  if(g.kind==='free'&&b.owner===h&&!h.act&&!g.fired&&t>1){const s=Math.sign(g.goalie.p.x-g.c[0])||1;const hi=r.rand()<.6;r.shoot([g.c[0]+(r.rand()<.5?-1:1)*(1.1+r.rand()*.8),hi?1.75:.5,g.c[1]+9],(r.rand()-.5)*3,.5+r.rand()*.5)}
  if(g.kind==='cross'&&g.spot&&!g.fired){to(g.spot.x,g.spot.z);if(g.off()>-.06+(r.rand()-.5)*.2)g.tap()}
  if(g.kind==='solo'&&!g.fired&&!g.end_){const f=g.foes.filter(f=>f.z>h.z-.5).sort((a,c)=>hypot(a.x-h.x,a.z-h.z)-hypot(c.x-h.x,c.z-h.z))[0];mz=1;mx=f&&hypot(f.x-h.x,f.z-h.z)<3?(h.x>f.x?.8:-.8):(g.c[0]-h.x)*.2;run=true;if(f&&hypot(f.x-h.x,f.z-h.z)<1.5)r.skill();if(h.z>g.c[1]+2&&b.owner===h&&!h.act)r.shoot([g.c[0]+(g.goalie.p.x>g.c[0]?-1:1)*(1.2+r.rand()*.7),.3+r.rand()*1.2,g.c[1]+9],0,.8)}
  if(['deliver','paint'].includes(g.kind)&&(g.guards||g.foes).some(p=>hypot(p.x-h.x,p.z-h.z)<1.4))r.skill();
  // walk round things
  if(sidet>0){sidet-=1/60;[mx,mz]=[mx*.3+mz*side,mz*.3-mx*side]}else if(hypot(mx,mz)>.5&&t>1.5){if(hypot(h.x-lx,h.z-lz)<.012)stuck++;else stuck=0;if(stuck>12){sidet=.5;side=-side;stuck=0}}lx=h.x;lz=h.z;
  r.step(1/60,{mx,mz,run});t+=1/60;for(const e of r.events)if(e.type==='done')done=e;r.events.length=0;if(!isFinite(h.x+b.x)){console.log('NaN',id);break} } out.push(done?done.score.toFixed(done.score%1?1:0)+'/'+done.stars:'timeout n='+g.n) } console.log(id,g0(id),out.join('  ')) } function g0(id){return SPEC[id].type}

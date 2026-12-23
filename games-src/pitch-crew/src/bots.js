// A player that knows how to play every mission. It shows a new child the first seconds of each game, and it tests the games.
const {hypot,sin,cos,abs,min,max,atan2,PI}=Math;
export function makeBot(r,g,rnd=Math.random,calm=false){ const h=r.hero,b=r.ball;let t=0,hold=0,stuck=0,lx=0,lz=0,side=1,sidet=0,mx=0,mz=0,run=false,did=null;
 const kick=(...a)=>{did='shoot';r.shoot(...a)},trick=()=>{if(!(h.skillCool>0)&&!h.act)did='skill';r.skill()},ball=(...a)=>{did='pass';r.passTo(...a)},tap=()=>{did='shoot';g.tap()},dive=()=>{did='shoot';g.dive()};
 return function(){ did=null;
  mx=mz=0;run=false;const to=(x,z)=>{const d=hypot(x-h.x,z-h.z);if(d>.1){mx=(x-h.x)/d;mz=(z-h.z)/d}return d};
  const gate=q=>{const off=abs((h.x-q.x)*cos(q.a)-(h.z-q.z)*sin(q.a)),al=(h.x-q.x)*sin(q.a)+(h.z-q.z)*cos(q.a),d=off>.7||al>0?-1.6:.9;b.owner===h?to(q.x+sin(q.a)*d,q.z+cos(q.a)*d):to(b.x,b.z)};
  if(g.kind==='gates'||g.kind==='race'){if(g.n<g.path.length)gate(g.path[g.n]);for(const q of g.barrels||[]){if(hypot(q.x-h.x,q.z-h.z)<1.9&&(q.x-h.x)*mx+(q.z-h.z)*mz>0){mx*=.1;mz*=.1}}run=g.kind==='race'}
  if(g.kind==='collect'){const q=g.items.filter(q=>!q.got).sort((a,c)=>hypot(a.x-h.x,a.z-h.z)-hypot(c.x-h.x,c.z-h.z))[0];if(q)b.owner===h?to(q.x,q.z):to(b.x,b.z);if(g.guards.some(p=>hypot(p.x-h.x,p.z-h.z)<1.4))trick()}
  if(g.kind==='memory'&&g.mode==='play'&&b.owner===h&&!h.act)ball(h,g.mates[g.seq[g.k]]);
  if(g.kind==='steal'&&!(g.again>0)){const o=b.owner;if(b.target&&!o){to(b.x+b.vx*.35,b.z+b.vz*.35)}else if(o)to(o.x,o.z);run=true}
  if(g.kind==='hold'){let bx=0,bz=0,bs=-9;for(let i=0;i<16;i++){const a=i/16*2*PI,x=h.x+sin(a)*2.2,z=h.z+cos(a)*2.2,o=hypot(x-g.c[0],z-g.c[1]);const s=min(...g.foes.map(f=>hypot(f.x-x,f.z-z)))-max(0,o-5.4)*2;if(s>bs){bs=s;bx=sin(a);bz=cos(a)}}mx=bx;mz=bz;run=true;if(g.foes.some(f=>hypot(f.x-h.x,f.z-h.z)<1.2))trick()}
  if(g.kind==='aim'&&b.owner===h&&!h.act&&g.live[0]&&g.gone===0){const p=g.pos(g.live[0]),z=g.zone();kick([z.x,p.y,z.z-p.u],0,.7)}
  if(g.kind==='land'&&b.owner===h&&!h.act&&!g.fired&&t>1.2){const q=g.boats[(10-g.balls)%3],T=1.5;kick([q.x,.3,q.z],0,.5)}
  if(g.kind==='pass'){hold=b.owner===h?hold+1:0;if(hold>30&&!h.act){const f=g.foes[0];ball(h,g.mates.slice().sort((a,c)=>hypot(c.x-f.x,c.z-f.z)-hypot(a.x-f.x,a.z-f.z))[0])}}
  if(g.kind==='pins'&&b.owner===h&&!h.act&&!g.fired&&t>1.2){const u=g.pins.filter(p=>p.up);const q=u[0]||{x:g.c[0],z:g.c[1]};kick([q.x+(rnd()-.5)*.3,.2,q.z],0,.8)}
  if(g.kind==='deliver'&&!g.over){const q=g.path[g.n];b.owner===h?to(q.x,q.z):to(b.x,b.z);run=r.energy>.4}
  if(g.kind==='paint'){let bk=-1,bd=99;for(let i=0;i<49;i++)if(!g.on[i]){const [x,z]=g.mid(i),d=hypot(x-h.x,z-h.z);if(d<bd){bd=d;bk=i}}if(bk>=0){const [x,z]=g.mid(bk);to(x,z)}}
  if(g.kind==='keepy'&&g.off()>-.05+(rnd()-.5)*.1)tap();
  if(g.kind==='light'&&g.state==='red'&&g.grace<.45)tap();if(g.kind==='light'&&g.state!=='red')to(g.c[0],g.c[1]-g.from*(g.L+.5));
  if(g.kind==='saves'&&g.fly&&!g.fly.done&&g.fly.t>.22){const d=g.fly.x-h.x;mx=Math.sign(d)*min(1,abs(d)/.2);if(abs(d)>1&&g.fly.t>g.fly.T-.3)dive()}
  if(g.kind==='free'&&b.owner===h&&!h.act&&!g.fired&&t>1){const s=Math.sign(g.goalie.p.x-g.c[0])||1;const hi=rnd()<.6;kick([g.c[0]+(rnd()<.5?-1:1)*(1.1+rnd()*.8),hi?1.75:.5,g.c[1]+9],(rnd()-.5)*3,.5+rnd()*.5)}
  if(g.kind==='cross'&&g.spot&&!g.fired){to(g.spot.x,g.spot.z);if(g.off()>-.06+(rnd()-.5)*.2)tap()}
  if(g.kind==='solo'&&!g.fired&&!g.end_){const f=g.foes.filter(f=>f.z>h.z-.5).sort((a,c)=>hypot(a.x-h.x,a.z-h.z)-hypot(c.x-h.x,c.z-h.z))[0];mz=1;mx=f&&hypot(f.x-h.x,f.z-h.z)<3?(h.x>f.x?.8:-.8):(g.c[0]-h.x)*.2;run=true;if(f&&hypot(f.x-h.x,f.z-h.z)<1.5)trick();if(h.z>g.c[1]+2&&b.owner===h&&!h.act)kick([g.c[0]+(g.goalie.p.x>g.c[0]?-1:1)*(1.2+rnd()*.7),.3+rnd()*1.2,g.c[1]+9],0,.8)}
  if(['deliver','paint'].includes(g.kind)&&(g.guards||g.foes).some(p=>hypot(p.x-h.x,p.z-h.z)<1.4))trick();
  // walk round things
  if(sidet>0){sidet-=1/60;[mx,mz]=[mx*.3+mz*side,mz*.3-mx*side]}else if(hypot(mx,mz)>.5&&t>1.5){if(hypot(h.x-lx,h.z-lz)<.012)stuck++;else stuck=0;if(stuck>12){sidet=.5;side=-side;stuck=0}}lx=h.x;lz=h.z;
  t+=1/60;return {mx,mz,run:run&&!calm,did,sx:0,sy:0} } }

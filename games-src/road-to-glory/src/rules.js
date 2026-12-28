import * as P from './physics.js';
import {level,classic,men,groups,finals,week,weekly,LEVEL_COUNT,PASS,easeOf} from './levels.js';
// Super shots belong to everybody, but they need power. A round starts with one bar of three. A kick of your own
// fills one, a goal of your own two, a super shot costs one, two or three. So there is always something to decide:
// a small one now or the big one later, and whoever misses is on the way to a super shot.
export const FULL=3,START=1,COST=[0,1,2,2,1,2,3];
export const powerAfter=(e,s,goal)=>s?e-COST[s]:Math.min(FULL,e+(goal?2:1));
// The number in a kick is the shot's id.
export const SHOTS=[['Classic','#ffffff','Your own kick'],['Banana','#ffe23d','Bends right around the wall'],['Rocket','#ff7a1c','So fast that the keeper is late'],['Dipper','#3fe0ff','Over the wall, then it falls'],['Ghost','#c08bff','It wobbles and fools the keeper'],['Wall Breaker','#ff3d5c','Blasts a hole in the wall'],['Legend','#ffc21a','Rocket and Wall Breaker in one']];
export const catalog={
 Boots:[['Rookie',0,'#ffffff','Your first pair.'],['Fire Boots',300,'#ff481b','Power +2. Also a coach reward for Shooting 4.'],['Ice Boots',500,'#75f4ff','Curve +2.'],['Lightning',800,'#cbff20','Power +2, Curve +2.'],['Gold Boots',2000,'#ffb507','Power +4, Curve +4.']],
 Balls:[['Classic',0,'#ffffff'],['Dragon',220,'#39fc89'],['Galaxy',400,'#bc79ff'],['Lava',550,'#ff572c'],['Frozen',600,'#6efffe'],['Rainbow',850,'#ff71ca'],['Coach Star',-1,'#ffdc42','Ball Control 5/5']],
 Kits:[['Blue Wave',0,'#285eff'],['Maple',150,'#ef243e'],['Midnight',250,'#19213b'],['Sunburst',400,'#ff9312'],['Academy',-1,'#12ce9b','Passing 4/5']],
 Moves:[['Victory',0],['Backflip',350],['Knee Slide',240],['Robot',320],['Superhero',450],['Signature',700]],
 Hair:[['Brown',0,'#4e2b1a'],['Black',0,'#151526'],['Gold',0,'#de9425'],['Pink',70,'#ff428c'],['Blue',70,'#1e78ff']],
 Skin:['#ffdab9','#e3a879','#b57648','#955634','#613517','#462510'].map((v,i)=>['Tone '+(i+1),0,v]),
 Gloves:[['Bare',0],['Arctic',80,'#eaffff'],['Volt',110,'#d2ff11']],
 Bands:[['Off',0],['Sky',60,'#54ecff'],['Red',60,'#ff3344'],['Gold',120,'#ffcc23']],
 Skills:[['Precision',180,null,'Full flight guide'],['Curve Master',250,null,'Bend with a smaller swipe'],['Power Shot',200,null,'Power +3 on every kick'],['Focus',300,null,'Extra slow motion'],['Goal Vision',200,null,'See an open corner']]
};
export const BOOTS=[[0,0],[2,0],[0,2],[2,2],[4,4]]; // power and curve
// what the player's things add to a swipe: metres a second and a share of extra bend
export const gear=k=>({speed:BOOTS[k.Boots||0][0]*.6+(k.skill2?1.8:0),curve:1+BOOTS[k.Boots||0][1]*.07+(k.skill1?.32:0)});
export const TOP=36,BEND=78;
export const rush=[0,8,15,25,35];
export const fresh=()=>({v:2,rush:0,walls:[],coins:0,xp:0,goals:0,unlocked:1,stars:[],owned:[],kit:{Skin:1},age:'U10',number:10,tag:'ACE',foot:1,bonus:[],cup:{},rev:0});
export function owns(p,c,i){return catalog[c][i][1]===0||p.owned.includes(c+i)}
// what the finger points at: the goal line, or a line through a friend (or through the goal mouth, seen from the corner flag).
// to() and back() turn the pitch so that this line lies where the goal line normally is
export function aimOf(L){
 if(!L.mate&&!L.swing)return {x:0,z:0,cx:1,cz:0,to:(x,z)=>[x,z],back:v=>v};
 const ax=L.mate?L.mate.x:0,az=L.mate?L.mate.z:0,l=Math.hypot(L.ball[0]-ax,L.ball[2]-az),zx=(L.ball[0]-ax)/l,zz=(L.ball[2]-az)/l;
 return {x:ax,z:az,cx:zz,cz:-zx,to:(x,z)=>[(x-ax)*zz-(z-az)*zx,(x-ax)*zx+(z-az)*zz],back:v=>[v[0]*zz+v[2]*zx,v[1],-v[0]*zx+v[2]*zz]};
}
export const world=(L,at=0)=>({wall:men(L),sheet:L.sheet,ring:L.ring,mate:L.mate&&{...L.mate,y:1.86},at,g:L.grav,wind:L.wind});
export function goalie(L,shot){const k=P.makeKeeper(P.keeperSpot(L.ball,L.wallSide),shot?fooled(L.keeper,shot):L.keeper);
 if(L.shift)k.x0=k.bx=L.shift; if(L.out){k.z=L.out;k.x0=k.bx=L.ball[0]*L.out/L.ball[2]} if(L.near)k.z=.3; if(L.mate||L.swing)k.x0=k.bx=L.mate?Math.sign(L.ball[0])*.7:0; return k}
// one kick, ready to be played: the ball on its way and everything it can meet
export function stage(L,shot,alone){const b=P.makeBall(L.ball);b.g=L.grav;b.wind=L.wind;b.v=[...shot.v];b.w=[...shot.w];b.knuckle=shot.knuckle;b.blast=shot.blast;
 return P.makeShot(b,{...world(L,shot.at),keeper:alone||L.empty?null:goalie(L,shot)})}
export function intent(L,a){
 let [x,y,speed,wy,top,s=0,at=0]=a;
 if(!a.every(Number.isFinite)||a.length<5||a.length>7||at<0||at>60||s&&(L.mate||L.swing)||!Number.isInteger(s)||s<0||s>6||Math.abs(x)>9||y<.1||y>4.4||speed<16||speed>TOP||Math.abs(wy)>BEND||top<0||top>1)throw Error('Invalid swipe');
 let spin=28*top,knuckle=null;const blast=s>4,A=aimOf(L),[bx,bz]=A.to(L.ball[0],L.ball[2]),dx=x-bx,dz=-bz,far=Math.hypot(dx,dz);
 const kick=()=>{const f=spin/far,w=[dz*f,wy,-dx*f];return {v:A.back(P.solve([bx,L.ball[1],bz],{x,y},speed,w,knuckle,L.grav)),w:A.back(w)}};
 let k=null;
 if(s){
  y=Math.min(y,2.2);x=Math.max(-3.4,Math.min(3.4,x)); // a super shot is never wasted over the bar
  const y0=y;
  // would it go in past this wall if nobody kept goal? Each shot tries its own ways until one does
  const lands=()=>{k=kick();const S=stage(L,{...k,knuckle,blast,s,at},true);for(let i=0;i<900&&!S.result;i++)P.step(S,1/240);return !!S.result&&S.result.kind==='goal'&&!S.flags.post&&(blast||!S.flags.wall)};
  const own=wy,bend=Math.abs(own)<8?-L.wallSide:Math.sign(own),hard=speed;
  const ways=s===1?[78,92,106,-78,-92,-106,62,-62].map(b=>[Math.max(24,Math.min(29,hard)),b*bend,0]):
   s===2?[[43,own*.4,0],[43,45*bend,0],[43,-45*bend,0],[38,0,40],[34,0,52],[31,0,50]]:
   s===3?[[31,own*.3,44],[29,own*.3,44],[27,own*.3,44],[29,0,58],[27,0,58],[25,0,40],[24,0,30]]:
   s===4?[[Math.max(28,hard),own*.3,0],[30,40*bend,0],[30,-40*bend,0],[27,0,40],[25,0,34]]:
   s===5?[[Math.max(30,hard),own,0]]:[[44,own*.4,0]];
  if(s===4)knuckle={ax:26,ay:9,fx:13,fy:9,px:x>0?0:Math.PI,py:1};
  find:for(const h of [y0,1,1.6])for(const [v,b,f] of ways){y=h;speed=v;wy=b;spin=f;if(lands())break find}
 }
 k=kick();
 return {...k,knuckle,blast,speed,wy,top,target:{x,y},a,s,at};
}
// what each super shot does to the keeper: he sees it late, reads less of it, or simply has no time
const FOOL={1:{react:.07,read:.45,quick:.85},2:{react:.09,read:1,quick:.8},3:{react:.08,read:.6,quick:.85},4:{react:.13,read:.2,quick:.9},5:{react:.13,read:1,quick:.85},6:{react:.14,read:1,quick:.75}};
export const fooled=(k,shot)=>{const f=FOOL[shot.s];return f?{...k,react:k.react+f.react,read:k.read*f.read,track:k.track*f.read,quick:k.quick*f.quick}:k};
export function simulate(L,a,record){
 const shot=intent(L,a),S=stage(L,shot),b=S.b,wall=S.world.wall,K=S.world.keeper||goalie(L);
 let above=false,under=false,after=0;
 for(let i=0;i<1900;i++){
   P.step(S,1/240);
   if(!S.flags.wall)for(const m of wall){const [x,z,y]=P.manAt(m,shot.at+S.time,S.time);if(Math.hypot(x-b.p[0],z-b.p[2])<.38){if(b.p[1]>(m.h||1.85)+y)above=true;else if(y>.1)under=true}}
   if(record&&i%4===0)record(b,K);
   if(S.result&&(!record||after++>=130))break;
 }
 if(!S.result)throw Error('Incomplete shot');
 const c=S.result.cross,goal=S.result.kind==='goal',F=S.flags,W=S.result.wall;
 // what a kick is worth: 100 for the goal, and more for everything that was good about it
 const parts=[],add=(t,n=50)=>parts.push([t,n]),corner=goal&&Math.abs(c.x)>2.52&&(c.y>1.55||c.y<.6);
 if(goal){
   add('Goal',100);
   if(corner)add('Corner');
   if(Math.abs(shot.wy)>27&&!shot.s)add('Bend');
   if(L.sheet)add('Through the hole',L.sheet.length<2?100:50);
   if(L.long)add('Long shot'); if(L.out&&K&&!F.keeper)add('Chip'); if(F.ring)add('Through the hoop'); if(F.head)add('Header'); if(L.swing)add('From the corner flag',100);
   if(above&&!W)add('Over the wall'); if(under&&!W)add('Under the wall');
   if(!shot.s&&!L.empty)add('No super shot');
 }
 return {parts,points:parts.reduce((t,x)=>t+x[1],0),label:goal?(parts.slice(1).sort((a,b)=>b[1]-a[1])[0]||parts[0])[0]:S.result.kind,goal,shot,kind:S.result.kind,corner};
}
// goals one after the other: the second gives 50 more, the third 100 more
export const COMBO=n=>50*Math.min(2,n);
export const coinsOf=score=>Math.round(score/5);
// what was bought before super shots were free comes back as coins
const PAID=[0,250,900,400,600,750,2000];
export function renew(p){
 if(p.v===2)return 0;p.v=2;let back=0;
 for(let i=1;i<7;i++)if(p.owned.includes('Shots'+i))back+=PAID[i];
 if(p.owned.includes('Skills5'))back+=600;
 p.owned=p.owned.filter(x=>!/^Shots|^Skills5$/.test(x));delete p.kit.skill5;p.coins+=back;
 if(p.cup&&p.cup.best)p.cup={};   // points are counted in a new way
 return back;
}
export function apply(p,cmd){
 const {c,i}=cmd;
 if(cmd.type==='item'){
  if(!Object.hasOwn(catalog,c)||!Number.isInteger(i)||!catalog[c][i])throw Error('Unknown item');
  if(!owns(p,c,i)){
   const cost=catalog[c][i][1];if(cost<0||p.coins<cost)throw Error('Locked item');
   p.coins-=cost;p.owned.push(c+i);
  }
  if(c==='Skills')p.kit['skill'+i]=!p.kit['skill'+i];else p.kit[c]=i;
 }else if(cmd.type==='profile'){
  if(!groups.includes(cmd.age)||![-1,1].includes(cmd.foot)||!Number.isInteger(cmd.number)||cmd.number<1||cmd.number>99||typeof cmd.tag!=='string'||!/^[A-Z0-9]{1,8}$/.test(cmd.tag))throw Error('Check player settings');
  for(const k of ['age','foot','number','tag'])p[k]=cmd[k];
 }else if(cmd.type==='round'){
  const cup=cmd.mode==='cup',fast=cmd.mode==='rush',w=week();
  if(!['cup','career','rush'].includes(cmd.mode)||!Number.isInteger(i)||i<0||(fast?(!rush.includes(i)||rush.indexOf(i)>(p.rush||0)):i>=Math.min(LEVEL_COUNT,p.unlocked))||!Array.isArray(cmd.shots)||cmd.shots.length!==3||cup&&cmd.week!==w)throw Error('Round unavailable');
  let score=0,goals=0,miss=0,row=0,power=START;const ease=easeOf(p,i);
  cmd.shots.forEach((a,k)=>{
   if(a[5]&&!(COST[a[5]]<=power))throw Error('Not enough power');
   if(cup&&a[2]>31.51)throw Error('No boosts in the cup');
   const L=cup||fast?classic(cup?weekly(w,k):i,p.age,cup,miss):level(i,p.age,false,miss,k,ease);
   const res=simulate(L,a);
   power=powerAfter(power,a[5],res.goal);if(res.goal){goals++;score+=res.points+COMBO(row++);miss=0}else{miss++;row=0}
  });
  if(cup){
   if(p.cup.week!==w)p.cup={week:w,age:p.age,best:0,v:2};
   p.cup.best=Math.max(p.cup.best,score);
  }else{
   let coins=coinsOf(score)+(goals===3?50:0);
   if(fast){const r=rush.indexOf(i);p.walls=p.walls||[];p.walls[r]=Math.max(p.walls[r]||0,goals);if(goals)p.rush=Math.max(p.rush||0,r+1)}else{
   const before=p.stars[i]||0,open=p.unlocked>i+1;if(goals>=PASS&&before<PASS&&!open&&finals.includes(i+1))coins+=500;
   p.stars[i]=Math.max(p.stars[i]||0,goals);p.pts=p.pts||[];p.pts[i]=Math.max(p.pts[i]||0,score);
   if(goals>=PASS)p.unlocked=Math.min(LEVEL_COUNT,Math.max(p.unlocked,i+2));
   // rounds that did not pass, so the level can help; forgotten once it is passed
   p.tries=p.tries||{};if(p.stars[i]>=PASS)delete p.tries[i];else p.tries[i]=Math.min(9,(p.tries[i]||0)+1);
   }
   p.goals+=goals;p.coins+=coins;p.xp+=goals*30+10;
   return {score,goals,coins};
  }
  return {score,goals,coins:0};
 }else throw Error('Unsupported action');
}
export function coach(p,grades,completed=false){
 const best={},news=[];let improved=0;
 for(const [name,history] of Object.entries(grades||{})){
  if(!Array.isArray(history))continue;
  const used=new Set();
  const vals=history.filter((g,i)=>{
   if(!g||!Number.isInteger(+g.lvl)||g.lvl<1||g.lvl>5)return false;
   const id=g.session_id??g.t??i;if(used.has(id))return false;used.add(id);return true;
  }).sort((a,b)=>String(a.d||'').localeCompare(String(b.d||''))||String(a.t||'').localeCompare(String(b.t||''),'en',{numeric:true})).map(g=>+g.lvl);
  best[name]=Math.max(0,...vals);
  if(vals.some(n=>n>vals[0]))improved++;
 }
 for(const [ok,c,i] of [[best.shooting>=4,'Boots',1],[best.control>=5,'Balls',6],[best.passing>=4,'Kits',4],[best.focus>=5,'Skills',3]]){
  if(ok&&!p.bonus.includes(c+i)){
   p.bonus.push(c+i);
   if(!owns(p,c,i)){p.owned.push(c+i);news.push(catalog[c][i][0])}
  }
 }
 if(improved>=3&&!p.bonus.includes('growth')){p.bonus.push('growth');p.coins+=300;news.push('300 coins')}
 if(completed&&!p.bonus.includes('academy')){p.bonus.push('academy');news.push('Academy trophy')}
 return news;
}

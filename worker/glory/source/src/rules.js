import * as P from './physics.js';
import {level,groups,finals,week,weekly} from './levels.js';
export const catalog={
 // super shots: picked before a kick, one a round (two with Extra Charge). The number is the shot's id
 Shots:[['Classic',0,'#ffffff','Your own swipe. Always ready.'],['Banana',250,'#ffe23d','A huge bend. Goes right around the wall.'],['Rocket',900,'#ff7a1c','So fast the keeper is late.'],['Dipper',400,'#3fe0ff','Up over the wall, then it drops like a stone.'],['Ghost',600,'#c08bff','It wobbles in the air and fools the keeper.'],['Wall Breaker',750,'#ff3d5c','Blasts a hole through the wall!'],['Legend',2000,'#ffc21a','Rocket speed that breaks the wall too.']],
 Boots:[['Rookie',0,'#ffffff','Your first pair.'],['Fire Boots',300,'#ff481b','Power +2. Also a coach reward for Shooting 4.'],['Ice Boots',500,'#75f4ff','Curve +2.'],['Lightning',800,'#cbff20','Power +2, Curve +2.'],['Gold Boots',2000,'#ffb507','Power +4, Curve +4.']],
 Balls:[['Classic',0,'#ffffff'],['Dragon',220,'#39fc89'],['Galaxy',400,'#bc79ff'],['Lava',550,'#ff572c'],['Frozen',600,'#6efffe'],['Rainbow',850,'#ff71ca'],['Coach Star',-1,'#ffdc42','Ball Control 5/5']],
 Kits:[['Blue Wave',0,'#285eff'],['Maple',150,'#ef243e'],['Midnight',250,'#19213b'],['Sunburst',400,'#ff9312'],['Academy',-1,'#12ce9b','Passing 4/5']],
 Moves:[['Victory',0],['Backflip',350],['Knee Slide',240],['Robot',320],['Superhero',450],['Signature',700]],
 Hair:[['Brown',0,'#4e2b1a'],['Black',0,'#151526'],['Gold',0,'#de9425'],['Pink',70,'#ff428c'],['Blue',70,'#1e78ff']],
 Skin:['#ffdab9','#e3a879','#b57648','#955634','#613517','#462510'].map((v,i)=>['Tone '+(i+1),0,v]),
 Gloves:[['Bare',0],['Arctic',80,'#eaffff'],['Volt',110,'#d2ff11']],
 Bands:[['Off',0],['Sky',60,'#54ecff'],['Red',60,'#ff3344'],['Gold',120,'#ffcc23']],
 Skills:[['Precision',180,null,'Full flight guide'],['Curve Master',250,null,'Bend with a smaller swipe'],['Power Shot',200,null,'Power +3 on every kick'],['Focus',300,null,'Extra slow motion'],['Goal Vision',200,null,'See an open corner'],['Extra Charge',600,null,'Two super shots every round']]
};
export const BOOTS=[[0,0],[2,0],[0,2],[2,2],[4,4]]; // power and curve
export const charges=p=>p.owned.includes('Skills5')?2:1;
// what the player's things add to a swipe: metres a second and a share of extra bend
export const gear=k=>({speed:BOOTS[k.Boots||0][0]*.6+(k.skill2?1.8:0),curve:1+BOOTS[k.Boots||0][1]*.07+(k.skill1?.32:0)});
export const TOP=36,BEND=78;
export const rush=[0,8,15,25,35];
export const fresh=()=>({rush:0,walls:[],coins:0,xp:0,goals:0,unlocked:1,stars:[],owned:[],kit:{Skin:1},age:'U10',number:10,tag:'ACE',foot:1,bonus:[],cup:{},rev:0});
export function owns(p,c,i){return catalog[c][i][1]===0||p.owned.includes(c+i)}
export function intent(L,a){
 let [x,y,speed,wy,top,s=0]=a;
 if(!a.every(Number.isFinite)||a.length<5||a.length>6||!Number.isInteger(s)||s<0||s>6||Math.abs(x)>9||y<.1||y>4.4||speed<16||speed>TOP||Math.abs(wy)>BEND||top<0||top>1)throw Error('Invalid swipe');
 let spin=28*top,knuckle=null;const blast=s>4,dx=x-L.ball[0],dz=-L.ball[2],far=Math.hypot(dx,dz);
 const kick=()=>{const f=spin/far,w=[dz*f,wy,-dx*f];return {v:P.solve(L.ball,{x,y},speed,w,knuckle),w}};
 let k=null;
 if(s){
  y=Math.min(y,2.2);x=Math.max(-3.4,Math.min(3.4,x)); // a super shot is never wasted over the bar
  const wall=P.layWall(L.ball,L.wallCount,L.wallDist,L.wallSide).players,y0=y;
  // would it go in past this wall if nobody kept goal? Each shot tries its own ways until one does
  const lands=()=>{k=kick();const b=P.makeBall(L.ball);b.v=[...k.v];b.w=[...k.w];b.knuckle=knuckle;b.blast=blast;const S=P.makeShot(b,{wall,keeper:null});for(let i=0;i<900&&!S.result;i++)P.step(S,1/240);return !!S.result&&S.result.kind==='goal'&&!S.flags.post&&(blast||!S.flags.wall)};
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
 return {...k,knuckle,blast,speed,wy,top,target:{x,y},a,s};
}
// what each super shot does to the keeper: he sees it late, reads less of it, or simply has no time
const FOOL={1:{react:.07,read:.45,quick:.85},2:{react:.09,read:1,quick:.8},3:{react:.08,read:.6,quick:.85},4:{react:.13,read:.2,quick:.9},5:{react:.13,read:1,quick:.85},6:{react:.14,read:1,quick:.75}};
export const fooled=(k,shot)=>{const f=FOOL[shot.s];return f?{...k,react:k.react+f.react,read:k.read*f.read,track:k.track*f.read,quick:k.quick*f.quick}:k};
export function simulate(L,a,record){
 const shot=intent(L,a),b=P.makeBall(L.ball),wall=P.layWall(L.ball,L.wallCount,L.wallDist,L.wallSide).players;
 const K=P.makeKeeper(P.keeperSpot(L.ball,L.wallSide),fooled(L.keeper,shot));
 const S=P.makeShot(b,{wall,keeper:L.empty?null:K});b.v=[...shot.v];b.w=[...shot.w];b.knuckle=shot.knuckle;b.blast=shot.blast;
 let above=false,after=0;
 for(let i=0;i<1500;i++){
   P.step(S,1/240);
   if(!S.flags.wall&&b.p[1]>1.88&&wall.some(m=>Math.hypot(m.x-b.p[0],m.z-b.p[2])<.38))above=true;
   if(record&&i%4===0)record(b,K);
   if(S.result&&(!record||after++>=130))break;
 }
 if(!S.result)throw Error('Incomplete shot');
 const c=S.result.cross,goal=S.result.kind==='goal';
 let points=goal?20:0,label=goal?'Goal':S.result.kind;
 if(goal){
   if(Math.abs(c.x)>2.52&&(c.y>1.55||c.y<.6)){points=35;label='Corner'}
   if(Math.abs(shot.wy)>27){points=40;label='Curl'}
   if(above&&!S.result.wall){points=50;label='Over the wall'}
   if(shot.s){points=Math.max(points,40);label=catalog.Shots[shot.s][0]}
   if(L.n===7&&Math.hypot(c.x+2.5,c.y-1.61)<.66){points+=25;label='Bullseye'}
 }
 return {points,label,goal,shot};
}
export function apply(p,cmd){
 const {c,i}=cmd;
 if(cmd.type==='item'){
  if(!Object.hasOwn(catalog,c)||!Number.isInteger(i)||!catalog[c][i])throw Error('Unknown item');
  if(!owns(p,c,i)){
   const cost=catalog[c][i][1];if(cost<0||p.coins<cost)throw Error('Locked item');
   p.coins-=cost;p.owned.push(c+i);
  }
  if(c==='Skills')p.kit['skill'+i]=!p.kit['skill'+i];else if(c!=='Shots')p.kit[c]=i;
 }else if(cmd.type==='profile'){
  if(!groups.includes(cmd.age)||![-1,1].includes(cmd.foot)||!Number.isInteger(cmd.number)||cmd.number<1||cmd.number>99||typeof cmd.tag!=='string'||!/^[A-Z0-9]{1,8}$/.test(cmd.tag))throw Error('Check player settings');
  for(const k of ['age','foot','number','tag'])p[k]=cmd[k];
 }else if(cmd.type==='round'){
  const cup=cmd.mode==='cup',fast=cmd.mode==='rush',w=week();
  if(!['cup','career','rush'].includes(cmd.mode)||!Number.isInteger(i)||i<0||(fast?(!rush.includes(i)||rush.indexOf(i)>(p.rush||0)):i>=p.unlocked)||!Array.isArray(cmd.shots)||cmd.shots.length!==3||cup&&cmd.week!==w)throw Error('Round unavailable');
  let score=0,goals=0,miss=0,supers=0;
  cmd.shots.forEach((a,k)=>{
   if(a[5]&&(cup||!owns(p,'Shots',a[5])||++supers>charges(p)))throw Error('No charge left');
   if(cup&&a[2]>31.51)throw Error('No boosts in the cup');
   const L=level(cup?weekly(w,k):i,p.age,cup,miss);
   const res=simulate(L,a);
   if(res.goal){goals++;score+=res.points;miss=0}else miss++;
  });
  if(cup){
   if(p.cup.week!==w)p.cup={week:w,age:p.age,best:0};
   p.cup.best=Math.max(p.cup.best,score);
  }else{
   if(goals===3)score+=75;
   if(fast){const r=rush.indexOf(i);p.walls=p.walls||[];p.walls[r]=Math.max(p.walls[r]||0,goals);if(goals)p.rush=Math.max(p.rush||0,r+1)}else{
   if(goals&&!p.stars[i]&&finals.includes(i+1))score+=i===2?500:700;
   p.stars[i]=Math.max(p.stars[i]||0,goals);
   if(goals)p.unlocked=Math.min(50,Math.max(p.unlocked,i+2));
   }
   p.goals+=goals;p.coins+=score;p.xp+=goals*30+10;
  }
  return {score,goals};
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

import * as P from './physics.js';
import {level,groups,finals,week,weekly} from './levels.js';
export const catalog={
 Boots:[['Rookie',0,'#ffffff'],['Fire Boots',300,'#ff481b'],['Ice Boots',500,'#75f4ff'],['Lightning',800,'#cbff20'],['Gold Boots',2000,'#ffb507']],
 Balls:[['Classic',0,'#ffffff'],['Dragon',220,'#39fc89'],['Galaxy',400,'#bc79ff'],['Lava',550,'#ff572c'],['Frozen',600,'#6efffe'],['Rainbow',850,'#ff71ca'],['Coach Star',-1,'#ffdc42','Ball Control 5/5']],
 Kits:[['Blue Wave',0,'#285eff'],['Maple',150,'#ef243e'],['Midnight',250,'#19213b'],['Sunburst',400,'#ff9312'],['Academy',-1,'#12ce9b','Passing 4/5']],
 Moves:[['Victory',0],['Backflip',350],['Knee Slide',240],['Robot',320],['Superhero',450],['Signature',700]],
 Hair:[['Brown',0,'#4e2b1a'],['Black',0,'#151526'],['Gold',0,'#de9425'],['Pink',70,'#ff428c'],['Blue',70,'#1e78ff']],
 Skin:['#ffdab9','#e3a879','#b57648','#955634','#613517','#462510'].map((v,i)=>['Tone '+(i+1),0,v]),
 Gloves:[['Bare',0],['Arctic',80,'#eaffff'],['Volt',110,'#d2ff11']],
 Bands:[['Off',0],['Sky',60,'#54ecff'],['Red',60,'#ff3344'],['Gold',120,'#ffcc23']],
 Skills:[['Precision',180,null,'Full flight guide'],['Curve Master',250,null,'Bend with a smaller swipe'],['Power Shot',200,null,'Faster kicks in practice'],['Focus',300,null,'Extra slow motion'],['Goal Vision',200,null,'See an open corner']]
};
export const rush=[0,8,15,25,35];
export const fresh=()=>({rush:0,coins:0,xp:0,goals:0,unlocked:1,stars:[],owned:[],kit:{Skin:1},age:'U10',number:10,tag:'ACE',foot:1,bonus:[],cup:{},rev:0});
export function owns(p,c,i){return catalog[c][i][1]===0||p.owned.includes(c+i)}
export function intent(L,a){
 const [x,y,speed,wy,top]=a;
 if(!a.every(Number.isFinite)||a.length!==5||Math.abs(x)>9||y<.1||y>4.4||speed<16||speed>36||Math.abs(wy)>63||top<0||top>1)throw Error('Invalid swipe');
 const dx=x-L.ball[0],dz=-L.ball[2],f=28*top/Math.hypot(dx,dz);
 const w=[dz*f,wy,-dx*f],target={x,y};
 return {v:P.solve(L.ball,target,speed,w),w,knuckle:null,speed,wy,top,target,a};
}
export function simulate(L,a,record){
 const shot=intent(L,a),b=P.makeBall(L.ball),wall=P.layWall(L.ball,L.wallCount,L.wallDist,L.wallSide).players;
 const K=P.makeKeeper(P.keeperSpot(L.ball,L.wallSide),L.keeper);
 const S=P.makeShot(b,{wall,keeper:L.empty?null:K});b.v=[...shot.v];b.w=[...shot.w];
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
  if(c==='Skills')p.kit['skill'+i]=!p.kit['skill'+i];else p.kit[c]=i;
 }else if(cmd.type==='profile'){
  if(!groups.includes(cmd.age)||![-1,1].includes(cmd.foot)||!Number.isInteger(cmd.number)||cmd.number<1||cmd.number>99||typeof cmd.tag!=='string'||!/^[A-Z0-9]{1,8}$/.test(cmd.tag))throw Error('Check player settings');
  for(const k of ['age','foot','number','tag'])p[k]=cmd[k];
 }else if(cmd.type==='round'){
  const cup=cmd.mode==='cup',fast=cmd.mode==='rush',w=week();
  if(!['cup','career','rush'].includes(cmd.mode)||!Number.isInteger(i)||i<0||(fast?(!rush.includes(i)||rush.indexOf(i)>(p.rush||0)):i>=p.unlocked)||!Array.isArray(cmd.shots)||cmd.shots.length!==3||cup&&cmd.week!==w)throw Error('Round unavailable');
  let score=0,goals=0,miss=0;
  cmd.shots.forEach((a,k)=>{
   if(a[2]>31.51)throw Error('Practice only');
   const L=level(cup?weekly(w,k):i,p.age,cup,miss);
   const res=simulate(L,a);
   if(res.goal){goals++;score+=res.points;miss=0}else miss++;
  });
  if(cup){
   if(p.cup.week!==w)p.cup={week:w,age:p.age,best:0};
   p.cup.best=Math.max(p.cup.best,score);
  }else{
   if(goals===3)score+=75;
   if(fast){if(goals)p.rush=Math.max(p.rush||0,Math.min(5,rush.indexOf(i)+1))}else{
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

import {pose,volumes,clamp} from './dive.js';
import {makeShot,makeBall,solve,step,hitSegment,rng} from './physics.js';
export const spot=[0,.11,11];
export function legal(a,shoot){
 if(!Array.isArray(a)||!a.every(Number.isFinite))return false;
 if(shoot)return a.length===4&&Math.abs(a[0])<=4.2&&a[1]>=.12&&a[1]<=2.98&&[0,1,2].includes(a[2])&&[1,-1].includes(a[3]);
 return (a.length===2||a.length===3&&a[2]>=0&&a[2]<=.26)&&Math.abs(a[0])<=3.6&&a[1]>=.12&&a[1]<=2.35;
}
export function launch(kick,seed){
 const [x,y,style,foot]=kick,rand=rng(seed);
 const drift=()=>(rand()+rand()+rand()-1.5)*[.105,.32,.16][style];
 const target={x:x+drift(),y:Math.max(.12,y+drift()*.84)};
 const speed=[22,29.5,16.2][style],wy=[27*foot,0,-18*foot][style],w=[style===2?14:0,wy,0];
 const v=solve(spot,target,speed,w),shot={speed,v,w,wy,top:0,knuckle:null};
 return shot;
}
// a steadier striker: of a few tries, the one that strays least from where it was aimed
export const steadySeed=(kick,n,next)=>{let best=next(),off=9;for(let i=0;i<n;i++){const s=i?next():best,rand=rng(s),d=()=>rand()+rand()+rand()-1.5,e=Math.hypot(d(),d());if(e<off){off=e;best=s}}return best};
export function duel(kick,block,seed,record=false){
 if(!legal(kick,true)||!legal(block,false))throw Error('Invalid play');
 const shot=launch(kick,seed),{v,w}=shot;
 const b=makeBall(spot);b.v=v.slice();b.w=w.slice();
 const S=makeShot(b,{keeper:null,wall:[]}),frames=[],events=[];
 let saved='',decide=0;
 for(let i=0;i<=445;i++){
  if(record)frames.push(b.p.slice());
  step(S,1/240);
  if(!S.flags.crossed&&!saved&&b.p[2]<1.4&&b.v[2]<0){
   const skeleton=pose(S.time,block,kick);
   for(const [a,c,r,part] of volumes(skeleton)){
    const h=hitSegment(b,a,c,r,.34,false);
    if(!h)continue;
    saved=part;S.flags.keeper++;b.v[2]=Math.max(3,Math.abs(b.v[2])*.55);
    b.v[0]+=Math.sign(b.p[0]||1)*2.6;b.v[1]=Math.max(1.7,b.v[1]*.72);
    S.ev.push({type:'save',p:[...b.p]});break;
   }
  }
  for(const e of S.ev.splice(0))events.push({...e,t:S.time});
  if(!decide&&(saved||S.flags.crossed||S.flags.post&&b.v[2]>0))decide=S.time;
  // Keep contact and rebound resolution identical on both clients and the server.
 }
 const result=saved?'Save':S.flags.goal?'Goal':S.flags.post?'Woodwork':S.cross?.y>2.44?'Over':'Wide';
 return {shot,frames,events,result,saved,decide:decide||.86};
}
export function score(history){
 const goals=[0,0],taken=[0,0];
 history.forEach((v,i)=>{taken[i%2]++;if(v.result==='Goal')goals[i%2]++});
 let winner=-1;
 if(history.length<=10){
  for(const p of [0,1])if(goals[p]>goals[1-p]+5-taken[1-p])winner=p;
 }else if(history.length%2===0&&goals[0]!==goals[1])winner=goals[0]>goals[1]?0:1;
 return {goals,taken,winner};
}
export function bot(shoot,history){
 const r=Math.random,h=[.28,1.08,2.08][Math.floor(r()*3)];
 if(shoot){
  const x=(r()<.5?-1:1)*(r()<.22?r()*.7:1.52+2.11*r());
  return [x,clamp(h+(r()-.5)*.59,.14,2.59),Math.floor(r()*3),r()<.76?1:-1];
 }
 const recent=history.filter((_,i)=>i%2===0).slice(-2);
 const read=recent.length&&r()<.38?recent[recent.length-1].kick:null;
 return [read?Math.abs(read[0])<1?0:Math.sign(read[0])*2.88:r()<.21?0:r()<.5?-2.88:2.88,read?read[1]<.68?.28:read[1]>1.55?2.08:1.08:h];
}



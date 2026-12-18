'use strict';
// A compact pitch, with positive z always pointing to the opponent's goal.
const LIMIT=14,GOAL=21,POST=3.65;
const gates=[[-1,-11],[3.5,-5],[-3,2],[3,9],[0,16]].map(([x,z])=>({x,z}));
const magnitude=(x,z)=>Math.hypot(x,z),unit=(x,z)=>{let n=magnitude(x,z)||1;return [x/n,z/n]};
const actions={x:0,z:0,to:null,chase:false,down:{},stick:null};
function spawn(side,x,z,idx,keeper=false){
 return {onPitch:true,x,z,side,idx,keeper,yaw:side===1?0:pi,stride:0,motion:0,kick:0,stun:0,shield:0}
}
function resetPlay(m){
 let n=m.n;
 let solo=[1,3,4,5].includes(n),start=[1,-16,-4,10,0,1,1,0,0][n];
 let a=spawn(1,0,start,0),team=[a];
 if(!solo)team.push(spawn(1,-4.3,start+5,1),spawn(1,4.3,start+6.5,2));
 let rivals=n===4?[spawn(-1,1.1,6,1)]:n===5?[spawn(-1,1.5,8,1)]:n===2?[spawn(-1,1,7,0)]:n===6?[spawn(-1,2,11,0),spawn(-1,-4,14,1)]:n>=7?[spawn(-1,2,7,0),spawn(-1,-6,12,1),spawn(-1,6,14,2)]:[];
 let keepers=[1,2,3,4].includes(n)?[]:[spawn(-1,0,19.8,0,true)];
 if(n>=6)keepers.push(spawn(1,0,-19.8,0,true));
 let owner=n===4?rivals[0]:a;
 Object.assign(m,{team,rivals,keepers,players:[...team,...rivals,...keepers],hero:a,owner,ball:{x:owner.x+1.068,z:owner.z+owner.side*.72,y:.33,vx:0,vz:0,vy:0,roll:0},flight:null,assist:0,waiting:true,freeze:0,dash:0,cool:0,steal:0,aim:0,streak:0,reset:false,cameraX:a.x,cameraZ:a.z,notice:'',until:0});
 actions.to=null;a.shield=1.3
}
function newMatch(n){
 let m={n,time:0,blue:0,red:n===7?1:0,progress:0,passes:0,shots:0,tackles:0,clock:90,end:false,high:false};
 resetPlay(m);return m
}
function notice(m,label,dur=1){m.notice=label;m.until=m.time+dur}
function foot(m,p){
 let a=p.yaw,b=m.ball,u=1.068+.068*sin(p.stride),v=.71+.17*sin(p.stride*2);
 b.x=clamp(p.x+cos(a)*u+sin(a)*v,-LIMIT,LIMIT);
 b.z=clamp(p.z-sin(a)*u+cos(a)*v,-GOAL+.05,GOAL-.05);
 b.y=.33+.049*abs(sin(p.stride));b.roll=p.stride
}
function gain(m,p){
 let f=m.flight,prev=m.owner,enemy=(prev||f?.by)?.side!==p.side;
 if(prev)prev.strike=null;p.strike=null;m.owner=p;m.flight=null;p.shield=.83;
 if(prev)prev.stun=.55;
 if(p.side===1){
  m.hero=p;actions.to=null;
  if(f?.kind==='pass'&&f.by.side===1){
   m.passes++;m.streak++;m.assist=6;
   notice(m,m.n===2?m.streak+' / 5 passes':'Nice pass!');talk(10);fxSound(460,.13,.055,600);
   if(m.n===2&&m.streak===5)finish(m,true)
  }else if(enemy){
   m.tackles++;notice(m,'Ball won!');talk(12);
   if(m.n===4){m.progress++;if(m.progress>=2)finish(m,true);else m.freeze=1.2}
  }
 }else{
  m.streak=0;m.assist=0;
  if(enemy){notice(m,m.n===2?'Intercepted! Try again.':'Win it back!',1.1);actions.to=null}
 }
 foot(m,p)
}
function move(p,x,z,v,dt){
 let d=magnitude(x,z),speed=d<.06||p.stun>0?0:v*min(1,d*1.6),len=min(speed*dt,d);
 p.motion=mix(p.motion,speed>0?1:0,min(1,dt*14));
 if(!speed)return;
 let a=Math.atan2(x,z);
 p.yaw+=Math.atan2(sin(a-p.yaw),cos(a-p.yaw))*min(1,dt*19);
 p.x=clamp(p.x+x/d*len,-LIMIT+.36,LIMIT-.36);p.z=clamp(p.z+z/d*len,-GOAL+.85,GOAL-.85);
 p.stride+=len*1.96
}
// One clock drives the leg, boot contact, sound and change of possession.
// Positions are in the shot frame (+Z to the target). Mirror across X for the left foot.
const IMPACT=.235, PLANT=.125, FINISH=.60, BODY_SCALE=.90, BALL_R=.33;
const smoothStep=t=>{t=clamp(t);return t*t*(3-2*t)};
const strikeAnkle=[.492,.349,.462], strikePitch=.86;
const bootTop=[.066,.305]; // y and z at the leading edge of the laces, relative to ankle
function strikeOffset(){
 const [h,l]=bootTop,c=Math.cos(strikePitch),s=Math.sin(strikePitch);
 const y=strikeAnkle[1]+h*c-l*s,z=strikeAnkle[2]+h*s+l*c;
 const gap=BALL_R/BODY_SCALE-y;
 return {x:strikeAnkle[0]*BODY_SCALE,z:(z+Math.sqrt((BALL_R/BODY_SCALE)**2-gap**2))*BODY_SCALE}
}
const shotOffset=strikeOffset();
function prepareStrike(m,p,tx,tz,speed){
 if(p.strike||m.owner!==p)return;
 const b=m.ball,dx=tx-p.x,dz=tz-p.z,aim=Math.atan2(dx,dz);
 const side=(b.x-p.x)*cos(aim)-(b.z-p.z)*sin(aim)<-.08?-1:1;
 // Place the ball on the striking side during the final setup touch.
 const bx=clamp(p.x+side*.79*cos(aim)+.88*sin(aim),-LIMIT+.04,LIMIT-.04);
 const bz=clamp(p.z-side*.79*sin(aim)+.88*cos(aim),-GOAL+.14,GOAL-.14);
 const yaw=Math.atan2(tx-bx,tz-bz),offset=side*shotOffset.x;
 const x=bx-offset*cos(yaw)-shotOffset.z*sin(yaw);
 const z=bz+offset*sin(yaw)-shotOffset.z*cos(yaw);
 p.strike={side,time:0,speed,tx,tz,bx,bz,yaw,x,z,assisted:m.assist>0,
  startX:p.x,startZ:p.z,startYaw:p.yaw,turn:Math.atan2(sin(yaw-p.yaw),cos(yaw-p.yaw)),
  ballX:b.x,ballZ:b.z,roll:b.roll,startY:b.y,hit:false};
 p.shield=max(p.shield,IMPACT+.02);p.kick=0;
 if(p===m.hero){actions.to=null;m.dash=0}
}
function advanceStrikes(m,dt){
 for(const p of m.players){
  const k=p.strike;if(!k)continue;
  k.time+=dt;
  if(!k.hit){
   const u=smoothStep(k.time/PLANT),v=smoothStep(k.time/(PLANT+.025));
   p.x=mix(k.startX,k.x,u);p.z=mix(k.startZ,k.z,u);p.yaw=k.startYaw+k.turn*u;
   const b=m.ball;
   b.x=mix(k.ballX,k.bx,v);b.z=mix(k.ballZ,k.bz,v);b.y=mix(k.startY,BALL_R,v);
   b.roll=k.roll+v*magnitude(k.bx-k.ballX,k.bz-k.ballZ)/BALL_R;
   if(k.time>=IMPACT-1e-9){
    k.hit=true;
    kick(m,p,k.tx,k.tz,k.speed,'shot',null,k);
   }
  }
  if(k.time>=FINISH){p.strike=null;p.motion=0}
 }
}


function kick(m,p,x,z,speed,type,target=null,contact=null){
 if(type==='shot'&&!contact){prepareStrike(m,p,x,z,speed);return}
 let b=m.ball;if(!contact)foot(m,p);
 let [dx,dz]=unit(x-b.x,z-b.z),length=magnitude(x-b.x,z-b.z);
 m.flight={kind:type,by:p,target,time:0,assisted:contact?contact.assisted:m.assist>0};m.owner=null;
 b.vx=speed*dx;b.vz=speed*dz;b.vy=type==='shot'?min(4.8,2.3+length*.095):1.35;
 if(!contact)p.kick=.31;fxSound(166,.17,.19,49);fxSound(620,.12,.18,130,0,true)
}
function passBall(m,target=null){
 if(m.hero.strike||m.owner!==m.hero||m.team.length<2)return;
 let p=m.hero;
 let rate=q=>{
  let [x,z]=unit(q.x-p.x,q.z-p.z);
  let lane=m.rivals.some(r=>{let u=(r.x-p.x)*x+(r.z-p.z)*z;return u>0&&u<dist(p,q)&&abs((r.x-p.x)*z-(r.z-p.z)*x)<1.15});
  return (actions.x*x+actions.z*z)*7+z*1.2-dist(q,p)*.032-(lane?6:0)
 };
 let q=target||m.team.filter(a=>a!==p).sort((a,b)=>rate(b)-rate(a))[0];
 kick(m,p,q.x,q.z,18+dist(p,q)*.34,'pass',q);actions.to=null
}
function shoot(m,side=0){
 let p=m.hero;if(p.strike||m.owner!==p||[1,2].includes(m.n))return;
 if(m.n===6&&!m.assist){notice(m,'Pass first!',1);talk(16);return}
 let g=m.keepers.find(q=>q.side<0);
 let x=side||(abs(actions.x)>.24?Math.sign(actions.x):m.n===3?(m.progress?1:-1):g&&g.x>0?-1:1);
 let range=GOAL-p.z;
 m.shots++;kick(m,p,x*2.72,GOAL,range>22?15:23,'shot');actions.to=null
}
function defend(m){
 if(m.owner?.side!==-1||m.steal>0||m.hero.strike)return;
 m.steal=.47;m.hero.kick=.26;
 if(dist(m.hero,m.owner)<2.48){gain(m,m.hero);fxSound(179,.15,.11,62)}
 else notice(m,'Move closer',.65)
}
function command(m,k,side=0){
 if(!m||m.end||m.freeze||m.hero.strike&&!m.hero.strike.hit)return;
 m.waiting=false;
 if(k==='dash'){
  if(m.cool<=0){m.dash=.65;m.cool=2.3;m.hero.shield=.83;fxSound(320,.27,.065,640)}
 }else if(k==='shoot'){
  if(m.owner===m.hero)shoot(m,side);else defend(m)
 }else if(k==='pass'){
  if(m.owner===m.hero)passBall(m);
  else if(m.team.length>1){m.hero=m.team.filter(q=>q!==m.hero).sort((a,b)=>dist(a,m.ball)-dist(b,m.ball))[0];actions.to=null}
 }
}
function scored(m,side){
 let ok=side>0,b=m.ball;
 if(m.n===3){
  if(b.x*(m.progress?1:-1)>1.25){m.progress++;notice(m,'On target!');talk(11,true);rewardFX()}
  else notice(m,'Aim at the gold side!');
  if(m.progress===2)return finish(m,true)
 }else if(ok){
  m.blue++;notice(m,'GOAL!',1.55);talk(9,true);rewardFX();
  if([0,5].includes(m.n)||m.n===6&&m.flight?.assisted)return finish(m,true);
  if(m.n===8){award(5,1)}
 }else{m.red++;notice(m,'Red scores',1.45)}
 m.freeze=m.n===7?1.55-IMPACT:1.55
}
function flight(m,dt){
 let f=m.flight,b=m.ball;if(!f)return;
 f.time+=dt;b.x+=b.vx*dt;b.z+=b.vz*dt;b.roll+=dt*magnitude(b.vx,b.vz)/.33;
 b.y+=dt*b.vy;b.vy-=dt*13;
 if(b.y<.33){b.y=.33;b.vy=abs(b.vy)*.31}
 let shot=f.kind==='shot',dir=f.by.side;
 for(let p of m.players){
  if(p===f.by||p.stun>0)continue;
  let d=dist(p,b);
  if(p.keeper){
   if(dir===p.side||!shot||abs(b.z-p.z)>.49||abs(b.x-p.x)>1.08||b.y>2.45)continue;
   if(dir>0){talk(15,true);notice(m,'Saved! Aim for a corner.')}
   if(m.n<7){m.freeze=1.24;return}
   let q=(dir>0?m.rivals:m.team)[0];kick(m,p,q.x,q.z,19,'clear',q);return
  }
  if(shot&&p.side===dir)continue;
  if(d<(f.target===p?1.15:shot?.72:.85)&&b.y<1.63){gain(m,p);return}
 }
 if(abs(b.z)>=GOAL){
  if(shot&&abs(b.x)<POST&&b.y<2.83)return scored(m,Math.sign(b.z));
  notice(m,'Goal kick');m.freeze=.95;return
 }
 if(abs(b.x)>LIMIT||f.time>3){notice(m,'Play restarts');m.freeze=.8}
}
function stepMatch(m,dt){
 if(m.end){advanceStrikes(m,dt);return}
 const pending=m.owner?.strike;
 const residual=pending&&!pending.hit?max(0,pending.time+dt-IMPACT):dt;
 advanceStrikes(m,dt);
 let a=actions,h=m.hero,n=m.n,b=m.ball;
 if(m.freeze){m.time+=dt;m.freeze=max(0,m.freeze-dt);if(!m.freeze)resetPlay(m);return}
 let x=a.x,z=a.z;
 if(a.to){x=a.to.x-h.x;z=a.to.z-h.z;if(magnitude(x,z)<.19){a.to=null;x=z=0}}
 if(a.chase&&m.owner?.side===-1){x=m.owner.x-h.x;z=m.owner.z-h.z}
 if(magnitude(x,z)>.08)m.waiting=false;
 if(m.waiting&&!(n===7&&m.time>0))return;
 m.waiting=false;
 m.time+=dt;
 if(n===7){m.clock=max(0,m.clock-dt);if(!m.clock&&!m.flight&&!m.owner?.strike){finish(m,m.blue>m.red);return}}
 for(let q of ['assist','dash','cool','steal'])m[q]=max(0,m[q]-dt);
 for(let p of m.players)for(let k of ['kick','shield','stun'])p[k]=max(0,p[k]-dt);
 if(!h.strike)move(h,x,z,m.dash?11.7:6.75,dt);
 let opp=m.owner?.side===-1,carrier=m.owner||b;
 for(let p of m.team){
  if(p.strike||p===h||p===m.flight?.target)continue;
  let mates=m.team.filter(q=>q!==h),sign=mates[0]===p?-1:1;
  let xx=clamp(h.x+sign*4.95,-10,10),zz=clamp(h.z+(opp?-2:5)+sign*1.2,-16,16);
  if(abs(h.x-xx)<2)xx=h.x-sign*7;
  if(n===2){xx=sign*5.3;zz=2+sin(m.time+p.idx)*2.2;if(abs(xx-h.x)<2)xx=0}
  move(p,xx-p.x,zz-p.z,4.2,dt)
 }
 let near=m.rivals.slice().sort((u,v)=>dist(u,b)-dist(v,b))[0];
 for(let p of m.rivals){
  if(p.strike||p===m.flight?.target)continue;
  if(p===m.owner){
   let dx=(n===4?3:1.6)*sin(m.time*1.8)-p.x;
   move(p,dx,-6,n===4?2.85:3.75,dt);
   if(p.z< -11){
    if(n<6){notice(m,'Try winning it earlier!');m.freeze=1;return}
    kick(m,p,m.time%3>1?2.2:-1.8,-GOAL,17,'shot')
   }
  }else if(p===near&&!opp){
   move(p,carrier.x-p.x,carrier.z-p.z,n===2?2.25:n===5?3.36:3.7,dt);
   if(m.owner?.side===1&&!m.owner.shield&&dist(p,m.owner)<1.07&&p.stun<=0)gain(m,p)
  }else move(p,p.idx===1?-4-p.x:4-p.x,clamp(b.z+(opp?-4:4),-17,15)-p.z,3.45,dt)
 }
 for(let p of m.keepers){
  p.x+=clamp(b.x*(m.flight?.kind==='shot'?.96:.36)-p.x,-1.66*dt,1.66*dt);
  p.x=clamp(p.x,-2.85,2.85);p.stride+=dt*5;p.motion=.18
 }
 if(m.owner){if(!m.owner.strike)foot(m,m.owner)}else if(residual>1e-9)flight(m,residual);
 if(n===1&&m.owner&&abs(h.x-gates[m.progress].x)<2.06&&abs(h.z-gates[m.progress].z)<.77){
  m.progress++;fxSound(460+88*m.progress,.31,.096,960);notice(m,m.progress+' / 5 gates',.63);
  if(m.progress===5)finish(m,true)
 }
}

import * as T from 'three';
import {buildWorld} from '../../shared/stadium.js';
import {hero as pickedHero,HEROES} from '../../shared/hero.js';
import {makePlayer,kickerIdle,kickerAt,planKick,fitPlan,waitSpot,penaltyKeeper,blink,smile,KICK_AT} from '../../shared/people.js';
import {makeBallMesh,makeTrail,makeBurst} from '../../shared/fx.js';
import {sfx} from './audio.js';
import {spot,duel,launch} from './match.js';
import {pose,clamp} from './dive.js';
const V=T.Vector3,Q=T.Quaternion,vec=a=>new V(...a);
const rad=Math.PI/180;
// where the keeper's gloves are when the ball reaches him, and when that is
const mid=a=>a[0].palm.map((v,i)=>(v+a[1].palm[i])/2);
function meet(S,block,kick,frames){ const key=block.join()+'/'+kick.join()+!!frames; if(S.meet?.key===key)return S.meet; let at=.5; if(frames){let i=0;while(i<frames.length-1&&frames[i][2]>.62)i++;at=i/240;if(S.decide)at=Math.min(at,S.decide)} const hands=mid(pose(at,block,kick).arms),b=frames&&frames[Math.round(at*240)];
 const d=b?Math.hypot(b[0]-hands[0],b[1]-hands[1]):9,grab=b&&d<(S.result==='Save'?1.3:S.result?0:.34)?[b[0],Math.max(.12,b[1]),b[2]-.06]:null; if(grab){const w=clamp(1.7-d,.45,1);hands[0]+=(grab[0]-hands[0])*w;hands[1]+=(grab[1]-hands[1])*w} hands[2]=b?Math.min(1,Math.max(.35,b[2]-.06)):.52; return S.meet={key,at,hands,grab} }
// two clubs, each with a striker and a keeper
const CLUBS=[{shirt:'#1557d6',trim:'#ffd23f',shorts:'#0e2f7a',socks:'#1557d6',style:'stripes',boots:'#ff5a1f',skin:'#c98d5e',hair:'#17100c',cut:'curly',number:10,name:'Blaze'},
 {shirt:'#e2263c',trim:'#ffffff',shorts:'#ffffff',socks:'#e2263c',style:'bolt',boots:'#b6ff2e',skin:'#7a4a2c',hair:'#17100c',cut:'flat',number:7,name:'Storm'}];
const KEEPERS=[{shirt:'#19d3a2',trim:'#10142e',shorts:'#10142e',socks:'#19d3a2',boots:'#f4f7fb',gloves:'#ffffff',sleeves:1,skin:'#e8b48c',hair:'#3a2215',cut:'side',number:1,name:'Keeper',ink:'#10142e',outline:'#ffffff'},
 {shirt:'#ffab19',trim:'#10142e',shorts:'#10142e',socks:'#ffab19',boots:'#f4f7fb',gloves:'#ffffff',sleeves:1,skin:'#a36a40',hair:'#17100c',cut:'short',number:1,name:'Keeper',ink:'#10142e',outline:'#ffffff'}];
// online both strikers are players the children chose; against the computer only yours is
let cast=null; const dressed=(team,h)=>({...CLUBS[team],...h,hair:h.hairColor,cut:h.hair,band:h.hair==='tail'?(team?'#ffffff':'#ffd23f'):undefined});
const lookOf=id=>(HEROES.find(h=>h.id===id)||HEROES[0]).look;
const athlete=(team,keeper)=>makePlayer(keeper?KEEPERS[team]:cast?dressed(team,lookOf(cast[team])):team?CLUBS[1]:dressed(0,pickedHero().look));
export function build(canvas,onOutcome,onFinish,tick){
 const renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
 renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.NeutralToneMapping;
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;
 const quality={shadows:true,shadowSize:2048,glow:(navigator.deviceMemory||8)>3};const W=buildWorld(renderer,quality,[['KICKADEMY','#1557d6','#ffffff'],['PENALTY DUEL','#ffd23f','#10142e'],['PLAY FAIR','#ff5d73','#ffffff'],['MATCH NIGHT','#10142e','#64ffe0']]),scene=W.scene;
 W.setSky('night');W.aimShadow(new V(0,0,6),11);
 const fill=new T.DirectionalLight(0xfff3df,.55);fill.position.set(-3,4,6);scene.add(fill);
 const rim=new T.DirectionalLight(0x9fc8ff,1.5);rim.position.set(3,3,-5);scene.add(rim);
 const cam=new T.PerspectiveCamera(48,1,.05,600);
 const players=[athlete(0,false),athlete(1,false)],gks=[athlete(0,true),athlete(1,true)];
 const ball=makeBallMesh(),trail=makeTrail(),burst=makeBurst();
 for(const P of players.concat(gks))scene.add(P.root);
 const dress=(who=null)=>{cast=who;for(const i of [0,1]){const was=players[i],n=athlete(i,false);n.root.visible=was.root.visible;scene.add(n.root);players[i]=n;if(striker===was)striker=n;was.free()}};
 scene.add(ball,trail.mesh,burst.mesh);
 const forward=new V(0,0,-1);
 let striker,keeper,foot=1,state='menu',clock=0,t=0,sequence,angle=0,replay=false,reported=false,keeperView=false;
 if(location.hash==='#test')window.__pitch={get s(){return {t,state,sequence,ball,striker,keeper,cam,W,scene,renderer}},step(dt){clock+=dt;animate(dt);W.update(clock,dt);trail.update(cam);burst.update(dt,clock);W.render(scene,cam)},look(...a){camera(...a);W.render(scene,cam)},prepare,set(v){t=v;state="still"}};
 let ratio=Math.min(devicePixelRatio,1.65),previous=performance.now(),slow=0;
 function teams(team){
  striker=players[team];keeper=gks[1-team];
  for(const p of [...players,...gks])p.root.visible=p===striker||p===keeper;
 }
 function camera(x,y,z,tx,ty,tz,width,height){
  cam.near=.05;
  const dist=Math.hypot(x-tx,y-ty,z-tz);
  cam.position.set(x,y,z);cam.lookAt(tx,ty,tz);
  cam.fov=2*Math.atan(Math.max(height,width/cam.aspect)*.5/dist)/rad;
  cam.updateProjectionMatrix();cam.updateMatrixWorld();
 }
 function aimView(){
  const portrait=cam.aspect<.94;
  W.screen.visible=W.goal.userData.mesh.visible=!keeperView;
  if(keeperView){
   // Look through the back net, keeping the run and ball above the bar.
   camera(0,5.35,-8.75,0,1.50,0,8.94,6.05);return;
  }
  const z=keeperView?10.15:portrait?18.65:20.2;
  const pitch=keeperView?1.35:portrait?2.45:2.27;
  const width=keeperView?8.5:portrait?9.22:11.4;
  const height=keeperView?5.1:portrait?7:8.9;
  const center=keeperView?1.13:portrait?-.53:-.25;
  camera(keeperView?0:-.79*foot,pitch,z,0,center,0,width,height);
 }
 function rect(){
  const a=new V(-3.66,2.44,0).project(cam),b=new V(3.66,0,0).project(cam);
  const c=new V(0,1.08,0).project(cam);
  return {x:(Math.min(a.x,b.x)+1)*innerWidth/2,y:(1-a.y)*innerHeight/2,w:Math.abs(b.x-a.x)*innerWidth/2,h:(a.y-b.y)*innerHeight/2,cx:(1+c.x)*innerWidth/2,cy:(1-c.y)*innerHeight/2};
 }
 function resize(){
  cam.aspect=innerWidth/innerHeight;renderer.setPixelRatio(ratio);renderer.setSize(innerWidth,innerHeight,false);
  if(state==='aim'||state==='live')aimView();
 }
 function clear(){
  for(const P of [...players,...gks]){P.mood=null;smile(P,.05,0)}
  ball.position.set(...spot);ball.rotation.set(0,0,0);trail.clear();W.cheer.value=0;reported=false;
 }
 function aim(team,asKeeper,s){
  teams(team);keeperView=asKeeper;foot=s;state='aim';clear();aimView();
  striker.root.visible=true;
 }
 function tracking(team,asKeeper,s){
  aim(team,asKeeper,s);state='live';replay=false;angle=-1;t=-KICK_AT;sequence=null;
 }
 function sample(time,kick,block,seed,flight){
  if(state!=='live')return;
  t=time;foot=kick[3];
  const id=kick.join('/')+'/'+seed;
  if(sequence?.id!==id){
   const shot={...launch(kick,seed),chip:kick[2]===2},from=waitSpot(spot,forward,foot);
   const plan=fitPlan(striker,planKick(spot,shot,foot,from),spot);
   sequence={id,plan,event:0,shot};
  }
  const S=sequence;
  if(t<-KICK_AT)kickerIdle(striker,S.plan.from,spot,clock,foot);
  else kickerAt(striker,S.plan,t+KICK_AT);
  penaltyKeeper(keeper,{t,time:clock,late:block[2],...meet(S,block,kick,flight?.frames),ball:ball.position});
  if(t>=0&&flight){
   const f=t*240,i=Math.floor(f);
   ball.position.fromArray(flight.frames[i]).lerp(vec(flight.frames[i+1]),f-i);
   ball.rotation.set(-t*14,t*S.shot.wy,0);trail.push(ball.position);trail.fade=.42;
  }
 }
 function carry(v,team,at){
  const q=ball.quaternion.clone();prepare(v,team);t=at;state='play';angle=-1;replay=false;
  ball.quaternion.copy(q);ball.position.fromArray(sequence.frames[Math.floor(at*240)]);
 }


 function prepare(v,team){
  teams(team);clear();foot=v.kick[3];
  const info=duel(v.kick,v.block,v.seed,true),from=waitSpot(spot,forward,foot);
  sequence={...info,...v,plan:fitPlan(striker,planKick(spot,{...info.shot,chip:v.kick[2]===2},foot,from),spot),event:0};
 }
 function menu(){
  prepare({kick:[2.95,2.02,0,1],block:[2.88,2.08],seed:314159},0);state='menu';t=.355;
 }
 function play(v,team,view=-1){
  angle=view;replay=view!==-1;prepare(v,team);state='play';t=-KICK_AT-.23;
  if(!replay)sfx.tension();
 }
 function animate(dt){
  const S=sequence,hero=state==='menu',prev=t;
  if(hero){
   t+=dt*.076;
   if(t>.662){t=.331;clear()}
  }else if(state==='play'){
   const slowmo=t>=-.102&&t<.092||t>=S.decide-.125&&t<S.decide+.13;
   const speed=replay?(slowmo?.16:.54):slowmo?.39:1;
   t=Math.min(1.8,t+dt*speed);
   if(prev<0&&t>=0){t=0;sfx.kick(S.shot.speed/28)}
  }
  if(t<-KICK_AT)kickerIdle(striker,S.plan.from,spot,clock,foot);
  else kickerAt(striker,S.plan,t+KICK_AT);
  penaltyKeeper(keeper,{t,time:clock,late:S.block[2],...meet(S,S.block,S.kick,S.frames),ball:ball.position,sad:S.result==='Goal'&&t>S.decide});
  const f=Math.max(0,t)*240,i=Math.floor(f),frames=S.frames;
  ball.position.fromArray(frames[i]).lerp(vec(frames[i+1]),f-i);
  ball.rotation.set(-Math.max(0,t)*14,Math.max(0,t)*S.shot.wy,0);
  if(t>0&&t<1.2&&state!=='still')trail.push(ball.position);
  trail.fade=clamp(1-(t-S.decide)*2)*.59;
  const side=S.kick[0]<0?-1:1;
  if(hero||replay)W.screen.visible=W.goal.userData.mesh.visible=true;
  if(hero){
   striker.root.visible=false;
   const focus=1.93+Math.sin(clock*.85)*.15;
   camera(4.7,1.53,5.2,focus,1.26,0,5.2,4.52);
  }else if(!replay&&angle===-1){
   aimView();
  }else if(angle===1){
   const progress=clamp(t/S.decide),lead=clamp(-t/.85);
   const focusZ=Math.max(.06,ball.position.z+1.15*lead);
   camera(-foot*(4.5+progress*1.6),1.13,focusZ+2.0+1.4*progress,ball.position.x*.52-foot*.46*lead,Math.max(.9,ball.position.y*.65),focusZ,4.38+progress*.56,4.18);
  }else if(angle===2){
   camera(side*3.3,1.25,-1.74,ball.position.x*.54,Math.max(.91,ball.position.y),Math.max(.6,ball.position.z*.68),5.9,4.8);
  }else{
   const portrait=cam.aspect<.94;
   const k=clamp((t+KICK_AT)/KICK_AT),zoom=k*k*(3-2*k);
   const v=clamp((t-.008)/Math.max(.38,S.decide+.015)),u=v*v*(3-2*v);
   const behind=angle===0||!keeperView||t<.075;
   if(behind){
    const z=((portrait?18.65:20.2)-(portrait?2.8:3.55)*zoom)*(1-u)+u*7.4;
    const x=foot*(-.79+1.86*zoom)*(1-u)+(S.kick[0]*.35)*u;
    const lookZ=(portrait?6.8:8.1)*zoom*(1-u);
    const h0=portrait?-.53:-.25;
    const cHeight=h0+(1.01-h0)*zoom;
    const w0=portrait?9.22:11.4,hBase=portrait?7:8.9;
    camera(x,(portrait?2.45:2.27)*(1-zoom)+zoom*(1.65-.2*u),z,.48*S.kick[0]*u,cHeight,lookZ,
     (w0-2.84*zoom)*(1-u)+u*6.85,hBase-(portrait?1.8:2.08)*zoom-1.36*u);
   }else{
    striker.root.visible=false;
    camera(-.95*side*(1-u),1.4,10.9-4.9*u,S.kick[0]*u*.49,1.04,0,8.66-2.28*u,4.35);
   }
  }
  if(!hero&&state==='play'){
   while(S.event<S.events.length&&S.events[S.event].t<=t){
    const e=S.events[S.event++];
    if(e.type==='goal'){sfx.goal();W.cheer.value=1;burst.fire(new V(ball.position.x,2.38,-1),82)}
    else if(e.type==='net'){sfx.net();W.netHit(e.p,e.v)}
    else if(e.type==='save'){sfx.glove();sfx.ooh()}
    else if(e.type==='post'||e.type==='bar')sfx.post();
    else if(e.type==='bounce')sfx.bounce(.5);
   }
   if(!reported&&t>S.decide+.1){reported=true;striker.mood=S.result==='Goal'?'jump':'sad';smile(keeper,S.result==='Goal'?0:.9,S.result==='Goal'?-.25:.1);onOutcome(S,replay)}
   if(t>Math.max(1.45,S.decide+.76)){state='still';onFinish(replay)}
  }
 }
 function frame(now){
  requestAnimationFrame(frame);const elapsed=(now-previous)/1000;if(document.hidden||state==='menu'&&elapsed<.032)return;previous=now;
  const dt=clamp(elapsed,0,.074);clock+=dt;
  for(const P of [striker,keeper])blink(P,dt);if(elapsed>.05&&++slow>45){if(quality.glow){quality.glow=false}else if(ratio>1){ratio=Math.max(1,ratio-.3);resize()}else if(renderer.shadowMap.enabled){renderer.shadowMap.enabled=false;scene.traverse(o=>{if(o.material)o.material.needsUpdate=true})}slow=0}
  if(state==='live'){tick(now)}else if(state==='aim'){
   kickerIdle(striker,waitSpot(spot,forward,foot),spot,clock,foot);
   penaltyKeeper(keeper,{t:-4,time:clock,at:0,hands:[0,1,1],ball:ball.position});
  }else animate(dt);
  W.update(clock,dt);trail.update(cam);burst.update(dt,clock);W.render(scene,cam);
 }
 resize();menu();requestAnimationFrame(frame);
 return {dress,aim,play,menu,resize,rect,tracking,sample,carry};
}


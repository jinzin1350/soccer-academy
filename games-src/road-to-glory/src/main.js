import * as THREE from "three";
import * as P from "./physics.js";
import { level, classic, PASS, easeOf, men, KIND, LEVEL_COUNT, regions,finals,bosses,groups,week,weekly } from "./levels.js";
import {thing,hoop,sheet,shakeSheet,friend,free as drop} from "./things.js";
import { buildWorld } from "../../shared/stadium.js";
import { hero as pickedHero, powers, heroPicker, pickHero, HEROES } from "../../shared/hero.js";
import { makePlayer, wallAt, keeperPose, celebrate, kickerIdle, kickerAt, planKick, fitPlan, waitSpot, blink, smile, KICK_AT } from "../../shared/people.js";
import { makeBallMesh, makeTrail, makeGuide, makeBurst } from "../../shared/fx.js";
import { sfx, unlock, setSound } from "./audio.js";
import * as V from "../../shared/sound.js";

import {makeShopArt,tier,NAMES} from './shop.js';
import {online} from './online.js';
import {spotOf,wallOf,judge,total,KICKS,TIME} from './duel.js';
import {makeSparks} from './sparks.js';import {dressRoom} from './locker.js';
import {rush,catalog,SHOTS,FULL,START,COST,powerAfter,BOOTS,COMBO,coinsOf,renew,fresh,owns,intent,simulate,apply,gear,aimOf,world,goalie,stage,TOP,BEND} from './rules.js';
const linked=window.parent!==window&&window.name?.startsWith('glory/');
const open=!linked&&window.parent!==window&&!!window.name?.startsWith('play/');   // the free games page: each player name has its own save there
const KEY='kickademy.roadToGlory.v1.'+(linked||open?window.name:'local');
function read(key){try{return JSON.parse(localStorage.getItem(KEY+key))}catch{return null}}
function write(key,data){try{localStorage.setItem(KEY+key,JSON.stringify(data));return true}catch{return false}}
const old_=linked?null:read('.player');let save=Object.assign(fresh(),old_&&!old_.v?{v:0}:{},old_||{}),gift=linked?0:renew(save),sound=read('.sound')!==false;
let port=null,connected=!linked,busy=false,board=[],news=[],request=0,receive,issue='',pending=read('.pending');
setSound(sound);try{localStorage.removeItem(KEY+'.clips')}catch{}
// a coach at your side: every line was recorded before
const speak=t=>{const say=t.startsWith('Coach reward')?'You have a reward from your coach!':t.replace(/ [+]\d+$/,'').replace(/^GOAL!/,'Goal!'),fin=say.endsWith('! What a finish!');if(fin)V.goalCall(true,'');else if(V.has('g.'+say))V.say('g.'+say,2)};
function skill(i){return !!save.kit['skill'+i]}
function ask(cmd){
 return new Promise((resolve,reject)=>{
  if(!port)return reject(Error('Waiting for the academy'));
  const id=++request,timer=setTimeout(()=>reject(Error('Sync timed out')),15000);
  receive=m=>{if(m.id!==id)return;clearTimeout(timer);receive=null;m.player?resolve(m):reject(Error('Academy unavailable'))};
  port.postMessage({id,cmd});
 });
}
async function commit(cmd){
 if(busy)return false;
 busy=true;issue='';
 try{
  if(!linked){
   const next=JSON.parse(JSON.stringify(save));
   if(cmd)apply(next,cmd);save=next;
   if(!write('.player',save))issue='Storage unavailable • session only';
  }else{
   if(cmd){if(pending)throw Error('Sync first');pending={...cmd,rev:save.rev,key:crypto.randomUUID()};write('.pending',pending)}
   let data=await ask(pending||{type:'read'});
   // the profile moved on (another phone, a coach's reward): the same kicks are sent once more on top of it
   if(data.conflict&&pending&&pending.type==='round'&&data.player.rev!==pending.rev){pending={...pending,rev:data.player.rev,key:crypto.randomUUID()};write('.pending',pending);data=await ask(pending)}
   save=data.player;gift+=data.back||0;board=data.board||[];news.push(...(data.news||[]));connected=true;
   pending=null;write('.pending',null);
   if(data.conflict){issue='Profile changed. Retry this action.';return false}
  }
  return true;
 }catch(e){issue=linked?'Academy sync unavailable':'Could not save changes';if(linked)connected=false;return false}finally{busy=false}
}
window.addEventListener('message',e=>{
 if(!linked||port||e.source!==window.parent||e.origin!==location.origin||e.data!=='glory-connect-v1'||!e.ports[0])return;
 port=e.ports[0];port.onmessage=e=>{if(e.data&&e.data.type==='online')net?.gotPass(e.data);else receive?.(e.data)};refresh();setTimeout(()=>net?.dial(),700);
});
async function refresh(){
 if(!linked||busy||G.state!=='hub')return;
 const initial=!connected;
 const ok=await commit();
 if(initial&&ok){selected=save.unlocked-1;region=level(selected).r}
 if(G.state==='hub'&&(!ok||!document.activeElement?.matches('input')))render();
}
setInterval(()=>{if(linked&&port&&!document.hidden&&G.state==='hub'&&!document.activeElement?.matches('input'))refresh()},60000);

/* ---------------- renderer and quality ---------------- */

const canvas = document.getElementById("game");
const coarse = matchMedia("(pointer: coarse)").matches;
const quality = { shadows: true, shadowSize: coarse ? 1024 : 2048, ratio: Math.min(window.devicePixelRatio || 1, coarse ? 1.5 : 2) };
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
renderer.setPixelRatio(quality.ratio);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.NeutralToneMapping;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;

quality.glow=(navigator.deviceMemory||8)>3;
const W = buildWorld(renderer, quality, [['KICKADEMY','#1557d6','#ffffff'],['ROAD TO GLORY','#ffd23f','#10142e'],['PLAY FAIR','#ff5d73','#ffffff'],['TORNADO ACADEMY','#10142e','#c4fa46']]);
const scene = W.scene;
const fill=new THREE.DirectionalLight(0xfff1e4,.5);fill.position.set(-1,2,4);scene.add(fill);
const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 900);

let lens = 1;
function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  // keep the goal and the wall in view on a tall phone: at least 46 degrees across
  const hf = (camera.aspect < 1 ? 37 : 48) * Math.PI / 180;
  const vf = 2 * Math.atan(Math.tan(hf / 2) / camera.aspect) * 180 / Math.PI;
  // a wide phone gets a longer lens from further back: a bigger goal, and room for the ball at the bottom
  lens = camera.aspect > 1.2 ? 1.5 : 1;
  camera.fov = lens > 1 ? 29 : Math.max(42, Math.min(72, vf));
  camera.updateProjectionMatrix();
  sparks?.resize(h*quality.ratio);roomSparks?.resize(h*quality.ratio);
  swipe.width = w * Math.min(2, window.devicePixelRatio || 1); swipe.height = h * Math.min(2, window.devicePixelRatio || 1);
}
const swipe = document.getElementById("swipe");
const sg = swipe.getContext("2d");
window.addEventListener("resize", () => { resize(); if (G.state === "aim" && G.L) aimCamera(true); });

/* ---------------- actors ---------------- */

const ballMesh = makeBallMesh(); scene.add(ballMesh);
const trail = makeTrail(); scene.add(trail.mesh);
const guide = makeGuide(); scene.add(guide.mesh);
const burst = makeBurst(); scene.add(burst.mesh);
const sparks = makeSparks(scene);

function dispose(root){
 root.removeFromParent();root.traverse(m=>{
   if(m.isMesh){m.geometry?.dispose();m.material?.map?.dispose();if(!m.material?.vertexColors)m.material?.dispose?.()}
 });
}
function makeKeeper(shirt){
 const k=makePlayer({shirt,shorts:0x10142e,socks:shirt,gloves:0xffffff,trim:0x10142e,boots:0xf4f7fb,sleeves:1,skin:'#c98d5e',cut:'short',hair:'#17100c',number:1,name:'Keeper',ink:'#10142e',outline:'#ffffff'},4);
 k.shirt=shirt;scene.add(k.root);return k;
}
let keeper=makeKeeper(0x26f598),kicker;
const tall=new THREE.Group();scene.add(tall); // makes one keeper a giant
let hoopMesh=null,sheetMesh=null,pal=null;
// an arrow over the friend, and a ring at his feet
const mark=new THREE.Group();{const m=new THREE.MeshBasicMaterial({color:0xffe23d,toneMapped:false}),a=new THREE.Mesh(new THREE.ConeGeometry(.26,.5,4),m),o=new THREE.Mesh(new THREE.RingGeometry(.55,.72,40),m);a.rotation.x=Math.PI;o.rotation.x=-Math.PI/2;mark.add(a,o)}mark.visible=false;scene.add(mark);
const target=new THREE.Mesh(new THREE.TorusGeometry(.57,.055,8,48),new THREE.MeshBasicMaterial({color:0xffde36,toneMapped:false}));
scene.add(target);
const room=new THREE.Scene(),roomCam=new THREE.PerspectiveCamera(35,1,.1,45);
room.background=new THREE.Color(0x111e3b);
const roomSky=new THREE.HemisphereLight(0xfff0dc,0xb0763a,.9);room.add(roomSky);
// a coloured spotlight behind whatever is for sale
const halo=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{c:{value:new THREE.Color(0x2f6fd6)},t:{value:0}},vertexShader:'varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;uniform vec3 c;uniform float t;void main(){float r=length(u),a=atan(u.y,u.x);float ray=.5+.5*sin(a*9.+t*.5);float k=smoothstep(1.,.05,r);gl_FragColor=vec4(c*(1.1+.5*ray*k)+vec3(.35)*smoothstep(.45,.0,r),k*(.62+.22*ray));}'}));halo.position.z=-.8;halo.visible=false;room.add(halo);
const keyLight=new THREE.DirectionalLight(0xffe9cc,2.3);keyLight.position.set(2.2,5.5,4.5);room.add(keyLight);
const rim=new THREE.DirectionalLight(0xffc27a,1.5);rim.position.set(-3,4,-4);room.add(rim);
let roomOn=false;
const spot=new THREE.Vector3(),look=[0,0,4];
let kit={},turn=0;
// everything the player has on, for a set of choices
function outfit(kit){
 const val=c=>catalog[c][kit[c]||0][2],shirt=val('Kits'),n=kit.Kits||0;
 return {shirt,trim:['#ffffff','#ffffff','#c4fa46','#ff3d6e','#10142e'][n],style:['stripes','sash','chev','fade','bolt'][n],shorts:['#101d52','#ffffff','#19213b','#10142e','#10142e'][n],socks:shirt,boots:val('Boots'),bootKind:kit.Boots||0,...pickedHero().look,hair:kit.Hair?val('Hair'):pickedHero().look.hairColor,cut:pickedHero().look.hair,gloves:val('Gloves')||undefined,band:kit.Bands?val('Bands'):undefined,number:save.number,name:save.tag};
}
const art=makeShopArt(renderer,outfit);
function picture(c,i){const row=c==='Shots'?[SHOTS[i][0],[0,250,900,400,600,750,2000][i],SHOTS[i][1]]:catalog[c][i],me=c==='Shots'||c==='Balls'||c==='Skills'?'':pickedHero().id+save.number+save.tag+(c==='Kits'?'':c==='Moves'||c==='Gloves'?save.kit.Kits||0:''),key=(c+i+me).replace(/[^\w]/g,'_');
 const src=art.get(key,{cat:c,i,cost:row[1],kit:c==='Shots'?{color:row[2]}:{...save.kit,Bands:c==='Hair'?0:save.kit.Bands,[c]:i}});return '<img class="art'+(src?' in':'')+'" data-art="'+key+'" alt="" '+(src?'src="'+src+'"':'')+'>'}
function dress(preview=null){
 kit={...save.kit,...preview};
 if(kicker)kicker.free();
 kicker=makePlayer(outfit(kit));
 if(page==='Locker'&&cat==='Shots'&&G.state==='hub')tint(pick);else dressBall();
}
function colorCycle(){ballMesh.material.userData.t.value=time;if(kit.Balls===5&&ballMesh.material.userData.skin.value===5)trail.mesh.material.uniforms.color.value.setHSL(time*.5%1,1,.6)}
function view(cam,centerX,centerY,height){
 const w=window.innerWidth,h=window.innerHeight;
 cam.aspect=w/h;cam.fov=2*Math.atan(height/8)*180/Math.PI;
 cam.setViewOffset(w,h,w/2-centerX,h/2-centerY,w,h);cam.updateProjectionMatrix();
}
let heroRect;
let glad=0;
function drawRoom(dt){
 const {x,y,width:w,height:h}=heroRect;
 const home=page==='Journey',lk=page==='Locker',cam=roomCam,C=lk?cat:'';
 const Z={Kits:[1.12,1.75],Boots:[.20,.86],Hair:[1.60,1.12],Bands:[1.60,1.12],Gloves:[1.10,1.55],Balls:[.62,1.5],Shots:[.80,1.7],Moves:[1.05,2.75]}[C]||[.98,2.35],height=window.innerHeight*Z[1]/Math.max(100,h),orbOnly=C==='Balls'||C==='Shots';
 view(cam,x+w*(home?.765:.5),y+h*.51,height);
 cam.position.set(0,C==='Boots'?.75:1.16,4);cam.lookAt(0,Z[0],0);
 kickerIdle(kicker,spot,look,time,save.foot);
 const face=turn+(home?-.52:C==='Boots'?-.95:-.3)+.17*Math.sin(time*1.3);kicker.root.rotation.y=face;smile(kicker,.55,.05);blink(kicker,dt);
 if(glad>0){glad-=dt;celebrate(kicker,kit.Moves||0,1-Math.max(0,glad)/1.5,spot.x,spot.z,face)}else if(C==='Moves')celebrate(kicker,kit.Moves||0,(time%2)/2,spot.x,spot.z,face);
 kicker.root.visible=!orbOnly;halo.visible=orbOnly||C==='Skills';
 if(halo.visible){halo.position.set(0,C==='Skills'?1.05:Z[0],-.8);halo.scale.setScalar(Z[1]*(C==='Skills'?1.9:1.25));halo.material.uniforms.t.value=time;halo.material.uniforms.c.value.set(C==='Shots'?SHOTS[pick][1]:C==='Balls'?['#2f6fd6','#1fa57a','#8b46e0','#f0a51c','#12b7d8'][tier(catalog.Balls[pick][1])]:'#f0a51c')}
 ballMesh.visible=!lk||orbOnly||cat==='Skills'||cat==='Moves'||cat==='Skin'||cat==='Cups';
 ballMesh.position.set(-.37,.143,.19);ballMesh.scale.setScalar(1.3);ballMesh.rotation.y=time*.75;
 trail.mesh.visible=C==='Shots';
 if(C==='Balls'){ballMesh.position.set(0,.62+.04*Math.sin(time*2),0);ballMesh.scale.setScalar(4.2);ballMesh.rotation.x=.3}
 if(C==='Shots'){ // the shot, flown again and again
  const q=time%2.1/1.25,u=Math.min(1,q),b=ballMesh.position,W=.5;if(q<(drawRoom.q||0)){trail.clear();if(roomSparks)roomSparks.boom(pick,{x:-W,y:.55,z:0},26)}drawRoom.q=q;
  const X=-W+2*W*u,Y=.5;b.set(X,Y+.5*u,0);
  if(pick===1)b.set(-W*.6+1.0*W*u-Math.sin(Math.PI*u)*.4,Y+.66*u,0);
  if(pick===2){const v=Math.min(1,q*2.2);b.set(-W+2*W*v,Y+.55*v,0)}
  if(pick===3)b.set(X,Y+Math.sin(Math.PI*Math.pow(u,.62))*.66,0);
  if(pick===4)b.set(X+.07*Math.sin(u*22),Y+.52*u+.07*Math.cos(u*19),0);
  if(pick>4){const v=Math.min(1,q*1.8);b.set(-W+2*W*v,Y+.34*v+.1*Math.sin(v*3),0)}
  ballMesh.scale.setScalar(1.35);ballMesh.rotation.x=-time*9;trail.push(b);trail.fade=1;trail.update(cam);
  if(roomSparks){if(q<1)roomSparks.trail(pick,b,null,dt*.6);roomSparks.step(dt,cam)}
 }else if(roomSparks)roomSparks.clear(),roomSparks.step(0,cam);
 colorCycle();
 if(home){
  kicker.root.position.z=16;ballMesh.position.z+=16;
  cam.position.z+=16;
  W.update(time,dt);W.render(scene,cam);
 }else{const ex=renderer.toneMappingExposure;renderer.toneMappingExposure=1.18;W.render(room,cam);renderer.toneMappingExposure=ex}
}
let roomSparks=null;
function openRoom(){if(roomOn)return;roomOn=true;roomSparks=makeSparks(room,160,.42);roomSparks.resize(window.innerHeight*quality.ratio);dressRoom(room,renderer)}

let wallMeshes = [];

/* ---------------- game state ---------------- */

const G = {
  mode: "menu",          // menu | career | streak
  state: "idle",         // idle | aim | runup | flight | result | replay | over
  L: null, kick: 0, goals: 0, score: 0, streak: 0, streakSeed: 1,
  ball: null, shot: null, S: null, K: null, wall: [], pending: null,
  kickT: -1, resultT: 0, timeScale: 1, slow: false, rec: [], lastGoal: null, best: 0,
};
const tmpV = new THREE.Vector3(), tmpQ = new THREE.Quaternion();
const camPos = new THREE.Vector3(), camLook = new THREE.Vector3();
const goalC = new THREE.Vector3(0, 1.2, 0);

function forward(b) { const f = new THREE.Vector3(-b[0], 0, -b[2]); return f.normalize(); }
function rightOf(f) { return new THREE.Vector3(-f.z, 0, f.x); }

const fair=()=>G.mode==='cup'||G.mode==='duel';   // no boosts
const footNow=()=>G.mode==='duel'&&duel&&duel.who==='rival'?duel.foot:save.foot;
function layout(L) {
  G.L=L;fill.intensity=.5;
  if(!fair()&&(skill(0)||L.mate||L.swing||L.ring||L.wind&&L.main==='i'))L.guide='full';
  W.crowd.forEach(m=>{m.visible=true;m.userData.share([.30,.42,.55,.66,.74,.82,.92,1,1,1][L.r])});
  keeper.root.visible=!L.empty;
  target.visible=skill(4)&&!fair()&&!L.sheet&&!L.mate&&!L.swing;
  target.position.set(2.6*L.wallSide,1.61,.1);
  const shirt=[0x9a5a2c,0xef6834,0x9fe8ff,0xffea35,0x7b3ff0,0xff5a3c,0x8a5a30,0xf11487,0xffb40c,0xe8ecff][L.boss?L.r:0]&&(L.boss?[0x9a5a2c,0xef6834,0x9fe8ff,0xffea35,0x7b3ff0,0xff5a3c,0x8a5a30,0xf11487,0xffb40c,0xe8ecff][L.r]:0x26f598);
  if(keeper.shirt!==shirt){keeper.free();tall.remove(keeper.root);keeper=makeKeeper(shirt);}
  tall.add(keeper.root);
  keeper.root.visible=!L.empty;
  scene.add(kicker.root,ballMesh,trail.mesh);trail.mesh.visible=ballMesh.visible=kicker.root.visible=true;ballMesh.scale.setScalar(1);
  W.setSky(L.place||'day');W.wind(L.wind?L.wind[0]:0);windSign(L);
  // wall
  wallMeshes.forEach(m=>m.free()); wallMeshes = [];
  G.wall = men(L); G.clock = 0;
  G.wall.forEach((w, i) => {
    const at=[w.x,w.z,Math.atan2(L.ball[0] - w.x, L.ball[2] - w.z)];let pl;
    if(w.k){const root=thing(w.k,i);root.position.set(w.x,0,w.z);root.rotation.y=at[2];pl={root,thing:1,free(){drop(root)}}}
    else{pl = makePlayer({...L.kit,trim:0xffffff,style:['half','hoops','sash','stripes'][L.index%4]}, i * 3 + L.index + 7);
    pl.P.detail(false);wallAt(pl,...at,0,i)}
    pl.at=at;scene.add(pl.root); wallMeshes.push(pl);
  });
  if(hoopMesh){drop(hoopMesh);hoopMesh=null} if(L.ring){hoopMesh=hoop(L.ring);scene.add(hoopMesh)}
  if(sheetMesh){drop(sheetMesh);sheetMesh=null} if(L.sheet){sheetMesh=sheet(L.sheet,P.HALF*2,P.GOAL_H);scene.add(sheetMesh)}
  if(pal){pal.free();pal=null} if(L.mate){const me=pickedHero().id,q=PALS.filter(x=>x.id!==me)[(L.index+L.kick)%3];pal=makePlayer({...outfit(kit),...q.look,hair:q.look.hairColor,cut:q.look.hair,number:[7,9,11][L.kick],name:q.name},3);scene.add(pal.root);friend(pal,palAt(L),0,-9,null,L.ball)}
  // keeper
  G.K = goalie(L); const big=L.giant?1.2:1; tall.scale.setScalar(big); tall.position.set(G.K.x0*(1-big),0,G.K.z*(1-big));
  keeperPose(keeper, G.K, 0);
  // ball and kicker
  G.ball = P.makeBall(L.ball);
  ballMesh.position.set(...L.ball); ballMesh.quaternion.identity();
  const f = L.mate ? new THREE.Vector3(L.mate.x-L.ball[0],0,L.mate.z-L.ball[2]).normalize() : forward(L.ball), r = rightOf(f);
  const b = new THREE.Vector3(...L.ball);
  G.kickFrom = waitSpot(L.ball, f, footNow());
  kickerIdle(kicker, G.kickFrom, L.ball, 0, footNow());
  kicker.root.visible = true;
  trail.clear(); guide.hide();
  W.aimShadow(new THREE.Vector3(L.ball[0] * 0.5, 0, L.ball[2] * 0.5), Math.max(18, L.ball[2] * 0.65 + 6));
  aimCamera(true);
  G.timeScale = 1; G.slow = false; W.cheer.value = 0;
}

const PALS=HEROES;
const palAt=(L,h)=>{const s=Math.sign(L.ball[0])||1;return {x:L.mate.x-s*1.1,z:L.mate.z+.9,hx:h?h[0]:L.mate.x,hz:h?h[2]:L.mate.z}};
function windSign(L){const e=$('#wind');e.hidden=!L.wind;if(L.wind){const v=L.wind[0];e.innerHTML='<svg viewBox="0 0 48 24" style="transform:scaleX('+(v>0?1:-1)+')"><path d="M3 8h27a5 5 0 10-5-5M3 14h36m-7-6 7 6-7 6M3 20h16"/></svg><b>'+(Math.abs(v)>3?'Strong wind':'Wind')+'</b>'}}
function aimCamera(snap) {
  const A = aimOf(G.L), goalC = new THREE.Vector3(G.L.mate ? A.x : 0, 1.2, G.L.mate ? A.z : 0), forward = b => new THREE.Vector3(goalC.x - b[0], 0, goalC.z - b[2]).normalize();
  const b = new THREE.Vector3(...G.L.ball), f = forward(G.L.ball), r = rightOf(f);
  const portrait = camera.aspect < 1;
  const wide = lens > 1, far = G.L.swing || G.L.mate, back = (portrait ? 6.55 : wide ? 7.6 : 5.0) + (far ? 2.2 : 0), up = (portrait ? 2.55 : wide ? 2.45 : 2.1) + (G.L.swing ? 1.1 : G.L.mate ? .5 : 0);
  const p = b.clone().addScaledVector(f, -back); p.y = up; p.x = clamp(p.x, -36.4, 36.4);
  const look = b.clone().lerp(goalC, portrait ? 0.5 : 0.55); look.y = portrait ? 0.55 : 0.35;
  if (wide) { // ball low on the screen, whatever the distance
    const down = Math.atan2(up - 0.11, back) - (far ? 12.4 : 9.2) * Math.PI / 180; look.copy(p).addScaledVector(f, 10); look.y = up - 10 * Math.tan(down);
  }
  if (snap) { camPos.copy(p); camLook.copy(look); }
  G.aimCam = { p, look };
}

/* ---------------- swipe to shoot ---------------- */

let touch = null;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
function toScreen(v) {
  tmpV.copy(v).project(camera);
  return { x: (tmpV.x + 1) / 2 * window.innerWidth, y: (1 - tmpV.y) / 2 * window.innerHeight };
}
function groundX(sx, sy) {
  const ndc = new THREE.Vector3(sx / window.innerWidth * 2 - 1, -(sy / window.innerHeight * 2 - 1), 0.5).unproject(camera);
  const dir = ndc.sub(camera.position).normalize();
  // where the line of sight meets the line he aims at, measured along it
  const A = aimOf(G.L), o = A.to(camera.position.x, camera.position.z), d = A.to(A.x + dir.x, A.z + dir.z), t = -o[1] / d[1];
  return o[0] + d[0] * t;
}
function gauss() { return (Math.random() + Math.random() + Math.random() - 1.5) / 0.5; }

function shotFromSwipe(pts, final) {
  if (pts.length < 2) return null;
  let s = 0;
  while (s < pts.length - 1 && Math.hypot(pts[s].x - pts[0].x, pts[s].y - pts[0].y) < 6) s++;
  s = Math.max(0, s - 1);
  const a = pts[s], b = pts[pts.length - 1], H = window.innerHeight * (lens > 1 ? 2.05 : 1); // on a wide phone a swipe to the top of the goal still means the top of the goal
  const cx = b.x - a.x, cy = b.y - a.y, L = Math.hypot(cx, cy);
  if (L < H * 0.06) return final ? { error: "Swipe further, from the ball towards the goal" } : null;
  if (cy > -L * 0.3) return { error: "Swipe up towards the goal" };
  const dur = Math.max(0.06, (b.t - a.t) / 1000);
  const sp = (L / H) / dur;
  let speed = 16 + 15.5 * Math.pow(clamp((sp - 0.5) / 2.3, 0, 1), 0.85);
  // left and right: where the swipe's line meets the goal on screen
  const bs = toScreen(new THREE.Vector3(...G.L.ball)), A = aimOf(G.L), gs = toScreen(new THREE.Vector3(A.x, 1.2, A.z));
  const ux = cx / L, uy = Math.min(cy / L, -0.3);
  const sx = bs.x + ux * (gs.y - bs.y) / uy;
  let tx = clamp(groundX(sx, gs.y), -9, 9);
  // height: the longer the swipe, the higher
  let ty = clamp(0.12 + (L / H - 0.09) / 0.27 * 2.35, 0.12, 4.4);
  // bend: how far the finger bowed out from the straight line
  let dev = 0;
  for (let i = s; i < pts.length; i++) {
    const qx = pts[i].x - a.x, qy = pts[i].y - a.y;
    const d = (cx * qy - cy * qx) / L;
    if (Math.abs(d) > Math.abs(dev)) dev = d;
  }
  const c = dev / L;
  let wy = Math.sign(c) * Math.pow(clamp((Math.abs(c) - 0.02) / 0.24, 0, 1), 0.85) * 62;
  // a flick that speeds up at the end puts topspin on it, so it dips
  let top = 0;
  if (pts.length - s > 5 && L > H * 0.14) {
    let acc = 0, t65 = null;
    for (let i = s + 1; i < pts.length; i++) {
      acc += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
      if (acc >= L * 0.65 && t65 === null) t65 = pts[i].t;
    }
    if (t65 !== null && b.t > t65) {
      const v1 = 0.65 / Math.max(0.02, (t65 - a.t) / 1000), v2 = 0.35 / Math.max(0.01, (b.t - t65) / 1000);
      const ratio = v2 / v1;
      if (ratio > 1.8) top = clamp((ratio - 1.8) / 1.5, 0.35, 1);
    }
  }
  if(!fair()){
    const grown=Math.max(0,powers().shot);up=gear(save.kit);wy=clamp(wy*(1+.25*grown)*up.curve,-BEND,BEND);speed=Math.min(TOP,speed+1.6*grown+up.speed); // the player's own shot, brought on in every game
    if(G.L.mate){tx*=.7;ty=clamp(ty+(1.9-ty)*(G.L.aid?.65:.4),.6,3)}
    else if(G.L.swing){const s=-Math.sign(G.L.ball[0]);if(wy*s>-12)wy=s*Math.max(58,Math.abs(wy));const z=clamp(tx*s*.6,-2.2,2.4);tx=s*z;ty=clamp(ty,.7,2)}
    else if(G.L.empty&&!G.L.sheet&&!G.L.ring||G.L.aid>=2){tx=clamp(tx,-3.21,3.21);ty=clamp(ty,.22,2.09)}
    else if(G.L.aid&&(G.L.n<16||G.miss>0)){ty=clamp(ty,.17,2.23);tx=clamp(tx,-3.48,3.48)}
  }
  if(!G.L.mate&&!G.L.swing){tx=clamp(tx,-3.45,3.45);ty=clamp(ty,.17,2.22)}
  if(G.L.long)speed=Math.max(speed,27.5); if(G.L.swing)speed=Math.max(27,speed); if(G.L.mate)speed=Math.max(23.5,speed);
  const at=Math.round(((G.clock||0)+KICK_AT)*1000)/1000,moving=G.wall.some(m=>m.mv);
  return intent(G.L,[tx,ty,speed,wy,top,G.power||0,moving?at:0]);
}

function drawSwipe(fade = 1) {
  const k = swipe.width / window.innerWidth;
  sg.clearRect(0, 0, swipe.width, swipe.height);
  if (!touch || touch.pts.length < 2) return;
  const pts = touch.pts;
  sg.lineCap = "round"; sg.lineJoin = "round";
  for (let i = 1; i < pts.length; i++) {
    const t = i / pts.length;
    sg.strokeStyle = `rgba(255,255,255,${(0.25 + 0.65 * t) * fade})`;
    sg.lineWidth = (4 + 10 * t) * k;
    sg.beginPath(); sg.moveTo(pts[i - 1].x * k, pts[i - 1].y * k); sg.lineTo(pts[i].x * k, pts[i].y * k); sg.stroke();
  }
}

canvas.addEventListener("pointerdown", e => {
  unlock();
  if (G.state !== "aim"||duel&&!duel.go||G.paused||touch&&!touch.done) return;
  touch = { id: e.pointerId, pts: [{ x: e.clientX, y: e.clientY, t: performance.now() }] };
  canvas.setPointerCapture(e.pointerId);
  hideHint();
});
canvas.addEventListener("pointermove", e => {
  if (!touch || e.pointerId !== touch.id) return;
  const list = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
  for (const c of list.length ? list : [e]) touch.pts.push({ x: c.clientX, y: c.clientY, t: c.timeStamp || performance.now() });
  touch.dirty = true;
});
function endSwipe(e) {
  if (!touch || e.pointerId !== touch.id) return;
  touch.pts.push({ x: e.clientX, y: e.clientY, t: e.timeStamp || performance.now() });
  const shot = shotFromSwipe(touch.pts, true);
  touch.fade = 1; touch.done = true;
  guide.hide();
  if (!shot || shot.error) { showHint();if (shot && shot.error) toast(shot.error, "tip"); return; }
  startKick(shot);
}
canvas.addEventListener("pointerup", endSwipe);
canvas.addEventListener("pointercancel", e => { if (touch && e.pointerId === touch.id) { touch = null; guide.hide(); drawSwipe(); } });

function updateGuide() {
  if (!touch || !touch.dirty || touch.done) return;
  if(G.power){if(performance.now()-(touch.at||0)<130)return;touch.at=performance.now()}
  touch.dirty = false;
  const shot = shotFromSwipe(touch.pts, false);
  if (!shot || shot.error) { guide.hide(); return; }
  const p = P.path(G.L.ball, shot.v, shot.w, world(G.L, shot.at), G.L.long||G.L.grav ? 3.4 : 2.4, 1 / 60, shot);
  const upto = G.L.guide === "full" || shot.s ? 1 : G.L.guide === "short" ? 0.45 : 0.22;
  guide.show(p.pts, upto, G.L.guide === "full" && !!p.hit);
}

/* ---------------- the kick ---------------- */

function startKick(shot) {
  G.shot = shot; G.state = "runup"; G.kickT = 0; G.rec = [];
  G.plan = fitPlan(kicker, planKick(G.L.ball, shot, footNow(), G.kickFrom), G.L.ball, shot);
  if(shot.s)G.power=0;else toast(STRIKE_NAME[G.plan.type], "tag");
  drawPower();G.S=stage(G.L,shot);G.ball=G.S.b;G.K=G.S.world.keeper||G.K;G.meet=G.headAt=null;
  if(G.L.mate){const q=stage(G.L,shot);for(let i=0;i<900&&!q.result&&!q.flags.head;i++)P.step(q,1/240);if(q.flags.head){G.meet=q.time;G.headAt=[...q.b.p]}}
  sfx.tension();
  hud.hint.hidden = true;
  if(G.mode==='duel')duelSent();
}

function launch() {
  const b = G.ball;
  b.v = [...G.shot.v]; b.w = [...G.shot.w]; b.knuckle = G.shot.knuckle; b.blast = G.shot.blast; b.t = 0; tint(G.shot.s);
  sfx.kick(G.shot.speed / 28);
  if(G.shot.s){const p=ballMesh.position;sparks.boom(G.shot.s,{x:p.x,y:Math.max(.06,p.y-.05),z:p.z});shake=.45;superName(G.shot.s);flash(SHOTS[G.shot.s][1]);sfx.thud(1)}
  G.state = "flight"; G.flightT = 0; G.timeScale = SLOW_RATE;
  trail.clear();
}

const STEP = 1 / 240;
const STRIKE_SLOW = 0.17, SLOW_RATE = 0.3;     // slow motion around the strike
let acc = 0;
function physics(dt) {
  acc += dt;
  while (acc >= STEP) {
    acc -= STEP;
    P.step(G.S, STEP);
    spinBall(STEP);
    for (const ev of G.S.ev.splice(0)) onEvent(ev);
  }
}

function spinBall(dt) {
  const b = G.ball;
  tmpV.set(b.w[0], b.w[1], b.w[2]);
  if (b.p[1] <= P.R + 0.005) tmpV.add(new THREE.Vector3(b.v[2], 0, -b.v[0]).multiplyScalar(1 / P.R));
  const a = tmpV.length();
  if (a > 0.01) { tmpQ.setFromAxisAngle(tmpV.multiplyScalar(1 / a), a * dt); ballMesh.quaternion.premultiply(tmpQ); }
}

// ---- super shots
function tint(s){const c=s?SHOTS[s][1]:null;ballMesh.scale.setScalar(s?1.12:1);if(c){trail.mesh.material.uniforms.color.value.set(c).multiplyScalar(1.7);ballMesh.material.userData.skin.value=0;ballMesh.material.color.set(c).lerp(new THREE.Color(0xffffff),.35)}else dressBall()}
function dressBall(){const n=kit.Balls||0;ballMesh.material.userData.skin.value=n;ballMesh.material.color.setHex(0xffffff);trail.mesh.material.uniforms.color.value.set(catalog.Balls[n][2])}
function knock(i,v){const m=wallMeshes[i];if(m&&!m.down){const l=Math.hypot(v[0],v[2]);m.down={t:0,x:v[0]/l,z:v[2]/l,s:(i%2?1:-1)*(.5+i*.2)}}}
function tumble(m,dt){const d=m.down;d.t+=dt;const k=Math.min(1,d.t/.75),q=1-(1-k)*(1-k),o=m.root;o.rotation.order='YXZ';o.position.x+=d.x*2.6*q-d.z*d.s*q;o.position.z+=d.z*2.6*q+d.x*d.s*q;o.position.y+=Math.sin(Math.PI*k)*.85+.12*k;o.rotation.x=-1.52*Math.min(1,k*1.25);o.rotation.y+=d.s*q*.9}
const free=()=>G.mode==='practice';
// super shots need power: the bar over the buttons, and what each one costs
const can=i=>free()||COST[i]<=G.en,bolt='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2L5 14h6l-1 8 9-13h-6z"/></svg>';
const noSuper=()=>!!(G.L.mate||G.L.swing||G.L.sheet||G.L.ring);
function drawPower(){
 const e=$('#power');e.hidden=G.state!=='aim'||noSuper()||G.mode==='duel'&&duel&&duel.who==='rival';if(e.hidden)return;
 e.innerHTML=(free()?'<small>Super shots</small>':'<section class="'+(G.en===FULL?'full':'')+'" aria-label="Power '+G.en+' of '+FULL+'">'+bolt+[1,2,3].map(i=>'<i class="'+(i<=G.en?'on':'')+(i>(G.shown??G.en)&&i<=G.en?' new':'')+'"></i>').join('')+(G.en===FULL?'<b>Pick any!</b>':'')+'</section>')+'<div>'+SHOTS.map((x,i)=>i?btn('super'+i,'<i class="orb" style="--c:'+x[1]+'">'+orbs[i]+'</i>'+(free()?'':'<em>'+bolt.repeat(COST[i])+'</em>')+'<span>'+x[0]+'</span>',(G.power===i?'on':'')+(can(i)?'':' gone'),'aria-pressed="'+(G.power===i)+'"'):'').join('')+'</div>';G.shown=G.en;
}
function superName(i){const e=$('#super');e.hidden=false;e.style.setProperty('--c',SHOTS[i][1]);e.innerHTML='<b>'+SHOTS[i][0]+'!</b>';e.className='';void e.offsetWidth;e.className='go';clearTimeout(superName.t);superName.t=setTimeout(()=>e.hidden=true,1500)}
function flash(c){const e=$('#flash');e.style.setProperty('--c',c);e.className='';void e.offsetWidth;e.className='go'}
const orb=d=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>',orbs=['',orb('M5 21C3 12 9 4 19 4m-5-2 5 2-3 5'),orb('M13 2L5 14h6l-1 8 9-13h-6z'),orb('M3 19C6 4 14 3 17 15m-4-2 4 4 3-5'),orb('M6 21V10a6 6 0 0112 0v11l-3-2-3 2-3-2zM10 10v1m4-1v1'),orb('M3 5h7v5H3zM14 5h7v5h-7zM3 14h5l2 3-2 3H3zM21 14h-4l-2 3 2 3h4z'),orb('M4 18L3 7l5 4 4-7 4 7 5-4-1 11z')];
let shake = 0;
function onEvent(ev) {
  switch (ev.type) {
    case "bounce": sfx.bounce(Math.min(1, ev.speed / 6)); break;
    case "wall": sfx.thud(Math.min(1, ev.speed / 20)); sfx.ooh(); break;
    case "blast": G.wall.forEach((w,i)=>{if(Math.hypot(w.x-ev.who.x,w.z-ev.who.z)<.62)knock(i,G.shot.v)});sfx.thud(1);if(!shake){burst.fire(new THREE.Vector3(ev.p[0],.6,ev.p[2]),70,.3)}shake=.5;break;
    case "post": case "bar": sfx.post(); shake = 0.35; break;
    case "save": sfx.glove(); sfx.ooh(); shake = 0.15; break;
    case "catch": sfx.glove(); sfx.ooh(); break;
    case "net": sfx.net(); W.netHit(ev.p, ev.v); break;
    case "goal": sfx.goal(); W.cheer.value = 1; burst.fire(new THREE.Vector3(0, 2.5, -1), 220); break;
    case "board": sfx.board(); break;
    case "ring": sfx.star(1); burst.fire(new THREE.Vector3(...ev.p), 60, .3); if(hoopMesh)hoopMesh.userData.hit=1; toast("Through the hoop!","super"); break;
    case "sheet": sfx.board(); if(sheetMesh){sheetMesh.userData.amp=.55;sheetMesh.userData.p=[ev.p[0],ev.p[1]];sheetMesh.userData.t=0} break;
    case "head": sfx.kick(.7); trail.clear(); toast(ev.q>.6?"What a header!":"Header!","super"); break;
  }
}

/* ---------------- scoring ---------------- */

const STRIKE_NAME = { inside: "Inside of the foot", outside: "Outside of the foot", laces: "Laces", dip: "Dipping shot", knuckle: "Knuckleball" };
const WORDS = { goal: "GOAL!", save: "Saved!", wall: "Hit the wall", post: "Off the post!", over: "Over the bar", wide: "Wide", short: "Too soft", sheet: "Hit the sheet", noring: "Through the hoop first!" };

function readyKick() {
  G.state = "aim"; G.power=noSuper()?0:G.want||0; G.want=0; tint(G.power); touch = null; kicker.mood=null; drawSwipe();
  G.ball = P.makeBall(G.L.ball); G.S = null;
  G.K = goalie(G.L);
  ballMesh.position.set(...G.L.ball); ballMesh.quaternion.identity();
  kicker.root.position.copy(G.kickFrom); kicker.root.visible = true;
  trail.clear(); sparks.clear(); guide.hide(); W.cheer.value = 0;
  aimCamera(false);
  hudUpdate();if(G.en===FULL&&(G.shown??0)<FULL&&!noSuper()&&!free()){sfx.star(3);toast('Power full! Pick any super shot','super')}drawPower();
  document.body.dataset.state = "play";
  showHint();
  if(G.kick&&G.L.how&&G.L.kind!==G.told){G.told=G.L.kind;speak(G.L.how[1])}
  if(!G.kick){sfx.whistle();sfx.intro(G.L.r%6)}
}
/* ---------------- frame loop ---------------- */

let last = performance.now(), time = 0, frames = 0, slowFrames = 0, tuned = false;
function frame(now) {
  requestAnimationFrame(frame);
  let dt = Math.min(0.05, (now - last) / 1000); last = now;
  if(G.paused)return;
  colorCycle();
  time += dt;
  if(G.state==='hub'){if(!document.hidden){if(art.busy())art.step();drawRoom(dt)}return}
  if(G.state==='over'){return}
  if(G.state==='dance'){dance(dt);return}
  if(G.state==='aim'&&target.visible)target.rotation.z=time;
  if(G.power&&(G.state==='aim'))sparks.charge(G.power,ballMesh.position,dt);
  if(G.state==='aim'){aimCamera(true);if(!G.paused)G.clock=(G.clock+dt)%(G.wall[0]&&G.wall[0].mv?G.wall[0].mv[2]*8:20)}
  autoQuality(dt);
  if(G.mode==='duel')duelClock();

  let impactFrame = false;
  if (G.state === "runup") {
    // the last moments before the strike run in slow motion, so the foot can be seen
    G.kickT = Math.min(KICK_AT, G.kickT + dt * (G.kickT > KICK_AT - STRIKE_SLOW ? SLOW_RATE : 1));
    kickerAt(kicker, G.plan, G.kickT, time);
    if (G.kickT >= KICK_AT) { impactFrame = true; acc = 0; launch(); }
  } else if (G.state === "aim" || G.state === "idle") {
    if (G.L) kickerIdle(kicker, G.kickFrom, G.L.ball, time, footNow());
  } else if (G.plan) {
    G.kickT += dt * (G.state === "flight" || G.state === "result" ? G.timeScale : 1);
    kickerAt(kicker, G.plan, G.kickT, time);
  }

  if (G.state === "flight" || G.state === "result") {
    // slow motion as the ball arrives at the goal
    const b = G.ball;
    const near = b.p[2] < 4.5 && b.p[2] > -1.2 && b.v[2] < 0 && Math.abs(b.p[0]) < P.HALF + 1.5 && b.p[1] < P.GOAL_H + 1 && !G.S.flags.wall;
    const want = skill(3)&&!fair()&&!G.S.result ? 0.31 : G.flightT < 0.16 && !G.S.result ? SLOW_RATE : near && !G.S.result ? 0.28 : (G.S.result && G.S.result.kind === "goal" && G.resultT < 0.6 ? 0.45 : 1);
    G.timeScale += (want - G.timeScale) * Math.min(1, dt * 10);
    const sdt = impactFrame ? 0 : dt * G.timeScale;
    physics(sdt);
    G.flightT += sdt;
    const was=ballMesh.position.clone();ballMesh.position.set(...b.p);
    trail.push(ballMesh.position);
    if(G.shot.s&&!G.S.result)sparks.trail(G.shot.s,b.p?{x:b.p[0],y:b.p[1],z:b.p[2]}:ballMesh.position,b.v,Math.max(sdt,dt*.35));
    keeperPose(keeper, G.K, time, G.flightT, b, G.S.result&&G.S.result.kind==="goal");if(G.K.caught)ballMesh.position.copy(was).lerp(keeper.ballAt,1-Math.exp(-dt*G.timeScale*18));
    if (G.state === "flight" && G.S.result) finish(G.S.result);
    if (G.state === "result") {
      G.resultT += dt;
      trail.fade = Math.max(0, 1 - G.resultT / 2);
      if (G.resultT > (G.S.result.kind === "goal" ? 1.9 : 1.35)) { hideBig(); afterResult(); }
    }
  } else {
    keeperPose(keeper, G.K || { bx: 0, by: 0, th: 0, z: 0.45, mode: "ready", crouch: 0 }, time, G.state==="runup"?G.kickT-KICK_AT:-9, G.ball||(G.L&&{p:G.L.ball}));
  }

  const brace=G.state==='runup'?Math.min(1,Math.max(0,(G.kickT-KICK_AT+.16)/.16)):G.state==='flight'?Math.max(0,1-G.flightT/.9):0;
  const since=G.state==='flight'||G.state==='result'?G.S.time:-1,at=G.state==='aim'||!G.shot?G.clock||0:G.shot.at?G.shot.at+(G.state==='runup'?G.kickT-KICK_AT:G.S.time):0;
  if(hoopMesh){const u=hoopMesh.userData;hoopMesh.visible=G.state==='aim'||G.state==='runup'||camera.position.distanceTo(hoopMesh.position)>7;u.hit=Math.max(0,u.hit-dt*1.2);u.ring.material.color.setHex(u.hit||G.S&&G.S.flags.ring?0x7dff4a:0xffb01f);u.ring.scale.setScalar(1+.12*Math.sin(u.hit*18)*u.hit+(G.state==='aim'?.025*Math.sin(time*4):0))}
  mark.visible=!!(G.L&&G.L.mate&&(G.state==='aim'||G.state==='runup'));if(mark.visible){mark.position.set(pal.root.position.x,2.75+.12*Math.sin(time*5),pal.root.position.z);mark.rotation.y=time*2;mark.children[1].position.y=.03-mark.position.y}
  if(sheetMesh)shakeSheet(sheetMesh,dt*(G.timeScale||1));
  if(pal){friend(pal,palAt(G.L,G.headAt),time,G.state==='runup'?G.kickT-KICK_AT:since<0?-9:since,G.meet??null,G.state==='flight'&&!G.S.flags.head?G.ball.p:G.S&&G.S.flags.head?[0,0,0]:G.L.ball);blink(pal,dt);smile(pal,G.S&&G.S.result&&G.S.result.kind==='goal'?1:.3,.05)}
  wallMeshes.forEach((m,i)=>{{const w=G.wall[i];if(w&&(w.mv||w.jump)&&!m.down){const q=P.manAt(w,at,since);m.at[0]=q[0];m.at[1]=q[1];m.up=q[2]}}if(m.thing){if(m.down)tumble(m,dt*(G.timeScale||1));return}blink(m,dt);wallAt(m,...m.at,time,i,m.down?1:brace);if(m.up)m.root.position.y=m.up;if(m.down)tumble(m,dt*(G.timeScale||1))});blink(kicker,dt);blink(keeper,dt);
  updateCamera(dt);
  updateGuide();
  if (touch) { if (touch.done) { touch.fade -= dt * 3; drawSwipe(Math.max(0, touch.fade)); if (touch.fade <= 0) { touch = null; drawSwipe(); } } else drawSwipe(); }
  W.cheer.value = Math.max(0, W.cheer.value - dt * 0.22);
  W.update(time, dt);
  burst.update(dt * (G.timeScale || 1), time);sparks.step(dt,camera);
  trail.update(camera);
  W.render(scene, camera);
}

function updateCamera(dt) {
  const k = 1 - Math.exp(-dt * 3);
  if (G.state === "aim") {
    camPos.lerp(G.aimCam.p, k); camLook.lerp(G.aimCam.look, k);
  } else if (G.state === "runup") {
    // drift to the kicking foot's side and closer, to watch the strike
    const f = forward(G.L.ball), r = new THREE.Vector3(-f.z, 0, f.x);
    const bp = new THREE.Vector3(G.L.ball[0], 0, G.L.ball[2]);
    const tp = bp.clone().addScaledVector(f, -3.75 * lens).addScaledVector(r, footNow() * 1.72 * lens); tp.y = lens > 1 ? 1.5 : 1.28;
    const tl = bp.clone().addScaledVector(f, 0.32).addScaledVector(r, -footNow() * 0.20); tl.y = 0.75;
    const kk = 1 - Math.exp(-dt * 2.2);
    camPos.lerp(tp, kk); camLook.lerp(tl, kk);
  } else if (G.state === "flight" || G.state === "result") {
    const b = ballMesh.position;
    const f = G.L.mate && !G.S.flags.head ? new THREE.Vector3(G.L.mate.x-G.L.ball[0],0,G.L.mate.z-G.L.ball[2]).normalize() : forward(G.L.ball);
    // follow from behind, never going past the edge of the box
    const tp = new THREE.Vector3(b.x, 0, b.z).addScaledVector(f, -6.5 * lens);
    // keep to the kicking foot's side early on, so the camera doesn't pass through the kicker
    const gone = Math.min(1, Math.hypot(b.x - G.L.ball[0], b.z - G.L.ball[2]) / 12);
    tp.addScaledVector(new THREE.Vector3(-f.z, 0, f.x), footNow() * 0.9 * (1 - gone));
    tp.y = 2.4 + b.y * 0.35;
    if (tp.z < 9 * lens) tp.z = 9 * lens;
    const goalView = G.S.result && G.S.result.kind === "goal";
    if (goalView) tp.set(b.x * 0.4 + (b.x > 0 ? -2 : 2), 1.9, 7.5 * lens);
    camPos.lerp(tp, 1 - Math.exp(-dt * (goalView ? 1.2 : 2.2)));
    const tl = b.clone(); tl.y = Math.max(0.8, b.y * 0.8 + 0.3);
    if (goalView) tl.set(b.x * 0.6, 1.2, -1);
    camLook.lerp(tl, 1 - Math.exp(-dt * 5));
  } else if (G.state === "idle") {
    // menu: a slow look around the box
    const a = time * 0.08;
    camPos.set(Math.sin(a) * 22, 7 + Math.sin(time * 0.13) * 1.5, 14 + Math.cos(a) * 12);
    camLook.set(0, 1.5, 3);
  }
  camera.position.copy(camPos);
  if (shake > 0) { camera.position.x += (Math.random() - 0.5) * shake * 0.3; camera.position.y += (Math.random() - 0.5) * shake * 0.3; shake = Math.max(0, shake - dt * 1.5); }
  camera.lookAt(camLook);
  // never fill the screen with the kicker's back
  if (G.state === "flight" || G.state === "result") { tmpV.copy(kicker.root.position); tmpV.y += 1.1; kicker.root.visible = camera.position.distanceTo(tmpV) > 2.6; }
  else if (G.state !== "idle") kicker.root.visible = true;
}

// drop the resolution, then shadows, if the phone can't keep up
function autoQuality(dt) {
  if (tuned || G.state === "idle") return;
  frames++;
  if (dt > 1 / 40) slowFrames++;
  if (frames >= 120) {
    if (slowFrames > 50) {
      if (quality.glow) quality.glow = false;
      else if (quality.ratio > 1.05) { quality.ratio = Math.max(1, quality.ratio - 0.35); renderer.setPixelRatio(quality.ratio); resize(); }
      else if (renderer.shadowMap.enabled) { renderer.shadowMap.enabled = false; scene.traverse(o => { if (o.material) o.material.needsUpdate = true; }); tuned = true; }
      else tuned = true;
    } else tuned = true;
    frames = 0; slowFrames = 0;
  }
}

const $ = s => document.querySelector(s);
const hud = { level: $("#hudLevel"), balls: $("#hudBalls"), score: $("#hudScore"), hint: $("#hint"), big: $("#big"), toast: $("#toast") };

let toastTimer = 0;
function toast(text, kind) {
  hud.toast.textContent = text; hud.toast.className = "show " + (kind || "");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => { hud.toast.className = ""; }, 1800);
}

const hub=$('#hub'),overlay=$('#overlay'),hudBar=$('#hud'),coin='<i class="coin">★</i>';
const shapes={
 Journey:'M4 20V4l6-2 5 3 6-2v16l-6 2-5-3-6 2M10 2v16m5-13v16',
 Shop:'M4 7h16l1 14H3L4 7zm4 3V6a4 4 0 018 0v4',
 Locker:'M8 3L2 6l2 6 3-1v10h10V11l3 1 2-6-6-3a4 4 0 01-8 0z',
 Cup:'M7 3h10v6c0 8-10 8-10 0zM7 5H3q0 6 5 6m9-6h4q0 6-5 6m-4 4v5m-5 1h10',
 settings:'M3 7h5m4 0h9M3 17h10m4 0h4M8 5h4v4H8zm5 10h4v4h-4z',
 flip:'M3 10c2-6 15-6 18 0M3 6v4h4m14 4c-2 6-15 6-18 0m14 0h4v4',
 exit:'M15 4H4v16h11M9 12h13m-5-5 5 5-5 5',
 play:'M7 4v16l13-8z',pause:'M8 5v14M16 5v14',lock:'M6 10h12v11H6zM8 10V7a4 4 0 018 0v3'
};
function icon(name){return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${shapes[name]}"/></svg>`}
const btn=(action,body,cls='',attr='')=>`<button type="button" class="${cls}" data-do="${action}" ${attr}>${body}</button>`;
const ico=(action,id)=>btn(action,icon(id),'icon','aria-label="'+id+'"');
const stars=n=>[1,2,3].map(i=>'<span class="'+(i<=n?'lit':'dim')+'">★</span>').join('');
const amount=n=>coin+' '+n;
const tabs=['Journey','Locker','Cup'],TAB={Journey:'Play',Locker:'Locker',Cup:'Weekly Cup'};
let net=null,duel=null,D=null,asking=null,hallOpen=false;
let page=location.hash==='#shop'?'Locker':'Journey',cat='Kits',pick=save.kit.Kits||0,selected=save.unlocked-1,region=level(selected).r,playing=false;
function home(where='Journey',reset=true){V.tune(.45);duel=null;$('#vs').hidden=$('#clock').hidden=true;
 G.mode='menu';G.state='hub';G.paused=false;G.plan=null;touch=null;drawSwipe();guide.hide();trail.clear();target.visible=false;
 hideBig();hideHint();overlay.hidden=hudBar.hidden=true;hub.hidden=false;$('#power').hidden=true;G.power=0;
 page=where;turn=0;playing=false;
 if(reset){selected=save.unlocked-1;region=level(selected).r}
 render();net?.state();
}
function render(){
 const sc=$('#body')?.scrollTop||0,left=$('#cats')?.scrollLeft||0,strip=$('.cards'),sl=strip&&strip.dataset.c===cat?strip.scrollLeft:0;
 const ease=easeOf(save,selected),L=level(selected,save.age,false,0,0,ease),xp=save.xp,rank=1+Math.floor(xp/250);
 const total=save.stars.reduce((a,b)=>a+(b||0),0);
 const home=page==='Journey';
 hub.dataset.page=page;const wait=!connected?'<h2>Academy sync</h2><p>Waiting for your player profile.</p>'+btn('sync','Try again','primary'):'';
 if(home)hub.innerHTML=`<div id="head"><div class="top"><b class="badge">${rank}</b><div class="xp"><strong>${save.tag}</strong> <small>${xp%250} / 250 XP</small><div><i style="width:${xp%250/2.5}%"></i></div></div>${btn('Coins',amount(save.coins),'wallet')}${ico('settings','settings')}${linked?ico('exit','exit'):''}</div>
 <div id="hero"><div class="brand"><small>★ &nbsp; FREE KICK &nbsp; ★</small><h1>ROAD TO<br><em>GLORY</em></h1><div class="subtitle">From rookie to football legend</div></div></div></div>
 <div id="body"><div class="inner">${issue?'<div class="notice">'+issue+'</div>':''}${wait||journey(L,total)}</div></div>
 <nav>${tabs.map(name=>btn(name,icon(name)+TAB[name],name===page?'active':'')).join('')}</nav>`;
 else{openRoom();hub.innerHTML=`<div id="hero"></div><div class="ltop">${btn('Journey','‹','back','aria-label="Back"')}<div class="plate"><b>${save.tag}</b><i>${save.number}</i></div>${page==='Locker'&&!['Balls','Shots'].includes(cat)?ico('flip','flip'):''}</div>
 <section class="panel">${wait?'<div class="pg">'+wait+'</div>':page==='Locker'?locker(total):cup()}</section>`}
 heroRect=$('#hero').getBoundingClientRect();
 dress(page==='Locker'&&!['Skills','Shots','Skin','Cups'].includes(cat)?{[cat]:pick}:null);
 const place=home?scene:room;place.add(kicker.root,ballMesh);(home?scene:room).add(trail.mesh);trail.clear();keeper.root.visible=false;wallMeshes.forEach(m=>m.root.visible=false);for(const m of [hoopMesh,sheetMesh,pal&&pal.root,mark])if(m)m.visible=false;
 if(home){fill.intensity=.9;W.setSky(L.place);W.wind(0);$('#wind').hidden=true;W.crowd.forEach(m=>{m.visible=true;m.userData.share(1)});W.aimShadow(new THREE.Vector3(0,0,16),10)}
 if($('#cats')){const c=$('#cats'),on=c.querySelector('.active');c.scrollLeft=left;if(on&&(on.offsetLeft<c.scrollLeft||on.offsetLeft+on.offsetWidth>c.scrollLeft+c.clientWidth))c.scrollLeft=on.offsetLeft-40}
 if($('.cards')){const c=$('.cards'),on=c.querySelector('.on');c.dataset.c=cat;c.scrollLeft=sl;if(on&&(on.offsetLeft<sl||on.offsetLeft+on.offsetWidth>sl+c.clientWidth))c.scrollLeft=on.offsetLeft-60}
 if(!home&&hub.dataset.last===page)$('#body').scrollTop=sc;hub.dataset.last=page;
 if($('#road .selected')){const b=$('#road .selected');$('#road').scrollLeft=b.offsetLeft-$('#road').clientWidth*.5+b.offsetWidth*.5}
 if(gift){const n=gift;gift=0;setTimeout(()=>modal('<h2>Super shots are free now!</h2><p>All six belong to you, in every match. You get back what you paid for them:</p><h3>'+amount('+'+n)+'</h3>'+btn('close','Great!','primary')),300)}
 if(news.length){const msg='Coach reward • '+news.join(' + ');news=[];toast(msg);speak(msg)}
}
window.addEventListener('resize',()=>{if(G.state==='hub'&&$('#hero'))heroRect=$('#hero').getBoundingClientRect()});
function journey(L,total){
 const start=region?finals[region-1]:0,end=finals[region];
 const locked=L.n>save.unlocked;
 return `<div class="between"><small>YOUR JOURNEY</small><b class="sub"><span class="lit">★</span> ${total} / ${LEVEL_COUNT*3}</b></div>
 <div class="between regions">${btn('prev','‹','arrow',region?'':'disabled')}<h2>${regions[region]}</h2>${btn('next','›','arrow',region<regions.length-1?'':'disabled')}</div>
 <div id="road">${Array.from({length:end-start},(_,j)=>{
  const n=j+start+1;
  return btn('level'+(n-1),`<b>${n>save.unlocked?icon('lock'):n}</b><div>${stars(save.stars[n-1]||0)}</div>`,(n===L.n?'selected ':'')+(n===end?'final':''),'aria-label="Level '+n+'"')
 }).join('')}</div>
 <div class="mission"><div class="between"><small>LEVEL ${L.n} &nbsp; / &nbsp; ${LEVEL_COUNT}</small><b class="sub">${L.ease?'EASIER NOW':L.boss?'BOSS':(save.pts||[])[L.n-1]?'BEST '+save.pts[L.n-1]:'3 kicks, 3 spots'}</b></div><h3>${L.title}</h3><p>${L.tip}</p></div>
 ${locked?btn('current','Back to level '+save.unlocked,'primary'):btn('play',icon('play')+(resume('career',selected)?' Continue: kick '+(resume('career',selected).length+1)+' of 3':' Play level '+L.n),'primary')}
 ${linked&&net&&!net.barred?btn('o-hall','<b>Play a friend</b><span id="now">'+nowText()+'</span>','rush live'):''}
 <div class="between foot">${btn('practice','Practice','text')}<span>3 kicks · 2 goals to pass</span>${btn('help','How to play','text')}</div>
 ${btn('rush','<b>⚡ Wall Rush</b><span>0 → 4 defenders &nbsp; ›</span>','rush')}`;
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-hero]');if(!b)return;pickHero(b.dataset.hero);unlock();sfx.click();render()});
// ---- the locker: everything the player wears and owns, tried on at once
const LK=[['Shots','Super shots','M12 3l2.200 6.200L21 9.500l-5.200 4.200L17.500 20 12 16.300 6.500 20l1.700-6.300L3 9.500l6.800-.3z'],['Kits','Shirts','M8 3L2.500 6l1.800 5L7 10v11h10V10l2.700 1 1.800-5L16 3a4 4 0 01-8 0z'],['Boots','Boots','M4 5v11h16c1 0 1-4-2-4.500L12 10 9 5zM5 19h2m4 0h2m4 0h2'],['Balls','Balls','M12 3a9 9 0 100 18 9 9 0 000-18zm0 5l4 3-1.500 4.500h-5L8 11zM12 3v5M20 10l-4 1M17.500 19l-3-3.500M6.500 19l3-3.500M4 10l4 1'],['Skin','Player','M12 3a4 4 0 100 8 4 4 0 000-8zM4.500 21c0-9 15-9 15 0'],['Hair','Hair','M5 13C3 3 21 3 19 13M5 13c3 0 5-2 6-4 2 3 5 4 8 4M7 13v2a5 5 0 0010 0v-2'],['Bands','Headbands','M4 9c3-3 13-3 16 0v4c-3-3-13-3-16 0zM18 13l3 5m-5-5l1 6'],['Gloves','Gloves','M7 21v-6L4.500 10l2-1L9 12V4.500a1.500 1.500 0 013 0V10 4a1.500 1.500 0 013 0v6-4a1.500 1.500 0 013 0v9l-1 6z'],['Moves','Dances','M13 3a2 2 0 100 4 2 2 0 000-4zM6 7l5 3v5l-3 6m3-6l5 6M11 10l7-3'],['Skills','Skills','M13 2L5 14h6l-1 8 9-13h-6z'],['Cups','Trophies','M7 3h10v6c0 8-10 8-10 0zM7 5H3q0 6 5 6m9-6h4q0 6-5 6m-4 4v5m-5 1h10']];
const pips=(t,n)=>'<span class="pip">'+t+' '+[1,2,3,4].map(i=>'<i class="'+(i<=n?'on':'')+'"></i>').join('')+'</span>';
function locker(total){
 const chips=`<div id="cats">${LK.map(([k,t,d])=>btn('cat'+k,'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>'+t,k===cat?'active':'')).join('')}</div>`,top=`<div class="ph"><h2>${LK.find(q=>q[0]===cat)[1]}</h2><b class="purse">${amount(save.coins)}</b></div>`;
 if(cat==='Skin')return top+chips+`<div id="body" class="pg">${heroPicker()}</div><footer class="act"><div><h3>${save.tag}, number ${save.number}</h3><p>Your player in every Kickademy game.</p></div>${btn('settings','Name and number','wear')}</footer>`;
 if(cat==='Cups')return top+chips+`<div id="body" class="pg"><div class="nums"><b>${save.goals}<small>goals</small></b><b>${total}<small>stars</small></b><b>${save.stars.filter(x=>x===3).length}<small>perfect levels</small></b><b>${Math.max(0,...(save.pts||[0]))}<small>best round</small></b></div>
  <div class="shelf">${finals.map((n,i)=>`<div class="${(save.stars[n-1]||0)>=PASS?'won_':''}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h10v6c0 8-10 8-10 0zM7 5H3q0 6 5 6m9-6h4q0 6-5 6"/><path class="ft" d="M11 15h2v4h3v2H8v-2h3z"/></svg><b>${regions[i]}</b><small>${(save.stars[n-1]||0)>=PASS?'Won':'Beat level '+n}</small></div>`).join('')}</div>
  <h3>From your coach</h3><p>${linked?'Good grades at training unlock these.':open?'For players in a Kickademy academy: the coach’s grades unlock these.':'For players in an academy.'}</p><div class="coachy">${[['Boots1','Shooting 4','Fire Boots'],['Balls6','Control 5','Coach Star ball'],['Kits4','Passing 4','Academy shirt'],['Skills3','Focus 5','Focus skill'],['growth','3 skills better','300 coins'],['academy','Course finished','Academy trophy']].map(([id,a,b])=>`<div class="${save.bonus.includes(id)?'ok':''}"><b>${b}</b><small>${save.bonus.includes(id)?'You have it':a}</small></div>`).join('')}</div></div>`;
 const sh=cat==='Shots',rows=sh?SHOTS.slice(1):catalog[cat],o=sh?1:0,row=sh?SHOTS[pick]:catalog[cat][pick],wearing=i=>cat==='Skills'?!!save.kit['skill'+i]:(save.kit[cat]||0)===i,mine=sh||owns(save,cat,pick),lack=!mine&&row[1]>save.coins;
 const cards=rows.map((r,j)=>{const i=j+o,has=sh||owns(save,cat,i);return btn('pick'+i,picture(cat,i)+`<b>${r[0]}</b>`+(sh?'':`<span>${wearing(i)?'<em>On</em>':has?'Yours':r[1]<0?'Coach':amount(r[1])}</span>`),(sh?'t'+[1,1,3,1,2,2,3][i]:'t'+tier(r[1]))+(i===pick?' on':'')+(has?'':r[1]>save.coins?' far':''),'aria-pressed="'+(i===pick)+'"')}).join('');
 const text=sh?row[2]+'. Costs '+COST[pick]+' of '+FULL+' power.':cat==='Boots'?pips('Power',BOOTS[pick][0])+pips('Curve',BOOTS[pick][1]):cat==='Moves'?'You do it after a goal.':row[3]||(mine?'':'Try it on. Do you like it?');
 const act=sh?btn('try',icon('play')+'Try it','wear'):mine?(cat==='Skills'?btn('buy',wearing(pick)?'Turn off':'Turn on','wear'):wearing(pick)?'<b class="onme">✓ Wearing it</b>':btn('buy','Wear it','wear')):row[1]<0?'<b class="onme">From your coach</b>':lack?'<b class="onme">'+amount(row[1]-save.coins)+' more</b>':btn('buy','Buy for '+amount(row[1]),'wear gold');
 return top+chips+`<div id="body" class="pg"><div class="cards">${cards}</div></div><footer class="act"><div><h3>${row[0]}</h3><p>${text}</p></div>${act}</footer>`;
}
function cup(){
 const run=save.cup.week===week()?save.cup:{best:0,age:save.age},half=resume('cup',0);
 return `<div class="ph"><h2>Weekly Cup</h2><b class="purse">Best ${run.best}</b></div>
 <div id="body" class="pg"><p>Three kicks, the same for everybody. A new cup starts on Monday. Boots and skills are off. Super shots need power: fill the bar with your own kicks.</p>
 <div class="how">${[['Goal','100'],['Corner of the goal','+50'],['Bend, or over the wall','+50'],['No super shot','+50'],['2 or 3 goals in a row','+50, +100']].map(([a,b])=>'<span>'+a+' <b>'+b+'</b></span>').join('')}</div>
 <h3>${linked?'Your academy':'You'}</h3><div class="table">${board.map((x,i)=>'<div class="'+(x.me?'me':'')+'"><i>'+(i+1)+'</i><b>'+x.alias+(x.me?' (you)':'')+'</b><span>'+x.score+'</span></div>').join('')||'<p>'+(linked?'Nobody has played this week. Be the first!':open?'Beat your own best score every week.':'Join an academy to play against others.')+'</p>'}</div></div>
 <footer class="act"><div><h3>${run.age} group</h3><p>Your best round counts.</p></div>${btn('cup',icon('play')+(half?'Go on, kick '+(half.length+1):'Play the cup'),'wear')}</footer>`;
}
function modal(body){overlay.hidden=false;overlay.innerHTML='<article>'+body+'</article>'}
function settings(){
 modal(`<h2>My player</h2><p>Use a nickname. Keep your real name private.</p>
 <label>Shirt name <input id="tag" maxlength="8" value="${save.tag}"></label>
 <label>Number <input id="num" type="number" min="1" max="99" value="${save.number}"></label>
 <label>Age group <select id="age">${groups.map(t=>'<option '+(save.age===t?'selected':'')+'>'+t+'</option>').join('')}</select></label>
 <label>Kicking foot <select id="foot"><option value="1">Right</option><option value="-1" ${save.foot===-1?'selected':''}>Left</option></select></label>
 <p>Younger groups get extra aiming help. Your first Cup round sets this week's division.</p>
 ${btn('sound','Sound · '+(sound?'On':'Off'),'row','id="sound"')}${btn('vox','Voices · '+(V.voiceOn()?'On':'Off'),'row')}${btn('save','Save player','primary')}${btn('close','Cancel','text')}`)
}
// a round left in the middle is kept on the phone, kick by kick
function resume(mode,i){const q=read('.round');return q&&q.v===4&&mode!=='practice'&&q.mode===mode&&q.week===week()&&(mode==='cup'||q.i===i)&&q.age===save.age&&Array.isArray(q.shots)&&q.shots.length>0&&q.shots.length<3?q.shots:null}
function begin(mode){V.tune(.15);
 if(busy||!connected)return;
 playing=true;G.mode=mode;setTimeout(()=>net?.state());G.levelIndex=selected;G.kick=G.goals=G.score=G.miss=G.row=0;G.best=0;G.en=G.shown=START;G.shots=[];G.week=week();
 const half=resume(mode,selected);if(half)for(const a of half){const res=simulate(kickOf(mode,G.week,selected,G.kick,G.miss),a);G.shots.push(a);G.kick++;G.en=powerAfter(G.en,a[5],res.goal);if(res.goal){G.goals++;G.score+=res.points+COMBO(G.row++);G.miss=0}else{G.miss++;G.row=0}}
 G.paused=false;G.plan=null;hub.hidden=overlay.hidden=true;hudBar.hidden=false;dress();setup();
 if(G.kick)toast('Kick '+(G.kick+1)+' of 3. Your round was kept!');
 speak(mode==='cup'?'Weekly cup. Three kicks.':G.L.tip);G.told=G.L.kind;
}
// the cup and Wall Rush have their own walls; on the road every kick has its own spot
const kickOf=(mode,w,i,k,miss)=>mode==='cup'?classic(weekly(w,k),save.age,true,miss):mode==='rush'?classic(i,save.age,false,miss):level(i,save.age,false,miss,k,easeOf(save,i));
function setup(){
 hideBig();G.shot=null;G.S=null;layout(kickOf(G.mode,G.week,G.levelIndex,G.kick,G.miss));
 readyKick();updateCamera(0);camera.updateMatrixWorld();
}
function showHint(){
 if(G.mode==='duel')return duelHint();
 hud.hint.hidden=false;hud.hint.innerHTML='<b>'+ (G.L.boss&&!G.kick?G.L.tip:G.L.how?G.L.how[1]:G.kick?G.miss?'Try a different angle':'Keep it going!':G.L.tip)+'</b><div>Swipe up to shoot · Curve to bend</div>';
}
function hideHint(){hud.hint.hidden=true}
function hudUpdate(){
 hud.level.textContent=G.mode==='rush'?'Rush '+(rush.indexOf(G.levelIndex)+1)+'/5':G.mode==='cup'?'Weekly Cup':G.mode==='practice'?'Practice':(G.L.boss?'VS '+G.L.boss:'Level '+G.L.n);
 hud.balls.innerHTML=stars(G.goals)+' <small>'+G.kick+' / 3</small>';
 countUp(G.score);
}
let shown=0,ct=0;function countUp(to){clearInterval(ct);if(to<shown)shown=to;const f=()=>{shown=Math.min(to,shown+Math.max(5,Math.ceil((to-shown)/6/5)*5));hud.score.innerHTML='<b class="pts">'+shown+'</b>';if(shown>=to)clearInterval(ct)};ct=setInterval(f,45);f()}
function hideBig(){hud.big.hidden=true}
function finish(res){
 if(G.mode==='duel')return duelFinish(res);
 G.state='result';G.resultT=0;
 const r=simulate(G.L,G.shot.a),goal=r.goal;
 G.shots.push(G.shot.a);G.kick++;if(G.mode!=='practice')write('.round',G.kick<3?{v:4,mode:G.mode,i:G.levelIndex,week:G.week,age:save.age,shots:G.shots}:null);G.didScore=goal;kicker.mood=goal?'jump':'sad';smile(keeper,goal?0:.9,goal?-.25:.1);
 const was=G.en;if(!free())G.en=powerAfter(G.en,G.shot.s,goal);const gain=noSuper()||free()?0:Math.max(0,G.en-was);
 if(goal){
  const parts=[...r.parts];if(G.row)parts.push([G.row>1?'3 in a row':'2 in a row',COMBO(G.row)]);G.goals++;G.score+=r.points+COMBO(G.row++);G.miss=0;
  hud.big.hidden=false;hud.big.innerHTML='<h2>GOAL!</h2><div class="parts">'+parts.map(([t,n],k)=>'<span style="--d:'+(k*.16)+'s">'+t+' <b>'+n+'</b></span>').join('')+(gain?'<span class="pw" style="--d:'+(parts.length*.16)+'s">'+bolt+' Power <b>+'+gain+'</b></span>':'')+'</div>';
  V.goalCall(true,r.label==='Goal'?pickedHero().name:'','',[G.goals,0]);hudUpdate();return;
 }
 G.miss++;G.row=0;const line=WORDS[res.kind]||'Try again';hud.big.hidden=false;hud.big.innerHTML='<h2>'+line+'</h2>'+(!gain?'Next kick, new chance':G.en===FULL?'Power full: pick any super shot!':'Power +'+gain);speak(line);hudUpdate();
}
function afterResult(){
 if(G.mode==='duel')return duelNext();
 if(G.didScore){
  G.state='dance';G.dt=0;target.visible=false;kicker.root.visible=true;trail.clear();
 }else advance();
}
function dance(dt){
 G.dt+=dt;const t=Math.min(1,G.dt/1.45);
 const p=new THREE.Vector3(...G.L.ball);p.y=0;
 blink(kicker,dt);celebrate(kicker,kit.Moves||0,t,p.x,p.z,0);
 camera.position.set(p.x+Math.sin(t*2)*.76,1.14,p.z+Math.max(2.8*lens,2.15/camera.aspect));camera.lookAt(p.x,1.04,p.z);
 W.update(time,dt);W.render(scene,camera);
 if(t>=1)advance();
}
async function advance(){
 if(G.kick<3){setup();return}
 G.state='over';hudBar.hidden=true;playing=false;
 const cmd={type:'round',i:G.mode==='cup'?0:G.levelIndex,mode:G.mode,shots:G.shots,week:G.week};
 let prize=null,extra='';const bestWas=(save.pts||[])[G.levelIndex]||0,cupWas=save.cup.week===week()?save.cup.best||0:0;
 if(G.mode!=='practice'){
  const preview=JSON.parse(JSON.stringify(save));
  try{prize=apply(preview,cmd)}catch(e){console.error(e);home();toast('That round could not be counted. Please play it again.');return}
  if(['career','rush'].includes(G.mode)){
   if(prize.coins-coinsOf(G.score)>=500)extra='You won the trophy of '+regions[G.L.r]+'!'
  }
  modal('<h2>Saving round…</h2>');
  const before=(save.stars[G.levelIndex]||0)>=PASS||save.unlocked>G.levelIndex+1,easeWas=easeOf(save,G.levelIndex);G.easeWas=easeWas;
  if(!await commit(cmd)){home();return}
  if(open&&G.mode==='career'&&!before&&save.stars[G.levelIndex]>=PASS)window.parent.postMessage({type:'glory-clear',n:G.levelIndex+1},location.origin);
 }
 if(G.mode==="career"?G.goals>=PASS:G.goals)sfx.fanfare();
 const passed=G.mode==='career'&&G.goals>=PASS,failed=G.mode==='career'&&!passed,open_=save.unlocked>G.levelIndex+1&&!passed&&G.mode==='career';
 const left=3-((save.tries||{})[G.levelIndex]||0),note=failed&&(save.stars[G.levelIndex]||0)<PASS?(easeOf(save,G.levelIndex)>(G.easeWas||0)?'We made this level a little easier. You can do it!':(G.goals?'So close! One more goal opens the next level.':'Two goals open the next level.')+(left>0?'':' Keep going!')):'';if(note)speak(note);
 const title=G.mode==='rush'?(!G.goals?'Try again':G.levelIndex===35?'Wall champion!':'Wall cleared!'):G.mode==='cup'?'Cup complete':G.mode==='practice'?'Practice complete':!passed?(G.goals?'So close!':'Try again'):G.L.n===LEVEL_COUNT?'Football legend!':G.L.boss?'Boss beaten!':'Level clear!';
 const was=G.mode==='cup'?cupWas:bestWas,record=G.mode!=='rush'&&G.mode!=='practice'&&G.score>was&&G.score>0;
 modal(`<small>${G.L.title}</small><h2>${title}</h2><div class="won">${stars(G.goals)}</div>
 <div class="total"><b>${G.score}</b><span>${record?'New best!':was&&G.mode!=='rush'?'Best: '+was:'points'}</span></div>
 ${extra?'<p><b>'+extra+'</b></p>':''}${note?'<p class="note"><b>'+note+'</b></p>':''}${prize&&prize.coins?'<h3>'+amount('+'+prize.coins)+' <small>COINS</small></h3>':''}
 ${G.mode==='rush'&&G.goals&&G.levelIndex!==35?btn('moreRush','Next wall','primary'):''}
 ${(passed||open_)&&G.L.n<LEVEL_COUNT?btn('continue','Next level',passed?'primary':'row'):''}${btn('again','Play again',(passed&&G.L.n<LEVEL_COUNT||G.mode==='rush'&&G.goals)?'row':'primary')}
 ${btn('return','Back to '+(G.mode==='cup'?'Cup':'journey'),'text')}`);
}
/* ---------------- two players, live ----------------
   Each has a ball of his own on his own phone. Both get the same spot, the same wall and the same twelve seconds.
   When both have kicked, each one watches the other's kick, and the points come up. The server decides them. */
const plain=t=>String(t??'').replace(/[<>&"']/g,''),face=h=>'<img class="face" src="../street-3v3/hero-'+(HEROES.some(x=>x.id===h)?h:'kian')+'.webp" alt="">';
const mate=()=>plain(D&&D.rival?D.rival.name:'Your friend');
const nowText=()=>{const n=net?net.free():0;return n?n+(n===1?' friend is':' friends are')+' here now &nbsp; ›':'Live, 5 free kicks &nbsp; ›'};
function hallView(){
 hallOpen=true;const list=net&&net.up?net.hall:null;
 modal('<h2>Play a friend</h2><p>Same spot, same wall, 5 kicks each.<br>A goal: 1 point. The corner: 2 points.</p>'+(!list?'<div class="run"></div><p>Connecting…</p>'
 :list.length?'<div class="people">'+list.map(p=>btn('o-ask',face(p.hero)+'<b>'+plain(p.name)+'<small>'+(p.free?'Level '+Number(p.level):'Playing now')+'</small></b><i>'+(p.free?'Invite':'')+'</i>','',(p.free?'':'disabled ')+'data-ref="'+plain(p.ref)+'"')).join('')+'</div>'
 :'<p><b>No one from your academy is here right now.</b> A friend shows up in this list when Road to Glory is open on their phone too.</p>')+btn('o-close','Back','text'));
}
function askView(d){
 modal(asking==='in'?'<div class="ask">'+face(d.hero)+'<h2>'+plain(d.name)+' wants to play!</h2><p>5 free kicks each, at the same time.</p></div>'+btn('o-yes','Play','primary','data-ref="'+plain(d.ref)+'"')+btn('o-no','Not now','text','data-ref="'+plain(d.ref)+'"')
 :'<div class="ask">'+face(d.hero)+'<h2>Waiting for '+plain(d.name)+'</h2></div><div class="run"></div>'+btn('o-unask','Cancel','text'));
}
function shutAsk(){if(asking||hallOpen){asking=null;hallOpen=false;overlay.hidden=true}}
function heard(type,d){
 if(type==='busy')return !!duel;
 if(type==='lobby'||type==='up'||type==='down'||type==='barred'){
  if(duel){if(type==='down')toast('Reconnecting…');return}
  if(type==='down'&&asking)shutAsk();
  if(type==='barred')shutAsk();
  if(hallOpen&&!asking)hallView();const e=$('#now');if(e)e.innerHTML=nowText();return;
 }
 if(type==='asking'){asking='out';askView(d);return}
 if(type==='asked'){if(G.state!=='hub')return net.send({op:'no',to:d.ref});asking='in';askView(d);sfx.tension();sfx.whistle();return}
 if(type==='unasked'){if(asking){asking=null;hallOpen?hallView():overlay.hidden=true}if(d.why)toast(d.why);return}
 if(type==='closed'||type==='lost'||type==='elsewhere'){
  const why=type==='closed'?d.why:type==='lost'?'Can’t reach the online game. Check the connection.':'Road to Glory was opened somewhere else.';
  if(duel){home('Journey')}else shutAsk();if(why)toast(why);return;
 }
 if(type==='match')heardMatch(d);
}
function heardMatch(d){
 D=d;
 if(!duel){asking=null;hallOpen=false;playing=true;overlay.hidden=true;hub.hidden=hudBar.hidden=true;$('#vs').hidden=false;
  duel={seen:[d.history.length,d.history.length],mine:{},series:d.series};G.en=G.shown=d.power??START;G.mode='duel';G.paused=false;V.tune(.15);G.state='wait';if(d.stage!=='aim')duel.free=true;
  if(!d.turn)speak('Two players. Five free kicks.')}
 if(d.series!==duel.series){duel.series=d.series;G.en=G.shown=START;duel.seen=[0,0];duel.mine={};duel.key=duel.done='';overlay.hidden=true}
 const key=d.series+'.'+d.turn;
 if(d.stage==='aim'){
  if(duel.key!==key){duel.key=key;duel.end=performance.now()+d.left;duel.out=null;duel.seen=[d.turn,d.turn];if(d.shot[d.seat]){duel.free=true;duel.who='me';layout(wallOf(d.spot));G.state='wait'}else duelKick()}
  else if(duel.out&&!d.shot[d.seat])net.send(duel.out);
  if(duel.free&&!d.shot[1-d.seat])duelHint();
 }else if(duel.done!==key){
  if(duel.free)duelReveal();else if(G.state==='aim'){touch=null;drawSwipe();guide.hide();duelReveal()}
 }else if(d.stage==='final'&&!overlay.hidden)duelFinal();
 duelBoard();
}
function duelKick(){
 Object.assign(duel,{who:'me',free:false,go:true,k:D.turn});hideBig();overlay.hidden=true;dress();G.kick=D.turn;G.miss=0;G.shot=null;G.S=null;G.plan=null;G.want=0;
 layout(wallOf(D.spot));G.en=D.power??START;readyKick();updateCamera(0);camera.updateMatrixWorld();
 toast(D.turn>=KICKS?'Golden kick! Most points wins.':!D.turn?'You against '+mate()+'!':'Kick '+(D.turn+1),'super');
}
function duelHint(){
 hud.hint.hidden=false;
 hud.hint.innerHTML=G.state==='aim'?'<b>'+(D.turn?'Same wall for both of you':'Goal: 1 point · Corner: 2 points')+'</b><div>Swipe up to shoot</div>':'<b>'+mate()+' is still aiming…</b>';
}
function duelSent(){if(duel.who!=='me')return;duel.go=false;duel.out={op:'shot',a:G.shot.a,foot:save.foot,turn:D.turn,series:D.series};net.send(duel.out);$('#clock').hidden=true}
function duelClock(){
 const c=$('#clock'),left=(duel.end-performance.now())/1000,on=G.state==='aim'&&duel.who==='me';c.hidden=!on;if(!on)return;
 const n=Math.max(0,Math.min(TIME,Math.ceil(left)));if(c.textContent!==''+n){c.textContent=n;c.className=n<=4?'low':'';if(n<=3&&n)sfx.click()}
 if(left<(touch&&!touch.done?-1.2:0)){ // no kick this time
  touch=null;drawSwipe();guide.hide();G.state='wait';$('#power').hidden=true;duel.go=false;duel.mine[duel.k]=0;duel.seen[0]=duel.k+1;duel.out={op:'shot',a:null,foot:save.foot,turn:D.turn,series:D.series};net.send(duel.out);
  big('Time is up!','Shoot before the clock is at 0');duel.free=false;setTimeout(()=>{if(duel&&G.state==='wait'){hideBig();duelNext()}},1300);duelBoard();
 }
}
function big(a,b){hud.big.hidden=false;hud.big.innerHTML='<h2>'+a+'</h2>'+(b||'')}
function duelFinish(res){
 const me=duel.who==='me',r=judge(G.L,G.shot.a);G.state='result';G.resultT=0;G.didScore=r.pts>0;kicker.mood=r.pts?'jump':'sad';smile(keeper,r.pts?0:.9,r.pts?-.25:.1);
 if(me){duel.mine[duel.k]=r.pts;duel.seen[0]=duel.k+1}else duel.seen[1]=D.turn;
 const t=r.pts===2?'Corner! +2 points':r.pts?'+1 point':WORDS[r.kind]||'No goal';
 big(me?(r.pts?'GOAL!':t):mate()+': '+(r.pts?'GOAL!':t),r.pts?t:'');
 if(r.pts){if(me)V.goalCall(true,pickedHero().name)}else if(me)speak(t);duelBoard();
}
// my kick, or the other one's, is over
function duelNext(){
 hideBig();
 if(duel.who==='rival')return duelDone();
 duel.free=true;G.state='wait';if(D.stage==='aim')duelHint();else duelReveal();
}
function duelReveal(){
 const last=D.last,o=1-D.seat,a=last&&last.shots[o];hud.hint.hidden=true;duel.free=false;duel.who='rival';duel.foot=last?last.foot[o]:1;duel.done=D.series+'.'+D.turn;duel.go=false;$('#clock').hidden=true;
 if(!last)return duelDone();
 if(!a){duel.seen[1]=D.turn;G.state='wait';big(mate(),'did not shoot in time');duelBoard();setTimeout(()=>{if(duel&&G.state==='wait'&&duel.who==='rival'){hideBig();duelDone()}},1500);return}
 const h=HEROES.find(x=>x.id===(D.rival&&D.rival.hero))||HEROES[0],shirt=(save.kit.Kits||0)===1?'#ff9312':'#ef243e';
 kicker.free();kicker=makePlayer({shirt,trim:'#ffffff',style:'sash',shorts:'#ffffff',socks:shirt,boots:'#ffffff',...h.look,hair:h.look.hairColor,cut:h.look.hair,number:9,name:mate().split(' ')[0].toUpperCase().slice(0,8)});
 G.shot=null;G.S=null;layout(wallOf(last.spot));G.K=goalie(G.L);G.power=0;tint(0);$('#power').hidden=true;updateCamera(0);camera.updateMatrixWorld();
 startKick(intent(G.L,a));toast(mate()+'’s kick','super');
}
function duelDone(){
 hideBig();duel.seen=[D.turn,D.turn];duel.free=true;duel.who='me';G.state='wait';duelBoard();
 if(D.stage==='final')return duelFinal();
 if(D.stage==='aim')return;
 net.send({op:'ready',turn:D.turn,series:D.series});hud.hint.hidden=false;hud.hint.innerHTML='<b>Next kick…</b>';
}
function duelFinal(){
 const [a,b]=total(D.history),me=D.seat?b:a,him=D.seat?a:b,won=D.winner===D.seat,w=D.ready;hud.hint.hidden=true;
 if(overlay.hidden){if(won)sfx.fanfare();speak(won?'You win!':D.winner===2?'A draw!':'Good game!')}
 modal('<small>PLAY A FRIEND</small><h2>'+(D.winner===2?'A draw! Great match.':won?'You win!':mate()+' wins!')+'</h2><div class="duo"><div>'+face(pickedHero().id)+'<b>You</b></div><strong>'+me+' – '+him+'</strong><div>'+face(D.rival&&D.rival.hero)+'<b>'+mate()+'</b></div></div>'
 +(w?'<p>Waiting for '+mate()+'…</p><div class="run"></div>':btn('o-again','Play again','primary'))+btn('o-leave','Leave','text'));
}
// the score at the top: a dot for every kick, gold for a corner. The other one's kick counts once you have seen it
function duelBoard(){
 if(!duel||!D)return;const past=(who,n)=>Array.from({length:n},(_,i)=>D.history[i]?D.history[i][who]:duel.mine[i]||0),o=1-D.seat,mine=past(D.seat,duel.seen[0]),his=past(o,Math.min(duel.seen[1],D.history.length));
 const sum=x=>x.reduce((a,b)=>a+b,0),from=Math.max(0,Math.max(mine.length,his.length,D.turn+(D.stage==='aim'?1:0))-KICKS),dots=x=>Array.from({length:KICKS},(_,i)=>'<i class="'+(x[i+from]===undefined?'':['no','ok','two'][x[i+from]])+'"></i>').join('');
 $('#vs').innerHTML='<div><b>You</b><span>'+dots(mine)+'</span></div><strong>'+sum(mine)+' – '+sum(his)+'</strong><div><b>'+mate()+'</b><span>'+dots(his)+'</span></div>'+btn('o-out','×','x','aria-label="Leave the match"')+(D.connected?'':'<em>'+mate()+' lost the connection…</em>');
}
function duelButton(id,b){
 const to=b.dataset.ref;
 if(id==='hall'){hallView();net.dial();net.state();return}
 if(id==='close'){hallOpen=false;overlay.hidden=true;return}
 if(id==='ask'){net.send({op:'ask',to});return}
 if(id==='unask'){net.send({op:'unask'});asking=null;hallView();return}
 if(id==='yes'||id==='no'){net.send({op:id,to});asking=null;if(id==='no'){hallOpen=false;overlay.hidden=true}return}
 if(!duel)return;
 if(id==='out'){modal('<h2>Leave the match?</h2><p>'+mate()+' is still playing.</p>'+btn('close','Keep playing','primary')+btn('o-leave','Leave','text'));return}
 if(id==='again'){net.send({op:'ready',turn:D.turn,series:D.series});return}
 if(id==='leave'){net.send({op:'leave'});home('Journey')}
}
document.addEventListener('click',async e=>{
 const b=e.target.closest('button[data-do]');if(!b||b.disabled)return;
 const id=b.dataset.do;unlock();sfx.click();
 if(id==='exit'){port?.postMessage({type:'close'});return}
 if(id.startsWith('o-')){duelButton(id.slice(2),b);return}
 if(busy){toast('Saving…');return}
 if(id==='sync'){refresh();return}
 if(!connected)return;
 if(tabs.includes(id)){ $('#pauseBtn').hidden=false;home(id);return }
 if(id==='settings'){settings();return}
 if(id==='vox'){V.setVoice(!V.voiceOn());b.innerText='Voices · '+(V.voiceOn()?'On':'Off');return}
 if(id==='sound'){sound=!sound;setSound(sound);write('.sound',sound);b.innerText='Sound · '+(sound?'On':'Off');return}
 if(id==='save'){
  const tag=$('#tag').value.toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,8),number=+$('#num').value;
  if(!tag||!Number.isInteger(number)||number<1||number>99){toast('Use A–Z and a number from 1 to 99');return}
  await commit({type:'profile',age:$('#age').value,foot:+$('#foot').value,tag,number});overlay.hidden=true;render();return
 }
 if(id==='help'){modal('<h2>How to play</h2><p>Swipe up from the ball. A longer swipe goes higher. Swipe faster for power. Draw a curve to bend the ball.</p><p>Finish all three kicks to bank coins. Every kick is from a new place. Two goals open the next level. If it does not work after three tries, the level gets easier. </p><p>Super shots are on the left. Tap one, then swipe. They need power: a kick of your own fills one part of the bar, a goal of your own two. When the bar is full you can pick any of them.</p><div class="row">Goal 100. Corner, bend, over the wall or without a super shot: 50 more each. Goals in a row: 50, then 100 more.</div><p>Practice any level for free. Practice scores stay out of your wallet.</p>'+btn('close','Got it','primary'));return}
 if(id==='pause'){G.paused=true;touch=null;guide.hide();drawSwipe();modal('<h2>Time out</h2><p>Your kicks are kept. You can finish this round later.</p>'+btn('close','Resume','primary')+btn('return','Leave round','text'));return}
 if(id==='close'){overlay.hidden=true;G.paused=false;return}
 if(id==='return'){home(G.mode==='cup'?'Cup':'Journey');return}
 if(id==='again'){begin(G.mode);return}
 if(id==='continue'){selected++;region=level(selected).r;begin('career');return}
 if(id==='rush'){
 const at=save.rush||0;
 const w=save.walls||[],names=['No wall','1 defender','2 defenders','3 defenders','4 defenders'];
 modal('<small>WALL RUSH</small><h2>'+(at>=5?'All five walls beaten!':'Beat the wall')+'</h2><p>'+(at?'Every wall you reached stays open. Play any of them again for more coins.':'Three kicks at each wall. Score once and the next wall opens, for good.')+'</p><div class="walls">'+rush.map((x,i)=>btn('wall'+i,'<b>'+(i>at?icon('lock'):i+1)+'</b><span>'+names[i]+'</span><em>'+(i>at?'Locked':stars(w[i]||(i<at?1:0)))+'</em>',i===at?'now':i<at?'cleared':'',i>at?'disabled':'')).join('')+'</div>'+btn('wall'+Math.min(4,at),at>=5?'Play the hardest wall':at?'Go on: wall '+(at+1):'Start','primary')+btn('close','Back','text'));return
 }
 if(id==='moreRush'||/^wall\d$/.test(id)){
 selected=rush[id==='moreRush'?rush.indexOf(G.levelIndex)+1:+id.slice(4)];region=level(selected).r;begin('rush');return
 }
 if(id.startsWith('super')){const n=+id.slice(5);if(G.state!=='aim')return;if(!can(n)){toast('You need '+COST[n]+' power. Your own kicks fill the bar.');return}G.power=G.power===n?0:n;tint(G.power);drawPower();if(G.power){toast(SHOTS[n][2]);sfx.star(0)}return}
 if(id==='shots'){cat='Shots';pick=1;home('Locker');return}
 if(id==='Coins'){cat='Kits';pick=save.kit.Kits||0;home('Locker');return}
 if(id==='try'){G.want=pick;selected=30;begin('practice');return}
 if(id==='play'||id==='practice'||id==='cup'){begin(id==='play'?'career':id);return}
 if(id==='flip'){turn=turn?0:Math.PI;return}
 if(id==='current'){home();return}
 if(id==='prev'||id==='next'){region+=id==='prev'?-1:1;selected=region?finals[region-1]:0}
 if(id.startsWith('level'))selected=+id.slice(5);
 if(id.startsWith('cat')){cat=id.slice(3);pick=cat==='Shots'?1:cat==='Skills'?0:save.kit[cat]||0}
 if(id.startsWith('pick'))pick=+id.slice(4);
 if(id==='buy'){if(await commit({type:'item',c:cat,i:pick})){sfx.star(1);glad=cat==='Moves'?0:1.5;toast(cat==='Skills'?'Skill updated':'Looks great!')}}
 render();
});
net=linked?online({pass:()=>port?.postMessage({type:'online'}),hero:()=>pickedHero().id,here:()=>G.state==='hub',on:heard}):null;
resize();home(page);requestAnimationFrame(frame);


if(location.hash==='#test')window.__glory={get duel(){return duel},get D(){return D},get net(){return net},simulate,begin,setup,shotFromSwipe,resize,set selected(v){selected=v;region=level(Math.min(99,v)).r},still(v){quality.still=v},G,W,ball:ballMesh,camera,scene,renderer,home,frame:dt=>{last=performance.now()-dt*1000;frame(performance.now())},get kicker(){return kicker},get keeper(){return keeper},keeperPose,time:()=>time,get wall(){return wallMeshes},P,intent,startKick,planKick,pose:(k,q)=>kickerAt(kicker,k,KICK_AT+q),from:()=>G.kickFrom,get plan(){return G.plan}};

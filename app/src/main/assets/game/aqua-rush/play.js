'use strict';
const storageKey='kickademy.rush.1.'+(window.name&&window.name.startsWith('rush/')?window.name:'unlinked');
const defaultPark=()=>Array.from({length:12},(_,i)=>i%4===0?[0,2,0]:i%4===1?[1,0,4]:i%4===2?[0,3,1]:[1,0,5]);
const player={skin:0,suit:0,cap:0,pet:0,glass:0,trail:0,bank:45,own:[],bests:{},stars:{},wins:0,language:0,sound:true,level:0,park:defaultPark(),lesson:false,last:null};
let savedOK=true;
try{Object.assign(player,JSON.parse(localStorage.getItem(storageKey))||{})}catch{savedOK=false}
const save=()=>{try{localStorage.setItem(storageKey,JSON.stringify(player));savedOK=true}catch{savedOK=false}};
let preview=null,choice=player.level,screenName='home',run=null,isRacing=()=>['race','pause','over','ready'].includes(screenName);
const tr=(a,b)=>player.language?b:a;
const venues=()=>player.language?['Parc de Toronto','Lacs Muskoka','Fuite du Pacifique','Royaume arctique','Aurores boréales','Chutes du Niagara']:['Toronto Water Park','Muskoka Adventure','Pacific Escape','Arctic Kingdom','Northern Lights','Niagara Adventure'];
const coaching=()=>player.language?['Allonge un bras à la fois.','Mains ensemble, bras près des oreilles.','Bats doucement des jambes à un rythme régulier.','Regarde le fond entre les respirations.','Tourne la tête sur le côté pour respirer.','Pousse l’eau vers tes pieds.']:['Reach forward, one arm at a time.','Stack your hands with your arms by your ears.','Keep your kicks small and steady.','Look down between breaths.','Turn to the side to breathe.','Push water back toward your feet.'];
const missions=()=>player.language?['Prends 3 tremplins orange.','Trouve 3 clés et ouvre le coffre.','Échappe au requin sans perdre tous tes cœurs.','Sauve 4 phoques dans les cercles roses.','Bats le nageur rouge en moins de 60 s.','Passe 5 portes vertes dans les rapides.']:['Launch off 3 orange ramps.','Find 3 keys and open the chest.','Stay ahead of the shark with a heart left.','Rescue 4 seals inside pink rings.','Beat the red racer in under 60 seconds.','Ride through 5 green gates in the rapids.'];
const parkItems=['','coin','slide','rock','gate','bridge','seal','secret','gem'];
const par=[54,54,56,57,65,68],targets=[3,3,1,4,1,5];
let audio,volume,noiseBuffer,speaker,clips={},talkEnd=0;
function startAudio(){
 if(!player.sound)return;
 try{
 if(!audio){
  audio=new (window.AudioContext||window.webkitAudioContext)();volume=audio.createGain();volume.connect(audio.destination);
  noiseBuffer=audio.createBuffer(1,audio.sampleRate,audio.sampleRate);let a=noiseBuffer.getChannelData(0);for(let k=0;k<a.length;k++)a[k]=Math.random()*2-1
 }
 if(audio.state!=='running')audio.resume().catch(()=>{});
 volume.gain.value=1;
 for(let k in speech)if(k.startsWith(player.language+'-')&&!(k in clips)){
  clips[k]=null;audio.decodeAudioData(Uint8Array.from(atob(speech[k]),s=>s.charCodeAt(0)).buffer,b=>clips[k]=b,()=>{})
 }
 }catch{}
}
function talk(j,force=false){
 let b=clips[player.language+'-'+j];if(!player.sound||!b||!audio||(!force&&audio.currentTime<talkEnd))return;
 if(speaker)try{speaker.stop()}catch{}
 let src=speaker=audio.createBufferSource();src.buffer=b;src.connect(volume);src.start();talkEnd=audio.currentTime+b.duration+.2
}
function fxSound(f=690,d=.23,v=.093,to=f,delay=0,splash=false){
 if(!audio||!player.sound)return;
 let a=audio,g=a.createGain(),s=splash?a.createBufferSource():a.createOscillator(),t=a.currentTime+delay;
 if(splash){s.buffer=noiseBuffer;let b=a.createBiquadFilter();b.type='bandpass';b.frequency.value=f;s.connect(b);b.connect(g)}
 else{s.frequency.setValueAtTime(f,t);s.frequency.exponentialRampToValueAtTime(to,t+d);s.connect(g)}
 g.connect(volume);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.023);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.start(t);s.stop(t+d)
}
function splashFX(){fxSound(1055,.34,.21,300,0,true)}
function rewardFX(){[523,659,784,1047].forEach((n,i)=>fxSound(n,.43,.11,n,.105*i))}
function rowsFor(n,seed,park){
 let rows=[],idx=seed*50,l=1,roll=()=>random(idx++),speed=5.9+n*.38;
 const add=(t,cells)=>rows.push({z:t*speed,cells,used:0});
 if(park){
  let a=park.slice().reverse();a.forEach((row,i)=>{add(3+i*3.6,row.map(v=>parkItems[v]));add(4.7+i*3.6,['coin','coin','coin'])});return rows
 }
 let step=1.72-n*.065;
 for(let i=0,time=2.4;time<par[n]-1;time+=step,i++){
  if(i>0)l=clamp(l+floor(roll()*3)-1,0,2);
  if(i===1)l=2;if(i===2)l=1;
  let a=['','',''],other=l===1?(roll()>.5?0:2):1,third=3-other-l;
  let type=roll()<.26?'gate':'coin';
  if(i%6===4)type='bridge';
  if(i%13===7)type='secret';
  if(i===0)type='coin';
  if(i===2)type='bridge';
  if(i%4===1&&n===0)type='slide';
  if(n===1&&i%4===1)type='key';
  if(n===1&&time>par[n]-6){type='chest';l=1;other=0;third=2}
  if(n===2&&i%5===3)type='slide';
  if(n===3&&i%4===1)type='seal';
  if(n===5&&i%3===1)type='gate';
  if(i===2)a=['bridge','bridge','bridge'];
  else{
   a[l]=type;
   if(i>0&&type!=='chest')a[third]=roll()<.83?'rock':'';
   if(i>3&&type!=='chest')a[other]=roll()<.33+n*.046?'rock':roll()>.65?'coin':'';
   if(i===1){a[1]='rock';a[0]=''}
  }
  add(time,a);
  if(type!=='bridge'&&type!=='chest')add(time+step*.42,l===0?['coin','','']:l===2?['','','coin']:['','coin',''])
 }
 return rows
}
function newRun(n,seed,goal=0,park=false,event){
 choice=n;
 run={t:0,z:0,x:0,lane:0,hp:3,coins:0,points:0,mission:0,chest:false,combo:0,fast:0,cave:0,cycle:0,glide:0,immune:0,jump:0,level:n,seed,goal,park,rows:rowsFor(n,seed,park),effects:[],intro:2.45,dead:false,finish:false,
 speed:5.9+n*.38,length:(park?46:par[n])*(5.9+n*.38),delay:0,bestKey:park?'park'+hash(park.flat().join('')):String(n),alert:'',alertTime:0,continued:false,shield:player.pet===3,missed:false,hadTunnel:false,acted:0};
 if(event!==undefined)eventInit(run,event);
 if(player.pet===0){if(evolve()>=1)run.coins++;if(evolve()>=4)run.shield=true}
 if(club.skills[5])run.fast=1.6;
 gameScreen();talk(n===2&&!park?10:1,true);stamp=performance.now()
}
function pauseRun(){
 if(screenName!=='race')return;
 screenName='pause';if(audio)audio.suspend().catch(()=>{});pausePanel()
}
function unpause(){
 startAudio();hidePop();screenName='race';run.intro=1.45;stamp=performance.now()
}
window.addEventListener('blur',pauseRun);window.addEventListener('pagehide',pauseRun);document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseRun()});
function steer(n){
 if(screenName!=='race'||run.intro>0)return;
 let old=run.lane;run.lane=clamp(old+n,-1,1);if(run.lane!==old){splashFX();run.acted++}
}
function glide(){
 let q=run;if(screenName!=='race'||q.intro>0||q.glide>.55||q.jump>0)return;
 q.glide=club.skills[3]?1.83:1.48;q.acted++;fxSound(430,.38,.07,180);splashFX()
}
function flash(text,time=1.12){
 run.alert=text;run.alertTime=time
}
function benefit(detail,amt,hue='#ffef49'){
 let r=run;r.effects.push({at:r.t,label:detail,x:r.x,z:r.z,color:hue});r.points+=amt
}
function crash(){
 let r=run;
 if(r.immune>0)return;
 if(r.shield){r.shield=false;flash(tr('Shield saved you!','Bouclier activé !'));r.immune=1.7;fxSound();return}
 r.hp--;r.combo=0;r.fast=0;r.immune=club.skills[1]?2.5:2.05;r.missed=true;r.delay=1.2;
 flash(r.level===2&&!r.park?tr('Shark closing in!','Le requin approche !'):tr('Watch the red blocks!','Évite les blocs rouges !'));
 fxSound(204,.33,.12,62);splashFX();talk(5);$('app').animate?.([{transform:'translateX(-4px)'},{transform:'translateX(4px)'},{transform:'none'}],{duration:150});
 if(r.hp<=0)endRun(false)
}
function collect(type){
 let r=run,n=r.level;
 if(r.event!==undefined&&eventPickup(r,type))return;
 if(type==='rock'||type==='buoy'){if(r.jump<=0)crash();return}
 if(type==='bridge'&&r.jump<=0){
  if(r.glide<=0){crash();flash(tr('Tap to glide under','Touche pour passer dessous'));return}
  r.fast=2.1;talk(3);benefit('+90',90,'#baffff')
 }
 if(type==='gem'||type==='coin'){
  let value=type==='gem'?5:r.cave>0?3:1;
  if(player.pet===1&&r.coins%5===4)value++;
  r.coins+=value;benefit('+'+value,10*value);fxSound(840,.14,.074,1250)
 }else if(type==='key'){
  r.mission=min(3,r.mission+1);benefit('+100',100);flash(tr('Key ','Clé ')+r.mission+' / 3');fxSound(640,.3,.14,1170)
 }else if(type==='chest'){
  if(!r.chest&&r.mission>=3){r.chest=true;r.coins+=25;talk(9);rewardFX();benefit('+25',400);flash(tr('Treasure!','Trésor !'))}else if(!r.chest)flash(tr('Need 3 keys','Il faut 3 clés'));return
 }else if(type==='slide'){
  r.jump=1.45;r.glide=0;benefit('+80',80);splashFX();r.fast=1.95;if(!n)r.mission++;fxSound(320,.5,.12,1100)
 }else if(type==='gate'){
  r.fast=player.pet===0?2.75:2.2;if(n===5)r.mission++;benefit('+100',100,'#83ff91');talk(4);fxSound(350,.39,.12,900);
  if(n===2&&r.hp<3&&!r.park)r.hp++
 }else if(type==='seal'){
  r.mission++;benefit('+150',150,'#ffc5ed');r.coins+=3;talk(7);flash(tr('Seal rescued!','Phoque sauvé !'));rewardFX()
 }else if(type==='secret'){
  r.cave=5.1;r.hadTunnel=true;talk(6);flash(tr('Secret route · 3× coins','Passage secret · pièces ×3'));benefit('+200',200);rewardFX()
 }
 r.combo++;if(r.combo%8===0){r.fast=2.26;flash(tr('Streak boost!','Bonus de série !'));fxSound(440,.29,.09,1120)}
}
function goalDone(q){if(q.event!==undefined)return eventDone(q);return q.park?true:[q.mission>=3,q.chest,q.hp>0,q.mission>=4,q.t<60,q.mission>=5][q.level]}
function endRun(won){
 let r=run;if(screenName!=='race')return;
 r.finish=won;screenName='over';r.dead=!won;
 if(!won&&!r.continued){retryPanel();return}
 settle()
}
function settle(){
 let r=run;if(r.settled)return;r.settled=true;
 let key=r.bestKey,score=r.points+floor(r.z*2)+(r.finish?350+r.hp*100+(goalDone(r)?500:0)+max(0,round(38*((r.park?46:par[r.level])-r.t))):0);
 let stars=r.finish?1+Number(goalDone(r))+Number(!r.missed&&(r.event===undefined||goalDone(r))):0;
 r.score=score;r.stars=stars;
 r.record=score>(player.bests[key]||0);
 player.bests[key]=max(player.bests[key]||0,score);player.stars[key]=max(player.stars[key]||0,stars);
 if(r.finish){player.wins++;rewardFX();talk(8,true)}
 r.payout=r.coins+(r.finish?10:0);player.bank+=r.payout;
 settleClub(r);if(!r.park&&r.event===undefined&&score>0)player.last={n:r.level,seed:r.seed,score};
 save();results()
}
function tick(dt){
 let q=run;
 if(q.intro>0){
  let last=Math.ceil(q.intro);q.intro=max(0,q.intro-dt);
  if(last!==Math.ceil(q.intro)){fxSound(q.intro?415:880);if(!q.intro)talk(0,true)}
  updateHud();return
 }
 q.t+=dt;if(q.spin>0)q.spin-=dt;
 for(let k of ['delay','alertTime','cave','immune','glide','fast','jump'])q[k]=max(0,q[k]-dt);
 let rate=q.delay>0?.57:q.fast>0?(player.pet===0&&evolve()>=2?1.34:1.28):q.glide>0?.945:1;
 q.z+=dt*q.speed*rate;q.cycle+=dt*rate*5.56;
 if(q.event===4&&q.t*1.1>q.z/q.speed+3){endRun(false);return}
 q.x=mix(q.x,q.lane*LANE,1-Math.exp(-dt*(club.skills[4]?19:14)));
 q.effects=q.effects.filter(e=>q.t-e.at<=1);
 let warn='',speak=null;
 for(let row of q.rows){
  let dz=row.z-q.z;
  if(dz>q.speed*2.25)break;
  if(dz<-.66||row.used===7)continue;
  let idx=round(q.x/LANE)+1,type=row.cells[idx];
  if(dz>.12*q.speed&&dz<q.speed*1.53&&!((1<<idx)&row.used)){
   if(type==='bridge'&&!q.glide){warn=tr('Tap to glide!','Touche pour glisser !');speak=2}
   if(type==='pad'&&!q.jump)warn=tr('Jump!','Saute !');
   if((type==='rock'||type==='tentacle')&&!q.jump&&!warn)warn=tr('Swipe away!','Change de voie !')
  }
  if(dz>.42)continue;
  for(let k=0;k<3;k++){
   let it=row.cells[k];if(!it||row.used&(1<<k))continue;
   let dist=abs((k-1)*LANE+offsetX(row,q)-q.x);
   if(dist<((it==='coin'||it==='gem')?(player.pet===2||player.pet===0&&evolve()>=3?2.52:club.skills[2]?1.54:1.15):it==='rock'?.97:row.moving?1.44:1.15)){
    row.used|=1<<k;if(q.event!==undefined&&['bridge','pad','spiral','chest','secret'].includes(it))row.used=7;collect(it);if(screenName!=='race')return
   }
  }
 }
 if(speak&&warn!==q.warn)talk(speak);q.warn=warn;
 if(q.z>=q.length){q.z=q.length;endRun(true);return}
 updateHud()
}
let stamp=performance.now(),lastDraw=0;
function loop(now){
 let delta=(now-stamp)/1000;stamp=now;
 if(screenName==='practice'){training(min(.07,max(0,delta)));requestAnimationFrame(loop);return}
 if(screenName==='world'){
  if(!$('pop').hidden&&$('lesson')){requestAnimationFrame(loop);return}
  if($('pop').hidden){walkFrame(min(.06,max(0,delta)));if(news)refreshPoolHud()}
  if(now-lastDraw>=22||!lastSky){drawWorld(now*.001);lastDraw=now}
  requestAnimationFrame(loop);return
 }
 if(screenName==='race'){
  if(delta>1.1)pauseRun();
  else for(let dt=min(.11,max(0,delta));dt>0&&screenName==='race';dt-=.025)tick(min(.025,dt))
 }
 if(now-lastDraw>=(screenName==='race'?15:screenName==='home'||screenName==='store'?32:140)||!lastSky){
  drawScene(isRacing()?run.t:now*.001);lastDraw=now
 }
 requestAnimationFrame(loop)
}
let touch=null;
$('app').addEventListener('pointerdown',e=>{
 if(screenName!=='race'||e.target.closest('button')||!e.isPrimary||run.intro>0)return;
 touch={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false};$('app').setPointerCapture(e.pointerId)
});
$('app').addEventListener('pointermove',e=>{
 if(!touch||touch.id!==e.pointerId||screenName!=='race')return;
 let dx=e.clientX-touch.x,dy=e.clientY-touch.y;
 if(!touch.moved&&abs(dx)>=clamp(.065*W,20,37)&&abs(dx)>abs(dy)*.64){steer(Math.sign(dx));touch.moved=true;touch.x=e.clientX;touch.y=e.clientY}
 else if(dy>37&&!touch.moved){glide();touch.moved=true}
});
$('app').addEventListener('pointerup',e=>{if(touch&&touch.id===e.pointerId){if(!touch.moved)glide();touch=null}});
$('app').addEventListener('pointercancel',()=>touch=null);
document.addEventListener('keydown',e=>{
 if(e.repeat||e.target.tagName==='INPUT')return;
 if(screenName==='race'){
  if(e.code==='ArrowLeft'||e.code==='KeyA')steer(-1);
  if(e.code==='ArrowRight'||e.code==='KeyD')steer(1);
  if(e.code==='ArrowDown'||e.code==='Space'){e.preventDefault();glide()}
  if(e.code==='KeyK'&&$('pulse'))eventAction();if(e.code==='Escape')pauseRun()
 }
});
function hash(s){let k=33;for(let x of s)k=(k*31+x.charCodeAt(0))%1296;return k.toString(36).padStart(2,'0')}
function shareCode({n,seed,score}){
 let raw='AR'+n+seed.toString(36).padStart(4,'0')+score.toString(36).padStart(4,'0');
 return (raw+hash(raw)).toUpperCase()
}
function readCode(str){
 let raw=str.trim().toUpperCase().replace(/[ -]/g,'');if(!/^AR[0-5][A-Z0-9]{10}$/.test(raw))return null;
 let q={n:+raw[2],seed:parseInt(raw.slice(3,7),36),score:parseInt(raw.slice(7,11),36)};
 return q.score>0&&q.score<100000&&shareCode(q)===raw?q:null
}

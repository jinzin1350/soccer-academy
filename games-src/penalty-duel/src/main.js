import {build} from './pitch.js';
import {hero as pickedHero,powers,heroPicker,pickHero} from '../../shared/hero.js';
import {duel,bot,score,steadySeed} from './match.js';
import {clamp} from './dive.js';
import {unlock,sfx,setSound,musicLevel,setMusic,pageAudio} from './audio.js';
import * as V from '../../shared/sound.js';
const $=s=>document.querySelector(s),screen=$('#screen'),layer=$('#layer'),toast=$('#toast');
const styles=['Place','Power','Chip'];
const marks={
 ball:'M12 2a10 10 0 1 0 .01 0M12 7l5 4-2 5H9l-2-5 5-4zm0 0V2m5 9 4-2m-6 7 3 4m-9-4-3 4m1-9L3 9',
 web:'M12 2a10 10 0 1 0 .01 0M2 12h20M12 2q-8 10 0 20 8-10 0-20',
 music:'M9 17V5l12-2v12M9 9l12-2M9 17a3.5 2.8 0 1 1-7 0 3.5 2.8 0 1 1 7 0M21 15a3.5 2.8 0 1 1-7 0 3.5 2.8 0 1 1 7 0',
 audio:'M2 9h4l6-5v16l-6-5H2zM16 8q4 4 0 8M19 5q7 7 0 14',
 mute:'M2 9h4l6-5v16l-6-5H2zM16 9l6 6m0-6-6 6',
 exit:'M6 6l12 12M18 6 6 18',tip:'M12 2a10 10 0 1 0 .01 0M9 9a3.2 3.2 0 1 1 5 2.7Q12 13 12 14m0 3v.2',
 arrow:'M4 12h16m-7-7 7 7-7 7',back:'M20 12H4m7-7-7 7 7 7',
 replay:'M3 12a9 9 0 1 1 2 6M3 5v7h7M11 8l5 4-5 4z',
 play:'M6 4l14 8-14 8z',cup:'M7 3h10v7a5 5 0 1 1-10 0zM7 5H3q0 7 5 7m9-7h4q0 7-5 7m-4 3v5m-5 1h10',
 check:'M4 12l5 5L20 6',copy:'M9 9h12v12H9zM5 15H3V3h12v2',
 glove:'M5 11V5a1.5 1.5 0 1 1 3 0v5-7a1.5 1.5 0 1 1 3 0v7-7a1.5 1.5 0 1 1 3 0v7-5a1.5 1.5 0 1 1 3 0v8l2-3q3-2 3 1l-5 9H7L3 12q0-2 2-1z',
 train:'M12 5a7 7 0 1 0 .01 0M12 1v7m0 8v7M1 12h7m8 0h7'};
const icon=k=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${marks[k]}"/></svg>`;
const btn=(id,text,cl='',attr='')=>`<button data-id="${id}" class="${cl}" ${attr}>${text}</button>`;
const small=(id,i,alt)=>btn(id,icon(i),'tool','aria-label="'+alt+'"');
const pathKey='kd.penaltyDuel.v1';
function get(key,def){try{return JSON.parse((key==='.session'?sessionStorage:localStorage).getItem(pathKey+key))??def}catch{return def}}
function put(key,val){try{(key==='.session'?sessionStorage:localStorage).setItem(pathKey+key,JSON.stringify(val))}catch{}}
let audio=get('.sound',true),foot=get('.foot',1)===-1?-1:1;
let musicVolume=get('.music',55);
setSound(audio);setMusic(musicVolume);
let noticeTimer;
// Inside the Kickademy app: a shootout won against the CPU goes to the academy board.
// The app sends a MessagePort; the game only reports wins and shows the app's reply.
let appPort=null,boardText='';
window.addEventListener('message',e=>{
 if(e.source!==window.parent||e.data!=='kickademy-connect-v1'||!e.ports||!e.ports[0])return;
 if(location.protocol!=='file:'&&e.origin!==location.origin)return;
 appPort=e.ports[0];setTimeout(dial,600);
 appPort.onmessage=m=>{const d=m.data;if(d&&d.type==='online'){gotPass(d);return}if(!d||d.type!=='points'||typeof d.text!=='string')return;
  boardText=d.text;message(d.text);const n=$('#boardNote');if(n)n.textContent=d.text};
});
function reportWin(goals){boardText='';if(appPort)try{appPort.postMessage({type:'award',goals:goals.slice()})}catch{}}
function message(text){clearTimeout(noticeTimer);toast.textContent=text;toast.hidden=false;noticeTimer=setTimeout(()=>toast.hidden=true,2400)}
function modal(content){layer.hidden=false;layer.innerHTML=`<article>${content}</article>`}
function close(){layer.hidden=true;layer.innerHTML=''}
function show(cls,content){screen.className=cls;screen.innerHTML=content}
const audioBtn=()=>small('sound',audio?'audio':'mute','Sound');
const logo=()=>`<div class="logo"><i>${icon('ball')}</i> KICKADEMY</div>`;
let pitch;
try{pitch=build($('#field'),outcome,summary,tick)}catch(e){
 screen.innerHTML='<div class="wait">3D graphics unavailable. Open the game in a browser with WebGL 2 enabled.</div>';throw e
}
let mode='solo',phase='menu',history=[],seat=0,turn=0,matchWinner=-1,move=null,choice=null,style=0,view=0,round=0,role=true,practise=false;
let snapshot=null,offline=false,lastKey='',failed=null;
function soundPanel(){
 modal(`<h2>Sound</h2>
 <label class="mixrow" for="musicVolume">Music <output id="volLabel">${musicVolume}%</output></label>
 <input id="musicVolume" type="range" min="0" max="100" step="5" value="${musicVolume}">
 ${btn('voice','Commentary <b>'+(V.voiceOn()?'On':'Off')+'</b>','mixrow','aria-pressed="'+V.voiceOn()+'"')}
 ${btn('sound','All sound <b>'+(audio?'On':'Off')+'</b>','mixrow','aria-pressed="'+audio+'"')}
 ${btn('close','Done','primary')}`);
 $('#musicVolume').addEventListener('input',e=>{
  musicVolume=Number(e.target.value);
  put('.music',musicVolume);setMusic(musicVolume);
  $('#volLabel').textContent=musicVolume+'%';
 });
}
function menu(){
 musicLevel('menu');
 close();finger=null;live=null;phase='menu';mode='solo';history=[];turn=0;seat=0;pitch.menu();here();
 show('home',`<header>${logo()}<div>${small('help','tip','How to play')}${small('music','music','Music and commentary')}${audioBtn()}</div></header>
 <div class="title"><div class="eyebrow"><i></i>THE SHOOTOUT<i></i></div>
 <h1>PENALTY<br><em>DUEL</em></h1></div>
 <div class="actions">
 ${btn('solo',icon('ball')+'<span>Play vs CPU<small>5 kicks each</small></span>'+icon('arrow'),'main primary')}
 ${btn('online',icon('web')+'<span>Play online<small>Live, against your academy</small></span>'+icon('arrow'),'main netplay')}
 <div class="extras">${btn('training',icon('train')+' Training')}${btn('hero',''+pickedHero().name+' · Lv '+powers().level)}${btn('foot',foot===1?'Right foot':'Left foot')}</div></div>`);
 onlineNote();
}
const choose=()=>modal(`<h2>Your player</h2><p>The same player in every Kickademy 3D game.</p>${heroPicker()}${btn('close','Done','primary')}`);
document.addEventListener('click',e=>{const b=e.target.closest('[data-hero]');if(!b)return;pickHero(b.dataset.hero);pitch.dress();menu();choose()});
function help(){
 modal(`<div class="kicker">PENALTY DUEL</div><h2>How to play</h2><div class="rule">${icon('ball')}<p><b>Shoot</b>Choose a shot style. Swipe to start your run and keep steering until contact. Power trades accuracy for speed.</p></div>
 <div class="rule">${icon('glove')}<p><b>Save</b>Watch from behind the keeper. Swipe at the kick. Aim high or low and swipe farther for a longer dive.</p></div>
 <div class="rule">${icon('cup')}<p><b>Win</b>Take five kicks each. A team wins early if the other cannot catch up. Tied? Play one kick each until someone leads.</p></div>
 ${btn('close','Got it','primary')}`)
}
// ---- online: a live rival from the same academy. While the game is open you are on the others' list; tap a name to invite. No chat.
let ws=null,rival=null,wsWanted=false,wsTry=0,opening=false,waitT=0,hall=null,ask=null,barred=false;
const face=h=>`<img class="face" src="../street-3v3/hero-${h}.webp" alt="" width="76" height="76">`;
const plain=t=>String(t).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const linkUp=()=>ws&&ws.readyState===1;
function online(){
 if(!appPort||barred)return modal(`<h2>Play online</h2><p>${barred?'Online matches are for approved players, from their family’s app.':'Open Penalty Duel from your family’s Kickademy app to play live against others from your academy.'}</p>${btn('close','Back','primary')}`);
 phase='lobby';ask=null;lobbyView();if(!ws)dial();
}
const freeCount=()=>linkUp()&&hall?hall.filter(p=>p.free).length:0;
function onlineNote(){const n=$('[data-id=online] small'),c=freeCount();if(n)n.textContent=c?`${c} ${c===1?'player is':'players are'} online now`:'Live, against your academy'}
function lobbyView(){
 if(phase!=='lobby'||ask)return; const list=linkUp()?hall:null,old=$('.people')?.scrollTop||0;
 modal(`<h2>Who’s online</h2>${!list?'<div class="progress"></div><p id="netline">Connecting…</p>'
 :list.length?`<div class="people">${list.map(p=>`<button data-id="ask" data-ref="${plain(p.ref)}" ${p.free?'':'disabled'}>${face(p.hero)}<b>${plain(p.name)}<small>${p.free?'Lv '+Number(p.level):'Playing now'}</small></b><i>${p.free?'Play':''}</i></button>`).join('')}</div>`
 :'<p>No one from your academy is here right now. Names show up here as soon as they open Penalty Duel.</p>'}
 ${list&&!list.some(p=>p.free)?btn('solo','Play the computer','secondary'):''}${btn('offline','Back','link')}`);
 if($('.people'))$('.people').scrollTop=old;
}
function askView(d){
 modal(ask==='in'?`<div class="invite">${face(d.hero)}<h2>${plain(d.name)} wants to play!</h2></div><div class="split">${btn('no','Not now','secondary')}${btn('yes','Play','primary')}</div>`
 :`<div class="invite">${face(d.hero)}<h2>Waiting for ${plain(d.name)}</h2></div><div class="progress"></div>${btn('unask','Cancel','link')}`);
}
let askRef='';
function dial(){ if(opening||barred||!appPort)return;opening=true;wsWanted=true;try{appPort.postMessage({type:'online'})}catch{} clearTimeout(waitT);waitT=setTimeout(()=>{if(opening){opening=false;fell()}},12000) }
function gotPass(d){ clearTimeout(waitT); if(!wsWanted){opening=false;return}
 if(d.off){opening=false;wsWanted=false;barred=true;if(phase==='lobby'){menu();online()}return}
 if(!d.path){opening=false;return fell()}
 const w=new WebSocket(appBase(d.path));ws=w;const t=setTimeout(()=>{if(w.readyState===0)w.close()},9000);
 w.onopen=()=>{clearTimeout(t);opening=false;wsTry=0;offline=false;here()};
 w.onmessage=e=>{if(ws===w){let d;try{d=JSON.parse(e.data)}catch{return}heard(d)}};
 w.onclose=e=>{clearTimeout(t);if(ws!==w)return;ws=null;opening=false;hall=null;onlineNote();if(ask){ask=null;close()}if(e.code===4001){wsWanted=false;if(mode==='online'||phase==='lobby')quitOnline('Penalty Duel was opened somewhere else.');return}fell()};
}
// on the menu you can be invited; in a match against the computer or in training you can't
function here(){ send({op:['menu','lobby'].includes(phase)?'here':'away',hero:pickedHero().id}) }
setInterval(()=>send({op:'ping'}),20000);
document.addEventListener('visibilitychange',()=>{ if(mode==='online')return; if(document.hidden){if(wsWanted){hangUp();wsWanted=false;resumeNet=true}}else if(resumeNet){resumeNet=false;dial();lobbyView()} });
let resumeNet=false;
function hangUp(){ const w=ws;ws=null;hall=null;opening=false;if(ask){ask=null;close()}if(w)try{w.close()}catch{} }
const appBase=path=>{const u=new URL(path,location.href);u.protocol=u.protocol==='http:'?'ws:':'wss:';return u.href};
function fell(){ if(!wsWanted)return; if(++wsTry>6){wsWanted=false;wsTry=0;if(mode==='online'||phase==='lobby')quitOnline('Can’t reach the online game. Check the connection.');return} offline=true;if(mode==='online'){const n=$('#netline');if(n)n.textContent='Reconnecting…'}else lobbyView();setTimeout(()=>{if(wsWanted&&!ws)dial()},Math.min(6000,500*wsTry*wsTry)) }
function send(m){ if(ws&&ws.readyState===1){ws.send(JSON.stringify(m));return true}return false }
function heard(d){
 if(d.type==='lobby'){hall=Array.isArray(d.players)?d.players:[];if(mode!=='online'){onlineNote();lobbyView()}return}
 if(d.type==='asking'){ask='out';askView(d);return}
 if(d.type==='asked'){if(!['menu','lobby'].includes(phase))return send({op:'no',to:d.ref});ask='in';askRef=d.ref;askView(d);sfx.tension();return}
 if(d.type==='unasked'){if(ask){ask=null;close();lobbyView()}if(d.why)message(d.why);return}
 if(d.type==='closed'){if(mode==='online')quitOnline(d.why);else if(d.why)message(d.why);return}
 if(d.type!=='match')return;
 rival=d.rival||rival;
 if(mode!=='online'){mode='online';practise=false;lastKey='';snapshot=null;ask=null;close()}
 const cast=[0,1].map(i=>i===d.seat?pickedHero().id:(rival?rival.hero:'kian')),k=cast.join()+(rival?'':'?');if(rival&&k!==castKey){castKey=k;pitch.dress(cast)}
 update(d);
}
let castKey='';
function quitOnline(text){ snapshot=null;lastKey='';rival=null;castKey='';finger=null;live=null; ask=null;pitch.dress();menu();if(text)message(text) }
function leave(){ if(mode==='online')send({op:'leave'});quitOnline('') }
function training(){modal(`<div class="kicker">NO SCOREBOARD</div><h2>Training</h2><p>Repeat one role and watch every move in slow motion.</p>${btn('shots',icon('ball')+' Take penalties','primary')}${btn('saves',icon('glove')+' Practise saves','secondary')}${btn('close','Back','link')}`)}
function local(nextMode){
 close();mode=nextMode;practise=['shots','saves'].includes(mode);history=[];matchWinner=-1;seat=0;round=0;turn=mode==='saves'?1:0;send({op:'away'});begin();
}
function header(past=history){
 const points=score(past).goals;
 const team=i=>{
 const kicks=past.filter((_,j)=>j%2===i),start=past.length>10?Math.max(0,Math.ceil(past.length/2)-5):0;
 return `<div class="club team${i}"><b>${seat===i?'You':mode==='solo'?'CPU':rival?plain(rival.name):'Rival'}</b><div>${Array.from({length:5},(_,j)=>'<i class="'+(kicks[j+start]?kicks[j+start].result==='Goal'?'in':'out':'')+'"></i>').join('')}</div></div>`};
 const label=practise?'Training '+(round+1):turn>=10?'Sudden death':'Round '+(1+Math.floor(turn/2))+' / 5';
 return `<header>${small('exit','exit','Leave match')}<div class="score">${practise?'':team(0)}<div class="points">${practise?icon('train'):points.join(' – ')}<small>${label}</small></div>${practise?'':team(1)}</div>${audioBtn()}</header>`
}
let finger=null,live=null;
const middle=[0,1.08,0],runMs=1670,windowMs=1040;
function place(){
 const box=pitch.rect(),aim=$('#aim');
 if(!aim)return;
 Object.assign(aim.style,{left:box.x+'px',top:box.y+'px',width:box.w+'px',height:box.h+'px'});
 const dot=$('#dot');
 if(dot){
  dot.style.left=(choice[0]+3.66)/7.32*100+'%';dot.style.top=(1-choice[1]/2.44)*100+'%';
 }
 const line=$('#vector');
 if(line){
  const dx=-choice[0]*box.w/7.32,dy=(1.08-choice[1])*box.h/2.44;
  Object.assign(line.style,{left:box.cx+'px',top:box.cy+'px',width:Math.hypot(dx,dy)+'px',transform:'rotate('+Math.atan2(dy,dx)+'rad)'});
  line.hidden=!live?.moved||Math.hypot(dx,dy)<7;
 }
}
function displayInput(text,sub){
 const label=$('#label'),hint=$('#hint');
 if(label&&label.textContent!==text)label.textContent=text;
 if(hint&&hint.textContent!==sub)hint.textContent=sub;
}
function begin(){
 close();phase='aim';role=turn%2===seat;move=null;finger=null;choice=role?[0,1.18]:middle.slice();
 pitch.aim(turn%2,!role,foot);
 show('game live',header()+`<div class="role"><strong id="label">${role?'Your kick':'Your save'}</strong>
 <span id="hint">${role?'Swipe to shoot. Steer until contact.':'Watch the run-up. Swipe to dive.'}</span><div id="meter" hidden><i></i></div></div>
 <div id="aim">${role?'<div id="dot"></div>':''}</div><div id="vector" hidden></div>
 <div class="controls"><div id="netline"></div>
 <div id="pad" class="${role?'boot':'glove'}"><div class="stick">${icon(role?'ball':'glove')}</div><b>${role?'Drag to kick':'Swipe in any direction'}</b></div>
 ${role?'<div class="options">'+styles.map((s,i)=>btn('shot'+i,s,i===style?'picked':'')).join('')+'</div>':''}
 </div>`);
 live={moved:false,block:middle.slice(),delay:0,flight:null};
 place();musicLevel('match');
 if(turn<2||Math.random()<.4)V.call(role?'pready':'pkeep');
 if(!role&&mode!=='online')startRun(performance.now()+runMs+990,bot(true,history));
}
function randomSeed(){return 1+Math.floor(Math.random()*4294967294)}
function startRun(contact,kick,seed=randomSeed()){
 phase='run';
 Object.assign(live,{contact,kick,seed,moved:false,submitted:false,shotSent:false,confirmed:false,block:middle.slice(),impact:null});
 pitch.tracking(turn%2,!role,kick[3]);
 const options=$('.options');if(options)options.hidden=true;
 if(!role)choice=middle.slice();
 $('#meter').hidden=false;toast.hidden=true;
 displayInput(role?'Keep aiming':'Get ready',role?'Drag left, right, high or low':'Watch the ball. Swipe as they kick.');
 sfx.tension();
}
function steer(e){
 const r=pitch.rect(),f=finger;
 if(!f)return;
 const dx=e.clientX-f.x,dy=e.clientY-f.y;
 const nx=clamp(dx/Math.min(100,innerWidth*.25),-1,1),ny=clamp(-dy/Math.min(86,innerHeight*.1),-1,1);
 if(role){
  if(f.direct||e.clientY<=r.y+r.h+10&&e.clientY>r.y-80&&!f.pad){
   choice=[clamp(((e.clientX-r.x)/r.w-.5)*7.32,-3.63,3.63),clamp((1-(e.clientY-r.y)/r.h)*2.44,.12,2.5)];
  }else{
   choice=[clamp(f.base[0]+nx*3.32,-3.58,3.58),clamp(f.base[1]+ny*1.02,.15,2.42)];
  }
 }else{
  if(!live||live.submitted)return;
  const tap=f.direct&&Math.hypot(dx,dy)<10;
  if(!tap&&Math.hypot(dx,dy)<7)return;
  // The camera is behind the goal. Its screen-right is negative pitch X.
  if(tap){
   choice=[clamp(-(e.clientX-r.cx)*7.32/r.w,-3.44,3.44),clamp(1.08+(r.cy-e.clientY)*2.44/r.h,.12,2.35)];
  }else{
   const len=Math.max(1,Math.hypot(dx,dy)),x=dx/len,y=-dy/len;
   const reach=clamp(len/Math.min(76,innerWidth*.185),.35,1);
   choice=[-clamp(x*1.46,-1,1)*3.23*reach,clamp(1.08+1.46*y,.14,2.27)];
  }
  if(!live.moved)live.delay=live.impact===null?0:clamp((performance.now()-live.impact)*.00025,0,.26);
  live.moved=true;live.block=[...choice,live.delay];
 }
 place();
 const puck=$('.stick');if(puck)puck.style.transform='translate('+nx*37+'px,'+(-ny*15)+'px)';
}
function accepted(){
 if(!layer.hidden)return false;
 if(role)return phase==='aim'||phase==='launch'||phase==='run'&&!live.shotSent&&performance.now()<live.contact;
 return (phase==='run'||phase==='react')&&!live.submitted&&performance.now()>=live.contact-880;
}
document.addEventListener('pointerdown',e=>{
 if(e.target.closest('button,header,article')||finger!==null||!layer.hidden)return;
 if(!accepted()&&(role||phase!=='run'))return;
 unlock();
 const r=pitch.rect();
 finger={id:e.pointerId,x:e.clientX,y:e.clientY,base:choice.slice(),pad:!!e.target.closest('#pad'),direct:e.clientY>r.y-18&&e.clientY<r.y+r.h+18};
 try{screen.setPointerCapture(e.pointerId)}catch{}
 if(accepted())steer(e);else displayInput('Get ready','Swipe when the bar turns green');
 if(role&&phase==='aim'){
  if(mode==='online'){phase='launch';displayInput('Get set','Keep steering');$('.options').hidden=true;submit('start',{style,foot})}
  else {const kick=[...choice,style,foot];startRun(performance.now()+runMs,kick,steadySeed(kick,1+Math.round(4*Math.max(0,powers().shot)),randomSeed))}
 }
});
document.addEventListener('pointermove',e=>{if(finger?.id===e.pointerId&&accepted())steer(e)});
function release(e){
 if(!finger||finger.id!==e.pointerId)return;
 if(accepted()&&e.type==='pointerup')steer(e);
 finger=null;
 const puck=$('.stick');if(puck)puck.style.transform='';
}
for(const evt of ['pointerup','pointercancel','lostpointercapture'])document.addEventListener(evt,release);
window.addEventListener('resize',()=>{pitch.resize();place()});
function startFlight(now){
 const L=live;
 phase='react';L.impact=now;
 L.flight=duel(L.kick,middle,L.seed,true);
 sfx.kick(L.flight.shot.speed/28);
 if(role){
  L.block=mode==='online'?middle:bot(false,history);
  L.submitted=true;
  if(mode!=='online')settle();
 }else{
  displayInput('Dive now!','Swipe to reach the ball');
 }
}
function settle(){
 const L=live;
 const {result}=duel(L.kick,L.block,L.seed);
 L.final={kick:L.kick,block:L.block,seed:L.seed,result};
}
function goLive(v,at){
 phase='play';finger=null;move=v;
 if(mode!=='online'){
  history.push(move);
  if(!practise){matchWinner=score(history).winner;if(mode==='solo'&&matchWinner===seat)reportWin(score(history).goals)}
 }
 show('game',header(history.slice(0,-1))+'<div id="result"></div>');
 pitch.carry(move,turn%2,at);
}
function tick(){
 if(!live||!['run','react'].includes(phase))return;
 const now=performance.now(),L=live,left=L.contact-now,bar=$('#meter i');
 if(phase==='run'){
  if(role&&!L.shotSent)L.kick=[...choice,L.kick[2],L.kick[3]];
  if(bar)bar.style.width=100*clamp(1-left/runMs)+'%';
  if(!role&&left<=880&&left>0){
   $('#meter')?.classList.add('go');
   displayInput('Dive now!',L.moved?'Follow the shot':'Swipe in any direction');
  }
  pitch.sample(clamp(-left*.8512/runMs,-1.12,0),L.kick,L.block,L.seed,null);
  if(left>0)return;
  if(role&&!L.shotSent){
   L.shotSent=true;finger=null;
   if(mode==='online')submit('play',{play:L.kick});
  }
  if(mode==='online'&&!role&&!L.confirmed){displayInput('Watch the ball','Waiting for contact…');return}
  startFlight(now);
 }
 const elapsed=now-L.impact;
 if(!role&&!L.submitted){
  if(bar)bar.style.width=100*clamp(1-elapsed/windowMs)+'%';
  if(elapsed>=windowMs||L.moved&&elapsed>=Math.max(120,L.delay*4000+115)){
   L.submitted=true;finger=null;
   if(mode==='online')submit('play',{play:L.block});
   else settle();
  }
 }
 const at=clamp(elapsed*.00025,0,.26);
 pitch.sample(at,L.kick,L.block,L.seed,L.flight);
 if(L.final&&at>=.22){goLive(L.final,at);return}
 if(L.submitted&&$('#pad')){
  $('#pad').hidden=true;$('#meter').hidden=true;$('#aim').hidden=true;$('#vector').hidden=true;
  displayInput('',elapsed>1200?'Waiting for the other player…':'');
 }
}


function animate(replay=false){
 musicLevel('shot');
 close();phase=replay?'replay':'play';
 toast.hidden=true;show('game',header(replay?history:history.slice(0,-1))+'<div id="result"></div>'+(replay?`<div class="controls"><div class="options">${['Pitch','Side','Net'].map((s,i)=>btn('view'+i,s,i===view?'picked':'')).join('')}</div>${btn('skip','End replay','secondary')}</div>`:''));
 pitch.play(move,turn%2,replay?view:-1);
}
function outcome(S,replay){
 seenAt=performance.now();
 musicLevel('result');
 const good=role===(move.result==='Goal');
 const title=move.result==='Goal'?'Goal!':move.result==='Save'?'Saved!':move.result+'!';
 const detail=S.saved?({glove:'Glove save',arm:'Arm save',body:'Body block',head:'Head block',leg:'Leg save',boot:'Boot save'})[S.saved]:styles[S.kick[2]]+' · '+Math.round(S.shot.speed*3.6)+' km/h';
 if($('#result'))$('#result').innerHTML=`<div class="verdict ${good?'yes':''}">${title}<small>${detail}</small></div>`;
 if(!replay){$('#screen header').outerHTML=header();const R=move.result;if(R==='Goal'){if(role)V.goalCall(true,pickedHero().name);else V.call('pbeaten')}else if(R==='Save')V.call(role?'pdenied':'psaved');else V.call(role?'pwide':'pmissed')}
}
let paid='',autoT,seenAt=0;
// the next kick comes by itself, two seconds after the ball. Not while a window is open or the phone is put away
function goOn(ms){ clearTimeout(autoT);autoT=setTimeout(()=>{if(phase!=='summary')return;if(document.hidden||!layer.hidden)return goOn(700);nextTurn()},ms) }
function summary(replay){
 queueMicrotask(()=>{const n=$('#boardNote');if(n)n.textContent=boardText||'Saving board points…'});
 if(!['play','replay'].includes(phase))return;
 phase='summary';musicLevel('result');
 const final=matchWinner!==-1,won=seat===matchWinner,success=role===(move.result==='Goal');
 let text=final?(won?'You win!':'Rival wins'):move.result==='Goal'?(role?'You scored!':'Rival scored'):move.result==='Save'?(role?'Saved!':'Great save!'):move.result+'!';
 if(final&&!replay){if(won)sfx.fanfare();setTimeout(()=>V.call(won?'pwin':'plose'),500);if(won&&mode==='online'&&paid!==snapshot.room+snapshot.series){paid=snapshot.room+snapshot.series;reportWin(score(history).goals)}}
 const next=final?'Rematch':practise?'Try again':role?'Next · Save':'Next · Shoot';
 show('game',header()+`<div class="controls resultbar"><strong class="${(final?won:success)?'yes':''}">${text}</strong>
 ${final&&won&&['solo','online'].includes(mode)&&appPort?'<small id="boardNote" class="board-note" role="status"></small>':''}
 <div class="split">${btn('replay',icon('replay')+' Replay','secondary')}${btn('next',next+icon('arrow'),'primary')}</div>
 ${final?btn('leave','Back to menu','link'):''}</div>`);
 if(!final){const ms=Math.max(900,2000-(performance.now()-seenAt)),b=$('.resultbar .primary');b.classList.add('auto');b.style.setProperty('--ms',ms+'ms');goOn(ms)}
}
function nextTurn(){
 clearTimeout(autoT);if(phase!=='summary')return;
 if(mode==='online'){phase='sending';waitView('Waiting for your rival…');submit('ready');return}
 if(matchWinner!==-1){local('solo');return}
 if(practise)round++;else turn++;begin();
}

function waitView(title){
 show('game',header()+`<div class="controls resultbar"><div class="progress"></div><b>${title}</b><small id="netline"></small></div>`)
}
function meet(){ // who you are playing, before the first kick
 const h=pickedHero();modal(`<h2>Rival found!</h2><div class="meet"><div>${face(h.id)}<b>You</b><small>${h.name} · Lv ${powers().level}</small></div><i>VS</i><div>${face(rival.hero)}<b>${plain(rival.name)}</b><small>Lv ${rival.level}</small></div></div><p>${role?'You shoot first.':'You save first.'}</p>`);setTimeout(()=>{if(!layer.hidden&&$('.meet')){close();place()}},2600)
}
function update(data){
 const prev=snapshot;snapshot=data;
 const key=[data.series,data.turn,data.stage,data.ready,data.run?.contact].join('/');
 if(key!==lastKey){
  lastKey=key;seat=data.seat;history=data.history;matchWinner=data.winner;
  if(data.stage==='choose'){
   turn=data.turn;begin();
   if(!role)displayInput('Your save','Waiting for the run-up…');
   if(!data.turn&&data.series===1&&rival&&!prev?.turn&&!(prev&&prev.stage==='run'))meet();
  }else if(data.stage==='run'){
   turn=data.turn;
   if(!['launch','aim'].includes(phase)||!live)begin();else close();
   const r=data.run;
   startRun(performance.now()+r.contact-data.now,[0,1.18,r.style,r.foot],r.seed);
   if(r.kick&&role){live.kick=r.kick;live.shotSent=true}
  }else if(data.ready&&prev?.stage===data.stage){phase='locked';waitView(data.stage==='final'?'Rematch requested…':'Waiting for your rival…')}
  else{
   turn=data.turn-1;role=seat===turn%2;
   if(prev?.stage==='run'&&live&&['run','react'].includes(phase)){
    live.final=data.last;live.block=data.last.block;live.kick=data.last.kick;live.submitted=true;live.confirmed=true;
    if(phase==='run')startFlight(performance.now());
    live.block=data.last.block;
   }else{move=data.last;pitch.aim(turn%2,!role,foot);animate()}
  }
 }
 if(data.stage==='run'&&data.run.kick&&live){
  live.kick=data.run.kick;live.confirmed=true;
 }
 if(failed&&failed.turn===data.turn&&failed.series===data.series){const f=failed;failed=null;send(f)}else failed=null;
 if($('#netline'))$('#netline').textContent=data.connected?'':'Your rival lost connection. Waiting…';
}


function submit(op,more={}){ if(!snapshot)return; const m={op,turn:snapshot.turn,series:snapshot.series,...more}; if(!send(m)&&op!=='sync')failed=m }
document.addEventListener('pointerup',e=>{
 if(phase==='menu'&&!e.target.closest('button'))unlock();
});
document.addEventListener('click',e=>{
 const id=e.target.closest('button')?.dataset.id;if(!id)return;
 if(id==='sound'){
  audio=!audio;put('.sound',audio);setSound(audio);
  if(audio)unlock();
  const speaker=$('#screen [data-id=sound]');
  if(speaker)speaker.innerHTML=icon(audio?'audio':'mute');
  if($('#musicVolume'))soundPanel();
  return
 }
 unlock();
 if(id==='music')return soundPanel();
 if(id==='voice'){
  V.setVoice(!V.voiceOn());soundPanel();if(V.voiceOn())V.call('pready');
  return
 }
 sfx.click();
 if(id==='help')return help();
 if(id==='hero'){choose();return}
 if(id==='foot'){foot*=-1;put('.foot',foot);menu();return}
 if(id==='training')return training();
 if(id==='solo'||id==='shots'||id==='saves'){ask=null;return local(id)}
 if(id==='online')return online();
 if(id==='ask'){if(!send({op:'ask',to:e.target.closest('button').dataset.ref}))message('Connecting…');return}
 if(id==='unask'){send({op:'unask'});ask=null;lobbyView();return}
 if(id==='yes'){send({op:'yes',to:askRef});return}
 if(id==='no'){send({op:'no',to:askRef});ask=null;close();lobbyView();return}
 if(id==='offline'){menu();return}
 if(id==='close')return close();
 if(id==='exit'&&['run','react','launch'].includes(phase)){message('Finish this kick first');return}
 if(id==='exit')return modal(`<h2>Leave match?</h2><p>${mode==='online'?'The match ends for both of you.':'This shootout will end.'}</p>${btn('close','Keep playing','primary')}${btn('leave','Leave match','link')}`);
 if(id==='leave'){if(mode==='online')leave();else menu();return}
 if(id.startsWith('shot')){
  style=+id.slice(4);[...document.querySelectorAll('.options button')].forEach((b,i)=>b.classList.toggle('picked',i===style));
  message(['Accurate · 79 km/h','Fast · 106 km/h','Soft lift · 58 km/h'][style]);return
 }
 if(id==='next')return nextTurn();
 if(id==='replay'){view=1;return animate(true)}
 if(id.startsWith('view')){view=+id.slice(4);return animate(true)}
 if(id==='skip'){pitch.aim(turn%2,!role,foot);return summary(true)}
});
document.addEventListener('visibilitychange',()=>{pageAudio();if(!document.hidden&&mode==='online')submit('sync')});
menu();



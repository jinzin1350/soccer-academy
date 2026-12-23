import {build} from './pitch.js';
import {hero as pickedHero,powers,heroPicker,pickHero} from '../../shared/hero.js';
import {duel,bot,score,steadySeed} from './match.js';
import {clamp} from './dive.js';
import {unlock,sfx,setSound,soundtrack,musicLevel,setMusic,pageAudio} from './audio.js';
import song from './golden-hour.mp3';
soundtrack(song);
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
let musicVolume=get('.music',55),voice=get('.voice',false);
setSound(audio);setMusic(musicVolume);
function say(text){if(!audio||!voice||document.hidden||!window.speechSynthesis)return;try{speechSynthesis.cancel();const v=new SpeechSynthesisUtterance(text);v.lang='en-CA';v.rate=1.0;v.volume=.52;speechSynthesis.speak(v)}catch{}}
let noticeTimer;
// Inside the Kickademy app: a shootout won against the CPU goes to the academy board.
// The app sends a MessagePort; the game only reports wins and shows the app's reply.
let appPort=null,boardText='';
window.addEventListener('message',e=>{
 if(e.source!==window.parent||e.data!=='kickademy-connect-v1'||!e.ports||!e.ports[0])return;
 if(location.protocol!=='file:'&&e.origin!==location.origin)return;
 appPort=e.ports[0];
 appPort.onmessage=m=>{const d=m.data;if(!d||d.type!=='points'||typeof d.text!=='string')return;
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
const hosted=false;
const invite=location.hash.slice(1).toUpperCase().match(/^[A-HJ-NP-Z2-9]{7}$/)?.[0]||'';
let mode='solo',phase='menu',history=[],seat=0,turn=0,matchWinner=-1,move=null,choice=null,style=0,view=0,round=0,role=true,practise=false;
let auth=null,snapshot=null,interval,epoch=0,inflight=false,offline=false,lastKey='',failed=null;
function soundPanel(){
 modal(`<div class="kicker">SOUNDTRACK</div><h2>Golden Hour</h2>
 <label class="mixrow" for="musicVolume">Music <output id="volLabel">${musicVolume}%</output></label>
 <input id="musicVolume" type="range" min="0" max="100" step="5" value="${musicVolume}">
 ${window.speechSynthesis?btn('voice','English commentary <b>'+(voice?'On':'Off')+'</b>','mixrow','aria-pressed="'+voice+'"'):''}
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
 close();finger=null;live=null;phase='menu';mode='solo';history=[];turn=0;seat=0;pitch.menu();
 const resume=get('.session',null);
 show('home',`<header>${logo()}<div>${small('help','tip','How to play')}${small('music','music','Music and commentary')}${audioBtn()}</div></header>
 <div class="title"><div class="eyebrow"><i></i>THE SHOOTOUT<i></i></div>
 <h1>PENALTY<br><em>DUEL</em></h1></div>
 <div class="actions">
 ${resume&&hosted?btn('resume','Resume online match '+icon('arrow'),'resume'):''}
 ${btn('solo',icon('ball')+'<span>Play vs CPU<small>5 kicks each</small></span>'+icon('arrow'),'main primary')}
 <div class="extras">${btn('training',icon('train')+' Training')}${btn('hero',''+pickedHero().name+' · Lv '+powers().level)}${btn('foot',foot===1?'Right foot':'Left foot')}</div></div>`);
}
const choose=()=>modal(`<h2>Your player</h2><p>The same player in every Kickademy 3D game.</p>${heroPicker()}${btn('close','Done','primary')}`);
document.addEventListener('click',e=>{const b=e.target.closest('[data-hero]');if(!b)return;pickHero(b.dataset.hero);pitch.dress();menu();choose()});
function help(){
 modal(`<div class="kicker">PENALTY DUEL</div><h2>How to play</h2><div class="rule">${icon('ball')}<p><b>Shoot</b>Choose a shot style. Swipe to start your run and keep steering until contact. Power trades accuracy for speed.</p></div>
 <div class="rule">${icon('glove')}<p><b>Save</b>Watch from behind the keeper. Swipe at the kick. Aim high or low and swipe farther for a longer dive.</p></div>
 <div class="rule">${icon('cup')}<p><b>Win</b>Take five kicks each. A team wins early if the other cannot catch up. Tied? Play one kick each until someone leads.</p></div>
 ${btn('close','Got it','primary')}`)
}
function online(){
 if(!hosted){modal(`<h2>Online duel</h2><p>This file runs offline. Open the hosted Penalty Duel link on both phones to create or join a room.</p><p>The server edition comes with a launcher for a shared Wi-Fi network.</p>${btn('close','Back','primary')}`);return}
 if(get('.session',null))return modal(`<h2>Match in progress</h2>${btn('resume','Reconnect','primary')}${btn('abandon','Leave old room','link')}`);
 modal(`<div class="kicker">PRIVATE MATCH</div><h2>Online duel</h2><p>Create a room and share its code with a friend. No account needed.</p>
 ${btn('create',icon('web')+' Create room','primary')}
 <div class="sep">or enter a room code</div>
 <input id="code" aria-label="Room code" placeholder="7 letters or numbers" maxlength="7" spellcheck="false" autocomplete="off" value="${invite}">
 ${btn('join','Join room '+icon('arrow'),'secondary')}${btn('close','Cancel','link')}`);
}
function training(){modal(`<div class="kicker">NO SCOREBOARD</div><h2>Training</h2><p>Repeat one role and watch every move in slow motion.</p>${btn('shots',icon('ball')+' Take penalties','primary')}${btn('saves',icon('glove')+' Practise saves','secondary')}${btn('close','Back','link')}`)}
function local(nextMode){
 close();mode=nextMode;practise=['shots','saves'].includes(mode);history=[];matchWinner=-1;seat=0;round=0;turn=mode==='saves'?1:0;begin();
}
function header(past=history){
 const points=score(past).goals;
 const team=i=>{
 const kicks=past.filter((_,j)=>j%2===i),start=past.length>10?Math.max(0,Math.ceil(past.length/2)-5):0;
 return `<div class="club team${i}"><b>${seat===i?'You':mode==='solo'?'CPU':'Rival'}</b><div>${Array.from({length:5},(_,j)=>'<i class="'+(kicks[j+start]?kicks[j+start].result==='Goal'?'in':'out':'')+'"></i>').join('')}</div></div>`};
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
 if(turn<2)say(role?'Your kick!':'Get ready!');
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
 musicLevel('result');
 const good=role===(move.result==='Goal');
 const title=move.result==='Goal'?'Goal!':move.result==='Save'?'Saved!':move.result+'!';
 const detail=S.saved?({glove:'Glove save',arm:'Arm save',body:'Body block',head:'Head block',leg:'Leg save',boot:'Boot save'})[S.saved]:styles[S.kick[2]]+' · '+Math.round(S.shot.speed*3.6)+' km/h';
 if($('#result'))$('#result').innerHTML=`<div class="verdict ${good?'yes':''}">${title}<small>${detail}</small></div>`;
 if(!replay){$('#screen header').outerHTML=header();say(title)}
}
function summary(replay){
 queueMicrotask(()=>{const n=$('#boardNote');if(n)n.textContent=boardText||'Saving board points…'});
 if(!['play','replay'].includes(phase))return;
 phase='summary';musicLevel('result');
 const final=matchWinner!==-1,won=seat===matchWinner,success=role===(move.result==='Goal');
 let text=final?(won?'You win!':'Rival wins'):move.result==='Goal'?(role?'You scored!':'Rival scored'):move.result==='Save'?(role?'Saved!':'Great save!'):move.result+'!';
 if(final&&!replay){if(won)sfx.fanfare();say(text)}
 const next=final?'Rematch':practise?'Try again':role?'Next · Save':'Next · Shoot';
 show('game',header()+`<div class="controls resultbar"><strong class="${(final?won:success)?'yes':''}">${text}</strong>
 ${final&&won&&mode==='solo'&&appPort?'<small id="boardNote" class="board-note" role="status"></small>':''}
 <div class="split">${btn('replay',icon('replay')+' Replay','secondary')}${btn('next',next+icon('arrow'),'primary')}</div>
 ${final?btn('leave','Back to menu','link'):''}</div>`)
}
function nextTurn(){
 if(phase!=='summary')return;
 if(mode==='online'){phase='sending';waitView('Waiting for your friend…');submit('ready');return}
 if(matchWinner!==-1){local('solo');return}
 if(practise)round++;else turn++;begin();
}

function waitView(title){
 show('game',header()+`<div class="controls resultbar"><div class="progress"></div><b>${title}</b><small id="netline">Room ${auth.room}</small></div>`)
}
function lobby(){
 musicLevel('menu');
 phase='invite';show('lobby',`<header>${logo()}${small('leave','exit','Close room')}</header><article><div class="kicker">PRIVATE DUEL</div><h2>Invite a friend</h2>
 <p>Share this code with one friend. They can open Online duel and join your room.</p><div class="room">${auth.room}</div>
 ${btn('copy',icon('copy')+' Copy invite link','primary')}
 <div class="progress"></div><p id="netline">Waiting for player two…</p>${btn('leave','Cancel room','link')}</article>`)
}
function update(data){
 const prev=snapshot;snapshot=data;
 const key=[data.series,data.turn,data.stage,data.ready,data.run?.contact].join('/');
 if(key!==lastKey){
  lastKey=key;seat=data.seat;history=data.history;matchWinner=data.winner;
  if(data.stage==='closed')return disconnect('Your friend left the room.');
  if(data.stage==='invite')lobby();
  else if(data.stage==='choose'){
   turn=data.turn;begin();
   if(!role)displayInput('Your save','Waiting for the run-up…');
  }else if(data.stage==='run'){
   turn=data.turn;
   if(!['launch','aim'].includes(phase)||!live)begin();else close();
   const r=data.run;
   startRun(performance.now()+r.contact-data.now,[0,1.18,r.style,r.foot],r.seed);
   if(r.kick&&role){live.kick=r.kick;live.shotSent=true}
  }else if(data.ready){phase='locked';waitView(data.stage==='final'?'Rematch requested…':'Waiting for your friend…')}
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
 if($('#netline')&&data.stage!=='invite')$('#netline').textContent=!data.connected?'Waiting for your friend to reconnect…':data.stage==='run'?'':'Room · '+auth.room;
 if(data.stage==='invite'&&$('#netline'))$('#netline').textContent='Waiting for player two…'
}


async function request(body){
 const c=new AbortController(),timer=setTimeout(()=>c.abort(),6500);
 try{
  const r=await fetch('/duel',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal:c.signal,cache:'no-store'});
  const d=await r.json();
  if(!r.ok)throw Object.assign(Error(d.error),{status:r.status});return d;
 }finally{clearTimeout(timer)}
}
function disconnect(text){
 ++epoch;auth=null;put('.session',null);clearTimeout(interval);inflight=false;failed=null;lastKey='';snapshot=null;menu();if(text)message(text)
}
function leave(){
 const old=auth;disconnect();if(old)request({...old,op:'leave'}).catch(()=>{})
}
async function connect(op){
 if(inflight)return;
 const body={op};
 if(op==='resume'){
  const saved=get('.session',null);if(!saved)return menu();
  Object.assign(body,saved,{op:'sync'});
 }
 if(op==='join'){
  body.room=$('#code').value.trim().toUpperCase();
  if(!/^[A-HJ-NP-Z2-9]{7}$/.test(body.room))return message('Enter a valid 7-character room code');
 }
 const thisEpoch=++epoch;inflight=true;
 modal('<h2>Connecting…</h2><div class="progress"></div>'+btn('cancel','Cancel','link'));
 try{
  const data=await request(body);
  if(thisEpoch!==epoch)return;
  auth={room:data.room,token:data.token||body.token};put('.session',auth);
  mode='online';practise=false;offline=false;lastKey='';close();update(data);
  if(auth)schedule();
 }catch(e){
  if(epoch!==thisEpoch)return;
  if(op==='resume'&&e.status===404)put('.session',null);
  menu();message(e.status?e.message:'Cannot reach the game server. Try again.');
 }finally{if(thisEpoch===epoch)inflight=false}
}
function schedule(){
 clearTimeout(interval);if(!auth)return;
 interval=setTimeout(()=>submit('sync'),document.hidden?4500:offline?2100:snapshot?.stage==='run'?130:phase==='aim'?245:520)
}
async function submit(op,more={}){
 if(!auth)return;
 if(inflight){
  if(op!=='sync'){const e=epoch,seq=snapshot.series,at=snapshot.turn;setTimeout(()=>{if(epoch===e&&snapshot?.series===seq&&snapshot?.turn===at)submit(op,more)},36)}
  return;
 }
 clearTimeout(interval);
 const e=epoch;inflight=true;
 const body=failed||{...auth,op,turn:snapshot.turn,series:snapshot.series,...more};
 try{
  const data=await request(body);
  if(e!==epoch)return;
  failed=null;offline=false;update(data);
 }catch(err){
  if(e!==epoch)return;
  if(err.status===400){failed=null;lastKey='';return}
  if(err.status===404||err.status===403)return disconnect('Room closed. Start a new duel.');
  if(body.op!=='sync')failed=body;
  if(!offline)message('Connection lost. Retrying…');offline=true;
  if($('#netline'))$('#netline').textContent='Reconnecting…'
 }finally{if(e===epoch){inflight=false;schedule()}}
}
async function copy(){
 const url=location.href.split('#')[0]+'#'+auth.room;
 try{await navigator.clipboard.writeText(url);message('Invite link copied!')}
 catch{
  modal('<h2>Invite link</h2><p>Press and hold the link to copy it.</p><input id="share" readonly>'+btn('close','Done','primary'));$('#share').value=url;$('#share').select()
 }
}
document.addEventListener('pointerup',e=>{
 if(phase==='menu'&&!e.target.closest('button'))unlock();
});
document.addEventListener('click',e=>{
 const id=e.target.closest('button')?.dataset.id;if(!id)return;
 if(id==='sound'){
  audio=!audio;put('.sound',audio);setSound(audio);
  if(!audio)window.speechSynthesis?.cancel();else unlock();
  const speaker=$('#screen [data-id=sound]');
  if(speaker)speaker.innerHTML=icon(audio?'audio':'mute');
  if($('#musicVolume'))soundPanel();
  return
 }
 unlock();
 if(id==='music')return soundPanel();
 if(id==='voice'){
  voice=!voice;put('.voice',voice);soundPanel();
  if(voice)say('You’re ready!');else window.speechSynthesis?.cancel();
  return
 }
 sfx.click();
 if(id==='help')return help();
 if(id==='hero'){choose();return}
 if(id==='foot'){foot*=-1;put('.foot',foot);menu();return}
 if(id==='training')return training();
 if(id==='solo'||id==='shots'||id==='saves')return local(id);
 if(id==='online')return online();
 if(id==='abandon'){auth=get('.session',null);leave();online();return}
 if(id==='cancel'){++epoch;inflight=false;menu();return}
 if(['create','join','resume'].includes(id))return connect(id);
 if(id==='copy')return copy();
 if(id==='close')return close();
 if(id==='exit'&&['run','react','launch'].includes(phase)){message('Finish this kick first');return}
 if(id==='exit')return modal(`<h2>Leave match?</h2><p>${auth?'This will close the room for both players.':'This shootout will end.'}</p>${btn('close','Keep playing','primary')}${btn('leave','Leave match','link')}`);
 if(id==='leave'){if(auth)leave();else menu();return}
 if(id.startsWith('shot')){
  style=+id.slice(4);[...document.querySelectorAll('.options button')].forEach((b,i)=>b.classList.toggle('picked',i===style));
  message(['Accurate · 79 km/h','Fast · 106 km/h','Soft lift · 58 km/h'][style]);return
 }
 if(id==='next')return nextTurn();
 if(id==='replay'){view=1;return animate(true)}
 if(id.startsWith('view')){view=+id.slice(4);return animate(true)}
 if(id==='skip'){pitch.aim(turn%2,!role,foot);return summary(true)}
});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&$('#code'))connect('join')});
document.addEventListener('visibilitychange',()=>{pageAudio();if(document.hidden)window.speechSynthesis?.cancel();else if(auth)submit('sync')});
menu();if(hosted&&invite)online();



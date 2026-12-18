'use strict';
function clearControls(){
 Object.assign(actions,{x:0,z:0,to:null,stick:null,chase:false,down:{}});
 clearStick()
}
function backWorld(){clearControls();if(speaker)try{speaker.stop()}catch{}explore()}
let boardNote='';   // what happened to the academy board points for the last mission won
function finish(m,win){
 if(m.end)return;m.win=win;m.end=true;
 let earned=player.stars[m.n]?10:50;
 if(win){
  if(earned===50)player.bank+=15;
  player.stars[m.n]=3;if(m.n<6)club.skills[m.n]=1;
  award(earned,0)
  // the app puts a won mission on the academy board (counted once a day per mission)
  boardNote=m.n<8?(port&&connection!=='practice'?'Saving board points…':port?'':'Practice copy · no board points'):'';
  if(port&&m.n<8)port.postMessage({type:'win',mission:m.n});
 }
 clearControls();setTimeout(()=>{
  if(match!==m)return;
  talk(win?14:18,true);
  modal(closeBtn()+'<small>'+gamesList[m.n][0]+'</small><h2>'+(win?'Mission complete!':'Full time')+'</h2><p>'+(win?'★  +'+earned+' XP'+(earned===50?' · 🪙 +15':''):'You can try again whenever you like.')+'</p><p class="mission">'+(m.n>=1&&m.n<=4?gamesList[m.n][2]+' ✓<br>':'Blue '+m.blue+' – '+m.red+' Red<br>')+m.passes+(m.passes===1?' pass':' passes')+' · '+m.shots+(m.shots===1?' shot':' shots')+' · '+m.tackles+(m.tackles===1?' steal':' steals')+'</p>'+(win&&boardNote?'<p class="mini board-note" id="boardNote"></p>':'')+btn('out','Back to the world')+btn('again','Play again','secondary')+btn('next','All games','plain'),{close:backWorld,out:backWorld,again:()=>startField(m.n),next:()=>{backWorld();academy()}});
  if($('boardNote'))$('boardNote').textContent=boardNote
 },1250)
}
function pauseGame(){
 if(screenName!=='field'||!match||match.end||!$('pop').hidden)return;
 clearControls();
 modal(closeBtn()+'<small>'+gamesList[match.n][0]+'</small><h2>Time out</h2><p>'+gamesList[match.n][1]+'</p><p class="mini">Tap grass to move. Tap a teammate to pass. Tap either side of the goal to aim. Hold Chase, then tap Steal.</p><p class="mini">Keyboard · WASD / arrows, Space to shoot or steal, E to pass or switch, Shift to dash, C to chase.</p>'+btn('resume','Resume')+btn('out','Back to the world','secondary')+btn('again','Restart','plain')+btn('all','All games','plain'),{close:hidePop,resume:hidePop,out:backWorld,again:()=>startField(match.n),all:()=>{backWorld();academy()}})
}
function startField(n){
 clearControls();match=newMatch(n);
 page('field','<div id="hud">'+roundBtn('pause','pause','Pause')+'<div class="score"><b id="blue">0</b><span id="clock">VS</span><b id="red">0</b></div><button id="sound" class="round"></button></div><div id="mission"></div><button id="view" aria-label="Switch camera"><canvas width="120" height="172" id="tactic"></canvas><small>View</small></button><div id="hint"></div><div id="stick" aria-label="Move"><b id="knob"></b></div><button id="shoot">Shoot</button><button id="pass">Pass</button><button id="dash">Dash</button>');
 bind({pause:pauseGame,view:()=>match.high=!match.high});soundControl();
 let ui=$('ui');function stick(e){
  let r=$('stick').getBoundingClientRect(),x=e.clientX-r.x-r.width*.5,z=r.y+r.height*.5-e.clientY,k=max(r.width*.29,magnitude(x,z));
  actions.x=x/k;actions.z=z/k;actions.to=null;$('knob').style.transform='translate('+actions.x*r.width*.28+'px,'+(-actions.z*r.width*.28)+'px)'
 }
 ui.onpointerdown=e=>{
  if(!$('pop').hidden||!match||match.end)return;
  startAudio();let el=e.target.closest('button'),id=el?.id;
  if(el){
   if(!['pass','shoot','dash'].includes(id))return;
   e.preventDefault();
   if(id==='dash'&&match.owner?.side===-1){actions.chase=true;actions.chaseID=e.pointerId;ui.setPointerCapture(e.pointerId)}
   else command(match,id);
   return
  }
  if(e.target.closest('#stick')){actions.stick=e.pointerId;ui.setPointerCapture(e.pointerId);stick(e);return}
  if(!view.field||match.freeze)return;
  let x=e.clientX,y=e.clientY;
  if(match.owner===match.hero){
   for(let p of match.team)if(p!==match.hero){let [a,b,k]=point(p.x,1.66,p.z);if(k>0&&abs(x-a)<max(28,k*view.f)&&abs(y-b)<max(32,2*view.f*k)){match.waiting=false;passBall(match,p);return}}
   let [a,b,k]=point(0,1.53,GOAL);
   if(![1,2].includes(n)&&abs(x-a)<POST*k*view.f+24&&abs(y-b)<max(40,k*view.f*2.6)){command(match,'shoot',x<a?-1:1);return}
  }
  actions.to=groundPoint(x,y)
 };
 ui.onpointermove=e=>{if(e.pointerId===actions.stick)stick(e)};
 ui.onpointercancel=ui.onpointerup=e=>{
  if(actions.chaseID===e.pointerId)actions.chase=false;
  if(e.pointerId===actions.stick){actions.stick=null;actions.x=actions.z=0;$('knob').style.transform='none'}
 };
 for(let id of ['pass','dash','shoot'])$(id).onclick=e=>{if(!e.detail)command(match,id)};
 refresh(match);talk(n,true)
}
function refresh(m){
 let n=m.n,attack=m.owner===m.hero,defending=m.owner?.side===-1;
 let practice=n>=1&&n<=4;
 put('blue',practice?(n===2?m.streak:m.progress):m.blue);put('red',practice?(n<3?5:2):m.red);put('clock',practice?'/':n===7?Math.ceil(m.clock)+'s':n===8?'VS':'•');
 put('mission',gamesList[n][2]+(n===6&&m.assist?' · '+Math.ceil(m.assist)+'s':''));
 put('shoot',attack?'Shoot':m.flight?'…':'Steal');put('pass',attack?'Pass':'Switch');put('dash',defending?'Chase':m.cool>0?m.cool.toFixed(1):'Dash');
 $('pass').hidden=m.team.length===1;$('shoot').hidden=n===1||n===2&&!defending;
 $('dash').classList.toggle('cool',!defending&&m.cool>0);
 put('hint',m.waiting?['Move up or tap a goal corner','Follow the gold gates','Tap a teammate to pass','Tap the gold target','Hold Chase, then tap Steal','Use Dash to get past red','Pass before you shoot','Win before time runs out','Move, pass or shoot to begin'][n]:'')
}
function keys(){
 let d=actions.down;if(actions.stick!==null)return;
 actions.x=Number(!!(d.KeyD||d.ArrowRight))-Number(!!(d.KeyA||d.ArrowLeft));
 actions.z=Number(!!(d.KeyW||d.ArrowUp))-Number(!!(d.KeyS||d.ArrowDown));
 if(actions.x||actions.z)actions.to=null;
 actions.chase=!!d.KeyC
}
document.addEventListener('keydown',e=>{
 if(e.code==='Escape'&&!$('pop').hidden){$('close')?.click();return}
 if(!match||!$('pop').hidden||match.end)return;
 if(['Space','ArrowDown','ArrowUp','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();
 if(e.repeat)return;
 startAudio();actions.down[e.code]=true;keys();
 if(e.code==='Escape')pauseGame();
 let a={Space:'shoot',KeyE:'pass',ShiftLeft:'dash',ShiftRight:'dash'}[e.code];if(a)command(match,a)
});
document.addEventListener('keyup',e=>{if(match){delete actions.down[e.code];keys()}});
window.addEventListener('blur',()=>{clearControls();pauseGame()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){clearControls();pauseGame();if(audio)audio.suspend().catch(()=>{})}});
let last=0,clockTime=0;
function frame(ms){
 let dt=min(.08,(ms-last)/1000);last=ms;clockTime+=dt;
 if(screenName==='world'){
  if(accessible())walkFrame(dt);
  drawWorld(clockTime)
 }else if(match){
  if($('pop').hidden)for(let left=dt;left>0;left-=1/60)stepMatch(match,min(left,1/60));
  refresh(match);drawPitch(match,clockTime,dt)
 }
 requestAnimationFrame(frame)
}
explore();requestAnimationFrame(frame);

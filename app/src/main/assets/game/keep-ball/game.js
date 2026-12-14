'use strict';
const originals=[
 {
  name:'Scan before you receive', heading:'A pass is coming!',
  clue:'You’re blue number 7. What should you do before the ball reaches you?',
  alt:'Blue number 4 is about to pass to you. A red defender is closing in from behind on the left. Number 9 is free on the right.',
  options:['Watch only the ball','Look over your shoulder','Run toward the defender','Stand still and look down'],key:1,
  why:'A quick look shows you the defender on the left. Look back at the ball and guide it into space on the right.',x:505,y:305
 },
 {
  name:'Shield the ball',heading:'Red is closing in!',
  clue:'You’re number 7. How can you protect the ball while your teammate gets free?',
  alt:'A red defender approaches your left side. The ball is by your feet and another defender is marking number 4.',
  options:['Kick the ball far ahead','Turn to face the defender','Keep the ball next to red','Put your body between red and the ball'],key:3,
  why:'Turn sideways and bend your knees. Use the foot farthest from the defender to keep the ball close. No pushing!',x:532,y:334
 },
 {
  name:'Pass and move',heading:'You pass to number 4.',
  clue:'The defender blocks your path. What should you do right after you pass?',
  alt:'You have the ball with red ahead of you. Number 4 is free below you. There is open space beyond red.',
  options:['Run into space past red','Stay where you are','Follow the ball to number 4','Stand next to the defender'],key:0,
  why:'Run around the defender so number 4 can see you. Call for the ball to complete a one-two.',x:308,y:289
 },
 {
  name:'Escape the pressure',heading:'Two defenders trap you!',
  clue:'You’re number 7 by the sideline. Which move helps your team keep the ball?',
  alt:'Two defenders block the way ahead by the sideline. Blue number 4 is free behind you. Number 9 is on the far side.',
  options:['Dribble between both defenders','Kick it over the sideline','Pass back to number 4','Wait for red to get closer'],key:2,
  why:'Number 4 has room to turn and pass across to number 9. A short pass back can open up the whole pitch.',x:626,y:155
 }
];
const sets=[
 {title:'First touch',items:additions.slice(0,4)},
 {title:'Dribble & turn',items:additions.slice(4,8)},
 {title:'Get open',items:additions.slice(8,12)},
 {title:'Team passing',items:additions.slice(12,16)},
 {title:'Restarts & recovery',items:additions.slice(16,20)},
 {title:'Original four',items:originals.map((q,i)=>({...q,id:i+1}))},
 {title:'All 20 new plays',items:additions},
 {title:'All 24 plays',items:[...additions,...originals.map((q,i)=>({...q,id:i+1}))]}
];
let setIndex=0,rounds=sets[0].items,chosen=[];
const $=id=>document.getElementById(id);
const icon=name=>'<svg class="icon" aria-hidden="true"><use href="#'+name+'"/></svg>';
const screen=$('screen'), help=$('guide');
let answers=[],sent=false,lastPts=null,index=0,mode='pick',muted=false,reviewing=false,resume=false;
function status(title){
 $('count').textContent=mode==='end'?'Full time':'Round '+(index+1)+' of '+rounds.length;
 $('maximum').textContent='/ '+rounds.length;
 $('setname').textContent=sets[setIndex].title;
 $('steps').classList.toggle('long',rounds.length>4);
 $('stage').textContent=title;
 $('points').textContent=answers.filter(Boolean).length;
 $('steps').innerHTML=rounds.map((_,i)=>'<span class="'+(i<answers.length?(answers[i]?'won':'lost'):i===index?'active':'')+'"></span>').join('');
}
function focusPage(){
 if(document.activeElement!==document.body || answers.length)screen.querySelector('h1').focus({preventScroll:true});
 window.scrollTo({top:0,behavior:'instant'});
}
function pick(){
 mode='pick';reviewing=false;index=answers.length;
 const q=rounds[index];status('Pick one move');
 screen.innerHTML=`<div class="board">
 <div class="field"><img width="1650" height="1140" src="pitch${q.id}.webp" alt="${q.alt}"><span class="you ${[6,12,14,15,16,21].includes(q.id)?(q.id===21?'rightof':'leftof'):''}" style="--x:${q.x/11}%;--y:${q.y/7.6}%">YOU</span></div>
 <section><div class="tag">Your move</div>
 <h1 tabindex="-1">${q.heading}</h1><p class="prompt" id="prompt">${q.clue}</p>
 <div class="choices" role="group" aria-labelledby="prompt">${q.options.map((o,i)=>`<button class="option"><span class="letter">${'ABCD'[i]}</span><span>${o}</span></button>`).join('')}</div>
 </section></div>`;
 screen.querySelectorAll('.option').forEach((btn,i)=>btn.onclick=()=>{
  if(mode!=='pick')return;
  chosen.push(i); answers.push(i===q.key); lesson(index,false);
 });
 focusPage();
}
function lesson(n,review){
 index=n;mode='lesson';reviewing=review;
 const q=rounds[n], win=answers[n];
 status('30 sec lesson');
 const title=review?'Watch again':win?'Great choice!':'Good try!';
 screen.innerHTML=`<div class="board">
 <div class="movie"><video controls playsinline preload="auto" aria-label="${q.name} — 30 second English lesson" src="lesson${q.id}.mp4"></video></div>
 <section>
 <div class="outcome ${win?'':'no'}">${icon(win?'star':'replay')}${win?'You earned a star':'Practice this move'}</div>
 <h1 tabindex="-1">${title}</h1>
 ${win?'':'<p class="picked">Your pick · '+q.options[chosen[n]]+'</p>'}
 <div class="answer">${icon('check')}<strong>${'ABCD'[q.key]}. ${q.options[q.key]}</strong></div>
 <p class="explain">${q.why}</p>
 <div class="controls"><button class="secondary" id="again">${icon('replay')}Replay</button>
 <button class="primary" id="next">${review?'Back to results':index===rounds.length-1?'See results':'Next round'}</button></div>
 </section></div>`;
 const v=screen.querySelector('video');
 v.muted=muted;v.onvolumechange=()=>{if(v.isConnected){muted=v.muted;updateSound()}};
 function play(){v.play().catch(()=>{if(v.isConnected)$('again').innerHTML=icon('play')+'Play clip'})}
 $('again').onclick=()=>{v.currentTime=0;play()};
 v.onplaying=()=>{$('again').innerHTML=icon('replay')+'Replay'};
 v.onerror=()=>{if(v.isConnected){$('again').textContent='Retry video';$('again').onclick=()=>{v.load();play()}}};
 $('next').onclick=()=>{v.pause(); if(reviewing||answers.length===rounds.length)end();else pick()};
 focusPage();play();
}
function end(){
 mode='end';const score=answers.filter(Boolean).length;status('Final score');
 screen.innerHTML=`<div class="end"><div class="total"><img src="badge.svg" alt="">
 <div class="stars">${answers.map(r=>'<span class="'+(r?'':'dim')+'">'+icon('star')+'</span>').join('')}</div>
 <h1 tabindex="-1">${score===rounds.length?'Perfect game!':score>=rounds.length/2?'Nice work!':'Keep practicing!'}</h1>
 <p class="prompt">You earned ${score} out of ${rounds.length} stars.</p><p class="pts" id="pts" hidden></p>${setIndex<5?'<button class="primary" id="more">Next set</button>':''}<button id="restart" class="primary">${icon('replay')}Play again</button></div>
 <div><h2>Review the plays</h2>${rounds.map((q,i)=>`<button class="review"><span class="${answers[i]?'good':'again'}" aria-label="${answers[i]?'Correct':'Practice'}">${icon(answers[i]?'check':'replay')}</span><strong>${q.name}</strong>${icon('play')}</button>`).join('')}</div></div>`;
 if($('more'))$('more').onclick=()=>startSet(setIndex+1);
 $('restart').onclick=()=>{answers=[];chosen=[];sent=false;lastPts=null;pick()};
 if(!sent&&!reviewing&&chosen.length===rounds.length&&window.parent!==window){sent=true;window.parent.postMessage({type:'kb-result',game:'keep-ball',set:sets[setIndex].title,picks:rounds.map((q,i)=>({id:q.id,pick:chosen[i]}))},location.origin)}
 showPoints();
 screen.querySelectorAll('.review').forEach((b,i)=>b.onclick=()=>lesson(i,true));
 focusPage();
}
function updateSound(){
 $('sound').innerHTML=icon(muted?'mute':'volume');
 $('sound').title=muted?'Turn video sound on':'Mute video sound';
 $('sound').setAttribute('aria-label',$('sound').title);
}
$('sound').onclick=()=>{muted=!muted;const v=screen.querySelector('video');if(v)v.muted=muted;updateSound()};
$('help').onclick=()=>{
 const v=screen.querySelector('video');resume=v&&!v.paused;
 if(v)v.pause();help.showModal();
};
help.onclose=()=>{const v=screen.querySelector('video');if(resume&&v)v.play().catch(()=>{});resume=false};
document.addEventListener('keydown',e=>{
 if($('packs').open||help.open||mode!=='pick'||e.altKey||e.ctrlKey||e.metaKey||e.repeat)return;
 const n='abcd'.indexOf(e.key.toLowerCase());
 if(n>=0&&e.key.length===1)screen.querySelectorAll('.option')[n].click();
});

function startSet(i){
 const v=screen.querySelector('video');
 if(v)v.pause();
 resume=false;setIndex=i;rounds=sets[i].items;chosen=[];answers=[];sent=false;lastPts=null;
 if($('packs').open)$('packs').close();
 pick();
}
$('choose').onclick=()=>{
 const v=screen.querySelector('video');resume=!!v&&!v.paused;
 if(v)v.pause();
 $('setnote').textContent=answers.length&&mode!=='end'?'Starting a set resets this score. Close to keep playing.':'Play four quick rounds or take a longer challenge.';
 $('grid').innerHTML=sets.map((s,i)=>`<button class="pack ${i===setIndex?'selected':''}" aria-label="${s.title}, ${s.items.length} rounds">
 <img alt="" width="68" height="50" src="pitch${s.items[0].id}.webp">
 <span><b>${s.title}</b><small>${s.items.length} rounds${i===setIndex?' · Current':''}</small></span></button>`).join('');
 $('grid').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>startSet(i));
 $('packs').showModal();
};
$('packs').onclose=help.onclose;
function showPoints(){
 const el=$('pts'); if(!el||!lastPts)return;
 el.textContent=lastPts; el.hidden=false;
}
window.addEventListener('message',e=>{
 if(e.origin!==location.origin||!e.data||e.data.type!=='kb-points')return;
 lastPts=String(e.data.text||''); showPoints();
});
pick();

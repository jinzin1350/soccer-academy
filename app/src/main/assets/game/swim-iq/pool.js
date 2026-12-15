'use strict';
const drills=[
 {name:'Head position',short:'Head',view:'Side',x:73,y:31,r:16,alt:'The swimmer is looking ahead with the chin lifted.',
 question:'Between breaths, where should you look?',answers:['Straight at the far wall','Down toward the pool floor','Up at the ceiling','Back toward your feet'],key:1,
 fix:'Look down and relax your neck.',tip:'Keep your head in line with your back. Watch where the yellow arrow points.'},
 {name:'Flutter kick',short:'Kick',view:'Side',x:26,y:59,r:17,alt:'One knee is bent deeply, as if the swimmer is riding a bike.',
 question:'These knees bend too much. Where should the kick start?',answers:['At the toes','At the knees','At the ankles','At the hips'],key:3,
 fix:'Start each kick at the hip.',tip:'Move your thighs up and down. Let your knees bend a little and keep your ankles loose.'},
 {name:'Hand entry',short:'Hands',view:'Top',x:79,y:45,r:13,alt:'From above, the reaching hand crosses over the swimmer’s center line.',
 question:'Where should this hand enter the water?',answers:['In front of the same shoulder','Across the center line','In front of the other shoulder','Far out to the side'],key:0,
 fix:'Reach in front of the same shoulder.',tip:'Imagine two tracks, one for each hand. Watch the fingertips stay on their own track.'},
 {name:'Side breathing',short:'Breathing',view:'Front',x:50,y:35,r:21,alt:'Both goggles are out of the water as the swimmer lifts the head to breathe.',
 question:'How can you breathe without lifting your head?',answers:['Look straight ahead','Turn to face the ceiling','Roll to the side with your shoulders','Lift your chin higher'],key:2,
 fix:'Turn to the side with your shoulders.',tip:'Try to keep one goggle in the water. Breathe in as your mouth clears the surface, then face down to breathe out.'}
 ,{name:'Breathing out',short:'Bubbles',view:'Front',x:50,y:72,r:15,alt:'The swimmer has a face in the water with no bubbles coming from the mouth or nose.',
 question:'No bubbles! What should you do when your face goes back in?',answers:['Wait until you turn to breathe out','Blow all the air out in one burst','Blow small, steady bubbles','Keep the air in until the wall'],key:2,
 fix:'Breathe out gently underwater.',tip:'Let bubbles out through your nose or mouth. When you turn and your mouth clears the water, breathe in.'},
 {name:'The catch',short:'Catch',view:'Side',x:68,y:59,r:14,alt:'At the start of the pull the elbow has dropped below the hand.',
 question:'As you start the pull, what should tip down first?',answers:['Your fingertips','Your elbow','Your shoulder','Your chin'],key:0,
 fix:'Tip your fingers down first.',tip:'Keep your elbow above your hand. Use your hand and forearm together like a paddle to press water back.'},
 {name:'Stroke finish',short:'Finish',view:'Side',x:52.6,y:57,r:14,alt:'The swimmer cuts the push short with the hand still beside the ribs.',
 question:'The hand stops too soon. Where should the push finish?',answers:['Under your chin','Beside your ribs','Below your shoulder','Beside your upper thigh'],key:3,
 fix:'Keep pushing past your hip.',tip:'Watch the yellow circle. Follow the hand past the ribs to the upper thigh, then out of the water.'},
 {name:'Streamline',short:'Glide',view:'Top',x:87,y:50,r:12,alt:'Seen from above, the swimmer glides away from the wall with arms spread wide.',
 question:'How should you hold your hands as you glide off the wall?',answers:['Wide apart like a big V','One on top of the other','Down by your sides','Together under your chin'],key:1,
 fix:'Stack your hands and reach forward.',tip:'Keep your upper arms close to your ears and your legs together. From above, your body makes one long, narrow shape.'}
];
const $=id=>document.getElementById(id),game=$('game'),hint=$('instructions');
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
let picks=[],current=0,screen='quiz',mute=false,wasPlaying=false,sent=false,lastPts=null;
// A local object URL keeps the time jumps usable on hosts without byte-range responses.
const cache=new Map(),pending=new Map();
const lessonUrl=n=>'lesson'+(n+1)+'.mp4';
function prepare(n){
 if(location.protocol==='file:')return Promise.resolve(lessonUrl(n));
 if(!pending.has(n)){
  const request=fetch(lessonUrl(n)).then(r=>{
   if(!r.ok)throw new Error('Lesson unavailable');
   return r.blob();
  }).then(blob=>{
   const url=URL.createObjectURL(blob.slice(0,blob.size,'video/mp4'));
   cache.set(n,url);return url;
  }).catch(()=>{pending.delete(n);return lessonUrl(n)});
  pending.set(n,request);
 }
 return pending.get(n);
}
const solved=i=>picks[i]===drills[i].key;
const score=()=>drills.filter((q,i)=>solved(i)).length;
function tabs(){
 $('total').textContent=score();
 $('tabs').innerHTML=drills.map((q,i)=>`<button class="tabsbtn ${picks[i]!=null?'done':''} ${current===i?'active':''}" aria-label="${i+1}. ${q.name}" aria-current="${current===i?'step':'false'}"><span>${picks[i]==null?i+1:icon(solved(i)?'star':'tick')}</span><b>${q.name}</b><b class="compact">${q.short}</b></button>`).join('');
 $('tabs').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>openRound(i));
}
function stop(){
 const v=game.querySelector('video');if(v)v.pause();
}
function topPage(){game.querySelector('h1').focus({preventScroll:true});window.scrollTo(0,0)}
function openRound(n){
 stop();current=n;
 if(picks[n]!=null){movie();return}
 const q=drills[n];screen='quiz';tabs();prepare(n);
 game.innerHTML=`<h1 class="question" tabindex="-1" id="prompt">${q.question}</h1>
 <div class="scene${n===7?' pair':''}" style="--origin:${q.x}% ${Math.max(q.y,35)}%;--x:${q.x}%;--y:${q.y}%;--radius:${q.r}%">
 <img src="question${n+1}.webp" width="1280" height="513" alt="${q.alt}">${n===7?'<i class="point" style="top:18%"></i><i class="point" style="top:83%"></i>':'<i class="point"></i>'}
 <span class="view">${q.view} view</span><button id="zoom" class="zoom" aria-pressed="false">${icon('big')}Zoom in</button>
 </div>
 <div class="choices" role="group" aria-labelledby="prompt">${q.answers.map((a,i)=>`<button class="pick"><b>${'ABCD'[i]}</b> ${a}</button>`).join('')}</div>`;
 $('zoom').onclick=()=>{
  const close=game.querySelector('.scene').classList.toggle('closeup');
  $('zoom').innerHTML=close?icon('small')+'Zoom out':icon('big')+'Zoom in';
  $('zoom').setAttribute('aria-pressed',String(close));
 };
 game.querySelectorAll('.pick').forEach((b,i)=>b.onclick=()=>{if(screen==='quiz'){picks[n]=i;
  // each answer is saved the moment it is picked, so stopping early keeps the points
  if(window.parent!==window)window.parent.postMessage({type:'kb-result',game:'swim-iq',set:'',partial:true,picks:[{id:n+1,pick:i}]},location.origin);
  movie()}});
 topPage();
}
function movie(){
 const n=current,q=drills[n],win=solved(n),done=drills.every((_,i)=>picks[i]!=null);
 const back=screen==='results';screen='film';tabs();
 game.innerHTML=`<div class="head"><strong class="${win?'':'miss'}">${win?'Great choice!':'Good try!'}</strong><h1 tabindex="-1">${q.fix}</h1></div>
 <div class="movie"><video controls playsinline preload="auto" aria-label="${q.name} — 30 second freestyle lesson" src="${cache.get(n)||lessonUrl(n)}"></video></div>
 <p class="explanation">${win?'':'<b>Best answer · '+('ABCD'[q.key])+'. '+q.answers[q.key]+'.</b> '}${q.tip}</p>
 <div class="controls">
 <button id="replay">Replay</button><button id="slow">Slow motion</button><button id="compare">Compare</button><button class="primary" id="next">${done?(back?'Back to results':'See results'):'Next question'}</button>
 </div>`;
 const v=game.querySelector('video');v.muted=mute;
 v.onvolumechange=()=>{if(v.isConnected){mute=v.muted;setSound()}};
 let jump=0;
 async function start(at){
  const ticket=++jump;
  if(at>0){
   const file=await prepare(n);
   if(ticket!==jump||!v.isConnected)return;
   if(file!==v.getAttribute('src'))v.src=file;
  }
  if(v.error)v.load();
  if(at!=null){
   if(v.readyState>0)v.currentTime=at;
   else v.addEventListener('loadedmetadata',()=>{if(ticket===jump)v.currentTime=at},{once:true});
  }
  v.play().catch(()=>{if(v.isConnected)$('replay').textContent=v.error?'Retry':'Play'});
 }
 v.onplaying=()=>{if(v.isConnected)$('replay').textContent='Replay'};
 v.onerror=()=>{if(v.isConnected)$('replay').textContent='Retry'};
 $('replay').onclick=()=>start(0);
 $('slow').onclick=()=>start(18);
 $('compare').onclick=()=>start(24);
 $('next').onclick=()=>{
  if(done){results();return}
  for(let j=1;j<=drills.length;j++){const k=(n+j)%drills.length;if(picks[k]==null){openRound(k);return}}
 };
 topPage();start();
}
function results(){
 stop();current=-1;screen='results';tabs();
 game.innerHTML=`<div class="summary"><img src="logo.svg" alt=""><h1 tabindex="-1">${score()===drills.length?'Perfect swim!':'All eight skills complete!'}</h1>
 <p>You earned ${score()} out of ${drills.length} stars.</p><p class="pts" id="pts" hidden></p><div class="reviewgrid">
 ${drills.map((q,i)=>`<button class="review"><img src="question${i+1}.webp" alt=""><b>${q.name}<small>${solved(i)?'Correct':'Practice again'}</small></b>${icon(solved(i)?'star':'play')}</button>`).join('')}
 </div><button class="primary" id="reset">Play again</button></div>`;
 game.querySelectorAll('.review').forEach((b,i)=>b.onclick=()=>openRound(i));
 $('reset').onclick=()=>{picks=[];sent=false;lastPts=null;openRound(0)};
 // inside the academy app: send the answers once, the app works out and shows the points
 if(!sent&&window.parent!==window&&drills.every((_,i)=>picks[i]!=null)){sent=true;window.parent.postMessage({type:'kb-result',game:'swim-iq',set:'Freestyle',picks:drills.map((q,i)=>({id:i+1,pick:picks[i]}))},location.origin)}
 showPoints();topPage()
}
function setSound(){
 $('audio').innerHTML=icon(mute?'mute':'sound');
 $('audio').setAttribute('aria-label',mute?'Unmute lessons':'Mute lessons');
}
$('audio').onclick=()=>{mute=!mute;setSound();const v=game.querySelector('video');if(v)v.muted=mute};
$('info').onclick=()=>{const v=game.querySelector('video');wasPlaying=v&&!v.paused;stop();hint.showModal()};
hint.onclose=()=>{const v=game.querySelector('video');if(v&&wasPlaying)v.play().catch(()=>{});wasPlaying=false};
document.addEventListener('keydown',e=>{
 if(hint.open||screen!=='quiz'||e.altKey||e.ctrlKey||e.metaKey||e.repeat)return;
 if(/^[a-d]$/i.test(e.key))game.querySelectorAll('.pick')['abcd'.indexOf(e.key.toLowerCase())].click();
});
openRound(0);

function showPoints(){const el=$('pts');if(!el||!lastPts)return;el.textContent=lastPts;el.hidden=false}
window.addEventListener('message',e=>{
 if(e.origin!==location.origin||!e.data||e.data.type!=='kb-points')return;
 lastPts=String(e.data.text||'');showPoints();
});

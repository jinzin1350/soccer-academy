'use strict';
const storageKey='kickademy.pitch.1.'+(window.name&&window.name.startsWith('pitch/')?window.name:'unlinked');
const defaultPark=()=>Array.from({length:12},(_,i)=>i%4===0?[0,2,0]:i%4===1?[1,0,4]:i%4===2?[0,3,1]:[1,0,5]);
const player={skin:0,suit:0,cap:0,pet:3,glass:0,trail:0,bank:45,own:[],bests:{},stars:{},wins:0,language:0,sound:true,level:0,park:defaultPark(),lesson:false,last:null};
let savedOK=true;
try{Object.assign(player,JSON.parse(localStorage.getItem(storageKey))||{})}catch{savedOK=false}
const save=()=>{try{localStorage.setItem(storageKey,JSON.stringify(player));savedOK=true}catch{savedOK=false}};
let preview=null,choice=player.level,screenName='home',run=null,isRacing=()=>['race','pause','over','ready'].includes(screenName);
const tr=(a,b)=>player.language?b:a;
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
let touch=null;const speech=Object.fromEntries(VOICE.map((v,i)=>["0-"+i,v]));
'use strict';
const icons={
 menu:'<path d="M3 5h18M3 12h18M3 19h18" stroke-width="3"/>',
 sound:'<path d="M3 9h4l5-5v16l-5-5H3z" fill="currentColor"/><path d="M16 8q4 4 0 8M19 5q7 7 0 14"/>',
 mute:'<path d="M3 9h4l5-5v16l-5-5H3z" fill="currentColor"/><path d="m16 10 5 5m0-5-5 5"/>',
 coin:'<circle cx="12" cy="12" r="10" fill="#ffd52b" stroke="#ff9813"/><circle cx="12" cy="12" r="7" stroke="#fff29a"/><path d="M12 8v8" stroke="#da7b0a" stroke-width="3"/>',
 shop:'<path d="M8 3Q12 10 16 3l6 4-3 5-2-1v10H7V11l-2 1-3-5Z" fill="#36dbf9" stroke="#a7faff"/><path d="M9 13h6m-5 3h4" stroke="#1178b8"/>',
 pet:'<g fill="#ffc77c" stroke="#ffe5b3"><ellipse cx="4.3" cy="10" rx="2" ry="2.8"/><ellipse cx="9.3" cy="5.6" rx="2" ry="2.7"/><ellipse cx="15" cy="5.5" rx="2" ry="2.6"/><ellipse cx="20.3" cy="10" rx="2" ry="2.6"/><path d="M12 11c-4 0-9 8-5 9 2 1 3-1 5-1s5 2 6 0c2-3-2-8-6-8Z"/></g>',
 park:'<path d="M4 20v-9L9 5l6 5v10M4 14h10" stroke="#fde9c4"/><path d="M8 6c7-2 5 12 13 11" stroke="#ff647d" stroke-width="4"/><path d="M2 21q3-2 6 0t6 0 7 0" stroke="#4cfff4"/>',
 friends:'<g fill="#9ba2ff" stroke="#cdd0ff"><circle cx="15" cy="8" r="4"/><path d="M9 20q0-7 6-7t7 7z"/></g><g fill="#8dfff0" stroke="#caffff"><circle cx="8" cy="10" r="4"/><path d="M2 21q0-6 6-6t6 6Z"/></g>',
 flag:'<path d="M5 21V3m0 1c5-5 9 4 15 0v10c-7 4-10-5-15 0" fill="#ff495c"/>',
 left:'<path d="m15 5-7 7 7 7" stroke-width="3.6"/>',right:'<path d="m9 5 7 7-7 7" stroke-width="3.6"/>',
 start:'<path fill="currentColor" d="m5 3 15 9-15 9z"/>',pause:'<path d="M8 5v14m8-14v14" stroke-width="5"/>',close:'<path d="m6 6 12 12M6 18 18 6" stroke-width="3"/>',
 heart:'<path fill="currentColor" d="M12 21C-8 6 7-2 12 7c6-9 19 0 0 14Z"/>',star:'<path d="m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z" fill="currentColor"/>',
 swipe:'<path d="M2 12h20m-5-5 5 5-5 5M7 7l-5 5 5 5"/>',tap:'<path d="M10 16V6a2 2 0 0 1 4 0v6c5-2 8 2 6 9H9l-5-6q0-4 6 1M5 8a7 7 0 0 1 14 0"/>',
 check:'<path d="M4 12l5 5L20 6" stroke-width="3"/>'
};
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24">'+icons[k]+'</svg>';
const btn=(id,label,cls='go')=>'<button id="'+id+'" class="'+cls+'">'+label+'</button>';
const roundBtn=(id,k,a)=>'<button id="'+id+'" class="round" aria-label="'+a+'">'+icon(k)+'</button>';
const names=()=>['Kits','Pets','My island','Training'];
const starRow=n=>'<div class="stars">'+[0,1,2].map(k=>'<span class="'+(k<n?'got':'')+'">'+icon('star')+'</span>').join('')+'</div>';
function bind(handlers){for(let [id,fn] of Object.entries(handlers)){let e=$(id);if(e)e.onclick=()=>{startAudio();fn()}}}
function soundControl(){
 $('sound').innerHTML=icon(player.sound?'sound':'mute');$('sound').setAttribute('aria-label',player.sound?tr('Mute','Couper le son'):tr('Turn sound on','Activer le son'));
 $('sound').onclick=()=>{player.sound=!player.sound;save();if(player.sound){startAudio();fxSound()}else if(volume)volume.gain.value=0;soundControl()}
}
let hideTimer;
function toast(s){$('toast').textContent=s;$('toast').className='show';clearTimeout(hideTimer);hideTimer=setTimeout(()=>$('toast').className='',1900)}
function modal(s,handlers,cls=''){
 if($('lesson')?.pause)$('lesson').pause();$('ui').inert=true;$('pop').hidden=false;$('pop').innerHTML='<article role="dialog" aria-modal="true" class="'+cls+'">'+s+'</article>';bind(handlers)
}
function hidePop(){if($('lesson')?.pause)$('lesson').pause();$('pop').hidden=true;$('ui').inert=false;$('pop').replaceChildren()}
function page(mode,html){
 hidePop();screenName=mode;$('app').dataset.screen=mode;$('ui').innerHTML=html;lastSky='';touch=null;
}
const balance=()=>'<div class="cash">'+icon('coin')+'<b>'+player.bank+'</b></div>';
const closeBtn=()=>roundBtn('close','close',tr('Close','Fermer'));

function put(k,s){if($(k)&&$(k).textContent!==s)$(k).textContent=s}

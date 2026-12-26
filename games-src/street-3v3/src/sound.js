// Music, voices and the crowd for every game. The files live next to the games in ../sound/ and come one at a time, when they are needed.
//  tune: whole songs, one after the other, never the same one twice in a row.  voice: people who talk.  call: the match commentator.
const V='5',BASE='../sound/'; let A=null,mix=null,mg=null,vg=null,map=null,want=null; const bufs=new Map(),now=()=>A.currentTime,rnd=Math.random;
const get=(k,d)=>{try{const v=localStorage.getItem(k);return v===null?d:v==='1'}catch{return d}},put=(k,v)=>{try{localStorage.setItem(k,v?'1':'0')}catch{}};
let vOn=get('kickademy.voice',true),mOn=true,sOn=true;
export function attach(ctx,out){ if(A===ctx)return;A=ctx;mix=out;mg=A.createGain();mg.gain.value=0;mg.connect(mix);vg=A.createGain();vg.gain.value=1.05;vg.connect(mix);player();load();next();for(const n of ['pointerup','keydown'])addEventListener(n,resume,{passive:true}) }
const load=()=>want=want||fetch(BASE+'voice.json?v='+V).then(r=>r.ok?r.json():Promise.reject()).then(m=>map=m).catch(()=>{want=null;map=null});
// ---- songs. The file is fetched whole and played as a stream, so a long song takes little memory
const SONGS=['floodlights','cage','theblock','samba','glory','twelveyards','derbyday','victorylap']; let first='floodlights',list=[],el=null,node=null,url='',busy=false,lvl=.3,duck=1,wait=0,hold=false,solo='';
// own: this song and no other, again and again, until another one is asked for
export const theme=(n,own)=>{first=n;solo=own?n:'';if(own&&A&&last&&last!==n){clearTimeout(wait);if(mg)mg.gain.setTargetAtTime(0,now(),.12);wait=setTimeout(next,busy?900:380)}};
const SILENT='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
function player(){ el=new Audio;el.preload='auto';el.src=SILENT;node=A.createMediaElementSource(el);node.connect(mg);el.addEventListener('ended',()=>{if(!url)return;clearTimeout(wait);wait=setTimeout(next,solo?60:1800)});el.play().catch(()=>{}) }
const live=()=>mOn&&!hold&&!document.hidden,resume=()=>{if(live()&&el&&url&&el.paused&&!el.ended)el.play().catch(()=>{})};
async function next(){ if(!A||busy||!live())return;if(solo&&solo===last&&url){el.currentTime=0;level(true);resume();return}busy=true;const mine=solo;try{ if(solo)list=[solo];else if(!last)list=[first];if(!list.length)list=SONGS.filter(s=>s!==last).sort(()=>rnd()-.5);
  const n=list[0],r=await fetch(BASE+n+'.mp3?v='+V);if(!r.ok)throw 0;const b=await r.blob();list.shift();last=n;if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(new Blob([b],{type:'audio/mpeg'}));el.src=url;level(true);resume()
 }catch{clearTimeout(wait);wait=setTimeout(next,20000)}finally{busy=false;if(solo&&solo!==mine&&live())next()} }
let last='';
function level(quick){ if(mg)mg.gain.setTargetAtTime(mOn?lvl*duck:0,now(),quick?.05:.4) }
export function tune(v){lvl=v;level()}
export function tuneOn(v){mOn=v;level(true);if(!A)return;if(!v)el.pause();else if(url&&!el.ended&&!(solo&&solo!==last))resume();else next()}
export function soundOn(v){sOn=v;level(true);if(!v)hush()}
export function rest(p){hold=p;if(!A)return;if(p)el.pause();else if(url&&!el.ended&&!(solo&&solo!==last))resume();else next()}
document.addEventListener('visibilitychange',()=>{if(!el)return;if(document.hidden){el.pause();hush()}else if(url&&!el.ended&&!(solo&&solo!==last))resume();else next()});
// ---- clips
function clip(key){ const f=map&&map[key];if(!f||!A)return null;let p=bufs.get(f);if(!p){p=fetch(BASE+'v/'+f+'.mp3').then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(b=>new Promise((ok,no)=>A.decodeAudioData(b,ok,no)));bufs.set(f,p);p.catch(()=>bufs.delete(f));if(bufs.size>90)bufs.delete(bufs.keys().next().value)}return p }
export const has=key=>!!(map&&map[key]);
export const ready=keys=>load().then(()=>{for(const k of keys)clip(k)});
const miss=[];let cur=null,prio=-1,line=0,ends=0; // who is talking now, how important it is, and until when
export function hush(){ line++;if(cur){try{cur.stop()}catch{}cur=null}prio=-1;duck=1;level() }
export const talking=()=>prio>=0;
export async function say(keys,p=2,gain=1){ if(!vOn||!sOn||!A||document.hidden)return false;await load();keys=[].concat(keys);for(const k of keys)if(!has(k))miss.push(k);keys=keys.filter(has);if(!keys.length||prio>=0&&p<=prio&&p<3)return false; hush();const me=line;prio=p;
 try{for(const k of keys){const b=await clip(k);if(me!==line)return false;if(!b)continue;duck=.42;level();await new Promise(done=>{const n=A.createBufferSource(),g=A.createGain();g.gain.value=gain;n.buffer=b;n.connect(g);g.connect(vg);n.onended=done;setTimeout(done,b.duration*1000+400);cur=n;n.start();if(window.__snd)window.__snd.said.push(k)});if(me!==line)return false}}catch{}
 if(me===line){cur=null;prio=-1;duck=1;level();ends=A?now():0}return true }
// a person in the game says the text you read
const plain=s=>s.replace(/<[^>]*>/g,'').replace(/\s+/g,' ').trim();
export const speak=(who,text,p=2)=>say('t.'+who+'.'+plain(text),p);
// ---- the commentator: [how important, how often, seconds to wait after the last word]
const RULE={kick:[2,1,0],kick3:[2,1,0],shot:[1,.55,.6],goal:[3,1,0],goalhead:[3,1,0],goalvolley:[3,1,0],goalpen:[3,1,0],goalfree:[3,1,0],them:[3,1,0],save:[2,.9,0],post:[2,1,0],miss:[2,.8,0],cross:[1,.6,.5],corner:[1,.8,.3],cornerthem:[1,.8,.3],throw:[0,.35,1],goalkick:[0,.4,1],foul:[2,1,0],penalty:[3,1,0],penaltythem:[3,1,0],free:[1,.9,.3],wall:[2,1,0],steal:[1,.5,1.6],skill:[1,.45,1.6],golden:[3,1,0],win:[3,1,0],lose:[3,1,0],draw:[3,1,0],last:[2,1,0],talk:[0,1,6],emma:[0,1,6],on:[0,.3,4]},bag={};
function pick(cat){ if(!map)return null;let b=bag[cat];if(!b||!b.length){b=[];for(let i=0;has((cat.includes('.')?cat:'c.'+cat)+'.'+i);i++)b.push(i);b.sort(()=>rnd()-.5);if(b.length>1&&b[0]===bag[cat+'!'])b.push(b.shift());bag[cat]=b}if(!b.length)return null;const i=b.shift();bag[cat+'!']=i;return (cat.includes('.')?cat:'c.'+cat)+'.'+i }
export function call(cat,then=[]){ const r=RULE[cat]||[2,1,0];if(!vOn||!A||!map){if(A)load();return}if(rnd()>r[1]||r[0]<3&&now()-ends<r[2])return;const ks=[pick(cat),...[].concat(then).map(k=>k&&(has(k)?k:pick(k)))].filter(Boolean);return say(ks,r[0]) }
export const warm=cats=>load().then(()=>{if(!vOn)return;const ks=Object.keys(map||{}).filter(k=>cats.some(c=>k.startsWith('c.'+c+'.')||k.startsWith(c+'.')));ks.slice(0,70).forEach((k,i)=>setTimeout(()=>clip(k),i*60))});
// one goal, told properly: the shout, sometimes the name, sometimes a word from the friend in the box
export function goalCall(us,name,kind,score){ if(!us)return call('them',score&&score[0]===score[1]?[]:[]);const [a,b]=score||[1,0],x=[];if(name&&has('n.'+name+'.0')&&rnd()<.75)x.push('n.'+name);else if(a===b)x.push('level');else if(a===b+1)x.push('lead');else if(a>2&&a-b>1&&rnd()<.6)x.push('again');if(rnd()<.45)x.push('emmagoal');return call({header:'goalhead',volley:'goalvolley',penalty:'goalpen',free:'goalfree'}[kind]||'goal',x) }
// when nothing happens for a while somebody says something nice. Call it every frame
export function chat(name){ if(!A||!vOn||prio>=0||now()-ends<7.5)return;ends=now()+rnd()*4;const q=rnd();if(name&&q<.3)return say(pick('on.'+name),0);say(pick(q<.65?'talk':'emma'),0) }
// ---- sounds of people: the crowd, a roar, a gasp, a friend who wants the ball
export async function people(key,gain=1,o={}){ if(!A||!sOn)return null;await load();try{const b=await clip('x.'+key);if(!b)return null;const n=A.createBufferSource(),g=A.createGain();n.buffer=b;if(o.loop){n.loop=true;n.loopStart=.2;n.loopEnd=11.2}n.playbackRate.value=o.rate||1;g.gain.value=gain;n.connect(g);g.connect(o.out||mix);n.start(now()+(o.at||0));return {n,g}}catch{return null} }
export const heard=key=>has('x.'+key);
// ---- voices on or off, for all games at once. Any button with data-a="vox"
export const voxBtn=(cls='')=>`<button type="button" data-a="vox" class="${cls}" aria-pressed="${vOn}">Voices ${vOn?'on':'off'}</button>`;
export const voiceOn=()=>vOn; export function setVoice(v){vOn=v;put('kickademy.voice',v);if(!v)hush()}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-a=vox]');if(!b)return;setVoice(!vOn);b.textContent='Voices '+(vOn?'on':'off');b.setAttribute('aria-pressed',vOn)});
export const state=()=>({song:last,playing:!!el&&!el.paused,time:el?el.currentTime:0,prio,lvl,duck,map:map?Object.keys(map).length:0});
if(location.hash.startsWith('#test'))window.__snd={state,say,call,goalCall,said:[],get missing(){return [...new Set(miss)]}};

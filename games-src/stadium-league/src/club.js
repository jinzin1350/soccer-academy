// The club: who plays, what they are good at, and the season. No drawing here.
import {HEROES,heroId,skills,powers,growth} from '../../street-3v3/src/hero.js'; import {MOVES,boosted} from '../../street-3v3/src/moves.js';
const SK=['#f6cfae','#e8b48c','#c98d5e','#a36a40','#7a4a2c','#553220'];
const m=(id,name,role,cost,head,skin,hair,hairColor,girl,sk,x={})=>({id,name,role,cost,look:{head,skin:SK[skin],hair,hairColor,iris:x.iris||'#4a2c17',girl,freckles:x.freckles},sk:{shot:sk[0],dribble:sk[1],pass:sk[2],speed:sk[3],save:sk[4]}});
// shot, dribble, pass, speed, save
export const MATES=[
 m('sam','Sam','Defender',0,'kian',2,'short','#1b120c',0,[2,2,3,3,2]), m('ines','Ines','Winger',0,'lina',1,'tail','#3a2215',1,[3,3,2,4,2]), m('theo','Theo','Midfielder',0,'kofi',4,'curly','#17100c',0,[2,3,4,2,2]), m('nora','Nora','Keeper',0,'ruby',0,'tail','#c98a3a',1,[1,1,2,2,4],{iris:'#3a6ea5'}),
 m('kai','Kai','Winger',90,'mika',1,'mop','#17130f',0,[3,4,3,5,2]), m('amara','Amara','Striker',110,'zuri',5,'puffs','#120c09',1,[5,3,3,4,1]), m('leo','Leo','Keeper',120,'kian',1,'side','#7a4522',0,[2,2,3,2,6]), m('yara','Yara','Midfielder',150,'lina',2,'curly','#2a1a10',1,[3,5,6,3,2]),
 m('dex','Dex','Defender',160,'kofi',5,'flat','#0d0a08',0,[3,3,5,6,3]), m('finn','Finn','Striker',220,'kian',0,'mop','#b0461c',0,[7,4,4,5,1],{freckles:1,iris:'#3f7d4a'}), m('suki','Suki','Winger',260,'lina',0,'tail','#121015',1,[5,7,5,7,2]), m('oba','Oba','Keeper',300,'kofi',4,'short','#120c09',0,[2,2,5,4,9])];
// ---- the cards. Twenty stars who come as gifts when the child's level in the app goes up. Better than anyone money can sign
export const TIERS={r:{name:'Rising',c:['#39b7ff','#0b3a86'],base:30},s:{name:'Star',c:['#ffb52e','#8a2be2'],base:50},l:{name:'Legend',c:['#ffe36b','#e0246f'],base:80}};
export const POWERS={rocket:['Rocket shot','Shots fly much faster'],banana:['Banana kick','Harder, curlier shots'],sky:['Sky high','King of the headers'],radar:['Radar pass','Finds every friend'],turbo:['Turbo','Faster than everyone'],glue:['Glue feet','Very hard to tackle'],lock:['The lock','Wins the ball back'],cat:['Cat hands','Amazing saves']};
const star=(id,name,nick,role,tier,power,head,skin,hair,hairColor,girl,sk,x={})=>({id,name,nick,role,tier,power,cost:0,look:{head,skin,hair,hairColor,iris:x.iris||'#4a2c17',girl,freckles:x.freckles,band:x.band,boots:x.boots},sk:{shot:sk[0],dribble:sk[1],pass:sk[2],speed:sk[3],save:sk[4]}});
export const STARS=[
 star('nico','Nico','Lightning','Winger','r','turbo','kian+mika*.45','#f0c6a0','side','#c98a3a',0,[5,6,4,8,1],{iris:'#2f7fb8',boots:'#19e0c5'}),
 star('tara','Tara','The Lock','Defender','r','lock','lina+ruby*.4','#d9a27a','tail','#1b120c',1,[3,4,6,6,2],{iris:'#5b3a1e',boots:'#ffe600'}),
 star('jabari','Jabari','Skyscraper','Defender','r','sky','kofi+max*.35','#5a3420','flat','#0d0a08',0,[5,3,5,5,2],{boots:'#ff5a1f'}),
 star('emi','Emi','Radar','Midfielder','r','radar','mika+lina*.55','#f3cdaa','side','#17130f',1,[4,5,8,5,1],{iris:'#2b1a10',boots:'#ff2e88'}),
 star('luca','Luca','Banana','Midfielder','r','banana','max+kian*.5','#e8b48c','curly','#3a2215',0,[7,5,6,4,1],{iris:'#3f7d4a',boots:'#ffffff'}),
 star('sana','Sana','Glue','Winger','r','glue','lina+zuri*.3','#b87a4c','tail','#120c09',1,[5,8,5,6,1],{iris:'#6b4423',boots:'#7b4dff'}),
 star('omar','Omar','Cat Hands','Keeper','r','cat','kian+max*.55','#c98d5e','short','#0f0a08',0,[2,3,5,4,8],{iris:'#3f2412'}),
 star('ivy','Ivy','Rocket','Striker','r','rocket','ruby+lina*.35','#f7d3b8','tail','#b0461c',1,[8,5,4,5,1],{iris:'#3f7d4a',freckles:1,boots:'#b6ff2e'}),
 star('rex','Rex','Iron','Defender','s','lock','max+kofi*.45','#8a5532','flat','#17100c',0,[5,5,7,7,2],{iris:'#8a5a2b',boots:'#ff3b3b'}),
 star('maya','Maya','Hurricane','Winger','s','turbo','zuri+lina*.5','#8f5a37','puffs','#2b150c',1,[7,8,6,9,1],{iris:'#8a5a2b',boots:'#ffe600'}),
 star('kenji','Kenji','Wizard','Midfielder','s','glue','mika+kian*.25','#f0c49b','side','#cfd6e4',0,[6,9,8,6,1],{iris:'#4a6fa5',boots:'#19e0c5'}),
 star('zola','Zola','Cannon','Striker','s','rocket','zuri+ruby*.35','#6a3d25','curly','#5a2a12',1,[9,6,6,7,1],{boots:'#ff5a1f'}),
 star('theo2','Mateo','Maestro','Midfielder','s','radar','kian+max*.3','#dba57c','side','#2a1a10',0,[7,7,9,6,1],{iris:'#4a7a5c',boots:'#ffffff'}),
 star('freya','Freya','Snow Leopard','Keeper','s','cat','ruby+mika*.3','#fbdcc6','tail','#f0dca0',1,[2,4,6,5,9],{iris:'#3a86c8',band:'#ffffff'}),
 star('dami','Dami','Skyhook','Striker','s','sky','kofi+kian*.4','#4f2d1a','short','#0d0a08',0,[8,6,6,8,1],{boots:'#b6ff2e'}),
 star('leo9','Leon','The King','Striker','l','rocket','kian+kofi*.35','#a9704a','curly','#e8c56a',0,[10,8,7,9,1],{iris:'#c98a2b',boots:'#ffd23f'}),
 star('aria','Aria','Comet','Winger','l','turbo','lina+mika*.35','#f2c9a8','tail','#ff5fa2',1,[8,9,8,10,1],{iris:'#7b4dff',band:'#19e0ff',boots:'#ff2e88'}),
 star('atlas','Atlas','The Wall','Defender','l','lock','max+kofi*.7','#6b4027','flat','#e9eef7',0,[6,7,8,9,3],{iris:'#5aa7d6',boots:'#19e0ff'}),
 star('nova','Nova','The Brain','Midfielder','l','banana','zuri+mika*.45','#a86c45','puffs','#7b4dff',1,[9,9,10,8,1],{iris:'#19a3a0',boots:'#ffffff'}),
 star('blaze','Blaze','The Octopus','Keeper','l','cat','mika+max*.4','#efc39d','short','#ff4a1f',0,[3,5,8,7,10],{iris:'#d08a1f'})];
MATES.push(...STARS);
// the academy's own juniors: they fill the eleven until the child has better players
const j=(id,name,role,head,skin,hair,hairColor,girl,x={})=>m(id,name,role,0,head,skin,hair,hairColor,girl,role==='Defender'?[1,2,3,3,1]:role==='Midfielder'?[2,2,3,2,1]:[2,3,2,3,1],x);
export const JUNIORS=[j('jo','Jo','Defender','max',1,'short','#3a2215',0),j('bea','Bea','Defender','zuri',3,'tail','#17100c',1),j('ali','Ali','Defender','kian',2,'side','#17100c',0),j('eve','Eve','Midfielder','ruby',0,'tail','#7a4522',1),j('ty','Ty','Midfielder','kofi',5,'flat','#0d0a08',0),j('ben','Ben','Winger','mika',1,'mop','#7a4522',0)];
// the eleven: the engine's order. Slot 1 is the child. x, y: where the place is on the little pitch of the team page, in per cent
export const SLOTS=[['Centre back','CB',38,76],['You','YOU',50,13],['Left wing','LW',15,22],['Holding midfield','CDM',50,58],['Right wing','RW',85,22],['Centre back','CB',62,76],['Left back','LB',13,67],['Right back','RB',87,67],['Midfield','CM',28,43],['Midfield','CM',72,43],['Keeper','GK',50,92]];
// ---- levels of a card, 1 to 5: every step makes the whole player better. Coins pay for it
export const TOP=5; export const lvl=(S,id)=>Math.max(1,Math.min(TOP,(S.lv||{})[id]||1));
export const grown=(S,p)=>{const n=lvl(S,p.id)-1;if(!n)return p;const sk={};for(const k in p.sk)sk[k]=(k==='save')!==(p.role==='Keeper')&&k!=='pass'?p.sk[k]:Math.min(10,p.sk[k]+n*.6);return {...p,sk,level:n+1}};
export const upCost=(S,p)=>{const n=lvl(S,p.id);return n>=TOP?0:(p.tier?TIERS[p.tier].base:20)*[1,2,3,5][n-1]};
export function upgrade(S,id){ const p=mate(id),c=p&&upCost(S,p); if(!c||S.coins<c||!S.own.includes(id)&&!JUNIORS.includes(p))return false;S.coins-=c;S.lv={...S.lv,[id]:lvl(S,id)+1};return true }
const WG={Striker:[3,1,0,2],Winger:[1,2,1,3],Midfielder:[1,1,3,1],Defender:[0,1,2,3]};
export const ovr=p=>{const q=[p.sk.shot,p.sk.dribble,p.sk.pass,p.sk.speed],w=WG[p.role],v=w?q.reduce((n,x,i)=>n+x*w[i],0)/w.reduce((a,b)=>a+b):p.sk.save*.8+p.sk.pass*.2;return Math.min(99,Math.round(35+v*6.4))};
// ---- gifts: a star for every level of the child in the app, in this order. Outside the app, every third win counts as a level
export const reach=S=>{const g=growth();return Math.min(20,g&&g.level?g.level:1+Math.floor((S.won||0)/3))};
export const starOwned=S=>STARS.filter(p=>S.own.includes(p.id)).length;
export const gifts=S=>Math.max(0,reach(S)-starOwned(S));
export const nextStar=S=>STARS.find(p=>!S.own.includes(p.id));
export function openGift(S){ if(!gifts(S))return null;const p=nextStar(S);if(!p)return null;S.own.push(p.id);return p }
// every player's own move, and how well he does it: the level of his card, a little for his tier and his dribbling
const MOVE={maya:'rain',aria:'rain',kenji:'meg',leo9:'rain',nova:'rain',sana:'meg',nico:'meg',kai:'meg',suki:'rain',zola:'spin',yara:'spin',emi:'drag',theo2:'drag',luca:'spin',ivy:'step',dami:'spin',finn:'meg',atlas:'spin',rex:'drag'},ROLEMOVE={Striker:'spin',Winger:'meg',Midfielder:'drag',Defender:'step'};
export const moveOf=p=>p.role==='Keeper'?null:MOVE[p.id]||ROLEMOVE[p.role]||'step';
export const moveK=p=>Math.max(.1,Math.min(1,.12+.16*((p.level||1)-1)+({r:.06,s:.12,l:.2}[p.tier]||0)+.03*Math.max(0,p.sk.dribble-3)));
// players without a power of their own find one at card level 3
const LATENT={Striker:'rocket',Winger:'turbo',Midfielder:'radar',Defender:'lock',Keeper:'cat'}; export const OPENS=3;
export const powerOf=p=>p.power||((p.level||1)>=OPENS?LATENT[p.role]:null); export const latent=p=>LATENT[p.role];
const deep=p=>.6+.15*((p.level||1)-1)+(p.tier?.4:0); // a power grows with the card
const PLUS={rocket:['shot',.35],banana:['shot',.25],turbo:['speed',.4],glue:['dribble',.4],radar:['pass',.35]};
const START=['sam','ines','theo','ben','jo','bea','ali','eve','ty','nora'];
export const mate=id=>MATES.find(x=>x.id===id)||JUNIORS.find(x=>x.id===id);

export const sound=q=>Array.isArray(q)&&q.length===10&&new Set(q).size===10&&q.every((id,n)=>{const p=mate(id);return p&&(p.role==='Keeper')===(n===9)});
// a club from before the eleven keeps its four in their places
export function xi(S){ if(sound(S.xi)&&S.xi.every(id=>S.own.includes(id)||JUNIORS.some(q=>q.id===id)))return S.xi; const [d,l,c,g]=S.squad,x=[d,l,c],rest=START.filter(id=>!x.includes(id)&&id!=='nora'),rest2=[...rest,...JUNIORS.map(q=>q.id)];for(let n=3;n<9;n++)x.push(rest2.find(id=>!x.includes(id)));x.push(g);S.xi=x;return x }
const you=()=>{const h=HEROES.find(x=>x.id===heroId());return {id:h.id,name:h.name,you:true,look:h.look}};
const whole=(ten,me)=>[ten[0],me,...ten.slice(1)];
// a Pitch Crew team brings four captains; juniors make it eleven
export const eleven=(S,Z)=>{ if(Z){const [d,l,c,g]=Z.line,o=JUNIORS;return whole([d,l,c,o[5],o[0],o[1],o[2],o[3],o[4],g],you())} return whole(xi(S).map(id=>grown(S,mate(id))),you()) };
// their eleven: a club of strangers, always the same faces for the same club
const POOL=[['Zee','kofi',5,'flat','#0d0a08',0],['Rio','kian',2,'short','#1b120c',0],['Ivy','lina',1,'tail','#7a4522',1],['Ash','mika',1,'side','#17130f',0],['Max','max',2,'short','#2a1a10',0],['Nia','zuri',4,'puffs','#120c09',1],['Jax','kian',0,'mop','#b0461c',0],['Bo','kofi',3,'curly','#17100c',0],['Lea','ruby',0,'tail','#c98a3a',1],['Sol','max',3,'curly','#0d0a08',0],['Kit','mika',0,'short','#7a4522',0],['Uma','lina',3,'puffs','#17100c',1],['Gus','max',0,'side','#c98a3a',0],['Tao','mika',1,'flat','#0d0a08',0],['Ada','zuri',5,'curly','#0d0a08',1],['Ned','kian',1,'mop','#3a2215',0]];
export const rivalMan=(club,i)=>{const f=POOL[(i*5+club*3)%16];return {name:f[0],look:{head:f[1],skin:SK[f[2]],hair:f[3],hairColor:f[4],girl:f[5]}}};
const lvOk=f=>{const o={};if(f.lv&&typeof f.lv==='object')for(const [k,v] of Object.entries(f.lv))if(mate(k)&&v>=1&&v<=TOP)o[k]=Math.floor(v);return {lv:o}};
// their own eleven with the levels of their cards; a club saved before the eleven comes with its four and the juniors
export const cupEleven=f=>{const h=HEROES.find(x=>x.id===f.hero)||HEROES[0];if(sound(f.xi)){const L=lvOk(f);return whole(f.xi.map(id=>grown(L,mate(id))),{...h,you:true})} const [d,l,c,g]=f.squad.map(mate),o=JUNIORS;return whole([d,l,c,o[5],o[0],o[1],o[2],o[3],o[4],g],{...h,you:true})};
export const KITS=[{a:'#1557d6',b:'#ffd23f',shorts:'#0e2f7a',socks:'#1557d6',style:'stripes'},{a:'#e2263c',b:'#ffffff',shorts:'#ffffff',socks:'#e2263c',style:'half'},{a:'#0fae6a',b:'#ffffff',shorts:'#0b6b43',socks:'#ffffff',style:'sash'},{a:'#ff7a1a',b:'#1b1f3a',shorts:'#1b1f3a',socks:'#ff7a1a',style:'chev'},{a:'#7b2ff7',b:'#ffffff',shorts:'#2b1160',socks:'#ffffff',style:'hoops'},{a:'#16181d',b:'#b6ff2e',shorts:'#16181d',socks:'#b6ff2e',style:'fade'},{a:'#ffffff',b:'#19a3d6',shorts:'#19a3d6',socks:'#ffffff',style:'stripes',ink:'#16305c',outline:'#ffffff'},{a:'#ffcf1f',b:'#151515',shorts:'#151515',socks:'#ffcf1f',style:'bolt',ink:'#151515',outline:'#ffffff'}];
export const FIRST=['Lake','North','Maple','Storm','River','Golden','Silver','Thunder'],SECOND=['Foxes','Falcons','Bears','Wolves','Comets','Tigers','Rockets','United'];
// three divisions, each in its own stadium
export const DIVS=[{name:'Lakeside League',place:0,base:.4,coins:30},{name:'City League',place:1,base:2.0,coins:45},{name:'Northern Premier',place:2,base:3.3,coins:60}];
const CLUBS=[['Harbour Hawks','Birch Bay','Parkdale Pumas','Union Rovers','Eastside Eels','High Park Hornets','Beaches Buccaneers'],['Metro Lions','Tower City','Danforth Dragons','King Street FC','Junction Giants','Queen West Queens','Capital Sharks'],['Northern Lights','Polar Kings','Icefield FC','Summit Stars','Glacier Town','Aurora Athletic','Frostbite FC']];
export const fresh=()=>({v:1,name:[2,0],kit:0,number:10,squad:['sam','ines','theo','nora'],xi:null,lv:{},own:['sam','ines','theo','nora'],coins:0,rev:0,cupWeek:'',div:0,cups:[0,0,0],played:0,won:0,season:null,sound:true,music:true,level:1,seen:false});
export function newSeason(S){ S.season={div:S.div,round:0,pts:Array(8).fill(0),gd:Array(8).fill(0),last:null}; return S.season }
// round robin of eight: who meets whom in a round
export function fixtures(round){ const a=[1,2,3,4,5,6,7],k=round%7,r=a.slice(k).concat(a.slice(0,k));return [[0,r[0]],[r[1],r[6]],[r[2],r[5]],[r[3],r[4]]] }
export const clubName=(S,i,div=S.div)=>i?CLUBS[div][i-1]:FIRST[S.name[0]]+' '+SECOND[S.name[1]];
const strength=(div,i)=>DIVS[div].base+(i-1)/6*1.5; // 0 to about 5
export const clubKit=(S,i,div=S.div)=>{const n=KITS.length,mine=S.kit;let k=(i*3+div*2)%n;if(k===mine||clash(KITS[k].a,KITS[mine].a))k=(k+1)%n;if(k===mine||clash(KITS[k].a,KITS[mine].a))k=(k+1)%n;return KITS[k]};
const clash=(a,b)=>{const h=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16)),p=h(a),q=h(b);return Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2])<120};
export function rival(S,i){ const s=strength(S.season.div,i),mix=(a,b)=>a+(b-a)*Math.min(1,s/5); return {id:'club'+i,i,name:clubName(S,i,S.season.div),stars:Math.max(1,Math.min(5,Math.round(s+.6))),sp:mix(.76,.985),think:mix(.88,.39),tackle:mix(.16,.55),aim:mix(.20,.63),gk:mix(.36,.86),press:mix(.5,1)} }
// ---- the Academy Cup: other families' clubs, with invented ones to make up five
const GUESTS=[[5,4,1,1.2],[6,3,7,1.9],[1,6,5,2.6],[7,2,2,3.3],[4,1,4,4]];
export function cupFoes(cup,S){ const out=(cup&&cup.foes||[]).filter(f=>f&&f.squad&&f.squad.every(mate)).slice(0,5).map(f=>({...f,real:true,name:FIRST[f.a]+' '+SECOND[f.b]})); for(let i=0;out.length<5;i++){const g=GUESTS[i];out.push({id:'guest-'+(i+1),a:g[0],b:g[1],kit:g[2],s:g[3],name:FIRST[g[0]]+' '+SECOND[g[1]]})} return out }
const m01=(a,b,v)=>a+(b-a)*Math.max(0,Math.min(1,v));
export function cupRival(f,S){ if(!f.real){const s=f.s/5;return {id:f.id,cup:f,name:f.name,stars:Math.max(1,Math.round(f.s)),sp:m01(.78,.98,s),think:m01(.85,.4,s),tackle:m01(.18,.54,s),aim:m01(.22,.62,s),gk:m01(.4,.86,s),press:m01(.5,1,s)}}
 const e=cupEleven(f).filter(p=>!p.you),g=e[9],q=e.slice(0,9),k=f.skills||{},av=n=>(q.reduce((t,p)=>t+p.sk[n],0)+(+k[n]||3))/10,v=n=>(av(n)-2.2)/4.4,all=(v('shot')+v('dribble')+v('pass')+v('speed'))/4; return {id:f.id,cup:f,name:f.name,stars:Math.max(1,Math.min(5,Math.round(1+all*4))),sp:m01(.80,.985,v('speed')),think:m01(.80,.40,v('pass')),tackle:m01(.22,.52,v('dribble')),aim:m01(.26,.62,v('shot')),gk:Math.min(.92,m01(.40,.88,(g.sk.save-2)/7)+(g.power==='cat'?.04:0)),press:m01(.6,1,all)} }
// what each of their players adds with the ball at his feet: a little less than for the child's own
export const cupMights=f=>cupEleven(f).map(p=>{const m={};if(p.you)for(const n of ['shot','dribble','pass','speed'])m[n]=.7*f1(+(f.skills||{})[n]||3);else{for(const n in p.sk)m[n]=.7*f1(p.sk[n]);const w=powerOf(p),q=PLUS[w];if(q)m[q[0]]+=q[1]*.7*deep(p);m.power=w;m.move=moveOf(p);m.mv=moveK(p)}return m});
export const cupRating=f=>{const y=f.skills||{};return Math.round(cupEleven(f).reduce((n,p)=>n+(p.you?((+y.shot||3)+(+y.dribble||3)+(+y.pass||3)+(+y.speed||3))/4:worth(p)),0)/11*10)};
export const kitAgainst=(S,k)=>{const n=KITS.length;let i=0;while(i++<n&&(k===S.kit||clash(KITS[k].a,KITS[S.kit].a)))k=(k+1)%n;return KITS[k]};
export function cupPaid(S,won,goals,first){const pay=(won?40:12)+goals*5+(first&&won?20:0);S.coins+=pay;S.played++;if(won)S.won++;return pay}
const f=v=>Math.max(-.15,Math.min(1,(v-3)/7)),f1=f;
export const mights=(S,Z)=>eleven(S,Z).map(p=>{if(p.you)return boosted(powers(),S.won);const m=Object.fromEntries(Object.entries(p.sk).map(([k,v])=>[k,f(v)])),w=powerOf(p),q=PLUS[w];if(q)m[q[0]]+=q[1]*deep(p);m.power=w;m.move=moveOf(p);m.mv=moveK(p);return m});
// the team mates' own play: quicker, sharper minds the better they are
export function teamAI(S,Z){ const e=eleven(S,Z).filter(p=>!p.you),g=e[9],q=e.slice(0,9),av=k=>q.reduce((n,p)=>n+p.sk[k],0)/9,u=(a,b,v)=>a+(b-a)*Math.max(0,Math.min(1,(v-2)/6)); return {sp:u(.88,.99,av('speed')),think:u(.5,.32,av('pass')),tackle:u(.4,.6,av('dribble')),aim:u(.55,.85,av('shot')),gk:Math.min(.98,u(.62,.94,g.sk.save)+(powerOf(g)==='cat'?.03+.01*(g.level||1):0)),press:.65} }
export const worth=p=>p.role==='Keeper'?p.sk.save:(p.sk.shot+p.sk.dribble+p.sk.pass+p.sk.speed)/4;
export const rating=S=>{const y=skills();return Math.round(eleven(S).reduce((n,p)=>n+(p.you?(y.shot+y.dribble+y.pass+y.speed)/4:worth(p)),0)/11*10)};
// a result is in: the other three matches are played too. Returns what changed
export function finishRound(S,mine,theirs,rand=Math.random){ const q=S.season,out=[]; for(const [a,b] of fixtures(q.round)){ let x,y; if(!a){x=mine;y=theirs}else{const d=(strength(q.div,a)-strength(q.div,b))*.5,g=e=>{let n=0;for(let i=0;i<6;i++)if(rand()<Math.max(.05,Math.min(.6,.27+e*.10)))n++;return n};x=g(d);y=g(-d)} q.gd[a]+=x-y;q.gd[b]+=y-x; if(x>y)q.pts[a]+=3;else if(y>x)q.pts[b]+=3;else{q.pts[a]++;q.pts[b]++} out.push([a,b,x,y]) }
 q.last=out;q.round++;const won=mine>theirs,pay=(won?DIVS[q.div].coins:Math.round(DIVS[q.div].coins/3))+mine*5;S.coins+=pay;S.played++;if(won)S.won++; const res={pay,won,end:q.round>=7}; if(res.end){res.place=table(S).findIndex(r=>r.i===0)+1;res.up=res.place<=2&&q.div<2;if(res.place===1){S.cups[q.div]++;S.coins+=100;res.cup=true}} return res }
export const table=S=>S.season.pts.map((p,i)=>({i,p,gd:S.season.gd[i]})).sort((a,b)=>b.p-a.p||b.gd-a.gd||a.i-b.i);
export function nextSeason(S){ const place=table(S).findIndex(r=>r.i===0)+1; if(place<=2&&S.div<2)S.div++; return newSeason(S) }
export function sign(S,id){ const p=mate(id); if(!p||S.own.includes(id)||S.coins<p.cost)return false;S.coins-=p.cost;S.own.push(id);return true }
// keepers only play in goal; the others swap places if they are already on
export function place(S,slot,id){ const n=slot<1?0:slot-1,p=mate(id),x=xi(S); if(slot===1||!p||!(S.own.includes(id)||JUNIORS.includes(p))||(p.role==='Keeper')!==(n===9))return false; const at=x.indexOf(id);if(at>=0)x[at]=x[n];x[n]=id; // the four the server knows a club by
 const old=id=>MATES.slice(0,12).some(q=>q.id===id),k=x.filter(id=>old(id)&&mate(id).role!=='Keeper').slice(0,3);for(const id of ['sam','ines','theo'])if(k.length<3&&!k.includes(id))k.push(id);S.squad=[...k,old(x[9])?x[9]:'nora'];return true }

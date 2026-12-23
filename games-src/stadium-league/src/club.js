// The club: who plays, what they are good at, and the season. No drawing here.
import {HEROES,heroId,skills,powers} from '../../street-3v3/src/hero.js';
const SK=['#f6cfae','#e8b48c','#c98d5e','#a36a40','#7a4a2c','#553220'];
const m=(id,name,role,cost,head,skin,hair,hairColor,girl,sk,x={})=>({id,name,role,cost,look:{head,skin:SK[skin],hair,hairColor,iris:x.iris||'#4a2c17',girl,freckles:x.freckles},sk:{shot:sk[0],dribble:sk[1],pass:sk[2],speed:sk[3],save:sk[4]}});
// shot, dribble, pass, speed, save
export const MATES=[
 m('sam','Sam','Defender',0,'kian',2,'short','#1b120c',0,[2,2,3,3,2]), m('ines','Ines','Winger',0,'lina',1,'tail','#3a2215',1,[3,3,2,4,2]), m('theo','Theo','Midfielder',0,'kofi',4,'curly','#17100c',0,[2,3,4,2,2]), m('nora','Nora','Keeper',0,'ruby',0,'tail','#c98a3a',1,[1,1,2,2,4],{iris:'#3a6ea5'}),
 m('kai','Kai','Winger',90,'mika',1,'mop','#17130f',0,[3,4,3,5,2]), m('amara','Amara','Striker',110,'zuri',5,'puffs','#120c09',1,[5,3,3,4,1]), m('leo','Leo','Keeper',120,'kian',1,'side','#7a4522',0,[2,2,3,2,6]), m('yara','Yara','Midfielder',150,'lina',2,'curly','#2a1a10',1,[3,5,6,3,2]),
 m('dex','Dex','Defender',160,'kofi',5,'flat','#0d0a08',0,[3,3,5,6,3]), m('finn','Finn','Striker',220,'kian',0,'mop','#b0461c',0,[7,4,4,5,1],{freckles:1,iris:'#3f7d4a'}), m('suki','Suki','Winger',260,'lina',0,'tail','#121015',1,[5,7,5,7,2]), m('oba','Oba','Keeper',300,'kofi',4,'short','#120c09',0,[2,2,5,4,9])];
export const SLOTS=[['Defender','DEF'],['You','YOU'],['Left wing','LW'],['Midfield','MID'],['Keeper','GK']]; // the engine's order; slot 1 is the child
export const mate=id=>MATES.find(x=>x.id===id);
export const KITS=[{a:'#1557d6',b:'#ffd23f',shorts:'#0e2f7a',socks:'#1557d6',style:'stripes'},{a:'#e2263c',b:'#ffffff',shorts:'#ffffff',socks:'#e2263c',style:'half'},{a:'#0fae6a',b:'#ffffff',shorts:'#0b6b43',socks:'#ffffff',style:'sash'},{a:'#ff7a1a',b:'#1b1f3a',shorts:'#1b1f3a',socks:'#ff7a1a',style:'chev'},{a:'#7b2ff7',b:'#ffffff',shorts:'#2b1160',socks:'#ffffff',style:'hoops'},{a:'#16181d',b:'#b6ff2e',shorts:'#16181d',socks:'#b6ff2e',style:'fade'},{a:'#ffffff',b:'#19a3d6',shorts:'#19a3d6',socks:'#ffffff',style:'stripes',ink:'#16305c',outline:'#ffffff'},{a:'#ffcf1f',b:'#151515',shorts:'#151515',socks:'#ffcf1f',style:'bolt',ink:'#151515',outline:'#ffffff'}];
export const FIRST=['Lake','North','Maple','Storm','River','Golden','Silver','Thunder'],SECOND=['Foxes','Falcons','Bears','Wolves','Comets','Tigers','Rockets','United'];
// three divisions, each in its own stadium
export const DIVS=[{name:'Lakeside League',place:0,base:.4,coins:30},{name:'City League',place:1,base:2.0,coins:45},{name:'Northern Premier',place:2,base:3.3,coins:60}];
const CLUBS=[['Harbour Hawks','Birch Bay','Parkdale Pumas','Union Rovers','Eastside Eels','High Park Hornets','Beaches Buccaneers'],['Metro Lions','Tower City','Danforth Dragons','King Street FC','Junction Giants','Queen West Queens','Capital Sharks'],['Northern Lights','Polar Kings','Icefield FC','Summit Stars','Glacier Town','Aurora Athletic','Frostbite FC']];
export const fresh=()=>({v:1,name:[2,0],kit:0,number:10,squad:['sam','ines','theo','nora'],own:['sam','ines','theo','nora'],coins:0,rev:0,cupWeek:'',div:0,cups:[0,0,0],played:0,won:0,season:null,sound:true,music:true,level:1,seen:false});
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
 const q=f.squad.map(mate),k=f.skills||{},av=n=>(q.slice(0,3).reduce((t,p)=>t+p.sk[n],0)+(+k[n]||3))/4,v=n=>(av(n)-2.4)/4.2,all=(v('shot')+v('dribble')+v('pass')+v('speed'))/4; return {id:f.id,cup:f,name:f.name,stars:Math.max(1,Math.min(5,Math.round(1+all*4))),sp:m01(.80,.985,v('speed')),think:m01(.80,.40,v('pass')),tackle:m01(.22,.52,v('dribble')),aim:m01(.26,.62,v('shot')),gk:m01(.40,.88,(q[3].sk.save-2)/7),press:m01(.6,1,all)} }
export const cupLine=f=>{const h=HEROES.find(x=>x.id===f.hero)||HEROES[0],[d,l,c,g]=f.squad.map(mate);return [d,{...h,you:true},l,c,g]};
export const kitAgainst=(S,k)=>{const n=KITS.length;let i=0;while(i++<n&&(k===S.kit||clash(KITS[k].a,KITS[S.kit].a)))k=(k+1)%n;return KITS[k]};
export function cupPaid(S,won,goals,first){const pay=(won?40:12)+goals*5+(first&&won?20:0);S.coins+=pay;S.played++;if(won)S.won++;return pay}
const f=v=>Math.max(-.15,Math.min(1,(v-3)/7));
export function line(S){ const h=HEROES.find(x=>x.id===heroId()),[d,l,c,g]=S.squad.map(mate); return [d,{id:h.id,name:h.name,you:true,look:h.look},l,c,g] }
export const mights=S=>line(S).map(p=>p.you?powers():Object.fromEntries(Object.entries(p.sk).map(([k,v])=>[k,f(v)])));
// the team mates' own play: quicker, sharper minds the better they are
export function teamAI(S){ const q=S.squad.map(mate),av=k=>q.slice(0,3).reduce((n,p)=>n+p.sk[k],0)/3,u=(a,b,v)=>a+(b-a)*Math.max(0,Math.min(1,(v-2)/6)); return {sp:u(.88,.99,av('speed')),think:u(.5,.32,av('pass')),tackle:u(.4,.6,av('dribble')),aim:u(.55,.85,av('shot')),gk:u(.62,.94,q[3].sk.save),press:.65} }
export const rating=S=>{const y=skills(),a=line(S).map(p=>p.you?(y.shot+y.dribble+y.pass+y.speed)/4:p.id===S.squad[3]?p.sk.save:(p.sk.shot+p.sk.dribble+p.sk.pass+p.sk.speed)/4);return Math.round(a.reduce((n,v)=>n+v,0)/5*10)};
// a result is in: the other three matches are played too. Returns what changed
export function finishRound(S,mine,theirs,rand=Math.random){ const q=S.season,out=[]; for(const [a,b] of fixtures(q.round)){ let x,y; if(!a){x=mine;y=theirs}else{const d=(strength(q.div,a)-strength(q.div,b))*.5,g=e=>{let n=0;for(let i=0;i<6;i++)if(rand()<Math.max(.05,Math.min(.6,.27+e*.10)))n++;return n};x=g(d);y=g(-d)} q.gd[a]+=x-y;q.gd[b]+=y-x; if(x>y)q.pts[a]+=3;else if(y>x)q.pts[b]+=3;else{q.pts[a]++;q.pts[b]++} out.push([a,b,x,y]) }
 q.last=out;q.round++;const won=mine>theirs,pay=(won?DIVS[q.div].coins:Math.round(DIVS[q.div].coins/3))+mine*5;S.coins+=pay;S.played++;if(won)S.won++; const res={pay,won,end:q.round>=7}; if(res.end){res.place=table(S).findIndex(r=>r.i===0)+1;res.up=res.place<=2&&q.div<2;if(res.place===1){S.cups[q.div]++;S.coins+=100;res.cup=true}} return res }
export const table=S=>S.season.pts.map((p,i)=>({i,p,gd:S.season.gd[i]})).sort((a,b)=>b.p-a.p||b.gd-a.gd||a.i-b.i);
export function nextSeason(S){ const place=table(S).findIndex(r=>r.i===0)+1; if(place<=2&&S.div<2)S.div++; return newSeason(S) }
export function sign(S,id){ const p=mate(id); if(!p||S.own.includes(id)||S.coins<p.cost)return false;S.coins-=p.cost;S.own.push(id);return true }
// keepers only play in goal; the others swap places if they are already on
export function place(S,slot,id){ const k={0:0,2:1,3:2,4:3}[slot],p=mate(id); if(k===undefined||!S.own.includes(id)||(p.role==='Keeper')!==(k===3))return false; const at=S.squad.indexOf(id);if(at>=0)S.squad[at]=S.squad[k];S.squad[k]=id;return true }

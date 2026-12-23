// The road from the street to the stadium: missions train the player, captains who are beaten join the team, and five of them can enter the cup.
import {skills,heroId} from '../../street-3v3/src/hero.js'; import {HOODS,PEOPLE} from './hoods.js';
const {min,max}=Math; export const SKN={shot:'Shot',dribble:'Dribble',pass:'Pass',speed:'Speed'};
const OF={aim:'shot',free:'shot',cross:'shot',pins:'shot',land:'shot',gates:'dribble',collect:'dribble',paint:'dribble',solo:'dribble',steal:'dribble',pass:'pass',memory:'pass',keepy:'pass',race:'speed',hold:'speed',light:'speed',saves:'speed',deliver:'speed'};
// which skill a mission trains; `kinds` is filled in by the game, as only it knows every mission
export const kinds={}; export const trains=id=>OF[kinds[id]]||null;
export const STEP=[2,5,9,13,18]; // stars for each point of a skill
export const starsIn=S=>{const n={shot:0,dribble:0,pass:0,speed:0};for(const [id,v] of Object.entries(S.stars)){const k=trains(id);if(k)n[k]+=v||0}return n};
export const gained=v=>STEP.filter(q=>v>=q).length;
export function mySkills(S,first){const b=skills(first),n=starsIn(S),out={level:b.level};for(const k in SKN)out[k]=min(10,b[k]+gained(n[k]));return out}
const f=v=>max(-.15,min(1,(v-3)/7)); export const might=s=>({shot:f(s.shot),dribble:f(s.dribble),pass:f(s.pass),speed:f(s.speed),level:s.level});
// ---- the captains as team mates: shot, dribble, pass, speed, save
const T={juno:['Striker',6,6,4,5,2],ken:['Defender',2,4,4,5,3],chi:['Winger',4,5,3,6,2],ita:['Midfielder',3,4,6,3,2],hig:['Striker',6,4,3,5,2],nor:['Keeper',2,2,5,3,7],gre:['Defender',3,4,5,5,4],dis:['Midfielder',5,5,6,5,2],har:['Keeper',2,3,5,4,8],bea:['Winger',5,6,4,8,2],blu:['Striker',8,6,6,6,2]};
let juno=null; export const setJuno=l=>{juno=l};
export const capId=k=>k==='juno'?'juno':k+'c';
export const mate=k=>{const t=T[k],p=k==='juno'?{name:'Juno',look:juno}:PEOPLE[k+'c'];return {id:'cap-'+k,k,name:p.name,role:t[0],look:p.look,sk:{shot:t[1],dribble:t[2],pass:t[3],speed:t[4],save:t[5]}}};
export const team=S=>[...(S.crew.includes('juno')?['juno']:[]),...HOODS.filter(h=>h.game&&S.stars['c-'+h.id]).map(h=>h.id)];
export const SPOTS=[['Defender','DEF'],['Winger','WING'],['Midfielder','MID'],['Keeper','GK']],FULL=4;
const worth=(m,i)=>i===3?m.sk.save*1.2+(m.role==='Keeper'?3:0):[m.sk.pass+m.sk.speed+(m.role==='Defender'?4:0),m.sk.dribble+m.sk.speed+(m.role==='Winger'||m.role==='Striker'?3:0),m.sk.pass+m.sk.shot+(m.role==='Midfielder'?4:0)][i]-(m.role==='Keeper'?9:0);
// four places: what the child chose, and the best free captain where nothing is chosen
export function lineup(S){const t=team(S),l=[0,1,2,3].map(i=>t.includes((S.line||[])[i])?S.line[i]:null);for(const i of [3,0,2,1])if(!l[i]){let b=null,w=-99;for(const k of t)if(!l.includes(k)){const v=worth(mate(k),i);if(v>w){w=v;b=k}}l[i]=b}return l}
export function put(S,i,k){const l=lineup(S),j=l.indexOf(k);if(j>=0)l[j]=l[i];l[i]=k;S.line=l}
export const power=(S,first)=>{const me=mySkills(S,first),l=lineup(S);let n=(me.shot+me.dribble+me.pass+me.speed)/4;l.forEach((k,i)=>{if(!k)return;const s=mate(k).sk;n+=i===3?s.save:(s.shot+s.dribble+s.pass+s.speed)/4});return Math.round(n/5*10)};
// ---- the cup: six matches in three stadiums. need is how many captains the team must have
export const CUP=[{n:'Lakeside Lions',place:0,s:1.0,need:4,round:'First round'},{n:'Harbour Hawks',place:0,s:1.7,need:4,round:'Second round'},{n:'Metro Comets',place:1,s:2.4,need:6,round:'Last eight'},{n:'King Street FC',place:1,s:3.0,need:7,round:'Quarter-final'},{n:'Polar Kings',place:2,s:3.7,need:9,round:'Semi-final'},{n:'Northern Lights',place:2,s:4.4,need:10,round:'The Final'}],GROUNDS=['Lakeside Ground','City Stadium','Northern Arena'];
export const nextCup=S=>min(CUP.length,S.cup||0);
export const barred=(S,i)=>{const t=team(S).length;return i>nextCup(S)?'Win the match before it':t<CUP[i].need?`Needs ${CUP[i].need} captains, you have ${t}`:''};
export const pack=(S,first,i,kit,you)=>({v:1,i,foe:CUP[i],kit,number:S.number,me:mySkills(S,first),hero:heroId(first),you,sound:S.sound,music:S.music,line:lineup(S).map(mate)});

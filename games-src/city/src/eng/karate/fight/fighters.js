// Who fights. Invented people with their own colours, their own strength and their own big move.
import {look} from '../looks.js';
const R=(sup,speed,power,tough,style,a,b,shorts,belt,word)=>({sup,speed,power,tough,style,a,b,shorts,belt,word});
export const TEAM={
 You:R('dragon',1.04,1.0,1.0,'all','#f7f7f4','#1d1e22','#f4f4f1','green','Good at everything'),
 Maya:R('storm',1.14,.94,.96,'hands','#d8263a','#ffffff','#1b1c22','brown','The fastest hands'),
 Leo:R('tornado',1.06,1.0,.98,'legs','#1f63d6','#ffffff','#f4f4f1','blue','Long, strong legs'),
 Aisha:R('bolt',1.10,1.02,.94,'all','#7a35c8','#ffd84a','#22163a','purple','Quick as lightning'),
 Zoe:R('tornado',1.14,.92,.98,'high','#ff7a1f','#1b1c22','#1b1c22','orange','Kicks over your head'),
 Kai:R('quake',.92,1.12,1.10,'rush','#23262e','#e8b53a','#23262e','black','Strong like a rock'),
 Jay:R('bolt',1.08,1.02,1.0,'rush','#14a06a','#ffffff','#f4f4f1','green','Always goes forward'),
 Mei:R('storm',1.16,.92,.96,'wait','#f3c51f','#1b1c22','#f7f7f4','yellow','Waits, then strikes'),
 Noah:R('quake',.95,1.10,1.06,'all','#e9edf4','#1f63d6','#1f63d6','blue','Calm and heavy'),
 Tia:R('dragon',1.10,.98,.98,'fly','#ff5c93','#ffffff','#2a1630','purple','Loves to jump'),
 Max:R('bolt',1.05,1.06,1.0,'low','#0f8fa8','#ffb52e','#10242c','brown','Watch your feet'),
 Sam:R('tornado',1.06,1.05,1.04,'wait','#4b5563','#ffffff','#1b1c22','black','Knows every trick'),
 Sensei:R('dragon',1.10,1.12,1.08,'all','#17181b','#d3202c','#17181b','black','The master of the dojo')};
export const NAMES=Object.keys(TEAM); const f=(b)=>({red:'red',blue:'ao'}[b]||b);
export const wear=(who,o={})=>{const t=TEAM[who]||TEAM.You;return look(who,f(t.belt),{a:t.a,b:t.b,shorts:t.shorts,boots:t.b==='#ffffff'?t.a:t.b,mitts:1,guards:1,...o})};
export const make=(who,o={})=>{const t=TEAM[who]||TEAM.You;return {name:who,sup:t.sup,speed:t.speed,power:t.power,tough:t.tough,...o}};
// ---- who may be chosen: four from the start, the others join when you beat them in Dojo Clash
export const JOIN={5:'Zoe',10:'Kai',15:'Jay',20:'Mei',25:'Noah',30:'Tia',35:'Max',40:'Sam',50:'Sensei'}; const START=['You','Maya','Leo','Aisha'],KEY='kickademy.karate.team'; let mem=null;
export function team(){ if(mem)return mem; mem={me:'You',in:[]};try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(s&&Array.isArray(s.in))mem={me:TEAM[s.me]?s.me:'You',in:s.in.filter(n=>TEAM[n])}}catch{}return mem }
const put=()=>{try{localStorage.setItem(KEY,JSON.stringify(mem))}catch{}}; export const open=n=>START.includes(n)||team().in.includes(n); export const join=n=>{if(open(n))return false;team().in.push(n);put();return true}; export const choose=n=>{team().me=n;put()}; export const mine=()=>open(team().me)?team().me:'You';

// How strong everybody is. No pictures here, so it can be tried out quickly with thousands of fights.
import {FOES} from './tower-roster.js'; import {MAGIC,lively} from '../fight/core.js'; const {round,min,max,floor}=Math;
export const UP={P:['Punch','Your hands hit harder',v=>`+${round(v*5.5)}%`],K:['Kick','Your legs hit harder',v=>`+${round(v*5.5)}%`],M:['Magic','Your magic gets stronger',v=>`+${v*6}%`],E:['Energy','You last longer',v=>100+v*10],G:['Guard','Hits hurt less',v=>`-${round((1-1/(1+v*.045))*100)}%`],S:['Speed','You move faster',v=>`+${round(v*1.8)}%`],F:['Power','Your Power button fills faster',v=>`+${v*9}%`]};
export const MAXUP=10,price=l=>50+l*30;
export const mineStats=u=>({pp:1+(u.P||0)*.055,pk:1+(u.K||0)*.055,mp:1+(u.M||0)*.06,max:100+(u.E||0)*10,hp:100+(u.E||0)*10,g:1+(u.G||0)*.045,s:1+(u.S||0)*.018,fp:1+(u.F||0)*.09});
// ---- magic. You start with fire; every few floors somebody teaches you more (the number is the floor)
export const LEARN={fire:0,bolt:3,ice:5,blink:8,wind:10,clone:15,shield:20,quake:25,giant:30,heal:35,wave:40,meteor:45};
export const knows=(id,SV)=>!LEARN[id]||!!SV.stars[LEARN[id]-1]; export const teaches=i=>Object.keys(LEARN).find(k=>LEARN[k]===i+1);
const GM={fire:'fire',ice:'ice',wind:'wind',ball:'fire',blink:'blink',shield:'shield',healS:'heal',giant:'quake',stone:'quake',thief:'blink',vamp:'clone',copy:'clone',bird:'wind',rage:'giant',quick:'bolt',hands:'bolt',rush:'giant',wall:'shield',legs:'wind',low:'ice',wait:'bolt',none:'fire'},EL=['fire','wind','fire','bolt','ice','quake','fire','meteor','bolt','wave'];
export const foeMag=i=>{if(i<1)return [];const f=FOES[i],l=[];const own=GM[f.gift],el=EL[i/5|0];if(/^(ball|fire|ice|wind|blink|shield|healS|giant|copy|vamp)$/.test(f.gift)||i>=1)l.push(own);if(i>=12&&!l.includes(el))l.push(el);if(i%10===9&&i>20)l.push(i>40?'meteor':'wave');return [...new Set(l)].slice(0,3)};
export function foeStats(i,ez=1){ const f=FOES[i],t=i/49,boss=i%10===9,g=f.gift==='giant',mag=foeMag(i); const hp=round((74+150*t)*(boss?1.14:1)*(g?1.16:1)*(i<3?.8:1)); return {name:f.name,sup:f.sup,scale:f.k,speed:f.speed*(.94+.12*t),power:(.46+.86*t)*(g?1.12:1)*(boss?1.05:1),tough:1+.14*t,hp,max:hp,ab:f.ab,skill:'',mag,mp:.50+.60*t,cdm:1.9-.85*t,rk:i<15?0:.42+.2*t,legAt:.45} }
export const foeBrain=i=>({q:(i<2?-.05:.02+.68*(i/49))+(i%10===9?.02:0),style:FOES[i].style,ai:{...lively(.02+.68*(i/49)),mag:.010+.012*(i/49),...FOES[i].ai}});
// coins: more higher up, more for stars, a few for playing again
export const coins=(i,stars,old)=>round(((old?0:60+i*3.2+(i%10===9?120:0))+max(0,stars-old)*(20+i*.6)+(stars&&old?12+i*.5:0))/5)*5;
// ---- magic cards. After every new floor you may choose one of three. The same card again makes it stronger (three times at most)
const P=(a,b,c)=>l=>[a,b,c][l-1];
export const CARDS={
 burn:['Fire Fists','fire','#ff7a2a',P('Punches set him on fire for a moment','Punches burn longer','Punches burn very long')],
 chill:['Ice Boots','ice','#7fd8ff',P('Kicks make him slow','Kicks make him slow for longer','Kicks nearly freeze him')],
 storm:['Storm Hands','bolt','#ffe14a',P('Every 6th hit calls a flash of lightning','Every 5th hit calls lightning','Every 4th hit calls lightning')],
 boom:['Big Bang','meteor','#ff5a3a',P('A 5-hit combo ends with a bang','A bigger bang','The biggest bang')],
 leech:['Energy Sip','heal','#7dffb4',P('Every hit gives you a little energy','More energy for every hit','A lot of energy for every hit')],
 thorns:['Cactus Skin','shield','#8ad84a',P('Who hits you gets a sting','A stronger sting','A very strong sting')],
 quick:['Quick Magic','wind','#d8fff0',P('Magic is ready 12% sooner','Magic is ready 22% sooner','Magic is ready 32% sooner')],
 might:['Big Magic','wave','#ff9a3a',P('Magic is 14% stronger','Magic is 28% stronger','Magic is 42% stronger')],
 last:['Last Breath','legend','#ffd23f',P('Out of energy? Stand up again, once','Stand up again, twice','Stand up again, three times')],
 heart:['Big Heart','heal','#ff5c7a',P('+12 energy','+24 energy','+36 energy')],
 hot:['Hot Head','legend','#ff9d14',P('Legend mode comes 20% sooner','Legend mode comes 40% sooner','Legend mode comes 60% sooner')],
 rock:['Rock Start','shield','#7dffe0',P('A shield for the first 3 seconds','A shield for 5 seconds','A shield for 7 seconds')],
 full:['Full Start','S','#ffb52e',P('Your Power button starts half full','It starts nearly full','It starts full')],
 luck:['Lucky Star','legend','#c08aff',P('More gifts fall from the sky','Many more gifts','Gifts, gifts, gifts')],
 coin:['Coin Magnet','coin','#ffcb2e',P('15% more coins','30% more coins','45% more coins')],
 dragon:['Baby Dragon','pet','#ff8a3a',P('A small dragon flies with you and spits fire','It spits fire more often','It never stops')],
 cloud:['Little Cloud','petc','#8fd0ff',P('A small cloud flies with you and throws lightning','More lightning','A real storm')]};
export const slots=SV=>{const n=Object.keys(SV.stars).length;return n>=30?5:n>=15?4:3};
export const cardStats=(k,d)=>{const L=id=>d.includes(id)?min(3,k[id]||0):0;return {perk:{burn:L('burn'),chill:L('chill'),storm:L('storm'),boom:L('boom'),leech:L('leech'),thorns:L('thorns')},cdm:1-[0,.12,.22,.32][L('quick')],mp:1+.14*L('might'),last:L('last'),max:12*L('heart'),rk:1+.2*L('hot'),rock:[0,180,300,420][L('rock')],full:[0,50,85,100][L('full')],luck:L('luck'),coin:1+.15*L('coin'),dragon:L('dragon'),cloud:L('cloud')}};

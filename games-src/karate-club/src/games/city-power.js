// What you can buy between two cities, and how strong everybody is.
import {MAGIC,ARM,lively} from '../fight/core.js'; const {round,min,max}=Math;
export const UP={P:['Punch','Your hands hit harder',v=>`+${round(v*7)}%`],K:['Kick','Your legs hit harder',v=>`+${round(v*7)}%`],T:['Throwing','Things you throw hit harder',v=>`+${v*14}%`],E:['Energy','You last longer',v=>125+v*14],S:['Speed','You run and hit faster',v=>`+${v*2}%`],F:['Power','Your Power button fills faster',v=>`+${v*10}%`],M:['Magic','Your powers get stronger',v=>`+${v*8}%`]};
export const MAXUP=10,price=l=>60+l*40;
// tools: price of the three levels, from which city on
export const TOOLS={bat:[[150,350,700],0,'Swings wide. The last hit sends them flying.'],staff:[[260,480,850],2,'A long stick. The last hit goes all around you.'],gloves:[[220,420,800],3,'Every punch is much stronger.'],nun:[[380,600,950],6,'Four very quick hits.'],boom:[[480,700,1100],10,'Throw it: it flies through all of them and comes back.'],light:[[620,850,1300],15,'Strong, quick, and it shines.'],hammer:[[800,1100,1600],20,'Slow, but WOW. The ground shakes.']};
export const ARMUP=[0,1,1.28,1.6];
export const LEARN={fire:1,shield:3,wind:6,bolt:10,ice:14,clone:19,quake:24,giant:29,wave:35,meteor:41};
export const POWERS=Object.keys(LEARN),knows=(k,SV)=>Object.keys(SV.stars||{}).length>=LEARN[k];
export const box=SV=>{const t=SV.t||={};if(t.c===undefined)t.c=min(900,Object.values(SV.stars||{}).reduce((a,b)=>a+b,0)*35);t.up||={};t.a||={};t.w??='';t.own||=[];t.x??='';t.m=(t.m||[]).filter(k=>MAGIC[k]&&knows(k,SV)).slice(0,2);return t};
export const mine0=t=>{const u=t.up,a=t.w&&t.a[t.w]?t.w:'',l=a?t.a[a]:0;return {max:125+(u.E||0)*14,hp:125+(u.E||0)*14,pp:1+(u.P||0)*.07,pk:1+(u.K||0)*.07,tp:1+(u.T||0)*.14,mp:.9+(u.M||0)*.08,fp:1+(u.F||0)*.10,sp:1+(u.S||0)*.02,arm:a,armL:l,armD:ARMUP[l],gl:a==='gloves'?[1,1.35,1.6,1.95][l]:1}};
// the gang grows too
export const foeHp=q=>.72+.85*q,foePw=q=>.62+.60*q,foeAi=(q,e)=>{const v=max(0,(.04+.52*q)*e);return {...lively(v,.62),big:0,combo:.14+q*.45}};
// ---- every city is a little different
export const TWISTS=[['coins','Double Coins','Everybody drops two times as many coins.'],['food','Food Fight','Throw things! They do it too.'],['tiny','Tiny Gang','They are small, quick and many.'],['party','Power Party','Your Power button fills very fast.'],['big','Giant Gang','They are huge. Be quick on your feet.'],['moon','Moon Night','Everybody jumps very high.'],['tools','Tool Day','Boxes are full of toys and tools.'],['magic','Magic Day','Your powers are ready in no time.'],['robots','Robot Day','Somebody turned on all the robots.']];
export const twist=i=>i<2?null:TWISTS[(i*4+1)%9];
export const reward=(stars,old)=>max(0,stars-old)*40;

// How strong everybody is. No pictures here, so it can be tried out quickly with thousands of fights.
import {FOES} from './tower-roster.js'; const {round,min,max,floor}=Math;
export const UP={P:['Punch','Your hands hit harder',v=>`+${round(v*5.5)}%`],K:['Kick','Your legs hit harder',v=>`+${round(v*5.5)}%`],E:['Energy','You last longer',v=>100+v*10],G:['Guard','Hits hurt less',v=>`-${round((1-1/(1+v*.045))*100)}%`],S:['Speed','You move faster',v=>`+${round(v*1.8)}%`],F:['Power','Your Power button fills faster',v=>`+${v*9}%`]};
export const MAXUP=10,price=l=>50+l*30;
export const mineStats=u=>({pp:1+(u.P||0)*.055,pk:1+(u.K||0)*.055,max:100+(u.E||0)*10,hp:100+(u.E||0)*10,g:1+(u.G||0)*.045,s:1+(u.S||0)*.018,fp:1+(u.F||0)*.09});
export function foeStats(i,ez=1){ const f=FOES[i],t=i/49,boss=i%10===9,g=f.gift==='giant'; const hp=round((66+116*t)*(boss?1.12:1)*(g?1.18:1)*(i<3?.8:1)); return {name:f.name,sup:f.sup,scale:f.k,speed:f.speed*(.94+.12*t),power:(.62+.62*t)*(g?1.12:1)*(boss?1.04:1),tough:1+.12*t,hp,max:hp,ab:f.ab,skill:f.skill,cdK:2.0-.5*t} }
export const foeBrain=i=>({q:(i<2?-.05:.02+.64*(i/49))+(i%10===9?.02:0),style:FOES[i].style,ai:{skill:.004+.008*(i/49),...FOES[i].ai}});
// coins: more higher up, more for stars, a few for playing again
export const coins=(i,stars,old)=>round(((old?0:60+i*3.2+(i%10===9?120:0))+max(0,stars-old)*(20+i*.6)+(stars&&old?12+i*.5:0))/5)*5;

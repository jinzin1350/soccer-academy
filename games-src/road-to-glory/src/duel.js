// Road to Glory, two players live: the rules both phones and the server share.
// Everyone has a ball of their own. Both see the same spot and the same wall, and shoot in the same twelve seconds.
import {classic} from './levels.js';
import {simulate,intent,COST,START,powerAfter} from './rules.js';
export const KICKS=5,MOST=10,TIME=12;
const RANGE=[[8,13],[10,15],[13,20],[16,25],[20,30]];
const roll=(s,k)=>{let t=(s+k*0x6D2B79F5)>>>0;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return (t^t>>>14)>>>0};
// the wall for a kick: a little harder each time, golden kicks from anywhere
export const spotOf=(seed,k)=>{const [a,b]=RANGE[k]||[8,30];let v=a+roll(seed,k)%(b-a);if(k&&v===spotOf(seed,k-1))v=a+(v-a+1)%(b-a);return v};
export const wallOf=spot=>classic(spot,'U12',true);
// a swipe as sent by a phone: no boots, only the swipe itself and the number of a super shot
// that this player has the power for
export {START,powerAfter};
export const legal=(L,a,power=0)=>{if(!Array.isArray(a)||a.length!==7||!a.every(Number.isFinite)||!Number.isInteger(a[5])||a[5]<0||a[5]>6||COST[a[5]]>power||a[6]!==0||a[2]>31.51)return false;try{intent(L,a);return true}catch{return false}};
// a goal is one point, the corner of the goal is two
export function judge(L,a){
 if(!a)return {pts:0,kind:'none'};
 let r;try{r=simulate(L,a)}catch{return {pts:0,kind:'wide'}}
 return {pts:r.goal?r.corner?2:1:0,kind:r.kind};
}
export const total=h=>h.reduce((t,x)=>[t[0]+x[0],t[1]+x[1]],[0,0]);
// -1: still playing, 0 or 1: that one won, 2: a draw after all golden kicks
export const winner=h=>{const [a,b]=total(h);return h.length<KICKS?-1:a!==b?(a>b?0:1):h.length>=MOST?2:-1};

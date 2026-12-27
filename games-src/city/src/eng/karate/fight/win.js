// The joy of a fighter: no hopping up and down. A few quick techniques in the air, a strong last pose, and a bow.
import * as M from '../moves.js'; import {fist} from './winhands.js'; const F=M.F,{sin,PI,min,max}=Math,{ss,mix,tech,stance,lerpPose}=M,A=M.defaultPose(),B=M.defaultPose();
// how each part is written: u seconds since it began. A turn is given back in radians
const hold=(k,t0)=>(P,u)=>{const X=M.T[k],e=X.hit;tech(P,k,u<e?u:e+Math.min(.05,(u-e)*.1));return 0};
const PART={
 punch:hold('reverse'),jab:hold('jab'),round:(P,u)=>{tech(P,'round',u);return 0},front:(P,u)=>{tech(P,'front',u);return 0},side:(P,u)=>{const X=M.T.side;tech(P,'side',u<X.hit?u:u<X.hit+.30?X.hit:u-.30);return 0},axe:(P,u)=>{tech(P,'axe',u);return 0},
 spin:(P,u)=>{const X=M.T.hook,k=.46;tech(P,'hook',u<k?X.hit*u/k:X.hit+(u-k));return -PI*2*(1-ss(0,k*.95,u))},
 storm:(P,u)=>{const v=u*8.4,i=v|0,w=sin(PI*(v-i)*.95);if(i%2)tech(P,'reverse',.27*w);else tech(P,'jab',.17*w);P[F.cpitch]+=.08;return 0},
 low:(P,u,t)=>{stance(P,'horse',t);return 0},frontst:(P,u,t)=>{stance(P,'front',t);return 0},
 sky:(P,u,t)=>{stance(P,'horse',t);fist(P,ss(0,.18,u),t);return 0},
 bow:(P,u,t)=>{M.bow(P,min(1,u/1.25),t);return 0},ready:(P,u,t)=>{stance(P,'ready',t);return 0} };
// [when it starts, what, how softly the body goes there]
const SHOW=[
 [[0,'jab',.10],[.24,'punch',.09],[.60,'round',.10],[1.72,'sky',.14],[3.2,'bow',.3],[4.45,'ready',.2]],
 [[0,'spin',.10],[1.02,'punch',.10],[1.55,'sky',.14],[3.1,'bow',.3],[4.35,'ready',.2]],
 [[0,'storm',.08],[.96,'side',.10],[2.35,'sky',.16],[3.6,'bow',.3],[4.85,'ready',.2]],
 [[0,'front',.10],[.86,'jab',.09],[1.08,'punch',.09],[1.55,'low',.16],[1.95,'sky',.14],[3.3,'bow',.3],[4.55,'ready',.2]]];
const SHORT=[[[0,'jab',.10],[.22,'punch',.09],[.62,'low',.14]],[[0,'spin',.10],[.98,'frontst',.12]],[[0,'storm',.08],[.72,'punch',.09]],[[0,'front',.10],[.86,'low',.14]]];
// v: the view of the winner. long: the match is over. hit(name) is called when a part begins, for the sounds
export function victory(v,long,n=Math.random()*4|0,on){ const L=(long?SHOW:SHORT)[n%4];let at=-1;return (P,t)=>{let i=0;while(i<L.length-1&&t>=L[i+1][0])i++;if(i!==at){at=i;on?.(L[i][1])}const [s,k,bl]=L[i],u=t-s;let turn=PART[k](P,u,t);if(i&&u<bl){const q=L[i-1];PART[q[1]](A,t-q[0],t);B.set(P);lerpPose(P,A,B,ss(0,bl,u))}v.spin=turn;return P} }
export const winTime=5.2;

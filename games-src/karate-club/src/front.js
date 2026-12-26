// the picture behind the first page: you and Sensei, training
import {Fighter,Holder,contact,pick,HAND,KICK} from './games/common.js'; import * as M from './moves.js'; const {sin,PI}=Math;
export function front(X,id){ const kick=/kick/.test(id),S=new Holder(X),Y=new Fighter(X,{belt:'green',yaw:PI/2,x:0,z:0});S.a.at(1.35,0,-PI/2);let w=.6,n=0;const K=kick?KICK:id==='karate-strikes'?HAND:['jab','reverse','front','round','knifestrike','side'];
 return {step(dt){ if(!Y.busy&&(w-=dt)<=0){const k=K[n++%K.length];S.set(k);const c=contact(k);Y.a.x=0;Y.a.z=0;S.a.x=c[2]+.44;S.a.z=0;Y.on=()=>{S.bump(1);X.FX.thud(.5)};Y.do(k,{rate:.85});w=.7} Y.step(dt);S.step(dt);const q=X.time*.16,t=X.tall?1.45:1;X.look([.55+sin(q)*.9,1.35,3.3*t],[X.tall?.55:.05,X.tall?.55:.85,0],X.tall?44:36,3)}} }

// From the state of a body to a pose. Punches and kicks are our own karate techniques; falling, flying and getting up come from recorded clips.
import * as M from '../moves.js'; import {sample,len} from '../clips.js'; const F=M.F,{sin,cos,min,max,PI,abs}=Math,{ss,mix,key,lerpPose,tech,guard}=M,T2=M.defaultPose(),T3=M.defaultPose(),D=PI/180,cl=(v,a=0,b=1)=>max(a,min(b,v));
// the hips at height h, whatever way the body lies
export const hipsAt=(P,h)=>{const c=cos(P[F.rpitch]),s=sin(P[F.rpitch]);P[F.ry]=h-((.775+P[F.py])*c-P[F.pz]*s);return P};
const TT={jab:'jab',rev:'reverse',front:'front',round:'round',side:'side',axe:'axe',backfist:'backfist',lunge:'reverse',spin:'hook',jk0:'front',slam:'hammer',stomp:'axe',ball:'palmheel',cast:'palmheel',castu:'palmheel',smash:'hammer'};
const at=(m,f,h,d)=>f<=m.s?h*Math.pow(f/m.s,1.12):h+(d-h)*((f-m.s)/(m.t-m.s));
function lower(P,k){ // everything above the feet goes down by k metres, the knees bend
 P[F.py]-=k;P[F.HL+2]-=k*.86;P[F.HR+2]-=k*.86;return P}
export function crouch(P,time,w=1){guard(P,time);lower(P,.27*w);P[F.cpitch]+=.24*w;P[F.ppitch]+=.10*w;P[F.pz]-=.05*w;P[F.HL+3]+=.05*w;P[F.HR+3]+=.05*w;P[F.hpitch]-=.10*w;P[F.R+1]+=.04*w;P[F.R+3]+=.45*w;return P}
export function cover(P,time,kick=0){guard(P,time);lower(P,.06);P[F.cyaw]=-.22;P[F.pyaw]=-.35;P[F.cpitch]+=.13;const p=(h,s,x,y,z,ex)=>{P[h]=1;P[h+1]=x;P[h+2]=y-.05*kick;P[h+3]=z-.07*kick;P[h+4]=-s*.35;P[h+5]=.0;P[h+6]=-1;P[h+7]=-s*.22;P[h+8]=1;P[h+9]=.10;P[h+10]=ex;P[h+11]=1.5;P[h+12]=1.6;P[h+13]=.9};p(F.HL,1,.045,1.235,.33,.12);p(F.HR,-1,-.075,1.205,.27,.12);P[F.hpitch]=.10;P[F.pz]-=.09*kick;P[F.cpitch]-=.10*kick;return P}
const row=(K,t,o)=>{const n=K[0].length;for(let j=1;j<n;j++){let c=(K.c||=[])[j];if(!c)c=K.c[j]=K.map(k=>[k[0],k[j]]);o[j-1]=key(c,t)}return o};
// the sweep: deep down on the front leg, the back foot draws a half circle just over the floor
const SW=[[0,-.105,.09,-.31,-58,0],[.35,-.36,.075,-.10,-70,10],[.62,-.34,.07,.55,20,6],[1,.02,.075,1.10,70,0],[1.25,.30,.08,.98,84,0],[1.7,.20,.13,.42,20,20],[2.3,-.105,.09,-.31,-58,0]],r6=[];
export function sweep(P,u,time){guard(P,time);const w=ss(0,.5,u)*(1-ss(1.35,2.2,u));lower(P,.30*w);const f=row(SW,u,r6);P[F.R]=f[0];P[F.R+1]=f[1];P[F.R+2]=f[2];P[F.R+4]=-f[3]*D;P[F.R+3]=f[4]*D;P[F.R+6]=.35;P[F.L+4]=mix(.03,.55,w);const g=ss(.35,1,u)*(1-ss(1.35,2.2,u));P[F.pyaw]=mix(P[F.pyaw],.75,g);P[F.cyaw]=mix(P[F.cyaw],.35,g);P[F.cpitch]+=.38*w;P[F.croll]+=.18*w;P[F.pz]-=.06*w;P[F.hyaw]=-.05;P[F.HL+1]+=.10*w;P[F.HR+1]-=.10*w;P[F.HR+3]-=.10*w;return P}
export function airPose(P,vy,time){guard(P,time);const u=cl((6.1-vy)/12);const k=sin(PI*cl(u*1.05+.05));P[F.L+1]+=.20*k;P[F.R+1]+=.30*k;P[F.R+2]+=.14*k;P[F.L+2]-=.10*k;P[F.L+3]=.55*k;P[F.R+3]=.95*k;P[F.cpitch]+=.10*k;P[F.ppitch]+=.05*k;P[F.HL+2]+=.03*k;return P}
export function flyKick(P,f,time){airPose(P,1,time);const k=ss(0,6,f);P[F.pyaw]=mix(P[F.pyaw],.25,k);P[F.cyaw]=mix(P[F.cyaw],-.05,k);P[F.ppitch]=mix(P[F.ppitch],-.42,k);P[F.cpitch]=mix(P[F.cpitch],.16,k);P[F.R]=mix(P[F.R],-.02,k);P[F.R+1]=mix(P[F.R+1],.70,k);P[F.R+2]=mix(P[F.R+2],1.02,k);P[F.R+3]=mix(P[F.R+3],-1.05,k);P[F.R+4]=mix(P[F.R+4],0,k);P[F.R+6]=.05;P[F.L+1]=mix(P[F.L+1],.44,k);P[F.L+2]=mix(P[F.L+2],.06,k);P[F.L+3]=mix(P[F.L+3],.8,k);P[F.HL+1]+=.12*k;P[F.HL+3]-=.10*k;P[F.HR+1]-=.10*k;P[F.HR+3]-=.12*k;return P}
export function flyPunch(P,f,time){tech(P,'reverse',.27*ss(0,6,f)+.05*ss(6,20,f));P[F.L+1]+=.24;P[F.R+1]+=.20;P[F.L+2]-=.12;P[F.R+2]+=.05;P[F.L+3]=.5;P[F.R+3]=.9;P[F.HR+2]-=.16*ss(2,7,f);P[F.cpitch]+=.22;return P}
const clip=(P,n,t,loop)=>sample(P,n,t,loop);
// writes the pose. b: the body, v: what the view remembers about it. Gives back how far the body has turned round itself
export function write(P,b,v,time){ const f=b.f,s=f/60; let spin=0; switch(b.st){
 case'flee':M.run(P,4.6,0,1,(time*2.5)%1);break;
 case'idle':if(b.skate>0){M.stance(P,'back',time);P[F.ry]=.12;P[F.cpitch]+=.16;break}if(b.jog>1&&abs(b.vx)>3.2){M.run(P,min(5,abs(b.vx)),0,1,v.a.ph2=((v.a.ph2||0)+(v.dt||.016)*2.6)%1);break}return null;
 case'ice':cover(P,0);break;
 case'crouch':crouch(P,time,1);break;
 case'block':cover(P,time,v.kick||0);break;
 case'dash':{const u=b.f/(b.dd>0?15:19),k=sin(PI*cl(u));guard(P,time);if(b.dd>0){P[F.cpitch]+=.26*k;P[F.ppitch]+=.12*k;P[F.L+2]+=.26*k;P[F.R+2]-=.14*k;P[F.L+1]+=.06*k;P[F.R+3]+=.5*k}else{P[F.cpitch]-=.14*k;P[F.L+2]+=.14*k;P[F.R+2]-=.22*k;P[F.ry]=.07*k;P[F.L+3]-=.2*k;P[F.R+3]+=.3*k}P[F.py]-=.07*k;break}
 case'squat':crouch(P,time,.55+.1*f);break; case'land':crouch(P,time,.75*(1-f/7));break;
 case'air':airPose(P,b.vy,time);P[F.ry]=b.y;break;
 case'atk':spin=attack(P,b,v,time);break;
 case'hit':{const n=v.clip||'Hit_Head',L=len(n),d=b.dur/60,u=cl(s/d);clip(P,n,min(L,.03+u*L*.92));guard(T2,time);const w=ss(.42,1,u);if(w>0)lerpPose(P,P,T2,w);break}
 case'stag':{const u=cl(f/b.dur);clip(P,'Hit_Head',min(.38,.05+u*.55));P[F.cpitch]-=.16*sin(PI*u);P[F.pz]-=.10*sin(PI*u);guard(T2,time);lerpPose(P,P,T2,ss(.6,1,u));break}
 case'dizzy':if(b.dance>0){M.cheer(P,b.dance%2?'pump':'jump',time);break}clip(P,'Idle_Tired_Loop',time*1.2,true);P[F.croll]+=.14*sin(time*5);P[F.hyaw]+=.3*sin(time*4);P[F.px]+=.03*sin(time*5);break;
 case'lift':{if(v.air&&time-v.airT<.42)clip(P,v.air,.04+(time-v.airT)*1.05);else clip(P,'LiftAir_Fall_Air_Loop',time,true);hipsAt(P,b.y+mix(.34,.86,cl(b.y/.75+(b.vy>0?.5:0))));break}
 case'fly':{ if(v.how==='air'){if(!b.fell){clip(P,'LiftAir_Fall_Air_Loop',time,true);hipsAt(P,b.y+.40)}else clip(P,'LiftAir_Fall_Impact',.10+max(0,time-v.fallT)*1.15)} else if(v.how==='trip')clip(P,'LiftAir_Fall',.13+s*1.18);else clip(P,'Hit_Knockback',.05+s*1.02);break}
 case'down':{const t0=f/60;if(b.out&&t0>.75)clip(P,'LayToIdle',min(.47,(t0-.75)*.55));else clip(P,'LayToIdle',0);break}
 case'up':v.kip?clip(P,'KipUp',.12+s*1.55):clip(P,'LayToIdle',.10+s*2.35);if(f>24){guard(T2,time);lerpPose(P,P,T2,ss(24,34,f))}break;
 default:return null } return spin }
function attack(P,b,v,time){ const m=b.m,f=b.f,k=b.id,q=TT[k]; let spin=0;
 if(m.arm){if(m.pose==='hook'){const s=m.s,t=f<=s?.27*f/s:.27+(f-s)/60;if(t<.46)clip(P,'Melee_Hook',t);else clip(P,'Melee_Hook_Rec',(f-s-11)/max(1,m.t-s-11)*.6)}else{const X=M.T[m.pose];tech(P,m.pose,at(m,f,X.hit,X.dur))}if(m.round)spin=-PI*2*(1-ss(0,m.s*1.15,f));return spin}
 if(m.toss){const w=ss(0,m.s*.7,f),r=ss(m.s-2,m.s+3,f)*(1-ss(m.t-10,m.t,f));tech(P,'hammer',at(m,f,M.T.hammer.hit,M.T.hammer.dur));P[F.HL]=1;P[F.HL+2]=mix(P[F.HL+2],1.5,w*(1-r));return 0}
 if(q&&k!=='stomp'&&k!=='slam'){const X=M.T[q];tech(P,q,at(m,f,X.hit,X.dur),{h:k==='jk0'?1:undefined}); if(k==='spin'){spin=-PI*2*(1-ss(0,m.s*.92,f))} if(k==='lunge'){const w=ss(0,m.s,f)*(1-ss(m.s+6,m.t,f));P[F.cpitch]+=.16*w;P[F.R+2]-=.20*w;P[F.R+3]+=.45*w;P[F.R+1]+=.07*w;P[F.py]-=.05*w} if(k==='jk0'){P[F.ry]=b.y;const w=cl(b.y*3);P[F.L+1]+=.10*w;P[F.L+3]+=.6*w}if(k==='castu'){const w=M.ss(1,m.s-2,f)*(1-M.ss(m.s+8,m.t,f));for(const [h,s] of [[F.HL,1],[F.HR,-1]]){P[h+1]=mix(P[h+1],s*.30,w);P[h+2]=mix(P[h+2],1.86,w);P[h+3]=mix(P[h+3],.12,w)}P[F.hpitch]-=.25*w;P[F.cpitch]-=.12*w;return spin}if(k==='ball'||k==='cast'){const w=M.ss(3,m.s,f)*(1-M.ss(m.s+12,m.t,f));for(let i=1;i<14;i++)P[F.HL+i]=mix(P[F.HL+i],P[F.HR+i]*(i===1||i===4||i===7?-1:1)+(i===1?.05:0),w);P[F.HR+1]-=.05*w}return spin}
 switch(k){
 case'hookp':case'swing':{const h=.27,s=m.s,t=f<=s?h*f/s:h+(f-s)/60*(k==='swing'?.7:1);if(t<.46)clip(P,'Melee_Hook',t);else clip(P,'Melee_Hook_Rec',(f-s-11)/max(1,m.t-s-11)*.6);break}
 case'upper':clip(P,'Melee_Uppercut',at(m,f,.31,1.0));break;
 case'sweep':sweep(P,f<=m.s?f/m.s:1+(f-m.s)/(m.t-m.s)*1.3,time);break;
 case'jp':flyPunch(P,f,time);P[F.ry]=b.y;break; case'jk':flyKick(P,f,time);P[F.ry]=b.y;break;
 case'dragon':{const y=f<m.s?0:1.35*sin(PI*cl((f-m.s)/34));clip(P,'Melee_Uppercut',f<=m.s?.31*f/m.s:f<m.s+30?.31+.18*(f-m.s)/30:.5+(f-m.s-30)/(m.t-m.s-30)*.5);if(f>=m.s){P[F.ry]+=y;const w=cl(y*2);P[F.R+1]+=.22*w;P[F.R+2]+=.12*w;P[F.R+3]+=.6*w;P[F.L+3]+=.5*w}spin=-PI*2*ss(m.s,m.s+26,f);break}
 case'bolt':{const c=ss(0,14,f)*(1-ss(17,m.s,f));tech(P,'reverse',f<17?.10*ss(0,14,f):f<=m.s?.10+.17*ss(17,m.s,f):.27+.5*ss(m.s+14,m.t,f));lower(P,.16*c);P[F.cyaw]-=.35*c;P[F.HR+3]-=.12*c;const w=ss(18,m.s,f)*(1-ss(m.s+12,m.t,f));P[F.cpitch]+=.20*w;P[F.R+2]-=.24*w;P[F.R+3]+=.5*w;P[F.R+1]+=.08*w;break}
 case'tornado':{const i=f<23?0:f<38?1:2,a=[0,23,38][i],h=[16,30,46][i],z=[23,38,m.t][i],X=M.T.hook;tech(P,'hook',f<=h?mix(i?.30:.05,X.hit,(f-a)/(h-a)):X.hit+(i<2?.16:X.dur-X.hit)*(f-h)/(z-h));spin=-PI*2*(1-ss(a,h,f));P[F.ry]=(i===2?.42:.22)*sin(PI*cl((f-a)/(h-a+8)));break}
 case'storm':{if(f<50){const u=f%6/6,o=(f/6|0)%2;tech(P,'jab',.17*sin(PI*u*.95));tech(T3,'reverse',.27*sin(PI*u*.95));if(o)P.set(T3);P[F.cpitch]+=.12;P[F.L+2]=.45;P[F.L+1]=M.F?.085:0;P[F.L]=.09;P[F.L+3]=0}else {const h=58,t=f<=h?.05+.22*(f-50)/8:.27+(f-h)/60;if(t<.46)clip(P,'Melee_Hook',t);else clip(P,'Melee_Hook_Rec',(f-h-11)/(m.t-h-11)*.6)}break}
 case'quake':{const s=m.s;if(f<s){crouch(P,time,.9*(1-ss(4,9,f)));const y=1.1*sin(PI*cl((f-5)/(s-5)));P[F.ry]=max(0,y);const w=ss(6,14,f);P[F.HL+2]+=.45*w;P[F.HR+2]+=.62*w;P[F.HL+3]-=.22*w;P[F.HR+3]-=.12*w;P[F.L+1]+=.22*w;P[F.R+1]+=.26*w;P[F.R+3]+=.5*w;P[F.cpitch]-=.25*w}else{clip(P,'NinjaJump_Land',.20+(f-s)/60*1.2);if(f>m.t-14){guard(T2,time);lerpPose(P,P,T2,ss(m.t-14,m.t,f))}}break}
 case'slam':{const X=M.T.hammer;tech(P,'hammer',at(m,f,X.hit,X.dur));P[F.HL]=1;const w=ss(0,m.s*.6,f)*(1-ss(m.s+16,m.t,f));for(let i=1;i<4;i++)P[F.HL+i]=mix(P[F.HL+i],P[F.HR+i]+(i===1?.13:0),w);P[F.cpitch]+=.25*ss(m.s-6,m.s,f)*(1-ss(m.s+16,m.t,f));break}
 case'stomp':{const X=M.T.axe;tech(P,'axe',f<=m.s?X.hit*.72*(f/m.s):X.hit*.72+(X.dur-X.hit*.72)*((f-m.s)/(m.t-m.s)));const w=ss(m.s-5,m.s,f)*(1-ss(m.s+12,m.t,f));P[F.R+1]=mix(P[F.R+1],.09,w);P[F.R+2]=mix(P[F.R+2],.5,w);P[F.R+3]=mix(P[F.R+3],0,w);break}
 case'rush':{if(f<m.s){crouch(P,time,.5+.3*sin(f*.5)*.3);P[F.R+2]-=.10*abs(sin(f*.35))}else if(f<m.s+m.e){M.run(P,5.4,0,1,(f*.052)%1);P[F.cpitch]+=.35}else guard(P,time);break}
 default:guard(P,time)} return spin }
export {F,ss,mix,guard,lerpPose};

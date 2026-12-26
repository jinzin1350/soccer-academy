// The movements of flag football: hold, throw, catch, carry, hand off, snap, dodge, pull a flag, and what the referee shows.
// They play the clips of clips.js and bend them to where the ball or the flag really is. The body looks along +z. Right-handed; mirror() makes the other one.
import {F,ANK,defaultPose} from './rig.js'; import {sample,len} from './clips.js'; import {key,ss,mix,sat,idle,run,lerpPose} from './anim.js';
const {sin,cos,abs,min,max,PI,hypot,sqrt,sign:sgn}=Math,D=PI/180,TAU=PI*2; export {key,ss,mix,sat,idle,run,lerpPose,F,defaultPose};
export function mirror(P){ for(const i of [F.px,F.pyaw,F.proll,F.cyaw,F.croll,F.hyaw,F.rroll])P[i]=-P[i]; const sw=(a,b,n,neg)=>{for(let i=0;i<n;i++){const k=neg.includes(i)?-1:1,t=P[a+i];P[a+i]=P[b+i]*k;P[b+i]=t*k}}; sw(F.L,F.R,7,[0]);sw(F.AL,F.AR,4,[]);sw(F.HL,F.HR,16,[1,4,7]);sw(F.EL,F.ER,3,[0]); return P}
const N3=(x,y,z)=>{const l=hypot(x,y,z)||1;return [x/l,y/l,z/l]},cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const DEF=defaultPose(),T1=defaultPose(),T2=defaultPose(),T3=defaultPose(); const clampx=(v,m)=>max(-m,min(m,v));
const fingers=(P,h,a,b=a,c=.4)=>{P[h+11]=a;P[h+12]=b;P[h+13]=c};
// a hand: wrist p, palm looks n, fingers point f; w: how much
const hand=(P,h,p,n,f,w=1,cu=.35,el=null)=>{const a=P[h];P[h]=mix(a,1,w);const k=a<.01?1:w;const nn=N3(...n),ff=N3(...f);for(let i=0;i<3;i++){P[h+1+i]=mix(P[h+1+i],p[i],k);P[h+4+i]=mix(P[h+4+i],nn[i],k);P[h+7+i]=mix(P[h+7+i],ff[i],k)}const e=h===F.HL?F.EL:F.ER;for(let i=0;i<3;i++)P[e+i]=mix(P[e+i],el?el[i]:0,k);P[h+11]=mix(P[h+11],cu,w);P[h+12]=mix(P[h+12],cu,w);P[h+13]=mix(P[h+13],.35,w)};
// a point that turns with the chest: x left, y up from the waist, z front
const chest=(P,q)=>{const y=P[F.cyaw],p=P[F.cpitch],r=P[F.croll],cr=cos(r),sr=sin(r);let x=q[0]*cr-(q[1]-.95)*sr,b=q[0]*sr+(q[1]-.95)*cr;const z=q[2]*cos(p)+b*sin(p),u=b*cos(p)-q[2]*sin(p);return [P[F.px]+x*cos(y)+z*sin(y),P[F.py]+.95+u,P[F.pz]-x*sin(y)+z*cos(y)]};
const chestV=(P,q)=>{const a=chest(P,[q[0],q[1]+.95,q[2]]),b=chest(P,[0,.95,0]);return [a[0]-b[0],a[1]-b[1],a[2]-b[2]]};
// the ball in a hand: a finger long in front of the wrist, on the palm. The long axis lies across the hand
const inHand=(P,h,s,k=1)=>{const f=N3(P[h+7],P[h+8],P[h+9]),n0=[P[h+4],P[h+5],P[h+6]],d=n0[0]*f[0]+n0[1]*f[1]+n0[2]*f[2],n=N3(n0[0]-f[0]*d,n0[1]-f[1]*d,n0[2]-f[2]*d),b=cross(n,f);const c=[0,1,2].map(i=>P[h+1+i]+f[i]*.090+n[i]*.092);return [...c,b[0]*s*k+n[0]*.15,b[1]*s*k+n[1]*.15,b[2]*s*k+n[2]*.15]};
const lerpBall=(a,b,w)=>{const o=[0,1,2,3,4,5].map(i=>mix(a[i],b[i],w)),l=hypot(o[3],o[4],o[5])||1;o[3]/=l;o[4]/=l;o[5]/=l;return o};
// ---------------------------------------------------------------- the quarterback holds the ball at the chest, both hands on it, left shoulder to the target
const QY=-52*D;
export function hold(P,time,o={}){ const w=o.walk||0;sample(P,'field_ready_outfield',time,true);const b=sin(time*2.2)*.004;P[F.py]=-.055+b;P[F.px]=0;P[F.pz]=0;P[F.pyaw]=QY*.8;P[F.ppitch]=.06;P[F.proll]=0;P[F.cyaw]=QY*.85;P[F.cpitch]=.10;P[F.croll]=0;P[F.hyaw]=0;P[F.hpitch]=.02;
 const st=o.fault==='feet'?0:1;for(const [k,s,x,z,yaw] of [[F.L,1,.04+(1-st)*.06,.20*st,18],[F.R,-1,-.05-(1-st)*.05,-.20*st,68]]){P[k]=x;P[k+1]=ANK;P[k+2]=z;P[k+3]=0;P[k+4]=-s*(s>0?-1:1)*0+(s>0?-yaw*D*.9:yaw*D);P[k+5]=0;P[k+6]=.10} P[F.L+4]=-38*D;P[F.R+4]=62*D;
 const lo=o.fault==='low'?-.30:0,c=chest(P,[-.05,1.11+lo,.285]),X=chestV(P,[1,.18,.10]);/* the long axis: from his right to his left */
 hand(P,F.HR,chest(P,[-.155,1.045+lo,.215]),chestV(P,[.55,.35,.75]),chestV(P,[.25,.80,.45]),1,.55);hand(P,F.HL,chest(P,[.085,1.055+lo,.225]),chestV(P,[-.60,.25,.70]),chestV(P,[-.30,.78,.45]),1,.45);const x=N3(...X);P.bat=null;P.ball=[...c,...x];return P }
// ---------------------------------------------------------------- the pass. t: seconds from letting go (0). -.95 hold ... -.54 the hands part ... 0 ... +.6 thumb to the pocket
export const PASS={start:-.95,end:.62};
export function pass(P,t,o={}){ const f=o.fault||'',q=max(-.95,min(.62,t));sample(P,'throw',max(0,min(1.29,q+.5417)));const r=ss(-.02,.05,q);fingers(P,F.HR,mix(.42,.18,r),mix(.42,.18,r),.35);
 // the ball goes up next to the ear before the arm comes through
 const ear=ss(-.50,-.28,q)*(1-ss(-.17,-.06,q));if(f!=='low'&&ear>0)hand(P,F.HR,chest(P,[-.27,1.40,-.06]),chestV(P,[.35,.05,.95]),chestV(P,[.10,1,-.15]),ear*.85,.42,chestV(P,[-.75,-.35,-.45]));
 // the other elbow tucks in
 const tk=ss(-.12,.08,q);hand(P,F.HL,chest(P,[.16,1.06,.20]),chestV(P,[-1,0,.1]),chestV(P,[-.2,.7,.7]),tk*.8,.7);
 if(f==='elbow'){const w=ss(-.34,-.14,q)*(1-ss(.04,.18,q));P[F.HR+2]-=.30*w;P[F.HR+1]-=.10*w;P[F.HR+3]+=.05*w;P[F.ER+1]-=1.4*w} if(f==='nostep'||f==='feet'){sample(T2,'throw',.12);for(let i=0;i<7;i++){P[F.L+i]=T2[F.L+i];P[F.R+i]=T2[F.R+i]}P[F.pz]=mix(P[F.pz],T2[F.pz],.75);P[F.pyaw]=mix(P[F.pyaw],T2[F.pyaw],.5)} if(f==='follow'&&q>.05){sample(T2,'throw',.5417+.05);const b=P[F.HL];P.set(T2);P[F.HL]=b} if(f==='low'){const w=ss(-.54,-.3,q)*(1-ss(-.10,.02,q));P[F.HR+2]-=.34*w;P[F.HR+1]-=.06*w;P[F.ER+1]-=.9*w} if(f==='back'){const w=ss(-.3,-.05,q);P[F.cpitch]-=.34*w;P[F.pz]-=.14*w;P[F.R+1]+=0}
 const ball=q<=0?inHand(P,F.HR,-1):null,w0=ss(-.62,-.42,q);if(w0<1){hold(T3,o.time||0,{fault:f==='low'?'low':f==='feet'?'feet':''});const hb=T3.ball;lerpPose(P,T3,P,w0);P.ball=lerpBall(hb,ball||hb,w0)}else P.ball=ball; P.bat=null;return P }
// ---------------------------------------------------------------- the ball tucked away: point in the hand, elbow on it, close to the ribs
const TUCK=[-.215,1.075,.115];
export const tucked=P=>{const c=chest(P,TUCK),a=N3(...chestV(P,[.10,.22,1]));return [...c,...a]};
function tuck(P,w=1,o={}){ const lo=o.fault==='loose';if(lo){const c=[-.40,.98,.02];hand(P,F.HR,chest(P,c),chestV(P,[.2,.1,1]),chestV(P,[-.1,-.9,.35]),w,.5);return}hand(P,F.HR,chest(P,[-.185,1.085,.270]),chestV(P,[-.10,-.15,-1]),chestV(P,[.42,.10,-.35]),w,.75,chestV(P,[-.55,-.35,-.75])) }
export function carry(P,time,v,ph,o={}){ runner(P,time,v,ph);tuck(P,1,o);if(o.fault==='loose'){const c=chest(P,[-.40,.88,.10]);P.ball=[...c,0,.1,1]}else P.ball=tucked(P);if(o.fault==='down'){P[F.hpitch]=.62;P[F.cpitch]+=.16}if(o.fault==='guard'){P[F.HL]=1;const q=[.235,.86,.03,-1,0,0,0,-1,.15];for(let i=0;i<9;i++)P[F.HL+1+i]=q[i];P[F.HL+11]=.3;P[F.HL+12]=.3}return P }
export function stand(P,time,o={}){ idle(P,time,1);tuck(P,1,o);P.ball=tucked(P);P.bat=null;return P }
// ---------------------------------------------------------------- running
export function runner(P,time,v,ph){ const a=v<2.6?'walk':'jog',b=v<2.6?'jog':'run_sprint',w=v<2.6?ss(1.4,2.6,v):ss(3,5.6,v);sample(P,a,ph*len(a),true);if(w>0){sample(T1,b,ph*len(b),true);lerpPose(P,P,T1,w)}fingers(P,F.HL,.6);fingers(P,F.HR,.6);P.bat=null;P.ball=null;return P }
// running backwards or sideways with the eyes on the play
export function shuffle(P,time,v,mx,mz,ph){ run(P,min(v,4.2),mx,mz,ph,{low:.55});P[F.cpitch]=.26;P[F.hpitch]=-.02;for(const [a] of [[F.AL],[F.AR]]){P[a]=.75;P[a+1]=.42;P[a+3]=1.25}P.bat=null;P.ball=null;return P }
// plant the outside foot and lean: dir +1 to his left, u 0..1
export function cut(P,dir,u){ const w=sin(PI*sat(u));P[F.proll]+=-dir*.20*w;P[F.croll]+=-dir*.30*w;P[F.py]-=.10*w;P[F.cyaw]+=dir*.30*w;P[F.hyaw]+=dir*.25*w;const o=dir>0?F.R:F.L;P[o]=mix(P[o],-dir*.34,w*.8);P[o+1]=mix(P[o+1],ANK,w);P[o+2]=mix(P[o+2],.05,w*.7);P[o+3]=mix(P[o+3],0,w);return P}
// ---------------------------------------------------------------- the catch. p: where the ball will be (own frame), u: 0 ready, 1 hands there; g: 0 waiting, 0..1 the ball goes home under the arm
export function grab(P,time,p,u,g=0,o={}){ const f=o.fault||'',hi=p[1]>=1.02,y=max(.16,min(1.80,p[1])),lo=1-ss(.45,.85,y),up=ss(1.15,1.45,y);
 if(o.run){runner(P,time,o.run[0],o.run[1])}else{sample(P,'catch_line_drive',.2083*u);if(up>0){sample(T1,'catch_fly',.4167*u);lerpPose(P,P,T1,up)}if(lo>0){sample(T1,'field_grounder',.4583*u);lerpPose(P,P,T1,lo)}}
 if(f==='stiff'&&!o.run){for(const k of [F.L,F.R]){P[k+2]*=.3}P[F.py]=-.004;P[F.cpitch]*=.4}
 const dx=clampx(p[0],.55),dz=p[2]??.42;P[F.px]+=(dx-clampx(dx,.18))*.4*u*(1-g);P[F.hyaw]=mix(P[F.hyaw],clampx(dx*1.1,.6)+(f==='eyes'?1.0:0),u*(1-g));P[F.hpitch]=mix(P[F.hpitch],f==='eyes'?-.10:clampx(-(y-1.45)*.75,.55),u*(1-g*.6));
 const w=u*(1-ss(.15,.9,g)),cl=ss(-.01,.12,g),sp=f==='apart'?.17:.086;
 if(f==='arms'){hand(P,F.HR,[-.16,.98,.30],[.3,.9,-.3],[.55,.10,.75],w,.4);hand(P,F.HL,[.16,1.02,.30],[-.3,.9,-.3],[-.55,.10,.75],w,.4)}
 else if(hi){/* thumbs together: a window to look through */const wr=[dx,y-.055,dz-.085];hand(P,F.HR,[wr[0]-sp,wr[1]-.02,wr[2]],[.30,.05,1],[.22,1,.12],w,mix(.12,.55,cl),[-.8,-.55,-.1]);hand(P,F.HL,[wr[0]+sp,wr[1]-.02,wr[2]],[-.30,.05,1],[-.22,1,.12],w,mix(.12,.55,cl),[.8,-.55,-.1])}
 else{/* little fingers together: a bowl */const wr=[dx,y+.045,dz-.085];hand(P,F.HR,[wr[0]-sp*.95,wr[1],wr[2]],[.28,.30,1],[.20,-1,.30],w,mix(.15,.6,cl),[-.8,-.3,-.5]);hand(P,F.HL,[wr[0]+sp*.95,wr[1],wr[2]],[-.28,.30,1],[-.20,-1,.30],w,mix(.15,.6,cl),[.8,-.3,-.5])}
 const at=[dx,y,dz,1,.1,0];if(g>0){const k=ss(.12,.85,g);if(o.run)runner(T1,time,o.run[0],o.run[1]);else idle(T1,time,1,.25*(1-k));tuck(T1,1);const b=tucked(T1);hand(T1,F.HL,chest(T1,[-.04,1.02,.30]),chestV(T1,[-.7,.1,-.7]),chestV(T1,[-.7,.3,-.2]),1-ss(.75,1,g),.6);lerpPose(P,P,T1,k);P.ball=f==='arms'?lerpBall([0,1.12,.26,1,.1,0],b,k):lerpBall(at,b,k)}else P.ball=null; P.bat=null;return P }
// ---------------------------------------------------------------- the defender. ready: low, wide, hands open
export function ready(P,time,c=1){ sample(P,c>.8?'field_ready_infield':'field_ready_outfield',time,true);fingers(P,F.HL,.2);fingers(P,F.HR,.25);P.bat=null;P.ball=null;return P }
// pull a flag. t: seconds from the grab (0). p: where the flag hangs (own frame)
export function pull(P,t,p,o={}){ const f=o.fault||'',time=o.time||0,u=ss(-.42,-.04,t),g=ss(.03,.30,t);if(o.run)runner(P,time,o.run[0],o.run[1]);else sample(P,'field_ready_infield',time,true);const low=f==='tall'?0:1,y=f==='shirt'?1.10:p[1],x=clampx(p[0],.42),z=min(.62,p[2]);
 P[F.py]-=.02*u*low*(1-g);P[F.cpitch]+=(f==='tall'?.55:-.06)*u*(1-g);P[F.pz]-=(f==='tall'?0:.07)*u*(1-g);P[F.hpitch]=mix(P[F.hpitch],f==='eyes'?-.45:.30,u*(1-g));if(f==='tall'){for(const k of [F.L,F.R]){P[k]*=.55;P[k+2]*=.4;P[k+6]=0}P[F.py]=-.01}
 const cu=ss(-.05,.04,t);if(f==='onehand')hand(P,F.HL,[.30,.95,-.12],[-1,0,0],[.1,-1,.2],u,.5);else hand(P,F.HL,[x+.13,y+.02,z-.10],[-.75,.1,.35],[-.10,-.35,1],u*(1-g),mix(.15,1.1,cu),[.7,-.5,-.3]);
 hand(P,F.HR,[x-.09,y+.03,z-.10],[.75,.1,.35],[.10,-.35,1],u,mix(.15,1.4,cu),[-.7,-.5,-.3]); if(g>0)hand(P,F.HR,[-.26,1.70,.16],[.3,0,1],[0,1,.1],g,1.45,[-.9,-.2,0]); P.flag=t>=0?1:0;P.bat=null;P.ball=null;return P }
// ---------------------------------------------------------------- the hand-off. give: the quarterback holds it out; take: one arm above, one below
export function give(P,time,u,o={}){ hold(P,time);const b=P.ball;const y=mix(P[F.cyaw],.5,u);P[F.cyaw]=y;P[F.pyaw]=mix(P[F.pyaw],.3,u);P[F.hyaw]=mix(0,.6,u);const c=chest(P,[.02,1.0,.52]);hand(P,F.HR,chest(P,[-.09,.98,.40]),chestV(P,[.75,.3,.5]),chestV(P,[.2,.1,1]),u,.5);hand(P,F.HL,chest(P,[.13,.98,.38]),chestV(P,[-.75,.3,.5]),chestV(P,[-.2,.1,1]),u*(1-ss(.6,1,u)),.5);P.ball=lerpBall(b,[...c,1,0,0],u);return P }
export function pocket(P,time,v,ph,u){ runner(P,time,v,ph);hand(P,F.HL,chest(P,[-.10,1.20,.24]),chestV(P,[0,-1,-.1]),chestV(P,[-1,0,.1]),u,.3,chestV(P,[.8,.5,.2]));hand(P,F.HR,chest(P,[.10,.90,.24]),chestV(P,[0,1,-.1]),chestV(P,[1,0,.1]),u,.3,chestV(P,[-.8,-.5,.2]));P.ball=null;return P }
// ---------------------------------------------------------------- the snap: over the ball, one hand on it, back through the legs. t from letting go
export function snap(P,t,time=0){ sample(P,'field_grounder',.40);P[F.py]=max(P[F.py],-.34);P[F.hpitch]=-.25;const u=ss(-.25,0,t),b=t<=0?[mix(0,-.02,u),mix(.12,.46,u),mix(.52,-.10,u)]:null;hand(P,F.HR,[-.06,mix(.24,.42,u),mix(.42,-.02,u)],[.35,-.75,.2],[.3,-.5,mix(.8,-.8,u)],1,.5);hand(P,F.HL,[.20,.52,.22],[0,-1,0],[0,-.3,1],1,.4);const g=ss(.05,.5,t);if(g>0){ready(T1,time);lerpPose(P,P,T1,g)}P.ball=b?[...b,0,.15,1]:null;P.bat=null;return P }
// ---------------------------------------------------------------- the referee. u 0..1
export const SIGNS={touchdown:'Touchdown!',incomplete:'Incomplete pass',first:'First down!',offside:'Offside',guard:'Flag guarding',time:'Time out',dead:'Play over'};
export function sign(P,k,u,time=0){ idle(P,time,1);const s=ss(0,1,u),b=sin(time*7);const H=(l,r,c=.08)=>{hand(P,F.HL,l[0],l[1],l[2],s,c,l[3]);hand(P,F.HR,r[0],r[1],r[2],s,c,r[3])};
 if(k==='touchdown')H([[.22,1.93,.05],[-1,0,.1],[0,1,0],[1,0,0]],[[-.22,1.93,.05],[1,0,.1],[0,1,0],[-1,0,0]]);
 else if(k==='incomplete'){const x=.30+.26*(.5+.5*b);H([[x,1.08,.34],[0,-1,.1],[.55,0,.8]],[[-x,1.08,.34],[0,-1,.1],[-.55,0,.8]])}
 else if(k==='first'){hand(P,F.HR,[-.20,1.30,.52],[1,-.1,0],[0,.05,1],s,.04);P[F.cyaw]=.2*s}
 else if(k==='offside')H([[.215,.93,.05],[-1,.1,-.1],[-.75,-.55,.5],[1,.1,-.5]],[[-.215,.93,.05],[1,.1,-.1],[.75,-.55,.5],[-1,.1,-.5]],.5);
 else if(k==='guard'){const w=.5+.5*b;hand(P,F.HR,[-.24-.10*w,.98-.18*w,.20-.10*w],[.2,-1,.2],[-.3,-.35,.9],s,.1);P[F.croll]=.05*s}
 else if(k==='time'){H([[.03,1.20,.36],[0,-1,.15],[-1,0,.05],[.9,.2,0]],[[-.05,.97,.36],[1,0,0],[0,1,0],[-.8,-.6,0]],.05)}
 else if(k==='dead')hand(P,F.HR,[-.24,1.90,.04],[0,0,1],[0,1,0],s,1.45,[-1,0,0]);
 return P }
export function cheer(P,time){ sample(P,'celebrate',time,true);fingers(P,F.HL,1.2);fingers(P,F.HR,1.2);return P }

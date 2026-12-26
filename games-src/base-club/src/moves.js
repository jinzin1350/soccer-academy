// The baseball movements: how to stand at the plate and swing, how to pitch, throw, field, catch, run and slide.
// They play the clips of clips.js for right-handed players and bend them to where the ball really is; mirror() makes the left-handed one.
// The body looks along +z: that is where the ball comes from for the batter, and where it goes for the thrower.
import {F,ANK,defaultPose} from './rig.js'; import {sample,len} from './clips.js'; import {key,ss,mix,sat,idle,run,lerpPose} from './anim.js';
const {sin,cos,abs,min,max,PI,hypot,sqrt}=Math,D=PI/180,TAU=PI*2; export {key,ss,mix,sat,idle,run,lerpPose,F,defaultPose};
export function mirror(P){ for(const i of [F.px,F.pyaw,F.proll,F.cyaw,F.croll,F.hyaw,F.rroll])P[i]=-P[i]; const sw=(a,b,n,neg)=>{for(let i=0;i<n;i++){const k=neg.includes(i)?-1:1,t=P[a+i];P[a+i]=P[b+i]*k;P[b+i]=t*k}}; sw(F.L,F.R,7,[0]);sw(F.AL,F.AR,4,[]);sw(F.HL,F.HR,16,[1,4,7]); return P}
const N3=(x,y,z)=>{const l=hypot(x,y,z)||1;return [x/l,y/l,z/l]},cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const DEF=defaultPose(); const clampx=(v,m)=>max(-m,min(m,v));
const foot=(P,o,s,q)=>{P[o]=q[0];P[o+1]=q[1];P[o+2]=q[2];P[o+3]=q[4]*D;P[o+4]=s*q[3]*D;P[o+5]=s*(q[5]||0)*D};
const put=(P,h,q)=>{P[h]=1;for(let i=0;i<9;i++)P[h+1+i]=q[i];P[h+10]=q[9]||0;const g=q[10]??.4;P[h+11]=mix(.08,1.50,g);P[h+12]=mix(.10,1.62,g);P[h+13]=mix(.35,.95,g)};
// a hand round the bat. K: the knob, d: where the barrel points, a: how far up the bat, s: 1 left hand, -1 right hand, from: the shoulder
function grip(P,h,s,K,d,a,from){ const c=[K[0]+d[0]*a,K[1]+d[1]*a,K[2]+d[2]*a];let v=[c[0]-from[0],c[1]-from[1],c[2]-from[2]];const k=dot(v,d);let f=N3(v[0]-d[0]*k,v[1]-d[1]*k,v[2]-d[2]*k);const x=cross(f,d),n=[x[0]*s,x[1]*s,x[2]*s];P[h]=1;for(let i=0;i<3;i++){P[h+1+i]=c[i]-f[i]*.070-n[i]*.030;P[h+4+i]=n[i];P[h+7+i]=f[i]}P[h+11]=1.25;P[h+12]=1.5;P[h+13]=.95 }
const shoulder=(P,s,o)=>{const y=P[F.cyaw],p=P[F.cpitch],r=P[F.croll],X=s*.16,Y=.30,cr=cos(r),sr=sin(r);let x=X*cr-Y*sr,yy=X*sr+Y*cr,z=yy*sin(p);yy*=cos(p);o[0]=P[F.px]+x*cos(y)+z*sin(y);o[1]=P[F.py]+.86+yy;o[2]=P[F.pz]-x*sin(y)+z*cos(y);return o},SH=[0,0,0];
const ballIn=(P,h,s)=>{const f=[P[h+7],P[h+8],P[h+9]],n=[P[h+4],P[h+5],P[h+6]],lf=hypot(...f)||1,k=(n[0]*f[0]+n[1]*f[1]+n[2]*f[2])/lf/lf,m=N3(n[0]-f[0]*k,n[1]-f[1]*k,n[2]-f[2]*k);return [P[h+1]+f[0]/lf*.105+m[0]*.055,P[h+2]+f[1]/lf*.105+m[1]*.055,P[h+3]+f[2]/lf*.105+m[2]*.055]};
const T1=defaultPose(),T2=defaultPose(),BT=[0,0,0,0,0,0],BT2=[0,0,0,0,0,0]; const fingers=(P,h,a,b=a,c=.4)=>{P[h+11]=a;P[h+12]=b;P[h+13]=c};
// the pocket of the glove, and moving both hands so that the pocket comes to p
const pocket=P=>{const f=N3(P[F.HL+7],P[F.HL+8],P[F.HL+9]),n=N3(P[F.HL+4],P[F.HL+5],P[F.HL+6]);return [0,1,2].map(i=>P[F.HL+1+i]+f[i]*.115+n[i]*.055)};
const reach=(P,p,w,m=.34,two=1)=>{const q=pocket(P),d=[0,1,2].map(i=>clampx(p[i]-q[i],m)*w);P[F.px]+=d[0]*.35;for(let i=0;i<3;i++){P[F.HL+1+i]+=d[i];P[F.HR+1+i]+=d[i]*two}};
// the other hand next to the glove, ready to close it
const two=(P,w)=>{const q=pocket(P),f=N3(P[F.HL+7],P[F.HL+8],P[F.HL+9]),n=N3(P[F.HL+4],P[F.HL+5],P[F.HL+6]),b=cross(n,f);if(b[0]>0)for(let i=0;i<3;i++)b[i]*=-1;for(let i=0;i<3;i++){P[F.HR+1+i]=mix(P[F.HR+1+i],q[i]-f[i]*.10+b[i]*.13+n[i]*.02,w);P[F.HR+4+i]=mix(P[F.HR+4+i],n[i]*.5-b[i]*.9,w);P[F.HR+7+i]=mix(P[F.HR+7+i],f[i]-b[i]*.3+n[i]*.2,w)}};
// ---------------------------------------------------------------- the swing. t: seconds from the ball meeting the bat (0)
export const SWING={load:-.62,step:-.34,go:-.15,end:.45}; const HIT=.9167;
export function swing(P,t,o={}){ const f=o.fault||'',q=max(-HIT,min(.45,t)),w0=ss(-.90,-.62,t);sample(P,'swing',q+HIT,false,BT);if(w0<1){sample(T1,'batting_stance',o.time||0,true,BT2);lerpPose(P,T1,P,w0);for(let i=0;i<6;i++)BT[i]=mix(BT2[i],BT[i],w0)}
 const w=ss(-.16,-.01,q)*(1-ss(.04,.22,q)),up=((o.y??SY)-SY)*w,out=((o.x??.62)-.62)*w;
 if(f==='nostep'){sample(T2,'batting_stance',0);for(let i=0;i<7;i++)P[F.L+i]=T2[F.L+i];P[F.pz]=mix(P[F.pz],T2[F.pz],.6)} if(f==='squish'){sample(T2,'batting_stance',0);for(let i=0;i<7;i++)P[F.R+i]=T2[F.R+i];P[F.pyaw]=mix(P[F.pyaw],-84*D,.75)} if(f==='eyes'){P[F.hyaw]=mix(P[F.hyaw],24*D,ss(-.3,-.05,q));P[F.hpitch]=mix(P[F.hpitch],-14*D,ss(-.3,-.05,q))} if(f==='straight'){P[F.py]=mix(P[F.py],-.005,1);P[F.ppitch]*=.2;P[F.cpitch]*=.4}
 P[F.py]+=min(0,up)*.22;P[F.cpitch]+=-up*.42;P[F.px]+=-out*.22; const K=[BT[0]-out*.75,BT[1]+up*.42,BT[2]],d=N3(BT[3],BT[4]+up*.95,BT[5]); if(f==='drop'){K[1]-=.30*(1-ss(-.1,.05,q));d[2]-=.5*(1-ss(-.1,.05,q))} if(f==='low'){K[1]-=.16;K[2]+=.14}
 const D2=N3(...d);grip(P,F.HL,1,K,D2,.062,shoulder(P,1,SH));grip(P,F.HR,-1,K,D2,.148,shoulder(P,-1,SH));if(f==='onehand'&&q>-.05){const k=ss(-.05,.1,q);P[F.HR]=1-k;P[F.AR]=.5;P[F.AR+3]=.6} P.bat=[K[0],K[1],K[2],D2[0],D2[1],D2[2]];P.ball=null; return P }
export const SY=1.125; // where the barrel meets the ball in the clip
// bunt: square round, the top hand slides up the bat, the bat still and flat
export function bunt(P,u,o={}){ swing(P,-1,o);const A=bunt.a=bunt.a||defaultPose();A.set(P);const K0=P.bat.slice();P.set(DEF);P[F.py]=-.12;P[F.px]=-.02;P[F.pyaw]=-22*D;P[F.cyaw]=-14*D;P[F.ppitch]=.25;P[F.cpitch]=.34;P[F.hyaw]=0;P[F.hpitch]=.06;foot(P,F.L,1,[.10,ANK,.24,-30,0,0]);foot(P,F.R,-1,[-.06,ANK+.03,-.22,-34,20,0]);P[F.L+6]=.1;P[F.R+6]=.3;lerpPose(P,A,P,u);const y=o.y??.86,K=[mix(K0[0],.10,u),mix(K0[1],y-.04,u),mix(K0[2],.36,u)],d=N3(mix(K0[3],-.97,u),mix(K0[4],.16,u),mix(K0[5],.06,u));grip(P,F.HL,1,K,d,.062,shoulder(P,1,SH));grip(P,F.HR,-1,K,d,mix(.148,.40,u),shoulder(P,-1,SH));P[F.HR+11]=mix(1.25,.9,u);P.bat=[...K,...d];return P }
// the batter takes it easy between two pitches
export const batReady=(P,time,o={})=>swing(P,-1.1,{time,...o});
// ---------------------------------------------------------------- the pitch. t: seconds from letting the ball go (0)
export const PITCH={start:-1.42,lift:-.86,land:-.14,end:.75,stride:.92}; const PK=[[-1.42,0],[-1.0,.10],[-.70,.21],[-.40,.333],[-.14,.4583],[0,.5833],[.75,1.3333]];
export function pitch(P,t,o={}){ const f=o.fault||'',q=max(-1.42,min(.75,t)),c=q>-.14?q<0?.4583+(q+.14)*.893:.5833+q:key(PK,q);sample(P,'pitch_overhand_windup',c);const w0=ss(-1.42,-1.2,q);if(w0<1&&o.time!==undefined){P[F.py]+=.004*sin(o.time*2.1);P[F.cpitch]+=.01*sin(o.time*2.1)}
 if(f==='balance'){const w=ss(-1.2,-.86,q)*(1-ss(-.4,-.2,q));P[F.cpitch]-=.35*w;P[F.croll]+=.25*w;P[F.pz]-=.05*w} if(f==='short'){const w=ss(-.7,-.2,q);P[F.L+2]=mix(P[F.L+2],.42,w);P[F.pz]*=1-.45*w;for(const h of [F.HL,F.HR])P[h+3]-=.30*w;P[F.py]+=.05*w} if(f==='elbow'){const w=ss(-.26,-.12,q)*(1-ss(.02,.14,q));P[F.HR+2]-=.34*w;P[F.HR+1]-=.05*w;P[F.ER+1]-=1.2*w} if(f==='follow'&&q>0){sample(T2,'pitch_overhand_windup',.5833+.05*ss(0,.15,q));P.set(T2)} if(f==='away'){const w=ss(-.3,-.1,q);P[F.L]+=.30*w;P[F.L+4]+=.6*w}
 fingers(P,F.HL,.3);const r=ss(-.02,.05,q);fingers(P,F.HR,mix(.55,.15,r),mix(.55,.15,r)); P.ball=t<=0?ballIn(P,F.HR,-1):null; return P }
// ---------------------------------------------------------------- a throw on the field: the same arm, a small quick step. t from letting go
export const THROW={start:-.54,end:.55};
export function toss(P,t,o={}){ sample(P,'throw',max(0,min(1.29,t+.5417)));fingers(P,F.HL,.3);const r=ss(-.02,.05,t);fingers(P,F.HR,mix(.55,.15,r),mix(.55,.15,r));P.ball=t<=0?ballIn(P,F.HR,-1):null;return P }
// ---------------------------------------------------------------- in the field
export function ready(P,time,c=1){ sample(P,c>.8?'field_ready_infield':'field_ready_outfield',time,true);fingers(P,F.HL,.2);fingers(P,F.HR,.25);return P }
// a grounder: bottom down, glove open on the ground, out in front. u: 0 ready, 1 down there; g: 0 waiting, 1 the ball is home at the belt
export function grounder(P,time,p,u,g=0,o={}){ const f=o.fault||'';sample(P,'field_grounder',g>0?.4583+.34*g:.4583*u);reach(P,[p[0],max(.06,p[1]),p[2]??.5],u*(1-g),.34,f==='onehand'?0:1);const w=u*(1-g);P[F.hpitch]=mix(P[F.hpitch],.42,w);if(f!=='onehand')two(P,.8*u*(1-g*.5));
 if(f==='bend'){P[F.py]=mix(P[F.py],-.10,w);P[F.cpitch]=mix(P[F.cpitch],1.45,w);P[F.L+6]=P[F.R+6]=.1} if(f==='head')P[F.hpitch]=mix(P[F.hpitch],-.6,w); if(f==='late')for(const h of [F.HL,F.HR]){P[h+2]+=.24*w;P[h+3]-=.12*w} if(f==='onehand'){P[F.HR]=1-u;P[F.AR]=-.3;P[F.AR+3]=.8;P[F.AR+1]=.4} fingers(P,F.HL,.2);fingers(P,F.HR,.25);P.ball=g>0?pocket(P):null;return P }
// a ball in the air (or a throw): glove up, two hands. p own frame; g: 0 reaching, 1 home at the chest
export function fly(P,time,p,u,g=0,o={}){ const f=o.fault||'',hi=ss(.95,1.30,p[1]),lo=1-ss(.45,.80,p[1]); sample(P,'catch_fly',g>0?.4167+.26*g:.4167*u);if(hi<1){sample(T1,'catch_line_drive',g>0?.2083+.25*g:.2083*u);lerpPose(P,T1,P,hi)}if(lo>0){sample(T1,'field_grounder',g>0?.4583+.34*g:.4583*u);lerpPose(P,P,T1,lo)}
 if(f==='basket'){for(const [h,x] of [[F.HL,.10],[F.HR,-.12]]){P[h+1]=mix(P[h+1],x,u);P[h+2]=mix(P[h+2],.86,u);P[h+3]=mix(P[h+3],.36,u);P[h+4]=0;P[h+5]=1;P[h+6]=.1;P[h+7]=-Math.sign(x)*.3;P[h+8]=0;P[h+9]=1}for(let i=0;i<6;i++)P[F.EL+i]*=1-u}else reach(P,[p[0],min(1.62,p[1]),p[2]??.4],u*(1-g),.40,f==='onehand'?0:1); if(f!=='onehand'&&f!=='basket')two(P,.75*u);if(f==='shut')P[F.hpitch]=mix(P[F.hpitch],.40,u); if(f==='onehand'){P[F.HR]=1-u;P[F.AR]=.1;P[F.AR+3]=.3;P[F.AR+1]=.2} fingers(P,F.HL,.2);fingers(P,F.HR,.2);P.ball=g>0?pocket(P):null;return P }
// first base: a foot on the bag, a long step to the throw
export function stretch(P,time,p,u,g=0){ sample(P,'catch_stretch',g>0?.3333+.2*g:.3333*u);reach(P,p,u*(1-g),.34,.2);fingers(P,F.HL,.2);fingers(P,F.HR,.3);P.ball=g>0?pocket(P):null;return P }
// the catcher sits behind the plate
export function squat(P,time,p,g=0){ sample(P,'catcher_crouch',time,true);if(p)reach(P,[clampx(p[0],.42),max(.14,min(1.15,p[1])),p[2]??.5],1,.5,0);fingers(P,F.HL,.2);fingers(P,F.HR,1);return P }
// ---------------------------------------------------------------- on the bases
export function runner(P,time,v,ph){ const a=v<2.6?'walk':'jog',b=v<2.6?'jog':'run_sprint',w=v<2.6?ss(1.4,2.6,v):ss(3,5.6,v);sample(P,a,ph*len(a),true);if(w>0){sample(T1,b,ph*len(b),true);lerpPose(P,P,T1,w)}fingers(P,F.HL,.6);fingers(P,F.HR,.6);P.bat=null;P.ball=null;return P }
export const lead=(P,time)=>{sample(P,'field_ready_outfield',time,true);fingers(P,F.HL,.4);fingers(P,F.HR,.4);return P};
// slide, feet first: one leg folded under, the other out to the bag. t: seconds since he went down
export function slide(P,t,o={}){ if(t<.78)sample(P,'slide_feet',.10+t*1.15);else{sample(P,'pop_up',(t-.78)*1.7);const w=ss(.78,.92,t);if(w<1){sample(T1,'slide_feet',1.0);lerpPose(P,T1,P,w)}}P.bat=null;P.ball=null;return P }
// ---------------------------------------------------------------- the umpire. u 0..1
export const SIGNS={strike:'Strike!',ball:'Ball',out:'Out!',safe:'Safe!',fair:'Fair ball',foul:'Foul ball',time:'Time!',homer:'Home run!'};
const SG={strike:['ump_strike',.3333],ball:['ump_ball',.25],out:['ump_out',.375],safe:['ump_safe',.375],fair:['ump_fair',.25],foul:['ump_foul',.2917],time:['ump_time',.25],homer:['ump_homerun',.25]};
export function sign(P,k,u,time=0){ const [n,q]=SG[k];sample(P,n,k==='homer'&&u>=1?.25+(time%.83):q*u);const fist=k==='strike'||k==='out'||k==='homer';fingers(P,F.HR,fist?1.4:.05,fist?1.5:.05,fist?.9:.1);fingers(P,F.HL,k==='safe'||k==='foul'||k==='time'?.05:.5);return P }
export const umpIdle=(P,time)=>sample(P,'ump_ready',time,true);
// clap, wave, cheer
export function cheer(P,time){ sample(P,'celebrate',time,true);fingers(P,F.HL,1.2);fingers(P,F.HR,1.2);return P }

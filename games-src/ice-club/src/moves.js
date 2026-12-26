// The movements of ice hockey: skate, stop, turn, handle the puck, pass, shoot, poke, save, and what the referee shows.
// The body looks along +z, +x is his left. A right shot: the left hand holds the top of the stick, the right hand the middle, the blade is on the right. mirror() makes a left shot.
import {F,ANK,defaultPose} from './rig.js'; import {sample} from './clips.js'; import {key,ss,mix,sat,idle as stand0,lerpPose} from './anim.js';
const {sin,cos,abs,min,max,PI,hypot,sqrt,atan2}=Math,D=PI/180,TAU=PI*2; export {key,ss,mix,sat,lerpPose,F,defaultPose};
export const LEN=1.24;              // from the end of the stick to the heel of the blade
export function mirror(P){ for(const i of [F.px,F.pyaw,F.proll,F.cyaw,F.croll,F.hyaw,F.rroll])P[i]=-P[i]; const sw=(a,b,n,neg)=>{for(let i=0;i<n;i++){const k=neg.includes(i)?-1:1,t=P[a+i];P[a+i]=P[b+i]*k;P[b+i]=t*k}}; sw(F.L,F.R,7,[0]);sw(F.AL,F.AR,4,[]);sw(F.HL,F.HR,16,[1,4,7]);sw(F.EL,F.ER,3,[0]);if(P.sk)P.sk={...P.sk,mir:!P.sk.mir}; return P}
const N3=(x,y,z)=>{const l=hypot(x,y,z)||1;return [x/l,y/l,z/l]},cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],lp=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)];
const T1=defaultPose(),T2=defaultPose(); const keys3=(k,t)=>[0,1,2].map(i=>key(k.map(q=>[q[0],q[1][i]]),t)); const clampx=(v,m)=>max(-m,min(m,v));
const hand=(P,h,p,n,f,w=1,cu=.35,el=null)=>{const a=P[h];P[h]=mix(a,1,w);const k=a<.01?1:w;const nn=N3(...n),ff=N3(...f);for(let i=0;i<3;i++){P[h+1+i]=mix(P[h+1+i],p[i],k);P[h+4+i]=mix(P[h+4+i],nn[i],k);P[h+7+i]=mix(P[h+7+i],ff[i],k)}const e=h===F.HL?F.EL:F.ER;for(let i=0;i<3;i++)P[e+i]=mix(P[e+i],el?el[i]:0,k);P[h+11]=mix(P[h+11],cu,w);P[h+12]=mix(P[h+12],cu,w);P[h+13]=mix(P[h+13],.35,w)};
export const chest=(P,q)=>{const y=P[F.cyaw],p=P[F.cpitch],r=P[F.croll],cr=cos(r),sr=sin(r);let x=q[0]*cr-(q[1]-.95)*sr,b=q[0]*sr+(q[1]-.95)*cr;const z=q[2]*cos(p)+b*sin(p),u=b*cos(p)-q[2]*sin(p);return [P[F.px]+x*cos(y)+z*sin(y),P[F.py]+.95+u,P[F.pz]-x*sin(y)+z*cos(y)]};
const chestV=(P,q)=>sub(chest(P,[q[0],q[1]+.95,q[2]]),chest(P,[0,.95,0]));
// a fist on the shaft at point c. d: down the shaft; g: the side the forehand looks to; k +1 right hand, -1 left
const GA=.066,GN=.036; const ORT=(v,d)=>{const q=dot(v,d);return N3(v[0]-d[0]*q,v[1]-d[1]*q,v[2]-d[2]*q)};
function fist(P,h,c,d,g,el=null,w=1){ const right=h===F.HR,f0=cross(g,d),sh=chest(P,[right?-.17:.17,1.16,0]),f1=ORT(sub(c,sh),d),f=ORT(lp(f0,f1,.62),d),n=right?cross(d,f):cross(f,d); hand(P,h,[c[0]-f[0]*GA-n[0]*GN,c[1]-f[1]*GA-n[1]*GN,c[2]-f[2]*GA-n[2]*GN],n,f,w,1,el) }
// both hands on the stick. T: about where the top hand is, H: the heel of the blade. low: how far down the lower hand is
export function hold(P,T,H,o={}){ const d=N3(...sub(H,T)),top=[0,1,2].map(i=>H[i]-d[i]*(LEN-.055)),h=hypot(d[0],d[2])||1,g=[d[2]/h,0,-d[0]/h],sr=chest(P,[-.168,1.165,0]);let lo=o.low??.40;/* the lower hand only as far down as the arm can reach */for(;lo>.20;lo-=.02){const q=[0,1,2].map(i=>top[i]+d[i]*lo);if(hypot(...sub(q,sr))<.445)break} fist(P,F.HL,top,d,g,o.elL||null); if(!o.one)fist(P,F.HR,[0,1,2].map(i=>top[i]+d[i]*lo),d,g,o.elR||null); P.sk={one:o.one?'L':'',roll:o.roll||0,yaw:o.yaw||0}; P.heel=[...H]; P.toe=[d[0]/h,0,d[2]/h]; P.face=g; return P }
// where the puck lies when it touches the blade: side +1 forehand, -1 backhand, u along the blade
export const onBlade=(P,side=1,u=.13)=>{const H=P.heel,t=P.toe,g=P.face;return [H[0]+t[0]*u+g[0]*side*.062,0,H[2]+t[2]*u+g[2]*side*.062]};
// ---------------------------------------------------------------- legs
const foot=(P,o,k,x,y,z,yaw=0,down=0,ky=.15,roll=0)=>{P[o]=k*x;P[o+1]=ANK+y;P[o+2]=z;P[o+3]=down;P[o+4]=yaw;P[o+5]=roll;P[o+6]=ky};
// low and ready: c 0 tall .. 1 deep
export function body(P,time,c=.7){ P.set(defaultPose());const b=sin(time*2.3)*.005;P[F.py]=-.05-.13*c+b;P[F.pz]=-.05*c;P[F.ppitch]=.12+.26*c;P[F.cpitch]=.18+.40*c;P[F.hpitch]=.02;for(const [o,k] of [[F.L,1],[F.R,-1]])foot(P,o,k,.125+.055*c,0,.02,.13,0,.18);P.ball=null;P.sk=null;return P }
const RT=[.15,.86,.34],RH=[-.30,0,.86];
export function ready(P,time,c=.7,o={}){ body(P,time,c);const m=sin(time*1.7)*.015;return hold(P,[RT[0],RT[1]-.05*c+P[F.py]*.4,RT[2]+.05*c],[RH[0]+m,0,RH[2]+.04],o) }
export function idle(P,time){ body(P,time,.10);P[F.cpitch]=.10;P[F.ppitch]=.04;return hold(P,[.16,.90,.26],[-.30,0,.72]) }
// one skate through its stroke, u 0..1: down under the hip, glide, push out and back, come home low
function stroke(P,o,k,u,a){ const x=key([[0,.055],[.30,.085],[.50,.17],[.70,.17+.24*a],[.80,.17+.27*a],[.92,.14],[1,.055]],u),z=key([[0,.12],[.30,.09],[.50,-.04],[.70,-.10-.24*a],[.80,-.12-.33*a],[.92,-.10],[1,.12]],u),y=key([[0,0],[.70,0],[.80,.055*a+.01],[.92,.045*a+.012],[1,0]],u),yaw=key([[0,.06],[.35,.12],[.55,.45*a+.1],[.72,.72*a+.1],[.86,.45*a],[1,.06]],u),dn=key([[0,0],[.60,0],[.72,.34*a],[.82,.62*a],[.93,.15*a],[1,0]],u);foot(P,o,k,x,y,z,yaw,dn,.10+.55*yaw,-.10*ss(.45,.72,u)*(1-ss(.76,.9,u))) }
// forward skating. ph: one whole cycle left + right
export function legs(P,time,v,ph,o={}){ const a=ss(.6,5,v),A=mix(.35,1,a)*(o.fault==='short'?.22:1),w=ph*TAU;body(P,time,mix(.55,.95,a));if(o.fault==='tall'){P[F.py]=-.04;P[F.ppitch]=.06;P[F.cpitch]=.14}if(o.fault==='eyes')P[F.hpitch]=.72;
 // the left skate lands at ph 0, the right one half a cycle later: the weight is over the one that glides
 stroke(P,F.L,1,(ph+.02)%1,A);stroke(P,F.R,-1,(ph+.52)%1,A);const s=sin(w+.35);P[F.px]=.075*A*s;P[F.proll]=-.05*A*s;P[F.croll]=.07*A*s;P[F.pyaw]=-.10*A*cos(w+.2);P[F.py]-=.018*A*(1-cos(2*w+.7))*.5;for(const k of [F.L,F.R])P[k]-=0;P[F.pz]-=.02;return s }
export function skate(P,time,v,ph,o={}){ const s=legs(P,time,v,ph,o),a=ss(1.5,5,v),m=o.hand??0; // the stick moves a little with the strokes
 if(o.one){hold(P,[.17-.03*s,.80,.44+.04*s],[-.02-.05*s,0,1.36],{one:1});/* the free arm swings */P[F.AR]=.25-.75*s*a;P[F.AR+1]=.38;P[F.AR+3]=.95+.35*s;return P}
 hold(P,[.15-.02*s,.83+P[F.py]*.35,.40],[-.30-.05*s+m,o.fault==='up'?.42:0,.92+.02*cos(ph*TAU*2)],o);return P }
// gliding on both skates; lean +1 into a turn to his left
export function glide(P,time,v,lean=0,o={}){ body(P,time,.85);P[F.croll]=-.10*lean;P[F.proll]=-.22*lean;P[F.px]=.12*lean;P[F.py]-=.03*abs(lean);const f=o.tight?1:0;foot(P,F.L,1,.15,0,.02+.10*lean*(.5+f*.6),.05-.1*lean*f,0,.15,.22*lean);foot(P,F.R,-1,.15,0,.02-.10*lean*(.5+f*.6),.05+.1*lean*f,0,.15,-.22*lean);P[F.hyaw]=.35*lean;P[F.cyaw]=.25*lean*(1+f);return hold(P,[.15,.80,.40],[-.30+.18*lean,0,.92],o) }
// crossover to a side: dir +1 left. The outer skate steps over the inner one
export function cross_(P,time,v,ph,dir,o={}){ body(P,time,.95);const u=ph%1,w=u*TAU,lean=dir;P[F.proll]=-.26*lean;P[F.croll]=-.12*lean;P[F.px]=.13*lean;P[F.hyaw]=.45*lean;P[F.cyaw]=.35*lean;const over=ss(.05,.45,u)*(1-ss(.60,.95,u)),lift=sin(PI*sat((u-.05)/.45)),under=ss(.45,.75,u)*(1-ss(.85,1,u)),O=dir>0?F.R:F.L,I=dir>0?F.L:F.R,k=dir>0?-1:1;
 foot(P,O,k,mix(.22,-.20,over),.09*lift,mix(-.06,.20,over),mix(.25,-.05,over),0,.12,-.24);foot(P,I,-k,mix(.10,-.14,under)+.0,.05*sin(PI*sat((u-.62)/.36)),mix(.05,-.30,under),.08,.35*under,.12,.24);return hold(P,[.15,.80,.40],[-.26+.16*lean,0,.94],o) }
// backwards: the skates draw a C, one after the other
export function back(P,time,v,ph,o={}){ body(P,time,.95);const w=ph*TAU;P[F.cpitch]-=.10;P[F.hpitch]=-.04;for(const [f,k,q] of [[F.L,1,0],[F.R,-1,PI]]){const c=cos(w+q),s=sin(w+q),out=max(0,s);foot(P,f,k,.13+.20*out,0,.06+.16*c*(s>0?1:.5),-.15+.55*out*(c>0?1:-.6),0,.18)}P[F.px]=-.05*sin(w);P[F.pyaw]=.05*sin(w);const one=o.one!==0;return one?hold(P,[.14,.80,.46],[-.12+.03*sin(time*3),0,1.42],{one:1}):hold(P,[.15,.80,.40],[-.26,0,.94],o) }
// the hockey stop: both skates across, weight back. u 0..1, dir: which way the toes turn
export function stop(P,time,u,dir=1,o={}){ const w=ss(0,.35,u),b=1-ss(.75,1,u);body(P,time,.9);const q=w*(.55+.45*b);P[F.pyaw]=dir*1.05*q;P[F.cyaw]=dir*.45*q;P[F.cpitch]=mix(P[F.cpitch],.28,q);P[F.ppitch]=mix(P[F.ppitch],.05,q);P[F.pz]-=.12*q*b;P[F.py]-=.08*q*b;P[F.hyaw]=0;const y=dir*1.35*q;foot(P,F.L,1,.13-.0*q,0,.10*q*(dir>0?1:-1)*0+.17*q,y,0,y*.6,0);foot(P,F.R,-1,.13,0,.02+.02*q,-y,0,-y*.6,0);P[F.L+5]=-.30*q*b*dir*0;return hold(P,[.17,.82,.36],[-.34,0,.86],o) }
// ---------------------------------------------------------------- the puck
// handling it in front. s: -1 far right (forehand) .. +1 far left (backhand); r: which way the wrists roll now
export function handle(P,time,s,r=0,o={}){ if(o.skate)legs(P,time,o.skate[0],o.skate[1],o);else body(P,time,.85);const f=o.fault||'';P[F.cyaw]=.10*s;P[F.px]+=.03*s;P[F.hpitch]=f==='eyes'?.62:.06;const z=o.z??.98;P[F.cpitch]+=.06;return hold(P,[.14-.10*s,.80+P[F.py]*.35,.40],[-.29+s*.32,0,z+.13*s-.05*(s<0?-s:0)],{roll:-r*.42-s*.10,low:f==='wide'?.62:.40,...o}) }
// forehand: pass (pow 0) or wrist shot (pow 1). t: seconds, 0 = the puck leaves the blade. h: how high the blade ends
export const SHOT={start:-.62,end:.55};
export function sweep(P,t,o={}){ const p=o.pow||0,f=o.fault||'',time=o.time||0,q=max(-.62,min(.55,t)),S=mix(.72,1,p),w=ss(-.60,-.05,q),e=ss(.0,.28,q),r=ss(-.62,-.45,q)*(1-ss(.30,.55,q)); body(P,time,.80+.15*p);
 // side on: the left shoulder looks at the target, the weight goes from the back skate to the front one
 const yaw=mix(-1.05,-.35,w)*mix(.75,1,p),ft=f==='flat'?0:1;P[F.pyaw]=yaw*.85*r*ft;P[F.cyaw]=(yaw*1.0+.35*e)*r*ft;P[F.hyaw]=0;P[F.croll]=.10*(1-w)*r;P[F.cpitch]=mix(.46,.52,w);P[F.pz]=mix(-.20,.10,w)*S*r*ft;P[F.px]=-.03*r;P[F.py]-=.03*p*w;
 foot(P,F.L,1,.10,0,mix(.05,.26,r),-.45*r,0,.05-.2*r);foot(P,F.R,-1,.12,.0+.05*e*p*r,mix(0,-.24,r)-.06*e*p*r,1.0*r*(1-.3*e),.55*e*p*r,.45*r);
 const H=keys3([[-.62,RH],[-.42,[-.70,0,-.10-.26*p]],[-.22,[-.82,0,.02]],[0,[-.70,.012,.50]],[.10,[-.52,.04+.16*p,.86]],[.26,[-.22,(o.h??.12)*(.6+.6*p),1.12]],[.55,RH]],q),T=keys3([[-.62,RT],[-.42,[-.02,.84,.22]],[-.22,[.04,.86,.24]],[0,[.13,.84,.24]],[.12,[.12,.80,.26]],[.28,[.08,.80,.32]],[.55,RT]],q); if(f==='follow'&&q>.02){const k=ss(.02,.12,q);H[0]=mix(H[0],-.66,k);H[1]=0;H[2]=mix(H[2],.56,k)} if(f==='stiff'){P[F.py]=-.02;P[F.ppitch]=.05;P[F.cpitch]=.22} if(f==='eyes')P[F.hpitch]=.75;
 return hold(P,T,H,{low:.40+.08*p*r,roll:-.45*ss(-.45,-.25,q)*(1-ss(-.08,.02,q))+.55*ss(-.02,.10,q)*(1-ss(.35,.55,q))}) }
// backhand: the same on the other side
export function backhand(P,t,o={}){ const p=o.pow||0,time=o.time||0,q=max(-.55,min(.50,t)),w=ss(-.50,-.05,q),e=ss(0,.26,q),r=ss(-.55,-.38,q)*(1-ss(.28,.50,q));body(P,time,.85);P[F.pyaw]=mix(.85,.25,w)*.8*r;P[F.cyaw]=mix(1.0,.10,w)*r;P[F.hyaw]=0;P[F.pz]=mix(-.14,.08,w)*r;foot(P,F.L,1,.12,0,mix(.02,-.20,r),.9*r,.4*e*p*r,.4*r);foot(P,F.R,-1,.10,0,mix(.02,.24,r),-.35*r,0,-.1*r);
 const H=keys3([[-.55,RH],[-.36,[.50,0,-.02]],[-.18,[.66,0,.12]],[0,[.58,.012,.56]],[.10,[.42,.05+.12*p,.86]],[.24,[.14,(o.h??.14)*(.7+.6*p),1.10]],[.50,RH]],q),T=keys3([[-.55,RT],[-.36,[-.16,.86,.30]],[-.18,[-.16,.88,.32]],[0,[-.12,.88,.34]],[.24,[-.02,.82,.36]],[.50,RT]],q);return hold(P,T,H,{low:.38,roll:.4*ss(-.4,-.2,q)*(1-ss(-.06,.04,q))-.4*ss(0,.1,q)*(1-ss(.3,.5,q))}) }
// taking a pass: the blade waits at x, then gives with the puck. u 0..1 ready, g 0..1 after it came
export function receive(P,time,x,u,g=0,o={}){ if(o.skate)legs(P,time,o.skate[0],o.skate[1]);else body(P,time,.8);const soft=o.fault==='stiff'?0:1,b=sin(PI*sat(g*1.1))*soft,X=clampx(x,.62);P[F.hyaw]=-.10;if(o.fault==='eyes'){P[F.hyaw]=.75;P[F.hpitch]=-.10}if(o.fault==='tall'){P[F.py]=-.03;P[F.ppitch]=.05;P[F.cpitch]=.16}P[F.cyaw]=.12*X*u;return hold(P,[.14-.12*X*u,.84+P[F.py]*.35,.40],[mix(-.30,X-.10,u),o.fault==='up'?.20*u:0,mix(.86,1.0,u)-.26*b],{roll:-.35*u}) }
// one hand, one long reach
export function poke(P,t,o={}){ const u=ss(-.16,0,t)*(1-ss(.10,.38,t)),x=o.x||0,time=o.time||0;if(o.back)back(P,time,3,o.back[1]);else ready(P,time,.9);const T=lp([.14,.80,.46],chest(P,[.10,1.02,.60]),u),H=lp([-.12,0,1.42],[x,0,o.short?1.55:1.90],u);if(o.fault==='tall'){P[F.py]=-.05;P[F.ppitch]=.05;P[F.cpitch]=.12}if(o.fault==='puck')P[F.hpitch]=.6;P[F.cpitch]+=.10*u;P[F.cyaw]+=-.35*u;P[F.pz]+=.10*u;P[F.L+2]+=.10*u;return hold(P,[T[0],T[1]-.02*u,T[2]+.02*u],H,{one:1}) }
// face-off: low, wide, stick on the dot
export function faceoff(P,time,u=0){ body(P,time,1);P[F.py]-=.05;P[F.cpitch]+=.22;P[F.hpitch]=.12;foot(P,F.L,1,.25,0,-.02,.2,0,.25);foot(P,F.R,-1,.25,0,-.02,.2,0,.25);const k=ss(0,.35,u);return hold(P,[.18,.62,.36],[mix(-.02,-.26,k),0,mix(.90,.42,k)],{low:.62,roll:.3*k}) }
// ---------------------------------------------------------------- the goalie: the stick in the right hand (blocker), the left hand is the catching glove
const GR=[-.40,.62,.34],GH=[.03,0,.50];
function gstick(P,R,H){ const d=N3(...sub(H,R)),h=hypot(d[0],d[2])||1,g=[d[2]/h,0,-d[0]/h];const f=ORT([0,-.35,1],d),n=ORT([.9,.1,.35],d);const nn=ORT(n,f);hand(P,F.HR,[R[0]-f[0]*GA,R[1]-f[1]*GA,R[2]-f[2]*GA],nn,f,1,1,[-.8,-.3,-.4]);P.sk={one:'R',goalie:1,roll:0,yaw:0};P.heel=[...H];P.toe=[d[0]/h,0,d[2]/h];P.face=g }
const mitt=(P,p,w=1,up=.8)=>hand(P,F.HL,p,[.12,.05,1],[.35,up,.15],w,.3,[.8,-.5,-.3]);
export function goalie(P,time,o={}){ body(P,time,1);const b=sin(time*2.6)*.008;P[F.py]=-.185+b;P[F.ppitch]=.30;P[F.cpitch]=.50;P[F.hpitch]=.02;foot(P,F.L,1,.27,0,.02,.42,0,.10);foot(P,F.R,-1,.27,0,.02,.42,0,.10);const f=o.fault;if(f==='tall'){P[F.py]=-.05;P[F.ppitch]=.06;P[F.cpitch]=.14}gstick(P,[GR[0],GR[1]+(f==='tall'?.12:0),GR[2]+.04],[GH[0],f==='stick'?.34:0,GH[2]+.05]);mitt(P,f==='glove'?[.36,.40,.20]:[.43,.66+(f==='tall'?.12:0),.36],1,f==='glove'?-.8:.8);if(f==='narrow'){foot(P,F.L,1,.10,0,.02,.1,0,.10);foot(P,F.R,-1,.10,0,.02,.1,0,.10)}if(f==='eyes')P[F.hpitch]=.7;return P }
// down on the knees, the pads close the ice. u 0..1. side: which leg reaches further (-1 his right .. +1 his left)
export function butterfly(P,time,u,side=0,o={}){ goalie(P,time);const w=ss(0,1,u);P[F.py]=mix(P[F.py],-.435,w);P[F.ppitch]=mix(P[F.ppitch],.10,w);P[F.cpitch]=mix(P[F.cpitch],.26,w);P[F.px]=side*.16*w;P[F.hpitch]=.10*w;const f=w>.35?10:.1;for(const [o_,k] of [[F.L,1],[F.R,-1]]){const more=max(0,k*side)*.16,less=max(0,-k*side)*.10;P[o_]=k*mix(.27,.60+more-less,w)+side*.06*w;P[o_+1]=mix(ANK,.115,w);P[o_+2]=mix(.02,-.06,w);P[o_+4]=mix(.42,1.0,w);P[o_+3]=mix(0,.4,w);P[o_+6]=f} gstick(P,lp(P2(P,F.HR),[-.34+side*.1,.50,.36],w),[.02+side*.10,0,.46]);mitt(P,lp([.43,.66,.36],[.44+side*.1,.52,.32],w));return P }
const P2=(P,h)=>[P[h+1]+.0,P[h+2],P[h+3]+.05];
// a save at p (own frame): k glove, blocker, pad (low), chest. u 0..1 the reach
export function save(P,time,k,p,u,o={}){ const w=ss(0,1,u);if(k==='pad'){butterfly(P,time,u,p[0]>=0?1:-1);return P} if(k==='chest'){butterfly(P,time,u*.9,0);const c=chest(P,[.10,1.05,.26]);mitt(P,lp([.43,.66,.36],[c[0],c[1],c[2]],w));return P}
 goalie(P,time);P[F.px]=clampx(p[0]*.34,.22)*w;P[F.croll]=-clampx(p[0]*.30,.22)*w;P[F.py]+=.05*w*ss(.6,1.1,p[1]);if(p[1]<.55)P[F.py]-=.10*w;P[F.hyaw]=clampx(p[0]*.6,.4)*w;const s=p[0]>0?F.L:F.R;P[s]+=(p[0]>0?1:-1)*.10*w;if(k==='glove')mitt(P,lp([.43,.66,.36],[p[0]-.06,p[1]-.05,p[2]-.06],w),1,p[1]>.7?1:.2);else{const R=lp([GR[0],GR[1],GR[2]],[p[0]+.02,p[1]-.03,p[2]-.10],w);const d=N3(...lp([.35,-1,.2],[.75,-.62,.15],w)),f=ORT([0,.1,1],d);hand(P,F.HR,R,ORT([1,.1,-.0],f),lp([0,-.35,1],[-.1,1,.12],w),1,1,[-.8,-.4,-.3]);P.sk={one:'R',goalie:1,free:1}}return P }
// ---------------------------------------------------------------- joy, and the referee
export function cheer(P,time,s=0){ body(P,time,.25);const b=sin(time*7+s),k=.5+.5*b;P[F.cpitch]=.02;P[F.ppitch]=.05;P[F.hpitch]=-.18;hand(P,F.HL,[.30,1.62+.06*k,.12],[0,.1,1],[-.05,1,.05],1,1,[.9,-.2,0]);const d=N3(-.25+.1*b,.93,.12);fist(P,F.HR,[-.27,1.58+.05*k,.16],[-d[0],-d[1],-d[2]],[0,0,1],[-.9,-.2,0]);P.sk={one:'R',roll:0,up:1};return P }
export const SIGNS={goal:'Goal!',nogoal:'No goal',penalty:'Penalty coming',trip:'Tripping',hook:'Hooking',high:'High stick',hold:'Holding',inter:'Interference'};
export function sign(P,k,u,time=0){ stand0(P,time,1);P.ball=null;P.sk=null;P[F.py]=-.05;for(const [o,q] of [[F.L,1],[F.R,-1]])foot(P,o,q,.15,0,.02,.18,0,.15);const s=ss(0,1,u),b=.5+.5*sin(time*6.5);const H=(l,r,c=1)=>{if(l)hand(P,F.HL,l[0],l[1],l[2],s,c,l[3]);if(r)hand(P,F.HR,r[0],r[1],r[2],s,c,r[3])};
 if(k==='goal'){H(null,[[-.22,1.06+.02*b,.56],[1,-.2,0],[.05,-.28,1],[-.6,-.7,0]]);P[F.cpitch]=.12*s}
 else if(k==='nogoal'){const x=mix(.10,.58,b);H([[x,1.12,.34],[0,-1,.1],[.75,0,.6],[.7,-.3,-.4]],[[-x,1.12,.34],[0,-1,.1],[-.75,0,.6],[-.7,-.3,-.4]])}
 else if(k==='penalty')H(null,[[-.24,1.86,.04],[0,0,1],[0,1,0],[-1,0,0]]);
 else if(k==='trip'){P[F.cpitch]=1.0*s;P[F.ppitch]=.50*s;P[F.py]-=.16*s;P[F.pz]-=.10*s;P[F.hpitch]=-.1*s;const z=mix(.06,.36,b);H(null,[[-.20,.50,z],[1,0,0],[0,-.35,1],[-.8,0,-.4]])}
 else if(k==='hook'){const z=mix(.22,.52,b);H([[.15,1.02,z],[-.35,.9,0],[0,.2,1],[.7,-.6,-.4]],[[-.15,1.02,z],[.35,.9,0],[0,.2,1],[-.7,-.6,-.4]])}
 else if(k==='high')H([[-.26,1.36,.24],[-1,0,.2],[0,.1,1],[.3,-.8,.3]],[[-.27,1.52+.02*b,.24],[1,0,.2],[0,.1,1],[-1,-.2,0]]);
 else if(k==='hold')H([[.02,1.06,.36],[-.5,.6,-.5],[-.8,.0,.4],[.8,-.4,0]],[[-.10,1.10,.42],[.2,0,1],[.8,.5,.1],[-.8,-.5,0]]);
 else if(k==='inter')H([[-.12,1.16,.25],[0,0,-1],[-.65,.72,.1],[.6,-.7,.2]],[[.12,1.16,.29],[0,0,-1],[.65,.72,.1],[-.6,-.7,.2]]);
 return P }

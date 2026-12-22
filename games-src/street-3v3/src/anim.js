// All movement is computed: a foot-locked run cycle, and actions (shots, passes, skills, saves, celebrations) laid over it.
import {F,ANK,defaultPose} from './rig.js';
const {sin,cos,abs,min,max,PI,exp,sign,hypot,atan2}=Math,TAU=PI*2;
export const sat=x=>min(1,max(0,x)); export const ss=(a,b,x)=>{x=sat((x-a)/(b-a));return x*x*(3-2*x)}; export const mix=(a,b,t)=>a+(b-a)*t; const D=PI/180;
export const angle=(a,b)=>{let d=(b-a)%TAU;if(d>PI)d-=TAU;if(d<-PI)d+=TAU;return d};
export const lerpPose=(o,a,b,w)=>{for(let i=0;i<F.N;i++)o[i]=a[i]+(b[i]-a[i])*w;return o};
// smooth curve through keys [[t,v],...]
export function key(k,t){ if(t<=k[0][0])return k[0][1]; const n=k.length; if(t>=k[n-1][0])return k[n-1][1]; let i=0;while(t>k[i+1][0])i++; const [t0,a]=k[i],[t1,b]=k[i+1],h=t1-t0,u=(t-t0)/h,
  m0=i?(b-k[i-1][1])/(t1-k[i-1][0])*h:0,m1=i<n-2?(k[i+2][1]-a)/(k[i+2][0]-t0)*h:0; return a+u*(m0+u*(-3*a+3*b-2*m0-m1+u*(2*a-2*b+m0+m1)))}
export function idle(p,t,s=0,crouch=0){ const b=sin(t*2.1+s*3); p.set(defaultPose()); const w=.03+crouch*.05;
 p[F.py]=-.035-crouch*.13+b*.004; p[F.px]=sin(t*.9+s)*.012; p[F.cpitch]=.05+crouch*.42+b*.012; p[F.ppitch]=crouch*.22; p[F.hpitch]=-crouch*.05; p[F.pz]=-crouch*.05;
 for(const [o,k] of [[F.L,1],[F.R,-1]]){p[o]=k*(.105+w);p[o+1]=ANK;p[o+2]=k*.03;p[o+4]=.22;p[o+6]=.2}
 for(const o of [F.AL,F.AR]){p[o]=.12+crouch*.55+b*.02;p[o+1]=.16+crouch*.42;p[o+3]=.35+crouch*.55;p[o+2]=.3} return p}
const sw=[0,0]; const FT={y:0,d:0,t:0};
function footAt(u,s,A,lift,run){ // u: 0..1 through one leg's cycle; planted while u<s
 if(u<s){const k=u/s; FT.d=mix(A,-A,k); const off=ss(.62,1,k); FT.y=ANK+off*(.055+.045*run); FT.t=off*(.75+.25*run)-ss(.22,0,k)*(.28-.1*run)}
 else {const k=(u-s)/(1-s),e=k*k*(3-2*k)*.75+k*.25; FT.d=mix(-A,A*(1+.12*run*(1-k)),e); const hb=sin(PI*min(1,k*1.18))*(1-k*.35); FT.y=ANK+(.1)*(1-ss(0,.25,k))*(1)+lift*hb; FT.t=mix(1.0,-.28,ss(.1,.75,k))+run*.55*hb*(1-k)}
}
// v: speed, mx,mz: movement direction in the player's own frame (unit), ph: phase 0..1
export function run(p,v,mx,mz,ph,o={}){ const r=ss(1.2,5.2,v),st=.42+.17*v,s=mix(.60,.36,ss(.5,5,v)),A=st*s,lift=mix(.07,.36,r); p.set(defaultPose()); const c=cos(TAU*2*ph),keeper=o.low||0;
 let i=0; for(const [f,k] of [[F.L,1],[F.R,-1]]){ const u=(ph+(i++)*.5)%1; footAt(u,s,A,lift,r); const wid=mix(.095,.052,r)+abs(mx)*.05;
  p[f]=k*wid+mx*FT.d; p[f+2]=mz*FT.d+.02*r; p[f+1]=FT.y; p[f+3]=FT.t*mz; p[f+4]=.10; p[f+6]=.06; sw[i-1]=FT.d/A }
 const tw=sw[0]; // left foot forward = +1
 p[F.py]=-.04-.035*r+.024*r*-c*-1+.008*c-keeper*.08; p[F.pz]=-.02*r; p[F.pyaw]=-tw*.17*r*mz; p[F.ppitch]=.10*r; p[F.proll]=.05*r*sin(TAU*ph+.6);
 p[F.cpitch]=mix(.05,.27,r)*max(.25,mz)+keeper*.25; p[F.cyaw]=tw*.24*(.3+.7*r)*mz; p[F.croll]=-p[F.proll]*.7; p[F.hpitch]=.02; p[F.hyaw]=0;
 for(const [a,k] of [[F.AL,-1],[F.AR,1]]){ const g=k*tw; p[a]=.12*r+g*mix(.28,.92,r); p[a+1]=mix(.14,.20,r)+(g<0?.10*r:0); p[a+3]=mix(.35,1.55,r)+(g>0?.25*r:-.15*r); p[a+2]=.35*r+(g>0?.35*r:0) } return p}
export const strideRate=v=>v/(2*(.42+.17*v));   // cycles a second that keep the planted foot still
// ---- strikes. a:{style,foot:1 left|-1 right,dir: shot yaw in the player's frame, bx,bz: ball in the player's frame, h: lift 0..1, pow 0..1}
export const CONTACT={laces:.24,curl:.25,pass:.16,chip:.2,volley:.24}, KICKLEN={laces:.78,curl:.8,pass:.46,chip:.6,volley:.8};
export function strike(p,a,t){ const C=CONTACT[a.style],s=a.foot,k=s>0?F.L:F.R,o=s>0?F.R:F.L,arm=s>0?F.AR:F.AL,arm2=s>0?F.AL:F.AR,u=t/C,pw=a.pow??.8;
 const fx=sin(a.dir),fz=cos(a.dir),lx=fz,lz=-fx; // forward along the shot, and to the player's left of it
 const at=(al,la)=>[a.bx+fx*al+lx*la,a.bz+fz*al+lz*la]; const st=a.style,inside=st==='curl'?1:st==='pass'?1.25:0;
 // planted foot beside the ball, pointing where the shot goes
 const pl=at(-.03,-s*.21); p[o]=pl[0];p[o+2]=pl[1]-(a.slip||0);p[o+1]=ANK+.05*(1-ss(.1,.5,u))+(u>1.5?.05*ss(1.5,2,u)*pw:0); p[o+3]=-.18*(1-ss(.2,.55,u))+.5*ss(1.35,2,u)*pw; p[o+4]=-s*-a.dir*1+0; p[o+6]=.1;
 // striking foot
 let al,la,y,toe,yaw,roll=0;
 if(st==='pass'){ al=key([[0,-.18],[.55,-.42],[1,-.10],[1.5,.24],[2.2,.34],[2.9,.05]],u); la=key([[0,s*.06],[1,0],[2.9,s*.1]],u); y=key([[0,ANK],[.55,.20],[1,.125],[1.5,.17],[2.2,.24],[2.9,ANK]],u); toe=-.12; yaw=ss(.2,.8,u)*(1-ss(1.8,2.8,u))*78*D }
 else if(st==='curl'){ al=key([[0,-.2],[.55,-.62],[.82,-.38],[1,-.11],[1.35,.30],[1.9,.50],[2.6,.38],[3.2,.05]],u); la=key([[0,s*.08],[.55,s*.24],[1,s*.015],[1.35,-s*.16],[1.9,-s*.34],[2.6,-s*.22],[3.2,s*.1]],u); y=key([[0,ANK],[.55,.40],[.82,.24],[1,.135],[1.35,.33],[1.9,.62],[2.6,.35],[3.2,ANK]],u); toe=key([[0,0],[.55,.7],[1,.12],[1.9,-.1],[3.2,0]],u); yaw=ss(.3,.9,u)*(1-ss(1.3,2.4,u))*52*D; roll=-.18*ss(.6,1,u)*(1-ss(1.3,2,u)) }
 else if(st==='chip'){ al=key([[0,-.2],[.55,-.5],[1,-.10],[1.35,.10],[1.9,.16],[2.8,.05]],u); la=0; y=key([[0,ANK],[.55,.32],[1,.10],[1.35,.26],[1.9,.34],[2.8,ANK]],u); toe=key([[0,0],[.55,.6],[1,.05],[1.35,-.55],[2.8,0]],u); yaw=.12 }
 else { al=key([[0,-.2],[.5,-.66],[.8,-.44],[1,-.115],[1.3,.36],[1.75,.62],[2.5,.42],[3.1,.05]],u); la=key([[0,s*.08],[.5,s*.16],[1,s*.01],[1.75,-s*.14],[3.1,s*.1]],u); y=key([[0,ANK],[.5,.50],[.8,.30],[1,.165],[1.3,.40],[1.75,.74+.12*pw],[2.5,.38],[3.1,ANK]],u); toe=key([[0,0],[.5,1.25],[.85,1.05],[1,.88],[1.3,.8],[1.75,.35],[3.1,0]],u); yaw=ss(.4,.9,u)*(1-ss(1.2,2,u))*.24 }
 const q=at(al,la); p[k]=q[0];p[k+2]=q[1];p[k+1]=max(ANK*.8,y);p[k+3]=toe;p[k+4]=yaw+s*a.dir;p[k+5]=roll;p[k+6]=yaw*.62+.12*ss(.2,.6,u)*(1-ss(.9,1.2,u));
 // hips open, then whip through; shoulders work against them
 const big=st==='pass'?.45:st==='chip'?.6:1,open=key([[0,0],[.5,-.62],[1,.08],[1.6,.55],[3,0]],u)*big; p[F.pyaw]=a.dir*.8-s*-1*open*-1; p[F.cyaw]=a.dir*.7+s*key([[0,0],[.5,.42],[1,-.05],[1.6,-.42],[3,0]],u)*big*1;
 const cx=pl[0]*.62,cz=pl[1]*.55; p[F.px]=mix(p[F.px],cx,ss(0,.6,u)*(1-ss(2,3,u)));p[F.pz]=mix(p[F.pz],cz-.13*ss(.1,.6,u)*big+.12*ss(1,1.7,u)*big,ss(0,.6,u)*(1-ss(2.2,3,u)));
 p[F.py]=-.075-.03*ss(0,.7,u)*(1-ss(1,1.6,u))+.03*ss(1.1,1.8,u)*(1-ss(2,2.8,u))*pw;
 p[F.ppitch]=key([[0,.08],[.5,.16],[1,-.10],[1.7,-.26*big],[3,.03]],u); p[F.proll]=s*key([[0,0],[.6,.16],[1,.22],[1.8,.14],[3,0]],u)*big*(st==='curl'?1.35:1);
 p[F.cpitch]=key([[0,.12],[.5,.05],[1,.26],[1.7,.20],[3,.08]],u)*(a.h>.5?.4:1)-(a.h>.5?.10*ss(.6,1.2,u):0); p[F.croll]=s*key([[0,0],[.6,.14],[1,.24],[1.8,.12],[3,0]],u)*big*(st==='curl'?1.5:1);
 p[F.hyaw]=a.dir*.5*ss(1.2,1.9,u); p[F.hpitch]=.42*ss(.1,.5,u)*(1-ss(1.25,1.7,u)); // eyes on the ball, then up
 const w=big; p[arm]=key([[0,.2],[.5,.35],[1,.25],[1.7,.5],[3,.2]],u); p[arm+1]=key([[0,.3],[.5,1.35],[1,1.05],[1.7,.45],[3,.2]],u)*w+(1-w)*.4; p[arm+3]=key([[0,.6],[.5,.35],[1.7,1.0],[3,.5]],u); p[arm+2]=0;
 p[arm2]=key([[0,.1],[.5,.55],[1,-.5],[1.7,-1.0],[3,.1]],u)*w; p[arm2+1]=key([[0,.2],[1,.6],[1.7,.8],[3,.2]],u)*w; p[arm2+3]=.55; p[arm2+2]=0; return p}
// ---- keeper: dir -1..1 across (player's own left +), high 0..1
export const DIVE_AT=.34;
export function dive(p,a,t){ const s=a.dir<0?-1:1,far=abs(a.dir),pu=ss(0,.16,t),fl=ss(.12,.36,t),dn=ss(.42,.66,t),up=ss(1.25,1.8,t),ang=far*(72+14*dn)*D*fl*(1-up); idle(p,t,0,.9*(1-up));
 const hop=a.high*.62*sin(PI*sat((t-.12)/.62))*far+(1-far)*a.high*.35*sin(PI*sat((t-.1)/.6)); const lay=far*(1-up);
 p[F.rroll]=-s*ang; p[F.ry]=hop+lay*mix(0,.115,fl)*1; 
 const near=s>0?F.L:F.R,oth=s>0?F.R:F.L; p[F.py]=mix(p[F.py],-.05,fl*lay)-.08*pu*(1-fl); p[near+1]=mix(p[near+1],.16,fl*lay);p[near+2]=mix(p[near+2],-.18,fl*lay);p[near+3]=mix(0,.7,fl*lay); p[oth+1]=mix(p[oth+1],.34,fl*lay);p[oth]=mix(p[oth],s*-.12,fl*lay);p[oth+2]=mix(p[oth+2],.10,fl*lay);p[oth+3]=mix(0,.5,fl*lay);
 p[F.cpitch]=mix(p[F.cpitch],.12,fl);p[F.croll]=-s*.22*fl*lay;p[F.hpitch]=0;
 p[F.hold]=ss(.06,.28,t)*(1-up); p[F.hx]=mix(0,s*.05,far*fl); p[F.hy]=mix(.95+a.high*.75,1.72,far*fl); p[F.hz]=mix(.36,.20,fl); p[F.spread]=.10; return p}
export function holdBall(p,w=1){p[F.hold]=w;p[F.hx]=0;p[F.hy]=1.02;p[F.hz]=.27;p[F.spread]=.105;p[F.cpitch]=max(p[F.cpitch],.1);return p}
export function throwBall(p,t){ const u=t/.5; idle(p,t); p[F.AR]=key([[0,.6],[.4,-2.2],[.55,-3.0],[.75,1.4],[1,.6]].map(k=>[k[0],k[1]]),u); p[F.AR]=key([[0,1.2],[.45,2.75],[.7,1.5],[1,.3]],u);p[F.AR+3]=key([[0,1],[.45,1.3],[.68,.1],[1,.4]],u);p[F.AR+1]=.25;p[F.AL]=key([[0,.8],[.4,1.3],[.8,-.3],[1,0]],u);p[F.cyaw]=key([[0,0],[.45,-.55],[.75,.5],[1,0]],u);p[F.cpitch]=key([[0,.05],[.45,-.12],[.75,.32],[1,.05]],u);p[F.L+2]=.18;p[F.R+2]=-.16;return p}
export function slide(p,a,t){ const g=ss(0,.16,t),up=ss(.55,.95,t),w=g*(1-up),s=a.foot||1,k=s>0?F.L:F.R,o=s>0?F.R:F.L; idle(p,t); p[F.py]=mix(p[F.py],-.60,w);p[F.pz]=-.28*w;p[F.ppitch]=-.85*w;p[F.cpitch]=mix(.05,-.52,w);p[F.hpitch]=.1;p[F.proll]=s*.25*w;
 p[k]=mix(p[k],s*.04,w);p[k+1]=mix(ANK,.13,w);p[k+2]=mix(0,.52,w);p[k+3]=mix(0,-.5,w); p[o]=mix(p[o],-s*.12,w);p[o+1]=mix(ANK,.10,w);p[o+2]=mix(0,.10,w);p[o+3]=mix(0,.5,w);p[o+6]=.9*w;
 p[F.AL]=mix(.1,-.7,w);p[F.AR]=mix(.1,-.7,w);p[F.AL+1]=p[F.AR+1]=mix(.2,.85,w);p[F.AL+3]=p[F.AR+3]=.35;return p}
export function poke(p,a,t){ const w=ss(0,.1,t)*(1-ss(.22,.42,t)),k=a.foot>0?F.L:F.R; p[k]=mix(p[k],a.bx,w);p[k+2]=mix(p[k+2],min(.55,a.bz),w);p[k+1]=mix(p[k+1],.12,w);p[k+3]=mix(p[k+3],-.1,w);p[F.py]-=.10*w;p[F.pz]+=.1*w;p[F.cpitch]+=.2*w;p[F.AL+1]+=.5*w;p[F.AR+1]+=.5*w;return p}
export function stumble(p,t){ const w=sin(PI*sat(t/.75)); p[F.cpitch]+=.7*w;p[F.py]-=.10*w;p[F.AL]+=1.1*w;p[F.AR]+=.9*w;p[F.AL+1]+=.7*w;p[F.AR+1]+=.8*w;p[F.hpitch]+=.2*w;return p}
export function stepover(p,t,s){ const u=sat(t/.42),w=sin(PI*u),k=s>0?F.L:F.R,th=-PI*.75+u*TAU*.8; p[k]=mix(p[k],s*(.02+.22*cos(th+PI*.5)),w);p[k+2]=mix(p[k+2],.36+.17*sin(th+PI*.5),w);p[k+1]=mix(p[k+1],.27,w);p[k+3]=mix(p[k+3],.3,w);p[F.pyaw]+=-s*.35*w;p[F.cyaw]+=s*.45*w;p[F.croll]+=-s*.2*w;p[F.px]+=s*.06*w;p[F.py]-=.04*w;p[F.AL+1]+=.6*w;p[F.AR+1]+=.6*w;return p}
export function cheer(p,kind,t,s=0){ const T=t+s*.17;
 if(kind==='jump'){ const c=(T*1.25)%1,j=sin(PI*sat((c-.22)/.6)); idle(p,t); const cr=ss(0,.18,c)*(1-ss(.2,.3,c))+ss(.82,.9,c)*(1-ss(.92,1,c));p[F.ry]=.34*j;p[F.py]-=.13*cr;for(const o of [F.L,F.R]){p[o+3]=.8*j;p[o+1]=ANK+.05*j;p[o+2]=-.14*j}
  const up=ss(.12,.3,c)*(1-ss(.85,1,c));p[F.AL]=mix(1.2,2.9,up);p[F.AR]=mix(1.2,2.9,up);p[F.AL+1]=p[F.AR+1]=.32;p[F.AL+3]=p[F.AR+3]=mix(1.3,.35,up);p[F.hpitch]=-.25*j;p[F.cpitch]=-.10*j }
 else if(kind==='slide'){ const g=ss(0,.3,t); idle(p,t); p[F.py]=mix(-.035,-.40,g);p[F.ppitch]=-.22*g;p[F.cpitch]=-.42*g;p[F.hpitch]=-.35*g;for(const [o,k] of [[F.L,1],[F.R,-1]]){p[o]=k*mix(.1,.16,g);p[o+2]=mix(0,-.38,g);p[o+1]=mix(ANK,.07,g);p[o+3]=1.45*g;p[o+6]=.25} const f=sin(t*9)*.08; p[F.AL]=p[F.AR]=mix(.2,.55+f,g);p[F.AL+1]=p[F.AR+1]=mix(.2,1.75+f,g);p[F.AL+3]=p[F.AR+3]=mix(.4,.35,g) }
 else if(kind==='pump'){ idle(p,t); const q=abs(sin(T*5)); p[F.py]-=.03*q;p[F.AR]=mix(1.9,2.6,q);p[F.AR+1]=.2;p[F.AR+3]=mix(1.7,1.0,q);p[F.AL]=.5;p[F.AL+3]=1.4;p[F.AL+1]=.3;p[F.cyaw]=-.25;p[F.hpitch]=-.15;p[F.croll]=.08*sin(T*5) }
 else if(kind==='sad'){ idle(p,t);p[F.cpitch]=.22;p[F.hpitch]=.55;p[F.AL]=p[F.AR]=.5;p[F.AL+1]=p[F.AR+1]=.62;p[F.AL+3]=p[F.AR+3]=1.75;p[F.AL+2]=p[F.AR+2]=.9 }
 return p}

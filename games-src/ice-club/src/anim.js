// Standing, walking and running, worked out so that the feet stay where they land.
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
export function cheer(p,kind,t,s=0){ const T=t+s*.17;
 if(kind==='jump'){ const c=(T*1.25)%1,j=sin(PI*sat((c-.22)/.6)); idle(p,t); const cr=ss(0,.18,c)*(1-ss(.2,.3,c))+ss(.82,.9,c)*(1-ss(.92,1,c));p[F.ry]=.34*j;p[F.py]-=.13*cr;for(const o of [F.L,F.R]){p[o+3]=.8*j;p[o+1]=ANK+.05*j;p[o+2]=-.14*j}
  const up=ss(.12,.3,c)*(1-ss(.85,1,c));p[F.AL]=mix(1.2,2.9,up);p[F.AR]=mix(1.2,2.9,up);p[F.AL+1]=p[F.AR+1]=.32;p[F.AL+3]=p[F.AR+3]=mix(1.3,.35,up);p[F.hpitch]=-.25*j;p[F.cpitch]=-.10*j }
 else if(kind==='slide'){ const g=ss(0,.3,t); idle(p,t); p[F.py]=mix(-.035,-.40,g);p[F.ppitch]=-.22*g;p[F.cpitch]=-.42*g;p[F.hpitch]=-.35*g;for(const [o,k] of [[F.L,1],[F.R,-1]]){p[o]=k*mix(.1,.16,g);p[o+2]=mix(0,-.38,g);p[o+1]=mix(ANK,.07,g);p[o+3]=1.45*g;p[o+6]=.25} const f=sin(t*9)*.08; p[F.AL]=p[F.AR]=mix(.2,.55+f,g);p[F.AL+1]=p[F.AR+1]=mix(.2,1.75+f,g);p[F.AL+3]=p[F.AR+3]=mix(.4,.35,g) }
 else if(kind==='pump'){ idle(p,t); const q=abs(sin(T*5)); p[F.py]-=.03*q;p[F.AR]=mix(1.9,2.6,q);p[F.AR+1]=.2;p[F.AR+3]=mix(1.7,1.0,q);p[F.AL]=.5;p[F.AL+3]=1.4;p[F.AL+1]=.3;p[F.cyaw]=-.25;p[F.hpitch]=-.15;p[F.croll]=.08*sin(T*5) }
 else if(kind==='sad'){ idle(p,t);p[F.cpitch]=.22;p[F.hpitch]=.55;p[F.AL]=p[F.AR]=.5;p[F.AL+1]=p[F.AR+1]=.62;p[F.AL+3]=p[F.AR+3]=1.75;p[F.AL+2]=p[F.AR+2]=.9 }
 return p}

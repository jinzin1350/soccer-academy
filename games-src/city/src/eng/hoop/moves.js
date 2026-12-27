// The basketball movements. Everything is written for the right hand; mirror() makes the left-handed one.
// Timing and angles were set from measured free throws, jump shots, lay-ups, dribbles and defensive slides.
import {F,ANK,defaultPose} from './rig.js'; import {key,ss,mix,sat,idle,run,lerpPose} from './anim.js'; import {R} from './ball.js';
const {sin,cos,abs,min,max,PI,sqrt,hypot}=Math,D=PI/180,TAU=PI*2,G=9.81; export {key,ss,mix,sat,idle,run,lerpPose,F,defaultPose};
const N3=(x,y,z)=>{const l=hypot(x,y,z)||1;return [x/l,y/l,z/l]};
export function mirror(P){ for(const i of [F.px,F.pyaw,F.proll,F.cyaw,F.croll,F.hyaw,F.rroll])P[i]=-P[i]; const sw=(a,b,n,neg)=>{for(let i=0;i<n;i++){const k=neg.includes(i)?-1:1,t=P[a+i];P[a+i]=P[b+i]*k;P[b+i]=t*k}}; sw(F.L,F.R,7,[0]);sw(F.AL,F.AR,4,[]);sw(F.HL,F.HR,16,[1,4,7]); return P}
// a hand on the ball. n: from the middle of the ball to the palm; f: where the fingers point; al: how far down the hand the ball sits
export function onBall(P,h,b,n,f,w=1,al=.060,el=0,cl=.36,tp=.30,th=.35){ n=N3(...n);const d=f[0]*n[0]+f[1]*n[1]+f[2]*n[2];f=N3(f[0]-n[0]*d,f[1]-n[1]*d,f[2]-n[2]*d);const r=R+.017; P[h]=w;for(let i=0;i<3;i++){P[h+1+i]=b[i]+n[i]*r-f[i]*al;P[h+4+i]=-n[i];P[h+7+i]=f[i]} P[h+10]=el;P[h+11]=cl;P[h+12]=tp;P[h+13]=th }
const setHand=(P,h,w,p,pm,f,el=0,cl=.3,tp=.3,th=.2)=>{P[h]=w;for(let i=0;i<3;i++){P[h+1+i]=p[i];P[h+4+i]=pm[i];P[h+7+i]=f[i]}P[h+10]=el;P[h+11]=cl;P[h+12]=tp;P[h+13]=th};
const K3=(k,t)=>[key(k.map(a=>[a[0],a[1]]),t),key(k.map(a=>[a[0],a[2]]),t),key(k.map(a=>[a[0],a[3]]),t)];
const feet=(P,lx,lz,rx,rz,ly=ANK,ry=ANK,lt=0,rt=0)=>{P[F.L]=lx;P[F.L+1]=ly;P[F.L+2]=lz;P[F.L+3]=lt;P[F.R]=rx;P[F.R+1]=ry;P[F.R+2]=rz;P[F.R+3]=rt};
// low and ready: feet wide, knees bent, back straight
export function stance(P,t,c=.6,w=.17){ idle(P,t,0,0); P[F.py]=-.03-.15*c+.004*sin(t*2.4);P[F.pz]=-.05-.05*c;P[F.ppitch]=.05+.30*c;P[F.cpitch]=.08+.50*c;P[F.hpitch]=.02; feet(P,w,.03,-w,-.03);P[F.L+4]=P[F.R+4]=.20;P[F.L+6]=P[F.R+6]=.24; return P }
// ---------------------------------------------------------------- the dribble
// One bounce: the hand meets the ball on its way up, rides up with it, turns it round and pushes it down. In between it falls and rises by itself
export function bounce(T,hi){ const lo=max(R+.10,hi-(hi>.6?.16:.12)),A=hi-lo; let a=.08,b=T-.06; for(let i=0;i<26;i++){const c=(a+b)/2,v=4*A/c,q=v*v+2*G*(lo-R),td=(sqrt(q)-v)/G;c+2*td>T?b=c:a=c} const c=(a+b)/2;return {T,hi,lo,c,v:4*A/c,td:(T-c)/2} }
const herm=(u,h,a,va,b,vb)=>{const u2=u*u,u3=u2*u;return a*(2*u3-3*u2+1)+va*h*(u3-2*u2+u)+b*(-2*u3+3*u2)+vb*h*(u3-u2)};
export class Handle{ // t: seconds since the hand met the ball. side: 1 left, -1 right
 constructor(o={}){Object.assign(this,{side:-1,T:.80,hi:.72,x:.27,z:.20,t:0,move:null,want:null,ev:[],n:0,lift:0,eyes:1},o);this.B=bounce(this.T,this.hi);this.b=[0,0,0];this.from=this.side}
 set(T,hi){this.nT=T;this.nH=hi}
 step(dt){ const B=this.B,a=this.t;this.t+=dt; const hit=x=>a<x&&this.t>=x; if(hit(B.c)){this.ev.push('push');this.go=this.want;this.want=null;this.to=this.go&&this.go!=='hes'?-this.side:this.side} if(hit(B.c+B.td))this.ev.push('floor');
  if(this.t>=B.T){this.t-=B.T;this.last=this.go;this.side=this.to??this.side;this.to=this.side;this.go=null;this.n++;this.ev.push('catch');this.B=bounce(this.nT??this.T,this.nH??this.hi)} }
 // 0 in the hand, then 0..1 while the ball is away
 get away(){return this.t<this.B.c?0:(this.t-this.B.c)/(this.B.T-this.B.c)}
 pose(P,o={}){ const B=this.B,t=this.t,c=B.c,s=this.side,to=this.to??s,mv=this.go,x=this.x+(o.dx||0),z=this.z+(o.dz||0),b=this.b; const pre=this.want&&this.want!=='hes'?ss(c*.45,c,t):0;
  if(t<c){ const u=t/c;b[1]=herm(u,c,B.lo,B.v,B.lo,-B.v);b[0]=s*mix(x,x*.86,pre)+(this.last?0:0);b[2]=z } else { const q=t-c; b[1]=q<B.td?B.lo-B.v*q-G/2*q*q:(()=>{const r=q-B.td,vu=B.v+G*B.td;return R+vu*r-G/2*r*r})(); const u=this.away; b[0]=mix(s*(to!==s?x*.86:x),to*x,u);b[2]=z; if(to!==s){const k=sin(PI*u); if(mv==='back')b[2]=z-(z+.24)*(1-abs(2*u-1)**2.2); else if(mv==='legs')b[2]=mix(z,z,u)-(z+.0)*k*.95; else b[2]=z+.06*k} }
  // hands: the one with the ball, and the one that waits for it
  for(const q of [1,-1]){ const h=q>0?F.HL:F.HR,own=t<c?q===s:false; let w=0; const tilt=o.fwd?-.35*sat(o.fwd):-.10;
   const down=u=>mix(.30,-.62,u); // the fingers go from up to down as the wrist snaps
   if(own){ const u=t/c,f=down(ss(.35,1,u)),out=(this.want&&this.want!=='hes')?pre*.85:0,bk=this.want==='back'?pre*-.5:0; onBall(P,h,b,[q*(.18+out),1,tilt+bk],[-q*(.25+.5*out),f,1],1,.062,.42+.15*out,mix(.34,.20,ss(.6,1,u)),mix(.34,.22,ss(.6,1,u)),.45); w=1 }
   else if(t>=c){ const u=this.away,rel=[q*x,B.lo,z],get=q===to,was=q===s; if(get||was){ const y=B.lo+herm(u,B.T-c,0,was?-B.v*.45:0,0,get?B.v*.5:0)+(get&&!was?.05*(1-u):0)+(was&&!get?.06*u:0); const f=was?mix(-.62,get?.30:-.1,ss(.15,.9,u)):mix(.1,.30,u); onBall(P,h,[q*(was&&to!==s?mix(x*.80,x*1.02,u):x),y,z],[q*(was&&to!==s?mix(.8,.2,u):.18),1,tilt],[-q*.25,f,1],1,.062,.42,.20,.22,.40); w=was&&!get?1-ss(.35,1,u):get&&!was?ss(.05,.55,u):1; P[h]=w } } }
  // the free hand waits in front, forearm up, to protect the ball
  const gk=o.guard??1;for(const q of [1,-1]){const h=q>0?F.HL:F.HR,w=P[h]>0&&(P[h+4]||P[h+5]||P[h+6])?P[h]:0,g=[q*.25,.98+(P[F.py]+.1)*.6,.33,-q*.35,-.35,.85,-q*.30,.72,.55,.35,.28,.24,.2];if(gk<1){continue}for(let i=0;i<13;i++)P[h+1+i]=mix(g[i],w>0?P[h+1+i]:g[i],w);P[h]=1}
  return b }
}
// the body of somebody who dribbles on the spot. deep 0..1; eyes: 1 up, 0 on the ball
export function dribbleBody(P,H,time,deep=.45,eyes=1){ stance(P,time,.28+.72*deep,mix(.13,.20,deep)); const s=H.side,u=H.t/H.B.T,k=sin(TAU*(u-.12)); P[F.py]+=.010*k;P[F.cyaw]=s*-.10;P[F.croll]=-s*.05*0;P[F.cpitch]+=.02*k; P[F.L+2]=s>0?-.07:.09;P[F.R+2]=s>0?.09:-.07; P[F.hpitch]=mix(.62,-.02,eyes);P[F.hyaw]=mix(s*.32,0,eyes);
 const mv=H.t<H.B.c?H.want:H.go; if(mv&&mv!=='hes'){const w=H.t<H.B.c?ss(H.B.c*.3,H.B.c,H.t):1-ss(.3,1,H.away),to=-s; P[F.px]+=-s*0+s*.05*w;P[F.croll]+=-s*.16*w*(mv==='back'?-.4:1);P[F.py]-=.045*w;P[F.cyaw]+=(mv==='back'?s*.30:-s*.18)*w} 
 if(H.legsOpen>.01){const w=H.legsOpen;P[F.L+2]=mix(P[F.L+2],s>0?-.20:.22,w);P[F.R+2]=mix(P[F.R+2],s>0?.22:-.20,w);P[F.py]-=.04*w} return P }
// ---------------------------------------------------------------- shooting. t: seconds from letting go (0)
export const SHOT={gather:-1.05,hold:.55,end:.95};
const POCKET=[-.055,.945,.285];
export function holdPose(P,time,c=.35){ stance(P,time,c,.13);P[F.L+2]=-.02;P[F.R+2]=.07;P[F.hpitch]=-.04; const b=[POCKET[0]-.03,POCKET[1]-.10*c,POCKET[2]]; shotHands(P,b,-1);return b }
function shotHands(P,b,q,o={}){ // q: -1 low in the pocket .. 0 set point .. 1 let go .. 2 wrist over
 const n=q<0?K3([[-1,-.55,-.20,-.80],[-.5,-.25,-.60,-.75],[0,-.05,-.80,-.62]],q):K3([[0,-.05,-.80,-.62],[.6,-.02,-.52,-.86],[1,0,-.10,-1],[2,0,.85,-.55]],q),f=q<0?K3([[-1,.15,-.35,1],[-.5,0,.55,.75],[0,0,.30,-1]],q):K3([[0,0,.30,-1],[.45,0,.85,-.55],[1,0,1,.15],[1.5,0,.55,.85],[2,0,-.60,.85]],q);
 const e=o.elbow||0; onBall(P,F.HR,b,[n[0]-e*.55,n[1],n[2]],f,1,mix(.060,.125,ss(.6,1,q)),mix(.30,-.02,ss(-1,-.1,q))+e*1.25,q<1?.34:.16,q<1?.32:.24,.5); P[F.HR+14]=.55*ss(-.6,1,q);
 const g=o.two?ss(0,1,q):0; onBall(P,F.HL,b,q<0?K3([[-1,.86,.15,-.10],[0,.97,-.10,-.10]],q):g?[.75,-.1,-.7]:[.97,-.10,-.10],q<0?K3([[-1,-.05,.10,1],[-.5,0,.7,.7],[0,0,1,.12]],q):[0,1,.10],1,.060,.25,.22,.20,.35);P[F.HL+14]=.45*ss(-.6,1,q) }
// o: {jump: height of the jump, fault}
export function shoot(P,t,o={}){ const J=o.jump||0,fa=o.fault||'',time=o.time||0; idle(P,time,0,0); const k=fa==='legs'?.12:1,ft=J?.30:.0; // time from leaving the floor to letting go
 const dip=key([[-1.05,.25],[-.75,.55],[-.48,1],[-.34,.95],[-.16,.42],[-.02,0],[.3,.12],[.6,.10],[.95,0]],t)*k; const w=o.w??(fa==='feet'?.035:.125); P[F.py]=-.030-.115*dip;P[F.pz]=-.02-.02*dip+.02*ss(-.3,0,t);P[F.ppitch]=.06+.10*dip-.06*ss(-.3,0,t);P[F.cpitch]=.10+.16*dip-.20*ss(-.35,0,t);P[F.hpitch]=fa==='eyes'?.55:key([[-1.05,.0],[-.5,-.20],[0,-.24],[.8,-.20]],t);P[F.hyaw]=0;
 const up=ss(-.20,-.01,t)*(1-ss(.10,.26,t)); feet(P,w,-.035,-w,.05,ANK+.055*up,ANK+.055*up,.55*up,.55*up); for(const q of [F.L,F.R]){P[q+4]=.10;P[q+6]=.12} P[F.py]+=.082*up*k;
 if(J){ const tu=sqrt(2*J/G),q=t+tu*.92; let y=0;if(q>0&&q<2*tu){y=sqrt(2*G*J)*q-G/2*q*q} P[F.ry]=y; const a=ss(0,.10,q)*(1-ss(2*tu-.10,2*tu,q)); feet(P,w,-.045-.05*a,-w,.04-.05*a,ANK+.02*a,ANK+.03*a,mix(.55*ss(-.16,0,q),.72,a)*(q<2*tu?1:0),mix(.55*ss(-.16,0,q),.66,a)*(q<2*tu?1:0)); const la=ss(2*tu-.02,2*tu+.08,q)*(1-ss(2*tu+.10,2*tu+.45,q)); P[F.py]-=.10*la;P[F.cpitch]+=.12*la;
  P[F.py]+=.02*a }
 if(o.lean)P[F.cpitch]-=o.lean;
 // the ball: pocket, up past the face, set point over the forehead, away
 const lo=fa==='low'?-.24:0; const b=K3([[-1.05,-.055,.90,.29],[-.80,-.065,.87,.29],[-.60,-.085,1.03,.30],[-.44,-.105,1.29,.265],[-.30,-.115,1.415+lo,.215],[-.18,-.115,1.445+lo,.215],[-.09,-.115,1.535+lo,.27],[0,-.110,1.655+lo*.8,.40]],min(0,t)); const q=t<-.80?-1:t<-.30?mix(-1,0,ss(-.80,-.30,t)):t<0?ss(-.20,0,t):1+(fa==='follow'?0:ss(0,.13,t));
 const hb=t>0?[b[0]*.9,b[1]-.02+(fa==='follow'?-.35*ss(.02,.25,t):0),b[2]+.03]:b; shotHands(P,hb,q,{elbow:o.elbow??(fa==='elbow'?1:0),two:fa==='two'});
 if(t>0){ // the guide hand stays up for a moment, then both arms come down
  const h=F.HL,m=ss(0,.25,t);P[h+1]+=.05*m;P[h+2]-=.05*m;P[h+3]-=.10*m;const d=ss(SHOT.hold,SHOT.end,t);P[F.HR]=P[F.HL]=1-d; P[F.AR]=P[F.AL]=mix(1.6,.15,d);P[F.AR+3]=P[F.AL+3]=.5 }
 P.ball=t<=0?b:null; return b }
// ---------------------------------------------------------------- lay-up. right step, left step, up off the left foot, right knee high
export const LAY={start:-.98,T1:-.98,T2:-.66,OFF:-.36,LAND:.40,v:2.75};
// how far the body still has to go to the place where the ball leaves the hand
export const layZ=t=>t<0?LAY.v*t*(1-.10*ss(-.36,0,t)):LAY.v*.70*t*(1-.45*ss(.35,.8,t));
export function layup(P,t,o={}){ const time=o.time||0,H0=o.jump||.42,V=o.v||1; idle(P,time); const z=q=>layZ(q)*V,root=z(t),off=LAY.OFF,tu=-off,vy=2*H0/tu*.98,g=2*H0/tu/tu; let y=0; const q=t-off; if(q>0){y=vy*q-g/2*q*q;if(y<0)y=0} P[F.ry]=y;
 const step=(tl,tt,x,lift,prev)=>{ // where a foot is: in the air to its place, on the floor, then behind
  const land=z((tl+tt)/2)+.02; if(t<tl){const u=ss(tl-.34,tl,t);return [x,ANK+lift*sin(PI*sat((t-tl+.34)/.34)),mix(root-.42,land,u)-root,mix(.8,-.22,u)]} if(t<tt)return [x,ANK+.07*ss(tt-.14,tt,t),land-root,-.22*(1-ss(tl,tl+.08,t))+.75*ss(tt-.14,tt,t)]; return null };
 const Rf=step(-.98,-.70,-.09,.12),Lf=step(-.66,off,.08,.14), kn=ss(-.60,-.20,t)*(1-ss(.18,.40,t)),air=ss(off,off+.12,t)*(1-ss(.26,.42,t)),down=ss(.30,.42,t);
 const r=Rf||[-.09,ANK,.02,0],l=Lf||[.08,ANK,0,0]; if(!Rf){const u=ss(-.70,-.30,t);const a=[-.09,mix(ANK+.07,.50,u),mix(-.38,.30,u),mix(.75,.35,u)],c=[-.12,ANK,.10,0];for(let i=0;i<4;i++)r[i]=mix(a[i],c[i],ss(.12,.40,t))}
 if(!Lf){const u=ss(off,off+.16,t),a=[.085,mix(ANK+.07,.17,u),mix(-.22,-.20,u),mix(.75,1.0,u)],c=[.10,ANK,-.04,0];for(let i=0;i<4;i++)l[i]=mix(a[i],c[i],ss(.14,.40,t))} for(let i=0;i<4;i++){P[F.R+i]=r[i];P[F.L+i]=l[i]}
 const cr=ss(-1.0,-.75,t)*(1-ss(-.42,-.28,t)),la=ss(.38,.50,t)*(1-ss(.55,.95,t)); P[F.py]=-.05-.055*cr-.12*la+.03*air;P[F.ppitch]=.16*(1-ss(-.4,-.1,t))+.10*la;P[F.cpitch]=mix(.34,-.10,ss(-.55,-.05,t))+.25*la;P[F.cyaw]=mix(-.22,.24,ss(-.45,0,t))*(1-ss(.3,.7,t));P[F.croll]=.16*ss(-.35,0,t)*(1-ss(.2,.5,t));P[F.pyaw]=.10*ss(-.5,0,t)*(1-ss(.3,.6,t));P[F.hpitch]=mix(.05,-.52,ss(-.75,-.35,t))*(1-ss(.4,.8,t));
 const b=K3([[-1.05,-.24,.72,.20],[-.85,-.20,.86,.24],[-.62,-.14,.92,.26],[-.42,-.12,1.10,.28],[-.24,-.13,1.40,.27],[-.10,-.13,1.62,.27],[0,-.125,1.72,.32]],min(0,t)); const u=ss(-.45,-.12,t);
 const two=ss(-1.0,-.86,t)*(1-ss(-.22,-.12,t)); onBall(P,F.HR,b,[mix(-.55,-.05,u),mix(.0,-.70,u),mix(-.80,-.68,u)],[0,mix(.35,1,u),mix(1,-.45,u)+ss(-.1,0,t)*.55],1,mix(.06,.115,ss(-.12,0,t)),.1,.34,.32,.45); P[F.HR+14]=.62*u;
 onBall(P,F.HL,b,[.95,-.15,.0],[0,.5+u*.5,.8-u*.6],two,.06,.25,.24,.22,.35); P[F.AL]=mix(.6,1.05,u);P[F.AL+1]=.55;P[F.AL+3]=1.35;P[F.AL+2]=.5;P[F.HL+14]=.12;
 if(t>0){const d=ss(.12,.60,t);P[F.HR]=1-d;P[F.AR]=mix(2.4,.2,d);P[F.AR+1]=.2;P[F.AR+3]=.4;P[F.HR+7]=0;P[F.HR+8]=mix(.8,.2,ss(0,.12,t));P[F.HR+9]=mix(.2,.98,ss(0,.12,t));P[F.HR+5]=mix(.1,-.9,ss(0,.12,t));P[F.HR+6]=mix(1,.2,ss(0,.12,t))} P.ball=t<=0?b:null; return b }
// ---------------------------------------------------------------- passing. t from letting go
export const PASS={start:-.46,end:.55};
export function pass(P,t,kind='chest',o={}){ const time=o.time||0; stance(P,time,.34,.13); const st=o.fault==='step'?0:ss(-.30,-.02,t)*(1-ss(.30,.55,t)); P[F.pz]+=.13*st;feet(P,.12,.30*st+.02,-.13,-.06-.04*st,ANK+.07*sin(PI*sat((t+.30)/.28))*(st<.99?1:0),ANK+.035*st,0,.45*st);P[F.py]-=.02*st;
 const k=kind==='bounce'?[[-.46,0,.98,.25],[-.18,0,.99,.20],[0,0,.86,.56]]:kind==='over'?[[-.46,0,1.10,.25],[-.26,0,1.55,.12],[-.14,0,1.60,.06],[0,0,1.60,.42]]:[[-.46,0,1.02,.25],[-.17,0,1.07,.185],[0,0,1.12,.60]]; const b=K3(k,min(0,t)),e=ss(-.13,.0,t),th=ss(-.05,.10,t);
 P[F.cpitch]+=kind==='over'?mix(-.12,.22,ss(-.14,.06,t)):kind==='bounce'?.16*e:.04*e;P[F.hpitch]=-.10; const hb=t>0?[b[0],b[1]-(kind==='bounce'?.03:0),b[2]+.015]:b, back=mix(-.55,-.80,e);
 for(const [h,s] of [[F.HL,1],[F.HR,-1]]){ if(kind==='over')onBall(P,h,hb,[s*.80,-.12,mix(-.42,-.62,e)],[0,1,mix(-.25,.45,e)+th*.6],1,mix(.06,.10,e),.35,.30,.28,.4); else onBall(P,h,hb,[s*.86,.10,back],[-s*.10,mix(.55,kind==='bounce'?-.35:.05,e),1],1,mix(.06,.11,e),mix(.62,.35,e),.28,.26,.45);
  if(t>0){P[h+4]=mix(P[h+4],s*.55,th);P[h+5]=mix(P[h+5],-.75,th);P[h+1]+=s*.02*th;P[h+11]=.12;P[h+12]=.16} } P[F.HL+14]=P[F.HR+14]=kind==='over'?.5:.06;
 if(o.fault==='one'){P[F.HL]=1-ss(-.35,-.2,t)} const d=ss(.26,.55,t);P[F.HL]*=1-d;P[F.HR]*=1-d;P[F.AL]=P[F.AR]=mix(1.2,.3,d);P[F.AL+3]=P[F.AR+3]=.7; P.ball=t<=0?b:null; return b }
// hands out to meet a ball at p (own frame); g: 0 reaching, 1 the ball is home at the chest
export function receive(P,time,p,g,w=1){ stance(P,time,.40,.15); const h=[0,1.02,.25],y=min(1.75,max(.55,p[1])),z=min(.50,max(.30,p[2])),q=[mix(max(-.35,min(.35,p[0])),h[0],g),mix(y,h[1],g),mix(z,h[2],g)]; P[F.cyaw]=q[0]*.7;P[F.hpitch]=(1.35-p[1])*.45;P[F.py]-=.10*sat((.95-p[1])*1.6)*(1-g);P[F.cpitch]+=.22*sat((.95-p[1])*1.6)*(1-g);
 const lowb=y<.85; for(const [k,s] of [[F.HL,1],[F.HR,-1]])onBall(P,k,q,[s*mix(.62,.88,g),lowb?-.25:.05,mix(-.80,-.45,g)],[-s*.12,mix(lowb?-.4:1,.5,g),mix(.45,1,g)],w,.07,mix(.35,.55,g),.22,.22,.4); return q }
export function chin(P,time,w=1){ stance(P,time,.45,.19); const b=[0,1.10,.22]; for(const [k,s] of [[F.HL,1],[F.HR,-1]])onBall(P,k,b,[s,.05,-.12],[0,.75,.6],w,.06,1.25,.34,.3,.4); return b }
// ---------------------------------------------------------------- defence
// slide: ph 0..1 of a step, dir 1 to his left; S: metres in one step
export const SLIDE=.52; export function slide(P,time,ph,dir,v,o={}){ const c=o.high?.05:.95; stance(P,time,c,.0); const S=SLIDE*sat(v/1.6)+.0001,u=ph*S,a=ss(0,.46,ph)*S,b=ss(.52,1,ph)*S,W=o.high?.12:.255,lx=dir>0?a:b,rx=dir>0?b:a,h=.045*sat(v); P[F.L]=W+dir*(lx-u)+dir*S*.0;P[F.R]=-W+dir*(rx-u);P[F.L+1]=ANK+h*sin(PI*sat((dir>0?ph/.46:(ph-.52)/.48)));P[F.R+1]=ANK+h*sin(PI*sat((dir>0?(ph-.52)/.48:ph/.46))); P[F.L+4]=P[F.R+4]=.32;P[F.L+6]=P[F.R+6]=.42;P[F.px]=0;P[F.cpitch]=o.high?.10:.46;P[F.ppitch]=o.high?.05:.30;P[F.hpitch]=0;
 if(o.cross){P[F.L]+=dir*.30*sin(TAU*ph);P[F.R]-=dir*.30*sin(TAU*ph);P[F.L+2]=.12;P[F.R+2]=-.12}
 const f=.03*sin(time*7); for(const [h2,s] of [[F.HL,1],[F.HR,-1]])setHand(P,h2,o.drop?0:1,[s*(.46+f*s),.93+f+(o.hi===s?.55:0),.24],[s*.10,.12,1],[s*.75,.75,.25],.30,.12,.14,.05); return P }
export function reach(P,t,s,p,time){ const w=ss(0,.12,t)*(1-ss(.20,.42,t)),h=s>0?F.HL:F.HR; P[h]=max(P[h],w);const q=[P[h+1],P[h+2],P[h+3]];setHand(P,h,1,[mix(q[0],p[0],w),mix(q[1],p[1],w),mix(q[2],min(.62,p[2]),w)],[-s*.3,.5,.6],[-s*.2,-.1,1],.2,.2,.2,.1);P[F.cpitch]+=.16*w;P[F.pz]+=.08*w;return P }
// hands straight up: a contest from the floor, or a jump. y: height of the jump
export function contest(P,time,w,y=0,s=-1){ stance(P,time,.35*(1-w)+.1,.16);P[F.ry]=y;const a=sat(y*6);for(const o of [F.L,F.R]){P[o+3]=.65*a;P[o+1]+=.03*a} for(const [h,k] of [[F.HL,1],[F.HR,-1]]){const m=k===s?1:.55;setHand(P,h,w,[k*mix(.20,.12,m),mix(1.0,1.60+.05*a,w*m),.20],[0,-.05,1],[k*.05,1,.12],.12,.06,.08,.0);P[h+14]=.6*w*m} P[F.hpitch]=-.30*w;P[F.cpitch]=mix(P[F.cpitch],-.04,w);return P }
// ---------------------------------------------------------------- rebound: hold him off, look, jump, catch it high, bring it to the chin
export function boxout(P,time,push=0){ stance(P,time,1.0,.27);P[F.pz]=-.10-.04*push;P[F.ppitch]=.26;P[F.cpitch]=.22;P[F.hpitch]=-.50;P[F.L+4]=P[F.R+4]=.35;P[F.L+6]=P[F.R+6]=.5;for(const [a,k] of [[F.AL,1],[F.AR,-1]]){P[a]=-.10;P[a+1]=1.30+.06*sin(time*5+k);P[a+2]=0;P[a+3]=1.45} return P }
export function rebound(P,t,o={}){ // t: 0 when the hands meet the ball. p: the ball in the own frame, y above the floor
 const J=o.jump||.36,tu=sqrt(2*J/G),q=t+tu;stance(P,o.time||0,.8,.18); let y=0;if(q>0&&q<2*tu)y=sqrt(2*G*J)*q-G/2*q*q;P[F.ry]=y;const a=ss(0,.12,q)*(1-ss(2*tu-.12,2*tu,q)),cr=ss(-.42,-.12,q)*(1-ss(-.10,.02,q)),up=ss(-.15,.12,q),la=ss(2*tu-.02,2*tu+.1,q)*(1-ss(2*tu+.15,2*tu+.5,q)); P[F.py]=mix(P[F.py],-.02,up)-.06*cr-.13*la;P[F.ppitch]=mix(P[F.ppitch],.04,up)+.1*la;P[F.cpitch]=mix(P[F.cpitch],-.08,up)+.35*ss(tu,2*tu+.1,q)*(1-ss(2*tu+.4,2*tu+.7,q));P[F.hpitch]=mix(-.55,.05,ss(0,.35,t));
 for(const [f,k] of [[F.L,1],[F.R,-1]]){P[f+3]=.7*a;P[f+2]-=.10*a;P[f+1]+=.05*a} const g=ss(.02,.34,t),r=ss(-.30,-.03,t),p=o.p||[0,1.95,.18],b=[mix(p[0],0,g),mix(min(1.80,p[1]-y),1.10,g),mix(p[2],.22,g)]; const free=(o.miss?1-ss(.05,.4,t):1);
 for(const [h,s] of [[F.HL,1],[F.HR,-1]]){onBall(P,h,b,[s*mix(.80,1,g),mix(-.25,.05,g),mix(-.40,-.12,g)],[0,mix(1,.75,g),mix(.2,.6,g)],r*free,.07,mix(.3,1.25,g),.28,.26,.4);P[h+14]=.6*r*(1-g)} P[F.AL]=P[F.AR]=mix(-.5,1.8,up);P[F.AL+1]=P[F.AR+1]=.4;P[F.AL+3]=P[F.AR+3]=.8; P.ball=t>=0&&!o.miss?b:null; return b }
// running with the ball or without: the legs of the run, the hands of whatever is laid over it
export function moveBody(P,time,v,mx,mz,ph,deep=.3){ const B=moveBody.b=moveBody.b||defaultPose();stance(P,time,.25+.5*deep,.14); const w=ss(.15,.9,v); if(w>0){run(B,v,mx,mz,ph,{low:deep*.9});B[F.cpitch]+=.10+.22*deep;B[F.py]-=.03+.06*deep;B[F.hpitch]=-.02;lerpPose(P,P,B,w)} return P }

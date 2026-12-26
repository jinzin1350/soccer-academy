// How a swimmer moves: the recorded arms and body, with the legs, the roll and the head added for the water.
import * as T from 'three'; import {newPose,pid,PB} from './body.js'; import {arm as crawlArm,reach,lift,setRest} from './crawl.js'; import {moves} from './moves.js'; import REST from './rest.json'; setRest(Object.fromEntries(Object.entries(REST).map(([k,o])=>[k,Object.fromEntries(Object.entries(o).map(([n,v])=>[n,new T.Vector3(...v)]))])));
const {sin,cos,PI,max,min,abs,exp}=Math,mix=(a,b,t)=>a+(b-a)*t,sat=x=>min(1,max(0,x)),ss=(a,b,x)=>{x=sat((x-a)/(b-a));return x*x*(3-2*x)},Q=T.Quaternion,V=T.Vector3; const X=new V(1,0,0),Y=new V(0,1,0),Z=new V(0,0,1),q=new Q,q2=new Q,B=n=>pid(n);
const UP=PB.map((n,i)=>i).filter(i=>/chest|neck|head|clav|arm|fore|hand/.test(PB[i])),ARM=s=>['clav','arm','fore','hand'].map(n=>pid(n+s)),ALL=PB.map((_,i)=>i);
const rot=(P,l,ax,a)=>{q.setFromAxisAngle(ax,a);for(const i of l)P[i].premultiply(q)};
// lying face down, head towards +z: the rest body turned over. face up for backstroke
export const PRONE=new Q().setFromAxisAngle(X,PI/2),SUPINE=new Q().setFromAxisAngle(new V(0,0,1),PI).multiply(new Q().setFromAxisAngle(new V(1,0,0),PI/2)); 
// one leg: a = thigh angle from the body line (+ is towards the belly), k = knee bend, f = how far the foot points, o = opened to the side, t = turned out
const tq=new Q,sq=new Q;export function leg(P,s,base,a,k,f,o=0,t=0,ko=0){ const S=s==='L'?1:-1; tq.copy(base).multiply(q.setFromAxisAngle(Z,S*o)).multiply(q.setFromAxisAngle(X,-a)).multiply(q.setFromAxisAngle(Y,S*t));P[B('thigh'+s)].copy(tq);sq.copy(tq).multiply(q.setFromAxisAngle(X,k)).multiply(q.setFromAxisAngle(Z,S*ko));P[B('shin'+s)].copy(sq);P[B('foot'+s)].copy(sq).multiply(q.setFromAxisAngle(X,f)) }
// flutter kick: the hip leads, the knee follows like a whip, the foot is long and loose
export function flutter(P,base,ph,amp=1,back=false){ for(const s of 'LR'){const u=2*PI*ph+(s==='L'?0:PI),d=back?-1:1;const a=(.115+.20*sin(u))*amp,k=(.16+.30*max(0,sin(u+1.35+(back?PI*0:0))))*amp+.03,f=1.24+.16*sin(u+.6);leg(P,s,base,back?a+.02:a,k,f,-.105,-.04)} }
// dolphin kick: a wave that starts in the chest
export function dolphin(P,base,ph,amp=1){ const u=2*PI*ph;for(const s of 'LR')leg(P,s,base,(.02+.30*sin(u-1.5))*amp,(.10+.52*max(0,sin(u-.10)))*amp+.03,1.0+.18*sin(u-.6),-.095,-.05) }
const pose0=newPose(),base=new Q;
// o: ph 0..1 of the stroke, kick 0..1 phase of the legs, breath -1..1 (side), amp of the kick, reach
export const ARMA=ph=>((ph-.46)%1+1)%1; // the left arm's own clock: 0 = its hand goes in
function free(P,o){ if(o.fault==='flat'||o.part==='legs')o.roll=.08;const aL=ARMA(o.ph),flat=c=>Math.tanh(1.5*cos(2*PI*(aL-c)))/.905,r=flat(.82),r2=flat(.81),k=o.roll??1,sh=.92*r*k,hi=.46*r2*k,bend=(n,pit,rol)=>P[B(n)].copy(PRONE).premultiply(q.setFromAxisAngle(X,pit)).premultiply(q.setFromAxisAngle(Z,rol));
 bend('hips',-.03,hi);bend('spine',-.05,mix(hi,sh,.45));bend('chest',-.09,sh); MV=MV||moves({PRONE,SUPINE,leg,flutter});for(const s of 'LR')MV.freeArm(P,s,s==='L'?aL:aL+.5,o.fault);
 base.copy(PRONE).premultiply(q.setFromAxisAngle(X,-.05)).premultiply(q.setFromAxisAngle(Z,hi));flutter(P,base,o.kick,.72*(o.amp??1)); // the head stays still and looks down. To breathe it rolls with the shoulder until the whole mouth is in the air: the crown stays low, the chin comes up
 const b=o.breath||0,c=abs(b);P[B('head')].copy(PRONE).premultiply(q.setFromAxisAngle(X,-.20*(1-c))).premultiply(q.setFromAxisAngle(Z,b*1.78)).premultiply(q.setFromAxisAngle(X,.28*c));P[B('neck')].slerpQuaternions(P[B('chest')],P[B('head')],.5);return P }
const ARMS=[...'LR'].flatMap(s=>['clav','arm','fore','hand'].map(n=>pid(n+s))),iq=new Q,rel=(P,L,l)=>{iq.copy(L[B('chest')]).invert();for(const i of l)P[i].copy(P[B('chest')]).multiply(q.copy(iq).multiply(L[i]))};
// o.part: 'legs' = arms long in front, only the legs work. 'arms' = legs still, only the arms work. o.fault: one thing that is wrong
export function swim(P,name,o){ P.dy=0;P.mouth=0;P.pitch=0;MV=MV||moves({PRONE,SUPINE,leg,flutter});const F=o.fault;if(name==='free')free(P,o);else MV[name](P,o); const back=name==='back',alt=name==='free'||back;
 if(o.part==='legs'){const L=back?POSE.lineUp:POSE.line;rel(P,L,ARMS);if(name!=='fly')for(const n of ['neck','head'])P[B(n)].copy(L[B(n)]);P.mouth=0}
 else if(o.part==='arms')for(const s of 'LR'){base.copy(P[B('hips')]);leg(P,s,base,back?-.02:.03,.05,1.15,-.125,-.03)}
 if(!F)return P; base.copy(P[B('hips')]);
 if(F==='knees')for(const s of 'LR'){const u=2*PI*o.kick*.7+(s==='L'?0:PI);if(alt)leg(P,s,base,.42+.40*sin(u),.95+.55*sin(u+.5),1.1,-.09,0)}
 if(F==='toes'&&name!=='breast')for(const s of 'LR')P[B('foot'+s)].copy(P[B('shin'+s)]).multiply(q.setFromAxisAngle(X,.02));
 if(F==='headup'){if(back){for(const [n,a] of [['neck',-.45],['head',-.95]])P[B(n)].copy(SUPINE).premultiply(q.setFromAxisAngle(X,a));P.pitch=-.13;P.dy-=.03}else{for(const [n,a] of [['neck',-.55],['head',-1.12]])P[B(n)].copy(PRONE).premultiply(q.setFromAxisAngle(X,a));P.pitch=-.17;P.dy-=.02}}
 if(F==='sit'){for(const s of 'LR'){const u=2*PI*o.kick+(s==='L'?0:PI);leg(P,s,base,.50+.16*sin(u),.45+.25*max(0,sin(u+1.3)),1.2,-.10)}P[B('hips')].premultiply(q.setFromAxisAngle(X,-.30));P[B('spine')].premultiply(q.setFromAxisAngle(X,-.16));P.dy-=.14}
 if(F==='sink'){P.pitch=-.24;P.dy-=.05} return P}
let MV=null;
export let FR=.82,BR=1.69,FW=0,FW1=0,FK=0,FB=-1.07; export const tune=o=>{({FR=FR,BR=BR,FW=FW,FW1=FW1,FK=FK,FB=FB}=o)};

// ---- made poses (start, dive, glide, turn, touch): built down the body, each joint turned from its parent
const R0=new Q,u1=new V,u2=new V,cq=new Q,E=new T.Euler,eq=(x,y=0,z=0)=>new Q().setFromEuler(E.set(x,y,z,'YXZ'));let AX=null;export const setAxes=a=>{AX=a};
// spec: root pitch, spine/chest/neck/head bends (+ = forward), arms [up x,y,z , fore x,y,z, twist], legs [thigh forward, knee, foot, out]
export function make(sp){ const P=newPose(),g=n=>P[B(n)],put=(n,pa,l)=>g(n).copy(pa).multiply(l);const root=new Q().copy(sp.face==='up'?SUPINE:sp.face==='stand'?R0:PRONE).premultiply(eq(sp.pitch||0));g('hips').copy(root);put('spine',root,eq(sp.spine||0,sp.turn||0));put('chest',g('spine'),eq(sp.chest||0,sp.turn||0));put('neck',g('chest'),eq(sp.neck||0,sp.hy||0));put('head',g('neck'),eq(sp.head||0,sp.hy||0));
 for(const s of 'LR'){const S=s==='L'?1:-1,a=sp['arm'+s]||sp.arm,l=sp['leg'+s]||sp.leg;put('clav'+s,g('chest'),eq(0,0,S*(a.lift||0)));const aim=(n,d,tw)=>{u1.set(S*d[0],d[1],d[2]).normalize();u2.copy(AX[n+s]);q.setFromUnitVectors(u2,u1);q2.setFromAxisAngle(u2,S*tw);g(n+s).copy(g('chest')).multiply(q).multiply(q2)};aim('arm',a.u,a.t||0);aim('fore',a.f||a.u,(a.t||0)+(a.ft||0));g('hand'+s).copy(g('fore'+s)).multiply(eq(a.w||0));leg(P,s,root,l[0],l[1],l[2],l[3]??-.095,l[4]||0)}
 return P }
export function blend(O,A,C,t){for(let i=0;i<O.length;i++)O[i].slerpQuaternions(A[i],C[i],t);return O} export const copyP=(O,A)=>{for(let i=0;i<O.length;i++)O[i].copy(A[i]);return O};
export const POSE={};export function makePoses(){ const up={u:[-.13,1,.12],f:[-.30,1,.06],lift:.46,t:0,ft:0};
 POSE.line=make({arm:up,leg:[.05,.02,1.05],head:.0,neck:.05});
 POSE.lineUp=make({face:'up',arm:up,leg:[.05,.02,1.05]});
 POSE.stand=make({face:'stand',arm:{u:[.22,-1,.05],f:[.14,-1,.22]},leg:[0,0.02,0,.02]});
 POSE.marks=make({face:'stand',pitch:1.35,spine:.42,chest:.34,neck:.10,head:.25,arm:{u:[.10,-.25,1],f:[.02,-.12,1],t:.0},legL:[1.35-.10,.62,-.52,.02],legR:[1.35-.72,1.05,.10,.02]});
 POSE.launch=make({face:'stand',pitch:1.12,spine:.06,chest:.02,neck:-.35,head:-.2,arm:{u:[.10,.35,1],f:[.02,.45,1],lift:.2},legL:[.28,.10,.55],legR:[-.10,.35,.8]});
 POSE.pike=make({arm:up,leg:[.42,.03,1.05],spine:.14,chest:.10});
 POSE.tuck=make({spine:.55,chest:.55,neck:.35,head:.35,arm:{u:[.22,-.35,.9],f:[.10,.75,.7]},leg:[2.05,2.15,.5,.02]});
 POSE.plant=make({face:'up',spine:.12,chest:.06,arm:{u:[.10,1,.25],f:[-.16,1,.10],lift:.36},leg:[1.45,1.72,-.10,.05]});
 POSE.touch=make({armL:{u:[.02,1,.10],f:[0,1,.06],lift:.42},armR:{u:[.18,-1,.12],f:[.08,-1,.18]},leg:[.02,.12,1],turn:.22,neck:-.2,head:-.35});
 POSE.hang=make({face:'stand',armL:{u:[.55,.10,1],f:[.05,.55,1],lift:.1},armR:{u:[.5,-.5,.5],f:[.35,-.1,.9]},legL:[.35,.7,.6,.10],legR:[.10,.45,.7,.08]});
 POSE.cheer=make({face:'stand',armL:{u:[.45,1,.12],f:[.18,1,.25],lift:.35,t:.6},armR:{u:[.7,-.1,.6],f:[.5,.25,.85]},neck:-.12,head:-.12,legL:[.35,.7,.6,.10],legR:[.10,.45,.7,.08]});
 POSE.push=make({face:'up',arm:up,leg:[.06,.06,.9]});
 POSE.pushB=make({face:'prone',arm:up,leg:[.06,.06,.9]});
 POSE.sloppy=make({armL:{u:[.75,1,.25],f:[.55,1,.1]},armR:{u:[.75,1,.25],f:[.55,1,.1]},legL:[.12,.35,.1,.22],legR:[.02,.25,.1,.22],neck:-.35,head:-.55});
 POSE.sloppyUp=make({face:'up',armL:{u:[.75,1,.25],f:[.55,1,.1]},armR:{u:[.75,1,.25],f:[.55,1,.1]},legL:[.28,.35,.1,.20],legR:[.20,.25,.1,.20],neck:.30,head:.35});
 POSE.touch2=make({arm:{u:[.10,1,.12],f:[.04,1,.10],lift:.40},leg:[.03,.10,1.1],neck:-.2,head:-.3});
 POSE.touchB=make({face:'up',armL:{u:[.02,1,.10],f:[0,1,.06],lift:.42},armR:{u:[.18,-1,.12],f:[.08,-1,.18]},leg:[.02,.10,1.1],turn:-.2});
 POSE.open=make({spine:.35,chest:.20,neck:-.2,head:-.3,armL:{u:[.10,1,.55],f:[.04,1,.4],lift:.2},armR:{u:[.3,-.6,.8],f:[.1,.2,1]},leg:[1.85,2.05,.3,.04]});
 return POSE }

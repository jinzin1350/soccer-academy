// One play of flag football, five against five: the snap, the routes, the cover, the pass, the run and the flags.
import {Man,look,NAMES,clamp,mix,pick,nz,HW,GOAL,EZ,MID,NR,G,lob,aim,fly} from './common.js'; const {abs,min,max,PI,hypot,random,round,sin,atan2}=Math;
// the routes, in metres from the line. x: + outside, - inside
export const ROUTES={go:[[0,22]],slant:[[0,2.6],[-7,9]],out:[[0,5.4],[6.5,5.7]],in:[[0,6.4],[-9,6.7]],hook:[[0,6.6],[-.5,5.3]],corner:[[0,6.4],[5.5,13]],post:[[0,6.4],[-5,15]],flat:[[1.6,.6],[6.5,1.4]],cross:[[0,1.4],[-14,3.2]],wheel:[[3.2,.6],[4.2,3],[4.4,18]]};
export const RNAME={go:'Go',slant:'Slant',out:'Out',in:'In',hook:'Hook',corner:'Corner',post:'Post',flat:'Flat',cross:'Cross',wheel:'Wheel'};
export const RTELL={go:'Straight ahead, as fast as you can.',slant:'Three steps, then across to the inside.',out:'Five yards up, then a sharp turn to the sideline.',in:'Six yards up, then a sharp turn to the middle.',hook:'Run up, stop, and turn back to the ball.',corner:'Up, then away to the corner of the end zone.',post:'Up, then towards the middle of the end zone.',flat:'A quick short run to the side.',cross:'Low, from one side to the other.',wheel:'Out to the side, then up along the line.'};
// who stands where: [x, z] from the ball. Side +1: he lines up on the left of the attack (+x)
export const SPOTS={wl:[8.2,-.5],wr:[-8.2,-.5],sl:[4.1,-1.1],sr:[-4.1,-1.1],rb:[1.7,-4.9]};
export const routeOf=(x0,z0,side,r)=>ROUTES[r].map(([dx,dz])=>[clamp(x0+dx*side,-HW+.7,HW-.7),z0+dz]);
export class Drive{ constructor(X,o={}){this.X=X;this.o=o;this.ball=o.ball||X.ball();this.att=o.att||'me';this.def=o.def||'Hawks';this.ev=o.on||(()=>{});const N=NAMES.slice(),s=o.seed||0,nm=i=>N[(i*5+s*3)%N.length];
  const mk=(t,i,n,ex={})=>{const m=new Man(X,n==='You'&&X.dress?.(0,0)||look(n,t,true,ex),0,0,0);m.team=t;m.a.lod(o.lod?.(i)??1);return m};this.names=o.names||{};
  this.qb=mk(this.att,0,this.names.qb||nm(0));this.c=mk(this.att,1,this.names.c||nm(1));this.wr=(o.spots||['wl','wr','sl']).map((k,i)=>{const m=mk(this.att,2+i,this.names[k]||nm(2+i));m.spot=k;m.side=SPOTS[k][0]>0?1:-1;return m});this.d=Array.from({length:o.dn??5},(_,i)=>{const m=mk(this.def,6+i,this.names['d'+i]||nm(6+i));return m});this.all=[this.qb,this.c,...this.wr,...this.d];this.st='set';this.hist=[]}
 show(v){for(const m of this.all)m.a.hide(!v)}
 // z: the line, x: where the ball lies. routes: one for every receiver; cover: 'man' or 'zone'; rush: speed of the rusher, 0 none
 set(z,o={}){const x=this.x0=o.x??0;this.z=z;this.p={cover:'man',rush:4.6,tight:.5,react:.28,dsp:5.0,...o};this.t=0;this.st='set';this.car=null;this.cb=null;this.dead='';this.hist.length=0;this.gone=null;
  for(const m of this.all){m.a.fl=[1,1];m.a.hf=null;m.b=null;m.o={};m.pt=null;m.want=null;m.faceTo=null;m.sp=o.sp||5.3;m.set('ready',.2);m.out=false;m.n=0}
  this.c.place(x,z-.55,0).set('snap');this.c.t=-9;this.qb.place(x,z-5.0,0).set('idle');this.wr.forEach((m,i)=>{const s=SPOTS[m.spot];m.place(clamp(x+s[0],-HW+1.2,HW-1.2),z+s[1],0);m.r=(o.routes||['go','slant','out'])[i];m.way0=m.r==='block'||m.r==='take'?null:routeOf(m.a.x,z,m.side,m.r)});
  const D=this.d,dd=o.depth??4.2;this.rusher=this.p.rush&&D.length>3?D[0]:null;const L=this.rusher?D.slice(1):D.slice();if(this.rusher)this.rusher.place(x+(random()<.5?1.6:-1.6),z+6.6,PI);
  L.forEach((m,i)=>{const w=this.wr[i];if(w&&this.p.cover==='man'){m.g=w;m.place(w.a.x-w.side*.5,z+dd+(w.spot[0]==='s'?-.6:0),PI)}else if(this.p.cover==='man'){m.g=null;m.zone=[x+(i>3?2.5:i===this.wr.length&&L.length>i+1?-2.5:0),z+min(12,GOAL+EZ-2-z)];m.place(...m.zone,PI)}else{const n=L.length,q=n===5?[[7,5],[-7,5],[0,6.5],[4,12.5],[-4,12.5]]:n===4?[[6.2,5],[-6.2,5],[3.4,12],[-3.4,12]]:n===3?[[6.5,5.5],[-6.5,5.5],[0,11]]:[[4.5,6],[-4.5,6]];m.g=null;m.zone=[clamp(x+q[i][0],-HW+1.5,HW-1.5),min(GOAL+EZ-1.5,z+q[i][1])];m.place(...m.zone,PI)}});
  this.ball.flight.on=false;this.ball.visible=true;this.ball.position.set(x,.12,z);aim(this.ball,[0,.1,1]);return this}
 hike(){if(this.st!=='set')return;this.st='snap';this.c.t=-.25;this.snapped=false}
 // seconds since the snap
 get clock(){return this.st==='set'?0:this.t}
 // throw to a receiver. lead: 0 exactly right, + too far; h: how high
 pass(i,o={}){if(this.st!=='drop'||!this.qb.b)return false;const w=typeof i==='number'?this.wr[i]:i,q=this.qb;let T=.6,p=[w.a.x,w.a.z];const wd=o.quick?.46:.62;for(let k=0;k<6;k++){p=w.ahead(T+wd+(o.lead||0));const d=hypot(p[0]-q.a.x,p[1]-q.a.z);T=max(.38,d/(o.speed||min(19,12.5+d*.28))*(o.lob?1.45:1))}p=[clamp(p[0]+(o.off?.[0]||0),-HW-1,HW+1),p[1]+(o.off?.[1]||0)];const y=o.y??1.38;this.cp=[p[0],y,p[1]];this.tg=w;this.T=T;q.faceTo=[p[0],p[1]];q.throwTo(this.cp,T,()=>{this.st='air';this.at=0;this.ev('throw',w,T)},{quick:o.quick});this.st='wind';this.wd=wd;return true}
 // hand it over to a receiver who runs past
 hand(i){const w=this.wr[i];if(this.st!=='drop')return false;this.st='give';this.giveTo=w;const q=this.qb;q.set('give',.16);w.path([[q.a.x+.35*w.side,q.a.z+.55]],5);w.set('pocket',.2);return true}
 give(m,t){this.car=m;m.way=null;m.to=null;this.st='run';this.rt=0;this.ev(t,m)}
 over(why,m){if(this.st==='dead')return;this.st='dead';this.dead=why;this.spot=clamp(this.car?this.car.a.z:this.z,0,GOAL);this.endT=0;for(const k of this.all){k.way=null;k.to=null;k.want=null}this.ev(why,m)}
 step(dt){const X=this.X,b=this.ball,q=this.qb;if(this.st!=='set')this.t+=dt;
  if(this.st==='snap'){this.t=0;if(!this.snapped&&this.c.t>=0){this.snapped=true;const p=[this.c.a.x,.42,this.c.a.z-.15],to=[q.a.x-.05,1.12,q.a.z+.32];b.flight.go(p,lob(p,to,.38),{});b.flight.T=.38;q.hands(to).set('grab',.1);this.ev('snap')}if(this.snapped&&b.flight.t>=b.flight.T){q.take(b,.55);q.set('hold',.18);q.faceTo=[this.x0,this.z+12];this.st='drop';this.t=0;q.go(q.a.x,q.a.z-1.3,2.6);for(const w of this.wr)if(w.way0){w.path(w.way0);w.set('run',.1)}}}
  if(this.st==='give'){const w=this.giveTo;if(hypot(w.a.x-q.a.x,w.a.z-q.a.z)<.85){const bb=q.lose();w.take(bb,1);w.set('run',.1);q.set('idle',.3);X.FX.mitt(.4);this.give(w,'handoff')}else if(this.t>4)this.over('sack')}
  if(this.st==='air'){this.at+=dt;const w=this.tg,L=this.T-this.at,cp=this.cp,d=hypot(cp[0]-w.a.x,cp[2]-w.a.z);if(L>0){w.way=null;w.go(cp[0],cp[2],clamp(d/max(.08,L),.4,w.sp*1.22));w.faceTo=L<.55?[b.position.x,b.position.z]:null;if(L<.42){w.hands(cp);w.set('grab',.14)}
    if(!this.chosen){this.chosen=1;const c=this.d.slice().sort((m,n)=>hypot(m.a.x-cp[0],m.a.z-cp[2])-hypot(n.a.x-cp[0],n.a.z-cp[2]));this.near=c[0];this.nr2=c[1]}const n=this.near;if(n&&!n.busy){n.g=null;n.go(cp[0]+(n.a.x>cp[0]?.35:-.35),cp[2]+.25,this.p.dsp*(n.slow||1));if(L<.3&&hypot(n.a.x-cp[0],n.a.z-cp[2])<1.5){n.hands([cp[0],cp[1]+.15,cp[2]]);n.set('grab',.14)}}}
   else{this.chosen=0;w.faceTo=null;const gap=this.near?hypot(this.near.a.x-cp[0],this.near.a.z-cp[2]):9,out=abs(cp[0])>HW+.05||cp[2]>GOAL+EZ,k=this.o.judge?.(gap,d,this)??(d>1.05||out?'miss':gap<.75?random()<.28?'pick':'knock':gap<1.35?random()<.62?'catch':'drop':'catch');
     if(k==='catch'){w.take(b,.02);w.t=.3;X.FX.mitt(1);w.v[0]*=.6;this.give(w,'catch')}else if(k==='pick'){const n=this.near;n.take(b,.02);n.set('grab',.1);n.t=.3;X.FX.mitt(1);this.car=n;this.over('pick',n)}else{const f=b.flight;if(k==='knock'){f.v=[nz()*4,3+random()*2,nz()*4];X.FX.thud(.6)}else if(k==='drop'){f.v=[nz()*2,1.6,1+nz()*2];X.FX.mitt(.4)}w.set('run',.2);this.near?.set('ready',.2);this.over(k==='miss'?'miss':k,w)} } }
  fly(X,b,dt); this.guard(dt); if(this.car&&this.st==='run'){this.rt+=dt;const c=this.car,A=c.a;this.hist.push([A.x,A.z,X.time]);if(this.hist.length>90)this.hist.shift();if(A.z>=GOAL&&c.team===this.att)this.over('touchdown',c);else if(abs(A.x)>HW+.05)this.over('out',c)}
  if(this.st==='drop'&&this.rusher&&!this.noSack){const r=this.rusher;if(hypot(r.a.x-q.a.x,r.a.z-q.a.z)<1.0){this.car=q;this.grabFlag(r,q);this.over('sack',r)}}
  if(this.st==='dead'){this.endT+=dt} for(const m of this.all)m.step(dt) }
 grabFlag(d,c,side){const s=side??(d.a.x>c.a.x?0:1);d.hf=c.a.look.flagC;d.hands(c.a.flagAt(s));d.set('pull',.08);d.t0=-.10;this.X.later(()=>{c.a.fl[s]=0;this.X.FX.rip?.();c.set(c.b?'run':'idle',.2)},.10)}
 // what the defence does
 guard(dt){const P=this.p,ball=this.st==='run';if(this.st==='set'||this.st==='snap'){return}
  if(this.st==='dead'){return} for(const m of this.d){if(m.busy||m.user)continue;
   if(ball){const c=this.car;if(c.team!==this.att){continue}const h=this.hist[max(0,this.hist.length-1-round(P.react*60))]||[c.a.x,c.a.z],d=hypot(m.a.x-c.a.x,m.a.z-c.a.z),ld=clamp(d/7,0,1.1);m.faceTo=null;if(m.beat>0){m.beat-=dt;m.stop();m.want=[m.v[0]*.5,m.v[1]*.3];continue}m.want=null;const vx=c.v[0]*(d>3.2?.7:.15),vz=c.v[1];m.go(clamp(h[0]+vx*ld,-HW,HW),h[1]+vz*ld*1.05+(m.a.z>c.a.z?.25:0),P.dsp*(m.slow||1));
     if(this.auto!==false&&d<1.0&&this.rt>.35){if(c.ju<.62){m.beat=.75;this.ev('beat',m);continue}this.grabFlag(m,c);this.over('flag',m);return} continue}
   if(m===this.rusher){const q=this.qb;m.faceTo=null;if(this.t>.05)m.go(q.a.x+.2,q.a.z+.4,P.rush*(this.st==='wind'?.6:1));if(this.st==='air')m.stop();continue}
   if(this.st==='air'&&m===this.near)continue;
   if(m.g){const w=m.g,l=P.tight;/* he runs with his man, a little behind, between him and the goal */const x=w.a.x-w.side*.35+w.v[0]*(-l*.55),z=w.a.z+mix(.4,1.6,P.cush??.4)+w.v[1]*(-l*.55)+(this.t<.8?1.8*(1-this.t/.8):0);m.faceTo=hypot(...w.v)>3.5&&w.a.z>m.a.z-1.2?null:[w.a.x,w.a.z];m.go(x,min(GOAL+EZ-.4,z),P.dsp)}
   else if(m.zone){let best=null,bd=5.2;for(const w of this.wr){const d=hypot(w.a.x-m.zone[0],w.a.z-m.zone[1]);if(d<bd){bd=d;best=w}}const t=best?[mix(m.zone[0],best.a.x,.62),mix(m.zone[1],best.a.z+.8,.62)]:m.zone;m.faceTo=[this.qb.a.x,this.qb.a.z];m.go(t[0],min(GOAL+EZ-.5,t[1]),P.dsp*.85)} } }
 // how free is a receiver, if the ball came now: metres to the nearest defender where they would meet
 open(i,lag=.6){const w=this.wr[i],d0=hypot(w.a.x-this.qb.a.x,w.a.z-this.qb.a.z),T=lag+d0/15,p=w.ahead(T);let g=99;for(const m of this.d){if(m===this.rusher)continue;const d=max(0,hypot(m.a.x-p[0],m.a.z-p[1])-this.p.dsp*max(0,T-.75)*.55);g=min(g,d)}return g} }

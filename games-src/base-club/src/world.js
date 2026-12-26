// How a ball flies: a pitch to the plate, a hit over the field, a throw to a base
import {FENCE,ZONE} from './place.js'; import {R} from './ball.js'; const {sin,cos,min,max,hypot,sqrt,PI,abs,atan2}=Math; export const G=9.81;
// from p to q in T seconds: the start speed
export const lob=(p,q,T)=>[(q[0]-p[0])/T,(q[1]-p[1]+G/2*T*T)/T,(q[2]-p[2])/T];
export class Flight{ constructor(){this.on=false;this.ev=[];this.p=[0,1,0];this.v=[0,0,0];this.roll=0}
 go(p,v,o={}){this.p=[...p];this.v=[...v];this.o=[...p];this.t=0;this.n=0;this.on=true;this.ev.length=0;this.drag=o.drag??0;this.grav=o.grav??G;this.wall=o.wall!==false;this.over=false;this.fence=false;this.land=null;return this}
 step(dt){ if(!this.on)return;let h=dt;while(h>1e-6){const d=min(h,.012);h-=d;this.t+=d;const p=this.p,v=this.v,s=hypot(...v),k=1-this.drag*s*d;v[0]*=k;v[1]*=k;v[2]*=k;v[1]-=this.grav*d;for(let i=0;i<3;i++)p[i]+=v[i]*d;
   if(p[1]<R&&v[1]<0){p[1]=R;const V=-v[1];if(!this.land)this.land=[p[0],p[2]];if(V>.7){v[1]=V*.44;v[0]*=.87;v[2]*=.87;this.n++;this.ev.push(['ground',V])}else{v[1]=0;const f=max(0,1-d*(.30+.8/(hypot(v[0],v[2])+.4)));v[0]*=f;v[2]*=f}}
   const r=hypot(p[0],p[2]);if(this.wall&&r>FENCE-.25&&!this.over&&p[2]>abs(p[0])-3){if(p[1]>2.3){this.over=true;this.ev.push(['over',0])}else{const n=[p[0]/r,p[2]/r],q=v[0]*n[0]+v[2]*n[1];if(q>0){v[0]-=1.45*q*n[0];v[2]-=1.45*q*n[1];p[0]=n[0]*(FENCE-.27);p[2]=n[1]*(FENCE-.27);this.fence=true;this.ev.push(['wall',q])}}} } }
 place(m){m.position.set(...this.p);const s=hypot(...this.v);m.rotation.x+=s*.03;m.rotation.z+=s*.011;m.visible=true} }
// a hit ball without the fielders: where and when it comes down
export function carry(p,v,drag){ const f=new Flight().go(p,v,{drag,wall:false});let top=0;for(let i=0;i<900&&!f.land;i++){f.step(1/60);top=max(top,f.p[1])}return {x:f.land?.[0]??f.p[0],z:f.land?.[1]??f.p[2],t:f.t,top,d:hypot(f.p[0],f.p[2])} }
export const DRAG=.0052;
// e: timing, -1 early .. 1 late (0 middle). h: how much under (+) or over (-) the ball, in ball sizes. pw: strength 0..1
export function hit(p,e,h,pw,n=()=>0){ const q=max(0,1-e*e*.55-h*h*.30),sp=(15+20*pw)*(.35+.65*q)+n()*1.0,spray=(-e*46+n()*5)*PI/180,la=(14+h*30+n()*3)*PI/180; return {v:[-sin(-spray)*cos(la)*sp,sin(la)*sp,cos(spray)*cos(la)*sp],sp,la:la*180/PI,spray:spray*180/PI,q} }
export const fair=(x,z)=>z>=abs(x)-.04; export const inZone=(x,y,m=0)=>abs(x)<=ZONE.w+R+m&&y>=ZONE.lo-R-m&&y<=ZONE.hi+R+m;
// the pitch: from the hand to the point q at the plate. mph-like speed s (metres a second); drop: how much more it falls than a straight ball
export function pitchTo(p,q,s,drop=0){ const T=hypot(q[0]-p[0],q[2]-p[2])/s,g=G*(.55+drop);return {T,g,v:[(q[0]-p[0])/T,(q[1]-p[1]+g/2*T*T)/T,(q[2]-p[2])/T]} }

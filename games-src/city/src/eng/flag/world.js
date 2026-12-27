// How the ball flies: a pass with a spin, a bounce on its points
import {R} from './ball.js'; import * as T from 'three'; const {sin,cos,min,max,hypot,random}=Math; export const G=9.81;
// from p to q in T seconds: the start speed
export const lob=(p,q,T,g=G)=>[(q[0]-p[0])/T,(q[1]-p[1]+g/2*T*T)/T,(q[2]-p[2])/T]; const A=new T.Vector3,Z=new T.Vector3(0,0,1),q1=new T.Quaternion;
export class Flight{ constructor(){this.on=false;this.ev=[];this.p=[0,1,0];this.v=[0,0,0];this.roll=0;this.wob=0}
 go(p,v,o={}){this.p=[...p];this.v=[...v];this.o=[...p];this.t=0;this.n=0;this.on=true;this.ev.length=0;this.grav=o.grav??G;this.land=null;this.wob=o.wob||0;this.sp=[0,0,0];return this}
 step(dt){ if(!this.on)return;let h=dt;while(h>1e-6){const d=min(h,.012);h-=d;this.t+=d;const p=this.p,v=this.v;v[1]-=this.grav*d;for(let i=0;i<3;i++)p[i]+=v[i]*d; if(p[1]<R&&v[1]<0){p[1]=R;const V=-v[1];if(!this.land)this.land=[p[0],p[2]];if(V>.8){v[1]=V*(.30+.35*random());const k=.55+.2*random(),a=(random()-.5)*1.1,c=cos(a),s=sin(a),x=v[0],z=v[2];v[0]=(x*c-z*s)*k;v[2]=(x*s+z*c)*k;this.n++;this.sp=[(random()-.5)*16,(random()-.5)*9,(random()-.5)*16];this.ev.push(['ground',V])}else{v[1]=0;const f=max(0,1-d*2.6);v[0]*=f;v[2]*=f;for(let i=0;i<3;i++)this.sp[i]*=f}} } }
 // in the air the point looks where it flies and the ball turns round itself
 place(m){m.position.set(...this.p);m.visible=true;if(!this.land){this.roll+=.55;A.set(...this.v);if(this.wob){A.normalize();A.x+=this.wob*sin(this.t*26);A.y+=this.wob*cos(this.t*26)}q1.setFromUnitVectors(Z,A.normalize());m.quaternion.copy(q1);m.rotateZ(this.roll)}else{const h=hypot(...this.v);if(h>.05){m.rotation.x+=this.sp[0]*.016;m.rotation.y+=this.sp[1]*.016;m.rotation.z+=this.sp[2]*.016}}} }
// point the ball along an axis
export const aim=(m,a)=>{A.set(...a).normalize();m.quaternion.setFromUnitVectors(Z,A)};

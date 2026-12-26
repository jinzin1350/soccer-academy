// The ball in the air: gravity, floor, board, ring and net. And the shot that would go in.
import {RIM,RR,BZ,BASE,LEN} from './place.js'; import {R} from './ball.js'; const {sin,cos,abs,min,max,sqrt,hypot,atan2,tan,PI}=Math; export const G=9.81;
const RT=.0095,BW=.90,BL=RIM-.15,BT=BL+1.05,BD=.04,HL=RR+.009;
export class Flight{ constructor(){this.x=this.z=0;this.y=R;this.vx=this.vy=this.vz=0;this.spin=0;this.ev=[];this.on=false;this.far=false;this.rot=[0,0,0]}
 go(p,v){[this.x,this.y,this.z]=p;[this.vx,this.vy,this.vz]=v;this.on=true;this.made=false;this.hitB=this.hitR=0;this.bounced=0;this.t=0;this.ev.length=0;this.net=0;return this}
 step(dt){ let n=Math.ceil(dt*240);const h=dt/n;while(n--)this.sub(h) }
 sub(h){ this.t+=h; const zc=this.far?BASE*2+LEN:0,s=this.far?-1:1; let x=this.x,y,z=(this.z-zc)*s,vz=this.vz*s; const y0=this.y; this.vy-=G*h; x+=this.vx*h;y=y0+this.vy*h;z+=vz*h;
  // the net slows it down
  const rr=hypot(x,z); if(this.net>0){this.net-=h;const k=Math.exp(-h*7);this.vx*=k;vz*=k;this.vy*=Math.exp(-h*2.2);if(rr>.10){this.vx-=x*h*30;vz-=z*h*30}}
  if(this.vy<0&&y0>=RIM&&y<RIM&&rr<RR-R*.55&&!this.made){this.made=true;this.net=.16;this.ev.push(['made',this.hitB?(this.hitR?'in':'bank'):this.hitR?'in':'swish'])}
  // board
  const px=min(BW,max(-BW,x)),py=min(BT,max(BL,y)),pz=min(BZ,max(BZ-BD,z)),dx=x-px,dy=y-py,dz=z-pz,d=hypot(dx,dy,dz); if(d<R&&d>1e-6){const nx=dx/d,ny=dy/d,nz=dz/d,vn=this.vx*nx+this.vy*ny+vz*nz;x=px+nx*R;y=py+ny*R;z=pz+nz*R;if(vn<0){const e=1.68;this.vx-=e*vn*nx;this.vy-=e*vn*ny;vz-=e*vn*nz;if(vn<-.5){this.hitB++;this.ev.push(['board',-vn])}}}
  // ring: the nearest point of the circle
  if(abs(y-RIM)<R+.03){const r=hypot(x,z)||1e-6,cx=x/r*HL,cz=z/r*HL,ex=x-cx,ey=y-RIM,ez=z-cz,q=hypot(ex,ey,ez);if(q<R+RT&&q>1e-6){const nx=ex/q,ny=ey/q,nz=ez/q,vn=this.vx*nx+this.vy*ny+vz*nz;x=cx+nx*(R+RT);y=RIM+ny*(R+RT);z=cz+nz*(R+RT);if(vn<0){const e=1.52;this.vx-=e*vn*nx;this.vy-=e*vn*ny;vz-=e*vn*nz;if(vn<-.35){this.hitR++;this.ev.push(['rim',-vn])}}}}
  if(y<R){y=R;if(this.vy<0){const v=-this.vy;this.vy=v<.5?0:v*.78;this.vx*=.94;vz*=.94;if(v>.6){this.bounced++;this.ev.push(['floor',v])}}}
  this.x=x;this.y=y;this.z=z*s+zc;this.vz=vz*s }
 place(m){m.position.set(this.x,this.y,this.z);const v=hypot(this.vx,this.vz);if(this.on&&v>.1){m.rotateOnWorldAxis(AX.set(this.vz/v,0,-this.vx/v),-.09*(this.bounced?-1.2:1))}}
}
import {Vector3} from 'three'; const AX=new Vector3;
// the throw from p that comes down through q. deg: how steeply it leaves the hand
export function aim(p,q,deg=52){ const dx=q[0]-p[0],dz=q[2]-p[2],d=max(.05,hypot(dx,dz)),h=q[1]-p[1];let a=deg*PI/180;const m=atan2(h,d);a=max(a,m+.22,h>.2?Math.atan(1.02+2*h/d):0);const v2=G*d*d/(2*cos(a)**2*(d*tan(a)-h)),v=sqrt(max(.1,v2));return {v,a,yaw:atan2(dx,dz),d,vec:[dx/d*v*cos(a),v*sin(a),dz/d*v*cos(a)],T:d/(v*cos(a))} }
// long/side: how far past or beside the middle of the ring it will come down (metres)
export function shot(p,o={}){ const d=hypot(p[0],p[2]),ux=-p[0]/d,uz=-p[2]/d,L=o.long||0,S=o.side||0; if(o.bank){ // off the board: aim at the mirror image of the ring
  const q=[S,RIM+.02,2*(BZ+R)+L*.4];return aim(p,q,o.deg||54)} return aim(p,[ux*L+uz*S,RIM,uz*L-ux*S],o.deg||(d<2?60:d<4?54:51)) }
// where a ball in the air crosses height y on its way down
export function drop(f,y){ const a=G/2,b=-f.vy,c=y-f.y,D=b*b-4*a*c;if(D<0)return null;const t=(-b+sqrt(D))/(2*a)*1;return {t,x:f.x+f.vx*t,z:f.z+f.vz*t} }
export function path(p,v,n=26,T=1.2){const o=[];for(let i=0;i<=n;i++){const t=T*i/n;o.push([p[0]+v[0]*t,p[1]+v[1]*t-G/2*t*t,p[2]+v[2]*t])}return o}
// close to the ring: try some throws in the head first and take the safest one
const goes=(p,v)=>{TRY.go(p,v);for(let k=0;k<110&&!TRY.made&&!(TRY.vy<0&&TRY.y<RIM-.25);k++)TRY.step(1/60);return TRY.made},TRY=new Flight;
export function soft(p,bank=true){let b=null,bn=-1;for(const deg of [60,66,72])for(const long of [-.15,0,.15])for(const side of [-.07,0,.07]){const v=shot(p,{bank,long,side,deg}).vec;if(!goes(p,v))continue;let n=0;for(const [a,c] of [[1.02,0],[.98,0],[1,.05],[1,-.05]])if(goes(p,[v[0]*a+c,v[1]*a,v[2]*a]))n++;if(n>bn){bn=n;b={long,side,deg}}if(n===4)return b}return b||{long:0,side:0,deg:62}}

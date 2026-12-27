// How the puck moves: it slides, it lifts, it comes back from the boards, and it goes into the net
import {R,H} from './puck.js'; import {HW,HL,CR,GL,NW,NH,ND} from './place.js'; const {abs,min,max,hypot,random,sqrt,sign}=Math; export const G=9.81;
// from p to q (height too) at a speed on the ice: the start speed
export const aimAt=(p,q,sp)=>{const dx=q[0]-p[0],dz=q[2]-p[2],d=hypot(dx,dz)||.01,T=d/sp;return [dx/T,(q[1]-p[1])/T+G/2*T,dz/T]};
export class Slide{ constructor(){this.on=false;this.ev=[];this.p=[0,0,0];this.v=[0,0,0];this.spin=0;this.nets=true}
 go(p,v){this.p=[...p];this.v=[...v];this.t=0;this.on=true;this.ev.length=0;this.in=0;return this}
 step(dt){ if(!this.on)return;let h=dt;while(h>1e-6){const d=min(h,.008);h-=d;this.t+=d;const p=this.p,v=this.v,oz=p[2];
   if(p[1]>0||v[1]>.05)v[1]-=G*d;const s=hypot(v[0],v[2]),fr=(this.in?9:p[1]<=.001?.42:.06)*d;if(s>0){const k=max(0,1-fr/s);v[0]*=k;v[2]*=k}for(let i=0;i<3;i++)p[i]+=v[i]*d;
   if(p[1]<0){p[1]=0;if(v[1]<-.7){this.ev.push(['ice',-v[1]]);v[1]*=-.28}else v[1]=0}
   // the boards: a long room with round corners
   const ax=abs(p[0]),az=abs(p[2]),r=CR-R;if(ax>HW-CR&&az>HL-CR){const cx=sign(p[0])*(HW-CR),cz=sign(p[2])*(HL-CR),dx=p[0]-cx,dz=p[2]-cz,l=hypot(dx,dz);if(l>r){const nx=dx/l,nz=dz/l,vn=v[0]*nx+v[2]*nz;p[0]=cx+nx*r;p[2]=cz+nz*r;if(vn>0){this.bump(vn);v[0]-=1.62*vn*nx;v[2]-=1.62*vn*nz}}}
   else{if(ax>HW-R){p[0]=sign(p[0])*(HW-R);if(v[0]*p[0]>0){this.bump(abs(v[0]));v[0]*=-.62}}if(az>HL-R){p[2]=sign(p[2])*(HL-R);if(v[2]*p[2]>0){this.bump(abs(v[2]));v[2]*=-.62}}}
   if(this.nets)for(const k of [1,-1]){const z=p[2]*k,o=oz*k,x=p[0];if(o<GL&&z>=GL&&abs(x)<NW/2+.10&&p[1]<NH+.10){if(abs(x)>NW/2-R*.8||p[1]>NH-H){this.ev.push(['post',s]);p[2]=k*(GL-.02);v[2]*=-.5;v[0]+=(x>0?1:-1)*(abs(x)>NW/2-.02?1:-1)*2}else{this.in=k;this.ev.push(['goal',k,x,p[1]]);v[0]*=.35;v[2]*=.35;v[1]=min(v[1],0)}}
     else if(!this.in&&z>GL&&z<GL+ND&&abs(x)<NW/2+R&&p[1]<NH){/* from the side or from behind: the net stops it */if(o>=GL+ND-.02){p[2]=k*(GL+ND+.02);v[2]=abs(v[2])*k*.3}else{p[0]=sign(x||1)*(NW/2+R+.01);v[0]*=-.3}this.ev.push(['net',s])}}
   if(this.in){const k=this.in,z=p[2]*k;if(z>GL+ND-.10){p[2]=k*(GL+ND-.10);v[2]*=-.1}if(abs(p[0])>NW/2-.08){p[0]=sign(p[0])*(NW/2-.08);v[0]*=-.1}if(p[1]>NH-.1){p[1]=NH-.1;v[1]=0}if(p[2]*k<GL+.05){p[2]=k*(GL+.05);v[2]=0}} } }
 bump(v){if(v>.8)this.ev.push(['board',v])}
 place(m){m.position.set(...this.p);m.visible=true;m.rotation.set(this.p[1]>.05?.25:0,m.rotation.y+hypot(this.v[0],this.v[2])*.02,0)} }

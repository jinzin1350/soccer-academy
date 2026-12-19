// Metres in goal coordinates. +x is screen right from the spot, +z faces the striker.
// The server tests the very same joints that the renderer animates.
const sin=Math.sin,cos=Math.cos,pi=Math.PI;
export const clamp=(x,l=0,h=1)=>Math.min(h,Math.max(l,x));
const mix=(a,b,t)=>a+(b-a)*t;
const add=(a,b,u=1)=>a.map((v,i)=>v+u*b[i]);
const lerp=(a,b,u)=>a.map((v,i)=>mix(v,b[i],u));
const unit=a=>a.map(v=>v/(Math.hypot(...a)||1));
const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
const smooth=t=>(t=clamp(t),t*t*(3-2*t));
function chain(a,target,pole,l1,l2){
 const delta=add(target,a,-1),d=unit(delta),L=clamp(Math.hypot(...delta),Math.abs(l1-l2)+.01,l1+l2-.0002);
 const r=(L*L+l1*l1-l2*l2)/(2*L),h=Math.sqrt(Math.max(0,l1*l1-r*r));
 const perpendicular=unit(cross(d,cross(pole,d)));
 return [add(add(a,d,r),perpendicular,h),add(a,d,L)];
}
export function pose(t,aim=[0,1],shot=null){
 // Read the strike after the support step. Slow chips delay full extension.
 const late=aim[2]||0;
 // Hold the centre until the fingers move. Late saves have less reach.
 if(t<late-.07){aim=[0,1.08];t=Math.min(t,-.07)}
 else if(late>0)t=(t-late+.07)*(1+Math.min(.09,late*.62))-.07;
 const style=shot?.[2];
 if(t>0)t*=style===2?.66:style===0?.86:1.02;
 const sign=Math.abs(aim[0])<.45?0:Math.sign(aim[0]),dir=sign||1,dive=!!sign;
 const u=(a,b)=>smooth((t-a)/(b-a));
 const y=aim[1],hi=clamp((y-.26)/1.84),side=clamp((Math.abs(aim[0])-.8)/2.15,.14,1.03);
 const load=u(-.37,-.07)*(1-u(-.07,.14)),jump=u(-.07,.39),stretch=u(.015,.37);
 const run=u(-.1,.08),landAt=.62+hi*.24,land=u(.48,landAt);
 const settle=u(landAt,landAt+.42),flex=sin(pi*settle);
 const weight=sin(11*t)*.045*(1-u(-.48,-.12)),breath=.017*sin(7*t)*(1-run);
 const react=0;
 let px,py,pz,roll,lean;
 if(dive){
  const travel=clamp((t+.07)/.65);
  // Reach takeoff by extending the outside leg, then follow a ballistic arc.
  px=weight+dir*(side*(1.98*smooth(travel)+.43*jump)+.085*land+.047*settle);
  const v=clamp((t-.085)/(landAt-.085));
  py=.847+breath-.142*load+.032*run+(.06+.69*hi)*4*v*(1-v)-.66*v*v;
  py=Math.max(.219,py-.035*flex)-.005*settle;
  pz=.03+.28*jump+.16*land+.05*settle;
  roll=dir*(.14*run+(1.56-.59*hi-.14)*jump+(.59*hi-.253)*land-.12*settle);
  lean=.23+.21*load-.18*jump+.44*settle;
 }else{
  px=weight+aim[0]*.56*jump;
  py=.84+breath-.13*load+((hi-.5)*.53)*jump*(1-u(.55,.87));
  pz=.03+.23*jump;roll=0;lean=.26+.23*load+(.46-hi*.49)*jump*(1-u(.56,1.04));
 }
 const base=[px,py,pz],up=[sin(roll)*cos(lean),cos(roll)*cos(lean),sin(lean)],right=[cos(roll),-sin(roll),0],front=unit(cross(right,up));
 const at=(x,Y,z)=>add(add(add(base,up,Y),right,x),front,z);
 const head=at(0,.74,.03),neck=at(0,.56,0),points={base,up,right,front,head,neck,arms:[],legs:[]};
 for(const s of [-1,1]){
  const lead=s===dir;
  const hip=at(s*.10,-.07,0);
  let ankle=[s*(.275+.045*load)+weight*.48,.071,(lead?.018:-.018)];
  if(dive){
   const launch=lead?u(-.075,.32):u(.08,.36);
   const drag=lead?.48:.75;
   const end=[px-dir*(drag+.16*land),Math.max(.081,py+(lead?-.28:.018)+.13*jump-.17*hi+.11*land),pz-(lead?.46:.19)+.09*settle];
   if(!lead)end[1]+=.125*land+.088*flex;
   end[1]=mix(end[1],lead?.104:.17,settle);
   end[2]=mix(end[2],pz+(lead?-.16:.06),settle);
   ankle=lerp(ankle,end,launch);
  }else{
   ankle[0]+=s*.13*jump*(1-u(.56,1));
   ankle[1]+=Math.max(0,py-.93);
  }
  const [knee,foot]=chain(hip,ankle,[s*.21,dive?jump*(.36-.19*settle):0,1],.42,.4);
  const shoulder=at(.25*s,.49,0);
  const ready=at(s*(.47+load*.11),.02-load*.09,.23+load*.07);
  let glove;
  if(dive){
   const height=clamp(y+react-.065+(lead?-.11:.14),.145,2.25);
   const highReach=py+(lead?-.12:.12);
   const gy=mix(height,highReach+.09,land);
   glove=[px+dir*(1.16-(lead?.06:.01)-.11*hi),Math.max(.135,gy),pz+.36+(lead?.02:.10)];
   glove=lerp(glove,[px+dir*(lead?.83:.49),lead?.115:.168,pz+(lead?.46:.76)],settle);
  }else{
   const h=clamp(y+react,.24,2.14);
   glove=lerp([s*.112,h,pz+.55],ready,u(.6,1.14));
  }
  const reach=lerp(ready,glove,stretch);
  const [elbow,palm]=chain(shoulder,reach,[s*.58,-.87+1.75*land,-.43+.45*settle],.30,.334);
  points.arms.push({s,shoulder,elbow,palm});
  points.legs.push({s,hip,knee,foot,tilt:dive?stretch*(lead?.49:.83):0});
 }
 return points;
}
export function volumes(p){
 const boxes=[[p.base,p.neck,.189,'body'],[p.head,p.head,.132,'head']];
 for(const {shoulder,elbow,palm} of p.arms)boxes.push([palm,palm,.137,'glove'],[elbow,palm,.078,'arm'],[shoulder,elbow,.078,'arm']);
 for(const {hip,knee,foot} of p.legs)boxes.push([hip,knee,.091,'leg'],[knee,foot,.076,'leg'],[foot,add(foot,[0,0,.145]),.069,'boot']);
 return boxes;
}



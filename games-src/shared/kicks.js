// Recorded kicks as poses. No game rules here, and no world: everything is in the player's own size, seen from the ball.
import {F,ANK,defaultPose} from './rig.js'; import {ss,mix,lerpPose} from './anim.js';
const {sin,cos,max,min,PI}=Math,D=PI/180;
// Every kick is a recorded one: players filmed with motion capture (CMU Graphics Lab Motion Capture Database),
// fitted to our player in kicks.json. A style picks a recording and says how the foot meets the ball:
// ankle to ball (fwd, side: towards the kicking side), its height, foot angles in degrees (pitch: toe down, yaw: toe out, roll). The run-up bends by itself to start where he stands.
import KICKS from './kicks.json';
const CLIP={}; for(const [k,c] of Object.entries(KICKS)){const b=atob(c.d),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);CLIP[k]={q0:c.q0,n:c.n,d:new Int16Array(u.buffer)}} const COL=44;
const HOW={
 inside: {clip:'wrap', run:'firm',fwd:-.128,side:.050,h:.150,pitch:12,yaw:56,roll:-12,knee:.30,across:.05,rise:.06},
 outside:{clip:'power',fwd:-.145,side:-.056,h:.165,pitch:36,yaw:-44,roll:12,knee:-.46,hold:.12,across:.20,rise:-.12},
 laces:  {clip:'power',fwd:-.150,side:.012,h:.180,pitch:44,yaw:10,roll:0,knee:0,across:0,rise:0},
 dip:    {clip:'firm', fwd:-.150,side:.012,h:.180,pitch:40,yaw:12,roll:0,knee:0,across:0,rise:0},
 knuckle:{clip:'low',  fwd:-.145,side:.020,h:.165,pitch:26,yaw:26,roll:0,knee:.05,across:-.04,rise:0},
 chip:   {clip:'low',  fwd:-.135,side:.012,h:.112,pitch:10,yaw:18,roll:0,knee:0,across:-.05,rise:.05},
 push:   {clip:'low',  fwd:-.120,side:.052,h:.130,pitch:4,yaw:66,roll:-10,knee:.34,across:-.06,rise:-.05}};
// a frame of a recording as one of our poses, mirrored for a left-footed kick
function frame(p,c,q,s){ const f=max(0,min(c.n-1.001,(q-c.q0)*60)),i=f|0,k=f-i,a=i*COL,b=a+COL,d=c.d,g=j=>(d[a+j]+(d[b+j]-d[a+j])*k)/4000; const r=s>0;
 for(let j=0;j<41;j++)p[j]=0; for(let j=0;j<11;j++)p[j]=g(j); for(let j=0;j<7;j++){p[(r?F.L:F.R)+j]=g(11+j);p[(r?F.R:F.L)+j]=g(18+j)} for(let j=0;j<4;j++){p[(r?F.AL:F.AR)+j]=g(25+j);p[(r?F.AR:F.AL)+j]=g(29+j)}
 if(!r)for(const j of [F.px,F.pyaw,F.proll,F.cyaw,F.croll,F.hyaw,F.L,F.R])p[j]=-p[j]; return [g(41)*s,g(42),g(43)*s] }
// s: 1 right foot, -1 left foot
// where the body is, measured from the kicking ankle at contact. A kick may borrow its run-up from another recording:
// both are aligned at contact, and one turns into the other during the last stride
function origin(c,s){ const p=defaultPose(),r=frame(p,c,0,s),k=s>0?F.R:F.L,co=cos(r[2]),si=sin(r[2]); return [-(r[0]+co*p[k]+si*p[k+2]),-(r[1]-si*p[k]+co*p[k+2])] }
const tmp=defaultPose();
export function take(K,q,p){ const r=frame(p,K.c,q,K.s); r[0]+=K.o[0];r[1]+=K.o[1]; if(K.run&&q<-.12){ const w=1-ss(-.40,-.12,q),m=frame(tmp,K.run,q,K.s); lerpPose(p,p,tmp,w); r[0]=mix(r[0],m[0]+K.ro[0],w);r[1]=mix(r[1],m[1]+K.ro[1],w);r[2]=mix(r[2],m[2],w) } return r }
export function kick(type,s){ const W=HOW[type],c=CLIP[W.clip],K={type,W,c,s,run:W.run&&CLIP[W.run]},p=defaultPose(),r=frame(p,c,0,s),k=s>0?F.R:F.L;
 // what has to be added at contact so the foot meets the ball the way this kick asks for
 K.fix={y:W.h-p[k+1],pitch:W.pitch*D-p[k+3],yaw:W.yaw*D-(p[k+4]+(s>0?-1:1)*r[2]),roll:W.roll*D-p[k+5]*.6,knee:W.knee}; K.o=origin(c,s); if(K.run)K.ro=origin(K.run,s); return K }
// the kicking foot: turned and locked for this kind of strike just before contact, released through the follow-through
export function foot(K,a,q){ const {W,s}=K,X=K.fix,k=s>0?F.R:F.L,o=s>0?F.L:F.R,on=ss(-.13,-.015,q)*(1-ss(.05+(W.hold||0),.34+(W.hold||0),q)),hit=ss(-.075,-.005,q)*(1-ss(.0,.09,q)),lock=ss(-.13,-.015,q)*(1-ss(.10,.46,q)),fol=ss(.01,.20,q)*(1-ss(.34,.62,q));
 a[k+1]+=X.y*hit+W.rise*fol; a[k+3]+=X.pitch*lock; a[k+4]+=X.yaw*on; a[k+5]=mix(a[k+5],W.roll*PI/180,on); a[k+6]+=X.knee*ss(-.16,-.02,q)*(1-ss(.10,.36,q)); a[k]+=s*W.across*fol; a[k+1]=max(a[k+1],ANK*.95+max(0,sin(a[k+3]))*.105);
 if(K.type==='outside'){ a[F.cyaw]+=s*.16*fol;a[F.proll]+=0 } if(K.type==='chip'){a[F.cpitch]-=.14*ss(-.1,.02,q)*(1-ss(.2,.5,q));a[k+3]-=.5*ss(.0,.10,q)*(1-ss(.3,.5,q))} }

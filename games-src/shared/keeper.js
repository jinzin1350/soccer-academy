// The goalkeeper's body. The save itself is decided elsewhere (physics.js, dive.js): this file is told where his hands must
// be and when, and works out how a keeper gets there: a hop as the ball is struck, a step towards it, a push from the far
// leg and then from the near one, flight at full stretch, and a landing on his side.
import * as T from 'three';
import {ANK,defaultPose,rigOf,settle} from './rig.js';
import {ss,sat,mix} from './anim.js';
import meta from './player-meta.json';
const {sin,cos,abs,min,max,PI,atan2,hypot,sign}=Math,V=T.Vector3,Q=T.Quaternion,X=new V(1,0,0),Y=new V(0,1,0),Z=new V(0,0,1),A35=35*PI/180;
let R=rigOf('M').rest; const U=1.17,n=Object.fromEntries(meta.names.map((k,i)=>[k,i])),AN=ANK*U,m=new T.Matrix4;
const rx=a=>new Q().setFromAxisAngle(X,a),ry=a=>new Q().setFromAxisAngle(Y,a),rz=a=>new Q().setFromAxisAngle(Z,a),v3=(x,y,z)=>new V(x,y,z);
function basis(down,fwd){const y=down.clone().negate().normalize(),x=new V().crossVectors(y,fwd).normalize(),z=new V().crossVectors(x,y);m.makeBasis(x,y,z);return new Q().setFromRotationMatrix(m)}
// smooth curve through keys [t,value], without overshoot
function keys(K,t){ const N=K.length;if(t<=K[0][0])return K[0][1];if(t>=K[N-1][0])return K[N-1][1];let i=0;while(t>K[i+1][0])i++; const sl=j=>(K[j+1][1]-K[j][1])/(K[j+1][0]-K[j][0]),tan=j=>{if(j<=0)return 0;if(j>=N-1)return sl(N-2);const a=sl(j-1),b=sl(j);return a*b<=0?0:2*a*b/(a+b)}; const h=K[i+1][0]-K[i][0],u=(t-K[i][0])/h,a=K[i][1],b=K[i+1][1],p=tan(i)*h,q=tan(i+1)*h,u2=u*u,u3=u2*u; return a*(2*u3-3*u2+1)+p*(u3-2*u2+u)+b*(3*u2-2*u3)+q*(u3-u2) }
function bend(a,to,pole,l1,l2,stretch){ const d=to.clone().sub(a);let l=d.length();const full=(l1+l2)*.998;let k=1;if(l>full){if(stretch)k=min(stretch,l/full);l=min(l,full*k)}l1*=k;l2*=k;d.normalize();const x=(l*l+l1*l1-l2*l2)/(2*l),h=Math.sqrt(max(0,l1*l1-x*x)),p=pole.clone().addScaledVector(d,-pole.dot(d));if(p.lengthSq()<1e-4)p.set(0,0,1).addScaledVector(d,-d.z);p.normalize();return {mid:a.clone().addScaledVector(d,x).addScaledVector(p,h),end:a.clone().addScaledVector(d,l),p}}
// g: hip, pq, cq (pelvis, chest), look (a point), hands {L,R: {p, pole}}, feet {L,R: {p, q, pole, free, toe}}. World metres; L is his left, +x
function solve(H,g){ const P=H.P,b=P.bones; R=rigOf(P.kind||'M').rest; if(!H.keeperSet){P.set(defaultPose(),0,0,0);H.keeperSet=1} P.group.position.set(0,0,0);P.group.rotation.set(0,0,0);P.tilt.position.set(0,0,0);P.tilt.rotation.set(0,0,0);
 const {pq,cq}=g,sq=pq.clone().slerp(cq,.5); const put=(i,par,from,q)=>{b[i].position.copy(R[i]).sub(R[par]).applyQuaternion(from).add(b[par].position);b[i].quaternion.copy(q)};
 b[0].position.copy(g.hip).divideScalar(U);b[0].quaternion.copy(pq);put(1,0,pq,sq);put(2,1,sq,cq);
 const hp=b[2].position.clone().add(v3(0,.36,0).applyQuaternion(cq)),lk=g.look.clone().divideScalar(U).sub(hp).normalize(),up=v3(0,1,0).applyQuaternion(cq).lerp(Y,.35).normalize(),hx=new V().crossVectors(up,lk).normalize(),hy=new V().crossVectors(lk,hx);m.makeBasis(hx,hy,lk);let hq=new Q().setFromRotationMatrix(m);const an=cq.angleTo(hq);if(an>1.05)hq=cq.clone().slerp(hq,1.05/an); if(g.nod)hq.multiply(rx(g.nod));
 put(3,2,cq,cq.clone().slerp(hq,.45));put(4,3,b[3].quaternion,hq);
 for(const k of ['L','R']){ const s=k==='L'?1:-1,i=n['arm'+k],h=g.hands[k],sh=R[i].clone().sub(R[2]).applyQuaternion(cq).add(b[2].position),to=h.p.clone().divideScalar(U),d=to.clone().sub(sh).normalize();
  // the shoulder blade goes with a long reach
  const far=ss(.40,.52,to.distanceTo(sh));sh.addScaledVector(d,.045*far);to.addScaledVector(d,-.055); const e=bend(sh,to,h.pole,R[n['fore'+k]].distanceTo(R[i]),R[n['hand'+k]].distanceTo(R[n['fore'+k]]),1.07),fw=e.p.clone().negate(),fix=rz(-s*A35);
  b[i].position.copy(sh);b[i].quaternion.copy(basis(e.mid.clone().sub(sh),fw)).multiply(fix);b[i+1].position.copy(e.mid);b[i+1].quaternion.copy(basis(e.end.clone().sub(e.mid),fw)).multiply(fix);b[i+2].position.copy(e.end);b[i+2].quaternion.copy(b[i+1].quaternion);b[i+2].scale.setScalar(1.26);
  const f=g.feet[k],t=n['thigh'+k],hip=R[t].clone().sub(R[0]).applyQuaternion(pq).add(b[0].position),L=bend(hip,f.p.clone().divideScalar(U),f.pole,R[t].distanceTo(R[t+1]),R[t+1].distanceTo(R[t+2]));
  // knees and feet stay above the grass
  if(L.mid.y<.075)L.mid.y=.075; if(L.end.y<.06)L.end.y=.06;
  b[t].position.copy(hip);b[t].quaternion.copy(basis(L.mid.clone().sub(hip),L.p));b[t+1].position.copy(L.mid);const shin=basis(L.end.clone().sub(L.mid),L.p);b[t+1].quaternion.copy(shin); const fq=f.q.clone().slerp(shin.clone().multiply(rx(f.toe??.55)),f.free||0);b[t+2].position.copy(L.end);b[t+2].quaternion.copy(fq);put(t+3,t+2,fq,fq); if(!f.free&&f.heel>0)b[t+3].quaternion.multiply(rx(-min(f.heel,.7))); const cl=n['clav'+k];b[cl].position.copy(R[cl]).sub(R[2]).applyQuaternion(cq).add(b[2].position);b[cl].quaternion.copy(cq).slerp(b[i].quaternion.clone().multiply(rz(s*A35)),.12*far) }
 settle(b,P.kind||'M',1) }

// set position: knees bent, weight on the toes, hands in front, eyes on the ball. hop runs 0..1 over the last moment before the strike
function ready(o){ const {x,z,time,ball}=o,c=o.crouch||0,h=o.hop||0,air=sin(PI*sat(h/.8)),land=ss(.72,1,h),w=(1-ss(0,.3,h))*(o.calm??1),ph=time*4.4,sw=sin(ph)*w,g={feet:{},hands:{}};
 const wide=.24+.07*land+.05*c,low=.80-.075*land-.10*c+.012*cos(ph*2)*w; g.hip=v3(x+.045*sw,low+.075*air,z-.10-.03*land); const lean=.42+.10*land+.12*c;
 g.pq=rz(-.035*sw).multiply(rx(.34+.08*land+.1*c));g.cq=rz(.03*sw).multiply(rx(lean)); g.look=ball||v3(x,1,z+9);
 for(const [k,s] of [['L',1],['R',-1]]){ const lift=max(0,-s*sw-.25)*.05*w,heel=.16+.18*land+lift*5; g.feet[k]={p:v3(x+s*(wide+.0),AN+sin(heel)*.115+lift+.06*air,z),q:ry(s*.26).multiply(rx(heel)),heel,pole:v3(s*.32,0,1),free:0};
  g.hands[k]={p:v3(x+.03*sw+s*(.33+.05*land),.80+.02*sin(ph+s)*w-.03*land+.05*air,z+.42),pole:v3(s*.75,-.65,-.25)} }
 return g }

const lerpFoot=(a,b,w)=>({p:a.p.clone().lerp(b.p,w),q:a.q.clone().slerp(b.q,w),pole:a.pole.clone().lerp(b.pole,w),free:mix(a.free||0,b.free||0,w),heel:mix(a.heel||0,b.heel||0,w),toe:b.toe??a.toe});
// a dive. t: seconds since the first step, D: seconds until the hands meet the ball, G: that point
function dive(o){ const {x,z,time,t,D,G,ball}=o,s=sign(G.x-x)||1,u=t/D,a=max(0,t-D),dist=abs(G.x-x),gy=max(.16,min(2.35,G.y)),near=s>0?'L':'R',far=s>0?'R':'L',g={feet:{},hands:{}},r0=ready({...o,hop:1,crouch:.25});
 // the line of the body at full stretch, from the hips to the hands
 const phi=max(.32,min(1.62,atan2(dist-.12,gy-.52))),reach=.99; const p1=v3(G.x-s*reach*sin(phi),max(.24,gy-reach*cos(phi)),G.z-.16); const hi=p1.y,step=min(.42,.10+.17*dist),tk=.72;
 const vx=abs(p1.x-r0.hip.x)*1.45/D, fx=u<=0?0:u<tk?1.0069*u*u:.522+1.707*(u-tk),slide=min(.6,vx*.17); // speeds up while he pushes, then carries
 const x1=mix(r0.hip.x,p1.x,min(1,fx))+s*slide*(1-Math.exp(-a/.17));
 const y0=r0.hip.y,lie=.185; let y=u<1?keys([[0,y0],[.30,min(y0,.66)-.03*(1-hi)],[tk,mix(.58,hi,.60)],[1,hi]],u):0; const vy=u<1?0:(hi-mix(.58,hi,.60))/(D*.28)*.16;
 const fall=hi+vy*a-4.9*a*a; const tl=(vy+Math.sqrt(max(0,vy*vy+19.6*max(0,hi-lie))))/9.8; if(u>=1)y=a<tl?max(lie,fall):lie+.035*sin(PI*sat((a-tl)/.22))*sat(hi-.2); g.hip=v3(x1,y,mix(r0.hip.z,p1.z,ss(.05,1,u))+.05*ss(0,.4,a));
 const down=ss(0,tl+.05,a),rest=ss(tl+.05,tl+.55,a),flat=1.50,end=phi+(flat-phi)*down; const fp=keys([[0,0],[.18,.09],[.42,.36],[tk,.73],[1,1]],u),fc=keys([[0,0],[.18,.20],[.42,.54],[tk,.86],[1,1.03]],u);
 // his front turns towards the ball as he pushes, and a little to the grass when he lands
 const turn=s*(.42*ss(.05,.5,u)*(1-.45*ss(.6,1,u))+.30*down); const bow=sin(PI*sat(u))*.0;
 g.pq=rz(-s*(u<1?phi*fp:mix(phi,flat+.03,down))).multiply(ry(turn*.8)).multiply(rx(mix(.42,.10,ss(.25,.9,u))+.10*down+.10*rest));
 g.cq=rz(-s*(u<1?phi*fc:mix(phi*1.03,flat-.10,down)-.16*rest)).multiply(ry(turn)).multiply(rx(mix(.52,-.04,ss(.25,.95,u))+.12*down+.16*rest));
 const loc=(q,...p)=>v3(...p).applyQuaternion(q).add(g.hip),dirv=(q,...p)=>v3(...p).applyQuaternion(q);
 // near leg: a step to the side, deep knee, then the last push. It leaves the ground last and trails straight
 const nx=x+s*mix(.31,.31+step,ss(0,.24,u)),nh=keys([[0,.34],[.10,.25],[.24,.10],[.45,.16],[.62,.55],[.80,1.15]],u),nl=sin(PI*sat(u/.24))*.05,plantN={p:v3(nx+s*sin(nh)*.03,AN+sin(min(nh,1.3))*.135+nl,z+.04*ss(0,.3,u)+(1-cos(nh))*.10),q:ry(s*mix(.26,.72,ss(0,.24,u))).multiply(rx(nh)),heel:nh,pole:v3(s*.75,.1,1),free:0};
 const airN={p:loc(g.pq,s*.07,-.86+.05*sat(a/.3)+.10*rest,-.13-.10*rest),q:g.pq.clone(),pole:dirv(g.pq,s*.15,0,1),free:1,toe:.85};
 g.feet[near]=lerpFoot(plantN,airN,ss(.76,1.02,u));
 // far leg: pushes first, straightens, then the knee comes up and over as he flies
 const fh=keys([[0,.34],[.2,.42],[.45,.95],[.6,1.25]],u),plantF={p:v3(x-s*.31+s*.03*ss(.3,.6,u),AN+sin(min(fh,1.3))*.135,z+(1-cos(fh))*.10),q:ry(-s*.20+s*.35*ss(.1,.5,u)).multiply(rx(fh)),heel:fh,pole:v3(-s*.1+s*.35*ss(.1,.5,u),.05,1),free:0};
 const kn=ss(.62,1.05,u)*(1-.55*ss(tl*.4,tl+.12,a)),airF={p:loc(g.pq,-s*(.13+.10*kn-.10*down),-.80+.40*kn+.12*rest,-.10+.24*kn+.16*down),q:g.pq.clone(),pole:dirv(g.pq,-s*(.55-.35*down),.35,1),free:1,toe:.75};
 g.feet[far]=lerpFoot(plantF,airF,ss(.50,.86,u));
 // hands: drawn in and dropped a touch, then both thrown to the ball, the lower one first; the body arrives with them
 const e1=ss(.22,.97,u),e2=ss(.30,1,u),gather=sin(PI*sat(u/.42))*.10,ax=dirv(g.pq,1,0,0); const body=loc(g.cq,0,reach,.16),aim=u<1?G.clone().add(v3(g.hip.x-p1.x,g.hip.y-p1.y,g.hip.z-p1.z).multiplyScalar(1-ss(.75,1,u))):body.clone();
 const free=ss(0,.12,a); if(u>=1)aim.copy(G).add(v3(g.hip.x-p1.x,g.hip.y-p1.y,0)).lerp(body,free);
 for(const [k,q,e] of [[near,s,e1],[far,-s,e2]]){ const home=r0.hands[k].p.clone().sub(r0.hip).applyQuaternion(rz(-s*phi*fc*.7)).add(g.hip);home.y-=gather;home.z-=gather*.4; const to=aim.clone().addScaledVector(ax,q*.095).addScaledVector(dirv(g.cq,0,1,0),q===s?.02:-.02);
  if(o.held){ to.copy(aim).addScaledVector(ax,q*.12).lerp(loc(g.cq,q*.12,.34,.36),ss(.03,.40,a)) } else { // on the grass: lower arm out in front, upper hand comes down beside it
   const lay=loc(g.cq,q*.10,q===s?.88:.80,q===s?.20:.30);lay.y=max(q===s?.10:.13,lay.y);to.lerp(lay,rest) } to.y=max(.105,to.y);
  g.hands[k]={p:home.lerp(to,e).addScaledVector(dirv(g.cq,-q*.25*(q===s?0:1),.25,1),.24*sin(PI*e)),pole:v3(q*.6,-.6,-.35).lerp(dirv(g.cq,q*.55,-.2,-.75),e1)} }
 g.look=(u<1?G.clone().lerp(ball||G,.6):o.held?G.clone().lerp(v3(g.hip.x,1,z+8),ss(.3,.6,a)):(ball||G).clone()); g.nod=o.sad?.35*rest:0; if(u>=1&&g.look.distanceTo(g.hip)>12)g.look.copy(G);
 return g }
// a ball at or near him: a side step and a catch, down on one knee for a low one, off the ground for a high one
function stand(o){ const {x,z,t,D,G,time}=o,u=t/D,r=ready({...o,hop:1,crouch:.1}),e=ss(.15,1,u),gy=max(.14,min(2.6,G.y)),dx=max(-.9,min(.9,G.x-x)),s=sign(dx)||1,low=1-ss(.35,.95,gy),high=ss(1.45,2.0,gy),g={feet:{},hands:{}};
 const zf=max(0,G.z-z-.50)*.85*e,back=o.held?0:ss(.35,.9,(t-D)),mv=ss(.05,.8,u)*dx*.72,jump=high*max(0,gy-1.86)*sin(PI*sat((t-D*.45)/(D*1.1+.12))),load=sin(PI*sat(u/.55))*.07*high;
 g.hip=v3(r.hip.x+mv,mix(mix(r.hip.y,.88,high*e),.47,low*e)-load+jump,r.hip.z+.08*low*e+.06*high*e+zf); const roll=-dx*.22*e;
 g.pq=rz(roll*.6).multiply(rx(mix(mix(.42,.12,high*e),.55,low*e)));g.cq=rz(roll).multiply(rx(mix(mix(.52,-.05,high*e),1.02,low*e)));
 for(const [k,q] of [['L',1],['R',-1]]){ const lead=q===s,st=lead?ss(.02,.34,u):ss(.34,.72,u),lift=sin(PI*sat(lead?u/.34:(u-.34)/.38))*.05,kneel=low*e*(lead?0:1),heel=mix(.34,.15,e)+.9*kneel+.8*high*sat(jump*6),up=high*sat(jump*5)*(lead?1:0);
  g.feet[k]={p:v3(x+q*mix(.31,.23,e)+mv*st,AN+sin(min(heel,1.3))*.13+lift+jump+.22*up,z-.34*kneel+.08*up+zf),q:ry(q*.24).multiply(rx(heel)),heel,pole:v3(q*mix(.32,.5,low*e),-.6*kneel,1),free:sat(jump*6)*.8,toe:.6};
  const loc=(...p)=>v3(...p).applyQuaternion(g.cq).add(g.hip),c=g.hip.clone().add(v3(q*.31,.02,.50)),to=v3(G.x+q*(o.held?.12:.10),gy,G.z-.02); to.y=max(.11,to.y); if(o.held)to.lerp(loc(q*.12,.34,.36),ss(.03,.35,t-D));
  g.hands[k]={p:r.hands[k].p.clone().add(v3(mv,0,0)).lerp(to,e).lerp(c,back),pole:v3(q*mix(.7,.45,high),-.65,-.25)} }
 g.look=(o.held?v3(g.hip.x,1,z+8):o.ball?v3(o.ball.x,o.ball.y,max(o.ball.z,z+1.1)):G.clone()); return g }
// mix two whole bodies, for the moment one turns into the other
function blend(a,b,w){ if(w<=0)return a;if(w>=1)return b; const g={hip:a.hip.clone().lerp(b.hip,w),pq:a.pq.clone().slerp(b.pq,w),cq:a.cq.clone().slerp(b.cq,w),look:a.look.clone().lerp(b.look,w),nod:mix(a.nod||0,b.nod||0,w),hands:{},feet:{}}; for(const k of ['L','R']){g.hands[k]={p:a.hands[k].p.clone().lerp(b.hands[k].p,w),pole:a.hands[k].pole.clone().lerp(b.hands[k].pole,w)};g.feet[k]=lerpFoot(a.feet[k],b.feet[k],w)} return g }
// back on his feet: a hand and a knee on the grass first, then up into his set position. w runs 0..1
function rise(g,o,w){ const s=sign(o.go?.G.x-o.x)||1,h=g.hip,x=mix(h.x,o.upX??h.x,.4),z=h.z+.05; const k={hip:v3(x-s*.12,.45,z),pq:rz(-s*.42).multiply(rx(.62)),cq:rz(-s*.34).multiply(rx(.92)),look:g.look,nod:0,feet:{},hands:{}};
 for(const [n,q] of [['L',1],['R',-1]]){ const near=q===s; k.hands[n]={p:v3(x+s*(near?.50:.12),.11,z+(near?.34:.46)),pole:v3(q*.6,.2,-.4)};k.feet[n]=near?{p:v3(x-s*.10,AN+.10,z-.42),q:rx(1.2),heel:1.2,pole:v3(s*.4,-.5,1),free:0}:{p:v3(x-s*.42,AN,z+.02),q:ry(-s*.3).multiply(rx(.1)),heel:.1,pole:v3(-s*.5,.2,1),free:0} }
 return blend(blend(g,k,ss(0,.52,w)),ready({...o,x:o.upX??h.x,z:o.upZ??o.z,hop:0}),ss(.44,1,w)) }
// o: x, z where he stands; time; q seconds from the strike; go: null, or {t, D, G} once he has decided; ball, held, sad
export function keeperBody(H,o){ const hop=o.q===undefined?0:o.q<0?sat((o.q+.30)/.30):1; const w0={...o,hop}; let g=ready(w0); if(o.go&&o.go.t>0){ const k={...o,...o.go},d=abs(k.G.x-o.x); const f=(o.go.dive??d>(k.G.y<.6?.55:.72))?dive(k):stand(k); g=blend(g,f,ss(0,.07,k.t)); if(o.up>0)g=rise(g,o,o.up) } // a late change of mind (a child still steering him) turns into the new movement instead of jumping to it
 const L=H.last,dt=L?o.time-L.time:9; if(dt>0&&dt<.06&&g.hip.distanceTo(L.hip)>.16)H.fade={from:H.pose,at:o.time}; H.last={time:o.time,hip:g.hip.clone()}; if(H.fade){const w=ss(0,.13,o.time-H.fade.at);if(w>=1||o.time<H.fade.at)H.fade=null;else g=blend(H.fade.from,g,w)} if(o.grab&&o.go&&!o.held)for(const [n,q] of [['L',1],['R',-1]])g.hands[n].p.lerp(o.grab.p.clone().addScaledVector(v3(1,0,0).applyQuaternion(g.cq),q*.10),o.grab.w); solve(H,g); H.pose=g; H.ballAt=g.hands.L.p.clone().add(g.hands.R.p).multiplyScalar(.5).add(v3(0,0,.05).applyQuaternion(g.cq)) }

// ---- free kicks. k is the physics keeper: where he stands (x0) and, once he has gone, his plan. q: seconds from the strike.
// b: the live ball, so the gloves close on the real flight
export function keeperPose(H,k,time,q,b,sad){ const o={x:k.x0??k.bx,z:k.z,time,q,ball:b&&v3(...b.p),sad,held:k.caught},P=k.plan;
 if(P&&P.pose){ const L=2.0,p=P.pose; let x=k.x0+p.bx+sin(p.th)*L,y=p.by+cos(p.th)*L; if(p.mode!=='dive'){x=mix(x,P.cx,.8);y=max(.14,min(2.55,P.cy))} const w=1-ss(.2,.7,hypot(P.cx-x,P.cy-y)); const G=v3(mix(x,P.cx,w),max(.12,mix(y,P.cy,w)),k.z+.30);let D=max(.26,min(.62,P.tc-P.start-.03));
  // the last quarter second: he sees where it is really going, and the gloves (not the whole body) correct for it
  if(b&&b.v&&b.v[2]<-3&&!k.caught&&k.t<P.start+D+.1){ const tz=(b.p[2]-G.z)/-b.v[2]; if(tz>0){const bx=b.p[0]+b.v[0]*tz,by=max(.12,b.p[1]+b.v[1]*tz-4.9*tz*tz),ax=k.x0+p.bx,ay=p.by+.12,lx=sin(p.th)*2.0,ly=cos(p.th)*2.0,u=sat(((bx-ax)*lx+(by-ay)*ly)/(lx*lx+ly*ly)),c=(1-ss(0,.25,tz))*(1-ss(.34,.5,hypot(bx-ax-lx*u,by-ay-ly*u)));P.hit=[bx,by,mix(D,k.t+tz-P.start,c),c]} }
  if(P.hit){ D=max(.2,P.hit[2]); o.grab={p:v3(P.hit[0],P.hit[1],G.z),w:P.hit[3]*(1-ss(.02,.14,k.t-P.start-D))} }
  P.dive??=p.mode==='dive'||abs(G.x-o.x)>.8; o.go={t:k.t-P.start,D,G,dive:P.dive} } else if(P)o.crouch=ss(0,.15,k.t-k.react)*.5;
 keeperBody(H,o) }
// ---- penalties. Saves are judged against the skeleton in dive.js; hands is where its gloves are as the ball arrives (at),
// so what is seen and what counts agree
export function penaltyKeeper(H,{t,time,late=0,at,hands,grab,ball,sad}){ const t0=late>0?late-.09:-.12; keeperBody(H,{x:0,z:.03,time,q:t,ball,sad,go:t>t0?{t:t-t0,D:max(.30,at-t0),G:v3(...hands)}:null,grab:grab&&{p:v3(...grab),w:ss(at-.2,at,t)*(1-ss(at+.02,at+.14,t))}}) }

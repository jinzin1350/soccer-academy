// Behind the first page: your fighter shows what he can do.
import {World,Body} from './core.js'; import {View,COL} from './show.js'; import {Fx} from './fx.js'; import {make,wear,TEAM} from './fighters.js'; const {sin,random,min}=Math;
export class Showcase{ constructor(X,who){this.X=X;this.fx=new Fx(X.scene);this.w=new World({W:.55});this.show(who);this.n=0}
 show(who){if(this.v){this.v.dispose();this.X.drop(this.v.a);this.w.bs.length=0}const b=this.b=this.w.add(new Body({x:0,face:1,team:0,...make(who)}));b.ox=0;b.oy=0;this.v=new View(this,b,wear(who));b.v=this.v;this.wait=.5;this.i=0;b.ghost=1}
 step(dt){ const b=this.b,L=['jab','rev','hookp',0,'front','round','spin',0,'sweep','upper',0,b.sup,0]; if(!b.busy&&(this.wait-=dt)<=0){const k=L[this.i++%L.length];if(!k)this.wait=.7;else{if(k===b.sup)b.focus=100;this.w.start(b,k);this.wait=.06}} if(b.st==='atk'&&b.f>b.m.s+9&&!b.m.sup&&L[this.i%L.length]&&b.m.next){this.w.start(b,L[this.i++%L.length])} b.ox=b.x;b.oy=b.y;this.acc=(this.acc||0)+min(dt,.05);while(this.acc>=1/60){this.acc-=1/60;b.ox=b.x;b.oy=b.y;this.w.step()}this.w.ev.length=0;b.x*=.98; if(b.st==='idle')b.vx=0;
  this.v.step(dt,this.acc*60);this.fx.step(dt,innerHeight*this.X.r.getPixelRatio());const X=this.X,q=X.time*.35,t=X.tall;X.look([sin(q)*1.1+(t?0:-.5),1.35,t?4.9:5.0],[t?0:-.75,t?.42:.50,0],t?42:36,3) }
 dispose(){this.v.dispose();this.fx.dispose()} }

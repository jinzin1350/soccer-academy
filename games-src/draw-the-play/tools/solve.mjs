// plays every level with many random lines: is there a way, how often, and can both stars be had?
import {Play,smooth,L,R,DT} from '../src/play.js'; import {LEVELS} from '../src/levels.js';
let seed=7;const rnd=()=>{seed=seed*16807%2147483647;return seed/2147483647};
const curve=(a,b,k)=>{const o=[];for(let i=0;i<=12;i++){const u=i/12,dx=b[0]-a[0],dz=b[1]-a[1],n=Math.hypot(dx,dz)||1,q=4*k*u*(1-u);o.push([a[0]+dx*u+dz/n*q,a[1]+dz*u-dx/n*q])}return smooth(o)};
const N=+process.argv[2]||4000,only=process.argv[3]; for(const [i,lv] of LEVELS.entries()){ if(only&&+only!==i+1)continue; let win=0,three=0,s1=0,s2=0,why={},best=null; for(let n=0;n<N;n++){ const g=new Play(lv,{});let guard=0; while(g.state!=='over'&&guard++<6){ const b=g.ball,h=g.h,d=Math.hypot(b.x,L-b.z),m=g.mates(),shoot=!m.length||rnd()<(d<16?.6:d<24?.2:.02)||guard>4; let ok;
   if(shoot){const x=(rnd()*2-1)*2.45,y=.2+rnd()*1.8;ok=g.kick(curve([b.x,b.z],[x,L],(rnd()*2-1)*2.2),{goal:[x,y]})}else{const q=m[rnd()*m.length|0],u=rnd();ok=g.kick(curve([b.x,b.z],[q.x+(q.run[0]-q.x)*u+(rnd()-.5)*2,q.z+(q.run[1]-q.z)*u+(rnd()-.5)*2],(rnd()*2-1)*1.5),{high:rnd()<.4})}
   for(let t=0;t<700&&g.state!=='over'&&!(g.state==='freeze');t++)g.step(DT); if(!isFinite(g.ball.x+g.ball.y+g.ball.z)||g.p.some(p=>!isFinite(p.x+p.z)))throw Error('NaN level '+(i+1)) }
  if(g.won){win++;const a=lv.goals.map(q=>g.met(q[0]));a[0]&&s1++;a[1]&&s2++;if(a[0]&&a[1])three++}else why[g.why]=(why[g.why]||0)+1 }
 console.log(String(i+1).padStart(2),lv.name.padEnd(16),'win',(win/N*100).toFixed(1)+'%','star A',(s1/N*100).toFixed(1),'B',(s2/N*100).toFixed(1),'all',(three/N*100).toFixed(2),JSON.stringify(why)) }

// How often a child's pass reaches a team mate, with rivals on the court and the stick held down.
import {Sim,RIVALS} from '../src/sim.js';
const lv=process.argv[2]; const seed=k=>()=>{k=(k*16807)%2147483647;return k/2147483647};
for(const ri of [0,2,4]){let got=0,cut=0,none=0,N=0,time=0;for(let i=0;i<6000&&N<500;i++){const r=seed(i*977+13),s=new Sim(RIVALS[ri],r,lv===undefined?1:+lv);s.phase='play';for(const p of s.p)if(!p.gk){p.x=(r()-.5)*13;p.z=(r()-.5)*20}const p=s.p[1];s.ball.owner=p;s.ball.x=p.x;s.ball.z=p.z+.4;s.ctl=1;const a=r()*7,inp={mx:Math.sin(a),mz:Math.cos(a)};for(let k=0;k<20;k++)s.step(1/60,inp);if(s.ball.owner!==p)continue;N++;
 if(!s.pass(p,inp.mx,inp.mz)){none++;continue}let res=0,t=0;for(let k=0;k<200&&!res;k++){s.step(1/60,inp);t+=1/60;const o=s.ball.owner;if(o&&o!==p)res=o.team?2:1;else if(o===p&&k>25)res=3}if(res===1){got++;time+=t}else if(res===2)cut++;else none++}
 console.log(RIVALS[ri].name.padEnd(15),'reached',Math.round(got/N*100)+'%','cut out',Math.round(cut/N*100)+'%','lost',Math.round(none/N*100)+'%','avg',(time/got).toFixed(2)+'s')}

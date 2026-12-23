// One against one in the cage, each with a keeper: the Street match with everyone else sent home.
import {Sim,W,L} from '../../street-3v3/src/sim.js'; const {abs,sign}=Math; const IN=new Set([1,3,5,7]);
export class Duel extends Sim{
 constructor(rival,rand,level=1,to=3,grown){ super(rival,rand,level,grown);this.to=to;this.clock=100;for(const p of this.p)p.out=!IN.has(p.id);this.park() }
 park(){for(const p of this.p)if(p.out){p.x=60+p.id*3;p.z=60;p.vx=p.vz=p.v=0;p.act=null}}
 kickoff(t){super.kickoff(t);if(this.to)this.park();const a=this.p[1],b=this.p[5];(t?a:b).x=0;(t?a:b).z=(t?-1:1)*4}
 move(p,dt){if(!p.out)super.move(p,dt)}
 think(p,dt){if(!p.out)super.think(p,dt)}
 pick(){return null} switchTo(){}
 celebrate(){super.celebrate();this.park()} finish(){super.finish();this.park()}
 step(dt,inp){super.step(dt,inp);this.park()}
 restart(){this.inNet=0;if(this.golden||this.clock<=0||this.score[0]>=this.to||this.score[1]>=this.to){this.finish();this.ball.owner=null;return false}this.kickoff(this.conceded);return true}
}

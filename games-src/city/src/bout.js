// Karate in the city with the big fight engine: quick hands and feet that join into combos, jumps, throws into the air, the power move and two powers.
import {Duel} from './eng/karate/fight/duel.js'; import {make} from './eng/karate/fight/fighters.js'; import {P as PO,MAGIC,lively} from './eng/karate/fight/show.js'; import {MV} from './eng/karate/fight/core.js'; import {MC} from './eng/karate/fight/magic.js'; import {side} from './eng/karate/looks.js';
const {abs,min,max,exp,round}=Math,POW=['fire','wind'],r2=v=>round(v*100)/100;
export class Bout extends Duel{
 constructor(X,L){super(X,{rounds:2,time:60,magic:1,...L,hero:'You',pad:{jump:1,mag:POW,mcol:MC,mname:k=>MAGIC[k].n}});this.names=['You',L.who];this.camX=1.05}
 setA(){return {...make('You'),mag:POW.slice(),look:this.X.dress?.(0,0)||side('You','blue')}}
 setB(){const L=this.L,q=L.q;L.ai=lively(q);const b=make(L.who),h=round(82+34*q);return {...b,sup:b.sup,power:b.power*(.55+.45*q),hp:h,max:h,mag:q>.4?POW.slice():null,look:this.X.dress?.(1,0)||side(L.who,'red')}}
 // two rounds in a row that nobody wins: then it is a draw
 end(who,t){super.end(who,t);this.dr=who<0?(this.dr||0)+1:0;if(this.dr>=2)this.last=true}
 // the thumb on the glass: the same borders as the stick of the fight games
 thumb(b,x,y){const h=abs(x),w=abs(y);this.w.stick(b,h>.26&&h>w*.42?x>0?1:-1:0,y<-.42&&w>h*.55,y>.48&&w>h*.6)}
 // a friend takes the other side: both are equally strong, and it starts from nought
 fresh(a,b){const w=this.w,h=this.he,m=this.me;this.L.two=1;this.noWarn=1;this.names=[a,b];h.br||={brain:h.brain,power:h.power,tough:h.tough,speed:h.speed,sup:h.sup,mag:h.mag};Object.assign(h,{brain:null,power:m.power,tough:m.tough,speed:m.speed,sup:m.sup,mag:POW.slice(),max:m.max});this.rounds=[0,0];this.no=this.dr=0;this.last=false;this.hold=this.cut=0;w.zones.length=w.balls.length=0;for(const q of [m,h])Object.assign(q,{rage:0,leg:0,mcd:{},burn:0,slow:0,skin:0,focus:0,in:{x:0,dn:0,up:0,bl:0}});this.begin(1)}
 back(){const h=this.he;if(h.br)Object.assign(h,h.br);h.br=null;h.in={x:0,dn:0,up:0,bl:0};this.L.two=0;this.noWarn=0}
 // ---- what the other phone has to know
 state(){return [this.me,this.he].map(b=>[r2(b.x),r2(b.y),b.face,b.st,b.f,b.stop|0,b.seq,b.id||'',r2(b.vx),r2(b.vy),round(b.hp),round(b.guard),round(b.focus),round(b.rage),b.leg|0,b.skin|0,b.burn|0,b.slow|0,b.out|0,b.fell?1:0,b.how||'',b.air|0,b.dur|0,b.dd|0,...POW.map(k=>b.mcd[k]|0),b.v.fn?b.st==='win'?2:1:0,b.max,b.sup])}
 // ---- on that phone: the bodies move by themselves between two pieces of news
 mirror(raw,A,N,dt,u){const p=this,mv=(b,i)=>{const a=A.B[i],n=N.B[i],same=a[6]===n[6],far=abs(n[0]-a[0])>1.5,go=A.z?0:max(0,dt*60-a[5]);if(b.seq!==a[6]||b.st!==a[3]){b.seq=a[6];b.st=a[3];b.id=a[7]||null;b.m=MV[a[7]]||null;if(b.st==='atk'&&!b.m)b.st='idle'}
   b.f=same&&n!==a?a[4]+(n[4]-a[4])*u:a[4]+go;b.x=b.ox=far?n[0]:a[0]+(n[0]-a[0])*u;b.y=b.oy=max(0,a[1]+(n[1]-a[1])*u);b.face=a[2]<0?-1:1;b.stop=a[5]>dt*60||A.z?1:0;b.vx=a[8];b.vy=a[9];
   [b.hp,b.guard,b.focus,b.rage,b.leg,b.skin,b.burn,b.slow,b.out,b.fell]=a.slice(10,20);b.how=a[20];b.air=a[21];b.dur=a[22];b.dd=a[23];b.max=a[27]||100;b.sup=a[28];POW.forEach((k,j)=>b.mcd[k]=a[24+j]);b.lag+=(b.hp-b.lag)*min(1,raw*5);
   const v=b.v;if(v.want!==a[26]){v.want=a[26];if(a[26]===1)v.pose(PO.bow,.1);else if(a[26]===2)v.celebrate(true);else v.free()}};
  mv(this.me,0);mv(this.he,1);const w=this.w;for(const z of w.zones){const t0=z.t;z.t+=raw*60;if(z.vx&&z.t>z.delay)z.x+=z.vx*raw;if(t0<z.delay&&z.t>=z.delay)this.event({t:'strike',z})}w.zones=w.zones.filter(z=>z.t<z.delay+z.life+(z.tail||0));for(const o of w.balls){o.t+=raw*60;o.x+=o.vx*raw}w.balls=w.balls.filter(o=>o.t<130&&abs(o.x)<7);
  this.al=0;for(const v of this.vs)v.step(raw,1);this.mg?.step(raw);this.fx.step(raw,innerHeight*(this.X.r?.getPixelRatio?.()||1));this.bar(this.hl);this.bar(this.hr);const h=this.he;this.p.power(h.focus);this.p.mags(POW.map(k=>h.mcd[k]/MAGIC[k].cd),h.rage,h.leg);
  if(A.k!==this.tt){this.tt=A.k;this.tm.textContent=String(A.k).slice(0,3)}const s=A.s.join();if(s!==this.rs){this.rs=s;this.rounds=[...A.s];this.pips()} }
}

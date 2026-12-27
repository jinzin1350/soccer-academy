// Other children of the same academy in the city. Only works when the city is opened from the app, by a family.
import * as T from 'three'; import {lookOf,clean,store} from './avatar.js'; const {sin,cos,abs,min,max,hypot,atan2,PI,exp}=Math;
export const PHRASES=['Hi!','Let’s play!','Good game!','Follow me!','Nice goal!','Well done!','One more!','See you!'];
const r2=v=>Math.round(v*100)/100,ang=(a,b)=>{let d=(b-a)%(PI*2);if(d>PI)d-=PI*2;if(d<-PI)d+=PI*2;return d};
const plate=(t,say)=>{const c=document.createElement('canvas');c.width=512;c.height=128;const g=c.getContext('2d');g.font=say?'400 62px "Lilita One"':'900 54px Nunito';const w=min(490,g.measureText(t).width+56);g.fillStyle=say?'#ffffff':'rgba(16,34,58,.78)';g.beginPath();g.roundRect(256-w/2,14,w,92,30);g.fill();if(say){g.beginPath();g.moveTo(236,104);g.lineTo(276,104);g.lineTo(256,127);g.fill()}g.fillStyle=say?'#10223a':'#fff';g.textAlign='center';g.textBaseline='middle';g.fillText(t,256,62,470);const x=new T.CanvasTexture(c);x.colorSpace=T.SRGBColorSpace;const o=new T.Sprite(new T.SpriteMaterial({map:x,depthWrite:false,toneMapped:false,fog:false}));o.scale.set(say?1.7:1.25,say?.425:.3125,1);o.renderOrder=8;return o};
export const fieldSign=n=>{const c=document.createElement('canvas');c.width=512;c.height=128;const g=c.getContext('2d'),C={football:'#35b36a',basketball:'#ee6a1c',hockey:'#2f7fd0'}[n];g.fillStyle=C;g.beginPath();g.roundRect(26,8,460,88,30);g.fill();g.beginPath();g.moveTo(228,94);g.lineTo(284,94);g.lineTo(256,126);g.fill();g.fillStyle='#fff';g.font='400 58px "Lilita One"';g.textAlign='center';g.textBaseline='middle';g.fillText('Play '+n,256,55,430);const x=new T.CanvasTexture(c);x.colorSpace=T.SRGBColorSpace;const o=new T.Sprite(new T.SpriteMaterial({map:x,depthWrite:false,toneMapped:false,fog:false}));o.renderOrder=7;return o};
export class Net{ constructor(X){this.X=X;this.id=null;this.o=new Map;this.cards=new Map;this.rooms=[];this.ws=null;this.port=null;this.t=0;this.try=0;this.st=0;
  addEventListener('message',e=>{if(e.data!=='kickademy-connect-v1'||e.source!==parent||parent===window||!e.ports[0])return;if(e.origin!==location.origin&&location.protocol!=='file:')return;this.port=e.ports[0];this.port.onmessage=v=>{const d=v.data||{};if(d.type==='online'){if(d.path)this.dial(d.path);else if(d.failed)this.again();else this.off=1}};this.ask()});
  document.addEventListener('visibilitychange',()=>{if(document.hidden){this.hid=setTimeout(()=>this.stop(),20000)}else{clearTimeout(this.hid);if(!this.ws)this.ask()}}) }
 ask(){if(this.port&&!this.ws&&!this.off&&this.X.SV.online!==false){this.port.postMessage({type:'online'})}}
 again(){if(document.hidden||this.X.SV.online===false)return;clearTimeout(this.rt);this.rt=setTimeout(()=>this.ask(),min(60000,3000*2**this.try++))}
 stop(){const w=this.ws;this.ws=null;if(w)try{w.close()}catch{}this.lost()}
 lost(){this.id=null;for(const k of [...this.o.keys()])this.out(k);this.rooms=[];const M=this.X.match;if(M?.sim)M.role='solo',M.alone();document.body.classList.remove('live')}
 dial(path){const u=new URL(path,location.href);u.protocol=u.protocol.replace('http','ws');let w;try{w=new WebSocket(u)}catch{return this.again()}this.ws=w;w.onmessage=e=>{if(this.ws===w)try{this.hear(JSON.parse(e.data))}catch(x){console.error(x)}};w.onclose=e=>{if(this.ws!==w)return;this.ws=null;this.lost();if(e.code!==4001)this.again()};w.onerror=()=>{} }
 say(d){if(this.ws&&this.ws.readyState===1){this.ws.send(JSON.stringify(d));this.sent=(this.sent||0)+1}}
 at(){const m=this.X.me;return [r2(m.x),r2(m.y),r2(m.z),r2(m.yaw%(PI*2)),r2(m.v)]}
 me(){if(this.id)this.say({o:'me',a:clean(this.X.av)})}
 zone(){for(const k of [...this.o.keys()])this.out(k);if(this.id)this.say({o:'z',z:this.X.zone,a:clean(this.X.av),p:this.at()})}
 card(r){return this.cards.get(r)} tag(r){const c=this.cards.get(r);return c?plate(c.name):null}
 keep(c){(window.__cityNames||=new Set).add(c.n);this.cards.set(c.r,{name:c.n,av:c.a});return c}
 look(c){return lookOf(c.a)}
 in(c){const X=this.X;this.out(c.r);this.keep(c);if(!X.root)return;const b=new X.Body(X.root,this.look(c)),[x,y,z,w,v]=c.p;b.at(x,y,z,w);b.v=v;b.to=c.p.slice();b.tag=plate(c.n);X.root.add(b.tag);if(X.COARSE)b.pl.detail(false);this.o.set(c.r,b)}
 out(r){const b=this.o.get(r);if(!b)return;b.tag.removeFromParent();b.bub?.removeFromParent();b.dispose();this.o.delete(r)}
 hear(d){ const X=this.X,M=X.match?.sim?X.match:null,A=X.match&&!M?X.match:null,tip=(t,s)=>X.fun?.tip(t,s);
  if(d.o==='hello'){if(d.a&&!X.av.done){X.av={...clean(d.a),done:1};store(X.av);if(X.me&&X.fun){X.fun.tab='';X.dress();if(X.mode==='panel')X.fun.close()}tip('Welcome back, '+(X.av.n||'champion')+'!',3)}this.id=d.ref;this.name=d.name;this.try=0;document.body.classList.add('live');if(X.mode!=='load')this.zone();if(M&&M.sim.ph!=='end'){M.sim.p[M.my].who=this.id;M.B[M.my].who=this.id;this.started(M)}}
  else if(d.o==='here'){for(const c of d.l)this.in(c);if(d.l.length)tip(d.l.length===1?d.l[0].n+' is here too.':d.l.length+' friends are here too.',4)}
  else if(d.o==='in'){this.in(d.c);if(!X.match)tip(d.c.n+' is here!',2.5)}else if(d.o==='out')this.out(d.r)
  else if(d.o==='p'){const b=this.o.get(d.r);if(b)b.to=d.p}
  else if(d.o==='say'){const b=this.o.get(d.r);if(b)this.bubble(b,PHRASES[d.i]||PHRASES[0]);if(b&&!d.i)b.do('wave',2.2)}
  else if(d.o==='rooms'){const old=new Set(this.rooms.map(r=>r.f));this.rooms=d.l;for(const r of d.l)if(!old.has(r.f)&&r.host!==this.id&&!X.match){const [z]=r.f.split(':');X.fun?.invite(r,z)}}
  else if(d.o==='noname'){X.av.n='';store(X.av);tip('Please choose another name.',5)}
  else if(d.o==='new'){const b=this.o.get(d.c.r);if(b){const p=b.to;d.c.p=p;this.in(d.c)}else this.keep(d.c)}
  else if(d.o==='who')this.keep(d.c)
  else if(d.o==='seat')this.seat=d
  else if(d.o==='nojoin'){this.seat=null;tip('That match is full or over. Start your own!',3)}
  else if(d.o==='taken'){if(M&&M.f.id===d.f){M.quit(1);this.join(X.fun.mt.L.find(f=>f.id===d.f))}}
  else if(d.o==='s'){if(this.seat){const f=X.fun.mt?.L.find(f=>f.id===this.seat.f),q=this.seat;this.seat=null;if(!f){this.say({o:'quit'});return}if(M||A)X.match.quit(1);if(X.mode!=='play')X.fun.close();X.fun.mt.start(f,q.n,{role:'guest',seat:q.i,state:d.m});tip('You play for the '+(X.match.sim.p[q.i].t?'Blues':'Reds')+'.',3.5)}else if(M&&M.role==='guest')M.sim.unpack(d.m,1)}
  else if(d.o==='v'){if(M&&M.role==='guest')M.hear(d.e)}
  else if(d.o==='came'){this.keep(d.c);if(M&&M.sim.p[d.i]){if(M.role==='host'){const p=M.sim.p[d.i];p.who=d.c.r;p.ix=p.iy=p.run=0;this.st=9}tip(d.c.n+' plays for the '+(M.sim.p[d.i].t?'Blues':'Reds')+' now!',3)}}
  else if(d.o==='gone'){if(M&&M.sim.p[d.i]){const p=M.sim.p[d.i];p.who=null;p.ix=p.iy=p.run=0}}
  else if(d.o==='host'){if(M){M.role='host';for(const p of M.sim.p){p.tg=null;if(p.i!==M.my&&p.who===null){p.ix=p.iy=0}}M.sim.ball.tg=null;this.st=9}}
  else if(d.o==='i'){if(M&&M.role==='host'){const p=M.sim.p[d.i];if(p&&p.who!==null){[p.ix,p.iy,p.run]=d.d}}}
  else if(d.o==='a'){if(M&&M.role==='host')M.sim.press(d.i,d.k)}
  else if(d.o==='over'||d.o==='drop'){if(M&&M.role!=='solo'){M.role='solo';if(d.o==='drop')M.alone()}} }
 bubble(b,t){b.bub?.removeFromParent();b.bub=plate(t,1);b.bt=3.2;this.X.root.add(b.bub)}
 phrase(i){const X=this.X;this.say({o:'say',i});const m=X.me;m.do(i===2||i===4||i===5?'cheer':'wave',2);this.my?.removeFromParent();this.my=plate(PHRASES[i],1);this.mt=3.2;X.root.add(this.my)}
 // matches
 room(f){const r=this.rooms.find(r=>r.f===f&&!r.full);return r?r.n.join(', ')+(r.n.length===1?' is':' are')+' playing here.':null}
 join(f){if(f&&this.ws){this.say({o:'join',f:f.id});this.X.fun.tip('One moment…',2)}}
 started(M){if(!this.id)return;if(M.role==='solo'){M.role='host';this.say({o:'open',f:M.f.id,n:M.size,k:M.sim.hoop?0:1})}this.li='';this.st=0}
 stopped(M){if(this.id&&M.role!=='solo')this.say({o:'quit'});M.role='solo'}
 tell(e){if(this.others())this.say({o:'v',e});if(e.k==='end'){this.say({o:'over'});this.X.match.role='solo'}}
 others(){const M=this.X.match;return M&&M.sim.p.some(p=>p.who!==null&&p.i!==M.my)}
 act(k){this.say({o:'a',k})}
 beat(M,dt){if(!this.id||M.role==='solo')return;this.st+=dt;if(M.role==='host'){if(this.others()){if(this.st>1/11){this.st=0;this.say({o:'s',m:M.sim.pack()})}}else if(this.st>1.5){this.st=0;this.say({o:'beat'})}}else{const p=M.sim.p[M.my],d=[r2(p.ix),r2(p.iy),p.run],k=d.map((v,i)=>i<2?Math.round(v*6):v).join();if(k!==this.li&&this.st>.09||this.st>1){this.li=k;this.st=0;this.say({o:'i',d})}} }
 step(dt){ const X=this.X,m=X.me,M=X.match;if(this.mt>0){this.mt-=dt;this.my.position.set(m.x,m.y+1.95,m.z);if(this.mt<=0)this.my.removeFromParent()}if(!this.id)return;this.t+=dt;this.pt=(this.pt||0)+dt;const lim=M?.4:.17;if(this.o.size&&this.t>lim){const a=this.at(),k=a.join();if(k!==this.la||this.t>5){this.la=k;this.t=0;this.say({o:'p',p:a})}}if(this.pt>12){this.pt=0;this.say({o:'ping'})}
  const inM=new Set(M?.sim?M.sim.p.map(p=>p.who):[]);let n=0;const L=[...this.o].sort((a,b)=>hypot(a[1].x-m.x,a[1].z-m.z)-hypot(b[1].x-m.x,b[1].z-m.z));for(const [r,b] of L){const q=b.to,d0=hypot(q[0]-b.x,q[2]-b.z);q[0]+=sin(q[3])*q[4]*dt;q[2]+=cos(q[3])*q[4]*dt;if(this.pt>1.2&&0)q[4]=0;b.age=(b.lq===q?(b.age||0)+dt:0);b.lq=q;if(b.age>1)q[4]*=.8;const k=d0>6?1:1-exp(-dt*9);b.x+=(q[0]-b.x)*k;b.y+=(q[1]-b.y)*(d0>6?1:min(1,dt*12));b.z+=(q[2]-b.z)*k;b.yaw+=ang(b.yaw,q[3])*min(1,dt*10);b.v+=(q[4]-b.v)*min(1,dt*9);const far=hypot(b.x-m.x,b.z-m.z),see=!inM.has(r)&&far<60&&n<(X.COARSE?8:16);if(see)n++;b.pl.group.visible=b.blob.visible=b.tag.visible=see;if(b.bub){b.bt-=dt;b.bub.visible=see;b.bub.position.set(b.x,b.y+1.98,b.z);if(b.bt<=0){b.bub.removeFromParent();b.bub=null}}b.tag.visible=see&&!b.bub&&far<26;b.tag.position.set(b.x,b.y+1.66,b.z);if(see){const g=X.walk.ground(b.x,b.z,b.y+.1,.6),gy=g>-50?g:b.y;b.step(dt,{gy,air:b.y>gy+.15,vy:0})}} }
}

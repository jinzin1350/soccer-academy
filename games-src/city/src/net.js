// Other children of the same academy in the city. Only works when the city is opened from the app, by a family.
import * as T from 'three'; import {lookOf,clean,store} from './avatar.js'; const {sin,cos,abs,min,max,hypot,atan2,PI,exp}=Math;
export const PHRASES=['Hi!','Let’s play!','Good game!','Follow me!','Nice goal!','Well done!','One more!','See you!'];
const r2=v=>Math.round(v*100)/100,ang=(a,b)=>{let d=(b-a)%(PI*2);if(d>PI)d-=PI*2;if(d<-PI)d+=PI*2;return d};
const plate=(t,say)=>{const c=document.createElement('canvas');c.width=512;c.height=128;const g=c.getContext('2d');g.font=say?'400 62px "Lilita One"':'900 54px Nunito';const w=min(490,g.measureText(t).width+56);g.fillStyle=say?'#ffffff':'rgba(16,34,58,.78)';g.beginPath();g.roundRect(256-w/2,14,w,92,30);g.fill();if(say){g.beginPath();g.moveTo(236,104);g.lineTo(276,104);g.lineTo(256,127);g.fill()}g.fillStyle=say?'#10223a':'#fff';g.textAlign='center';g.textBaseline='middle';g.fillText(t,256,62,470);const x=new T.CanvasTexture(c);x.colorSpace=T.SRGBColorSpace;const o=new T.Sprite(new T.SpriteMaterial({map:x,depthWrite:false,toneMapped:false,fog:false}));o.scale.set(say?1.7:1.25,say?.425:.3125,1);o.renderOrder=8;return o};
export const fieldSign=n=>{const c=document.createElement('canvas');c.width=512;c.height=128;const g=c.getContext('2d'),C={football:'#35b36a',basketball:'#ee6a1c',hockey:'#2f7fd0','flag football':'#7a48c8',karate:'#d3202c'}[n];g.fillStyle=C;g.beginPath();g.roundRect(26,8,460,88,30);g.fill();g.beginPath();g.moveTo(228,94);g.lineTo(284,94);g.lineTo(256,126);g.fill();g.fillStyle='#fff';g.font='400 58px "Lilita One"';g.textAlign='center';g.textBaseline='middle';g.fillText('Play '+n,256,55,430);const x=new T.CanvasTexture(c);x.colorSpace=T.SRGBColorSpace;const o=new T.Sprite(new T.SpriteMaterial({map:x,depthWrite:false,toneMapped:false,fog:false}));o.renderOrder=7;return o};
export class Net{ constructor(X){this.X=X;this.id=null;this.o=new Map;this.cards=new Map;this.rooms=[];this.ws=null;this.port=null;this.t=0;this.try=0;this.st=0;
  addEventListener('message',e=>{if(e.data!=='kickademy-connect-v1'||e.source!==parent||parent===window||!e.ports[0])return;if(e.origin!==location.origin&&location.protocol!=='file:')return;this.port=e.ports[0];this.port.onmessage=v=>{const d=v.data||{};if(d.type==='online'){if(d.path)this.dial(d.path);else if(d.failed)this.again();else this.off=1}};this.ask()});
  document.addEventListener('visibilitychange',()=>{if(document.hidden){this.hid=setTimeout(()=>this.stop(),20000)}else{clearTimeout(this.hid);if(!this.ws&&!this.gap)this.ask()}});const chk=()=>{if(this.ws&&!this.pa){this.pa=performance.now()-2500;this.say({o:'ping'})}};addEventListener('online',chk);navigator.connection?.addEventListener?.('change',chk);addEventListener('pagehide',()=>this.say({o:'bye'}));this.jobs=[];try{this.dev=sessionStorage.getItem('kc.dev')||''}catch{}if(!this.dev){this.dev=Math.random().toString(36).slice(2,12);try{sessionStorage.setItem('kc.dev',this.dev)}catch{}} }
 ask(){if(this.port&&!this.ws&&!this.off&&this.X.SV.online!==false){this.port.postMessage({type:'online'})}}
 again(){if(document.hidden||this.X.SV.online===false)return;clearTimeout(this.rt);this.rt=setTimeout(()=>this.ask(),min(60000,3000*2**this.try++))}
 stop(){this.say({o:'bye'});const w=this.ws;this.ws=null;if(w)try{w.close()}catch{}this.lost()}
 lost(){clearTimeout(this.gt);this.gap=0;this.key=null;this.jobs.length=0;this.id=null;for(const k of [...this.o.keys()])this.out(k);this.rooms=[];const A=this.X.match;if(A){if(A.role==='guest')this.left(A);else A.alone()}document.body.classList.remove('live')}
 dial(path,k){const u=new URL(path,location.href);u.protocol=u.protocol.replace('http','ws');if(k){u.searchParams.delete('t');u.searchParams.set('k',k)}else{this.path=path;u.searchParams.set('d',this.dev)}let w;try{w=new WebSocket(u)}catch{return this.again()}this.ws=w;const T_=setTimeout(()=>{if(w.readyState===0)try{w.close()}catch{}},k?2500:9000);w.onopen=()=>clearTimeout(T_);w.onmessage=e=>{this.pa=0;if(this.ws===w)try{this.hear(JSON.parse(e.data))}catch(x){console.error(x)}};w.onclose=e=>{clearTimeout(T_);if(this.ws!==w)return;this.ws=null;if(this.id&&this.key&&e.code!==4001&&e.code!==4000)return this.back();this.lost();if(e.code!==4001)this.again()};w.onerror=()=>{} }
 // a dead line often says nothing: ask for a sign of life, and call again when none comes
 pulse(A){const n=performance.now();if(!this.ws||this.ws.readyState!==1)return;if(this.pa&&n-this.pa>(A&&A.role==='host'?3500:5000)){const w=this.ws;this.ws=null;this.pa=0;try{w.close()}catch{}this.back();return}const q=A&&A.role==='guest'&&A.on&&A.ls&&n-A.ls>1500&&this.pt>1.5;if(!this.pa&&(this.pt>(A?3:6)||q)){this.pt=0;this.pa=n;this.say({o:'ping'})}}
 // the line is gone for a moment: everything stays as it is, and the phone calls back at once with its own key
 back(){const n=this.gap=(this.gap||0)+1;if(n>4||document.hidden){this.lost();this.try=0;return document.hidden?0:this.ask()}clearTimeout(this.gt);this.gt=setTimeout(()=>this.dial(this.path,this.key),[60,500,1200,1800][n-1])}
 say(d,f){if(this.ws&&this.ws.readyState===1){if(!f&&this.ws.bufferedAmount>12000&&/^[sp]$/.test(d.o))return;/* a slow line: the next one is newer */this.ws.send(JSON.stringify(d));this.sent=(this.sent||0)+1}}
 at(){const m=this.X.me;return [r2(m.x),r2(m.y),r2(m.z),r2(m.yaw%(PI*2)),r2(m.v)]}
 me(){if(this.id)this.say({o:'me',a:clean(this.X.av)})}
 zone(){for(const k of [...this.o.keys()])this.out(k);if(this.id)this.say({o:'z',z:this.X.zone,a:clean(this.X.av),p:this.at()})}
 card(r){return this.cards.get(r)} tag(r){const c=this.cards.get(r);return c?plate(c.name):null}
 keep(c){(window.__cityNames||=new Set).add(c.n);this.cards.set(c.r,{name:c.n,av:c.a});return c}
 look(c){return lookOf(c.a)}
 in(c){const X=this.X;this.out(c.r);this.keep(c);if(!X.root)return;const b=new X.Body(X.root,{...this.look(c),...(X.COARSE?{tex:.5}:{})}),[x,y,z,w,v]=c.p;b.at(x,y,z,w);b.v=v;b.to=c.p.slice();b.tag=plate(c.n);X.root.add(b.tag);if(X.COARSE)b.pl.detail(false);this.o.set(c.r,b)}
 // one new body at a time, so the picture does not stop when many friends are here
 soon(c){this.keep(c);this.jobs=this.jobs.filter(q=>q.r!==c.r);this.jobs.push(c)}
 out(r){if(this.jobs.length)this.jobs=this.jobs.filter(q=>q.r!==r);const b=this.o.get(r);if(!b)return;b.tag.removeFromParent();b.bub?.removeFromParent();b.dispose();this.o.delete(r)}
 hear(d){ const X=this.X,A=X.match,tip=(t,s)=>X.fun?.tip(t,s);
  if(d.o==='hello'){if(d.a&&!X.av.done){X.av={...clean(d.a),done:1};store(X.av);if(X.me&&X.fun){X.fun.tab='';X.dress();if(X.mode==='panel')X.fun.close()}tip('Welcome back, '+(X.av.n||'champion')+'!',3)}this.id=d.ref;this.key=d.key;this.gap=0;this.name=d.name;this.try=0;document.body.classList.add('live');if(X.mode!=='load')this.zone();if(A&&!A.fin)this.started(A)}
  else if(d.o==='again'){this.gap=0;this.la='';this.li='';if(A&&A.role!=='solo'&&!d.room){if(A.role==='guest')this.left(A);else{A.alone()}}}
  else if(d.o==='here'){for(const c of d.l)this.soon(c);if(d.l.length)tip(d.l.length===1?d.l[0].n+' is here too.':d.l.length+' friends are here too.',4)}
  else if(d.o==='in'){this.soon(d.c);if(!X.match)tip(d.c.n+' is here!',2.5)}else if(d.o==='out')this.out(d.r)
  else if(d.o==='p'){const b=this.o.get(d.r);if(b)b.to=d.p;else{const c=this.jobs.find(q=>q.r===d.r);if(c)c.p=d.p}}
  else if(d.o==='say'){const b=this.o.get(d.r);if(b)this.bubble(b,PHRASES[d.i]||PHRASES[0]);if(b&&!d.i)b.do('wave',2.2)}
  else if(d.o==='rooms'){const old=new Set(this.rooms.map(r=>r.f));this.rooms=d.l;for(const r of d.l)if(!old.has(r.f)&&r.host!==this.id&&!X.match){const [z]=r.f.split(':');X.fun?.invite(r,z)}}
  else if(d.o==='noname'){X.av.n='';store(X.av);tip('Please choose another name.',5)}
  else if(d.o==='new'){const b=this.o.get(d.c.r);if(b){const p=b.to;d.c.p=p;this.in(d.c)}else this.keep(d.c)}
  else if(d.o==='who'){this.keep(d.c);this.seat?.who.push({...d.c,i:d.i})}
  else if(d.o==='seat')this.seat={...d,who:[]}
  else if(d.o==='nojoin'){this.seat=null;tip('That match is full or over. Start your own!',3)}
  else if(d.o==='taken'){if(A&&A.f.id===d.f){const f=A.f;A.role='solo';X.fun.mt.leave();this.join(f)}}
  else if(d.o==='s'){if(this.seat&&!this.going){const f=X.fun.mt?.L.find(f=>f.id===this.seat.f),q=this.seat;this.seat=null;if(!f){this.say({o:'quit'});return}if(A){A.role='solo';X.fun.mt.leave()}this.going=1;const cards=[[q.i,X.av],...q.who.map(c=>[c.i,c.a])];X.fun.mt.play(f,{role:'guest',seat:q.i,lev:d.m.l||1,cards,refs:q.who.map(c=>[c.i,c.r])}).then(()=>{this.going=0;const B=X.match;if(!B||B.role!=='guest'){this.say({o:'quit'});return}B.state(d.m);tip('You play with '+q.who.map(c=>c.n).join(', ')+(q.i>=B.per===q.who.some(c=>c.i>=B.per)?'!':B.sport==='fight'?'. You wear red.':'. You are on the other team.'),3.5)})}else if(A&&A.role==='guest')A.state(d.m)}
  else if(d.o==='came'){this.keep(d.c);if(A&&A.role==='host'){A.came(d.i,d.c.r,{av:d.c.a});this.st=9;tip(d.c.n+(d.i<A.per?' joined your team!':' plays against you now!'),3)}else if(A&&A.role==='guest'){A.wear(d.i,d.c.a);A.who.set(d.i,d.c.r);A.tag(d.i,d.c.r)}}
  else if(d.o==='gone'){if(A?.role==='host')A.gone(d.i);else if(A?.role==='guest'){A.untag(d.i);A.who.delete(d.i)}}
  else if(d.o==='i'){if(A?.role==='host')A.input(d.i,d.d)}
  else if(d.o==='a'){if(A?.role==='host')A.act(d.i,d.k)}
  else if(d.o==='left'){this.seat=null;if(A?.role==='guest'){this.left(A);tip('Your friend had to go. Play on!',3)}}
  else if(d.o==='over'){if(A?.role==='guest'){const l=A.Q&&A.Q[A.Q.length-1],s=l?.m?.s||A.score(),t=A.seat>=A.per?1:0;A.role='solo';A.fin=1;A.on=0;X.fun.mt.result(A,s[t],s[1-t])}}
  else if(d.o==='drop'){if(A?.role==='host')A.alone()} }
 // the phone that ran the match is gone: this one goes on, with the same score
 left(A){const M=this.X.fun.mt,f=A.f,s=A.score(),t=A.seat>=A.per?1:0,m=String(A.lc||'').match(/(\d+):(\d\d)/);A.role='solo';M.leave();M.play(f,{score:[s[t],s[1-t]],left:m?+m[1]*60+ +m[2]:60})}
 bubble(b,t){b.bub?.removeFromParent();b.bub=plate(t,1);b.bt=3.2;this.X.root.add(b.bub)}
 phrase(i){const X=this.X;this.say({o:'say',i});const m=X.me;m.do(i===2||i===4||i===5?'cheer':'wave',2);this.my?.removeFromParent();this.my=plate(PHRASES[i],1);this.mt=3.2;X.root.add(this.my)}
 // matches
 room(f){const r=this.rooms.find(r=>r.f===f&&!r.full);return r?r.n.join(', ')+(r.n.length===1?' is':' are')+' playing here.':null}
 join(f){if(f&&this.ws){this.say({o:'join',f:f.id});this.X.fun.tip('One moment…',2)}}
 started(A){if(!this.id||A.role!=='solo'||A.f.F.solo)return;A.role='host';this.say({o:'open',f:A.f.id,n:A.per});this.li='';this.st=0}
 stopped(A){if(this.id&&A.role!=='solo')this.say({o:'quit'});A.role='solo'}
 over(A){if(this.id&&A.role==='host'){if(A.who.size)this.say({o:'s',m:{...A.pack(),l:A.lev}},1);this.say({o:'over'})}A.role='solo'}
 act(k){this.say({o:'a',k})}
 beat(A,dt){if(!this.id||A.role==='solo')return;this.st+=dt;if(A.role==='host'){if(A.who.size){if(this.st>(A.sport==='fight'?1/20:1/12)){this.st=0;this.say({o:'s',m:{...A.pack(),l:A.lev}})}}else if(this.st>1.5){this.st=0;this.say({o:'beat'})}}else{const d=(A.in||[0,0,0]).map(r2),k=d.map((v,i)=>i<2?Math.round(v*6):v).join();if(k!==this.li&&this.st>(A.sport==='fight'?.03:.08)||this.st>1){this.li=k;this.st=0;this.say({o:'i',d})}} }
 step(dt){ const X=this.X,m=X.me,A=X.match;if(this.mt>0){this.mt-=dt;this.my.position.set(m.x,m.y+1.95,m.z);if(this.mt<=0)this.my.removeFromParent()}if(!this.id)return;if(this.jobs.length&&(this.jt=(this.jt||0)-dt)<0&&!A){this.jt=.18;this.in(this.jobs.shift())}this.t+=dt;this.pt=(this.pt||0)+dt;const lim=A?.6:.17;if(this.o.size&&this.t>lim){const a=this.at(),k=a.join();if(k!==this.la||this.t>5){this.la=k;this.t=0;this.say({o:'p',p:a})}}this.pulse(A)
  const inM=new Set(A?A.who.values():[]);let n=0;const L=[...this.o].sort((a,b)=>hypot(a[1].x-m.x,a[1].z-m.z)-hypot(b[1].x-m.x,b[1].z-m.z));for(const [r,b] of L){const q=b.to,d0=hypot(q[0]-b.x,q[2]-b.z);q[0]+=sin(q[3])*q[4]*dt;q[2]+=cos(q[3])*q[4]*dt;if(this.pt>1.2&&0)q[4]=0;b.age=(b.lq===q?(b.age||0)+dt:0);b.lq=q;if(b.age>1)q[4]*=.8;const k=d0>6?1:1-exp(-dt*9);b.x+=(q[0]-b.x)*k;b.y+=(q[1]-b.y)*(d0>6?1:min(1,dt*12));b.z+=(q[2]-b.z)*k;b.yaw+=ang(b.yaw,q[3])*min(1,dt*10);b.v+=(q[4]-b.v)*min(1,dt*9);const far=hypot(b.x-m.x,b.z-m.z),see=!inM.has(r)&&!(A&&X.fun.mt.busy(b))&&far<60&&n<(X.COARSE?8:16);if(see)n++;b.pl.group.visible=b.blob.visible=b.tag.visible=see;if(b.bub){b.bt-=dt;b.bub.visible=see;b.bub.position.set(b.x,b.y+1.98,b.z);if(b.bt<=0){b.bub.removeFromParent();b.bub=null}}b.tag.visible=see&&!b.bub&&far<26;b.tag.position.set(b.x,b.y+1.66,b.z);if(see){b.pl.detail(far<(X.COARSE?6:14)&&(n<4||!X.COARSE)?false:0);const g=X.walk.ground(b.x,b.z,b.y+.1,.6),gy=g>-50?g:b.y;b.step(dt,{gy,air:b.y>gy+.15,vy:0})}} }
}

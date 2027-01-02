// Squat School. Hold to go down, let go to come up, together with the coach. Then the body starts to make the usual mistakes, and you put it right.
import {clamp,mix,pick,ss,CALL} from './common.js'; import {look} from '../looks.js'; import {Lines} from '../props.js'; const {sin,cos,abs,min,max,PI,random}=Math;
const CH=['Down and up','Knees','Back and chest','Jump and land','All together'],PL=['gym','gym','street','sunset','arena'];
const T5=[['Sit down, stand up','Like on a chair','Slow and steady','Stop at the bottom','Side view','Ten little seconds','No coach','Slower still','Change the speed','Sitting test'],
 ['Knees look at toes','Both knees','From the front','Keep them there','Slow knees','Quick eyes','No coach','Wobbly day','Strong knees','Knee test'],
 ['Chest up','Show your shirt','A long back','Which one is it?','From the side','Slow back','No coach','Tired back','Proud back','Back test'],
 ['Bend and jump','Land like a cat','Quiet feet','Higher','Soft knees','Jump again','Street jumps','Sunset jumps','Hardly a sound','Landing test'],
 ['Heels stay down','Three things','Coach is watching','Knees and heels','Everything at once','Slow and right','No coach','Ten good ones','The big hall','Squat licence']];
const FA=[[],['knees'],['lean','back'],[],['heels','knees','lean','back']];
const CO=[['Hold the button to go down. Let go to come up. Stay with the coach!','Sit back as if there is a chair behind you.','Go down until your thighs are level with the floor.'],
 ['The knees fall in? Tap KNEES OUT!','Your knees look where your toes look.','Watch the knees on the way down.'],
 ['The chest drops? Tap CHEST UP. The back goes round? Tap LONG BACK.','Show the picture on your shirt to the wall.','Look ahead, not at your feet.'],
 ['Hold to bend, let go to jump. Hold again when the ring closes, and land softly.','Bend your knees when you land, like a cat.','Can you land without a sound?'],
 ['Heels stay on the floor. Tap what the body needs!','Feet, knees, back: look at one after the other.','Slow and right beats fast and wrong.']];
const LE=['Sit back, then stand up tall. That is a squat.','Knees over the toes, never falling in.','Chest up and a long back keep you strong.','A soft landing bends the knees and makes no noise.','Heels down, knees out, chest up. Good squats look easy.'];
export const levels=[];for(let c=0;c<5;c++)for(let i=0;i<10;i++){const n=i===9?8:i<2?4:6,jump=c===3,k=i<2?2:n-2;
 levels.push({t:T5[c][i],place:PL[c],boss:i===9,jump,n,down:[1.7,1.7,2.2,1.8,1.9,2.4,1.9,2.8,1.8,2][i],stop:[.35,.35,.4,1.2,.5,.9,.6,.8,.6,.8][i],up:[1.4,1.4,1.8,1.4,1.5,1.6,1.5,2.0,1.2,1.5][i],mixed:i===8||i===9,solo:i===6,tol:mix(.24,.15,i/9),rate:FA[c].length?mix(.55,.95,i/9):0,fa:c===2&&i<2?['lean']:c===2&&i===2?['back']:c===4&&i===0?['heels']:c===4&&i===1?['heels','knees','lean']:c===4&&i===3?['heels','knees']:FA[c],grow:mix(1.5,.95,i/9),win:mix(.17,.095,i/9),view:i===4&&c===0||i===4&&c===2?'side':c===1&&i===2?'front':'',
  coach:CO[c][i===0?0:i%3],learn:LE[c],goals:[[`${k} good ${jump?'jumps':'squats'} of ${n}`,r=>r.ok>=k],[`${n-1} of ${n}`,r=>r.ok>=n-1],['All of them',r=>r.ok>=n]]})}
const T0=.15,T1=1.45,FLY=.85,LAND=.85+2*Math.sqrt(2*9.81*.20)/9.81;
class Play{ constructor(X,L){Object.assign(this,{X,L,n:0,ok:0,list:[],p:0,hold:false,f:null,w:0,u:0,err:0,en:0,wm:0,pm:0});
  const yaw=L.view==='side'?1.45:L.view==='front'?.12:.85;this.yaw=yaw;const duo=!L.solo&&!L.jump;this.x=duo?.62:0;X.mat3(X,this.x,3.5,yaw+PI/2,undefined,1.35);this.a=X.actor(look('You'),this.x,3.5,yaw);this.a.to(L.jump?'jump':'squat');
  if(duo){X.mat3(X,-.98,2.9,yaw+PI/2,'#e0662a',1.35);this.c=X.actor(look('Coach'),-.98,2.9,yaw);this.c.to('squat')}
  this.ln=new Lines(X,this.a,[['hips','neck',.0],['thighL','shinL'],['shinL','footL']]);
  X.ui(`<button class="big" data-b="go">HOLD</button>${L.fa.length?`<div class="fix">${L.fa.map(f=>`<button data-b="${f}">${CALL[f]}</button>`).join('')}</div>`:''}${L.jump?'<div class="ring" hidden><i></i><span>LAND</span></div>':'<div class="gauge"><u></u><em></em><i></i></div>'}`);this.$=s=>document.querySelector('#gm '+s);this.bar();this.rep(true)}
 bar(){this.X.bar(this.L.n,0,this.list.concat(this.n<this.L.n?['now']:[]))}
 rep(first){const L=this.L,k=L.mixed?pick([.75,1,1.35]):1;this.u=first?-3.2:-.75;this.d=L.down*k;this.s=L.stop;this.q=L.up*k;this.err=this.en=this.wm=this.pm=0;this.f=null;this.w=0;this.a.w={};this.plan=L.fa.length&&(random()<L.rate||this.n<2)?{f:pick(L.fa),at:mix(.25,.7,random())}:null;this.st=L.jump?'dip':'go';this.t=0;this.p=L.jump?0:this.p;this.land=null}
 // how deep the coach is now, 0..1
 want(u){return u<0?0:u<this.d?u/this.d:u<this.d+this.s?1:max(0,1-(u-this.d-this.s)/this.q)}
 btn(b,d,e){/* two thumbs: only the one that holds can let go */if(!d){this.up(0,0,e?.pointerId);return}if(b==='go'){this.hold=true;this.pid=e?.pointerId;if(this.L.jump)this.press();return} const X=this.X; if(this.f===b){this.fixed=true;X.FX.good(3);X.pop(pick(['BETTER!','STRONG!','YES!']),'g');this.f=null}else{X.FX.bad();X.pop('LOOK AGAIN','l');this.err+=.05;this.en+=.2}}
 key(k,d){if(k===' '||k==='ArrowDown'||k==='Enter')this.btn(d?'go':null,d);else if(d&&this.L.fa[+k-1])this.btn(this.L.fa[+k-1],true)}
 down(x,y,id){if(x>innerWidth*.4)this.btn('go',true,{pointerId:id})} up(x,y,id){if(id===undefined||id===this.pid)this.hold=false}
 press(){ if(this.st==='fly'&&this.land===null&&this.t>FLY+.12){this.land=this.t-LAND} }
 judge(ok,msg){const X=this.X;this.list.push(ok?'on':'no');if(ok){this.ok++;X.FX.good(this.ok);X.pop(pick(['STRONG!','GOOD ONE!','JUST RIGHT!','PERFECT!']),'g')}else{X.FX.bad();X.pop(msg,'l')}this.n++;this.a.smile=ok?.9:.2;this.bar();if(this.n>=this.L.n){this.st='end';X.later(()=>this.end(),.9)}else{this.n===1&&0;this.rep()}}
 step(dt){ const L=this.L,a=this.a,X=this.X; if(L.jump)this.jump(dt);else this.squat(dt);
  const bad=Object.entries(a.w).filter(e=>e[1]>.3).map(e=>e[0]),red='#ff4a3d',gr='#3ddc84',pale='#ffffff';this.ln.color(0,bad.includes('lean')||bad.includes('back')?red:gr);this.ln.color(1,bad.includes('knees')?red:this.p>.93||L.jump?gr:pale);this.ln.color(2,bad.includes('heels')||bad.includes('knees')?red:gr);this.ln.step() }
 squat(dt){ const L=this.L,a=this.a,X=this.X; if(this.st!=='end')this.u+=dt; const q=this.want(this.u),T=this.d+this.s+this.q;
  this.p=clamp(this.p+(this.hold?dt/this.d*1.12:-dt/this.q*1.12),0,1); if(this.st==='go'&&this.u>=0){const e=abs(this.p-q);this.err+=max(0,e-.05)*dt;this.en+=dt;this.pm=max(this.pm,this.p)}
  // a mistake creeps in
  if(this.plan&&!this.f&&this.u>0&&this.p>this.plan.at&&this.u<this.d+this.s){this.f=this.plan.f;this.plan=null;this.fixed=false;this.was=this.f;this.w=0;a.w[this.f]=0;X.FX.tick();if(this.n===0)X.tip('Look! '+{knees:'The knees fall in.',lean:'The chest drops.',back:'The back goes round.',heels:'The heels come up.'}[this.f],2.2)}
  for(const k in a.w){const on=k===this.f;a.w[k]=clamp(a.w[k]+(on?dt/L.grow:-dt/.3),0,1);if(on)this.w=a.w[k]} if(this.f&&this.w>.75)this.late=true;this.wm=max(this.wm,this.f?this.w:0);
  a.show(dt,T0+(T1-T0)*this.p); if(this.c)this.c.show(dt,T0+(T1-T0)*q);
  const g=this.$('.gauge');if(g){const k=x=>(x*100).toFixed(1)+'%';g.children[1].style.top=k(L.solo&&this.n>0&&this.u>.2?min(1,q):q);g.children[2].style.top=k(this.p);g.classList.toggle('ok',abs(this.p-q)<.14);g.children[1].style.opacity=L.solo?.25:1}
  const b=this.$('.big');if(b){const t=this.u>-.05&&this.u<this.d+this.s-.05;const w=this.hold?'HOLD':t?'HOLD':this.u<0?'READY':'LET GO';const lab=this.u>=this.d+this.s-.05?'LET GO':w;if(b.textContent!==lab)b.textContent=lab;b.classList.toggle('now',t!==this.hold&&this.u>-.05&&this.u<T)}
  if(this.st==='go'&&this.u>=T+.12){const e=this.err/max(.2,this.en),late=this.late;this.late=false;const fa=this.f||late;if(this.pm<.88)this.judge(false,'GO A LITTLE LOWER');else if(fa)this.judge(false,{knees:'WATCH THE KNEES',lean:'WATCH THE CHEST',back:'WATCH THE BACK',heels:'WATCH THE HEELS'}[this.was]);else if(e>L.tol)this.judge(false,'STAY WITH THE COACH');else this.judge(true)} }
 jump(dt){ const L=this.L,a=this.a,X=this.X,r=this.$('.ring'); if(this.st==='dip'){this.u+=dt;this.t=clamp(this.t+(this.hold?dt*.62:-dt*1.3),.0,.55);this.p=this.t/.55;if(!this.hold&&this.wasH&&this.t>.18){this.deep=this.p;this.st='fly';this.t=.56+(.55-this.t)*.15;X.FX.whoosh()}this.wasH=this.hold;const b=this.$('.big');const s=this.p>.9?'JUMP!':'BEND';if(b.textContent!==s)b.textContent=s;b.classList.toggle('now',this.p>.9)}
  else if(this.st==='fly'){const o=this.t;this.t+=dt*(this.t>.80&&this.t<LAND+.05?.62:1); const k=(LAND-this.t)/.40;r.hidden=this.t<.80||this.t>LAND+.2;if(!r.hidden){const s=X.screen(...a.bone('toeL'));r.style.left=s[0]+'px';r.style.top=s[1]+'px';r.style.setProperty('--k',(1+max(0,k)*1.5).toFixed(3));r.classList.toggle('now',abs(this.t-LAND)<L.win)}const b=this.$('.big');if(b.textContent!=='LAND')b.textContent='LAND';b.classList.toggle('now',!r.hidden&&abs(this.t-LAND)<L.win);
   if(o<LAND&&this.t>=LAND){X.FX.land?.(.5)} const good=this.land!==null&&abs(this.land)<L.win;a.w.stiff=this.land===null||!good?min(1,(a.w.stiff||0)+(this.t>LAND-.03?dt*9:0)):max(0,(a.w.stiff||0)-dt*12);
   if(this.t>LAND+.34&&!this.told){this.told=true;const soft=good;this.res=[soft&&this.deep>.85,this.deep<=.85?'BEND MORE BEFORE YOU JUMP':this.land===null?'HOLD WHEN YOU LAND':this.land<0?'A LITTLE LATER':'A LITTLE SOONER'];const [x,y]=this.res;if(x)X.FX.hand();else X.FX.bounce(1)}
   if(this.t>=a.len()-.06){this.told=false;const[x,y]=this.res;this.judge(x,y);this.wasH=false;r.hidden=true;if(this.st!=='end'){this.t=0}}}
  a.show(dt,this.t) }
 end(){if(this.over)return;this.over=true;const r={ok:this.ok,n:this.L.n};r.bars=[[this.L.jump?'Soft':'Right',this.ok/this.L.n*100,this.ok+'/'+this.L.n]];this.X.done(r)}
 shot(){const X=this.X,t=X.tall,d=this.c?4.35:3.7,cx=this.c?-.12:0,r=d*(t?1.5:1);X.look([cx+sin(X.time*.25)*.25+.1,this.L.jump?1.3:1.12,3.4+r+(this.L.jump?.9:0)],[cx+(t?0:.18),t?.62:this.L.jump?1.12:.66,3.3],t?44:this.L.jump?40:35,3)}
 bot(q){const L=this.L;if(this.st==='end')return;const bad=x=>random()>q+(1-q)*.35&&x;if(L.jump){if(this.st==='dip'){this.hold=this.p<.97;}else{if(this.land===null&&this.t>LAND-.02+(1-q)*.3*random())this.btn('go',true);this.hold=false}return}const w=this.want(this.u+.05);this.hold=w>this.p+(1-q)*.25*(random()-.3);if(this.f&&this.w>.25+(1-q)*.9)this.btn(this.f,true),this.hold=w>this.p} }
export default {id:'strong-squat',title:'Squat School',sub:'Down, stop, up. Learn the move that every sport needs.',chapters:CH,levels,demo:['squat','reach','jump'],make:(X,L)=>new Play(X,L)};

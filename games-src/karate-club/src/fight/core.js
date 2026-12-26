// The rules of a fight, 60 steps a second, without any picture. Everything the picture needs to know is in the bodies and in the list of events.
// Nobody gets hurt here: a hit costs energy. Who has no energy left is out of breath and sits down.
const {abs,min,max,sign,floor}=Math; export const mix=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>max(a,min(b,v));
// s: the step on which it touches, e: how long it can touch, t: how long it takes, r: how far apart two people may stand, y: high / mid / low
// d: energy, hs: how long the other one is busy, g: what it costs a guard, push: metres a second, drive: how far the attacker slides in, next: what may follow
export const MV={
 jab:{name:'Jab',s:7,e:3,t:20,r:1.0,y:'h',d:4,hs:18,g:6,push:1.3,drive:.45,next:{P:'rev',K:'front',dP:'upper',dK:'sweep'}},
 rev:{name:'Reverse Punch',s:9,e:3,t:28,r:1.06,y:'m',d:6,hs:21,g:8,push:1.6,drive:.5,next:{P:'hookp',K:'round',dP:'upper',dK:'sweep'}},
 hookp:{name:'Hook Punch',s:14,e:4,t:42,r:1.12,y:'m',d:10,down:[3.4,2.6],g:16,push:3,drive:.6},
 front:{name:'Front Kick',s:12,e:3,t:33,r:1.34,y:'m',d:7,hs:22,g:10,push:2.4,drive:.45,next:{K:'round',P:'rev',dP:'upper'}},
 round:{name:'Roundhouse',s:14,e:4,t:40,r:1.30,y:'h',d:11,down:[1.5,4.3],g:15,push:3,drive:.5,next:{K:'spin'}},
 spin:{name:'Spinning Hook Kick',s:22,e:5,t:50,r:1.28,y:'h',d:14,down:[4.4,3.6],g:22,push:4,drive:.8},
 lunge:{name:'Dash Punch',s:15,e:4,t:36,r:1.10,y:'m',d:9,hs:24,g:12,push:3.2,drive:1.7,next:{P:'hookp',K:'round'}},
 side:{name:'Side Kick',s:17,e:4,t:42,r:1.38,y:'m',d:12,down:[6.0,2.2],g:20,push:5,drive:.8},
 backfist:{name:'Backfist',s:9,e:3,t:25,r:1.0,y:'h',d:6,hs:25,g:8,push:1.2,drive:.3,next:{P:'rev',K:'side'}},
 axe:{name:'Axe Kick',s:25,e:4,t:52,r:1.20,y:'o',d:14,down:[1.2,-1],g:50,push:1.5,drive:.7},
 upper:{name:'Uppercut',s:13,e:4,t:44,r:1.0,y:'m',d:8,launch:[1.0,5.9],g:16,push:1.6,drive:.6,next:{K:'jk0'}},
 sweep:{name:'Leg Sweep',s:13,e:4,t:36,r:1.24,y:'l',low:1,d:7,down:[.7,2.0],g:12,push:1.2,drive:.5},
 jp:{name:'Flying Punch',s:7,e:20,t:60,air:1,r:.95,y:'o',d:8,hs:24,g:12,push:1.8},
 jk:{name:'Flying Kick',s:7,e:22,t:60,air:1,r:1.15,y:'o',d:10,down:[3.6,2.6],g:16,push:2.8},
 jk0:{name:'Rising Kick',s:9,e:5,t:44,r:1.30,y:'m',d:9,down:[4.2,4.0],g:14,push:2.6,drive:.8,rise:1},
 // ---- the big ones: they need full power
 dragon:{name:'Dragon Uppercut',sup:1,s:16,e:6,t:66,r:1.12,y:'m',d:26,launch:[1.6,7.4],g:40,push:2,drive:2.0,inv:18},
 bolt:{name:'Lightning Punch',sup:1,s:24,e:6,t:62,r:1.16,y:'m',d:27,down:[7.4,3.2],g:45,push:6,drive:5.0,inv:22},
 tornado:{name:'Tornado Kick',sup:1,s:16,e:4,t:84,r:1.34,y:'m',d:8,hs:26,g:18,push:.8,drive:1.6,inv:16,more:[[30,4,{d:8,hs:26,push:.8}],[46,5,{d:14,down:[5.4,4.6],push:4}]]},
 storm:{name:'Thousand Fists',sup:1,s:12,e:2,t:88,r:1.10,y:'m',d:3.4,hs:20,g:9,push:.3,drive:1.8,inv:12,more:[[18,2,0],[24,2,0],[30,2,0],[36,2,0],[42,2,0],[58,4,{d:10,down:[5.0,3.4],push:4}]]},
 quake:{name:'Earth Stomp',sup:1,s:26,e:4,t:66,r:3.2,y:'l',d:24,launch:[1.6,6.4],g:45,push:2,drive:0,inv:26},
 // ---- the skills: they need a moment of rest between two uses
 ball:{name:'Energy Ball',s:15,e:1,t:36,r:0,y:'m',d:11,hs:26,g:18,push:3,shoot:7.6},
 // ---- magic: the hands go forward, or up to the sky
 cast:{name:'Magic',s:11,e:1,t:27,r:0,y:'m',d:0,magic:1},
 castu:{name:'Magic',s:15,e:1,t:32,r:0,y:'m',d:0,magic:1},
 smash:{name:'Hammer',s:17,e:5,t:42,r:1.55,y:'o',d:17,down:[5.2,3.8],g:45,push:4,drive:.9},
 // ---- the giants
 slam:{name:'Slam',s:46,e:5,t:96,r:1.95,y:'o',d:18,down:[2.6,3.0],g:60,push:3,drive:.9,big:1},
 swing:{name:'Big Swing',s:38,e:6,t:84,r:2.0,y:'h',d:15,down:[5.0,3.0],g:34,push:4,drive:.8,big:1},
 stomp:{name:'Stomp',s:42,e:4,t:92,r:4.6,y:'l',d:14,down:[1.6,3.4],g:40,push:2,drive:0,big:1},
 rush:{name:'Bull Rush',s:44,e:26,t:104,r:1.3,y:'m',d:16,down:[6.0,3.0],g:45,push:5,run:6.4,big:1}};
// ---- things in the hand. r: reach, d: how hard, s: how quick, p: the movements, dn: how far the last one throws
export const ARM={gloves:{n:'Boxing Gloves'},bat:{n:'Foam Bat',r:1.62,d:9.5,s:11,p:['hook','knifestrike','hammer'],dn:[5.0,4.0]},staff:{n:'Bo Staff',r:2.05,d:8.5,s:10,p:['knifestrike','hook','reverse'],dn:[4.4,3.8],round:1},nun:{n:'Nunchaku',r:1.45,d:6,s:7,p:['knifestrike','hook','knifestrike','reverse'],dn:[3.8,3.6],round:1},light:{n:'Light Stick',r:1.75,d:10,s:9,p:['knifestrike','hook','hammer'],dn:[4.6,4.2]},hammer:{n:'Mega Hammer',r:1.70,d:17,s:18,p:['hook','hammer'],dn:[4.2,5.6],big:1},boom:{n:'Boomerang',r:1.2,d:7,s:8,p:['knifestrike','hook'],dn:[3.6,3.4]}};
for(const k in ARM){const A=ARM[k];A.p?.forEach((p,i)=>{const last=i===A.p.length-1;MV[k+(i+1)]={name:A.n,arm:k,pose:p,s:A.s+(last?3:0),e:4,t:A.s*2.6+(last?14:4)|0,r:A.r+(last&&A.round?.15:0),y:last&&p==='hammer'?'o':'m',d:A.d*(last?1.45:1),hs:24,g:12,push:1.6,drive:.6,...(last?{down:A.dn,g:26,push:3,round:A.round}:{next:{P:k+(i+2),K:'round'}})}})}
MV.toss={name:'Throw',s:10,e:1,t:28,r:0,y:'m',d:0,toss:1};
for(const k in MV){MV[k].id=k;MV[k].e||=3}
// n: name, cd: steps until it is ready again, c: colour, cast: f forward, u up, n at once
export const MAGIC={fire:{n:'Fireball',cd:190,c:'#ff7a2a',cast:'f',w:'A ball of fire. It burns for a while.'},bolt:{n:'Thunder',cd:300,c:'#7fd8ff',cast:'u',w:'Lightning from the sky, right on his head.'},ice:{n:'Ice Spikes',cd:340,c:'#a8ecff',cast:'f',w:'Ice grows out of the floor and freezes him.'},blink:{n:'Shadow Step',cd:270,c:'#b48cff',cast:'n',w:'One moment here, the next moment behind him.'},wind:{n:'Tornado',cd:400,c:'#d8fff0',cast:'f',w:'A storm carries him up into the air.'},clone:{n:'Shadow Twin',cd:760,c:'#8a7aff',cast:'n',w:'Your own shadow fights with you.'},shield:{n:'Crystal Shield',cd:560,c:'#7dffe0',cast:'n',w:'Nothing hurts you, and magic flies back.'},quake:{n:'Rock Storm',cd:430,c:'#e8b27a',cast:'u',w:'Rocks break out of the ground all around you.'},giant:{n:'Giant',cd:900,c:'#ffd23f',cast:'n',w:'You grow! Big, strong and hard to stop.'},heal:{n:'Magic Spring',cd:840,c:'#7dffb4',cast:'n',w:'Your energy comes back.'},wave:{n:'Dragon Wave',cd:620,c:'#ff9a3a',cast:'f',w:'A dragon of light runs across the whole floor.'},meteor:{n:'Meteor Rain',cd:940,c:'#ff5a3a',cast:'u',w:'Five burning stones from space.'}};
export const SKILLS={ball:['Energy Ball',300],blink:['Shadow Step',330],shield:['Iron Skin',540],heal:['Deep Breath',720]};
export const KICKS=new Set(['front','round','spin','side','axe','sweep','jk','jk0','tornado','quake']);
export const SUPERS={dragon:'Dragon Uppercut',bolt:'Lightning Punch',tornado:'Tornado Kick',storm:'Thousand Fists',quake:'Earth Stomp'};
const DT=1/60;
export class Body{ constructor(o={}){ Object.assign(this,{x:0,y:0,z:0,z0:0,vx:0,vy:0,face:1,team:0,hp:100,max:100,st:'idle',f:0,n:0,stop:0,guard:100,focus:0,combo:0,hits:0,wide:.30,scale:1,speed:1,power:1,tough:1,sup:'dragon',id:null,m:null,can:null,brain:null,warn:0,out:0,seq:0,lag:100,air:0,rest:0,armor:0,in:{x:0,dn:0,up:0,bl:0},buf:null,blAt:-99,dashT:-99,dashD:0,upHeld:0,dizzyN:0,vz:0,ab:'',skill:'',cd:0,slow:0,burn:0,skin:0,pp:1,pk:1,fp:1,mag:null,mcd:{},mp:1,cdm:1,leg:0,rage:0,big:0,ham:0,pk0:null},o);this.max=this.hp=o.hp||100;this.lag=this.hp;this.stat={hit:0,block:0,parry:0,counter:0,taken:0,best:0,sup:0,log:{},chains:{},dmg:0,launch:0,down:0} }
 get low(){return this.st==='crouch'||this.st==='atk'&&this.m.low} get busy(){return this.st!=='idle'&&this.st!=='crouch'&&this.st!=='block'} get live(){return this.out===0}
 set(st){this.st=st;this.f=0;this.n=0;this.seq++;if(st!=='atk'){this.id=null;this.m=null}return this} }
export class World{ constructor(o={}){Object.assign(this,{t:0,bs:[],ev:[],W:4.4,on:true,tok:1,rnd:Math.random,points:false,parry:7,g:1,deep:0,L:null,R:null,Z:1.15,balls:[],zones:[]},o)}
 add(b){this.bs.push(b);return b} say(t,o){this.ev.push({t,...o})}
 foe(b){if(b.aim&&b.aim.live&&!this.bs.some(o=>o.team!==b.team&&o.live&&!o.prop&&abs(o.x-b.x)<1.15&&abs(o.z-b.z)<.8))return b.aim;let r=null,d=1e9;for(const o of this.bs)if(o.team!==b.team&&o.live&&!o.hidden){const q=abs(o.x-b.x)+abs(o.z-b.z)*(this.deep?1.5:.6)+(o.prop&&b.free?1.1:0)+(o.st==='down'?.8:0)-(sign(o.x-b.x)===b.face?.35:0);if(q<d){d=q;r=o}}return r}
 // a button: P punch, K kick, S the big one, or the name of a move
 press(b,k){b.buf={k,at:this.t,x:b.in.x*b.face,dn:b.in.dn}}
 // the direction: -1 left, 1 right. Twice quickly is a dash
 stick(b,x,dn,up){ const i=b.in;if(x&&x!==i.x){if(this.t-b.dashT<16&&b.dashD===x)b.dashGo=x;b.dashT=this.t;b.dashD=x} i.x=x;i.dn=dn?1:0;if(up&&!i.up)b.upAt=this.t;i.up=up?1:0 }
 block(b,v,slow){if(v&&!b.in.bl)b.blAt=slow?-99:this.t;b.in.bl=v?1:0}
 pick(b,q){ const k=q.k; if(k==='J'){b.upAt=this.t;return null} if(k==='X'){this.useSkill(b);return null} if(b.hold){if(/^[PKSG]$/.test(k)&&b.y<=0)return 'toss';if(k!=='J')return null}else if(k==='G'){this.say('grab',{b});return null} if(k==='L'){this.legend(b);return null} if(b.ham>0&&b.y<=0&&(k==='P'||k==='S'))return 'smash'; if(/^M\d$/.test(k))return this.magic(b,+k[1]); if(MV[k])return k; if(k==='P'&&b.arm&&b.y<=0&&!q.dn&&MV[b.arm+'1']){if(b.arm==='boom'&&!this.balls.some(o=>o.k==='boom'&&o.a===b)){const o=this.foe(b);if(!o||abs(o.x-b.x)>1.35||abs(o.z-b.z)>.5)return 'toss'}return b.arm+'1'} if(k==='S')return b.focus>=100?b.sup:null; if(b.y>0)return k==='P'?'jp':'jk'; if(q.dn)return k==='P'?'upper':'sweep'; if(q.x>0)return k==='P'?'lunge':'side'; if(q.x<0)return k==='P'?'backfist':'axe'; return k==='P'?'jab':'front' }
 // ---- magic
 legend(b){if(b.rage<100||b.leg>0)return false;b.rage=0;b.leg=540;b.hp=min(b.max,b.hp+b.max*.12);b.mcd={};b.guard=100;b.slow=b.burn=0;b.grace=30;this.say('legend',{b});for(const v of this.bs)if(v.team!==b.team&&v.live&&!v.prop&&abs(v.x-b.x)<2.4&&v.y<.5&&!v.grace&&v.st!=='down'){v.set('fly');v.fell=0;v.how='';v.vx=sign(v.x-b.x||1)*5;v.vy=3;v.y=.03}return true}
 magic(b,i){const id=b.mag&&b.mag[i],M=MAGIC[id];if(!M||b.mcd[id]>0)return null;if(b.y>0&&M.cast!=='n')return null;b.mcd[id]=M.cd*b.cdm;b.stat.mag=(b.stat.mag||0)+1;(b.stat.used||={})[id]=(b.stat.used[id]||0)+1;if(M.cast==='n'){this.say('magic',{b,id});this.spell(b,id);return null}b.spell_=id;this.say('magic',{b,id});return M.cast==='u'?'castu':'cast'}
 zone(a,o){const z={a,team:a?a.team:-1,t:0,delay:0,life:4,r:.6,h:2.2,vx:0,z:this.deep&&a?a.z:0,...o,did:new Set};this.zones.push(z);this.say('zone',{z});return z}
 spell(b,id){const F=b.face,o=this.foe(b),mp=b.mp;const X=o?o.x:b.x+F*2; switch(id){
  case'fire':this.balls.push({a:b,x:b.x+F*.55*b.scale,y:1.05*b.scale,z:b.z,vx:F*7.4,t:0,k:'fire',p:{d:11*mp,hs:26,g:18,push:3,burn:150,mag:1}});this.say('shoot',{b,k:'fire'});break;
  case'wave':this.balls.push({a:b,x:b.x+F*.7*b.scale,y:.95,z:b.z,vx:F*5.6,t:0,k:'wave',big:2.4,p:{d:21*mp,g:40,push:4,down:[6.2,4.4],mag:1}});this.say('shoot',{b,k:'wave'});break;
  case'bolt':this.zone(b,{k:'bolt',x:X,...(this.deep&&o?{z:o.z}:{}),delay:24,life:5,r:.72,h:5,tail:16,p:{d:14*mp,g:22,push:.4,stun:46,y:'o'}});break;
  case'ice':for(let i=0;i<5;i++)this.zone(b,{k:'ice',x:b.x+F*(.95+i*.74),delay:5+i*5,life:6,r:.46,h:.9,tail:70,i,p:{d:9*mp,g:24,push:.6,freeze:92,y:'l'}});break;
  case'wind':this.zone(b,{k:'wind',x:b.x+F*.9,vx:F*2.6,delay:4,life:120,r:.58,h:3.2,every:17,tail:10,p:{d:3.6*mp,g:9,launch:[.55,4.2],push:.5,y:'m'}});break;
  case'quake':for(const s of[-1,1])for(let i=0;i<3;i++)this.zone(b,{k:'rock',x:b.x+s*(.95+i*.85),delay:3+i*7,life:6,r:.52,h:.8,tail:46,i,p:{d:13*mp,g:30,launch:[1.5*s*F,5.6],push:2,y:'l'}});break;
  case'meteor':for(let i=0;i<6;i++)this.zone(b,{k:'meteor',...(this.deep?{z:clamp((o?o.z:0)+(this.rnd()-.5)*(i?1.4:.2),-1,1)}:{}),x:clamp(X+(this.rnd()-.5)*(i?3.0:.4),this.lo,this.hi),delay:34+i*15,life:5,r:.78,h:1.8,tail:22,i,p:{d:10*mp,g:24,down:[2.2,3.8],push:2,y:'o'}});break;
  case'shield':b.skin=230;break; case'heal':b.heal=170;break;
  case'giant':b.big=430;break;
  case'clone':this.say('clone',{b});break;
  case'blink':if(o){const x0=b.x,d=b.x<o.x?1:-1;b.x=clamp(o.x+d*(.95+(o.scale-1)*.3),this.lo+.2,this.hi-.2);b.ox=b.x;b.face=-d;b.grace=24;b.y=0;b.vy=0;this.say('blink',{b,x0});b.set('idle')}break } }
 zoneStep(){for(const z of this.zones){z.t++;if(z.vx&&z.t>z.delay){z.x+=z.vx*DT;if(z.x<this.lo-.3||z.x>this.hi+.3)z.vx*=-1}if(z.t===z.delay)this.say('strike',{z});if(z.t<z.delay||z.t>=z.delay+z.life||!this.on)continue;if(z.every&&(z.t-z.delay)%z.every===0)z.did.clear();
   for(const v of this.bs){if(v.team===z.team||!v.live||v.hidden||v.prop||z.did.has(v))continue;if(abs(v.x-z.x)>z.r+.24*v.scale||v.y>z.h||this.deep&&abs(v.z-z.z)>(z.rz||.62))continue;if(v.inv||v.grace>0||v.st==='down'||v.st==='up'||v.st==='fly'&&v.fell)continue;z.did.add(v);if(v.skin>0&&z.a){this.say('reflect',{b:v});continue}const a=z.a||(this.nature||=new Body({team:-1,power:1})),f=a.face;a.face=z.vx?sign(z.vx):v.x>=z.x-.001?1:-1;if(z.a&&z.k!=='rock'&&z.k!=='wind')a.face=v.x>=z.a.x?1:-1;const h0=a.stop;this.hit(a,v,{hs:26,push:1,g:10,y:'m',d:6,...z.p,mag:1,id:z.k});a.stop=h0;a.face=f}}
  this.zones=this.zones.filter(z=>z.t<z.delay+z.life+(z.tail||0))}
 // one of the four skills
 useSkill(b){const s=b.skill;if(!s||b.cd>0||b.y>0)return false;b.cd=SKILLS[s][1]*(b.cdK||1);b.cdM=b.cd;b.stat.skill=(b.stat.skill||0)+1;if(s==='ball'){this.start(b,'ball');return true}this.say('skill',{b,s});if(s==='shield')b.skin=210;else if(s==='heal'){b.heal=(b.cdK||1)>1?85:150}else if(s==='blink'){const o=this.foe(b);if(o){const x0=b.x,d=b.x<o.x?1:-1;b.x=clamp(o.x+d*(.95+(o.scale-1)*.3),this.lo+.2,this.hi-.2);if(this.deep)b.z=o.z;b.ox=b.x;b.face=-d;b.grace=22;this.say('blink',{b,x0});b.set('idle')}}return true}
 get lo(){return this.L??-this.W} get hi(){return this.R??this.W}
 start(b,id){ const m=MV[id]; if(b.can&&!b.can.has(id))return false; if(m.sup){b.focus=0;b.stat.sup++;this.say('super',{b,m})} b.set('atk');b.id=id;b.m=m;b.did=new Set;b.touch=0;b.drive=(m.drive||0);b.part=0;b.warn=0;if(m.rise){b.vy=4.6} this.say('swing',{b,m});return true }
 turn(b){if(b.free&&b.in.x){b.face=b.in.x;const o=this.foe(b);b.tgt=o&&(o.x-b.x)*b.face>-.1?o:null;return}const o=b.tgt&&b.tgt.live?b.tgt:this.foe(b);b.tgt=o;if(o&&(!b.free||abs(o.x-b.x)<2.2)&&abs(o.x-b.x)>.05)b.face=o.x>b.x?1:-1}
 step(){ this.t++; const bs=this.bs; for(const b of bs)if(b.brain&&b.live&&this.on)b.brain.think(this,b); for(const b of bs)this.body(b);
  for(const b of bs)if(b.st==='atk'&&!b.stop)this.reach(b);
  // nobody stands inside somebody else
  for(let i=0;i<bs.length;i++)for(let j=i+1;j<bs.length;j++){const a=bs[i],b=bs[j];if(!solid(a)||!solid(b)||a.y>.9||b.y>.9)continue;const same=a.team===b.team,w=(a.wide*a.scale+b.wide*b.scale)*(same?.75:1),d=b.x-a.x;if(abs(a.z-b.z)>(this.deep?.40:same?.5:9))continue;if(a.prop&&b.prop||a.ghost||b.ghost)continue;if(abs(d)<w){const p=(w-abs(d))/2*(d<0?-1:1),ka=a.scale>1.2?.15:b.scale>1.2?1.85:1;if(a.prop){b.x+=p*2;continue}if(b.prop){a.x-=p*2;continue}a.x-=p*ka;b.x+=p*(2-ka)}}
  this.fly();if(this.zones.length)this.zoneStep()
  for(const b of bs){const l=this.lo,h=this.hi;if(b.loose)b.edge=0;else if(b.x<l){b.x=l;b.edge=1}else if(b.x>h){b.x=h;b.edge=1}else b.edge=0;if(this.deep)b.z=clamp(b.z,-this.Z,this.Z);b.lag+=(b.hp-b.lag)*(b.st==='hit'||b.st==='lift'||b.st==='fly'?.0:.09)} }
 // the energy balls
 fly(){ for(const o of this.balls){o.t++;o.x+=o.vx*DT;if(o.g){o.vy-=o.g*DT;o.y+=o.vy*DT;if(o.y<.2){o.dead=1;this.say('pop',{o});continue}}if(o.ret&&o.t>30){if(o.ret===1){o.ret=2;o.did.clear()}const d=o.a.x-o.x;o.vx=clamp(o.vx+sign(d)*1.1,-10,10);o.z+=(o.a.z-o.z)*.08;if(abs(d)<.4)o.dead=1}for(const v of this.bs){if(o.did?.has(v))continue;if(v.team===o.a.team||!v.live||v.hidden||o.dead)continue;if(abs(v.x-o.x)>.30*v.scale+.12||abs(v.z-o.z)>.45)continue;if(v.y>.62||v.inv||v.grace>0||v.st==='down'||v.st==='up'||v.st==='fly'&&v.fell)continue;if(v.skin>0&&o.p?.obj&&v.ironed)v.skin=v.ironed=0;if(v.skin>0){o.vx*=-1.15;o.did?.clear();o.a=v;o.t=0;this.say('reflect',{b:v});continue}if(o.thru>1){o.thru--;o.did.add(v)}else o.dead=1;const f=o.a.face;o.a.face=o.vx>0?1:-1;this.hit(o.a,v,{...MV.ball,id:'ball',ball:1,...(o.p||{})});o.a.face=f;this.say('pop',{o,v})}if(o.t>110||o.x<this.lo-1.5||o.x>this.hi+1.5)o.dead=1}this.balls=this.balls.filter(o=>!o.dead) }
 body(b){ if(b.prop){if(b.stop>0)b.stop--;return} const G=15/60*this.g; if(b.cd>0)b.cd--;if(b.mag)for(const k in b.mcd)if(b.mcd[k]>0)b.mcd[k]-=b.leg>0?3:1;if(b.leg>0)b.leg--;if(b.ham>0)b.ham--;if(b.big>0||b.sc0){if(!b.sc0)b.sc0=b.scale;if(b.big>0)b.big--;const T=b.big>0?b.sc0*1.42:b.sc0;b.scale+=(T-b.scale)*.12;if(b.big<=0&&abs(b.scale-T)<.004){b.scale=b.sc0;b.sc0=0}}if(b.slow>0)b.slow--;if(b.skin>0)b.skin--;if(b.live&&this.on){if(b.burn>0){b.burn--;if(b.hp>4)b.hp-=.035}if(b.heal>0){b.heal--;b.hp=min(b.max,b.hp+b.max*.0016)}if(b.ab==='heal'&&this.t-(b.hAt||0)>110&&b.hp<b.max)b.hp+=.035} if(b.stop>0){b.stop--;return} const i=b.in,on=this.on&&b.live; b.f++;if(b.grace>0)b.grace--; if(b.buf&&this.t-b.buf.at>14)b.buf=null;
  if(b.guard<100&&this.t-(b.gAt||0)>45)b.guard=min(100,b.guard+.55); if(b.hits&&!stunned(b)&&this.t-(b.hAt||0)>4){this.end(b)}
  const F=b.face,sp=b.speed*(b.slow>0?.58:1)*(b.leg>0?1.22:1)*(b.hold?.80:1)*(b.skate>0?1.75:1); let q=b.buf;if(b.skate>0)b.skate--;
  switch(b.st){
   case'idle':case'crouch':case'block':{ if(b.y>0)b.y=0; if(on)this.turn(b); if(!on){b.vx*=.8;break}
    if(q){const id=this.pick(b,q);b.buf=null;if(id&&this.start(b,id))break}
    if(b.upAt&&this.t-b.upAt<8){b.upAt=0;b.set('squat');b.jx=i.x;break}
    if(b.dashGo){const d=b.dashGo;b.dashGo=0;if(b.st!=='block'){b.set('dash');b.dd=d*F;b.dx=d;this.say('dash',{b});break}}
    const w=i.bl?'block':i.dn?'crouch':'idle';if(w!==b.st)b.set(w); b.vx=w==='idle'?i.x*(i.x*F>0?2.5:2.05)*sp*(b.jog||1):b.vx*.7;if(this.deep){const v=w==='idle'?(i.z||0)*1.75*sp*(b.jog>1?1.25:1):0;b.vz=v;b.z+=v*DT} break}
   case'dash':{const n=b.dd>0?15:19,v=b.dd>0?6.4:5.4;b.vx=b.dx*v*sp*(1-b.f/n*.55);b.inv=b.dd<0&&b.f<11?1:0;if(q&&b.f>5&&on){const id=this.pick(b,q);b.buf=null;b.inv=0;if(id&&this.start(b,id))break}if(b.f>=n){b.inv=0;b.set('idle')}break}
   case'squat':b.vx*=.8;if(b.f>=4){b.set('air');b.vy=6.1;b.vx=b.jx*3.1*sp;b.y=.02;this.say('jump',{b})}break;
   case'air':b.vy-=G;if(q&&on){const id=this.pick(b,q);b.buf=null;if(id&&MV[id].air)this.start(b,id)}if(b.y<=0&&b.vy<0){b.y=0;b.set('land');this.say('land',{b})}break;
   case'land':b.vx*=.6;if(b.f>=5)b.set('idle');break;
   case'atk':this.atk(b,on);break;
   case'hit':case'stag':b.vx*=.88;if(b.f>=b.dur){b.set('idle');if(on)this.turn(b)}break;
   case'ice':b.vx=0;b.vy=0;if(b.y>0)b.y=max(0,b.y-.08);if(b.f>=b.dur){this.say('thaw',{b});b.set('idle');b.grace=12}break;
   case'dizzy':b.vx*=.8;if(b.y>0)b.y=max(0,b.y-.085);if(b.wob&&++b.wob>(this.wobT||390)){b.wob=0;b.out=1;b.set('fly');b.fell=0;b.how='trip';b.vx=-b.face*.8;b.vy=1.2;b.y=.03;this.say('ko',{v:b,a:b.by||b,self:1,x:b.x,y:1,p:{d:0}});break}if(b.f>=b.dur)b.set('idle');break;
   case'lift':b.vy-=G*(1+b.air*.12);b.vx*=.992;if(b.y<=0&&b.vy<0)this.floor(b);break;
   case'fly':if(b.y>0||b.vy>0)b.vy-=G;b.vx*=b.y>0?.985:.86;if(b.y<=0&&b.vy<0){b.y=0;b.vy=0;if(!b.fell){b.fell=1;this.say('fall',{b})}}if(b.f>=46&&b.y<=0)this.lie(b);break;
   case'down':b.vx*=.8;if(b.out){if(b.out===1&&b.f>20){b.out=2}if(b.runs&&b.f>62){b.set('flee');b.face=b.runs;b.loose=1}break}if(b.f>=(b.buf?12:26)||!on&&b.f>30)b.set('up');break;
   case'up':b.vx=0;if(b.f>=34){b.set('idle');b.inv=0;if(b.free)b.grace=50;this.turn(b)}break;
   case'flee':b.vx=b.face*4.6;break;
   default:b.vx*=.8 }
  b.x+=b.vx*DT;if(b.vy||b.y>0)b.y=max(0,b.y+b.vy*DT); if(b.y<=0&&b.vy<0&&!['lift','fly','air'].includes(b.st)&&!(b.st==='atk'&&b.m.air))b.vy=0 }
 floor(b){b.y=0;b.vy=0;b.set('fly');b.f=16;b.fell=1;b.how='air';this.say('fall',{b})}
 lie(b){b.set('down');b.vx*=.3}
 atk(b,on){ const G=15/60*this.g,m=b.m,f=b.f,o=b.tgt; if(m.air){b.vy-=G;if(b.y<=0&&b.vy<0){b.y=0;b.set('land');this.say('land',{b})}return}
  if(m.rise){if(b.y>0||b.vy>0)b.vy-=G;b.vx*=.97}
  if(m.magic&&f===m.s&&b.spell_){this.spell(b,b.spell_);b.spell_=null}
  if(m.toss&&f===m.s){if(b.hold){const o=b.hold;b.hold=null;this.balls.push({a:b,k:'obj',o,x:b.x+b.face*.5,y:1.45*b.scale,z:b.z,vx:b.face*8.6,vy:.9,g:7.5,t:0,thru:b.team?1:3,did:new Set,p:{d:o.d*(b.tp||1),hs:26,g:34,push:4,down:[4.6,3.8],mag:1,obj:1}});this.say('toss',{b,o})}else if(b.arm==='boom'){this.balls.push({a:b,k:'boom',x:b.x+b.face*.5,y:1.1,z:b.z,vx:b.face*9.5,t:0,ret:1,thru:9,did:new Set,p:{d:10*(b.armD||1),hs:26,g:16,push:2,mag:1,obj:1}});this.say('toss',{b})}}
  if(m.shoot&&f===m.s){this.balls.push({a:b,x:b.x+b.face*.55*b.scale,y:1.05*b.scale,z:b.z,vx:b.face*m.shoot*(b.ballV||1),t:0});this.say('shoot',{b})}
  if(this.deep&&o&&o.live&&f<=m.s&&abs(o.z-b.z)<1.0)b.z+=(o.z-b.z)*.16;
  if(m.run){b.vx=f>=m.s&&f<m.s+m.e?b.face*m.run:b.vx*.8}
  else if(f<=m.s&&b.drive>0&&o){ // slide in, but only as far as needed
   const need=abs(o.x-b.x)-(m.r-.16)*b.scale*.98,left=m.s-f+1,v=clamp(need/left,0,b.drive/ max(4,m.s*.6));b.vx=b.face*min(v/DT,m.sup?17:11);b.drive-=max(0,v) } else b.vx*=f<=m.s?.75:.8;
  // what comes next: only after it has touched something
  const q=b.buf;if(q&&on&&b.touch&&f>=m.s+3&&m.next){const n=m.next[(q.dn?'d':'')+q.k]||(MV[q.k]&&Object.values(m.next).includes(q.k)?q.k:null)||(q.k==='S'&&b.focus>=100?b.sup:null)||m.next[q.k];if(n&&(!b.can||b.can.has(n))){b.buf=null;const h=b.path||'';this.turn(b);this.start(b,n);return}}
  if(f>=m.t){b.set('idle');b.inv=0;if(on)this.turn(b)} }
 reach(b){ const m=b.m,f=b.f; let p=m,s=m.s,e=m.e,k=0; if(m.inv)b.inv=f<=m.inv?1:0; if(m.more)for(let i=0;i<m.more.length;i++)if(f>=m.more[i][0]){[s,e,p]=m.more[i];p={...m,...(p||{})};if(p.down)p.hs=0;k=i+1} if(k!==b.part){b.part=k;b.did.clear()} if(f<s||f>=s+e||!this.on||m.shoot||m.magic||m.toss)return;
  for(const v of this.bs){ if(v.team===b.team||!v.live||v.hidden||b.did.has(v))continue; const dx=(v.x-b.x)*b.face,r=(p.r-.0)*b.scale+(v.scale-1)*.25+(b.drive!==undefined?.0:0); if(dx<(m.round?-r:-.25)||dx>r+.06+(v.fat||0)||abs(v.z-b.z)>(this.deep?.50*max(1,b.scale):.75))continue;
   const vy=v.y,by=b.y; if(p.y==='l'&&vy>.35)continue; if((p.y==='h')&&v.low)continue; if(vy>1.75*b.scale+by)continue; if(m.air&&by>1.5&&!vy)continue; if(v.inv||v.grace>0||v.st==='down'||v.st==='up')continue; if(v.st==='fly'&&v.fell)continue; b.did.add(v);b.touch=1;this.hit(b,v,p) } }
 sway(v,dir){v.wob=1;v.hp=0;v.burn=v.slow=v.skin=v.heal=v.leg=v.big=v.ham=0;v.set('dizzy');v.dur=1e9;v.grace=34;v.vx=dir*1.6;v.vy=0;v.warn=0;v.buf=null;if(v.brain)v.brain.act=null;this.zones.length=0;this.balls.length=0}
 hit(a,v,p){ const dir=a.face,y=v.y+(p.y==='l'?.25:p.y==='h'?1.42:p.launch?1.15:1.05)*v.scale,x=v.x-dir*.16*v.scale,big=p.d>=9;
  if(v.prop){v.hp-=p.d*(a.free?1:.6);v.stop=4;a.stop=p.ball?0:4;a.stat.hit++;a.focus=min(100,a.focus+1.5);this.say('prop',{a,v,x:v.x-dir*.2,y:.8,p});if(v.hp<=0){v.out=2;this.say('broke',{a,v})}return}
  const can=v.st==='idle'||v.st==='block'||v.st==='crouch',bl=(v.st==='block'||can&&v.in.bl)&&v.y<=0; if(v.st!=='atk')v.face=-dir;
  if(bl){ v.gAt=this.t; if(this.t-v.blAt<=this.parry&&!p.sup&&!p.ball&&!p.mag){ v.stat.parry++;v.focus=min(100,v.focus+18);v.guard=min(100,v.guard+15);a.set('stag');a.dur=44;a.vx=-dir*2;a.stop=10;v.stop=8;v.set('block');this.say('parry',{a,v,x,y});return }
   if(v.perk?.thorns)a.hp=max(1,a.hp-2.2*v.perk.thorns);v.guard-=p.g/v.tough;v.vx=dir*p.push*.9;v.stat.block++;v.focus=min(100,v.focus+3);a.stop=v.stop=big?6:4;if(v.guard<=0){v.guard=60;v.set('dizzy');v.dur=70;this.say('break',{a,v,x,y});return}v.set('block');this.say('block',{a,v,x,y,big});return }
  const ctr=v.st==='atk'&&v.f<=v.m.s+2,ice=v.st==='ice',arm=(v.armor>0||v.skin>0||v.big>0&&!p.sup||v.ab==='stone'&&!p.sup&&(v.stoneAt||0)<this.t)&&v.st!=='dizzy';if(arm&&v.ab==='stone'&&!(v.armor>0))v.stoneAt=this.t+330; v.hits=stunned(v)||v.hits&&this.t-v.hAt<6?v.hits+1:1;v.hAt=this.t;v.by=a; const k=max(.35,1-.09*(v.hits-1)); let d=p.d*k*a.power*(p.mag?1:KICKS.has(p.id)?a.pk:a.pp*(p.arm?a.armD||1:a.gl||1))*(a.leg>0?1.42:1)*(a.big>0?1.25:1)/(v.leg>0?1.35:1)*(ice?1.45:1)*(a.ab==='rage'&&a.hp<a.max*.4?1.45:1)*(p.air?(a.ab==='bird'?1.35:1):1)/v.tough*(ctr?1.25:1)*(v.st==='dizzy'?1.3:1); if(arm)d*=v.skin>0?.25:.45;
  if(ice)this.say('shatter',{b:v});if(p.burn&&!arm)v.burn=p.burn;{const K=a.perk;if(K&&!p.mag){const kick=KICKS.has(p.id);if(K.burn&&!kick)v.burn=max(v.burn,50+45*K.burn);if(K.chill&&kick)v.slow=max(v.slow,40+40*K.chill);if(K.leech)a.hp=min(a.max,a.hp+d*.07*K.leech);a.hc=(a.hc||0)+1;if(K.storm&&a.hc%(7-K.storm)===0)this.zone(a,{k:'bolt',x:v.x,delay:7,life:4,r:.6,h:5,tail:16,p:{d:5+2.5*K.storm,g:8,push:.3,hs:24,y:'o'}});if(K.boom&&v.hits+1===5)this.zone(a,{k:'boom',x:v.x,delay:3,life:4,r:1,h:3,tail:14,p:{d:7+4*K.boom,g:20,down:[4.4,4.2],push:3}})}}
  if(a.ab==='fire'&&!arm)v.burn=130;if(a.ab==='ice'&&!arm&&big)v.slow=95;if(a.ab==='thief'){const q=min(9,v.focus);v.focus-=q;a.focus=min(100,a.focus+q)}if(a.ab==='vamp')a.hp=min(a.max,a.hp+d*.22);
  v.hp=max(0,v.hp-d);v.sum=(v.hits===1?0:v.sum||0)+d;a.stat.hit++;a.stat.dmg+=d;a.stat.log[p.id]=(a.stat.log[p.id]||0)+1;a.stat.best=max(a.stat.best,v.hits);v.stat.taken+=d;if(ctr)a.stat.counter++;if(a.leg<=0)a.rage=min(100,a.rage+d*.42*(a.rk??1));if(v.leg<=0)v.rage=min(100,v.rage+d*.85*(v.rk??1));a.focus=min(100,a.focus+(p.sup?0:p.mag?d*.5:(p.d*k*1.5+1.5)*a.fp));v.focus=min(100,v.focus+d*.9);
  a.chain=v.hits===1?[p.id]:[...(a.chain||[]),p.id].slice(-12); const S=p.sup?9:big?8:5;a.stop=p.ball||p.mag?0:S;v.stop=S+1; const E={a,v,x,y,p,big,ctr,n:v.hits,d}; v.warn=0;
  if(v.hp<=0&&v.last>0){v.last--;v.hp=v.max*.22;v.grace=80;v.set('fly');v.fell=0;v.how='';v.vx=dir*3;v.vy=3;v.y=.03;this.say('hit',E);this.say('last',{b:v});return}
  if(v.hold){this.say('drop',{b:v,o:v.hold});v.hold=null}
  if(v.hp<=0&&this.ko&&(this.ko!==2||v.boss)&&!v.minor&&!v.wob){this.sway(v,dir);this.say('hit',E);this.say('wobble',{a,v});return}
  if(v.wob){v.wob=0;E.big=1;E.knock=1;if(this.fin===v&&a.team===0){this.fin=null;v.finish=1;v.grace=1e9;this.zones.length=0;this.balls.length=0;this.on=false;this.say('hit',E);this.say('finish',{a,v});return}v.out=1;v.set('fly');v.fell=0;v.how='';v.vx=dir*5.2;v.vy=5.4;v.y=max(v.y,.03);E.ko=1;this.say('hit',E);this.say('ko',E);return}
  if(v.hp<=0){v.out=1;v.set('fly');v.fell=0;v.how='';v.vx=dir*max(2.4,(p.down||p.launch||[2.4])[0]);v.vy=max(3,(p.down||p.launch||[0,3])[1]);v.y=max(v.y,.02);E.ko=1;this.say('hit',E);this.say('ko',E);return}
  if(arm){this.say('hit',{...E,arm:1});return}
  if(p.freeze&&v.leg<=0&&v.big<=0){v.set('ice');v.dur=p.freeze;v.vx=0;this.say('hit',E);this.say('freeze',{b:v});return}
  if(p.stun&&v.leg<=0){v.set('dizzy');v.dur=p.stun;v.y=0;v.vx=0;this.say('hit',E);return}
  if(a.ab==='wind'&&big)p={...p,down:p.down?[p.down[0]*1.7,p.down[1]]:p.down,push:p.push*1.8};
  if(p.launch){v.set('lift');v.vx=dir*p.launch[0];v.vy=p.launch[1];v.y=max(v.y,.05);v.air=0;v.stat.lifted=1;a.stat.launch++}
  else if(p.down){v.set('fly');v.fell=0;v.how=p.y==='l'?'trip':'';v.vx=dir*p.down[0];v.vy=p.down[1];if(p.down[1]>0)v.y=max(v.y,.03);a.stat.down++}
  else if(v.y>.02||v.st==='lift'){v.air=(v.st==='lift'?v.air:0)+1;const n=v.air;v.set('lift');v.vx=dir*(1.1+.1*n);v.vy=max(1.2,3.9-.45*n);v.y=max(v.y,.05)}
  else {v.set('hit');v.dur=p.hs+(ctr?6:0);v.vx=dir*p.push}
  this.say('hit',E) }
 end(b){ if(b.hits>1)this.say('combo',{v:b,a:b.by,n:b.hits,d:b.sum,chain:b.by?.chain});b.hits=0 } }
export const stunned=b=>b.st==='hit'||b.st==='ice'||b.st==='lift'||b.st==='fly'&&!b.fell||b.st==='dizzy'; const solid=b=>b.st!=='down'&&b.st!=='fly'&&b.st!=='lift'&&!b.out;
// ---------------------------------------------------------------- the computer fighter
// q 0..1: how good. It sees an attack late, thinks between two attacks, and often forgets to go on.
export const STYLE={all:{},hands:{mv:['jab','jab','rev','lunge','backfist','upper'],k:'P'},legs:{mv:['front','side','round','sweep','axe'],k:'K',dist:1.6},rush:{gap:.6,dist:1.0,mv:['lunge','jab','front','hookp'],dash:1},wait:{gap:1.5,block:1.5,dist:1.75},high:{mv:['round','axe','spin','backfist'],dist:1.5},low:{mv:['sweep','upper','front'],dist:1.2},fly:{jump:1,gap:.9,dist:2}};
const tokOf=(w,b)=>w.tok>=9||w.bs.filter(q=>q!==b&&q.team===b.team&&q.live&&(q.st==='atk'||q.warn||q.brain?.act)).length<w.tok;
// somebody who always does something: attacks often, jumps, goes on after a hit, uses the big move as soon as he can
export const lively=(q,k=1)=>({live:1,gap:mix(66,20,max(0,q))/k,combo:mix(.34,.90,max(0,q)),jump:.07+.10*max(0,q),big:mix(.65,1,max(0,q)),lift:mix(.10,.45,max(0,q)),walk:mix(.72,1,max(0,q))});
export class Brain{ constructor(q=.3,style='all',o={}){const S=STYLE[style]||{};this.q=q;this.S=S;this.P={delay:mix(30,9,q),gap:mix(120,24,q)*(S.gap||1),block:min(.92,mix(.05,.70,q)*(S.block||1)),parry:mix(-.02,.20,q),combo:mix(.10,.88,q),warn:mix(30,5,q),walk:mix(.55,1,q),lift:mix(-.05,.4,q),jump:(S.jump||0)*.4+mix(0,.07,q),big:mix(.25,1,q),...o};this.w=60;this.see=-1;this.act=null;this.sway=0;this.hold=0}
 think(w,b){ const P=this.P,r=w.rnd,o=w.foe(b),i=b.in; if(!o){w.stick(b,0);return} const d=abs(o.x-b.x)-(b.scale-1)*.5,F=o.x>b.x?1:-1; let x=0,dn=0;
  if(b.stop)return; // an attack is coming: he sees it a little later
  if(o.st==='atk'&&(!w.deep||abs(o.z-b.z)<.8)&&o.seq!==this.see&&o.f>=min(P.delay,max(2,o.m.s-5))){ this.see=o.seq; if(d<o.m.r+1.0+(o.m.drive||0)*.5&&!b.busy){const k=r(); if(k<P.parry){this.pa=max(1,o.m.s-o.f-4)} else if(k<P.parry+P.block)this.hold=max(14,o.m.s-o.f+10); else if(k<P.parry+P.block+.12&&o.m.y==='h'){this.duck=18} } }
  if(this.pa>0&&--this.pa<=0){w.block(b,1);this.hold=6} if(this.hold>0){this.hold--;if(!i.bl)w.block(b,1,1);b.warn=0;w.stick(b,0);return}else if(i.bl)w.block(b,0); if(this.duck>0){this.duck--;dn=1}
  // going on after a hit
  if(b.st==='atk'){ if(b.touch&&b.m.next&&this.goOn!==b.seq){this.goOn=b.seq;const K=Object.values(b.m.next).filter(k=>!b.can||b.can.has(k)); if(K.length&&r()<P.combo&&o.st!=='block'){const l=K.includes('upper')&&r()<P.lift?'upper':K[r()*K.length|0];if(l!=='upper'||P.lift>0)w.press(b,l)} } w.stick(b,0);return }
  if(b.busy){w.stick(b,0);return}
  // the other one is empty: walk there and finish it
  if(o.wob&&!this.act){b.warn=0;if(o.wob>50+(b.team?55:0)&&d<1.15){this.act={k:['rev','round','upper','side'][r()*4|0],n:b.team?16:8};if(b.can&&!b.can.has(this.act.k))this.act.k=[...b.can][0];return}w.stick(b,d>1.0?F*P.walk:0);return}
  // wind up: he shows what he will do
  if(w.deep){const dz=o.z-b.z,near=d<2.4||this.act;b.in.z=abs(dz)<.12?0:near||this.w<20?(dz>0?1:-1)*min(1,abs(dz)*2):(this.zw||0);if(w.t%70===0)this.zw=r()*1.2-.6;if(!tokOf(w,b)&&d<1.7)b.in.z=(b.z>=o.z?1:-1)*.7}
  // something will come down here: go away from it
  if(w.zones.length&&!this.act){const z=w.zones.find(z=>z.team!==b.team&&z.t<z.delay+z.life&&abs(z.x-b.x)<z.r+.45);if(z&&r()<.05+this.q*.5){const s=b.x>=z.x?1:-1;if(r()<.05+this.q*.09)b.dashGo=s;w.stick(b,s);return}}
  if(b.rage>=100&&b.leg<=0&&b.hp<b.max*(b.legAt??.5)&&r()<.03){w.press(b,'L');return}
  if(b.mag&&b.mag.length&&!this.act&&o.st!=='down'&&o.st!=='ice'&&r()<(P.mag??.012)*(b.leg>0?2:1)){const L=b.mag.map((id,i)=>[id,i]).filter(([id])=>!(b.mcd[id]>0)&&({fire:d>1.5,wave:d>1.3,bolt:1,ice:d<3.6,blink:d>1.6,wind:d<3.4,clone:1,shield:d<2.2||w.balls.length,quake:d<2.2,giant:1,heal:b.hp<b.max*.55,meteor:1}[id]));if(L.length){const [id,i]=L[r()*L.length|0];if(MAGIC[id].cast==='n')w.press(b,'M'+i);else this.act={k:'M'+i,n:max(8,P.warn*.8)};return}}
  if(b.skill&&b.cd<=0&&!this.act&&o.st!=='down'&&r()<(P.skill??.012)&&(b.skill==='heal'?b.hp<b.max*.6:b.skill==='ball'?d>1.6&&(!w.deep||abs(o.z-b.z)<.35):b.skill==='blink'?d>1.4:d<2)){if(b.skill==='ball'){this.act={k:'X',n:max(10,P.warn)};return}w.press(b,'X');return}
  if(this.act){ b.warn=1; if(--this.act.n<=0){const k=this.act.k;this.act=null;b.warn=0;if(k==='jump'){w.stick(b,F,0,1);this.jk=r()<.7?12+r()*8|0:0;return}w.press(b,k);this.w=P.gap*(.6+r()*.8);return} const R=MV[this.act.k]?MV[this.act.k].r+(MV[this.act.k].drive||0)*.8:2;if(d>R)x=F;w.stick(b,x*P.walk);return }
  this.w--; const tok=tokOf(w,b);
  if(o.st==='lift'&&P.lift>0&&d<1.5&&r()<.10+P.combo*.2){w.press(b,r()<.5?'rev':'front');return}
  if((o.st==='dizzy'||o.st==='stag')&&d<2&&r()<P.combo*.15){w.press(b,'rev');return}
  if(this.w<=0&&tok&&o.st!=='down'&&o.st!=='up'&&o.st!=='fly'){ const ok=k=>!b.can||b.can.has(k),near=d<1.25,mid=d<2.1; let L=(this.S.mv||P.mv||(P.live?near?['jab','jab','rev','hookp','front','sweep','upper','round','spin']:mid?['front','lunge','side','round','spin','axe','lunge']:['lunge']:near?['jab','jab','rev','front','sweep','backfist','upper']:mid?['front','lunge','side','round','lunge','axe']:['lunge'])).filter(ok);
   if(b.focus>=100&&r()<P.big&&ok(b.sup)&&d<3.2){this.act={k:b.sup,n:max(8,P.warn*.8)};return} if(P.mvBig){L=P.mvBig(d,r)||L}
   if(P.jump>0&&d>1.4&&d<3&&r()<P.jump&&b.scale<1.2){this.act={k:'jump',n:6};return} const k=L[r()*L.length|0]; if(k){const R=MV[k].r*b.scale+(MV[k].drive||0);if(d<R+.5&&(!w.deep||abs(o.z-b.z)<.45)){this.act={k,n:max(3,P.warn*(.7+r()*.5)|0)};return}x=F}else x=F }
  else { // keep a good distance and move a little
   if(P.live&&!w.deep){if(this.w===(P.gap*.45|0)&&d<1.7&&r()<.35)b.dashGo=-F;else if(d>2.2&&tok&&r()<.014)b.dashGo=F}
   if(--this.sway<0)this.sway=30+r()*50|0,this.sd=r()*.7-.35; const D=(tok?this.S.dist||1.45:2.3)+(this.sd||0)+(b.scale-1)*.4,e=d-D; x=abs(e)<.14?0:e>0?F:-F; if(this.S.dash&&d>2.6&&r()<.02)b.dashGo=F }
  if(b.y>0&&this.jk>0)this.jk--; w.stick(b,x*P.walk,dn) }
 }
// in the air the brain is asked too
export function airThink(w,b){const B=b.brain;if(B&&b.st==='air'&&B.jk>0&&--B.jk<=0)w.press(b,w.rnd()<.75?'K':'P')}

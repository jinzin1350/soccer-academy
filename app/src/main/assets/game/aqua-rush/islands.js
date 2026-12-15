'use strict';
let inWorld=false;
const hubs=[0,1,2,3,4,5].map((n)=>({n,x:34*sin(n*pi/3),z:34*cos(n*pi/3),r:9.4,a:n*pi/3}));
const plaza={x:0,z:0,r:11.7,n:-1,a:0};
const isle={x:0,z:-4.8,angle:0,facing:pi,step:0,moving:0,y:0,vy:0,land:0,loc:-1,stick:null,look:null,keys:{},dx:0,dz:0,goal:null,time:0,action:null,found:new Set(),turn:0,swim:false,mark:0,ping:0};
player.relics=player.relics||[];
player.visited=player.visited||[];
const shortNames=()=>player.language?['Toronto','Muskoka','Pacifique','Arctique','Aurores','Niagara']:['Toronto','Muskoka','Pacific','Arctic','Aurora','Niagara'];
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const spot=(o,x,z)=>({x:o.x+x*cos(o.a)+z*sin(o.a),z:o.z+z*cos(o.a)-x*sin(o.a)});
const blocks=[],treasures=[],paths=[],coins=[];
function logPath(from,to,steps){
 let len=dist(from,to),z=(to.z-from.z)/len,x=(to.x-from.x)/len;
 let start=from.r-.5,end=len-to.r+.5;
 paths.push({from,to,x,z,start,end,steps,len,angle:Math.atan2(x,z)});
 for(let i=start+1;i<end;i+=3)coins.push({x:from.x+x*i,z:from.z+z*i,h:.97})
}
for(let n=0;n<6;n++){
 let h=hubs[n];logPath(plaza,h,false);logPath(h,hubs[(n+1)%6],n%2===1);
 let treasure=spot(h,n%2?4:-4,4.5);treasures.push({...treasure,n});
 for(let i=0;i<7;i++){let a=i*TA/7+.28;coins.push({...spot(h,6.8*sin(a),6.8*cos(a)),h:1.1})}
 blocks.push({...spot(h,-4.8,.35),r:1.75},{...spot(h,4.7,.4),r:1.7})
}
for(let s of [-1,1])blocks.push({x:s*6.6,z:.6,r:1.8});
for(let i=0;i<6;i++)coins.push({x:0,z:-2.3+2.42*i,h:1.12});
function pathPoint(p,k){
 return {x:p.from.x+p.x*k,z:p.from.z+p.z*k}
}
function surfaceAt(o){
 if(dist(o,cay)<cay.r||hasAward(3)&&dist(o,bonusIsle)<8)return .56;
 for(let h of [plaza,...hubs])if(dist(h,o)<h.r)return .56;
 for(let p of paths){
  let dx=o.x-p.from.x,dz=o.z-p.from.z,k=dx*p.x+dz*p.z,v=dx*p.z-dz*p.x;
  if(k<p.start||k>p.end||abs(v)>(p.steps?1.14:1.55))continue;
  if(!p.steps)return .6;
  if((k-p.start)%3<2.02)return .82
 }
 return 0
}
function clearStick(){
 let s=isle;s.stick=s.look=s.goal=null;s.dx=s.dz=0;s.keys={};s.moving=0;
 if($('knob'))$('knob').style.transform='none'
}
function jump(){
 let s=isle;if(s.y>s.land+.04||s.vy>0)return;
 s.vy=s.swim?6.8:7.4;fxSound(280,.31,.073,830)
}
function accessible(){
 return screenName==='world'&&$('pop').hidden
}
function joy(e){
 let b=$('stick').getBoundingClientRect(),x=e.clientX-b.x-b.width*.5,z=b.y+b.height*.5-e.clientY,k=max(b.width*.31,Math.hypot(x,z));
 isle.dx=x/k;isle.dz=z/k;isle.goal=null;$('knob').style.transform='translate('+isle.dx*b.width*.29+'px,'+(-isle.dz*b.width*.29)+'px)'
}
function explore(){
 inWorld=true;run=null;preview=null;clearStick();let s=isle;document.documentElement.lang=player.language?'fr':'en';
 page('world','<header>'+roundBtn('options','menu',tr('Menu','Menu'))+balance()+btn('profile','Lv '+ranking().lvl,'chip')+'<button id="vault" aria-label="'+tr('Treasures','Trésors')+'">💎 '+player.relics.length+'/6</button><button id="sound" class="round"></button></header>'+
 '<div id="where"></div><button id="storyPin">📜 '+tr('Story','Histoire')+' '+min(10,club.chapter+1)+'/10'+(chapters()[club.chapter]?.[2]?' ✓':'')+'</button><button id="learnPin">🏊 '+tr('Swim Academy','Académie')+'</button><button id="radar" aria-label="'+tr('Map','Carte')+'"><canvas id="miniMap" width="224" height="224"></canvas><b>'+tr('Map','Carte')+'</b></button>'+
 '<div id="walkHint"></div><div id="stick" role="group" aria-label="Joystick"><b id="knob"></b></div>'+
 btn('jump',tr('Jump','Sauter'),'jump')+btn('act','','act')+btn('races',tr('Explore','Explorer'),'races'));
 soundControl();bind({options:worldMenu,profile:ranks,storyPin:story,learnPin:academy,radar:atlas,vault:collection,races:adventures,act:()=>{let f=s.action;if(f){clearStick();f()}}});
 $('jump').onpointerdown=e=>{e.preventDefault();startAudio();jump()};
 $('jump').onclick=e=>{if(!e.detail)jump()};
 $('ui').onpointerdown=e=>{
  if(!accessible()||e.target.closest('button'))return;
  startAudio();
  if(e.target.closest('#stick')){s.stick=e.pointerId;joy(e)}
  else s.look={id:e.pointerId,x:e.clientX,y:e.clientY,a:s.angle,moved:false};
  $('ui').setPointerCapture(e.pointerId)
 };
 $('ui').onpointermove=e=>{
  if(!accessible())return;
  if(e.pointerId===s.stick)joy(e);
  if(e.pointerId===s.look?.id){
   let d=e.clientX-s.look.x;
   if(abs(d)>5)s.look.moved=true;
   if(s.look.moved){s.angle=s.look.a-d*.008;s.turn++}
  }
 };
 $('ui').onpointerup=e=>{
  if(e.pointerId===s.stick){s.stick=null;s.dx=s.dz=0;if($('knob'))$('knob').style.transform='none'}
  if(e.pointerId===s.look?.id){
   if(!s.look.moved&&accessible()&&view.free){
    let dy=e.clientY-view.hy;if(dy>10){
     let k=(view.eye-.4)/dy,x=k*(e.clientX-view.cx),z=k*view.f-view.d;
     s.goal={x:clamp(s.x+x*cos(s.angle)+z*sin(s.angle),-52,52),z:clamp(s.z-x*sin(s.angle)+z*cos(s.angle),-45,45)};
    }
   }
   s.look=null
  }
 };
 $('ui').onpointercancel=clearStick;
 s.action=null;s.ping=s.time+1;walkFrame(0)
}
window.addEventListener('blur',clearStick);
document.addEventListener('keydown',e=>{
 if(!accessible())return;
 if(['Space','ArrowLeft','ArrowUp','ArrowRight','ArrowDown'].includes(e.code))e.preventDefault();
 isle.keys[e.code]=true;
 if(e.code==='Space')jump();
 if(e.code==='KeyE'&&isle.action)$('act').click();
 if(e.code==='Escape')worldMenu()
});
document.addEventListener('keyup',e=>{delete isle.keys[e.code]});
function worldMenu(){
 clearStick();
 modal(closeBtn()+'<h2>Aqua Rush</h2><p class="mini">'+tr('Move with the joystick or tap the ground. Drag the view to look around. Swim to any island.','Bouge avec le joystick ou touche le sol. Fais glisser la vue pour regarder autour de toi. Nage vers une île.')+'</p><div class="worldGrid">'+['shop','pet','park','friends'].map((k,i)=>btn(k,icon(k)+names()[i],'tool')).join('')+'</div>'+btn('areas',tr('Adventures','Aventures'))+btn('startHub',tr('Back to the plaza','Retour à la place'),'secondary')+btn('lobby',tr('Title screen','Écran titre'),'secondary')+btn('locale',tr('Français','English'),'plain'),{close:hidePop,shop:()=>storePage('suit'),pet:()=>storePage('pet'),park:builder,friends:friends,areas:adventures,startHub:()=>warp(plaza),lobby:()=>{inWorld=false;home()},locale:()=>{player.language=1-player.language;save();explore();worldMenu()}})
}
function warp(h){
 Object.assign(isle,{...spot(h,0,-4.8),y:.56,land:.56,vy:0,angle:h.a,facing:h.a+pi,goal:null,loc:h.n,swim:false});explore();fxSound(470,.43,.1,970)
}
function collection(){
 clearStick();
 modal(closeBtn()+'<h2>'+tr('Treasure hunt','Chasse au trésor')+'</h2><p>'+tr('Find a gold chest on each island. Open all six for a crown.','Trouve un coffre doré sur chaque île. Ouvre les six pour gagner une couronne.')+'</p>'+
 shortNames().map((name,i)=>'<div class="loot">'+(player.relics.includes(i)?'💎':'🔒')+' '+name+'</div>').join('')+btn('chart',tr('Island map','Carte des îles')),{close:hidePop,chart:atlas})
}
function atlas(){
 clearStick();
 modal(closeBtn()+'<h2>'+tr('Island map','Carte des îles')+'</h2><p class="mini">'+tr('Explore on foot, swim or choose an island to travel instantly.','Marche, nage ou choisis une île pour y aller directement.')+'</p>'+
 '<div class="worldGrid">'+btn('private',tr('My island','Mon île'),'secondary')+btn('swimClub',tr('Academy','Académie'),'secondary')+(hasAward(3)?btn('crystal',tr('Crystal Bay','Baie de cristal'),'secondary'):'')+shortNames().map((name,i)=>btn('warp'+i,'<span>'+['🎢','🌲','🦈','🧊','🌌','🌊'][i]+'</span>'+name+starRow(player.stars[i]||0),'tool')).join('')+'</div>'+btn('hub',tr('Central plaza','Place centrale'),'secondary')+btn('fast',tr('Quick races','Courses rapides'),'plain'),{close:hidePop,private:()=>warp(cay),swimClub:academy,crystal:()=>warp(bonusIsle),hub:()=>warp(plaza),fast:()=>{inWorld=false;home();routes()}});hubs.forEach(h=>$('warp'+h.n).onclick=()=>warp(h))
}
function stepWorld(s,dt){
 let k=s.keys,dx=s.dx+Number(!!(k.KeyD||k.ArrowRight))-Number(!!(k.KeyA||k.ArrowLeft)),dz=s.dz+Number(!!(k.KeyW||k.ArrowUp))-Number(!!(k.KeyS||k.ArrowDown));
 s.angle+=dt*2*(Number(!!k.KeyX)-Number(!!k.KeyZ));
 let x=dx*cos(s.angle)+dz*sin(s.angle),z=dz*cos(s.angle)-dx*sin(s.angle);
 if(s.goal&&(dx||dz))s.goal=null;
 if(s.goal){x=s.goal.x-s.x;z=s.goal.z-s.z;if(Math.hypot(x,z)<.24){s.goal=null;x=z=0}}
 let d=Math.hypot(x,z),v=d>.07?(s.swim?4.45+(club.skills[0]?.7:0)+(hasAward(2)?.6:0):6.55)*clamp(d*1.45):0;
 if(v){
  let a=Math.atan2(x,z)+pi;s.facing+=Math.atan2(sin(a-s.facing),cos(a-s.facing))*min(1,dt*13);
  s.x+=x/d*v*dt;s.z+=z/d*v*dt;s.step+=dt*v*1.76;
  for(let b of blocks){
   let len=dist(s,b);if(len<b.r&&len>.001){s.x=b.x+(s.x-b.x)/len*b.r;s.z=b.z+(s.z-b.z)/len*b.r;s.goal=null}
  }
  let limit=Math.hypot(s.x,s.z);if(limit>53){s.x*=53/limit;s.z*=53/limit;s.goal=null}
  s.mark+=v*dt
 }
 s.moving=mix(s.moving,v>0?1:0,min(1,dt*10));
 s.land=surfaceAt(s);s.vy-=dt*18;s.y+=s.vy*dt;
 if(s.y<s.land){s.y=s.land;s.vy=0}
 let wet=s.land===0&&s.y<.16;
 if(wet!==s.swim)splashFX();s.swim=wet
}
function walkFrame(dt){
 let s=isle;s.time+=dt;stepWorld(s,dt);
 if(abs(s.x)<1.51&&s.z>4.25&&s.z<7.55){
  if(!s.visiting){s.visiting=true;academy();return}
 }else s.visiting=false;
 let h=plaza;
 for(let a of hubs)if(dist(s,a)<12.4)h=a;
 s.loc=h.n;
 if(h.n>=0&&!player.visited.includes(h.n)){player.visited.push(h.n);save();fxSound(620,.32,.1,880)}
 let label=h.n>=0?shortNames()[h.n]:dist(s,plaza)<12?tr('Splash Plaza','Place Aqua'):s.land>0?tr('Island bridge','Passerelle'):tr('Open water','Le large');
 put('where',dist(s,cay)<12?tr('My island','Mon île'):hasAward(3)&&dist(s,bonusIsle)<8?'Crystal Bay':label);
 for(let [i,c] of coins.entries())if(!s.found.has(i)&&dist(s,c)<1.08){
  s.found.add(i);player.bank++;save();$('ui').querySelector('.cash b').textContent=player.bank;fxSound(690,.26,.1,1190);s.coinAt=s.time
 }
 for(let a of treasures)if(!player.relics.includes(a.n)&&dist(s,a)<1.7){
  player.relics.push(a.n);player.bank+=20;save();rewardFX();toast(player.relics.length===6?tr('Crown unlocked!','Couronne gagnée !'):tr('Treasure! +20 coins','Trésor ! +20 pièces'));
  put('vault','💎 '+player.relics.length+'/6');$('ui').querySelector('.cash b').textContent=player.bank
 }
 let offer='',action=null;
 if(h.n>=0&&dist(s,h)<5.45){
  offer=tr('Race · ','Course · ')+shortNames()[h.n];action=()=>{choice=h.n;brief(h.n)}
 }else if(dist(s,{x:-6.6,z:.6})<4){offer=names()[0];action=()=>storePage('suit')}
 else if(dist(s,{x:6.6,z:.6})<4){offer=names()[1];action=()=>storePage('pet')}
 else if(dist(s,{x:0,z:-8})<2.9){offer=names()[2];action=builder}
 let entry=meetOffer(s,h);if(entry)[offer,action]=entry;s.action=action;put('act',offer);$('act').hidden=!offer;
 put('walkHint',s.mark<3?tr('Move the joystick or tap the ground','Joystick ou touche le sol'):!s.turn&&s.mark<11?tr('Drag to look around','Glisse pour tourner la caméra'):s.swim?tr('Swimming','En nage'):h.n>=0&&!player.relics.includes(h.n)?tr('Find the gold chest','Trouve le coffre doré'):'')
}
function walker(s,t){
 let cfg=player,col=suits[cfg.suit],skin=skins[cfg.skin],wave=sin(s.step)*s.moving;
 enter(s.x,s.y+.05,s.z,.84,s.facing);
 if(s.swim){
  box(0,.21,0,.92,.52,1.45,col,.12*wave);box(0,.19,.87,.85,.4,.53,ink);
  enter(0,.34,-1.06,.74);box(0,0,0,1.2,.86,1.09,skin);cap(cfg,false);exit();
  for(let j of [-1,1]){
   let a=s.step*.68+(j>0?pi:0);
   let b=[.82*j,.35+.45*sin(a),-.55-.67*cos(a)],w=[.74*j,.22+.24*sin(a-.3),-.5-1.32*cos(a-.42)];
   bar3([.38*j,.25,-.51],b,.3,col);bar3(b,w,.265,skin);
   bar3([j*.24,.19,1],[j*.24,.17+j*wave*.16,1.87],.32,skin)
  }
 }else{
  let jump=s.land+.14<s.y;
  for(let j of [-1,1]){
   let k=j*wave;
   bar3([j*.25,.89,0],[j*.25,.19+.18*abs(k),k*.48],.368,skin);
   box(.26*j,.17+abs(k)*.18,k*.48-.1,.42,.23,.58,ink);
   box(.26*j,.185+abs(k)*.18,k*.48-.32,.44,.155,.19,hats[cfg.cap]);
   box(j*.26,.708,.063*k,.46,.4,.52,ink);
   let joint=[.764*j,jump?1.61:1.17,-k*.235],end=[j*(jump?1.14:.79),jump?1.93:.9+.1*abs(k),-k*.52];
   bar3([j*.5,1.59,0],joint,.39,col);bar3(joint,end,.31,skin);box(...end,.32,.32,.32,skin)
  }
  box(0,1.294,0,1.04,.884,.65,col,wave*.063);
  for(let j of [-1,1]){box(0,1.46,j*.336,.65,.113,.033,snow,.17);box(0,1.22,j*.34,.39,.09,.04,hats[cfg.cap],.17)}
  enter(0,2.22+.04*cos(3*t),0,1);box(0,0,0,1.23,1.04,1.09,skin);cap(cfg,true);
  if(player.relics.length===6||club.chapter>=10||hasAward(4)){tube(0,.87,0,.63,.23,gold,.67,8);for(let i=0;i<8;i++)box(.54*cos(i*pi/4),1.05,.54*sin(i*pi/4),.16,.23,.15,gold)}
  exit()
 }
 exit();
 let y=s.land>.1?.01+s.land:.01;
 tube(s.x,y+.018,s.z,.57,.014,'#12877c',.57,12);
 buddy(player.pet,s.x+1.12*view.cos-.78*view.sin,s.land+.88+sin(t*3)*.15,s.z-1.12*view.sin-.78*view.cos,.64,s.facing,t)
}
const labelsShown=[];
function fieldTag(x,y,z,label,col='#fff'){
 let [a,b,k]=point(x,y,z);if(k<=0||k>.23||a<18||b<90||a>W-18||b>H*.77)return;
 let font=clamp(9+k*111,12,16);F.font='1000 '+font+'px Nunito,sans-serif';
 let w=F.measureText(label).width+19;
 if(a<w/2+3||a>W-w/2-3||b>H*.71||b<H*.23&&a>W*.68||a<160&&b<min(H*.43,216)||abs(a-W/2)<50&&b>H*.49)return;
 if(labelsShown.some(([x,y,d])=>abs(x-a)<(w+d)/2+4&&abs(y-b)<31))return;
 labelsShown.push([a,b,w]);F.fillStyle='#062955e8';F.beginPath();F.roundRect(a-w*.5,b-font,w,font+11,10);F.fill();
 F.textAlign='center';F.fillStyle=col;F.fillText(label,a,b+2)
}
function platform(h,t){
 let n=h.n;let soil=n<0?'#65d068':palettes[n][7];
 enter(h.x,0,h.z,1,h.a);
 let N=36;
 for(let j=0;j<N;j++){
  let f=j*TA/N,g=(j+1)*TA/N;
  let at=(a,r,y)=>vtx(cos(a)*r,y,sin(a)*r);
  let a=at(f,h.r,.54),b=at(g,h.r,.54);
  for(let k=0;k<4;k++){
   let r=h.r*k*.25,u=h.r*(k+1)*.25;
   face([at(f,r,.54),at(f,u,.54),at(g,u,.54),at(g,r,.54)],soil)
  }
  face([a,b,at(g,h.r,0),at(f,h.r,0)],n===3?'#65c5ef':'#db9046',.88+.11*cos(f));
  face([at(f,h.r,.55),at(g,h.r,.55),at(g,h.r-.59,.55),at(f,h.r-.59,.55)],n===3?'#ffffff':'#ffde87');
 }
 let hdist=dist(h,isle);
 if(n<0){
  tube(0,.552,0,4.44,.035,'#fff0bd',4.44,24);
  for(let i=0;i<6;i++){
   let u=i*pi/3;
   box(sin(u)*7.37,.578,cos(u)*7.37,2.74,.04,8.5,'#ffcc81',0,0,u);
   pine(9*sin(u+.26),9*cos(u+.26),1.18,1);
   let x=10.4*sin(u-.205),z=10.4*cos(u-.205);
   box(x,1.58,z,.15,2.26,.15,ink);box(x,2.82,z,.48,.53,.48,'#fff684')
  }
  for(let j of [-1,1]){
   let x=6.6*j;box(x,1.1,.6,3.76,1.01,2.47,j>0?'#fd9b31':'#428dfa');
   box(x,1.69,.6,3.91,.19,2.71,snow);
   for(let k of [-1,1])box(x+k*1.64,2.67,1.38,.194,2.35,.19,'#993942');
   for(let i=-3;i<=3;i++)box(x+i*.61,3.59,.41,.62,.39,3,i%2?snow:j>0?'#fd3566':'#7b2cff',0,-.12);
   if(j>0)pal(3,x,2.27,.45,.81,-.52,t);
   else{box(x,2.34,.48,1,1.1,.68,suits[2]);box(x,2.5,.47,1.48,.56,.63,suits[2])}
  }
  tube(0,.737,-8,1.51,.34,'#09cfee');
  slides(-.55,-8,.53,true);
  academyArt(t);
 }else{
  tube(0,.607,0,2.45,.14,ink,2.45,18);tube(0,.707,0,2.32,.103,'#1bc6ed',2.32,18);
  arch(0,2.61,0,2.18,'#ffde14',snow,.32);
  arch(0,2.61,.14,2.34,'#29e4ff',snow,.21);
  for(let i=0;i<10;i++){
   let a=(i*.1+t*.18)%1;
   box(sin(i*28.29)*1.53,.8+3.4*a,.015,.087,.087,.087,'#fff776',t+i)
  }
  for(let j of [-1,1]){
   let x=j*4.8,ob=spot(h,x,.35),dx=ob.x-isle.x,dz=ob.z-isle.z;
   if(dx*view.sin+dz*view.cos<-.35&&abs(dx*view.cos-dz*view.sin)<2.25)continue;
   if(n===0){
    if(j<0){tube(x,4.4,.4,.58,8.9,'#dedaff',.25,8);tube(x,8.3,.4,1.13,.95,'#f04851');tube(x,8.58,.4,1.27,.28,snow);tube(x,10,.4,.133,3,'#fb354d',.04)}
    else slides(x,.35,1.32,true)
   }else if(n===1){
    box(x,1.87,.35,3.49,2.84,2.66,'#cc6242');
    for(let k of [-1,1]){box(x+k*.982,3.8,.35,2.58,.23,3.25,'#a82c3f',-.58*k);box(x+k*1.12,2,-1.02,.68,.72,.13,'#ffe765')}
    box(x,1.53,-1,1,2,.12,'#7c392c')
   }else if(n===2){
    tube(x,2,.3,1.47,3.5,'#eeeeff',.94,8);tube(x,2.2,.3,1.41,.68,'#ee554b',1.25,8);
    tube(x,4.17,.3,1.07,.94,'#ffe064',1,8);tube(x,5.06,.3,1.44,.9,'#dc3548',0,8)
   }else if(n===3||n===4){
    tube(x,2.6,.4,1.81,4.25,n===3?'#81dcff':'#5758a1',1.53,7);
    tube(x,6,.4,1.92,3.2,n===3?snow:'#75ffdc',0,7);box(x,3.4,-1,.55,1.12,.16,'#ffec88')
   }else{
    box(x,3,.46,3.46,5.6,2.33,'#4d7093');
    for(let k=-3;k<=3;k++)box(x+k*.45,3.06,-.78,.447,5.77+.18*cos(t*5+k),.42,k%2?'#87f9ff':'#39b6ff');
    tube(x,.83,-1.07,1.81,.62,'#ecffff',1.62)
   }
   pine(j*5.96,-4,1.1,n);pine(j*6.87,3.65,1.29,n);
  }
  if(hdist<27&&!player.relics.includes(n)){
   item('chest',n%2?4:-4,4.5,t);arch(n%2?4:-4,1.89,4.5,.41,'#ffe737','#fff',.095)
  }
 }
 exit()
}
function radar(){
 let m=$('miniMap'),c=m.getContext('2d'),s=isle;
 c.setTransform(2,0,0,2,112,112);c.clearRect(-56,-56,112,112);
 for(let p of paths)line(c,p.from.x,-p.from.z,p.to.x,-p.to.z,2,'#a2f4ff7a');
 for(let h of [plaza,...hubs]){
  ellipse(c,h.x,-h.z,h.r*.76,h.r*.76,h.n<0?'#ffe96a':palettes[h.n][7]);
  if(h.n>=0){c.font='1000 10px Nunito,sans-serif';c.fillStyle='#052348';c.textAlign='center';c.fillText(h.n+1,h.x,3-h.z)}
 }
 ellipse(c,-40,0,8,8,'#94f285');if(hasAward(3))ellipse(c,40,0,7,7,'#aa86ff');c.translate(s.x,-s.z);c.rotate(s.angle);ellipse(c,0,0,6,6,ink);poly(c,[0,-8,-5,4,0,2,5,4],'#fff')
}
function drawWorld(t){
 let s=isle,cam=8.05,f=min(W*.93,H*.79),hy=H*(wide?.246:.235);
 view={cx:W*.5,hy,f,d:cam,eye:.55+(H*(wide?.735:.682)-hy)*cam/f,camX:0,free:true,sin:sin(s.angle),cos:cos(s.angle)};
 let n=s.loc<0?0:s.loc;
 F.clearRect(0,0,W,H);water(n,t*.45,t);
 for(let p of paths){
  let tiles=p.steps?3:1.44;
  for(let k=p.start;k<p.end;k+=tiles){
   let v=pathPoint(p,k+(p.steps?1:.71));if(dist(s,v)>45)continue;
   box(v.x,p.steps?.59:.42,v.z,p.steps?2.3:3.09,p.steps?.44:.376,p.steps?1.99:1.41,p.steps?'#ff9064':floor(k/tiles)%2?'#b67942':'#da9751',0,0,p.angle);
   if(!p.steps&&k<p.end-1)for(let j of [-1,1]){
    let x=v.x+j*p.z*1.48,z=v.z-j*p.x*1.48;
    box(x,.82,z,.143,.72,.143,'#672f25');box(x,1.19,z,.182,.19,.18,'#fff9db')
   }
  }
 }
 for(let h of [plaza,...hubs])if(dist(h,s)<54)platform(h,t);
 for(let [i,o] of coins.entries())if(!s.found.has(i)&&dist(o,s)<28){enter(o.x,o.h-.12,o.z,.66);item('coin',0,0,t);exit()}
 for(let i=0;i<8;i++){let a=i*TA/8+t*.075;pal(i%2?5:2,43*sin(a),.43+.16*cos(t*4),43*cos(a),1.43,-a-pi*.5,t)}
 if(s.goal){tube(s.goal.x,surfaceAt(s.goal)+.084,s.goal.z,.48,.07,'#fff233')}
 extraWorld(t);walker(s,t);flush();labelsShown.length=0;extraLabels();
 if(s.swim){
  for(let i=0;i<22;i++){
   let f=(t*.94+random(i))%1,z=-1.54*f,x=(i%2?1:-1)*(.58+.74*f*random(i+3));
   let [a,b,k]=point(s.x+x*view.cos+z*view.sin,.24+sin(f*pi)*.22,s.z-x*view.sin+z*view.cos);
   ellipse(F,a,b,2.6,4.7,trails[player.trail],f)
  }
 }
 if(s.time-s.coinAt<.8)fieldTag(s.x,3.1,s.z,'+1','#ffdb21');
 for(let h of hubs)if(dist(h,s)<29)fieldTag(h.x,5.18,h.z,shortNames()[h.n],h.n===s.loc?'#ffea49':'#fff');
 if(dist(plaza,s)<19){
  fieldTag(-6.6,4.52,.6,names()[0]);fieldTag(6.6,4.52,.6,names()[1]);if(s.z<-5.2||cos(s.angle)<0)fieldTag(0,3.37,-8,names()[2])
 }
 radar()
}

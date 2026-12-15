'use strict';
const drillNames=()=>tr(['Flutter Kick','Side Breathing','Hand Entry','Streamline','Body Rotation','Dive Start'],['Battements','Respiration','Entrée de main','Glisse','Rotation','Départ plongé']);
const skillsTip=()=>tr(['Tap the glowing foot on each beat. Switch feet.','Tap Turn as the right shoulder rises into green. Breathe normally yourself.','Trace from the yellow dot to the ring. Keep the hand on its own track.','Slide both hands to the star. Bring the feet together at the lower star.','Drag sideways to match the yellow shoulder line. Hold it steady.','Wait for green, then tap to launch the dolphin. Game only.'],['Touche le pied éclairé en rythme. Alterne.','Touche Tourner quand l’épaule atteint le vert. Respire normalement.','Trace du point jaune au cercle du même côté.','Glisse les mains sur l’étoile et les pieds sur celle du bas.','Glisse pour aligner les épaules sur la ligne jaune. Garde la position.','Attends le vert et lance le dauphin. Jeu seulement.']);
const skillPower=()=>tr(['Faster swimming','Longer recovery shield','Wider coin reach','Longer glides','Quicker turns','Launch boost'],['Nage rapide','Protection prolongée','Aimant renforcé','Longue glisse','Virages rapides','Départ turbo']);
const films=['../swim-iq/lesson2.mp4','../swim-iq/lesson4.mp4','../swim-iq/lesson3.mp4','../swim-iq/lesson8.mp4','lesson9.mp4','lesson10.mp4'];
function academy(){
 clearStick();
 modal(closeBtn()+'<small>COACH MAYA　 ·　 '+countSkills()+'/6</small><h2>'+tr('Swim Academy','Académie')+'</h2><p class="mini">'+tr('Play with your fingers. Practise in the pool only with a qualified coach.','Joue avec tes doigts. À la piscine, entraîne-toi avec un moniteur qualifié.')+'</p>'+
 drillNames().map((name,i)=>'<div class="drillrow">'+btn('dr'+i,'<strong>'+(club.skills[i]?'✓':i+1)+'</strong><span>'+name+'<small>'+skillPower()[i]+'</small></span>','')+btn('film'+i,icon('start')+'30s','')+'</div>').join('')+btn('all',tr('Adventures','Aventures'),'plain'),{close:hidePop,all:adventures});
 drillNames().forEach((name,i)=>bind({['dr'+i]:()=>practice(i),['film'+i]:()=>movie(i)}))
}
function movie(i,win=''){
 if(speaker)try{speaker.stop()}catch{}
 modal(closeBtn()+'<small>COACH MAYA · EN · 30 s</small><h2>'+drillNames()[i]+'</h2><video id="lesson" playsinline controls preload="auto" src="'+films[i]+'"></video><p class="mission">'+(win||skillsTip()[i])+'</p>'+btn('nextDr',win?tr('Next skill','Technique suivante'):tr('Practise','Pratique'))+btn('backDr',tr('Swim Academy','Académie'),'secondary')+btn('log',tr('Story','Histoire'),'plain'),{close:explore,log:story,backDr:academy,nextDr:()=>practice(win?(i+1)%6:i)},'movie');
 let v=$('lesson');v.muted=!player.sound;v.play().catch(()=>{});
 v.onended=()=>{$('nextDr')?.focus({preventScroll:true})}
}
let drill;
const holdTime=()=>1.3+Math.random()*2;
function practice(i){
 clearStick();let q=drill={i,n:0,goal:[10,4,4,4,6,3][i],t:0,wait:holdTime(),turn:0,hold:0,marked:-1,hand:0,hit:0,miss:0,last:0,pts:[[60,107],[260,107],[101,306],[219,306]],points:[],attempts:0};
 page('practice','<div class="practice"><div class="dtop">'+closeBtn()+'<b>'+drillNames()[i]+'</b><button class="round" id="sound"></button></div><div class="status"><span id="rep"></span>'+bar(0,1)+'</div><p id="tip">'+skillsTip()[i]+'</p><div id="stage"><canvas id="poolPad" width="640" height="720"></canvas></div><div id="signal"></div><div id="pads">'+(i===0?btn('leftK',tr('Left','Gauche'),'secondary')+btn('rightK',tr('Right','Droite'),'secondary'):i===1||i===5?btn('actionK',i===1?tr('Turn','Tourner'):tr('Launch','Départ')):btn('demo',icon('start')+tr('Watch demo','Regarder'),'secondary'))+'</div></div>');
 soundControl();
 bind({close:()=>{explore();academy()},demo:()=>{explore();movie(i)},leftK:()=>beat(0),rightK:()=>beat(1),actionK:()=>beat(0)});
 let pad=$('poolPad');
 function input(e,type){
  let b=pad.getBoundingClientRect(),x=(e.clientX-b.left)*320/b.width,y=(e.clientY-b.top)*360/b.height;
  if(type===0){startAudio();pad.setPointerCapture(e.pointerId);q.pid=e.pointerId;q.points=[];q.hand=-1}
  if(e.pointerId!==q.pid||q.finished)return;
  if(type===0&&(i===0||i===1||i===5)){beat(i===0&&x>=160?1:0);return}
  let sx=q.n%2?229:91;
  if(i===2){
   if(type===0&&Math.hypot(x-sx,y-187)<38)q.points=[[x,y]];
   else if(q.points.length){
    let p=q.points.at(-1);
    if(abs(x-sx)>34||y>216||y>p[1]+20){q.points=[];miss()}
    else if(y<61&&q.points.length>=2){q.points=[];q.pid=null;hit()}
    else q.points.push([x,y])
   }
  }
  if(i===3){
   if(type===0)q.hand=q.pts.findIndex(([a,b,done])=>!done&&Math.hypot(a-x,b-y)<39);
   if(q.hand>=0){
    let k=q.hand,l=k>1?308:44;q.pts[k]=[clamp(x,14,306),clamp(y,14,346)];
    if(Math.hypot(x-160,y-l)<32){q.pts[k]=[160+(k%2?6:-6),l,true];q.hand=-1;hit()}
   }
  }
  if(i===4)q.turn=clamp((x-160)/125,-1,1);
  if(type===2){q.pid=null;q.points=[]}
 }
 pad.onpointerdown=e=>input(e,0);pad.onpointermove=e=>input(e,1);pad.onpointerup=e=>input(e,2);pad.onpointercancel=()=>{q.pid=null;q.points=[]};
 stamp=performance.now();training(0)
}
function hit(){
 let q=drill;if(q.finished)return;q.n++;q.hit=.42;q.miss=0;fxSound(450+q.n*40,.27,.11,1150);
 if(q.n<q.goal)return;
 q.finished=true;
 let prev=evolve(),first=!club.skills[q.i];club.skills[q.i]++;
 let xp=first?100:25,c=first?15:4;award(xp,c);
 let msg='+'+xp+' XP · +'+c+' 🪙 · '+skillPower()[q.i]+(prev!==evolve()?' · '+evoNames()[evolve()]+'!':'');
 q.msg=msg;
}
function miss(){let q=drill;q.miss=.53;q.hit=0;fxSound(250,.18,.06,165)}
function beat(k){
 let q=drill;if(screenName!=='practice'||q.finished||q.hit>.1||q.miss>.26)return;
 if(q.i===0){
  let p=q.t/.84,b=floor(p);
  if(b!==q.marked&&p-b>=0&&k===b%2&&q.last!==k+1){q.marked=b;q.last=k+1;hit()}else miss()
 }else if(q.i===1){
  if(q.air&&q.marked!==floor(q.t/3)){q.marked=floor(q.t/3);hit()}else miss()
 }else if(q.i===5){
  if(q.t>=q.wait&&q.t<q.wait+1.36){q.launch=q.t;hit();splashFX()}else miss();
  q.wait=q.t+holdTime()+.62
 }
}
function training(dt){
 let q=drill,c=$('poolPad').getContext('2d'),i=q.i;
 q.t+=dt;q.hit=max(0,q.hit-dt);q.miss=max(0,q.miss-dt);
 if(q.finished&&(q.done=(q.done||0)+dt)>.96){explore();movie(i,q.msg);return}
 let t=q.t,side=q.n%2?1:-1,sx=160+69*side,blue='#164cca',teal='#59ffe5',hot='#ff6987',sun='#ffec3c',skin=skins[player.skin],col=suits[player.suit],nice='#8aff72',msg='';
 c.setTransform(2,0,0,2,0,0);rect(c,0,0,320,360,grad(c,0,360,'#03cfdb','#1468c7'));
 const dot=(x,y,r,h)=>ellipse(c,x,y,r,r,h),ln=(x,y,a,b,w,h)=>line(c,x,y,a,b,w,h),word=(x,y,s,color,size=18)=>{c.font='1000 '+size+'px Nunito,sans-serif';c.textAlign='center';c.lineWidth=4;c.strokeStyle=ink;c.strokeText(s,x,y);c.fillStyle=color;c.fillText(s,x,y)};
 function ring(x,y,r,color){c.beginPath();c.arc(x,y,r,0,TA);c.strokeStyle=color;c.lineWidth=4;c.stroke()}
 for(let n=0;n<52;n++)ln(random(n)*320,(n*47+t*39)%360,random(n)*320+23,(n*47+t*39)%360+2,3,'#c8ffff49');
 for(let x of [10,310])for(let j=0;j<21;j++)ln(x,j*18,x,j*18+11,6,j%4<2?snow:hot);
 function head(x,y,r,a=0){
  c.save();c.translate(x,y);c.rotate(a);dot(0,0,r+3,ink);dot(0,0,r,hats[player.cap]);ellipse(c,0,r*.29,r*.96,r*.71,skin);ln(-r,r*.24,r,r*.24,r*.23,ink);
  for(let j of [-1,1]){dot(j*r*.41,r*.26,r*.4,ink);dot(j*r*.41,r*.26,r*.29,teal);dot(j*r*.41,r*.26,r*.17,ink);dot(j*r*.41-2,r*.21,r*.07,snow)}dot(0,r*.78,r*.095,ink);c.restore()
 }
 if(i===0){
  let p=t/.84,b=floor(p),k=b%2,lit=q.last!==k+1&&q.marked!==b&&!q.finished;
  if(q.b!==b){q.b=b;if(lit)fxSound(494,.13,.06)}
  for(let j of [0,1]){
   let x=j?209:111,y=251+(j===k?1:-1)*sin((p-b)*pi)*24;
   ln(x,98,x,174,41,skin);ln(x,162,x,y,32,skin);ln(x,90,x,137,46,ink);ln(x,y,x,y+26,27,hats[player.cap]);
   $(j?'rightK':'leftK').classList.toggle('bright',lit&&k===j);
   if(lit&&k===j){ring(x,y+15,34+5*cos(p*TA),sun);word(x,342,j?tr('RIGHT','DROITE'):tr('LEFT','GAUCHE'),sun)}
  }
  ln(112,57,208,57,83,col);ln(103,95,217,95,17,ink);
  msg=lit?tr('Tap now','Touche'):tr('Next beat…','Temps suivant…')
 }else if(i===1||i===4){
  let phase=(t%3)/3,a=i===1?-.51*sin(phase*pi)**2:q.turn*.66,target=.43*side;
  q.air=phase>.34&&phase<.67;
  let y=i===1?183:172,dy=sin(a)*100;
  ln(60,y-dy,260,y+dy,57,col);ln(60,y-dy,31,y-dy+54,27,skin);ln(260,y+dy,285,y+dy+54,27,skin);
  head(160,y-29,54,i===1&&q.marked===floor(t/3)?-1.42:0);
  if(i===1){
   rect(c,14,166,292,185,'#0475c47d');ln(16,166,302,166,3,snow);
   ln(41,285,279,285,16,ink);ln(122,285,200,285,16,nice);dot(41+238*phase,285,11,sun);
   $('actionK').classList.toggle('bright',q.air&&q.marked!==floor(t/3));
   msg=q.air?tr('Turn now','Tourne'):tr('Watch the green zone','Surveille le vert')
  }else{
   let good=abs(a-target)<.115;q.hold=good?q.hold+dt:0;
   for(let d=-10;d<=10;d++)dot(160+d*12,y+d*12*sin(target),3.5,good?nice:sun);
   ln(35,315,285,315,11,ink);dot(160+125*q.turn,315,16,sun);ln(126,254,194,254,9,ink);ln(126,254,126+68*min(1,q.hold/.48),254,9,nice);
   if(q.hold>.48){q.hold=0;hit()}
   msg=good?tr('Hold steady','Reste stable'):tr('Drag left or right','Glisse à gauche ou à droite')
  }
 }else if(i===2||i===3){
  let h=i===2?224:159;
  ln(160,h+12,160,h+69,72,col);ln(160,h+75,160,h+81,64,ink);
  if(i===2){ln(160,16,160,123,3,'#cefaff');ln(sx,187,sx,48,12,'#ffffff77');ring(sx,44,24,sun);word(sx,50,'★',sun)}
  else for(let y of [44,308]){ring(160,y,25,sun);word(160,y+6,'★',sun)}
  for(let k=0;k<4;k++){
   let j=k%2?1:-1,arm=k<2,x=160+j*(arm?31:16),y=h+(arm?7:78);
   let [a,b,done]=i===3?q.pts[k]:arm?(j===side?q.points.at(-1)||[sx,187]:[160+69*j,279]):[x,362];
   ln(x,y,a,b,20,skin);ln(x,y,mix(x,a,.25),mix(y,b,.25),23,arm?col:ink);dot(a,b,13,done?nice:skin);
   if(!done&&(i===3||arm&&j===side))ring(a,b,16+2*cos(6*t),sun)
  }
  head(160,h-19,29);
  msg=i===2?tr('Trace upwards','Trace vers le haut'):tr('Drag yellow circles','Déplace les cercles')
 }else{
  let u=q.launch?clamp((t-q.launch)/1.06):1,go=t>=q.wait;
  if(t>q.wait+1.36&&!q.finished){q.wait=t+holdTime();miss()}
  if(go&&!q.green)fxSound(840,.32,.14);q.green=go;
  let x=u<1?69+190*u:69,y=u<1?174-68*sin(u*pi)+106*u:174+3*sin(t*4);
  rect(c,13,205,92,153,ink);rect(c,13,205,94,9,sun);rect(c,105,261,202,99,'#03bddb');
  c.save();c.translate(x,y);c.rotate(u<1?u-.37:0);poly(c,[-32,0,-57,-16,-49,0,-57,15],blue);poly(c,[-16,-9,-14,-33,8,-13],blue);ellipse(c,0,0,41,22,blue);ellipse(c,7,10,36,12,teal);ln(32,4,50,5,12,blue);dot(20,-6,6,ink);dot(21,-8,2,snow);c.restore();
  msg=go?tr('GO!','GO !'):tr('Wait…','Attends…');
  $('actionK').classList.toggle('bright',go);for(let n=-1;n<=1;n++)dot(160+n*54,56,19,go?nice:hot);word(160,111,msg,go?nice:snow,28)
 }
 put('signal',q.hit?tr('Nice!','Bravo !'):q.miss?tr('Try the next one','Essaie encore'):msg);
 put('rep',q.n+' / '+q.goal);$('ui').querySelector('.meter i').style.width=100*q.n/q.goal+'%'
}


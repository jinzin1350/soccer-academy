'use strict';
const eventNames=()=>tr(['Reef shark','Giant octopus','Ice whale','Sea dragon','Wave Obby'],['Requin du récif','Pieuvre géante','Baleine de glace','Dragon de mer','Parcours des vagues']);
const eventText=()=>tr(['Kick on 10 beats to beat the shark. Tap when the dot is green.','Switch lanes to catch 6 green rings. Dodge the tentacles.','Glide under 6 ice bars. Tap Glide just before each one.','Get 3 rings, 3 glides and 4 timed kicks.','Jump 3 floating pads, catch 2 moving rings and open the chest. Stay ahead of the wave!'],['Bats le requin avec 10 battements. Touche quand le point est vert.','Attrape 6 anneaux verts. Évite les tentacules.','Glisse sous 6 barres de glace.','Obtiens 3 anneaux, 3 glisses et 4 battements en rythme.','Saute 3 plateformes, traverse 2 anneaux mobiles et ouvre le coffre. Distance la vague !']);
function bossMenu(){
 modal(closeBtn()+'<small>'+tr('OCEAN LEAGUE','LIGUE MARINE')+'</small><h2>'+tr('Boss races','Défis des géants')+'</h2>'+eventNames().slice(0,4).map((s,i)=>btn('boss'+i,['🦈','🐙','🐋','🐲'][i]+' '+s+(club.foes[i]?' ✓ '+club.foes[i]:''),'secondary')).join('')+btn('all',tr('Adventures','Aventures'),'plain'),{close:hidePop,all:adventures});
 for(let i=0;i<4;i++)bind({['boss'+i]:()=>eventBrief(i)})
}
function eventBrief(id){
 clearStick();
 modal(closeBtn()+'<small>'+tr('BEST','RECORD')+' · '+(player.bests['event'+id]||0)+'</small><h2>'+eventNames()[id]+'</h2><p class="mission">'+eventText()[id]+'</p><p>'+tr('Swipe to steer. Avoid red blocks.','Glisse pour tourner. Évite les blocs rouges.')+'</p><p class="mini">'+(id===4?tr('Jump when the platform flashes. Purple rings lead to tunnels.','Saute quand la plateforme clignote. Les anneaux violets mènent au tunnel.'):tr('Reach your targets and finish with a heart left.','Atteins les objectifs et garde un cœur.'))+'</p>'+btn('enterEvent',tr('Start','Départ'))+btn('train',tr('Swim Academy','Académie'),'plain'),{close:hidePop,train:academy,enterEvent:()=>newRun([2,1,3,4,0][id],1+floor(Math.random()*99999),0,false,id)})
}
function eventInit(q,id){
 q.event=id;q.bestKey='event'+id;q.kicks=q.hoops=q.bars=q.pads=0;q.lastBeat=-1;q.rows=[];q.speed=6.15;q.hp=4;
 let add=(t,cells,moving=false)=>q.rows.push({z:t*q.speed,cells,used:0,moving});
 let last=1;
 for(let i=0;i<16;i++){
  let t=3+i*2.45,l=clamp(last+floor(random(q.seed+i)*3)-1,0,2),a=['','',''];
  if(id===0){a[i%3===1?1:i%2?0:2]='rock';a[a[1]?i%2?0:2:1]='coin'}
  if(id===1){l=i===0?1:(last+1+floor(random(q.seed+i)*2))%3;a[l]='gate';a[(l+1)%3]='tentacle';a[(l+2)%3]=i%3?'tentacle':'coin'}
  if(id===2)a=i%4===2?['rock','gate','rock']:Array(3).fill('bridge');
  if(id===3){if(i%2)a=Array(3).fill('bridge');else{a[l]='gate';a[(l+1)%3]='rock'}}
  if(id===4){
   switch(i%5){
    case 0:a=['pad','pad','pad'];break;
    case 1:a[1]='gate';break;
    case 2:a=Array(3).fill('spiral');break;
    case 3:a=Array(3).fill('secret');break;
    case 4:a[1]='gate';break
   }
   if(i===15)a=Array(3).fill('chest')
  }
  last=l;add(t,a,id===4&&a[1]==='gate');if(i<15)add(t+1.16,['coin','coin','coin'])
 }
 q.length=42*q.speed
}
const offsetX=(row,q)=>row.moving?LANE*sin(q.t*1.45+row.z)*clamp((row.z-q.z)/q.speed/1.8,.8,1):0;
const readyBeat=q=>abs(q.t%1.54-.77)<.39;
function eventAction(){
 let q=run;if(screenName!=='race'||q.intro>0)return;
 if(q.event===4){
  if(q.jump>0)return;q.jump=1.45;fxSound(380,.38,.1,950);return
 }
 let b=floor(q.t/1.54);if(b===q.lastBeat)return;q.lastBeat=b;
 if(readyBeat(q)){q.kicks++;q.fast=1.05;benefit('+80',80);fxSound(500,.26,.09,950)}
 else{flash(tr('Wait for green','Attends le vert'),.6);fxSound(233)}
}
function eventDone(q){
 return [q.kicks>=10,q.hoops>=6,q.bars>=6,q.hoops>=3&&q.bars>=3&&q.kicks>=4,q.pads>=3&&q.hoops>=2&&q.chest][q.event]
}
function eventStatus(q){
 let text=['⚡ '+q.kicks+'/10','🟢 '+q.hoops+'/6','🧊 '+q.bars+'/6','🟢 '+q.hoops+'/3　🧊 '+q.bars+'/3　⚡ '+q.kicks+'/4','🛝 '+q.pads+'/3　🟢 '+q.hoops+'/2　'+(q.chest?'💎':'🔒')][q.event];
 if(q.event===4)text+='　🌊 '+Math.ceil(max(0,3+q.z/q.speed-q.t*1.1))+'s';
 if($('beatMarker')){$('beatMarker').style.left=100*(q.t%1.54)/1.54+'%';$('pulse').classList.toggle('bright',readyBeat(q)&&q.lastBeat!==floor(q.t/1.54))}
 if($('pulse')&&q.event===4)$('pulse').classList.toggle('bright',!!q.warn?.includes('!'));
 return text
}
function eventPickup(q,type){
 if(type==='tentacle'){crash();return true}
 if(type==='pad'){
  if(!q.jump){crash();return true}
  q.pads++;benefit('+140',140);q.fast=1.15;fxSound(600);return true
 }
 if(type==='spiral'){q.spin=1.55;collect('slide');return true}
 if(type==='chest'){q.chest=true;q.coins+=15;benefit('+250',250);talk(9);return true}
 if(type==='gate')q.hoops++;
 if(type==='bridge'&&q.glide>0)q.bars++;
 return false
}
function beast(id,t){
 if(id===0||id===2){
  pal(id===0?5:2,0,0,0,1,0,t);
  if(id===2)for(let k=-1;k<2;k++)tube(k*.3,.59,.12,.19,.73-abs(k)*.21,'#9df7ff',0,5)
 }else if(id===1){
  tube(0,.28,0,.68,1.1,'#ad49df',.54,9);tube(0,.91,0,.54,.26,'#d069ff',.27,9);
  for(let k=0;k<8;k++){
   let a=k*pi/4,b=[sin(a)*.86,-.38,cos(a)*.86];
   bar3([sin(a)*.42,-.05,cos(a)*.42],b,.23,'#9943dd');bar3(b,[sin(a)*1.29,.03*sin(t*5+k),cos(a)*1.29],.17,'#f08cef')
  }
  for(let s of [-1,1]){box(s*.24,.31,-.59,.18,.24,.13,ink);box(s*.24,.35,-.66,.067,.09,.04,snow)}
 }else{
  box(0,0,0,1.03,.92,1.23,'#089b88');box(0,-.22,-.78,.86,.43,.6,'#55facc');
  for(let j of [-1,1]){
   box(j*.32,.14,-.65,.21,.23,.11,gold);box(j*.32,.14,-.719,.09,.18,.05,ink);
   tube(j*.35,.65,.26,.15,.57,gold,0,5);
   box(j*.85,.06,.32,.98,.13,.73,'#62facf',.46*j*sin(t*5));
   box(j*1.19,.09+.19*sin(t*5),.39,.37,.14,.56,'#1471ff')
  }
  for(let k=0;k<4;k++){let y=.2*cos(t*4+k);box(0,y,.65+k*.43,.71-k*.13,.49,.5,'#078994');tube(0,y+.3,.65+k*.43,.13,.31,gold,0,5)}
 }
}
function eventArt(q,t){
 let id=q.event;
 if(id===4){
  let gap=clamp(3+q.z/q.speed-q.t*1.1,0,5);
  for(let k=-11;k<=11;k++){
   let y=.46+.13*cos(5*t+k)+.22*(5-gap);
   box(k*.38,y/2,-1.85-.55*gap,.39,y,.55,'#0bbfea');
   box(k*.38,y,-1.85-.55*gap,.39,.18,.58,'#ecffff')
  }
  for(let j of [-1,1])for(let k=0;k<6;k++)box(j*(3.37+.14*sin(t*4+k)),.58+.12*k,k-3,.45,.95+k*.23,.98,k%2?'#52ddff':'#b7ffff');
  if(q.spin>0){for(let k=0;k<25;k++){let f=k*.25+t*5;box(q.x+1.7*cos(f),.03+k*.084,1.7*sin(f),.32,.26,.51,'#ff8d33',0,.17,-f)}}
  return
 }
 let a=sin(t*.81)*1.56;
 enter(a,2.27+.31*sin(t*3),12+2*cos(t*.83),id===1?2.04:2.55,-.16);beast(id,t);exit()
}
function eventObject(type,x,z,t){
 if(type==='tentacle'){
  for(let j=0;j<5;j++){let a=x+sin(t*4+j*.52)*.31;box(a,.34+j*.4,z,.66-.068*j,.55,.52,'#b842ce',cos(t*4+j*.53)*.36);box(a,.32+j*.4,z-.28,.22,.19,.07,'#ff9bc6')}
 }else if(type==='pad'){
  box(x,.32,z,2.3,.62,1.48,'#ff4864');box(x,.66,z,2.31,.15,1.49,z<8?gold:'#ffa82b');for(let j of [-1,1])box(x+j*.21,.37,z-.77,.59,.12,.08,snow,-j*.73)
 }else if(type==='spiral'){
  item('slide',x,z,t);if(!x){slides(-4.04,z,1.29,1);slides(4.04,z,1.29,0)}
 }else item(type,x,z,t)
}
function settleClub(r){
 let ok=r.finish&&goalDone(r);
 if(r.event!==undefined&&ok){if(r.event===4)club.ob++;else club.foes[r.event]++}
 if(!r.park&&r.event===undefined&&r.level===3)club.seals+=r.mission;
 r.xp=ok?(r.event!==undefined?130:85):r.finish?45:floor(r.z/15);
 club.xp+=r.xp;
 if(ok&&r.event!==undefined){r.payout+=25;player.bank+=25}
}
function eventResults(r,ok){
 modal('<small>'+eventNames()[r.event]+'</small><h2>'+(ok?tr('You won!','Victoire !'):tr('So close!','Presque !'))+'</h2>'+starRow(r.stars)+'<p>'+eventStatus(r)+'</p><p class="mission">'+r.score+' pts · +'+r.xp+' XP · 🪙 +'+r.payout+'</p><p>'+(ok?tr('See your next story mission.','Découvre ta prochaine mission.'):eventText()[r.event])+'</p>'+btn('again',tr('Play again','Rejouer'))+btn('quest',tr('Story','Histoire'),'secondary')+btn('exit',tr('Home','Accueil'),'plain'),{again,quest:()=>{home();story()},exit:home})
}

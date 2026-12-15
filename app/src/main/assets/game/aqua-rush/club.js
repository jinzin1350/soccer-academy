'use strict';
const club=player.club=Object.assign({xp:0,skills:[0,0,0,0,0,0],plots:Array(9).fill(-1),built:[],chapter:0,foes:[0,0,0,0],seals:0,ob:0,cert:[],id:Array.from(crypto.getRandomValues(new Uint8Array(5)),v=>v.toString(16).padStart(2,'0')).join('').toUpperCase()},player.club);
save();
const countSkills=()=>club.skills.filter(Boolean).length;
const hasAward=i=>!!poolData?.badges[i];
const evolve=()=>countSkills()===6&&club.foes[3]?4:countSkills()>=4?3:countSkills()>=2?2:countSkills()?1:0;
const evoNames=()=>tr(['Reef egg','Baby dolphin','Speed dolphin','Crystal dolphin','Sea dragon'],['Œuf marin','Bébé dauphin','Dauphin rapide','Dauphin cristal','Dragon de mer']);
const rankNames=()=>tr(['Rookie','Explorer','Dolphin','Shark','Ocean Master','Aqua Legend'],['Recrue','Explorateur','Dauphin','Requin','Maître des océans','Légende Aqua']);
const stepsXP=[1,6,11,21,36,51],need=[0,1,2,3,4,6];
function ranking(){
 let raw=1+floor(totalXP()/50),limit=stepsXP.find((_,i)=>need[i]>countSkills()),lvl=min(raw,limit?limit-1:Infinity),i=stepsXP.filter(x=>lvl>=x).length-1;
 return {lvl,i,title:rankNames()[i],raw}
}
function award(xp,money){
 let old=ranking();club.xp+=xp;player.bank+=money;save();rewardFX();
 if($('profile')){$('profile').textContent='Lv '+ranking().lvl;$('ui').querySelector('.cash b').textContent=player.bank}
 if(old.lvl<ranking().lvl)toast('Lv '+ranking().lvl+' · '+ranking().title)
}
const actList=()=>[
 ['🏊',tr('Swim Academy','Académie'),academy],
 ['📜',tr('Story','Histoire'),story],
 ['🏝️',tr('My island','Mon île'),()=>warp(cay)],
 ['🐙',tr('Boss races','Défis des géants'),bossMenu],
 ['🛝',tr('Wave Obby','Parcours'),()=>eventBrief(4)],
 [['🥚','🐬','⚡','💎','🐲'][evolve()],tr('Evolve','Évolution'),evolution],
 ['🏅',tr('Ranks','Grades'),ranks],
 ['🎓',tr('Swim school','Club de natation'),school],
 ['🏁',tr('Races','Courses'),atlas],
 ['🧰',tr('My park','Mon parc'),builder]
];
function adventures(){
 clearStick();
 modal(closeBtn()+'<small>'+ranking().title+'  ·  LV '+ranking().lvl+'</small><h2>'+tr('Adventures','Aventures')+'</h2><div class="worldGrid hubs">'+actList().map(([em,name],i)=>btn('area'+i,'<span>'+em+'</span>'+name,'tool')).join('')+'</div>'+btn('backPlaza',tr('Return to plaza','Retour à la place'),'secondary'),{close:hidePop,backPlaza:()=>warp(plaza)});
 actList().forEach((a,i)=>bind({['area'+i]:a[2]}))
}
const bar=(a,b)=>'<div class="meter"><i style="width:'+clamp(a/b)*100+'%"></i></div>';
function ranks(){
 let r=ranking();
 modal(closeBtn()+'<small>LV '+r.lvl+' · '+totalXP()+' XP</small><h2>'+r.title+'</h2>'+bar(r.lvl<r.raw?50:totalXP()%50,50)+'<p class="mini">'+tr('Earn XP in races, training and quests. Each level costs 50 XP.','Gagne des XP en course, en pratique et en mission. 50 XP par niveau.')+'</p>'+
 rankNames().map((k,i)=>'<div class="loot">'+(r.i>=i?'⭐ ':'🔒 ')+k+'<small style="float:right">Lv '+stepsXP[i]+' · 🏊 '+need[i]+'</small></div>').join('')+
 '<p>'+countSkills()+tr(' of 6 skills learned',' techniques sur 6')+'</p>'+btn('train',tr('Train','Entraînement'))+btn('all',tr('Adventures','Aventures'),'plain'),{close:hidePop,train:academy,all:adventures})
}
function evolution(){
 let e=evolve();
 modal(closeBtn()+'<small>'+tr('COMPANION','COMPAGNON')+'</small><h2>'+evoNames()[e]+'</h2>'+bar(countSkills(),6)+'<p>'+countSkills()+tr(' of 6 skills learned',' techniques sur 6')+'</p>'+
 evoNames().map((name,i)=>'<div class="loot">'+['🥚','🐬','⚡','💎','🐲'][i]+' '+name+(e>=i?' ✓':'')+'<br><small>'+tr(['Start · longer boosts','1 skill · extra coin per race','2 skills · faster boosts','4 skills · coin magnet','6 skills + dragon win · shield'],['Début · élan prolongé','1 technique · pièce bonus','2 techniques · élan rapide','4 techniques · aimant','6 + dragon battu · bouclier'])[i]+'</small></div>').join('')+
 btn('equip',player.pet===0?tr('Travel together','Partir ensemble'):tr('Equip','Équiper'))+btn('more',e===3&&countSkills()===6?tr('Dragon race','Défi du dragon'):tr('Swim Academy','Académie'),'secondary'),{close:hidePop,equip:()=>{player.pet=0;save();explore()},more:e===3&&countSkills()===6?()=>eventBrief(3):academy})
}
const cay={n:-2,x:-40,z:0,a:0,r:11.6},bonusIsle={n:-3,x:40,z:0,a:0,r:8};
const lots=()=>tr(['Beach house','Pool','Spiral slide','Aquarium','Pet garden','Medal hall','Boat dock'],['Villa','Piscine','Toboggan','Aquarium','Jardin animal','Trophées','Quai']);
const lotIcons=['🏠','🏊','🛝','🐠','🌳','🏅','⛵'],cost=[0,12,24,16,14,20,24];
const lotPos=i=>({x:cay.x+((i%3)-1)*5.65,z:(1-floor(i/3))*5.65});
function construct(i,brush){
 let last=club.plots[i];
 if(brush===-1){club.plots[i]=-1;save();return true}
 let price=club.built.includes(brush)?0:cost[brush];
 if(player.bank<price){toast(tr('Find more coins on the bridges!','Trouve des pièces sur les ponts !'));return false}
 if(!club.built.includes(brush)){player.bank-=price;club.built.push(brush);award(25,0)}
 let j=club.plots.indexOf(brush);if(j>=0)club.plots[j]=last;
 club.plots[i]=brush;save();fxSound(410,.35,.1,970);return true
}
function plan(brush=0){
 modal(closeBtn()+'<small>'+tr('MY ISLAND','MON ÎLE')+' · 🪙 '+player.bank+'</small><h2>'+tr('Build your island','Construis ton île')+'</h2><p class="mini">'+tr('Pick a building, then tap a plot. Move it for free.','Choisis un bâtiment et touche un terrain. Déplace-le gratuitement.')+'</p><div class="plot">'+club.plots.map((v,i)=>btn('plot'+i,lotIcons[v]||'+','')).join('')+'</div><div class="lots">'+[...lots(),tr('Clear','Retirer')].map((n,i)=>btn('do'+i,(lotIcons[i]||'×')+' '+n+'<small>'+(i===7?'':club.built.includes(i)?' ✓':' 🪙'+cost[i])+'</small>',(i===brush||i===7&&brush===-1)?'chosen':'')).join('')+'</div>'+btn('see',tr('Explore island','Explorer mon île')),{close:hidePop,see:()=>{Object.assign(isle,{x:-40,z:-9,angle:0});explore()}});
 for(let i=0;i<8;i++)$('do'+i).onclick=()=>plan(i===7?-1:i);
 club.plots.forEach((v,i)=>{$('plot'+i).ariaLabel=lots()[v]||tr('Plot ','Terrain ')+(i+1);$('plot'+i).onclick=()=>{if(construct(i,brush))plan(brush)}})
}
const chapters=()=>[
 ['Coach Maya',tr('Learn Flutter Kick to hatch your reef egg.','Apprends le battement pour faire éclore ton œuf.'),!!club.skills[0],()=>practice(0),-1],
 ['Finn',tr('Rescue 3 seals in Arctic races.','Sauve 3 phoques dans les courses arctiques.')+' '+min(3,club.seals)+'/3',club.seals>=3,()=>brief(3),3],
 ['Pip',tr('Build a home for the rescued seals. Place a pet garden.','Installe un jardin pour les phoques sauvés.'),club.plots.includes(4),()=>{warp(cay);plan(4)},1],
 ['Coach Maya',tr('Practise side breathing and hand entry.','Travaille la respiration et l’entrée de main.'),club.skills[1]&&club.skills[2],()=>practice(club.skills[1]?2:1),-1],
 ['Kai',tr('Win the reef shark rhythm race.','Gagne la course du requin.'),club.foes[0],()=>eventBrief(0),2],
 ['Nova',tr('Learn Streamline to reach the ice tunnel.','Maîtrise la glisse pour le tunnel.'),club.skills[3],()=>practice(3),4],
 ['Pip',tr('Find the Wave Obby treasure.','Trouve le trésor du parcours.'),club.ob,()=>eventBrief(4),5],
 ['Finn',tr('Win against the octopus and the ice whale.','Bats la pieuvre et la baleine.'),club.foes[1]&&club.foes[2],()=>eventBrief(club.foes[1]?2:1),3],
 ['Coach Maya',tr('Finish all 6 swim skills.','Réussis les 6 techniques.'),countSkills()===6,academy,-1],
 ['Nova',tr('Win the sea dragon race for your crown.','Bats le dragon pour la couronne.'),club.foes[3],()=>eventBrief(3),4]
];
function story(){
 clearStick();let i=club.chapter,c=chapters()[i];
 if(!c){modal(closeBtn()+'<h2>👑 '+tr('Reef hero!','Héros du récif !')+'</h2><p>'+tr('All 10 missions complete. Your crown is ready!','Les 10 missions sont terminées. Voici ta couronne !')+'</p>'+btn('homeCay',tr('Visit my island','Voir mon île')),{close:hidePop,homeCay:()=>warp(cay)});return}
 let [name,msg,ok,action,n]=c;
 modal(closeBtn()+'<small>'+tr('REEF RESCUE','SAUVETAGE')+' · '+(i+1)+'/10</small><h2>'+name+'</h2>'+bar(i,10)+'<p class="mission">'+msg+'</p><p>+80 XP　 🪙 +20</p>'+btn('questGo',ok?tr('Claim reward','Récompense'):tr('Let’s go!','Allons-y !'))+btn('meet',tr('Visit ','Voir ')+name+' · '+(n<0?'Plaza':shortNames()[n]),'secondary')+btn('all',tr('Adventures','Aventures'),'plain'),{close:hidePop,all:adventures,meet:()=>{warp(hubs[n]||plaza);Object.assign(isle,n<0?{x:0,z:1.1}:spot(hubs[n],2.35,-4.5))},questGo:()=>{if(!ok){action();return}if(club.chapter!==i)return;club.chapter++;award(80,20);explore();story();toast('+80 XP  ·  +20 🪙')}})
}
function friendAt(h){return h.n<0?{x:-1.46,z:3.25}:spot(h,2.75,-2.9)}
function meetOffer(s,h){
 if(dist(s,cay)<12)return [tr('Build','Construire'),plan];
 if(hasAward(3)&&dist(s,bonusIsle)<8.4)return [tr('Victory lap','Tour d’honneur'),()=>brief(4)];
 if(dist(s,plaza)<12&&s.z>1.25&&s.z<8.5&&abs(s.x)<2.65)return [tr('Swim Academy','Académie'),academy];
 if(h.n>=0&&dist(s,friendAt(h))<1.65)return [tr('Talk','Parler'),()=>chat(h)];
 if(dist(s,{x:-4.5,z:-3.8})<2.2)return [tr('Boss races','Défis des géants'),bossMenu];
 if(dist(s,{x:4.5,z:-3.8})<2.2)return ['Wave Obby',()=>eventBrief(4)];
}
function chat(h){
 let c=chapters()[club.chapter],name=['Flo','Pip','Kai','Finn','Nova','Pip'][h.n];
 if(c&&c[4]===h.n)return story();
 modal(closeBtn()+'<h2>'+name+'</h2><p>'+coaching()[h.n]+'</p>'+btn('story',tr('My story','Histoire'))+btn('raceNow',tr('Race','Course'),'secondary'),{close:hidePop,story,raceNow:()=>brief(h.n)})
}

function buddy(id,x,y,z,k,a,t){
 if(id!==0)return pal(id,x,y,z,k,a,t);
 let e=evolve();enter(x,y,z,k,a);
 if(!e){
  tube(0,-.21,0,.41,.52,'#08cccc',.61,9);tube(0,.24,0,.6,.4,'#b4fffa',.4,9);tube(0,.55,0,.4,.24,snow,.17,9);
  box(0,.07,-.59,.28,.28,.08,gold,.785)
 }else if(e===4)beast(3,t);
 else{
  pal(0,0,0,0,e===1?.86:1,0,t);
  if(e>1)for(let j of [-1,1])box(.51*j,.18,.22,.06,.16,.76,gold,.05,.25);
  if(e>2)for(let j of [-1,0,1])tube(.31*j,.61,.06,.2,.69-abs(j)*.22,'#b782ff',0,5)
 }
 exit()
}
function npc(h,t){
 let p=friendAt(h);if(dist(p,isle)>20)return;
 let v=h.n<0?0:h.n+1;
 enter(p.x,.57,p.z,.84,h.a+.12*sin(t*2));
 for(let j of [-1,1]){
  box(.25*j,.52,0,.38,.93,.42,ink);box(.25*j,.15,-.09,.47,.26,.61,snow);
  let n=j>0?.46*sin(4*t):0;
  bar3([.38*j,1.52,0],[.91*j,1.33,0],.35,suits[(v+1)%6]);bar3([.91*j,1.33,0],[j*1.04+n,j>0?2.04:.84,-.18],.27,skins[v%5])
 }
 box(0,1.25,0,1,.87,.68,suits[(v+1)%6]);box(0,1.34,-.38,.4,.41,.09,gold,.78);
 enter(0,2.2+.04*sin(4*t),0);box(0,0,0,1.22,1,1.08,skins[v%5]);cap({cap:(v+1)%6,glass:v%4},true);exit();
 if(chapters()[club.chapter]?.[4]===h.n){let y=3.58+.15*sin(t*4);box(0,y,0,.18,.53,.17,gold);box(0,y-.46,0,.2,.16,.2,gold)}
 exit()
}
function academyArt(t){
 for(let j of [-1,1]){
  box(j*2.43,2.44,5.87,.37,3.86,3.5,'#2155cb');
  box(j*2.42,2.55,5.87,.43,2.16,3.17,'#4ef6ff');
  box(j*2.43,2.65,4.16,.53,4.1,.54,snow);
  box(j*2.4,1.17,4.16,.65,.31,.66,gold);
  box(j*1.4,1.05,5.74,.15,.92,2.73,snow);
  let x=j*4.5; tube(x,.68,-3.8,1.39,.24,ink);
  if(j===1)slides(x,-3.8,.74,0);else pal(5,x,1.58+.11*sin(t*4),-3.8,1.12,-.47,t)
 }
 box(0,.624,5.8,2.8,.09,3.5,'#23d6fa');box(0,4.76,5.76,5.7,.48,4.2,'#244bbb');
 box(0,4.52,3.68,5.7,.24,.17,'#46f9ec');box(0,5.06,5.7,5.87,.19,4.31,snow);
 for(let i=-3;i<=3;i++)box(.63*i,4.08,4,.4,.56,.13,i%2?'#ff4e68':gold);
 arch(0,5.36,4,1.05,gold,snow,.28);
 pal(0,0,5.49+.07*sin(t*4),3.97,.79,-1.09,t)
}
function lotArt(v,t){
 if(v<0){box(0,.59,0,3,.085,3,'#8de482');return}
 box(0,.62,0,4.62,.12,4.63,'#ffe29d');
 if(v===0||v===5){
  box(0,1.82,0,3.99,2.49,3.52,v?'#65ddf4':'#fff1ce');
  for(let j of [-1,1]){
   box(j*1.06,3.57,0,2.73,.27,4.1,v?'#524aba':'#ff5a54',-j*.5);
   box(j*1.31,1.96,-1.8,.76,.98,.12,'#1485cf');
   if(v)tube(j*1.31,1.96,-1.91,.27,.49,gold,.42)
  }
  box(0,1.56,-1.84,1.09,1.84,.18,ink);
  if(v)for(let i=0;i<countSkills();i++)box(-1.59+i*.64,2.79,-1.91,.294,.294,.18,gold,.785)
 }else if(v===1){
  box(0,.7,0,4.22,.23,4.2,snow);box(0,.84,0,3.94,.12,3.89,'#12cdff');
  for(let k of [-1,1])for(let j=0;j<9;j++)box(k*.73,.91,j*.42-1.68,.078,.08,.42,j%2?snow:'#fb475a')
 }else if(v===2){tube(0,.74,0,2.25,.22,'#05dcff');slides(0,0,1.13,1)}
 else if(v===3){box(0,1.76,.48,4,2.12,1.8,'#039bcc');for(let j of [-1,1]){box(0,1.79+j*1.16,.45,4.23,.27,2.04,ink);pal(j>0?0:2,j*cos(t),1.8+.47*j,-.46,.56,j*1.2,t)}}
 else if(v===4){pine(-1.45,1.39,1.21,1);for(let j=0;j<4;j++)pal(j<min(3,club.seals)?4:j,1.27*cos(j*1.57),1.06+.08*cos(t*4+j),1.22*sin(j*1.57),.7,.38*sin(t+j),t)}
 else{for(let j=0;j<7;j++)box(j*.58-1.74,.81,0,.52,.23,4,'#ad6336');tube(0,1.22,0,1.71,.81,'#d33342',2,7);box(0,2.72,0,.13,2.51,.13,ink);face([vtx(.08,3.96,0),vtx(1.45,1.97,0),vtx(.08,1.97,0)],snow)}
}
function extraWorld(t){
 if(dist(isle,cay)<39){
  tube(cay.x,.24,0,cay.r,.61,'#fabb6a',cay.r,32);tube(cay.x,.54,0,11.2,.04,'#71cf76',11.2,32);
  club.plots.forEach((v,i)=>{let p=lotPos(i),dx=p.x-isle.x,dz=p.z-isle.z;
   if(dx*view.sin+dz*view.cos<-.1&&abs(dx*view.cos-dz*view.sin)<2.2)return;
   enter(p.x,0,p.z);lotArt(v,t);exit()})
 }
 if(hasAward(3)&&dist(isle,bonusIsle)<38){
  tube(40,.28,0,8,.56,'#b6a0f9',8,28);
  for(let i=0;i<9;i++){let x=40+6*sin(i*TA/9),z=6*cos(i*TA/9);tube(x,2,z,.9,4,'#4ce9ff',0,5)}
  arch(40,2.7,0,2.1,gold,snow,.3);pal(2,40,2+.25*cos(t*2),0,1.57,1,t)
 }
 for(let h of [plaza,...hubs])npc(h,t)
}
function extraLabels(){
 let s=isle;
 if(dist(s,plaza)<16){
  fieldTag(0,6.95,4.8,tr('Swim Academy','Académie'),'#ffe342');
  if(dist(s,plaza)<8&&s.z>-.5)fieldTag(-1.48,4.26,3.2,'Coach Maya');
  fieldTag(-4.5,3.13,-3.8,tr('Boss races','Géants'));fieldTag(4.5,3.94,-3.8,'Wave Obby')
 }
 if(dist(s,cay)<34)fieldTag(-40,5,0,tr('My island','Mon île'),'#ffee53');
 if(s.loc>=0){let f=friendAt(hubs[s.loc]);fieldTag(f.x,4.34,f.z,['Flo','Pip','Kai','Finn','Nova','Pip'][s.loc])}
}


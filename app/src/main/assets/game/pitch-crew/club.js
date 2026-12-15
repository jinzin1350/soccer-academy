'use strict';
const club=player.club=Object.assign({xp:0,skills:[0,0,0,0,0,0],plots:Array(9).fill(-1),built:[],chapter:0,foes:[0,0,0,0],seals:0,ob:0,cert:[],id:Array.from(crypto.getRandomValues(new Uint8Array(5)),v=>v.toString(16).padStart(2,'0')).join('').toUpperCase()},player.club);
save();
const countSkills=()=>club.skills.filter(Boolean).length;
const hasAward=i=>!!poolData?.badges[i];
const rankNames=()=>['Rookie','Playmaker','Striker','Captain','All-Star','Club Legend'];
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
function adventures(){
 clearStick();
 modal(closeBtn()+'<small>'+ranking().title+'  ·  LV '+ranking().lvl+'</small><h2>'+tr('Adventures','Aventures')+'</h2><div class="worldGrid hubs">'+actList().map(([em,name],i)=>btn('area'+i,'<span>'+em+'</span>'+name,'tool')).join('')+'</div>'+btn('backPlaza',tr('Return to plaza','Retour à la place'),'secondary'),{close:hidePop,backPlaza:()=>warp(plaza)});
 actList().forEach((a,i)=>bind({['area'+i]:a[2]}))
}
const bar=(a,b)=>'<div class="meter"><i style="width:'+clamp(a/b)*100+'%"></i></div>';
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
function story(){
 clearStick();let i=club.chapter,c=chapters()[i];
 if(!c){modal(closeBtn()+'<h2>👑 '+tr('Club legend!','Héros du récif !')+'</h2><p>'+tr('All 10 missions complete. Your crown is ready!','Les 10 missions sont terminées. Voici ta couronne !')+'</p>'+btn('homeCay',tr('Visit my island','Voir mon île')),{close:hidePop,homeCay:()=>warp(cay)});return}
 let [name,msg,ok,action,n]=c;
 modal(closeBtn()+'<small>'+tr('PITCH CREW','SAUVETAGE')+' · '+(i+1)+'/10</small><h2>'+name+'</h2>'+bar(i,10)+'<p class="mission">'+msg+'</p><p>+80 XP　 🪙 +20</p>'+btn('questGo',ok?tr('Claim reward','Récompense'):tr('Let’s go!','Allons-y !'))+btn('meet',tr('Visit ','Voir ')+name+' · '+(n<0?'Plaza':shortNames()[n]),'secondary')+btn('all',tr('Adventures','Aventures'),'plain'),{close:hidePop,all:adventures,meet:()=>{warp(hubs[n]||plaza);Object.assign(isle,n<0?{x:0,z:1.1}:spot(hubs[n],2.35,-4.5))},questGo:()=>{if(!ok){action();return}if(club.chapter!==i)return;club.chapter++;award(80,20);explore();story();toast('+80 XP  ·  +20 🪙')}})
}
function friendAt(h){return h.n<0?{x:-1.46,z:3.25}:spot(h,2.75,-2.9)}
function meetOffer(s,h){
 if(dist(s,cay)<12)return [tr('Build','Construire'),plan];
 if(hasAward(3)&&dist(s,bonusIsle)<8.4)return [tr('Crystal match','Tour d’honneur'),()=>brief(8)];
 if(dist(s,plaza)<12&&s.z>1.25&&s.z<8.5&&abs(s.x)<2.65)return ['⚽ Stadium',academy];
 if(h.n>=0&&dist(s,friendAt(h))<1.65)return [tr('Talk','Parler'),()=>chat(h)];
 if(dist(s,{x:-4.5,z:-3.8})<2.2)return ['Comeback Cup',bossMenu];
 if(dist(s,{x:4.5,z:-3.8})<2.2)return ['Free match',()=>brief(8)];
}
function chat(h){
 let c=chapters()[club.chapter],name=['Flo','Pip','Kai','Finn','Nova','Pip'][h.n];
 if(c&&c[4]===h.n)return story();
 modal(closeBtn()+'<h2>'+name+'</h2><p>'+coaching()[h.n]+'</p>'+btn('story',tr('My story','Histoire'))+btn('raceNow','Play','secondary'),{close:hidePop,story,raceNow:()=>brief(h.n)})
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
 enter(0,2.2+.04*sin(4*t),0);
 box(0,0,0,1.22,1,1.08,skins[v%5]);
 box(0,.45,0,1.31,.32,1.16,'#482532');
 box(0,.41,-.58,1.25,.19,.49,suits[(v+1)%6]);
 for(let j of [-1,1])box(j*.255,-.043,-.55,.115,.16,.053,ink);
 box(0,-.236,-.55,.23,.043,.055,'#933224');exit();
 if(chapters()[club.chapter]?.[4]===h.n){let y=3.58+.15*sin(t*4);box(0,y,0,.18,.53,.17,gold);box(0,y-.46,0,.2,.16,.2,gold)}
 exit()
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
  stadiumName();
  if(dist(s,plaza)<8&&s.z>-.5)fieldTag(-1.48,4.26,3.2,'Coach Maya');
  fieldTag(-4.5,3.13,-3.8,'Cup');fieldTag(4.5,3.94,-3.8,'Free match')
 }
 if(dist(s,cay)<34)fieldTag(-40,5,0,tr('My island','Mon île'),'#ffee53');
 if(s.loc>=0){let f=friendAt(hubs[s.loc]);fieldTag(f.x,4.34,f.z,['Flo','Pip','Kai','Finn','Nova','Pip'][s.loc])}
}


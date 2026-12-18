'use strict';
let port=null,poolData=null,connection=window===parent?'practice':'connecting',match=null;
const totalXP=()=>club.xp+(poolData?.xp||0);
const gamesList=[
 ['First goal','Score past the keeper. Move closer and tap Shoot, or tap a corner of the goal.','Score a goal','⚽'],
 ['Gate dribble','Take the ball through all five gold gates. Use the arrow to find the next one.','Dribble through gates','🚩'],
 ['Keep possession','Make five passes in a row. Tap a teammate or press Pass. Control follows the ball.','Link 5 passes','🤝'],
 ['Corner shots','Tap the glowing side of the goal, or steer left or right as you shoot. Hit both targets.','Hit both targets','🎯'],
 ['Ball hunter','Get close and tap Steal. Win the ball twice. Hold Chase to follow the attacker.','Win the ball twice','🛡️'],
 ['One on one','Beat a defender, then score. Use Dash for a burst of speed.','Beat the defender & score','⚡'],
 ['Team finish','Complete a pass and score within 6 seconds. Pass again to restart the countdown.','Pass, then score in 6s','👟'],
 ['Comeback Cup','Your team starts one goal behind. Get ahead before 90 seconds run out.','Win the match','🏆'],
 ['Free match','Play three against three with goalkeepers. No clock. Leave through Pause whenever you like.','Free match','🥅']
];
const coaching=()=>['Look up before shooting.','Use short touches when turning.','Look for a clear passing lane.','Pick a corner before your run.','Stay between the ball and your goal.','Change direction to beat a defender.'];
const chapters=()=>[...gamesList.slice(0,3).map((g,i)=>['Coach Maya',g[2],player.stars[i],()=>brief(i),i]),
 ['Pip','Place a building on your island.',club.plots.some(n=>n>=0),()=>{warp(cay);plan()},1],
 ...gamesList.slice(3,6).map((g,i)=>[['Finn','Nova','Kai'][i],g[2],player.stars[i+3],()=>brief(i+3),i+3]),
 ['Finn','Find two gold chests on different islands.',player.relics.length>=2,atlas,3],
 ['Coach Maya','Score after a pass in Team finish.',player.stars[6],()=>brief(6),-1],
 ['Nova','Win the Comeback Cup.',player.stars[7],()=>brief(7),4]];
const actList=()=>[['⚽','Stadium',academy],['🗺️','Island map',atlas],['📜','Quests',story],['🏠','My island',()=>warp(cay)],['🏆','Comeback Cup',bossMenu],['🥅','Free match',()=>brief(8)],['👕','Kits',()=>storePage('suit')],['🐾','Pets',()=>storePage('pet')],['⭐','My level',ranks],['📋','Coach XP',school]];
function worldMenu(){
 clearStick();modal(closeBtn()+'<small>SOCCER ISLANDS</small><h2>Pitch Crew</h2><p class="mini">Move with the stick or tap the ground. Drag to look around. Visit the stadium or explore the six islands for soccer challenges and treasure.</p><p class="mini">Keyboard · WASD or arrows to move, Space to jump, E to interact, Z / X to rotate.</p>'+btn('browse','Explore')+btn('reset','Back to plaza','secondary')+btn('coach','Training XP','plain')+(port?btn('leave','Leave game','plain'):''),
 {close:hidePop,browse:adventures,reset:()=>warp(plaza),coach:school,leave:()=>port.postMessage('close')})
}
function ranks(){
 let r=ranking();clearStick();modal(closeBtn()+'<small>LV '+r.lvl+' · '+totalXP()+' XP</small><h2>'+r.title+'</h2>'+bar(totalXP()%50,50)+'<p>50 XP per level. Master different field missions to unlock each rank.</p>'+rankNames().map((v,i)=>'<div class="loot">'+(i<=r.i?'⭐ ':'')+v+' · Lv '+stepsXP[i]+' · '+need[i]+' skills</div>').join('')+btn('go','Play soccer')+btn('marks','Coach XP','secondary'),{close:hidePop,go:academy,marks:school})
}
function academy(){
 clearStick();
 modal(closeBtn()+'<small>SOCCER PLAZA &nbsp; / &nbsp; '+Object.keys(player.stars).length+' OF 8</small><h2>Stadium</h2>'+btn('open','⚽  Play a free match')+'<div class="missions">'+gamesList.slice(0,8).map(([n,,,em],i)=>btn('game'+i,'<span>'+em+'</span>'+n+'<small>'+(player.stars[i]?'★ Complete':'Mission '+(i+1))+'</small>','gameChoice')).join('')+'</div>'+btn('back','Back to the world','plain'),{close:hidePop,open:()=>brief(8),back:hidePop});
 for(let i=0;i<8;i++)bind({['game'+i]:()=>brief(i)})
}
function brief(i){
 clearStick();let [name,desc,,em]=gamesList[i];modal(closeBtn()+'<small>'+(i===8?'FREE PLAY':'MISSION '+(i+1)+' OF 8')+'</small><h2>'+em+' '+name+'</h2><p>'+desc+'</p>'+(i===8?'':'<p class="mission">'+(player.stars[i]?'Replay · +10 XP':'+50 XP &nbsp; · &nbsp; 🪙 +15')+'</p>')+btn('start','Enter field')+btn('more','All games','secondary')+btn('world','Back to the world','plain'),{close:hidePop,start:()=>startField(i),more:academy,world:hidePop})
}
function bossMenu(){brief(7)}
const builder=()=>{warp(cay);plan()};
function storePage(key){
 clearStick();let pets=key==='pet',items=pets?['Dolphin','Otter','Whale','Beaver']:['Ocean','Berry','Violet','Jade','Sunset','Midnight'];
 const gear=items.map((label,i)=>{let owned=pets?i===3:i===0;owned=owned||player.own.includes(key+i)||(!pets&&i===1&&hasAward(0));
 return {label,price:owned?0:10*i+10}});
 let list=gear.map(({label,price},i)=>btn('opt'+i,(pets?['🐬','🦦','🐋','🦫'][i]:'<i class="kit" style="background:'+suits[i]+'"></i>')+' '+label+' '+(player[key]===i?'✓':price?'🪙 '+price:''),'option')).join('');
 modal(closeBtn()+'<small>SHOP · 🪙 '+player.bank+'</small><h2>'+(pets?'My companion':'My kit')+'</h2>'+list+(!pets?'<p>Skin tone</p><div class="tones">'+skins.map((v,i)=>'<button aria-label="Skin tone '+(i+1)+'" id="skin'+i+'" style="background:'+v+'">'+(i===player.skin?'✓':'')+'</button>').join('')+'</div>':'')+btn('done','Done'),{close:hidePop,done:explore});
 gear.forEach(({price},i)=>bind({['opt'+i]:()=>{if(price>player.bank)return toast('Collect coins along the bridges!');if(price){player.bank-=price;player.own.push(key+i)}player[key]=i;save();storePage(key);$('ui').querySelector('.cash b').textContent=player.bank}}));
 skins.forEach((v,i)=>bind({['skin'+i]:()=>{player.skin=i;save();storePage(key)}}))
}
function buddy(id,...args){pal(id,...args)}
function academyArt(t){
 if(isle.z>4.5&&Math.abs(isle.x)<3.5&&Math.cos(isle.angle)>.2)return;
 for(let j of [-1,1]){
  let x=2.85*j;box(x,2.43,6,1.05,3.8,3.1,'#1354b0');box(x,2.82,4.4,.8,2.44,.12,'#28e1fe');
  for(let k=0;k<3;k++)box(x,1.8+.87*k,4.27,.84,.32,.14,'#ffffff',-.3);
  box(x,5.76,5,.08,2,.08,snow);box(x+.43*j,6.47,5,.86,.62,.08,j===1?'#ff4961':'#ffe43d');
  tube(j*4.5,.7,-3.8,1.48,.28,ink);
  if(j>0)soccerBall(4.5,1.62+.14*cos(t*3),-3.8,.79,t);
  else {tube(-4.5,1,-3.8,.65,.34,gold);tube(-4.5,1.46,-3.8,.18,.68,gold);tube(-4.5,2,-3.8,.35,.86,gold,.79)}
 }
 box(0,.65,6,4.78,.13,3.7,'#46cb65');
 for(let k=-2;k<=2;k++)box(k,4.47,5.8,1.01,.58,3.52,'#113276');
 box(0,4.91,5.8,7.29,.24,3.72,'#e1fbff');box(0,4.19,4,6.96,.11,.19,'#a5fe2a');
 for(let j of [-1,1])box(j*1.73,.75,5.95,.08,.04,3.52,snow);
 for(let k=0;k<3;k++)for(let j of [-1,1])box(j*.29,.76,4.5+k,.8,.055,.19,'#fff04b',0,0,j*.51);
 soccerBall(0,5.95+.12*cos(t*2),5,1.03,t)
}
function stadiumName(){
 if(isle.z>4.5&&Math.abs(isle.x)<3.5&&Math.cos(isle.angle)>.2)return;
 let [x,y,d]=point(0,4.48,3.93);if(d<0||d>.25||y<54||x<52||x>W-52)return;
 F.font='1000 '+clamp(d*view.f*.58,12,23)+'px Nunito, sans-serif';F.textAlign='center';F.fillStyle='#ffffff';F.fillText('S T A D I U M',x,y+5)
}
function receiveCoach(data){
 if(data?.type==='points'){if(typeof data.text!=='string')return;boardNote=data.text.slice(0,80);toast(boardNote);if($('boardNote'))$('boardNote').textContent=boardNote;return}
 if(data?.status==='open'){if(screenName==='field'&&match.end)return;clearControls();school();return}
 if(data?.status==='live'){
  if(!Number.isSafeInteger(data.xp)||data.xp<0||!Array.isArray(data.rows)||!Array.isArray(data.badges))return;
  if(poolData&&poolData.xp!==data.xp)toast('Coach update · '+data.xp+' training XP');
  poolData=data
 }else if(data?.status!=='offline')poolData=null;
 connection=data?.status;
 if(player.suit===1&&!player.own.includes('suit1')&&!hasAward(0)){player.suit=0;save()}
 put('profile','Lv '+ranking().lvl);
 if($('marksList'))school(false)
}
window.addEventListener('message',e=>{
 if(parent===window||e.source!==parent||e.data!=='rush-connect-v1'||port||!e.ports[0])return;
 if(e.origin!==location.origin&&!(location.protocol==='file:'&&['null','file://'].includes(e.origin)))return;
 port=e.ports[0];port.onmessage=e=>receiveCoach(e.data)
});
function school(refresh=true){
 clearStick();if(refresh&&port)port.postMessage('refresh');
 let info={practice:'Practice mode · Open from your family account to see grades.',connecting:'Checking coach grades…',live:'Your soccer coach’s grades',offline:'Offline · Reconnecting…',denied:'Reopen from your family account.'};
 let pos=$('marksList')?.parentNode.scrollTop||0;
 let awards=['Berry kit · Passing 4/5','Golden dolphin · Control 4/5','Gold boots · Shooting 4/5','Crystal Bay · 5 graded skills','Crown · 10 graded skills'];
 // the same skill names the coach grades in the app (escaped: they go into the page as text)
 const esc=t=>String(t).slice(0,40).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
 if(Array.isArray(poolData?.names))['Berry kit','Golden dolphin','Gold boots'].forEach((k,i)=>{const n=poolData.names[i];if(typeof n==='string'&&n)awards[i]=k+' · '+esc(n)+' 4/5'});
 modal(closeBtn()+'<small>KICKADEMY</small><h2>Training XP</h2><p>'+info[connection]+'</p><p class="mission">'+(poolData?.xp||0)+' training XP + '+club.xp+' game XP</p><p class="mini">Each grade point earns 10 XP. Keep Ball scores stay separate.</p><div id="marksList"></div>'+awards.map((a,i)=>'<div class="loot">'+(hasAward(i)?'🏅 ':'🔒 ')+a+'</div>').join('')+btn('return','Back'),{close:hidePop,return:hidePop});
 for(let row of poolData?.rows||[]){let p=document.createElement('p');p.textContent=row.label+' · '+row.grade+'/5 · '+row.date;$('marksList').appendChild(p)}
 $('marksList').parentNode.scrollTop=pos
}

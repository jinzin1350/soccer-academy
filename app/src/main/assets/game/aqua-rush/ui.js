'use strict';
const icons={
 menu:'<path d="M3 5h18M3 12h18M3 19h18" stroke-width="3"/>',
 sound:'<path d="M3 9h4l5-5v16l-5-5H3z" fill="currentColor"/><path d="M16 8q4 4 0 8M19 5q7 7 0 14"/>',
 mute:'<path d="M3 9h4l5-5v16l-5-5H3z" fill="currentColor"/><path d="m16 10 5 5m0-5-5 5"/>',
 coin:'<circle cx="12" cy="12" r="10" fill="#ffd52b" stroke="#ff9813"/><circle cx="12" cy="12" r="7" stroke="#fff29a"/><path d="M12 8v8" stroke="#da7b0a" stroke-width="3"/>',
 shop:'<path d="M8 3Q12 10 16 3l6 4-3 5-2-1v10H7V11l-2 1-3-5Z" fill="#36dbf9" stroke="#a7faff"/><path d="M9 13h6m-5 3h4" stroke="#1178b8"/>',
 pet:'<g fill="#ffc77c" stroke="#ffe5b3"><ellipse cx="4.3" cy="10" rx="2" ry="2.8"/><ellipse cx="9.3" cy="5.6" rx="2" ry="2.7"/><ellipse cx="15" cy="5.5" rx="2" ry="2.6"/><ellipse cx="20.3" cy="10" rx="2" ry="2.6"/><path d="M12 11c-4 0-9 8-5 9 2 1 3-1 5-1s5 2 6 0c2-3-2-8-6-8Z"/></g>',
 park:'<path d="M4 20v-9L9 5l6 5v10M4 14h10" stroke="#fde9c4"/><path d="M8 6c7-2 5 12 13 11" stroke="#ff647d" stroke-width="4"/><path d="M2 21q3-2 6 0t6 0 7 0" stroke="#4cfff4"/>',
 friends:'<g fill="#9ba2ff" stroke="#cdd0ff"><circle cx="15" cy="8" r="4"/><path d="M9 20q0-7 6-7t7 7z"/></g><g fill="#8dfff0" stroke="#caffff"><circle cx="8" cy="10" r="4"/><path d="M2 21q0-6 6-6t6 6Z"/></g>',
 flag:'<path d="M5 21V3m0 1c5-5 9 4 15 0v10c-7 4-10-5-15 0" fill="#ff495c"/>',
 left:'<path d="m15 5-7 7 7 7" stroke-width="3.6"/>',right:'<path d="m9 5 7 7-7 7" stroke-width="3.6"/>',
 start:'<path fill="currentColor" d="m5 3 15 9-15 9z"/>',pause:'<path d="M8 5v14m8-14v14" stroke-width="5"/>',close:'<path d="m6 6 12 12M6 18 18 6" stroke-width="3"/>',
 heart:'<path fill="currentColor" d="M12 21C-8 6 7-2 12 7c6-9 19 0 0 14Z"/>',star:'<path d="m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z" fill="currentColor"/>',
 swipe:'<path d="M2 12h20m-5-5 5 5-5 5M7 7l-5 5 5 5"/>',tap:'<path d="M10 16V6a2 2 0 0 1 4 0v6c5-2 8 2 6 9H9l-5-6q0-4 6 1M5 8a7 7 0 0 1 14 0"/>',
 check:'<path d="M4 12l5 5L20 6" stroke-width="3"/>'
};
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24">'+icons[k]+'</svg>';
const btn=(id,label,cls='go')=>'<button id="'+id+'" class="'+cls+'">'+label+'</button>';
const roundBtn=(id,k,a)=>'<button id="'+id+'" class="round" aria-label="'+a+'">'+icon(k)+'</button>';
const names=()=>[tr('Gear','Style'),tr('Pets','Amis'),tr('My park','Mon parc'),tr('Challenge','Défi')];
const petNames=()=>player.language?['Dauphin','Loutre','Baleine','Castor']:['Dolphin','Otter','Whale','Beaver'];
const powers=()=>player.language?['Les portes vertes donnent un élan plus long.','Une pièce bonus toutes les cinq pièces.','Attire les pièces des voies voisines.','Bloque le premier choc.']:['Longer boosts through green rings.','Get a bonus coin every five coins.','Attract coins from nearby lanes.','Block your first crash.'];
const starRow=n=>'<div class="stars">'+[0,1,2].map(k=>'<span class="'+(k<n?'got':'')+'">'+icon('star')+'</span>').join('')+'</div>';
function bind(handlers){for(let [id,fn] of Object.entries(handlers)){let e=$(id);if(e)e.onclick=()=>{startAudio();fn()}}}
function soundControl(){
 $('sound').innerHTML=icon(player.sound?'sound':'mute');$('sound').setAttribute('aria-label',player.sound?tr('Mute','Couper le son'):tr('Turn sound on','Activer le son'));
 $('sound').onclick=()=>{player.sound=!player.sound;save();if(player.sound){startAudio();fxSound()}else if(volume)volume.gain.value=0;soundControl()}
}
let hideTimer;
function toast(s){$('toast').textContent=s;$('toast').className='show';clearTimeout(hideTimer);hideTimer=setTimeout(()=>$('toast').className='',1900)}
function modal(s,handlers,cls=''){
 if($('lesson')?.pause)$('lesson').pause();$('ui').inert=true;$('pop').hidden=false;$('pop').innerHTML='<article role="dialog" aria-modal="true" class="'+cls+'">'+s+'</article>';bind(handlers)
}
function hidePop(){if($('lesson')?.pause)$('lesson').pause();$('pop').hidden=true;$('ui').inert=false;$('pop').replaceChildren()}
function page(mode,html){
 hidePop();screenName=mode;$('app').dataset.screen=mode;$('ui').innerHTML=html;lastSky='';touch=null;
}
const balance=()=>'<div class="cash">'+icon('coin')+'<b>'+player.bank+'</b></div>';
function home(){
 if(typeof inWorld!=='undefined'&&inWorld){explore();return}
 run=null;preview=null;
 document.documentElement.lang=player.language?'fr':'en';
 page('home','<header><div class="group"><button id="lang" class="round" aria-label="'+tr('Switch to French','Passer en anglais')+'">'+tr('FR','EN')+'</button><button id="sound" class="round"></button></div>'+balance()+'</header>'+
 '<div class="brand"><h1 aria-label="Aqua Rush"><span>AQUA</span><span>RUSH</span></h1><img src="leaf.svg" alt=""></div>'+
 '<section class="menu"><div class="select">'+roundBtn('prev','left',tr('Previous route','Parcours précédent'))+
 '<button id="map"><small>'+tr('CANADA','CANADA')+'　'+(choice+1)+' / 6　·　'+par[choice]+' s</small><strong>'+venues()[choice]+'</strong><div class="dots">'+venues().map((v,i)=>'<i class="'+(choice===i?'on':player.stars[i]?'won':'')+'"></i>').join('')+'</div></button>'+
 roundBtn('next','right',tr('Next route','Parcours suivant'))+'</div>'+
 btn('free',icon('start')+tr('Explore world','Explorer le monde'))+btn('play',tr('Quick race','Course rapide'),'raceLink')+
 '<nav>'+['shop','pet','park','friends'].map((v,i)=>btn(v,icon(v)+names()[i],'tool')).join('')+'</nav></section>');
 soundControl();$('free').onclick=()=>{startAudio();explore()};
 bind({lang:()=>{player.language=1-player.language;save();home()},prev:()=>change(-1),next:()=>change(1),map:routes,play:()=>brief(choice),shop:()=>storePage('suit'),pet:()=>storePage('pet'),park:builder,friends:friends});
}
function change(dir){
 choice=(choice+dir+6)%6;player.level=choice;save();fxSound(480+choice*52);home()
}
const closeBtn=()=>roundBtn('close','close',tr('Close','Fermer'));
function routes(){
 modal(closeBtn()+'<h2>'+tr('Pick a route','Choisis un parcours')+'</h2>'+venues().map((title,i)=>'<button class="route" id="v'+i+'"><span style="background:'+palettes[i][0]+'">'+(i+1)+'</span><b>'+title+'</b>'+starRow(player.stars[i]||0)+'</button>').join(''),{close:hidePop});
 venues().forEach((v,i)=>$('v'+i).onclick=()=>change(i-choice))
}
function brief(n,seed=1+floor(Math.random()*999999),goal=0,park=false){
 let old=screenName;
 let heading=park?names()[2]:venues()[n];
 let guide=tr('Swipe sideways to switch lanes.','Glisse à gauche ou à droite pour changer de voie.');
 modal(closeBtn()+'<small>'+tr('YOUR MISSION','TA MISSION')+'</small><h2>'+heading+'</h2><p class="mission">'+(park?tr('Swim through your own park!','Traverse ton parc !'):missions()[n])+'</p>'+
 (goal?'<p>'+tr('Beat ','Dépasse ')+goal+' pts</p>':'')+
 '<div class="hint">'+icon('swipe')+'<span>'+guide+'</span></div><div class="hint blue">'+icon('tap')+'<span>'+tr('Tap to glide under blue bars.','Touche pour glisser sous les barres bleues.')+'</span></div><div class="hint"><b class="danger">×</b><span>'+tr('Avoid red blocks. Green rings boost your speed.','Évite les blocs rouges. Les cercles verts accélèrent ta nage.')+'</span></div>'+
 '<p class="record">'+tr('Best','Record')+' · '+(player.bests[park?'park'+hash(park.flat().join('')):n]||0)+' pts</p>'+btn('start',icon('start')+tr('Let’s swim!','À l’eau !')),{close:()=>{if(old==='over'||old==='pause')home();else hidePop()},start:()=>newRun(n,seed,goal,park)})
}
const labels=()=>({suit:tr('Suit','Tenue'),skin:tr('Skin','Peau'),cap:tr('Cap','Bonnet'),glass:tr('Goggles','Lunettes'),trail:tr('Trail','Sillage'),pet:tr('Pets','Animaux')});
function storePage(cat,id=player[cat]){
 let pet=cat==='pet',opts={skin:skins,suit:suits,cap:hats,glass:lenses,trail:trails,pet:petNames()}[cat],owned=cat==='skin'||!id||player.own.includes(cat+id)||(cat==='suit'&&id===1&&hasAward(0)),price=pet?40+id*20:id*10+5,using=id===player[cat];
 preview={...player,[cat]:id};
 let tablist=Object.keys(labels()).filter(k=>k!=='pet');
 let top=pet?'<h2>'+(id===0?evoNames()[evolve()]:petNames()[id])+'</h2><p>'+powers()[id]+'</p>':'<div class="categories">'+tablist.map(k=>btn('cat'+k,labels()[k],cat===k?'active':'')).join('')+'</div>';
 page('store','<header>'+closeBtn()+'<b>'+names()[pet?1:0]+'</b>'+balance()+'</header><div class="closet">'+top+
 '<div class="items">'+opts.map((name,i)=>'<button aria-label="'+(pet?name:labels()[cat]+' '+(i+1))+'" id="item'+i+'" class="'+(i===id?'active':'')+'">'+(pet?['🐬','🦦','🐋','🦫'][i]:'<em style="background:'+name+'"></em>')+'</button>').join('')+'</div>'+
 (cat==='trail'?'<div class="trail" style="color:'+opts[id]+'">✦ ● ✦ ● ✦</div>':'')+
 btn('buy',using?icon('check')+tr('Equipped','Équipé'):owned?tr('Equip','Équiper'):tr('Buy','Acheter')+' · '+icon('coin')+price)+
 '<p class="mini">'+tr('Earn coins by playing. No real money.','Gagne des pièces en jouant. Aucun argent réel.')+'</p></div>');
 opts.forEach((_,i)=>$('item'+i).onclick=()=>storePage(cat,i));
 if(!pet)for(let k of tablist)$('cat'+k).onclick=()=>storePage(k);
 bind({close:home,buy:()=>{
  if(using){home();return}
  if(!owned&&player.bank<price){toast(tr('Collect ','Gagne encore ')+(price-player.bank)+tr(' more coins!',' pièces !'));return}
  if(!owned){player.bank-=price;player.own.push(cat+id)}
  player[cat]=id;save();rewardFX();storePage(cat,id)
 }})
}
const parkText=()=>player.language?['Effacer','Pièce','Rampe','Bloc','Élan','Barre','Phoque','Secret','Gemme']:['Erase','Coin','Ramp','Block','Boost','Bar','Seal','Secret','Gem'];
const glyph=['·','🟡','🛝','🟥','🟢','🟦','🦭','🟣','💎'];
let brush=2,undo=[];
function builder(){
 let g=player.park;
 modal(closeBtn()+'<h2>'+names()[2]+'</h2><p class="mini">'+tr('Choose a tile, then tap the grid. Start at the bottom.','Choisis un objet et touche la grille. Départ en bas.')+'</p>'+
 '<div class="editor"><section><b>'+tr('FINISH','ARRIVÉE')+'</b><div id="grid">'+g.flat().map((v,i)=>'<button aria-label="'+(i+1)+' '+parkText()[v]+'" id="cell'+i+'">'+glyph[v]+'</button>').join('')+'</div><b>'+tr('START','DÉPART')+'</b></section>'+
 '<div id="palette">'+parkText().map((s,i)=>btn('tile'+i,glyph[i]+' '+s,brush===i?'active':'')).join('')+'</div></div>'+
 '<div class="tools">'+btn('undo',tr('Undo','Annuler'),'plain')+btn('clear',tr('Clear','Vider'),'plain')+btn('default',tr('Example','Exemple'),'plain')+'</div>'+btn('test',tr('Play my park','Jouer dans mon parc')),{close:hidePop,test:()=>brief(choice,1,0,g.map(r=>r.slice())),undo:()=>{if(undo.length){player.park=undo.pop();save();builder()}},clear:()=>{remember();player.park=g.map(()=>[0,0,0]);save();builder()},default:()=>{remember();player.park=defaultPark();save();builder()}},'build');
 function remember(){undo.push(player.park.map(r=>r.slice()));if(undo.length>32)undo.shift()}
 parkText().forEach((k,i)=>$('tile'+i).onclick=()=>{brush=i;$('palette').querySelectorAll('button').forEach((b,j)=>b.classList.toggle('active',i===j))});
 g.flat().forEach((v,i)=>$('cell'+i).onclick=()=>{
  let a=floor(i/3),b=i%3,row=g[a].slice();row[b]=brush;
  if(row.every(k=>k===3)){toast(tr('Keep one lane open','Garde une voie libre'));return}
  remember();g[a][b]=brush;$('cell'+i).textContent=glyph[brush];$('cell'+i).setAttribute('aria-label',(i+1)+' '+parkText()[brush]);save()
 })
}
function friends(){
 let code=player.last?shareCode(player.last):'';
 modal(closeBtn()+'<h2>'+names()[3]+'</h2><p>'+tr('Send a friend your code. They get the same course and a score to beat.','Envoie le code à un ami. Même parcours, un score à battre.')+'</p>'+
 (code?'<small>'+venues()[player.last.n]+' · '+player.last.score+' pts</small><input id="mine" readonly aria-label="Code" value="'+code+'">'+btn('copy',tr('Copy my code','Copier mon code'),'secondary'):'<p class="mission">'+tr('Finish a Canadian route to get your first code.','Termine un parcours canadien pour avoir un code.')+'</p>')+
 '<label for="theirs">'+tr('Friend’s code','Code reçu')+'</label><input id="theirs" autocomplete="off" maxlength="20" placeholder="AR…" autocapitalize="characters"><div id="err"></div>'+btn('accept',tr('Try challenge','Relever le défi')),{close:hidePop,copy:async()=>{
  try{await navigator.clipboard.writeText(code);toast(tr('Copied!','Copié !'))}catch{$('mine').select();toast(tr('Select and copy the code','Sélectionne et copie le code'))}
 },accept:()=>{
 let q=readCode($('theirs').value);if(!q){$('err').textContent=tr('Check the 13 characters.','Vérifie les 13 caractères.');return}
 choice=q.n;home();brief(q.n,q.seed,q.score)
 }})
}
function gameScreen(){
 page('race','<header>'+roundBtn('pause','pause',tr('Pause','Pause'))+'<section class="stats"><div><span id="life"></span><b id="score"></b><span id="wallet"></span></div><div class="progress"><i id="pct"></i></div></section><button class="round" id="sound"></button></header><div id="mission"></div><div id="counter"></div><div id="alert"></div><div id="strip">'+roundBtn('steerL','left',tr('Left','Gauche'))+btn('glide',tr('Glide','Glisser'),'glide')+roundBtn('steerR','right',tr('Right','Droite'))+'</div>');
 if([0,3,4].includes(run.event)){
  let jump=run.event===4;
  $('strip').insertAdjacentHTML('beforeend',btn('pulse',jump?tr('Jump','Sauter'):tr('Kick','Battre'),'glide'));
  if(run.event!==3)$('glide').hidden=true;
  if(!jump)$('ui').insertAdjacentHTML('beforeend','<div class="beat"><b id="beatMarker"></b></div>');
 }
 bind({pulse:eventAction,pause:pauseRun,steerL:()=>steer(-1),steerR:()=>steer(1),glide});soundControl();updateHud()
}
function put(k,s){if($(k)&&$(k).textContent!==s)$(k).textContent=s}
function updateHud(){
 let q=run,n=q.level;
 put('wallet','🪙 '+q.coins);put('score',(floor(2*q.z)+q.points)+' pts');
 put('life','♥'.repeat(q.hp)+(q.shield?' ◆':''));
 $('pct').style.transform='scaleX('+clamp(q.z/q.length)+')';
 let stats=[tr('Ramps','Rampes')+' '+min(3,q.mission)+'/3',q.chest?tr('Treasure!','Trésor !'):tr('Keys','Clés')+' '+q.mission+'/3',tr('Shark escape','Fuis le requin'),tr('Seals','Phoques')+' '+min(4,q.mission)+'/4',tr('Beat 60 s','Bats 60 s'),tr('Gates','Portes')+' '+min(5,q.mission)+'/5'];
 put('mission',(q.park?names()[2]:stats[n])+'  ·  '+floor(q.t)+' s'+(q.goal?'  ·  '+tr('Target ','Défi ')+q.goal:''));
 if(q.event!==undefined)put('mission',eventStatus(q));
 put('counter',q.intro>0?Math.ceil(q.intro):'');
 put('alert',q.intro>0?(q.event!==undefined?eventNames()[q.event]:tr('Swipe to steer','Glisse pour tourner')):q.warn||(q.alertTime>0?q.alert:q.fast>0?tr('Turbo!','Turbo !'):q.z<14?(q.event===0?tr('Kick on green','Bats sur le vert'):tr('Swipe to steer','Glisse pour tourner')):''));
 $('glide').classList.toggle('live',q.glide>0||Boolean(q.warn?.startsWith(tr('Tap','Touche'))));
}
function again(){let q=run;newRun(q.level,q.seed,q.goal,q.park,q.event)}
function pausePanel(){
 modal('<h2>Pause</h2><p>'+tr('Swipe to steer. Tap to glide.','Glisse pour tourner. Touche pour glisser.')+'</p>'+btn('resume',tr('Resume','Reprendre'))+btn('again',tr('Restart','Recommencer'),'secondary')+btn('leave',tr('Home','Accueil'),'plain'),{resume:unpause,again,leave:home})
}
function retryPanel(){
 modal('<h2>'+tr('One more chance?','Une autre chance ?')+'</h2><p>'+tr('Resume here with two hearts. Your coins stay with you.','Repars avec deux cœurs. Tu gardes tes pièces.')+'</p>'+btn('cont',tr('Continue','Continuer'))+btn('end',tr('Finish run','Terminer'),'plain'),{cont:()=>{
  if(run.event===4)run.z=max(run.z,run.t*1.1*run.speed);run.continued=true;run.hp=2;run.immune=3.2;run.dead=false;run.delay=0;unpause()
 },end:settle})
}
function results(){
 let r=run,passed=r.finish&&goalDone(r);
 if(r.event!==undefined)return eventResults(r,passed);
 let title=r.goal?(r.score>r.goal?tr('You beat it!','Défi réussi !'):tr('Try again!','Réessaie !')):r.finish?passed?tr('Mission complete!','Mission réussie !'):tr('Finish line!','Arrivée !'):tr('Good try!','Bien joué !');
 let target=r.goal?'<p>'+tr('Friend','Ami')+' · '+r.goal+' pts</p>':'';
 let next=r.finish&&!r.park&&r.level<5;
 modal('<small>'+(r.park?names()[2]:venues()[r.level])+'</small><h2>'+title+'</h2>'+starRow(r.stars)+
 '<div class="scoreline"><span>'+r.score+' pts</span><span>'+r.t.toFixed(1)+' s</span><span>'+icon('coin')+' +'+r.payout+'</span></div><p>+'+r.xp+' XP</p>'+target+
 '<p class="record">'+(r.record?tr('New best!','Nouveau record !'):tr('Best','Record')+' · '+player.bests[r.bestKey])+'</p>'+
 (!passed&&!r.park?'<p class="mini">'+missions()[r.level]+'</p>':'')+
 '<p class="coach">'+tr('Coach · ','Conseil · ')+coaching()[r.level]+'</p>'+
 (next?btn('advance',tr('Next route','Parcours suivant')):'')+btn('again',tr('Play again','Rejouer'),next?'secondary':'go')+
 '<div class="tools">'+btn('exit',tr('Home','Accueil'),'plain')+btn('share',r.park?tr('Edit park','Modifier'):names()[3],'plain')+'</div>',{
  again,advance:()=>{choice++;player.level=choice;save();home();brief(choice)},exit:home,share:()=>{home();if(r.park)builder();else friends()}
 });
 setTimeout(()=>{if(screenName==='over'&&r===run)talk(11+r.level,true)},1770)
}
if(typeof explore==='function')explore();else home();requestAnimationFrame(loop);

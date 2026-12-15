'use strict';
// Only the parent app reads the authorized season report. Never store the grades or the family token.
let swimPort=null, poolData=null, poolState="connecting", news="";
const poolXP=()=>poolData?.xp||0;
const totalXP=()=>club.xp+poolXP();
const rewards=()=>tr(['Coral suit','Golden dolphin','Swim boost','Crystal Bay','Crown'],['Tenue corail','Dauphin doré','Nage rapide','Baie de cristal','Couronne']);
function refreshPoolHud(){
 if(screenName==='world'&&$('profile'))put('profile','Lv '+ranking().lvl);
 if(screenName==='world'&&$('poolMarks'))school(false);
 if(screenName==='world'&&news&&$('pop').hidden){
  toast(news);rewardFX();news='';
 }
}
function receivePool(data){
 if(!data || typeof data.status!=='string')return;
 if(data.status==='open'){
  if(screenName==='world'&&$('pop').hidden)school();
  else if($('poolMarks'))hidePop();
  else toast(tr('Open scores in the plaza','Voir les résultats sur la place'));
  return
 }
 if(data.status==='live'){
  if(!Number.isSafeInteger(data.xp)||data.xp<0||!Array.isArray(data.rows)||!Array.isArray(data.badges))return;
  const previous=poolXP(), old=poolData;
  poolData=data;
  if(data.xp>previous){
   const n=data.xp-previous;
   news=old?tr('Coach update','Note du moniteur')+' · +'+n+' XP':tr('Pool training','Cours de natation')+' · '+data.xp+' XP';
  }else if(old&&data.xp<previous)news=tr('Pool scores updated','Notes mises à jour');
  if(!data.badges[0] && player.suit===1 && !player.own.includes('suit1')){
    player.suit=0;save()
  }
 }else if(data.status!=='offline'){poolData=null;news=''}
 poolState=data.status;
 refreshPoolHud()
}
function attachPool(e){
 if(window.parent===window || e.source!==window.parent || e.data!=='rush-connect-v1'||swimPort||!e.ports[0])return;
 if(e.origin!==location.origin && !(location.protocol==='file:'&&['null','file://'].includes(e.origin)))return;
 swimPort=e.ports[0];swimPort.onmessage=event=>receivePool(event.data);
}
window.addEventListener('message',attachPool);
function school(refresh=true){
 clearStick();
 if(refresh&&swimPort)swimPort.postMessage('refresh');
 const d=poolData;
 const state=({live:tr('From your swim lessons','Tes cours de natation'),practice:tr('Practice mode · No swimmer linked','Mode entraînement · Aucun nageur lié'),connecting:tr('Checking your pool scores…','Recherche des résultats…'),offline:tr('Offline · Retrying automatically','Hors ligne · Nouvelle tentative automatique'),denied:tr('Reopen from your family account','Rouvre depuis ton compte familial')})[poolState];
 const rules=tr(['Front crawl arms 4/5','Breath control 4/5','Kicking 4/5','5 skills graded','10 skills graded'],['Crawl 4/5','Respiration 4/5','Battements 4/5','5 compétences notées','10 compétences notées']);
 // the same skill names the coach grades in the app
 if(d&&Array.isArray(d.names))d.names.slice(0,3).forEach((n,i)=>{if(typeof n==='string'&&n)rules[i]=n.slice(0,40)+' 4/5'});
 const top=d?'<p class="mission">'+tr('Pool','Cours')+' '+poolXP()+' XP　+　'+tr('Game','Jeu')+' '+club.xp+' XP<br><b>'+totalXP()+' XP · Lv '+ranking().lvl+'</b></p>':'';
 const badges=d?'<div class="medalGrid">'+rewards().map((v,i)=>'<div class="loot">'+(d.badges[i]?'🏅':'🔒')+' '+v+'<small style="display:block">'+rules[i]+'</small></div>').join('')+'</div>':'';
 let scroll=$('poolMarks')?.closest('article')?.scrollTop||0;
 modal(closeBtn()+'<small>KICKADEMY</small><h2>'+tr('Swim school','Club de natation')+'</h2><p>'+state+'</p>'+top+
 (d?'<p class="mini">'+tr('Each grade point earns 10 XP. Your quiz leaderboard stays separate.','Chaque point vaut 10 XP. Classement du quiz séparé.')+'</p>':'')+
 '<div id="poolMarks"></div>'+badges+(hasAward(3)?btn('visit',tr('Visit Crystal Bay','Baie de cristal')):'')+
 btn('train',tr('Swim Academy','Académie'),'secondary')+btn('more',tr('Adventures','Aventures'),'plain'),
 {close:hidePop,visit:()=>warp(bonusIsle),train:academy,more:adventures});
 let box=$('poolMarks');
 if(d&&!d.rows.length)box.textContent=tr('Your next coach grade will appear here.','Ta prochaine note apparaîtra ici.');
 if(d){
  let page=0;
  const draw=()=>{
   for(const row of d.rows.slice(page,page+8)){
    const line=document.createElement('div'),name=document.createElement('b'),info=document.createElement('small');
    line.className='loot';name.textContent=row.label+' · '+row.grade+'/5';
    info.textContent=(row.date?row.date+' · ':'')+'+'+row.grade*10+' XP';
    info.style.display='block';line.append(name,info);box.appendChild(line)
   }
   page+=8;
   if(page<d.rows.length){const b=document.createElement('button');b.textContent=tr('Show more','Voir plus');b.onclick=()=>{b.remove();draw()};box.appendChild(b)}
  };draw();
 }
 box.closest('article').scrollTop=scroll
}

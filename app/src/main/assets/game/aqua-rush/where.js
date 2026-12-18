'use strict';
// Tells the academy app where the player is in the game (an island, a match, a race…), so the
// admin's activity report can show where kids spend their time. Only a place name is sent.
(()=>{
 let last='';
 const near=(o,pad)=>o&&typeof isle!=='undefined'&&Math.hypot(isle.x-o.x,isle.z-o.z)<o.r+pad;
 const names=['Toronto','Muskoka','Pacific','Arctic','Aurora','Niagara'];
 function whereNow(){
  const s=typeof screenName==='string'?screenName:'';
  if(s==='world'){
   if(typeof plaza!=='undefined'&&near(plaza,3))return typeof gamesList!=='undefined'?'Soccer plaza':'Pool plaza';
   if(typeof cay!=='undefined'&&near(cay,3))return 'My island';
   if(typeof bonusIsle!=='undefined'&&near(bonusIsle,3))return 'Crystal Bay';
   if(typeof hubs!=='undefined')for(const h of hubs)if(near(h,3))return 'Island: '+names[h.n];
   return isle&&isle.swim?'Swimming between islands':'Bridges and paths';
  }
  if(s==='field'&&typeof match!=='undefined'&&match&&typeof gamesList!=='undefined')return 'Match: '+(gamesList[match.n]?.[0]||'Free match');
  if(['race','pause','over','ready'].includes(s))return 'Race';
  if(s==='practice')return 'Training';
  if(s==='store')return 'Shop';
  return s?s.charAt(0).toUpperCase()+s.slice(1):'Menu';
 }
 setInterval(()=>{
  const out=typeof port!=='undefined'&&port?port:typeof swimPort!=='undefined'&&swimPort?swimPort:null;
  if(!out||document.hidden)return;
  let w;try{w=String(whereNow()).slice(0,40)}catch{w='Menu'}
  if(w!==last){last=w;try{out.postMessage({type:'where',place:w})}catch{}}
 },2000);
})();

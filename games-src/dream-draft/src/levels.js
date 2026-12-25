// The road to the Moon Cup: ten teams, ten levels each. A level is a short story made of steps; every team bends the rules its own way.
// steps: attack scenes (space crowd giant far wing cross corner steal decoy trap), defence scenes (d-run d-tank d-cross d-pass d-dance),
// and what the child does alone (shoot chip free rush save).
export const TALE={ a:['The gap',['space','shoot']],b:['Traffic jam',['crowd','shoot']],c:['The giant',['giant','shoot']],d:['Long shot',['far','shoot']],
 e:['Down the wing',['wing','cross']],f:['Corner kick',['corner']],g:['Win it back',['steal','crowd','shoot']],h:['Counter attack',['d-cross','space','rush']],
 i:['Stop him!',['d-run','save']],j:['Here comes Tank',['d-tank','save']],k:['Chip the keeper',['steal','chip']],l:['Free kick',['free']],
 m:['Two shadows',['decoy','shoot']],n:['Last 20 seconds',['crowd','giant','shoot'],'clock'],o:['One on one',['space','rush']],p:['Hold the lead',['d-run','d-cross','save']],
 q:['Read the pass',['d-pass','space','shoot']],r:['The dancer',['d-dance','save']],s:['It’s a trap!',['trap','shoot']],t:['Side to side',['crowd','wing','cross']],
 u:['Three saves',['save','save','save']],v:['Team goal',['space','crowd','giant','shoot']],w:['Turn it around',['d-tank','far','shoot']],x:['The beautiful one',['steal','corner']],
 y:['Storm at the back',['d-pass','d-tank','save']],z:['Everything',['d-dance','space','decoy','shoot']] };
const G=(a,b)=>[a,b];
// place: which stadium. kit: their shirt. gk: the keeper's gifts (v speed, r reaction, reach) and the one weak spot; rule: what this team does to every level
export const WORLDS=[
 {id:'pals',name:'Park Pals',place:0,kit:{a:'#e2263c',b:'#ffffff',shorts:'#ffffff',socks:'#e2263c',style:'half'},path:'abicfdogeB',boss:{name:'Sleepy Sid',tip:'He wakes up late. Shoot at the corners!',q:{r:.34,v:2.4,reach:.8,nap:1}}},
 {id:'bees',name:'Busy Bees',place:1,kit:{a:'#ffcf1f',b:'#151515',shorts:'#151515',socks:'#ffcf1f',style:'hoops',ink:'#151515',outline:'#ffffff'},path:'kgbjlqmhnB',boss:{name:'Buzz',tip:'He never stands still. Wait until he is on one side.',q:{r:.16,v:2.4,reach:.8,sway:2.1}}},
 {id:'wall',name:'The Wall',place:0,kit:{a:'#7a8496',b:'#ffffff',shorts:'#39424f',socks:'#7a8496',style:'plain'},path:'tmucxdrlvB',boss:{name:'Octo',tip:'His arms are very long. Shoot low!',q:{r:.16,v:3,reach:1.45,low:.42}}},
 {id:'bears',name:'Snow Bears',place:2,kit:{a:'#ffffff',b:'#19a3d6',shorts:'#19a3d6',socks:'#ffffff',style:'stripes',ink:'#16305c',outline:'#ffffff'},rule:'snow',path:'hjfwapkbnB',boss:{name:'Big Berg',tip:'He fills the goal. Can he get down?',q:{r:.2,v:2.8,reach:1.35,low:.36,size:1.62}}},
 {id:'foxes',name:'Sly Foxes',place:3,kit:{a:'#ff7a1a',b:'#1b1f3a',shorts:'#1b1f3a',socks:'#ff7a1a',style:'chev'},path:'sqmitoylgB',boss:{name:'Copy Cat',tip:'He follows your finger. Trick him!',q:{r:.1,v:3.1,reach:.95,follow:1}}},
 {id:'cats',name:'Night Cats',place:1,kit:{a:'#16181d',b:'#b6ff2e',shorts:'#16181d',socks:'#b6ff2e',style:'fade'},rule:'memo',path:'brseuchdvB',boss:{name:'The Flea',tip:'Small and quick. Can he jump?',q:{r:.08,v:4.2,reach:.85,high:.34,size:.72}}},
 {id:'giants',name:'Thunder Giants',place:0,kit:{a:'#7b2ff7',b:'#ffffff',shorts:'#2b1160',socks:'#ffffff',style:'bolt'},rule:'big',path:'cjwfymnktB',boss:{name:'Rumble',tip:'He runs out at you. Shoot high over him!',q:{r:.14,v:3.3,reach:1.25,high:.4,size:1.4,out:3.2}}},
 {id:'crabs',name:'Beach Crabs',place:3,kit:{a:'#ff5d73',b:'#ffe9c9',shorts:'#ffe9c9',socks:'#ff5d73',style:'sash'},rule:'ball',path:'exilqgposB',boss:{name:'Captain Claw',tip:'He walks sideways, fast. Wait for it!',q:{r:.12,v:3.4,reach:1,sway:3}}},
 {id:'robots',name:'The Robots',place:4,kit:{a:'#19c2d8',b:'#10163a',shorts:'#10163a',socks:'#19c2d8',style:'bolt'},rule:'clock',path:'nqumtydhvB',boss:{name:'KX-9',tip:'He copies you, and he is fast. Change your mind late!',q:{r:.06,v:3.8,reach:1.05,follow:1.7}}},
 {id:'moon',name:'Moon United',place:5,kit:{a:'#f4f7fb',b:'#7b4dff',shorts:'#7b4dff',socks:'#f4f7fb',style:'sash',ink:'#2b1160',outline:'#ffffff'},rule:'moon',path:'kxcwfplszB',boss:{name:'The Comet',tip:'Low, high, wait. You know it all now.',q:{r:.08,v:3.7,reach:1.15,mix:1}}}];
export const COUNT=WORLDS.length*10;
export function level(n){ const w=Math.floor((n-1)/10),i=(n-1)%10,W=WORLDS[w],c=W.path[i],k=Math.min(1,(n-1)/85),tw=new Set(W.rule&&i!==0||W.rule==='snow'||W.rule==='moon'?[W.rule]:[]);
 if(c==='B')return {n,w,i,k,boss:W.boss,title:W.boss.name,steps:[['space','crowd','giant','decoy','trap'][w%5],'shoot','shoot','shoot'],tw,gk:W.boss.q,mir:w%2};
 const t=TALE[c];if(t[2])tw.add(t[2]);return {n,w,i,k,title:t[0],steps:t[1],tw,gk:keeper(k),mir:(n*7)%3===0} }
export const keeper=k=>({r:.30-.18*k,v:1.7+2*k,reach:.72+.36*k,sway:1+.7*k});
// the match of the day: the same for every child that day
export function daily(day){ let s=0;for(const c of day)s=(s*31+c.charCodeAt(0))>>>0;const r=()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296},w=r()*WORLDS.length|0,keys='bcdefghjkmnopqrstvwxz',t=TALE[keys[r()*keys.length|0]],R=['memo','big','ball','clock','moon'],tw=new Set([R[r()*R.length|0]]);if(WORLDS[w].rule==='snow')tw.add('snow');if(t[2])tw.add(t[2]);
 return {n:0,day,w,i:0,k:.45,title:t[0],steps:t[1],tw,gk:keeper(.5),mir:r()<.5} }
export const RULE={snow:'Snow!',memo:'Remember the cards!',big:'Everybody is huge!',ball:'Giant ball!',clock:'Be quick!',moon:'No gravity!'};

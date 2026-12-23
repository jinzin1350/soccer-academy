// The four players a child can be. The choice is kept once per child and used by every 3D game.
export const HEROES=[
 {id:'kian',name:'Kian',role:'Finisher',look:{head:'kian',skin:'#e3ae85',hair:'short',hairColor:'#2b1b12',iris:'#5a3518',girl:0}},
 {id:'zuri',name:'Zuri',role:'Rocket',look:{head:'zuri',skin:'#6a3d25',hair:'puffs',hairColor:'#15100e',iris:'#3f2412',girl:1}},
 {id:'mika',name:'Mika',role:'Wizard',look:{head:'mika',skin:'#eebf96',hair:'side',hairColor:'#17130f',iris:'#3a2414',girl:0}},
 {id:'ruby',name:'Ruby',role:'Playmaker',look:{head:'ruby',skin:'#f5cdb0',hair:'tail',hairColor:'#a8481c',iris:'#3f7d4a',girl:1,freckles:1}}];
let mem=null; const who=()=>{try{return localStorage.getItem('kickademy.player')||'me'}catch{return 'me'}},key=()=>'kickademy.hero.'+who();
// How good the player is: the app leaves the child's growth here. Skills run from 2 to 8, and the coach's grades can add 2.
const BASE={kian:{shot:5,dribble:3,pass:2,speed:3},zuri:{shot:3,dribble:3,pass:2,speed:5},mika:{shot:2,dribble:5,pass:3,speed:3},ruby:{shot:3,dribble:2,pass:5,speed:3}};
export const growth=()=>{try{const g=JSON.parse(localStorage.getItem('kickademy.growth.'+who())||'null');return g&&typeof g==='object'&&g.heroes?g:null}catch{return null}};
export function skills(first){ const id=heroId(first),g=growth(),out={level:g&&Number.isFinite(g.level)?g.level:1}; for(const k in BASE.kian){const v=g&&g.heroes[id]&&g.heroes[id].skills?+g.heroes[id].skills[k]:NaN,c=g&&g.coach?+g.coach[k]:0;out[k]=Math.min(10,Math.max(1,Number.isFinite(v)?v:BASE[id][k])+(c>0?Math.min(2,c):0))} return out }
// the same, as how far above (or a touch below) an ordinary player: 0 is ordinary, 1 is the very best
export function powers(first){const s=skills(first),f=v=>Math.max(-.15,Math.min(1,(v-3)/7));return {shot:f(s.shot),dribble:f(s.dribble),pass:f(s.pass),speed:f(s.speed),level:s.level}}
export const heroId=(first='kian')=>{let v=mem;try{v=localStorage.getItem(key())||mem}catch{}return HEROES.some(h=>h.id===v)?v:first};
export const pickHero=id=>{if(!HEROES.some(h=>h.id===id))return;mem=id;try{localStorage.setItem(key(),id);localStorage.setItem('kickademy.heroNew.'+who(),'1')}catch{}};
export const hero=first=>{const id=heroId(first);return HEROES.find(h=>h.id===id)};
const CSS='.heroes{display:grid;grid-template-columns:repeat(4,1fr);gap:7px}.heroes button{padding:0 0 6px;border:3px solid transparent;border-radius:16px;overflow:hidden;background:#ffffff1c;color:#fff;font:400 15px/1.15 "Lilita One","Lilita",sans-serif;min-height:0;height:auto;width:auto;display:block;text-align:center;touch-action:manipulation;box-shadow:none}.heroes img{display:block;width:100%;height:auto;aspect-ratio:1;object-fit:cover;margin-bottom:4px}.heroes small{display:block;font:700 11px/1.1 Nunito,sans-serif;opacity:.85}.heroes button[aria-pressed=true]{border-color:#ffd23f;background:#ffd23f;color:#1b1f3a}@media(max-height:480px){.heroes{gap:6px}.heroes img{aspect-ratio:1.25;object-position:50% 30%}.heroes button{font-size:13px;padding-bottom:4px}.heroes small{display:none}}';
export function heroPicker(first,base='../street-3v3/'){ if(!document.getElementById('heroCss')){const s=document.createElement('style');s.id='heroCss';s.textContent=CSS;document.head.append(s)} const on=heroId(first);
 return `<div class="heroes" role="group" aria-label="Choose your player">${HEROES.map(h=>`<button type="button" data-hero="${h.id}" aria-pressed="${h.id===on}"><img src="${base}hero-${h.id}.webp" alt="" width="160" height="160">${h.name}<small>${h.role}</small></button>`).join('')}</div>` }

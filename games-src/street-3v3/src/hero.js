// The four players a child can be. The choice is kept once per child and used by every 3D game.
export const HEROES=[
 {id:'kian',name:'Kian',role:'Finisher',look:{head:'kian',skin:'#e3ae85',hair:'short',hairColor:'#2b1b12',iris:'#5a3518',girl:0}},
 {id:'zuri',name:'Zuri',role:'Rocket',look:{head:'zuri',skin:'#6a3d25',hair:'puffs',hairColor:'#15100e',iris:'#3f2412',girl:1}},
 {id:'mika',name:'Mika',role:'Wizard',look:{head:'mika',skin:'#eebf96',hair:'side',hairColor:'#17130f',iris:'#3a2414',girl:0}},
 {id:'ruby',name:'Ruby',role:'Playmaker',look:{head:'ruby',skin:'#f5cdb0',hair:'tail',hairColor:'#a8481c',iris:'#3f7d4a',girl:1,freckles:1}}];
let mem=null; const key=()=>{let who='me';try{who=localStorage.getItem('kickademy.player')||'me'}catch{}return 'kickademy.hero.'+who};
export const heroId=(first='kian')=>{let v=mem;try{v=localStorage.getItem(key())||mem}catch{}return HEROES.some(h=>h.id===v)?v:first};
export const pickHero=id=>{if(!HEROES.some(h=>h.id===id))return;mem=id;try{localStorage.setItem(key(),id)}catch{}};
export const hero=first=>{const id=heroId(first);return HEROES.find(h=>h.id===id)};
const CSS='.heroes{display:grid;grid-template-columns:repeat(4,1fr);gap:7px}.heroes button{padding:0 0 6px;border:3px solid transparent;border-radius:16px;overflow:hidden;background:#ffffff1c;color:#fff;font:400 15px/1.15 "Lilita One","Lilita",sans-serif;min-height:0;height:auto;width:auto;display:block;text-align:center;touch-action:manipulation;box-shadow:none}.heroes img{display:block;width:100%;height:auto;aspect-ratio:1;object-fit:cover;margin-bottom:4px}.heroes small{display:block;font:700 11px/1.1 Nunito,sans-serif;opacity:.85}.heroes button[aria-pressed=true]{border-color:#ffd23f;background:#ffd23f;color:#1b1f3a}@media(max-height:480px){.heroes{gap:6px}.heroes img{aspect-ratio:1.25;object-position:50% 30%}.heroes button{font-size:13px;padding-bottom:4px}.heroes small{display:none}}';
export function heroPicker(first,base='../street-3v3/'){ if(!document.getElementById('heroCss')){const s=document.createElement('style');s.id='heroCss';s.textContent=CSS;document.head.append(s)} const on=heroId(first);
 return `<div class="heroes" role="group" aria-label="Choose your player">${HEROES.map(h=>`<button type="button" data-hero="${h.id}" aria-pressed="${h.id===on}"><img src="${base}hero-${h.id}.webp" alt="" width="160" height="160">${h.name}<small>${h.role}</small></button>`).join('')}</div>` }

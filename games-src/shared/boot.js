// Loads the player model first, and keeps any message from the app until the game is ready for it.
import {loadPlayer} from './player.js';
export function boot(start){ const kept=[],hold=e=>{if(e.ports&&e.ports[0])kept.push(e)}; window.addEventListener('message',hold);
 return Promise.all([fetch('../street-3v3/people.bin?v=1').then(r=>{if(!r.ok)throw Error('model');return r.arrayBuffer()}),document.fonts?document.fonts.load('400 40px "Lilita"').catch(()=>0):0]).then(async([b])=>{ await loadPlayer(b); await start(); window.removeEventListener('message',hold); for(const e of kept)window.dispatchEvent(new MessageEvent('message',{data:e.data,origin:e.origin,source:e.source,ports:[...e.ports]})) }) }

import {boot} from '../../shared/boot.js';
boot(()=>import('./main.js')).catch(()=>{document.querySelector('#hub').textContent='The game could not load. Check the connection and open it again.'});

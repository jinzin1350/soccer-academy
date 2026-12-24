// Eleven a side on a full stadium pitch. Imported first, so everything else is measured from it.
import {setCourt,setGoal,setSide} from '../../street-3v3/src/sim.js';
setCourt(17,26); setGoal(2.6,2.15); setSide(11,Array.from({length:10},()=>[0,0]));

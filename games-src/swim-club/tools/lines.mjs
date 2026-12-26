import {GAMES} from '../src/games.js'; import {FAULTS,REPORT,GOOD} from '../src/tech.js'; const o=new Set;const a=t=>t&&o.add(t);
for(const g of Object.values(GAMES))for(const l of g.levels){a(l.coach);a(l.learn)} for(const s of Object.values(FAULTS))for(const f of Object.values(s))a(f.fix); for(const s of Object.values(REPORT))for(const f of Object.values(s))a(f[1]); Object.values(GOOD).forEach(a);
for(const t of process.argv.slice(2))a(t); console.log(JSON.stringify([...o]))

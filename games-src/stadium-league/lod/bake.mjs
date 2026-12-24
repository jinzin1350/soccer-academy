// Lighter shapes for players seen from far away: the same points, fewer triangles. Writes public/lod.bin and src/lod.json
import {MeshoptSimplifier as M} from 'meshoptimizer'; import fs from 'fs'; await M.ready;
const D='/home/claude/street/',meta=JSON.parse(fs.readFileSync(D+'src/player-meta.json')),raw=fs.readFileSync(D+'public/player.bin'),buf=raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.length),H=meta.heads,out=[],map={};let at=0;
const pos=(o,n)=>{const p=new Int16Array(buf,o,n*3),f=new Float32Array(n*3);for(let i=0;i<f.length;i++)f[i]=p[i]/20000;return f};
const put=(name,idx,P,target,err,flags=[])=>{const [r,e]=M.simplify(new Uint32Array(idx),P,3,target*3,err,flags);const u=new Uint16Array(r);map[name]=[at,u.length];out.push(Buffer.from(u.buffer));at+=u.byteLength;if(at%4){out.push(Buffer.alloc(2));at+=2}console.log(name,idx.length/3,'->',u.length/3,'err',e.toFixed(4))};
{const m=meta.meshes.mid;put('mid',new Uint16Array(buf,m.idx,m.t*3),pos(m.pos,m.n),2600,.02)}
{const m=meta.meshes.low;put('low',new Uint16Array(buf,m.idx,m.t*3),pos(m.pos,m.n),1000,.03)}
put('head',new Uint16Array(buf,H.lo,H.tl*3),pos(H.pos.kian,H.n),1500,.02);
put('headS',new Uint16Array(buf,H.lo,H.tl*3),pos(H.pos.kian,H.n),260,.2);
for(const [n,m] of Object.entries(meta.meshes))if(n.startsWith('hair_')){const a=new Uint16Array(buf,m.idx,m.t*3);const P=pos(m.pos,m.n);put(n,a,P,1700,.06);}
fs.writeFileSync('/home/claude/league/public/lod.bin',Buffer.concat(out));fs.writeFileSync('/home/claude/league/src/lod.json',JSON.stringify(map));console.log(at,'bytes');

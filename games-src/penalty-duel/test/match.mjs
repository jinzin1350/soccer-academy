import assert from 'node:assert/strict';
import {duel,score,legal} from '../src/match.js';
import {pose} from '../src/dive.js';
const goal={result:'Goal'},miss={result:'Save'};
assert.equal(score([goal,miss,goal,miss,goal,miss]).winner,0);
assert.equal(score(Array(11).fill(goal)).winner,-1);
assert.equal(score([...Array(11).fill(goal),miss]).winner,0);
assert(!legal([NaN,1,0,1],true));assert(!legal([2.88,14],false));
const dist=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
let frames=0,results={};
for(const side of [-1,0,1])for(const y of [.28,1.08,2.08])for(let style=0;style<3;style++){
 const kick=[side*2.95,y,style,1],block=[side*2.88,y];
 for(let i=-90;i<=180;i++){
  const p=pose(i*.01,block,kick);
  for(const {hip,knee,foot} of p.legs){
   assert(Math.abs(dist(hip,knee)-.42)<1e-6);
   assert(Math.abs(dist(knee,foot)-.40)<1e-6);
   assert(foot[1]>=.069&&knee[1]>.075);
  }
  for(const {shoulder,elbow,palm} of p.arms){
   assert(Math.abs(dist(shoulder,elbow)-.30)<1e-6);
   assert(Math.abs(dist(elbow,palm)-.334)<1e-6);
   assert(shoulder[1]>.075&&elbow[1]>.058&&palm[1]>.08)
  }
  frames++;
 }
 for(const x of [-3.64,-2.77,-.19,0,1.5,2.96,3.63])for(const h of [.24,1.16,2.14,2.58]){
  const a=[x,h,style,-1];
  const v=duel(a,block,367893,true);
  assert.equal(v.result,duel(a,block,367893).result);
  results[v.result]=(results[v.result]||0)+1;
  assert(v.frames.flat().every(Number.isFinite))
 }
}
assert(results.Goal&&results.Save&&results.Woodwork&&results.Over);
console.log('PASS keeper pose samples',frames,'shot outcomes',results);

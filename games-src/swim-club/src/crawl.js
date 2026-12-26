// The freestyle arm, built from measurements of real racing swimmers, not from the bench recording.
// Measured at 200 m race pace, ten international swimmers (Figueiredo et al., ISBS 2011): elbow about 149° at the entry, 100° when the hand is under the shoulder, 142° at the end of the push;
// wrist 0.57 m deep, elbow 0.36 m, fingers 0.72 m, elbow 0.33 m out to the side. Shoulders roll about 100° from side to side, hips 37-50° (Andersen et al. 2020).
import * as T from 'three'; import {pid} from './body.js'; const V=T.Vector3,Q=T.Quaternion,{PI,cos,sin,min,max,exp}=Math;
// a = 0 the hand goes in. Directions seen from the water, not from the body: out to the side, up, forward.
// The order and the shapes were checked frame by frame against film of a professional swimmer from the front, from above and from the side.
//    a    upper arm            forearm              hand                 palm looks to      reach  lift: the shoulder blade comes up and back
const K=[
 [.00,[ .12, .06,1.00],[-.04,-.32, .95],[-.03,-.36, .93],[ .00,-.93,-.36],.80, .10],
 [.08,[ .05,-.02,1.00],[-.02,-.16, .99],[-.02,-.14, .99],[ .00,-.99,-.14],.95,-.10],
 [.20,[ .02,-.06,1.00],[ .00,-.16, .98],[ .00,-.16, .98],[ .00,-.98,-.16],1.0,-.14],
 [.38,[ .04,-.10,1.00],[ .01,-.24, .97],[ .01,-.32, .94],[ .00,-.94,-.32],1.0,-.14],
 [.445,[ .26,-.20, .95],[ .02,-.74, .67],[ .02,-.88, .47],[ .00,-.47,-.88],.85,-.10],
 [.495,[ .55,-.36, .75],[-.10,-.98, .16],[-.08,-.99, .04],[ .00,-.04,-1.0],.60,-.04],
 [.545,[ .74,-.56, .14],[-.32,-.92,-.20],[-.26,-.96, .02],[ .00, .02,-1.0],.36, .00],
 [.60,[ .64,-.48,-.56],[-.26,-.78,-.56],[-.18,-.95,-.24],[-.05, .24,-.97],.18, .06],
 [.655,[ .42,-.24,-.86],[-.06,-.46,-.88],[-.02,-.74,-.67],[-.10, .67,-.74],.05, .14],
 [.715,[ .32, .20,-.92],[ .02,-.36,-.93],[ .02,-.40,-.91],[-.78, .60,-.18],.00, .28],
 [.77,[ .38, .54,-.75],[ .10,-.42,-.90],[ .08,-.44,-.89],[-.74, .66,-.10],.02, .40],
 [.82,[ .44, .80,-.42],[ .22,-.46,-.86],[ .18,-.50,-.84],[-.66, .66,-.32],.08, .44],
 [.87,[ .44, .90, .06],[ .42,-.62,-.62],[ .34,-.74,-.56],[-.50, .26,-.80],.18, .40],
 [.91,[ .42, .82, .40],[ .36,-.86, .24],[ .28,-.94, .10],[-.24,-.04,-.97],.34, .32],
 [.955,[ .28, .48, .84],[ .10,-.62, .78],[ .06,-.72, .68],[ .00,-.68,-.73],.60, .22]];
const N=120,TB=[];{ const M=[];for(let i=0;i<N;i++){const a=i/N;let k=K.length-1;while(K[k][0]>a)k--;const A=K[k],B=K[(k+1)%K.length],u=(a-A[0])/(((B[0]-A[0])+1)%1),r=[];for(let j=1;j<5;j++)for(let c=0;c<3;c++)r.push(A[j][c]+(B[j][c]-A[j][c])*u);r.push(A[5]+(B[5]-A[5])*u,A[6]+(B[6]-A[6])*u);M.push(r)} const s=2.0;for(let i=0;i<N;i++){const r=new Array(14).fill(0);let w=0;for(let d=-8;d<=8;d++){const e=exp(-d*d/2/s/s);w+=e;const m=M[(i+d+N)%N];for(let j=0;j<14;j++)r[j]+=m[j]*e}TB.push(r.map(x=>x/w))} }
const row=new Array(14),at=a=>{const x=(((a%1)+1)%1)*N,i=Math.floor(x)%N,j=(i+1)%N,u=x-Math.floor(x);for(let k=0;k<14;k++)row[k]=TB[i][k]*(1-u)+TB[j][k]*u;return row};
export const reach=a=>at(a)[12],lift=a=>at(a)[13];
let RX=null;export const setRest=r=>{RX=r}; // rest directions of the arm, the way the elbow bends and the way the palm looks
const m4=new T.Matrix4,x=new V,y=new V,z=new V,frame=(o,d,f)=>{y.copy(d).normalize();z.copy(f).addScaledVector(y,-f.dot(y)).normalize();x.crossVectors(y,z);return o.setFromRotationMatrix(m4.makeBasis(x,y,z))},qa=new Q,qb=new Q,u=new V,f=new V,h=new V,p=new V,b=new V;
const turn=(o,d0,f0,d,g)=>{frame(qb,d0,f0).invert();frame(qa,d,g);return o.copy(qa).multiply(qb)};
export function arm(P,s,a){ const r=at(a),S=s==='L'?1:-1,R=RX[s];u.set(r[0]*S,r[1],r[2]).normalize();f.set(r[3]*S,r[4],r[5]).normalize();h.set(r[6]*S,r[7],r[8]).normalize();p.set(r[9]*S,r[10],r[11]).normalize();b.copy(f).sub(u);
 turn(P[pid('arm'+s)],R.up,R.bend,u,b);turn(P[pid('fore'+s)],R.fore,R.bend,f,b.copy(f).sub(u));turn(P[pid('hand'+s)],R.hand,R.palm,h,p) }

// the same joints for the other strokes: r = [upper, fore, hand, palm, crease, reach, lift], side = which way 'out' is
const cr=new V;export function aimArm(P,s,side,r){ const R=RX[s];u.set(r[0]*side,r[1],r[2]).normalize();f.set(r[3]*side,r[4],r[5]).normalize();h.set(r[6]*side,r[7],r[8]).normalize();p.set(r[9]*side,r[10],r[11]).normalize();cr.set(r[12]*side,r[13],r[14]);b.copy(f).sub(u).addScaledVector(cr,.22);
 const k=b.clone();turn(P[pid('arm'+s)],R.up,R.bend,u,k);turn(P[pid('fore'+s)],R.fore,R.bend,f,k);turn(P[pid('hand'+s)],R.hand,R.palm,h,p) }

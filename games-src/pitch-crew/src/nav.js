// The way on foot from one place to another: a coarse map of the city, searched once in a while.
import {BOX,POST,BOUND} from './town.js'; const Q=.9,{floor,ceil,abs,hypot,max,min}=Math; let N=null;
function build(){ const w=ceil((BOUND.x1-BOUND.x0)/Q),d=ceil((BOUND.z1-BOUND.z0)/Q),m=new Uint8Array(w*d),fill=(x,z,hx,hz)=>{for(let i=max(0,floor((x-hx-BOUND.x0)/Q));i<=min(w-1,floor((x+hx-BOUND.x0)/Q));i++)for(let j=max(0,floor((z-hz-BOUND.z0)/Q));j<=min(d-1,floor((z+hz-BOUND.z0)/Q));j++)m[j*w+i]=1};
 for(const b of BOX)if(b[4]>=.3&&b.length<6)fill(b[0],b[1],b[2]+.35,b[3]+.35);for(const p of POST)fill(p[0],p[1],p[2]+.25,p[2]+.25);N={w,d,m} }
const cell=(x,z)=>[min(N.w-1,max(0,floor((x-BOUND.x0)/Q))),min(N.d-1,max(0,floor((z-BOUND.z0)/Q)))],mid=k=>[BOUND.x0+(k%N.w+.5)*Q,BOUND.z0+(floor(k/N.w)+.5)*Q];
function free(i,j){ if(!N.m[j*N.w+i])return j*N.w+i;for(let r=1;r<9;r++)for(let a=-r;a<=r;a++)for(let c=-r;c<=r;c++)if(max(abs(a),abs(c))===r){const x=i+a,z=j+c;if(x>=0&&z>=0&&x<N.w&&z<N.d&&!N.m[z*N.w+x])return z*N.w+x}return j*N.w+i }
const clear=(a,b)=>{const n=ceil(hypot(b[0]-a[0],b[1]-a[1])/(Q*.4));for(let i=0;i<=n;i++){const [x,z]=cell(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n);if(N.m[z*N.w+x])return false}return true};
export function way(x0,z0,x1,z1){ if(!N)build();const a=free(...cell(x0,z0)),b=free(...cell(x1,z1)),{w,d,m}=N,g=new Float32Array(w*d).fill(1e9),from=new Int32Array(w*d).fill(-1),bx=b%w,bz=floor(b/w),H=k=>{const dx=abs(k%w-bx),dz=abs(floor(k/w)-bz);return max(dx,dz)+.414*min(dx,dz)},heap=[[H(a),a]];g[a]=0;
 const push=e=>{let i=heap.push(e)-1;while(i){const p=(i-1)>>1;if(heap[p][0]<=heap[i][0])break;[heap[p],heap[i]]=[heap[i],heap[p]];i=p}},pop=()=>{const t=heap[0],l=heap.pop();if(heap.length){heap[0]=l;let i=0;for(;;){let c=i*2+1;if(c>=heap.length)break;if(c+1<heap.length&&heap[c+1][0]<heap[c][0])c++;if(heap[i][0]<=heap[c][0])break;[heap[i],heap[c]]=[heap[c],heap[i]];i=c}}return t};
 let ok=false;while(heap.length){const [e,k]=pop();if(e>g[k]+H(k)+.01)continue;if(k===b){ok=true;break}const x=k%w,z=floor(k/w);for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){if(!i&&!j)continue;const X=x+i,Z=z+j;if(X<0||Z<0||X>=w||Z>=d)continue;const q=Z*w+X;if(m[q]||i&&j&&(m[z*w+X]||m[Z*w+x]))continue;const c=g[k]+(i&&j?1.414:1);if(c<g[q]){g[q]=c;from[q]=k;push([c+H(q),q])}}}
 if(!ok)return null;const p=[];for(let k=b;k!==-1;k=from[k])p.push(mid(k));p.reverse();p[0]=[x0,z0];p.push([x1,z1]);
 // pull the string tight, so it does not follow the squares
 const out=[p[0]];let i=0;while(i<p.length-1){let j=min(p.length-1,i+40);while(j>i+1&&!clear(p[i],p[j]))j--;out.push(p[j]);i=j}return out }
// points every `s` metres along it
export function dots(p,s,off,far){ const o=[];let need=off,run=0;for(let i=1;i<p.length;i++){const [a,b]=p[i-1],dx=p[i][0]-a,dz=p[i][1]-b,l=hypot(dx,dz)||1e-6;while(need<=run+l&&need<far){const k=(need-run)/l;o.push([a+dx*k,b+dz*k,Math.atan2(dx,dz),need]);need+=s}run+=l;if(need>=far)break}return o }

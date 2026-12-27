import * as T from 'three'; const {sin,cos,PI,min,max,abs,random}=Math; 
const rng=s=>()=>(s=(s*16807)%2147483647)/2147483647;
export const crystalG=()=>crystalG.g||=(()=>{const g=new T.LatheGeometry([[.0,0],[.42,0],[.5,.62],[.34,.80],[0,1]].map(p=>new T.Vector2(...p)),6).toNonIndexed();g.computeVertexNormals();return g})();
export function rockG(seed=3,d=2,k=.32){const g=new T.IcosahedronGeometry(1,d),p=g.attributes.position,r=rng(seed*977+13),w=Array.from({length:9},()=>[r()*2-1,r()*2-1,r()*2-1,.35+r()*.5]);for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i),l=1;for(const q of w){const m=Math.hypot(q[0],q[1],q[2])||1,e=(x*q[0]+y*q[1]+z*q[2])/m;if(e>1-q[3]*.55)l=min(l,(1-q[3]*.55)/e)}l=1+(l-1)*(k*3);p.setXYZ(i,x*l,y*l,z*l)}g.computeVertexNormals();return g}

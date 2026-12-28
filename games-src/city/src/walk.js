// Where feet can stand and what stops them.
const {sin,cos,abs,min,max,floor,hypot}=Math; export const ss=(a,b,x)=>{x=min(1,max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
export const cx=z=>5*sin((z+8)/24),H=z=>7*ss(-30,-112,z),qx=z=>-27+10.5*ss(31,44,z),E=z=>cx(z)+8;
const inP=(p,x,z)=>{let s=0;for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length],c=(b[0]-a[0])*(z-a[1])-(b[1]-a[1])*(x-a[0]);if(abs(c)<1e-9)continue;if(s&&(c>0)!==(s>0))return false;s=c>0?1:-1}return true};
export class Walk{ constructor(J){this.st=J.fl.some(f=>f.k==='street');this.sp=J.fl.filter(f=>f.k==='strip');this.fl=J.fl.filter(f=>f.p);for(const f of this.fl){const X=f.p.map(q=>q[0]),Z=f.p.map(q=>q[1]);f.b=[min(...X),max(...X),min(...Z),max(...Z)]}this.g=new Map;this.C=8;for(const c of J.col)this.add(c);this.none=[]}
 add(c){let r,x=c[1],z=c[2];if(c[0]==='c')r=c[3];else r=hypot(c[3],c[4]);const o=c[0]==='c'?{t:0,x,z,r:c[3],y0:c[4],y1:c[5]}:{t:1,x,z,w:c[3],d:c[4],c:cos(c[5]),s:sin(c[5]),y0:c[6],y1:c[7]};for(let i=floor((x-r-1)/8);i<=floor((x+r+1)/8);i++)for(let j=floor((z-r-1)/8);j<=floor((z+r+1)/8);j++){const k=i*4096+j;let l=this.g.get(k);if(!l)this.g.set(k,l=[]);l.push(o)}}
 near(x,z){return this.g.get(floor(x/8)*4096+floor(z/8))||this.none}
 // the highest floor that a foot at height y can step on
 ground(x,z,y,step=.55){ let h=-99;this.ic=this.sw=0;if(this.st&&(z<=66&&z>=-99?x>=qx(z)&&x<=E(z)+1.2:z<-99&&z>=-130&&x>=-27&&x<=24)){const q=H(z);if(q<=y+step)h=q}
  for(const s of this.sp){const u=(z-s.z0)/s.st,i=floor(u);if(i<0||i>=s.y.length-1)continue;const k=u-i,L=a=>a[i]+(a[i+1]-a[i])*k;if(x<L(s.x0)||x>L(s.x1))continue;const q=L(s.y);if(q<=y+step&&q>h)h=q}
  for(const f of this.fl){const b=f.b;if(x<b[0]||x>b[1]||z<b[2]||z>b[3]||!inP(f.p,x,z))continue;let q=f.y;if(f.k==='ramp')q=f.y0+(f.y1-f.y0)*(z-f.z0)/(f.z1-f.z0);else if(f.k==='rampx')q=f.y0+(f.y1-f.y0)*(x-f.x0)/(f.x1-f.x0);if(q<=y+step&&q>h){h=q;this.ic=f.ice||0;this.sw=f.sw||0}}return h }
 // push a round body out of everything it touches
 push(p,r=.34,y=p.y){ for(let k=0;k<3;k++){let hit=0;for(const o of this.near(p.x,p.z)){if(y+.5>=o.y1||y+1.5<=o.y0)continue;const dx=p.x-o.x,dz=p.z-o.z;if(o.t===0){const R=o.r+r,d=hypot(dx,dz);if(d<R&&d>1e-5){p.x=o.x+dx/d*R;p.z=o.z+dz/d*R;hit=1}continue}
    const a=dx*o.c-dz*o.s,b=dx*o.s+dz*o.c,qa=max(-o.w,min(o.w,a)),qb=max(-o.d,min(o.d,b));let na=a-qa,nb=b-qb,d=hypot(na,nb);if(d>=r)continue;let A,B;if(d>1e-6){A=qa+na/d*r;B=qb+nb/d*r}else{const ea=o.w-abs(a),eb=o.d-abs(b);if(ea<eb){A=(a<0?-1:1)*(o.w+r);B=b}else{A=a;B=(b<0?-1:1)*(o.d+r)}}p.x=o.x+A*o.c+B*o.s;p.z=o.z-A*o.s+B*o.c;hit=1}if(!hit)break} }
 // is this point inside something solid (for the camera)
 solid(x,y,z,r=.18){ for(const o of this.near(x,z)){if(y>o.y1||y<o.y0)continue;const dx=x-o.x,dz=z-o.z;if(o.t===0){if(o.r>.6&&hypot(dx,dz)<o.r+r)return true;continue}if(abs(dx*o.c-dz*o.s)<o.w+r&&abs(dx*o.s+dz*o.c)<o.d+r)return true}return false } }

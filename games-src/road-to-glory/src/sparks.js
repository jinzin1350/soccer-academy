// What a super shot looks like: fire, drops, wisps, splinters and stars that the ball leaves behind, and a wave where it starts.
import * as T from 'three';
const {random,PI,sin,cos,min,max}=Math;
//        two colours,          a second, size, spread, drag, fall, life, how it moves
const LOOK=[null,
 ['#ffe23d','#fff7b0',90,.16,.5,1.5,0,.7,'curl'],['#ff5a10','#ffd23d',190,.30,1.1,2.2,1.4,.55,'fire'],['#3fe0ff','#ffffff',110,.15,.9,1.,-6,.8,'drop'],
 ['#a86bff','#f0e0ff',90,.34,.35,2.,.5,1.1,'wisp'],['#ff3d5c','#ffb03d',120,.20,2.,1.6,-3,.6,'chip'],['#ffc21a','#fffbe0',190,.26,1.2,2.,.8,.8,'star']];
export function makeSparks(scene,n=260,big=1){
 const pos=new Float32Array(n*3),col=new Float32Array(n*3),sz=new Float32Array(n),g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('color',new T.BufferAttribute(col,3));g.setAttribute('sz',new T.BufferAttribute(sz,1));
 const m=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{h:{value:700}},vertexShader:'attribute vec3 color;attribute float sz;varying vec3 c;uniform float h;void main(){c=color;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=sz*h*projectionMatrix[1][1]/max(.4,-p.z);}',fragmentShader:'varying vec3 c;void main(){float r=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.0,r);gl_FragColor=vec4(c*(a*a+.6*smoothstep(.45,.0,r)),a);}'});
 const pts=new T.Points(g,m);pts.frustumCulled=false;pts.renderOrder=6;scene.add(pts);const P=Array.from({length:n},()=>({t:9,l:1}));let k=0,acc=0,time=0;const A=new T.Color,B=new T.Color;
 const ring=new T.Mesh(new T.RingGeometry(.82,1,48),new T.MeshBasicMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,toneMapped:false}));ring.visible=false;scene.add(ring);const ring2=ring.clone();ring2.material=ring.material.clone();scene.add(ring2);let rt=9;
 const put=(p,s,v,boom)=>{const [c1,c2,,size,sp,,,life,kind]=LOOK[s],q=P[k=(k+1)%n];A.set(c1);B.set(c2);q.r=random();q.c=A.lerp(B,q.r*q.r).toArray();q.x=p.x+(random()-.5)*.14;q.y=p.y+(random()-.5)*.14;q.z=p.z+(random()-.5)*.14;const a=random()*2*PI,u=random()*2-1,w=Math.sqrt(1-u*u),S=sp*big*(boom?4.5*random()+1:1);q.vx=cos(a)*w*S+(v?v[0]*.10:0);q.vy=u*S+(boom?1:0)+(v?v[1]*.10:0);q.vz=sin(a)*w*S+(v?v[2]*.10:0);q.t=0;q.l=life*(.5+random()*.8)*(boom?1.3:1);q.s=size*big*(.5+random());q.k=kind;q.i=s};
 return {resize(h){m.uniforms.h.value=h/2},
  // where the ball is now: v is its speed
  trail(s,p,v,dt){if(!s)return;acc+=LOOK[s][2]*dt;while(acc>1){acc--;put(p,s,v)}},
  // around the ball while the child aims
  charge(s,p,dt){if(!s)return;acc+=34*dt;while(acc>1){acc--;const a=random()*2*PI,o={x:p.x+cos(a)*.24,y:p.y+(random()-.3)*.2,z:p.z+sin(a)*.24};put(o,s,null);const q=P[k];q.vx=-sin(a)*.6;q.vz=cos(a)*.6;q.vy=.5+random()*.5;q.s*=.45;q.l*=.8}},
  boom(s,p,num=70){for(let i=0;i<num;i++)put(p,s,null,1);rt=0;for(const r of [ring,ring2]){r.material.color.set(LOOK[s][0]);r.position.set(p.x,p.y+.02,p.z);r.visible=true}ring.rotation.x=-PI/2},
  clear(){for(const q of P)q.t=9;rt=9;ring.visible=ring2.visible=false},
  step(dt,cam){time+=dt;for(let i=0;i<n;i++){const q=P[i];if(q.t>=q.l){sz[i]=0;continue}q.t+=dt;const L=LOOK[q.i],d=max(0,1-L[5]*dt);q.vx*=d;q.vy=q.vy*d+L[6]*dt;q.vz*=d;if(q.k==='wisp'){q.vx+=sin(time*7+q.r*20)*3*dt;q.vy+=cos(time*5+q.r*30)*2*dt}q.x+=q.vx*dt;q.y=max(.03,q.y+q.vy*dt);q.z+=q.vz*dt;const f=1-q.t/q.l;pos[i*3]=q.x;pos[i*3+1]=q.y;pos[i*3+2]=q.z;const b=f*(q.k==='star'?.6+.7*Math.abs(sin(time*9+q.r*30)):1)*1.25;col[i*3]=q.c[0]*b;col[i*3+1]=q.c[1]*b;col[i*3+2]=q.c[2]*b;sz[i]=q.s*(q.k==='fire'||q.k==='wisp'?.5+.9*(1-f):.4+.6*f)}for(const a of ['position','color','sz'])g.attributes[a].needsUpdate=true;
   if(rt<.7){rt+=dt;const f=rt/.7;for(const [r,z] of [[ring,3.4],[ring2,1.9]]){r.scale.setScalar(.2+z*big*(1-(1-f)*(1-f)));r.material.opacity=.9*(1-f)}ring2.quaternion.copy(cam.quaternion)}else ring.visible=ring2.visible=false} } }

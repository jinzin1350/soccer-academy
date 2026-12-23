// Everything that helps a child who has never played: what to do next, the line on the ground, the hand on the glass.
import * as T from 'three'; import {way,dots} from './nav.js'; const {min,max,hypot,atan2,sin,PI}=Math;
// the city opens in this order, one captain at a time
export const ORDER=['chi','ken','hig','ita','nor','gre','dis','har','bea','blu'];
export const NAMES={shoot:'#shoot',pass:'#pass',skill:'#skill'};
export function makeLine(scene){ const s=new T.Shape;s.moveTo(0,.34);s.lineTo(.36,-.02);s.lineTo(.36,-.26);s.lineTo(0,.1);s.lineTo(-.36,-.26);s.lineTo(-.36,-.02);
 const g=new T.ShapeGeometry(s).rotateX(-PI/2).rotateY(PI),N=26,m=new T.InstancedMesh(g,new T.MeshBasicMaterial({color:new T.Color(1.7,1.2,.25),transparent:true,opacity:.92,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-4}),N);m.frustumCulled=false;m.renderOrder=2;m.visible=false;scene.add(m);
 const M=new T.Matrix4,q=new T.Quaternion,p=new T.Vector3,k=new T.Vector3,up=new T.Vector3(0,1,0);let path=null,key='',wait=0,ahead=null;
 return {mesh:m,get ahead(){return ahead},get path(){return path},clear(){m.visible=false;key='';path=null;ahead=null},
  // from the player to `to`; the way is searched again now and then, and never in every frame
  update(dt,t,h,to,id){ wait-=dt;let l=path?path.reduce((n,a,i)=>i?n+hypot(a[0]-path[i-1][0],a[1]-path[i-1][1]):0,0):0;
   if(id!==key||wait<=0){key=id;path=way(h.x,h.z,to[0],to[1])||[[h.x,h.z],to];wait=l>70?5:1.3}
   path[0]=[h.x,h.z];while(path.length>2&&hypot(path[1][0]-h.x,path[1][1]-h.z)<1.5)path.splice(1,1);
   const ds=dots(path,1.15,1.1+(t*1.5)%1.15,30);ahead=ds[2]||ds[0]||null;let n=0;for(const [x,z,a,d] of ds){if(n>=N)break;const s=max(0,min(1,(d-.9)/.8))*min(1,(30-d)/8)*(1+.18*sin(t*7-d*.9));q.setFromAxisAngle(up,a);m.setMatrixAt(n++,M.compose(p.set(x,.045,z),q,k.setScalar(max(.001,s))))}
   m.count=n;m.instanceMatrix.needsUpdate=true;m.visible=n>0 } } }
// a small goal for the very first kick
export function makeSmallGoal(scene){ const g=new T.Group,w=new T.MeshStandardMaterial({color:'#ffffff',roughness:.35}),bar=(x0,y0,z0,x1,y1,z1)=>{const a=new T.Vector3(x0,y0,z0),b=new T.Vector3(x1,y1,z1),l=a.distanceTo(b),m=new T.Mesh(new T.CylinderGeometry(.055,.055,l,12),w);m.position.copy(a).lerp(b,.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),b.sub(a).normalize());m.castShadow=true;g.add(m)},W=1.6,H=1.5,D=.9;
 bar(-W,0,0,-W,H,0);bar(W,0,0,W,H,0);bar(-W,H,0,W,H,0);bar(-W,0,D,W,0,D);bar(-W,0,0,-W,0,D);bar(W,0,0,W,0,D);bar(-W,H,0,-W,0,D);bar(W,H,0,W,0,D);
 const v=[],L=(a,b)=>v.push(...a,...b),at=(u,k)=>[u,H*(1-k),D*k];for(let i=0;i<=20;i++){const u=-W+i*2*W/20;L(at(u,0),at(u,1))}for(let j=0;j<=11;j++)L(at(-W,j/11),at(W,j/11));for(const s of [-W,W])for(let j=1;j<8;j++){const y=H*j/8;L([s,y,0],[s,y,D*(1-y/H)]);const z=D*j/8;L([s,0,z],[s,H*(1-z/D),z])}
 const n=new T.LineSegments(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(v,3)),new T.LineBasicMaterial({color:'#e9eefc',transparent:true,opacity:.75}));g.add(n);g.visible=false;g.W=W;g.H=H;g.net=n;scene.add(g);return g }
// ---- the hand: it drags the stick or taps a button, with one or two words
export function makeHand(){ const e=document.createElement('div');e.id='hand';e.hidden=true;e.innerHTML='<svg viewBox="0 0 64 76" width="64" height="76"><path d="M23 6c4 0 7 3 7 7v19l19 5c5 1 8 5 7 10l-3 15c-1 6-5 10-11 10H31c-4 0-7-1-10-5L6 49c-2-3-2-6 1-8s6-2 9 1V13c0-4 3-7 7-7z" fill="#fff" stroke="#17213f" stroke-width="4" stroke-linejoin="round"/><path d="M36 35v8M44 37v8" stroke="#17213f" stroke-width="3" stroke-linecap="round"/></svg><i></i><b></b>';document.body.append(e);const b=e.querySelector('b');let k='';
 return {el:e,off(){if(k){k='';e.hidden=true}},
  // what: 'stick' with a direction, or a button; down: is it pressed now; dx,dy: how far it slid
  show(what,text,o={}){ const key=what+text+(o.loop||'');if(key!==k){k=key;e.hidden=false;b.textContent=text;e.className=(what==='stick'?'st ':'bt ')+(o.loop?'loop':'')}
   const r=what==='stick'?(document.querySelector('#stick').getBoundingClientRect()):document.querySelector(NAMES[what]).getBoundingClientRect(),x=r.left+r.width/2+(o.dx||0),y=r.top+r.height/2+(o.dy||0);e.style.left=x+'px';e.style.top=y+'px';e.classList.toggle('down',!!o.down);if(o.loop&&what==='stick'){e.style.setProperty('--x',(o.x||0)*46+'px');e.style.setProperty('--y',(o.y||0)*46+'px')} } } }
// how long a demonstration lasts, what it shows, and the control that matters most
export const DEMO={gates:[3.6,'Run through the gates','stick'],race:[3.6,'Run to every flag','stick'],collect:[4,'Run over them all','stick'],aim:[3.4,'Hold, slide, let go','shoot'],land:[3.8,'Hold, slide up, let go','shoot'],pins:[3.8,'Hold, slide, let go','shoot'],free:[4,'Hold, slide, let go','shoot'],pass:[4,'Point at a friend, tap PASS','pass'],memory:[6,'Watch, then pass the same way','pass'],steal:[4,'Run in and take the ball','stick'],hold:[4,'Keep running','stick'],deliver:[3.8,'Follow the line','stick'],paint:[4,'Run over every square','stick'],keepy:[3.8,'Tap when the rings meet','shoot'],light:[5,'Run on green, tap STOP on red','shoot'],saves:[5,'Move across, then tap DIVE','shoot'],cross:[5,'Run to the ring, then tap SHOOT','shoot'],solo:[4.5,'Go past them and shoot','stick']};

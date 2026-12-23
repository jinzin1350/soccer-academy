// Pictures for the shop: every item is photographed on the child's own player, one a frame, in a small studio.
import * as THREE from 'three';
import {makePlayer,put,smile,kickerIdle,celebrate} from '../../shared/people.js';
import {F,defaultPose} from '../../shared/rig.js'; import * as A from '../../shared/anim.js';
import {makeBallMesh} from '../../shared/fx.js';
const S=264,{PI,sin,cos,random,max,min}=Math;
const TIER=[['#2f6fd6','#123066'],['#1fa57a','#0b4a3c'],['#8b46e0','#371466'],['#f0a51c','#7a3506'],['#12b7d8','#0b3f6b']]; // plain, handy, rare, legend, from the coach
export const tier=cost=>cost<0?4:cost===0?0:cost<350?1:cost<800?2:3;
export const NAMES=['Basic','Cool','Rare','Legend','Coach'];
export function makeShopArt(renderer,skinOf){
 const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(24,1,.05,20),done=new Map,queue=[]; let wait=null;
 // the same kinds of light as the locker room, so no new programs are needed
 scene.add(new THREE.HemisphereLight(0xffffff,0x93a3dd,1.9)); const k=new THREE.DirectionalLight(0xfff4e5,2.5);k.position.set(2,3,4);scene.add(k);const r=new THREE.DirectionalLight(0x9fe8ff,2.4);r.position.set(-2.4,1.6,-2.6);scene.add(r);
 const ball=makeBallMesh();ball.castShadow=false;
 const cv=document.createElement('canvas');cv.width=cv.height=S;const g=cv.getContext('2d');
 function backdrop(t){ const [a,b]=TIER[t],q=g.createRadialGradient(S/2,S*.46,10,S/2,S*.5,S*.75);q.addColorStop(0,a);q.addColorStop(1,b);g.globalAlpha=1;g.fillStyle=q;g.fillRect(0,0,S,S);
  g.save();g.translate(S/2,S*.5);g.fillStyle='#ffffff';g.globalAlpha=t===3?.13:.06;for(let i=0;i<12;i++){g.rotate(PI/6);g.beginPath();g.moveTo(0,0);g.lineTo(-S*.09,-S);g.lineTo(S*.09,-S);g.fill()}g.restore() }
 const line=(pts,w,c,a=1)=>{g.globalAlpha=a;g.strokeStyle=c;g.lineCap=g.lineJoin='round';g.lineWidth=w;g.beginPath();g.moveTo(...pts[0]);if(pts.length===3)g.quadraticCurveTo(...pts[1],...pts[2]);else if(pts.length===4)g.bezierCurveTo(...pts[1],...pts[2],...pts[3]);else pts.slice(1).forEach(p=>g.lineTo(...p));g.stroke();g.globalAlpha=1};
 const glow=(x,y,R,c,a=.9)=>{const q=g.createRadialGradient(x,y,0,x,y,R);q.addColorStop(0,c);q.addColorStop(1,c+'00');g.globalAlpha=a;g.fillStyle=q;g.fillRect(x-R,y-R,R*2,R*2);g.globalAlpha=1};
 const man=(x,y,h,c,rot=0)=>{g.save();g.translate(x,y);g.rotate(rot);g.fillStyle='#4a2c1c';g.beginPath();g.arc(0,-h*.86,h*.13,0,7);g.fill();g.fillStyle=c;g.beginPath();g.roundRect(-h*.17,-h*.74,h*.34,h*.4,h*.08);g.fill();g.fillStyle='#fff';g.fillRect(-h*.15,-h*.36,h*.3,h*.12);g.fillStyle=c;g.fillRect(-h*.14,-h*.24,h*.11,h*.24);g.fillRect(h*.03,-h*.24,h*.11,h*.24);g.restore()};
 const wall=(x,y,h,n=4)=>{for(let i=0;i<n;i++)man(x+i*h*.36,y,h,'#d9263c')};
 // what is drawn behind and in front of the ball, for each super shot: [x,y,size] is where the ball goes
 const SHOT=[
  {at:[132,140,.62],back(){glow(132,140,110,'#ffffff',.5)}},
  {at:[186,86,.40],back(){wall(84,190,72,4);for(const [w,c,a] of [[40,'#ffe23d',.25],[24,'#ffe23d',.6],[9,'#fffbd0',1]])line([[70,238],[-30,60],[186,86]],w,c,a)}},
  {at:[178,92,.46],back(){for(const [o,w,c,a] of [[0,74,'#ff3d00',.45],[0,50,'#ff7a1c',.8],[0,28,'#ffd23d',.95],[0,12,'#ffffff',1]]){g.globalAlpha=a;g.fillStyle=c;g.beginPath();g.moveTo(178-w*.55,92-w*.45);g.quadraticCurveTo(96,150,20,250);g.quadraticCurveTo(120,190,178+w*.45,92+w*.55);g.fill()}g.globalAlpha=1;glow(178,92,84,'#ffd23d',.8);for(const [x,y,l] of [[60,80,50],[40,130,40],[180,200,46],[130,236,36]])line([[x,y],[x-l*.6,y+l*.75]],6,'#ffffff',.6)}},
  {at:[190,150,.38],back(){wall(66,206,72,4);for(const [w,c,a] of [[38,'#3fe0ff',.25],[22,'#3fe0ff',.65],[8,'#ffffff',1]])line([[22,236],[60,-10],[170,10],[190,150]],w,c,a)},front(){for(const x of [176,204])line([[x,196],[190,212],[190,212]],7,'#ffffff',.0);line([[172,206],[190,224],[208,206]],9,'#ffffff')}},
  {at:[176,92,.44],back(){for(const [w,c,a] of [[40,'#c08bff',.25],[22,'#c08bff',.6],[8,'#fff',.95]]){const p=[];for(let i=0;i<=40;i++){const t=i/40;p.push([26+150*t+24*sin(t*15)*(1-t*.4),240-148*t+14*cos(t*15)])}line(p,w,c,a)}glow(176,92,80,'#e6d2ff',.8)},front(){g.fillStyle='#2a1050';for(const x of [162,190]){g.beginPath();g.ellipse(x,86,7,11,0,0,7);g.fill()}g.beginPath();g.ellipse(176,112,8,6,0,0,7);g.fill();g.fillStyle='#fff';for(const x of [164,192]){g.beginPath();g.arc(x,82,3,0,7);g.fill()}}},
  {at:[132,132,.50],back(){glow(132,132,130,'#ff5a3c',.8);man(50,150,96,'#d9263c',-.75);man(214,150,96,'#d9263c',.75);man(84,92,82,'#d9263c',-.35);man(182,92,82,'#d9263c',.35)},front(){for(let i=0;i<11;i++){const a=i*.571+.2,R=92+((i*37)%30);g.save();g.translate(132+cos(a)*R,132+sin(a)*R);g.rotate(a*2);g.fillStyle=i%2?'#ffd23d':'#fff';g.beginPath();g.moveTo(-9,7);g.lineTo(10,3);g.lineTo(-2,-9);g.fill();g.restore()}}},
  {at:[132,160,.56],back(){glow(132,160,130,'#ffe9a0',.95);for(let i=0;i<14;i++){const a=i*PI/7;line([[132+cos(a)*82,160+sin(a)*82],[132+cos(a)*118,160+sin(a)*118]],8,'#fff3c4',.75)}},front(){g.fillStyle='#ffc21a';g.strokeStyle='#8a4a00';g.lineWidth=5;g.lineJoin='round';g.beginPath();g.moveTo(76,96);g.lineTo(66,36);g.lineTo(102,64);g.lineTo(132,22);g.lineTo(162,64);g.lineTo(198,36);g.lineTo(188,96);g.quadraticCurveTo(132,112,76,96);g.stroke();g.fill();for(const [x,y,c] of [[132,82,'#e8344a'],[100,80,'#1f7bff'],[164,80,'#1f7bff']]){g.fillStyle=c;g.beginPath();g.arc(x,y,8,0,7);g.fill()}}}];
 // skills are medals, painted
 function medal(i,c){ g.save();g.shadowColor='#0008';g.shadowBlur=16;g.shadowOffsetY=8;let q=g.createLinearGradient(0,34,0,236);q.addColorStop(0,'#fff6cf');q.addColorStop(.5,'#ffc93a');q.addColorStop(1,'#c67a08');g.fillStyle=q;g.beginPath();g.arc(132,134,98,0,7);g.fill();g.restore();q=g.createRadialGradient(110,100,10,132,134,86);q.addColorStop(0,c[0]);q.addColorStop(1,c[1]);g.fillStyle=q;g.beginPath();g.arc(132,134,82,0,7);g.fill();g.globalAlpha=.18;g.fillStyle='#fff';g.beginPath();g.ellipse(118,92,58,30,-.4,0,7);g.fill();g.globalAlpha=1;
  const W='#ffffff',Y='#ffe04a';
  if(i===0){for(const [R,k] of [[50,W],[36,'#e8344a'],[22,W],[9,'#e8344a']]){g.fillStyle=k;g.beginPath();g.arc(144,122,R,0,7);g.fill()}for(let t=0;t<5;t++){g.fillStyle=Y;g.beginPath();g.arc(76+t*13,196-t*15-t*t*.4,6,0,7);g.fill()}}
  if(i===1){line([[86,190],[60,90],[172,92]],15,W);line([[146,66],[176,92],[148,120]],15,W);g.fillStyle=Y;g.beginPath();g.arc(86,190,17,0,7);g.fill()}
  if(i===2){g.fillStyle=Y;g.strokeStyle='#7a3506';g.lineWidth=7;g.lineJoin='round';g.beginPath();for(const p of [[150,66],[88,148],[126,148],[110,206],[178,118],[138,118]])g.lineTo(...p);g.closePath();g.stroke();g.fill()}
  if(i===3){g.lineWidth=13;g.strokeStyle=W;g.beginPath();g.arc(132,142,48,0,7);g.stroke();g.fillStyle=W;g.fillRect(122,70,20,20);line([[132,142],[132,112]],10,Y);line([[132,142],[154,152]],10,Y)}
  if(i===4){g.fillStyle=W;g.beginPath();g.moveTo(66,134);g.quadraticCurveTo(132,66,198,134);g.quadraticCurveTo(132,202,66,134);g.fill();g.fillStyle='#1f7bff';g.beginPath();g.arc(132,134,31,0,7);g.fill();g.fillStyle='#0a1a44';g.beginPath();g.arc(132,134,15,0,7);g.fill();g.fillStyle=W;g.beginPath();g.arc(122,124,7,0,7);g.fill()}
  if(i===5){for(const [x,k] of [[104,'#ff7a1c'],[162,'#ff3d5c']]){glow(x,134,48,'#ffe04a',.9);g.fillStyle=k;g.beginPath();g.arc(x,134,26,0,7);g.fill()}line([[132,66],[132,92]],0,W,0);g.fillStyle=W;g.font='400 40px Lilita';g.textAlign='center';g.fillText('×2',133,206)} }
 const MED=[['#3fa0ff','#0c3a9a'],['#3fd08a','#0a6a4a'],['#ff7a4a','#9a1e0c'],['#8a6aff','#2f1a90'],['#48d0e0','#0c5a80'],['#4a4a78','#14143a']];
 const P=defaultPose(),spot=new THREE.Vector3(),hands=p=>{A.idle(p,0,1,.1);p[F.AL]=p[F.AR]=.55;p[F.AL+1]=p[F.AR+1]=.42;p[F.AL+3]=p[F.AR+3]=1.15};
 // how each kind is posed and framed: [yaw, look at y, height of the picture]
 function person(cat,i,H){ let y=1.0,h=2.4,yaw=-.45,cy=0; A.idle(P,.4,1,.12);
  if(cat==='Kits'){y=1.16;h=1.05;yaw=-.35}
  if(cat==='Hair'||cat==='Bands'){y=1.70;h=.66;yaw=-.5}
  if(cat==='Gloves'){hands(P);y=1.12;h=.92;yaw=-.3}
  if(cat==='Boots'){y=.115;h=.46;yaw=-1.02;cy=.24;P[F.L]=.07;P[F.R]=-.07}
  if(cat==='Moves'){celebrate(H,i,[.5,.47,.5,.4,.45,.35][i],0,0,-.4);y=1.12;h=2.75}else{put(H,P,0,0,0,yaw);smile(H,.7,.08)}
  if(cat==='Moves'&&i===2){y=.8;h=2.2}
  H.root.updateMatrixWorld(true); const z=5; cam.fov=2*Math.atan(h/2/z)*180/PI;const px=cat==='Boots'?.02:cat==='Moves'?H.root.position.x:0,pz=cat==='Moves'?H.root.position.z:0;cam.position.set(px,y+cy*z*.9,pz+z);cam.lookAt(px,y,pz);cam.updateProjectionMatrix() }
 function snap(){ const pr=renderer.getPixelRatio(),w=renderer.domElement;renderer.setRenderTarget(null);renderer.setViewport(0,0,S/pr,S/pr);renderer.setScissor(0,0,S/pr,S/pr);renderer.setScissorTest(true);const old=renderer.getClearAlpha();renderer.setClearColor(0x000000,0);renderer.clear();renderer.render(scene,cam);const im=[w,0,w.height-S,S,S,0,0,S,S];g.drawImage(...im);renderer.setScissorTest(false);renderer.setViewport(0,0,w.width/pr,w.height/pr);renderer.setClearAlpha(old) }
 function paint(j){ const {cat,i,cost,kit}=j; backdrop(tier(cost)); ball.removeFromParent();
  if(cat==='Skills')medal(i,MED[i]);
  else if(cat==='Shots'||cat==='Balls'){ const s=cat==='Shots'?SHOT[i]:{at:[132,134,.74],back(){glow(132,134,130,'#ffffff',.35)}};s.back(); ball.userData.set?.(); ball.material.userData.skin.value=cat==='Balls'?i:0; ball.material.color.set(cat==='Shots'&&i?kit.color:'#ffffff');if(cat==='Shots'&&i)ball.material.color.lerp(new THREE.Color('#ffffff'),.42);
   scene.add(ball);ball.rotation.set(.35,-.5,.15);ball.position.set(0,0,0); const z=3,h=.22/s.at[2];cam.fov=2*Math.atan(h/2/z)*180/PI;const ox=(s.at[0]-S/2)/S*h,oy=(S/2-s.at[1])/S*h;cam.position.set(-ox,-oy,z);cam.lookAt(-ox,-oy,0);cam.updateProjectionMatrix();
   g.globalAlpha=.35;g.fillStyle='#000';g.beginPath();if(cat==='Balls')g.ellipse(132,240,74,11,0,0,7);g.fill();g.globalAlpha=1;snap();s.front?.() }
  else { const H=makePlayer(skinOf(kit));scene.add(H.root);person(cat,i,H);g.globalAlpha=.3;g.fillStyle='#000';if(cat==='Moves'){g.beginPath();g.ellipse(132,244,64,9,0,0,7);g.fill()}g.globalAlpha=1;snap();H.free();H.root.removeFromParent() }
  return cv.toDataURL('image/webp',.86) }
 return { // the picture, or null while it is being taken
  get(key,job){ if(done.has(key))return done.get(key);if(!queue.some(q=>q.key===key))queue.push({key,...job});return null },
  forget(){queue.length=0}, busy:()=>queue.length>0,
  step(){ const j=queue.shift();if(!j)return;let u='';try{u=paint(j)}catch(e){console.error(e)}done.set(j.key,u);if(done.size>140)done.delete(done.keys().next().value);for(const n of document.querySelectorAll('img[data-art="'+j.key+'"]')){n.src=u;n.classList.add('in')} } } }

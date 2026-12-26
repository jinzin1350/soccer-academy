import * as T from 'three'; import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {loadPlayer,Player,facesReady} from '../src/player.js'; import {defaultPose,F} from '../src/rig.js'; import * as A from '../src/anim.js';
(async()=>{ const buf=await(await fetch('people.bin')).arrayBuffer(); await document.fonts.load('400 40px "Lilita One"'); await loadPlayer(buf); await facesReady();
 const r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true}); r.setSize(innerWidth,innerHeight); r.toneMapping=T.NeutralToneMapping; r.shadowMap.enabled=true; r.shadowMap.type=T.PCFSoftShadowMap; document.body.appendChild(r.domElement);
 const s=new T.Scene; s.background=new T.Color('#5d7fa8'); const p=new T.PMREMGenerator(r); s.environment=p.fromScene(new RoomEnvironment,.04).texture; s.environmentIntensity=.55;
 const l=new T.DirectionalLight('#fff1dc',2.6); l.position.set(3,5,4); l.castShadow=true; l.shadow.mapSize.set(2048,2048); Object.assign(l.shadow.camera,{left:-4,right:4,top:4,bottom:-4}); l.shadow.normalBias=.02; s.add(l);
 const g=new T.Mesh(new T.PlaneGeometry(30,30).rotateX(-Math.PI/2),new T.MeshStandardMaterial({color:'#3a7d44',roughness:.9})); g.receiveShadow=true; s.add(g);
 const looks=[
 {skin:'#e3ae85',a:'#1557d6',b:'#ffd23f',shorts:'#0e2f7a',socks:'#1557d6',boots:'#ff5a1f',hair:'short',hairColor:'#2b1b12',iris:'#5a3518',style:'stripes',number:9,name:'Kian',head:'kian'},
 {skin:'#6a3d25',a:'#ff4d3d',b:'#ffffff',shorts:'#ffffff',socks:'#ff4d3d',boots:'#19e0c5',hair:'puffs',hairColor:'#15100e',iris:'#3f2412',girl:1,style:'sash',number:7,name:'Zuri',head:'zuri'},
 {skin:'#eebf96',a:'#7b2ff7',b:'#ffffff',shorts:'#2b1160',socks:'#ffffff',boots:'#ffe600',hair:'side',hairColor:'#17130f',iris:'#3a2414',style:'chev',number:11,name:'Mika',head:'mika'},
 {skin:'#f5cdb0',a:'#00a86b',b:'#ffffff',shorts:'#0b3d2c',socks:'#00a86b',boots:'#ff2e88',hair:'tail',hairColor:'#a8481c',iris:'#3f7d4a',girl:1,freckles:1,band:'#ffffff',style:'half',number:10,name:'Ruby',head:'ruby'},
 {skin:'#7a4a2c',a:'#e2263c',b:'#ffffff',shorts:'#ffffff',socks:'#e2263c',boots:'#19e0c5',hair:'curly',hairColor:'#120c09',style:'bolt',number:7,name:'Kofi',head:'kofi'},
 {skin:'#5b3521',a:'#ffb000',b:'#111111',shorts:'#111111',socks:'#ffb000',boots:'#ffffff',hair:'flat',hairColor:'#0d0a08',style:'sash',number:23,name:'Zee',head:'max',ink:'#111',outline:'#fff'}];
 window.P=looks.map(o=>{const q=new Player(o);s.add(q.group);return q}); window.cam=new T.PerspectiveCamera(30,innerWidth/innerHeight,.05,60);
 window.shot=(o)=>{ P.forEach((q,i)=>{const w=o.p&&o.p[i]; q.group.visible=!!w; if(!w)return; let pose=defaultPose(); if(w.f)pose=w.f(A,F,pose)||pose; q.set(pose,w.x||0,w.z||0,w.yaw||0); if(w.smile!=null)q.mat.userData.u.smile.value=w.smile}); cam.fov=o.fov||30; cam.updateProjectionMatrix(); cam.position.set(...o.c); cam.lookAt(...o.t); r.render(s,cam); return r.info.render.triangles}; window.S=s;window.G=g;window.C=T.Color;window.ready=1 })();

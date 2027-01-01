import {coachBoards} from './coach.js';
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import {EffectComposer} from 'three/examples/jsm/postprocessing/EffectComposer.js'; import {RenderPass} from 'three/examples/jsm/postprocessing/RenderPass.js'; import {UnrealBloomPass} from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'; import {OutputPass} from 'three/examples/jsm/postprocessing/OutputPass.js';
import {ground,turf,skyDome,envFrom,pic,TIME} from './place.js';
const HALF=3.66,GOAL_H=2.44,POST_R=.06,NET_D=2;
function rng(seed){let s=(seed>>>0)||1;return()=>{s^=s<<13;s>>>=0;s^=s>>17;s^=s<<5;s>>>=0;return s/4294967296}}

const PW = 68, PL = 105;   // pitch width and length

function canvas(w, h) { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; }
function tex(c, repeat) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat[0], repeat[1]); }
  return t;
}

/* ---------------- places ---------------- */

// every place is built like the city (city/tools/gl_*.py): the goal line is z=0 and the best side stands behind the goal
const SK=(sun)=>.262-Math.atan2(sun[0],-sun[2])/(Math.PI*2);
const P_=(pack,o,l)=>({pack,bloom:.12,ex:1,env:.7,share:1,...o,l:{leaf:'leaf',near:120,far:1200,mo:[0,0,0],...l,off:l.off??SK(l.sun)}});
const NIGHT={mk:.01,open:1};
const PLACES={
 day:P_('gl_academy',{ex:1.02,bloom:.08,grass:['#3a7420','#54922e'],hemi:['#e4f0ff','#54703a',.75]},{sky:'sky',sun:[-.66,.62,.40],col:'#fff0cc',int:3.4,hz:[.62,.78,.92],fog:'#cfe2ee',gnd:'#5a7a34'}),
 snow:P_('gl_north',{ex:.94,bloom:.05,env:.8,grass:['#437f2c','#5a9a38'],frost:1,hemi:['#dfeaff','#8a9a86',1.0],fall:1,line:'#ffffff'},{sky:'sky',sun:[-.82,.44,-.36],col:'#fff0d8',int:3.6,hz:[.70,.83,.96],fog:'#d4e4f4',leaf:'leaf-frost',gnd:'#8a9a90'}),
 sunset:P_('gl_dusk',{ex:1.05,bloom:.2,env:1.3,grass:['#3f7a1e','#5b9a2a'],hemi:['#ffdcc8','#4a6030',.85],lamp:1},{sky:'sky3',off:.283,sun:[.45,.80,.45],col:'#fff0dc',int:3.3,...NIGHT,k:.62,hz:[.42,.24,.22],fog:'#4a3444',gnd:'#4a6a2c',fan:'#f0e4dc'}),
 storm:P_('gl_storm',{ex:1.05,bloom:.2,env:1.5,grass:['#1f5a20','#2c7030'],wet:1,hemi:['#c0d0e4','#30503a',.9],fall:2,lamp:1,flags:1,flash:1},{sky:'sky5',sun:[-.40,.80,.45],col:'#e4eefc',int:2.7,...NIGHT,k:1.05,hz:[.10,.12,.17],fog:'#2a3444',gnd:'#24503a',fan:'#ccd6e2'}),
 beach:P_('gl_beach',{ex:.98,bloom:.04,env:.55,grass:['#cfa766','#d3ac6c'],tex:'sand',bump:1.6,line:'#1f56d8',goal:'#b98a4e',hemi:['#eaf6ff','#c8a870',.62]},{sky:'sky',sun:[-.46,.78,.42],col:'#fff2d8',int:3.0,hz:[.62,.82,.95],fog:'#cfe6ee',leaf:'leaf-bay',gnd:'#d8b884'}),
 night:P_('gl_city',{ex:1.06,bloom:.16,env:2.0,grass:['#377a22','#4d962c'],hemi:['#c8d8ff','#4a7038',.95],lamp:1},{sky:'sky4',sun:[.35,.85,.45],col:'#f4f7ff',int:3.3,...NIGHT,k:1.2,hz:[.030,.055,.130],fog:'#20335a',far:700,gnd:'#3a6a2c',fan:'#e4eaf8'}),
 neon:P_('gl_neon',{ex:1.08,bloom:.26,env:1.7,grass:['#0d4a1e','#115624'],wet:.8,line:'#46f4ff',glow:1,goal:'#ffffff',shine:1.3,hemi:['#a8b4ff','#2a4a4a',.8],lamp:1},{sky:'sky4',sun:[.25,.85,.45],col:'#e8e6ff',int:3.0,...NIGHT,k:1.25,hz:[.060,.035,.150],fog:'#2a1c5a',far:620,gnd:'#1a4a3a',fan:'#d8d4f4'}),
 moon:P_('gl_moon',{ex:1.05,bloom:.08,env:.6,grass:['#70727b','#74767f'],tex:'sand',bump:1.3,goal:'#cfd6e0',steel:1,hemi:['#8a94b4','#6a6a70',.6]},{sky:'none',stars:1,sun:[-.62,.52,.50],col:'#ffffff',int:3.5,mo:[1,1,1],hz:[.004,.005,.012],fog:'#05060c',near:300,far:2000,gnd:'#70727c',earth:[-.16,.235,-.96,.085]}),
};
PLACES.duel={...PLACES.sunset,pack:'gl_duel'};

/* ---------------- pitch ---------------- */

function lineQuads() {
  const W = 0.12, parts = [];
  const seg = (x1, z1, x2, z2) => {
    const dx = x2 - x1, dz = z2 - z1, l = Math.hypot(dx, dz);
    const g = new THREE.PlaneGeometry(l, W); g.rotateX(-Math.PI / 2); g.rotateY(-Math.atan2(dz, dx));
    g.translate((x1 + x2) / 2, 0.012, (z1 + z2) / 2); parts.push(g);
  };
  const arc = (cx, cz, r, a0, a1, n = 40) => {
    for (let i = 0; i < n; i++) {
      const a = a0 + (a1 - a0) * i / n, b = a0 + (a1 - a0) * (i + 1) / n;
      seg(cx + Math.cos(a) * r, cz + Math.sin(a) * r, cx + Math.cos(b) * r, cz + Math.sin(b) * r);
    }
  };
  const box = (w, d, z0, dir) => { seg(-w / 2, z0, -w / 2, z0 + d * dir); seg(w / 2, z0, w / 2, z0 + d * dir); seg(-w / 2, z0 + d * dir, w / 2, z0 + d * dir); };
  for (const [z0, dir] of [[0, 1]]) {
    seg(-29, z0, 29, z0);
    box(40.32, 16.5, z0, dir); box(18.32, 5.5, z0, dir);
    const spot = z0 + 11 * dir;
    const da = Math.acos(5.5 / 9.15);
    if (dir > 0) arc(0, spot, 9.15, Math.PI / 2 - (Math.PI / 2 - da), Math.PI / 2 + (Math.PI / 2 - da), 24);
    else arc(0, spot, 9.15, -Math.PI / 2 - (Math.PI / 2 - da), -Math.PI / 2 + (Math.PI / 2 - da), 24);
    const d = new THREE.CircleGeometry(0.13, 16); d.rotateX(-Math.PI / 2); d.translate(0, 0.012, spot); parts.push(d);
  }
  seg(-30, PL / 2, 30, PL / 2);
  arc(0, PL / 2, 9.15, 0, Math.PI * 2, 64);
  const geo = mergeGeometries(parts.map(p => p.index ? p.toNonIndexed() : p).map(p => { p.deleteAttribute("uv"); p.deleteAttribute("normal"); return p; }));
  geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ color: 0xf6f6ee, transparent: true, opacity: 0.92, depthWrite: false }));
  m.receiveShadow = true; m.renderOrder = 1;
  return m;
}

/* ---------------- goal and net ---------------- */

function netTexture() {
  const c = canvas(64, 64), g = c.getContext("2d");
  g.clearRect(0, 0, 64, 64); g.strokeStyle = "rgba(255,255,255,1)"; g.lineWidth = 5;
  g.beginPath(); g.moveTo(0, 32); g.lineTo(32, 0); g.lineTo(64, 32); g.lineTo(32, 64); g.closePath(); g.stroke();
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

function makeGoal() {
  const group = new THREE.Group();
  const white = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive:0x3a4250,roughness: 0.28, metalness: 0.05 });
  const post = new THREE.CylinderGeometry(POST_R, POST_R, GOAL_H + POST_R, 16);
  for (const s of [-1, 1]) {
    const p = new THREE.Mesh(post, white); p.position.set(s * HALF, (GOAL_H + POST_R) / 2, 0); p.castShadow = true; group.add(p);
  }
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(POST_R, POST_R, GOAL_H * 0 + HALF * 2 + POST_R * 2, 16), white);
  bar.rotation.z = Math.PI / 2; bar.position.set(0, GOAL_H, 0); bar.castShadow = true; group.add(bar);
  // back frame
  const grey = new THREE.MeshLambertMaterial({ color: 0xd9dde3 });
  const thin = r => new THREE.CylinderGeometry(r, r, 1, 8);
  const rod = (a, b, r = 0.025) => {
    const m = new THREE.Mesh(thin(r), grey); const d = new THREE.Vector3().subVectors(b, a);
    m.scale.y = d.length(); m.position.copy(a).addScaledVector(d, 0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); group.add(m);
  };
  for (const s of [-1, 1]) {
    rod(new THREE.Vector3(s * HALF, GOAL_H, 0), new THREE.Vector3(s * HALF, 2.1, -1.1));
    rod(new THREE.Vector3(s * HALF, 2.1, -1.1), new THREE.Vector3(s * HALF, 0, -NET_D));
    rod(new THREE.Vector3(s * HALF, 0.02, 0), new THREE.Vector3(s * HALF, 0.02, -NET_D), 0.02);
  }
  rod(new THREE.Vector3(-HALF, 0.02, -NET_D), new THREE.Vector3(HALF, 0.02, -NET_D), 0.02);

  // net: back, roof and sides, pushed out where the ball hits
  const uniforms = { uHit: { value: new THREE.Vector3(0, 1, -5) }, uDir: { value: new THREE.Vector3(0, 0, -1) }, uAmp: { value: 0 } };
  const mat = new THREE.MeshLambertMaterial({ map: netTexture(), emissive:0x2c3644, transparent: true, alphaTest: 0.35, side: THREE.DoubleSide, color: 0xffffff });
  mat.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, uniforms);
    sh.vertexShader = "uniform vec3 uHit, uDir; uniform float uAmp;\n" + sh.vertexShader.replace("#include <begin_vertex>",
      `#include <begin_vertex>
       vec4 wpN = modelMatrix * vec4(transformed, 1.);
       float dN = distance(wpN.xyz, uHit);
       float fall = exp(-dN * dN * 1.6);
       float edge = smoothstep(0.0, 0.25, wpN.y) * smoothstep(0.0, 0.4, ${HALF.toFixed(2)} - abs(wpN.x) + 0.3);
       transformed += uDir * uAmp * fall * edge;`);
  };
  const netGeo = [];
  const quad = (pts, nu, nv, ru, rv) => {
    const g = new THREE.PlaneGeometry(1, 1, nu, nv), p = g.attributes.position, uv = g.attributes.uv;
    for (let i = 0; i < p.count; i++) {
      const u = uv.getX(i), v = uv.getY(i);
      const a = new THREE.Vector3().lerpVectors(pts[0], pts[1], u), b = new THREE.Vector3().lerpVectors(pts[3], pts[2], u);
      const q = new THREE.Vector3().lerpVectors(a, b, v);
      p.setXYZ(i, q.x, q.y, q.z); uv.setXY(i, u * ru, v * rv);
    }
    g.computeVertexNormals(); netGeo.push(g);
  };
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const backTop = 2.1;
  quad([V(-HALF, 0, -NET_D), V(HALF, 0, -NET_D), V(HALF, backTop, -NET_D), V(-HALF, backTop, -NET_D)], 30, 12, 50, 15);
  quad([V(-HALF, backTop, -NET_D), V(HALF, backTop, -NET_D), V(HALF, GOAL_H, 0), V(-HALF, GOAL_H, 0)], 30, 10, 50, 14);
  for (const s of [-1, 1]) quad([V(s * HALF, 0, 0), V(s * HALF, 0, -NET_D), V(s * HALF, backTop, -NET_D), V(s * HALF, GOAL_H, 0)], 10, 12, 14, 16);
  const net = new THREE.Mesh(mergeGeometries(netGeo), mat);
  net.castShadow = false;
  group.add(net); group.userData.mesh=net;
  group.userData.net = uniforms;
  group.userData.look = p => { white.color.set(p.goal || '#ffffff'); white.emissive.set(p.shine ? '#ffffff' : p.goal ? '#000000' : '#3a4250'); white.emissiveIntensity = p.shine || 1; white.metalness = p.steel ? .85 : .05; white.roughness = p.steel ? .22 : p.goal && !p.shine ? .8 : .28; };
  return group;
}

/* ---------------- world ---------------- */

// soft light from the sky and the floodlights, for the kits, boots and ball
function lightMap(renderer, s) { const e = new THREE.Scene, c = h => new THREE.Color(h); e.add(new THREE.Mesh(new THREE.SphereGeometry(10, 24, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: { t: { value: c(s.top) }, m: { value: c(s.mid) }, l: { value: c(s.low) } }, vertexShader: "varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: "varying vec3 d;uniform vec3 t,m,l;void main(){float y=normalize(d).y;vec3 c=y>0.?mix(mix(l,m,smoothstep(0.,.25,y)),t,smoothstep(.2,.8,y)):mix(l*.5,vec3(.07,.17,.05),smoothstep(0.,-.2,y));gl_FragColor=vec4(c,1.);}" })));
  for (const [x, z] of [[7, 5], [-7, 5], [7, -4], [-7, -4]]) { const k = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.3), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, color: new THREE.Color(13, 12.5, 11.5).multiplyScalar(.35 + .65 * s.lamps) })); k.position.set(x, 5, z); k.lookAt(0, 0, 0); e.add(k); }
  const p = new THREE.PMREMGenerator(renderer), t = p.fromScene(e, .02).texture; p.dispose(); return t; }

const glowTex = () => { const c = canvas(64, 64), g = c.getContext("2d"), q = g.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, "rgba(235,242,255,.9)"); q.addColorStop(.25, "rgba(200,215,255,.22)"); q.addColorStop(1, "rgba(200,215,255,0)"); g.fillStyle = q; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); };
// flags in the wind on the edge of the roof
function flagRow(time) { const G = new THREE.Group, cols = ["#f0b01c", "#e2503c", "#1fa088"], geo = new THREE.PlaneGeometry(3.4, 1.9, 14, 4).translate(1.7, 0, 0), pole = new THREE.CylinderGeometry(.06, .06, 5, 6), pm = new THREE.MeshLambertMaterial({ color: "#cfd6e0", fog: false });
  const M = cols.map(c => { const m = new THREE.MeshLambertMaterial({ color: c, side: THREE.DoubleSide, emissive: c, emissiveIntensity: .28 }); m.onBeforeCompile = s => { s.uniforms.uTime = time; s.vertexShader = "uniform float uTime;\n" + s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nfloat k=position.x/3.4;transformed.z+=sin(uTime*7.+position.x*2.2+modelMatrix[3][0])*.30*k;transformed.y+=sin(uTime*5.+position.x*1.6)*.10*k-.25*k*k;"); }; return m; });
  for (let i = 0; i < 9; i++) { const x = -28 + i * 7, p = new THREE.Mesh(pole, pm), f = new THREE.Mesh(geo, M[i % 3]); p.position.set(x, 11.6, -14.6); f.position.set(x, 13.1, -14.6); G.add(p, f); } return G; }

export function buildWorld(renderer, quality) {
  let bloomBy = .2, bloom = null, comp = null, pass = null;
  const scene = new THREE.Scene(), ENV0 = lightMap(renderer, { top: 0x2a3478, mid: 0x7a88be, low: 0xffd0a0, lamps: 1 }); scene.environment = ENV0;
  const hemi = new THREE.HemisphereLight(0xffffff, 0x446622, 1); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffffff, 2.5);
  sun.castShadow = quality.shadows;
  sun.shadow.mapSize.set(quality.shadowSize, quality.shadowSize);
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03; sun.shadow.radius = 3;
  const sc = sun.shadow.camera; sc.near = 1; sc.far = 160; sc.left = -24; sc.right = 24; sc.top = 24; sc.bottom = -24;
  scene.add(sun, sun.target);
  const lines = lineQuads(); scene.add(lines);
  const goal = makeGoal(); scene.add(goal);
  // the coach stands beside the goal, on both sides, and along the touch line
  scene.add(coachBoards([[-7.4, -3.2, .34, 'w', .3, 4.6], [7.4, -3.2, -.34, 'w', .3, 4.6], [-13, 7, 1.1, 's', .3, 2.2], [13, 7, -1.1, 's', .3, 2.2]]));
  const cheer = { value: 0 }, u = { time: { value: 0 }, hype: { value: .1 } }, fw = new THREE.Vector3; let place = null, name0 = "", share = 1, eye = null, glow = null;
  const crowd = [{ visible: true, userData: { share(f) { share = f; const o = place && place.G; if (o && o.fan) o.fan.geometry.instanceCount = Math.floor(o.fan.userData.n * f); } } }];

  // snow or rain in the air, blown by the wind
  let fall = null; const FU = { t: { value: 0 }, k: { value: 1 }, w: { value: 0 } };
  function weather(k) { if (k && !fall) { const N = 1100, g = new THREE.BufferGeometry, a = new Float32Array(N * 3), r = rng(17); for (let i = 0; i < N * 3; i++) a[i] = r(); g.setAttribute("position", new THREE.BufferAttribute(a, 3));
      fall = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: FU, vertexShader: "uniform float t,k,w;varying float a;void main(){vec3 c=cameraPosition,s=vec3(34.,15.,34.);float v=k>1.5?15.:1.5;vec3 q=position*s;q.y-=t*v*(.8+.4*position.x);q.x+=w*t*(k>1.5?1.4:.8)+(k>1.5?0.:sin(t*.8+position.z*40.)*.6);vec3 o=c+vec3(0.,1.,-12.)-s*.5;q=o+mod(q-o,s);vec4 m=viewMatrix*vec4(q,1.);a=smoothstep(.6,3.,-m.z);gl_Position=projectionMatrix*m;gl_PointSize=clamp((k>1.5?150.:62.)/-m.z,1.5,k>1.5?26.:9.);}", fragmentShader: "uniform float k;varying float a;void main(){vec2 p=gl_PointCoord*2.-1.;float d=k>1.5?(1.-smoothstep(.02,.10,abs(p.x)))*(1.-abs(p.y))*.42:(1.-smoothstep(.35,1.,length(p)))*.9;gl_FragColor=vec4(k>1.5?vec3(.78,.88,1.):vec3(1.),d*a);if(gl_FragColor.a<.01)discard;}" }));
      fall.frustumCulled = false; scene.add(fall); } if (fall) { fall.visible = !!k; FU.k.value = k || 1; } }
  // one place at a time: the grass and the sky are there at once, all that stands around comes as soon as it is loaded
  function build(p) {
    const l = p.l, kids = [], own = [], put = o => { scene.add(o); kids.push(o); return o; }, W = { gone: false, G: null, p, sky: null, env: null, flash: 0 };
    const dot = new THREE.DataTexture(new Uint8Array(4), 1, 1); dot.needsUpdate = true; own.push(dot);
    const X0 = 30.9, Z0 = -4, Z1 = 74, gm = turf(p, l, X0 - 1.5, (Z1 - Z0) / 2 - 1.5, dot, { n: X0 / 5.5, along: 1, at: [0, (Z0 + Z1) / 2] });
    const g = new THREE.Mesh(new THREE.PlaneGeometry(X0 * 2, Z1 - Z0).rotateX(-Math.PI / 2).translate(0, 0, (Z0 + Z1) / 2), gm); g.receiveShadow = true; put(g);
    const low = put(new THREE.Mesh(new THREE.PlaneGeometry(400, 400).rotateX(-Math.PI / 2).translate(0, -.3, 0), new THREE.MeshLambertMaterial({ color: p.grass[0] })));
    W.sky = put(skyDome(l)); W.sky.userData.done = () => { if (W.gone) return; W.env = envFrom(renderer, l); scene.environment = W.env.texture; };
    if (l.earth) { const [x, y, z, k] = l.earth, e = put(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ transparent: true, fog: false, depthWrite: false }))), v = new THREE.Vector3(x, y, z).normalize().multiplyScalar(560); e.visible = false; e.renderOrder = -8; e.frustumCulled = false; e.scale.setScalar(560 * k * 2); pic("earth").then(t => { if (t && !W.gone) { e.material.map = t; e.material.needsUpdate = true; e.visible = true; own.push(t); } }); e.onBeforeRender = (r, s, c) => { e.position.copy(c.position).add(v); e.quaternion.copy(c.quaternion); e.updateMatrixWorld(); e.modelViewMatrix.multiplyMatrices(c.matrixWorldInverse, e.matrixWorld); }; }
    if (p.flags) put(flagRow(u.time));
    const load = ground(p.pack, l, u, (navigator.deviceMemory || 8) <= 3 ? 3 : 0).then(G => { if (W.gone) { G.G.traverse(o => o.geometry && o.geometry.dispose()); for (const t of G.own) t.dispose(); return; } W.G = G; put(G.G); low.visible = false; gm.userData.sun(G.sm, G.J.sun); crowd[0].userData.share(share);
      for (const b of G.J.marks.glow || []) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow || (glow = glowTex()), color: b[4] || "#ffffff", blending: THREE.AdditiveBlending, depthWrite: false, fog: false, opacity: b[5] || 1 })); s.position.set(b[0], b[1], b[2]); s.scale.setScalar(b[3]); put(s); } }).catch(e => console.warn("ground", e));
    W.ready = Promise.race([load, new Promise(r => setTimeout(r, 20000))]);
    W.dispose = () => { W.gone = true; for (const k of kids) { scene.remove(k); k.traverse(q => { q.geometry && q.geometry.dispose(); const m = q.material; if (m) { if (m.map && m.map !== glow) m.map.dispose(); m.dispose(); } }); } for (const t of own) t.dispose(); if (W.G) for (const t of W.G.own) t.dispose(); if (W.env) { if (scene.environment === W.env.texture) scene.environment = ENV0; W.env.dispose(); } };
    return W;
  }
  function setSky(name) {
    if (!PLACES[name]) name = "day"; if (name === name0) return; name0 = name; const p = PLACES[name], l = p.l; if (place) place.dispose(); place = build(p);
    { const c = renderer.domElement, mine = place; c.style.transition = 'none'; c.style.opacity = 0; mine.ready.then(() => { if (mine.gone) return; c.style.transition = 'opacity .45s'; c.style.opacity = 1; }); }   // never a half-built stadium
    scene.fog = new THREE.Fog(l.fog, l.near, l.far); hemi.color.set(p.hemi[0]); hemi.groundColor.set(p.hemi[1]); hemi.intensity = p.hemi[2];
    sun.color.set(l.col); sun.intensity = l.int; sun.userData.dir = new THREE.Vector3(...l.sun).normalize();
    lines.material.color.set(p.line || "#f6f6ee"); lines.material.emissive.set(p.glow ? p.line : "#000000"); lines.material.emissiveIntensity = 1.1; goal.userData.look(p);
    renderer.toneMappingExposure = p.ex; scene.environmentIntensity = p.env; bloomBy = p.bloom; if (bloom) bloom.strength = p.bloom; weather(p.fall);
  }

  // the shadow box follows the action: ball, wall and goal
  function aimShadow(center, radius) {
    const d = sun.userData.dir || new THREE.Vector3(0.4, 0.75, -0.55);
    sun.target.position.copy(center);
    sun.position.copy(center).addScaledVector(d, 70);
    sc.left = -radius; sc.right = radius; sc.top = radius; sc.bottom = -radius; sc.updateProjectionMatrix();
  }

  let netAmp = 0, netVel = 0;
  function netHit(p, v) {
    const u = goal.userData.net;
    u.uHit.value.set(p[0], p[1], p[2]);
    const d = new THREE.Vector3(v[0], v[1] * 0.4, v[2]); if (d.lengthSq() < 0.01) d.set(0, 0, -1);
    d.normalize(); u.uDir.value.copy(d);
    netVel = Math.min(9, 2 + Math.hypot(...v) * 0.35);
  }

  function update(t, dt) {
    FU.t.value = t; u.time.value = t; TIME.value = t; u.hype.value += (Math.max(.10, cheer.value) - u.hype.value) * Math.min(1, dt * 5);
    if (place && place.G && place.G.wet && eye) { eye.getWorldDirection(fw); place.G.wet(eye.position, fw); }
    if (place && place.p.flash) { const q = (t * .11) % 1, f = q < .012 || q > .02 && q < .034 ? 1 : 0; place.flash += (f - place.flash) * Math.min(1, dt * (f ? 40 : 9)); place.sky.material.uniforms.k.value = place.p.l.k * (1 + place.flash * 1.5); hemi.intensity = place.p.hemi[2] * (1 + place.flash * .8); }
    // net: a damped spring
    netVel += (-netAmp * 60 - netVel * 7) * dt; netAmp += netVel * dt;
    goal.userData.net.uAmp.value = netAmp;
  }

  // glow around lamps and bright kit; a phone that cannot keep up drops it first
  function render(sc, cam) { if (sc === scene) eye = cam; if (quality.still) return; if (quality.glow === false) return renderer.render(sc, cam);
    if (!comp) { comp = new EffectComposer(renderer, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 })); pass = new RenderPass(sc, cam); bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), bloomBy, .55, .95); comp.addPass(pass); comp.addPass(bloom); comp.addPass(new OutputPass); }
    const v = renderer.getSize(new THREE.Vector2), r = renderer.getPixelRatio(), k = v.x + "/" + v.y + "/" + r; if (k !== comp.k) { comp.k = k; comp.setPixelRatio(r); comp.setSize(v.x, v.y); }
    pass.scene = sc; pass.camera = cam; bloom.strength = sc === scene ? bloomBy : .16; comp.render(); }
  return { render, quality, goal, screen: { visible: true }, crowd, scene, setSky, get ready() { return place ? place.ready : Promise.resolve(); }, info: () => ({ place, name: name0 }), wind: v => { FU.w.value = v; }, aimShadow, netHit, update, cheer, sun };
}

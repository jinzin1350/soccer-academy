import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import {EffectComposer} from 'three/examples/jsm/postprocessing/EffectComposer.js'; import {RenderPass} from 'three/examples/jsm/postprocessing/RenderPass.js'; import {UnrealBloomPass} from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'; import {OutputPass} from 'three/examples/jsm/postprocessing/OutputPass.js';
import {playerGeometry} from './player.js'; import {makeBones,applyPose,defaultPose,F} from './rig.js'; import meta from './player-meta.json';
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
function colored(geo, color) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  const c = new THREE.Color(color), n = g.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
  g.setAttribute("color", new THREE.BufferAttribute(a, 3));
  return g;
}

/* ---------------- sky ---------------- */

const SKIES = {
  day: { top: 0x2f7fd8, mid: 0x7cc0f2, low: 0xd3ecfb, sun: [0.55, 0.8, 0.45], sunCol: 0xfff1d2, sunI: 3.0, hemi: [0xd6ecff, 0x5f8a45, 0.75], fog: 0xbfe0f7, exposure: 1.0, lamps: 0, env: .62, crowd: .92, bloom: .12 },
  sunset: { top: 0x2a3478, mid: 0x7a559e, low: 0xffa06a, sun: [-0.75, 0.5, 0.55], sunCol: 0xffc48a, sunI: 2.9, hemi: [0xe7b0c8, 0x54485a, 0.62], fog: 0xb8647c, exposure: 1.0, lamps: 0.7, env: .6, crowd: .72, bloom: .26 },
  night: { top: 0x070b26, mid: 0x15225c, low: 0x3a4a9a, sun: [0.35, 0.85, 0.45], sunCol: 0xf2f5ff, sunI: 2.9, hemi: [0x9fb4ff, 0x2a3358, 0.62], fog: 0x1b2a62, exposure: 1.05, lamps: 1, env: .55, crowd: .50, bloom: .30 },
  snow: { top: 0x6f9fd0, mid: 0xb4d2ec, low: 0xf0f6fc, sun: [0.5, 0.62, 0.5], sunCol: 0xfff3e0, sunI: 2.0, hemi: [0xe6f1ff, 0x9fb4c8, 0.80], fog: 0xdce9f5, exposure: .92, lamps: 0, env: .6, crowd: .92, bloom: .06, g: [[.60, .70, .80], [.74, .82, .90]], line: 0x1f5fc4, fall: 1, seat: [7, 5.5, 2.6] },
  storm: { top: 0x1d2c40, mid: 0x43586c, low: 0x8a9ba4, sun: [-0.4, 0.8, 0.45], sunCol: 0xcfe0ee, sunI: 1.7, hemi: [0xb6c9d8, 0x3a4c44, 0.85], fog: 0x66798a, exposure: 1.0, lamps: .9, env: .7, crowd: .62, bloom: .26, g: [[.050, .165, .070], [.078, .225, .088]], fall: 2, seat: [1.5, 1.6, .85] },
  beach: { top: 0x1390d8, mid: 0x5cc8ee, low: 0xffe9c4, sun: [0.55, 0.8, 0.35], sunCol: 0xfff0cc, sunI: 3.0, hemi: [0xdff4ff, 0xc09a58, 0.72], fog: 0xcfeef8, exposure: .95, lamps: 0, env: .6, crowd: .95, bloom: .10, g: [[.62, .44, .21], [.74, .55, .29]], line: 0x1766c8, seat: [9, 4.2, .9] },
  neon: { top: 0x0a0420, mid: 0x2b0d57, low: 0xb02a8c, sun: [0.3, 0.85, 0.45], sunCol: 0xe6ecff, sunI: 2.6, hemi: [0xb59cff, 0x103c5a, 0.75], fog: 0x4a1766, exposure: 1.05, lamps: 1, env: .55, crowd: .55, bloom: .42, g: [[.012, .105, .165], [.020, .155, .215]], line: 0x38fff0, stars: 1, seat: [2.6, .35, 1.7] },
  moon: { top: 0x020308, mid: 0x060812, low: 0x141a30, sun: [-0.6, 0.6, 0.5], sunCol: 0xffffff, sunI: 3.3, hemi: [0x8fa4d8, 0x3a3d48, 0.55], fog: 0x0a0d18, exposure: 1.05, lamps: .8, env: .45, crowd: .46, bloom: .30, g: [[.23, .24, .28], [.32, .33, .38]], stars: 1, earth: 1, seat: [1.7, 1.15, .62] },
};
const GREEN = [[.088, .245, .050], [.135, .335, .070]], ground = { a: { value: new THREE.Vector3(...GREEN[0]) }, b: { value: new THREE.Vector3(...GREEN[1]) }, w: { value: 1 } };

function makeSky() {
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { top: { value: new THREE.Color() }, mid: { value: new THREE.Color() }, low: { value: new THREE.Color() },
      sunDir: { value: new THREE.Vector3() }, sunCol: { value: new THREE.Color() }, stars: { value: 0 } },
    vertexShader: `varying vec3 vDir; void main(){ vDir = normalize(position); vec4 p = modelViewMatrix * vec4(position,1.); gl_Position = projectionMatrix * p; gl_Position.z = gl_Position.w; }`,
    fragmentShader: `uniform vec3 top, mid, low, sunCol, sunDir; uniform float stars; varying vec3 vDir;
      float h(vec3 p){ return fract(sin(dot(p, vec3(12.9898,78.233,45.164)))*43758.5453); }
      void main(){ float y = vDir.y;
        vec3 c = mix(low, mid, smoothstep(-0.02, 0.18, y)); c = mix(c, top, smoothstep(0.18, 0.75, y));
        float s = max(dot(vDir, normalize(sunDir)), 0.);
        c += sunCol * (pow(s, 600.) * 2.5 + pow(s, 12.) * 0.25) * (1. - stars);
        if (stars > 0.) { vec3 q = vDir * 130., f = fract(q) - .5; float id = h(floor(q)); float st = step(0.985, id) * smoothstep(.22, .0, length(f)) * smoothstep(0.04, 0.3, y) * (.35 + .65 * fract(id * 517.)); c += vec3(st) * stars * 0.9; }
        gl_FragColor = vec4(c, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const m = new THREE.Mesh(new THREE.SphereGeometry(400, 32, 16), mat);
  m.renderOrder = -10; m.frustumCulled = false;
  return m;
}

/* ---------------- pitch ---------------- */

function grassMaterial(outer) {
  const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .92, metalness: 0, envMapIntensity: .35 });
  m.onBeforeCompile = sh => {
    sh.uniforms.gA = ground.a; sh.uniforms.gB = ground.b; sh.uniforms.gW = ground.w;
    sh.vertexShader = "varying vec3 vG;\n" + sh.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nvG=(modelMatrix*vec4(position,1.)).xyz;");
    sh.fragmentShader = `varying vec3 vG; uniform vec3 gA, gB; uniform float gW; float gh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float gn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(gh(i),gh(i+vec2(1,0)),f.x),mix(gh(i+vec2(0,1)),gh(i+vec2(1,1)),f.x),f.y);}\n` + sh.fragmentShader.replace("#include <color_fragment>",
      `float gd=length(vViewPosition),near=smoothstep(26.,4.,gd),mid=smoothstep(75.,14.,gd);
       float band=smoothstep(-.06,.06,sin(vG.z*3.14159/5.5)); float cross_=smoothstep(-.06,.06,sin(vG.x*3.14159/5.5));
       vec3 g=mix(gA,gB,band*.75+cross_*.25);
       float n=gn(vG.xz*.35)*.6+gn(vG.xz*1.3)*.4; g*=.84+.32*n; g=mix(g,g*vec3(1.28,1.08,.70),smoothstep(.55,.9,gn(vG.xz*.21+7.))*.35*gW);
       float b1=gn(vG.xz*vec2(62.,20.)),b2=gn(vG.zx*vec2(88.,31.)+3.); g*=mix(1.,.74+.52*b1*b2*1.9,near*.85); g*=mix(1.,.86+.28*gn(vG.xz*9.),mid);
       float wear=smoothstep(1.7,.2,length((vG.xz-vec2(0.,.55))*vec2(.42,1.15)))*.55+smoothstep(.55,.1,length(vG.xz-vec2(0.,11.12)))*.5; g=mix(g,vec3(.23,.19,.085)*(.8+.4*b1),wear*gW*(.45+.55*gn(vG.xz*6.)));
       diffuseColor.rgb=g${outer ? "*.72" : ""};`);
  };
  m.customProgramCacheKey = () => "grass" + !!outer;
  return m;
}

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
  for (const [z0, dir] of [[0, 1], [PL, -1]]) {
    seg(-PW / 2, z0, PW / 2, z0);
    box(40.32, 16.5, z0, dir); box(18.32, 5.5, z0, dir);
    const spot = z0 + 11 * dir;
    const da = Math.acos(5.5 / 9.15);
    if (dir > 0) arc(0, spot, 9.15, Math.PI / 2 - (Math.PI / 2 - da), Math.PI / 2 + (Math.PI / 2 - da), 24);
    else arc(0, spot, 9.15, -Math.PI / 2 - (Math.PI / 2 - da), -Math.PI / 2 + (Math.PI / 2 - da), 24);
    const d = new THREE.CircleGeometry(0.13, 16); d.rotateX(-Math.PI / 2); d.translate(0, 0.012, spot); parts.push(d);
    for (const sx of [-1, 1]) arc(sx * PW / 2, z0, 1, dir > 0 ? (sx > 0 ? Math.PI / 2 : 0) : (sx > 0 ? Math.PI : -Math.PI / 2), dir > 0 ? (sx > 0 ? Math.PI : Math.PI / 2) : (sx > 0 ? 1.5 * Math.PI : 0), 8);
  }
  seg(-PW / 2, 0, -PW / 2, PL); seg(PW / 2, 0, PW / 2, PL);
  seg(-PW / 2, PL / 2, PW / 2, PL / 2);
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
  return group;
}

/* ---------------- stands, crowd, boards ---------------- */

function boardTexture(ads) {
  const c = canvas(2048, 128), g = c.getContext("2d");
  ads.forEach(([t, bg, fg], i) => {
    g.fillStyle = bg; g.fillRect(i * 512, 0, 512, 128);
    g.fillStyle = fg; g.font = "400 66px Lilita, Arial Black, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
    g.fillText(t, i * 512 + 256, 68, 480);
  });
  const t = tex(c); t.wrapS = THREE.RepeatWrapping;
  return t;
}

const SHIRTS = [0x0c69b8, 0x0c69b8, 0x0c69b8, 0xffffff, 0xffffff, 0xffd60a, 0xe63946, 0xff8c1a, 0x2a9d8f, 0x7b2cbf, 0x38e07b, 0xf72585, 0x111111];
const SKINC = [0xf1c7a3, 0xe0ac86, 0xc68b62, 0x9c6644, 0x6f4a32];

// The crowd is made of the same people as the players: each pose is drawn once into a small picture,
// and every seat shows one of those pictures. Red holds skin, green shirt, blue hair and trousers.
function posed(pose) { const g = playerGeometry("crowd"), n = g.attributes.position.count, b = makeBones('C'); applyPose(b, pose, 'C'); for (const x of b) x.updateMatrix();
  const rest = meta.names.map(k => new THREE.Vector3(...meta.kinds.C.bones[k])), P = new Float32Array(n * 3), N = new Float32Array(n * 3), Z = new Float32Array(n), v = new THREE.Vector3, q = new THREE.Vector3, o = new THREE.Vector3, m = new THREE.Vector3, w0 = new THREE.Vector3;
  for (let i = 0; i < n; i++) { v.fromBufferAttribute(g.attributes.position, i); w0.fromBufferAttribute(g.attributes.normal, i); o.set(0, 0, 0); m.set(0, 0, 0); for (let k = 0; k < 4; k++) { const w = g.attributes.skinWeight.getComponent(i, k); if (!w) continue; const j = g.attributes.skinIndex.getComponent(i, k); q.copy(v).sub(rest[j]).applyMatrix4(b[j].matrix); o.addScaledVector(q, w); q.copy(w0).applyQuaternion(b[j].quaternion); m.addScaledVector(q, w); } o.toArray(P, i * 3); m.normalize().toArray(N, i * 3); Z[i] = g.attributes.za.getX(i); }
  const r = new THREE.BufferGeometry; r.setAttribute("position", new THREE.BufferAttribute(P, 3)); r.setAttribute("normal", new THREE.BufferAttribute(N, 3)); r.setAttribute("zone", new THREE.BufferAttribute(Z, 1)); r.setIndex(g.index); return r; }
function people(renderer, spots, r, uni) {
  const C = 8, CW = 128, CH = 192, rt = new THREE.WebGLRenderTarget(C * CW, CH, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, samples: 4 }), sc = new THREE.Scene, cam = new THREE.OrthographicCamera(0, C, 1.95, 0, .1, 10); cam.position.z = 5;
  const mat = new THREE.ShaderMaterial({ side: THREE.DoubleSide, vertexShader: "attribute float zone;varying float z;varying vec3 n,p;void main(){z=zone;n=normalize(mat3(modelMatrix)*normal);p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: "varying float z;varying vec3 n,p;void main(){float l=.45+.55*max(0.,dot(normalize(n),normalize(vec3(.35,.8,.55))))+.12*n.z;vec3 c=z<.5?(p.y>1.46?vec3(0.,0.,1.):vec3(1.,0.,0.)):z<1.5?vec3(0.,1.,0.):vec3(0.,0.,1.);gl_FragColor=vec4(c*l,1.);}" });
  for (let i = 0; i < C; i++) { const p = defaultPose(), up = i > 3; p[F.py] = -.02; p[F.hyaw] = [.3, -.4, .1, 0][i % 4]; p[F.croll] = [.08, -.06, 0, .1][i % 4];
    if (up) { const a = [2.75, 2.5, 2.9, 2.2][i - 4]; p[F.AL] = a; p[F.AR] = i === 6 ? .5 : a - .15; p[F.AL + 1] = p[F.AR + 1] = [.4, .75, .3, .5][i - 4]; p[F.AL + 3] = p[F.AR + 3] = [.4, .2, .6, 1.2][i - 4]; } else { p[F.AL] = p[F.AR] = [.3, 1.0, .9, .6][i]; p[F.AL + 3] = p[F.AR + 3] = [.4, 1.3, 1.9, 1.5][i]; p[F.AL + 2] = p[F.AR + 2] = [0, .8, 1.1, .9][i]; }
    const m = new THREE.Mesh(posed(p), mat); m.position.x = i + .5; m.rotation.y = [.15, -.2, 0, .1][i % 4]; sc.add(m); }
  const old = renderer.getRenderTarget(), cc = renderer.getClearColor(new THREE.Color).clone(), ca = renderer.getClearAlpha(); renderer.setRenderTarget(rt); renderer.setClearColor(0, 0); renderer.clear(); renderer.render(sc, cam); renderer.setRenderTarget(old); renderer.setClearColor(cc, ca); sc.traverse(o => o.geometry && o.geometry.dispose()); mat.dispose();
  const g = new THREE.InstancedBufferGeometry, q = new THREE.PlaneGeometry(1, 1.95); q.translate(0, .975, 0); g.index = q.index; g.attributes.position = q.attributes.position; g.attributes.uv = q.attributes.uv; const n = spots.length, A = new Float32Array(n * 4), S = new Float32Array(n * 3), K = new Float32Array(n * 3), D = new Float32Array(n * 3), c = new THREE.Color, darks = [0x1a2140, 0x3a2f55, 0x20303c, 0x2a1a14, 0x120e10];
  // seats fill in a mixed order, so a small ground looks half empty everywhere rather than cut off
  for (let i = n - 1; i > 0; i--) { const j = r() * (i + 1) | 0;[spots[i], spots[j]] = [spots[j], spots[i]]; }
  spots.forEach((s, i) => { A.set([s[0], s[1] - .62, s[2], s[4]], i * 4); c.setHex(SHIRTS[r() * SHIRTS.length | 0]).toArray(S, i * 3); c.setHex(SKINC[r() * SKINC.length | 0]).toArray(K, i * 3); c.setHex(darks[r() * darks.length | 0]).toArray(D, i * 3); });
  g.setAttribute("iA", new THREE.InstancedBufferAttribute(A, 4)); g.setAttribute("iS", new THREE.InstancedBufferAttribute(S, 3)); g.setAttribute("iK", new THREE.InstancedBufferAttribute(K, 3)); g.setAttribute("iD", new THREE.InstancedBufferAttribute(D, 3)); g.instanceCount = n;
  const M = new THREE.ShaderMaterial({ fog: true, uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), map: { value: rt.texture }, uTime: uni.uTime, uCheer: uni.uCheer, uDim: uni.uDim },
    vertexShader: `attribute vec4 iA;attribute vec3 iS,iK,iD;uniform float uTime,uCheer;varying vec2 u;varying vec3 a,b,c;
      #include <fog_pars_vertex>
      float h(float n){return fract(sin(n)*43758.5453);}
      void main(){float id=h(iA.x*12.9898+iA.z*78.233+iA.y*3.1);float up=step(id*.9+.05,uCheer+.06+.05*sin(uTime*.6+iA.x*.15));float t=uTime*(5.+id*3.)+id*40.;vec3 p=position*(.90+.16*id);p.y+=max(0.,sin(t))*(.015+.24*uCheer*up);p.x+=sin(t*.5)*.03*p.y;float col=floor(h(id*91.7)*4.)+4.*up;u=vec2((uv.x+col)/8.,uv.y);a=iK;b=iS;c=iD;float co=cos(iA.w),si=sin(iA.w);vec3 w=vec3(p.x*co,p.y,-p.x*si)+iA.xyz;vec4 mvPosition=viewMatrix*vec4(w,1.);gl_Position=projectionMatrix*mvPosition;
      #include <fog_vertex>
      }`,
    fragmentShader: `uniform sampler2D map;uniform float uDim;varying vec2 u;varying vec3 a,b,c;
      #include <fog_pars_fragment>
      void main(){vec4 t=texture2D(map,u);if(t.a<.45)discard;t.rgb/=t.a;gl_FragColor=vec4((a*t.r+b*t.g+c*t.b)*uDim,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      #include <fog_fragment>
      }` });
  const m = new THREE.Mesh(g, M); m.frustumCulled = false; m.userData.total = n; m.userData.share = f => { g.instanceCount = Math.floor(n * f); }; return m;
}

function stands(scene, cheer, renderer, ads) {
  const seatMat = new THREE.MeshLambertMaterial({ vertexColors: true });
  const parts = [], seats = [];
  // a stand is a run of steps; seats are recorded for the crowd
  const stand = (cx, cz, along, rot, rows, step = 0.85, rise = 0.5, base = 1.6, roof = true) => {
    const cos = Math.cos(rot), sin = Math.sin(rot);
    const put = (g, lx, ly, lz) => { g.rotateY(rot); g.translate(cx + lx * cos + lz * sin, ly, cz - lx * sin + lz * cos); parts.push(g); };
    put(colored(new THREE.BoxGeometry(along, base, 0.6), 0x222f5c), 0, base / 2, 0);
    for (let r = 0; r < rows; r++) {
      const y = base + r * rise, z = 0.3 + r * step;
      put(colored(new THREE.BoxGeometry(along, rise, step + 0.02), r % 2 ? 0x27408a : 0x1f3474), 0, y + rise / 2 - rise, z + step / 2);
      seats.push({ cx, cz, cos, sin, along, y, z: z + step * 0.55 });
    }
    const top = base + rows * rise, back = 0.3 + rows * step;
    put(colored(new THREE.BoxGeometry(along, top + 3, 0.6), 0x1d2850), 0, (top + 3) / 2, back + 0.3);
    if (roof) {
      put(colored(new THREE.BoxGeometry(along + 2, 0.5, back * 0.75), 0x3a4680), 0, top + 6, back - back * 0.37);
      for (let x = -along / 2; x <= along / 2; x += along / 6) put(colored(new THREE.BoxGeometry(0.4, 6, 0.4), 0x59659a), x, top + 3, back);
    }
  };
  stand(0, -9.5, 96, Math.PI, 16, .85, .5, 1.6, false);           // behind the goal
  stand(-PW / 2 - 6, 30, 88, -Math.PI / 2, 14); // left side
  stand(PW / 2 + 6, 30, 88, Math.PI / 2, 14);   // right side
  stand(0, PL + 9.5, 96, 0, 14, 0.85, 0.5, 1.6, true);   // far end
  // corners
  stand(-44, -6, 22, Math.PI + 0.75, 14, 0.85, 0.5, 1.6, false);
  stand(44, -6, 22, Math.PI - 0.75, 14, 0.85, 0.5, 1.6, false);
  const geo = mergeGeometries(parts);
  const sm = new THREE.Mesh(geo, seatMat); sm.receiveShadow = true;
  scene.add(sm);

  // crowd: two instanced meshes (body and head), bounced in the vertex shader
  const r = rng(99);
  const spots = [];
  for (const s of seats) {
    for (let x = -s.along / 2 + 0.4; x < s.along / 2 - 0.3; x += 0.62) {
      if (r() < 0.07) continue;
      const lx = x + (r() - 0.5) * 0.15, lz = s.z + (r() - 0.5) * 0.1;
      // seats point back into the stand; a stand rotated by rot has its local +z going away from the pitch
      const wx = s.cx + lx * s.cos + lz * s.sin, wz = s.cz - lx * s.sin + lz * s.cos;
      spots.push([wx, s.y, wz, r(), Math.atan2(-s.sin, -s.cos)]);
    }
  }
  const uni = { uTime: { value: 0 }, uCheer: cheer, uDim: { value: 1 } };
  const B = people(renderer, spots, r, uni); scene.add(B);

  // flags along the top of the stand behind the goal
  const flagCols = [[0x0c69b8, 0xffffff], [0xffd60a, 0x0c69b8], [0xe63946, 0xffffff], [0x38e07b, 0x111111], [0xff8c1a, 0xffffff], [0x7b2cbf, 0xffd60a]];
  const flagGeo = new THREE.PlaneGeometry(2.4, 1.5, 12, 4); flagGeo.translate(1.2, 0, 0);
  const flags = [];
  const flagMat = c => {
    const cv = canvas(64, 32), g = cv.getContext("2d");
    g.fillStyle = "#" + c[0].toString(16).padStart(6, "0"); g.fillRect(0, 0, 64, 32);
    g.fillStyle = "#" + c[1].toString(16).padStart(6, "0"); g.fillRect(0, 11, 64, 10);
    const m = new THREE.MeshLambertMaterial({ map: tex(cv), side: THREE.DoubleSide });
    m.onBeforeCompile = sh => {
      sh.uniforms.uTime = uni.uTime;
      sh.vertexShader = "uniform float uTime;\n" + sh.vertexShader.replace("#include <begin_vertex>",
        `#include <begin_vertex>
         float k = position.x / 2.4;
         transformed.z += sin(uTime * 4.0 + position.x * 2.5 + modelMatrix[3][0]) * 0.22 * k;
         transformed.y += sin(uTime * 3.0 + position.x * 1.7) * 0.06 * k;`);
    };
    return m;
  };
  const poleGeo = new THREE.CylinderGeometry(0.05, 0.05, 4, 6);
  const poleMat = new THREE.MeshLambertMaterial({ color: 0xcccccc });
  for (let i = 0; i < 9; i++) {
    const x = -40 + i * 10, base = 1.6 + 16 * 0.5 - .45;
    const pole = new THREE.Mesh(poleGeo, poleMat); pole.position.set(x, base + 2, -23); scene.add(pole);
    const f = new THREE.Mesh(flagGeo, flagMat(flagCols[i % flagCols.length])); f.position.set(x, base + 3.2, -23); scene.add(f); flags.push(f);
  }

  // advertising boards around the pitch
  const bt = boardTexture(ads);
  const bm = new THREE.MeshBasicMaterial({ map: bt });
  const boardGeo = (len) => { const g = new THREE.BoxGeometry(len, 0.95, 0.12); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * len / 16); return g; };
  for(const side of [-1,1]){
 const back=new THREE.Mesh(boardGeo(23),bm);back.position.set(side*18.5,.48,-4.7);scene.add(back)}
 const screen=new THREE.Mesh(new THREE.BoxGeometry(14,1.5,.12),new THREE.MeshLambertMaterial({color:0x16275a}));screen.position.set(0,.74,-4.7);scene.add(screen);
  for (const s of [-1, 1]) {
    const side = new THREE.Mesh(boardGeo(56), bm); side.position.set(s * (PW / 2 + 3.2), 0.48, 26); side.rotation.y = Math.PI / 2; scene.add(side);
  }
  // camera platforms and a little dugout colour
  return { screen, seats: seatMat, crowd:[B], uni, ledTex: bt, flags };
}

function floodlights(scene) {
  const group = new THREE.Group();
  const pole = new THREE.MeshLambertMaterial({ color: 0x9aa4b2 });
  const lampMat = new THREE.MeshBasicMaterial({ color: 0xfffbe8 });
  const glowTex = (() => { const c = canvas(64, 64), g = c.getContext("2d"); const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, "rgba(255,250,230,1)"); gr.addColorStop(0.25, "rgba(255,240,200,0.45)"); gr.addColorStop(1, "rgba(255,240,200,0)");
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
  const glows = [];
  for (const [x, z] of [[-52, -22], [52, -22], [-52, 70], [52, 70]]) {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.8, 42, 8), pole); p.position.set(x, 21, z); group.add(p);
    const head = new THREE.Group(); head.position.set(x, 43, z); head.lookAt(0, 0, 20);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(8, 5, 0.6), pole); head.add(frame);
    for (let i = 0; i < 4; i++) for (let k = 0; k < 3; k++) {
      const l = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.2), lampMat); l.position.set(-2.8 + i * 1.85, -1.5 + k * 1.5, 0.32); head.add(l);
    }
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, color: 0xffffff }));
    s.scale.set(26, 26, 1); s.position.set(x, 43, z); group.add(s); glows.push(s);
    group.add(head);
  }
  scene.add(group);
  return { group, glows, lampMat };
}

function clouds(scene) {
  const c = canvas(128, 64), g = c.getContext("2d");
  for (let i = 0; i < 14; i++) {
    const x = 20 + Math.random() * 88, y = 24 + Math.random() * 18, r = 10 + Math.random() * 14;
    const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, "rgba(255,255,255,0.9)"); gr.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
  }
  const t = new THREE.CanvasTexture(c);
  const list = [];
  const r = rng(3);
  for (let i = 0; i < 9; i++) {
    const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, fog: false }));
    const a = -Math.PI * 0.95 + r() * Math.PI * 0.9;
    m.position.set(Math.cos(a) * 300, 60 + r() * 70, -Math.abs(Math.sin(a)) * 300 - 40);
    m.scale.set(120 + r() * 80, 40 + r() * 20, 1);
    scene.add(m); list.push(m);
  }
  return list;
}

/* ---------------- world ---------------- */

// soft light from the sky and the floodlights, for the kits, boots and ball
function lightMap(renderer, s) { const e = new THREE.Scene, c = h => new THREE.Color(h); e.add(new THREE.Mesh(new THREE.SphereGeometry(10, 24, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: { t: { value: c(s.top) }, m: { value: c(s.mid) }, l: { value: c(s.low) } }, vertexShader: "varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: "varying vec3 d;uniform vec3 t,m,l;void main(){float y=normalize(d).y;vec3 c=y>0.?mix(mix(l,m,smoothstep(0.,.25,y)),t,smoothstep(.2,.8,y)):mix(l*.5,vec3(.07,.17,.05),smoothstep(0.,-.2,y));gl_FragColor=vec4(c,1.);}" })));
  for (const [x, z] of [[7, 5], [-7, 5], [7, -4], [-7, -4]]) { const k = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.3), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, color: new THREE.Color(13, 12.5, 11.5).multiplyScalar(.35 + .65 * s.lamps) })); k.position.set(x, 5, z); k.lookAt(0, 0, 0); e.add(k); }
  const p = new THREE.PMREMGenerator(renderer), t = p.fromScene(e, .02).texture; p.dispose(); return t; }

export function buildWorld(renderer, quality, ads) {
  const envs = {}; let bloomBy = .2, bloom = null, comp = null, pass = null;
  const scene = new THREE.Scene();
  const sky = makeSky(); scene.add(sky);
  scene.fog = new THREE.Fog(0xcfe7fb, 90, 330);

  const hemi = new THREE.HemisphereLight(0xffffff, 0x446622, 1); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffffff, 2.5);
  sun.castShadow = quality.shadows;
  sun.shadow.mapSize.set(quality.shadowSize, quality.shadowSize);
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03; sun.shadow.radius = 3;
  const sc = sun.shadow.camera; sc.near = 1; sc.far = 160; sc.left = -24; sc.right = 24; sc.top = 24; sc.bottom = -24;
  scene.add(sun, sun.target);

  // pitch with the surround
  const pitch = new THREE.Mesh(new THREE.PlaneGeometry(PW, PL), grassMaterial(false));
  pitch.rotation.x = -Math.PI / 2; pitch.position.set(0, 0, PL / 2); pitch.receiveShadow = true; scene.add(pitch);
  const surround = new THREE.Mesh(new THREE.PlaneGeometry(PW + 30, PL + 30), grassMaterial(true));
  surround.rotation.x = -Math.PI / 2; surround.position.set(0, -0.01, PL / 2); surround.receiveShadow = true; scene.add(surround);
  const track = new THREE.Mesh(new THREE.PlaneGeometry(PW + 70, PL + 70), new THREE.MeshLambertMaterial({ color: 0x1c2440 }));
  track.rotation.x = -Math.PI / 2; track.position.set(0, -0.03, PL / 2); scene.add(track);
  const lines = lineQuads(); scene.add(lines);

  const goal = makeGoal(); scene.add(goal);
  const cheer = { value: 0 };
  const st = stands(scene, cheer, renderer, ads);
  const lights = floodlights(scene);
  const cl = clouds(scene);

  // snow or rain in the air, blown by the wind; the earth, seen from the moon
  let fall = null, earth = null; const FU = { t: { value: 0 }, k: { value: 1 }, w: { value: 0 } };
  function weather(k) { if (k && !fall) { const N = 1100, g = new THREE.BufferGeometry, a = new Float32Array(N * 3), r = rng(17); for (let i = 0; i < N * 3; i++) a[i] = r(); g.setAttribute("position", new THREE.BufferAttribute(a, 3));
      fall = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: FU, vertexShader: "uniform float t,k,w;varying float a;void main(){vec3 c=cameraPosition,s=vec3(34.,15.,34.);float v=k>1.5?15.:1.5;vec3 q=position*s;q.y-=t*v*(.8+.4*position.x);q.x+=w*t*(k>1.5?1.4:.8)+(k>1.5?0.:sin(t*.8+position.z*40.)*.6);vec3 o=c+vec3(0.,1.,-12.)-s*.5;q=o+mod(q-o,s);vec4 m=viewMatrix*vec4(q,1.);a=smoothstep(.6,3.,-m.z);gl_Position=projectionMatrix*m;gl_PointSize=clamp((k>1.5?150.:62.)/-m.z,1.5,k>1.5?26.:9.);}", fragmentShader: "uniform float k;varying float a;void main(){vec2 p=gl_PointCoord*2.-1.;float d=k>1.5?(1.-smoothstep(.02,.10,abs(p.x)))*(1.-abs(p.y))*.42:(1.-smoothstep(.35,1.,length(p)))*.9;gl_FragColor=vec4(k>1.5?vec3(.78,.88,1.):vec3(1.),d*a);if(gl_FragColor.a<.01)discard;}" }));
      fall.frustumCulled = false; scene.add(fall); } if (fall) { fall.visible = !!k; FU.k.value = k || 1; } }
  function planet(on) { if (on && !earth) { const c = canvas(256, 256), g = c.getContext("2d"), r = rng(5); g.fillStyle = "#1c6fd0"; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 26; i++) { g.fillStyle = i % 3 ? "#3fa35a" : "#b79a5c"; g.beginPath(); g.ellipse(r() * 256, 40 + r() * 176, 8 + r() * 26, 6 + r() * 18, r() * 3, 0, 7); g.fill(); } g.fillStyle = "rgba(255,255,255,.72)"; for (let i = 0; i < 34; i++) { g.beginPath(); g.ellipse(r() * 256, r() * 256, 10 + r() * 34, 2 + r() * 5, r() * .6 - .3, 0, 7); g.fill(); }
      earth = new THREE.Mesh(new THREE.SphereGeometry(20, 32, 24), new THREE.MeshLambertMaterial({ map: tex(c), emissive: 0x16305a, fog: false })); earth.position.set(-62, 62, -210); scene.add(earth); } if (earth) earth.visible = !!on; }
  function setSky(name) {
    const s = SKIES[name] || SKIES.day;
    const u = sky.material.uniforms;
    u.top.value.setHex(s.top); u.mid.value.setHex(s.mid); u.low.value.setHex(s.low);
    u.sunDir.value.set(...s.sun).normalize(); u.sunCol.value.setHex(s.sunCol); u.stars.value = name === "night" || s.stars ? 1 : 0;
    const g = s.g || GREEN; ground.a.value.set(...g[0]); ground.b.value.set(...g[1]); ground.w.value = s.g ? 0 : 1; lines.material.color.setHex(s.line || 0xf6f6ee); st.seats.color.setRGB(...(s.seat || [1, 1, 1])); surround.visible = true; weather(s.fall); planet(s.earth);
    scene.fog.color.setHex(s.fog);
    hemi.color.setHex(s.hemi[0]); hemi.groundColor.setHex(s.hemi[1]); hemi.intensity = s.hemi[2];
    sun.color.setHex(s.sunCol); sun.intensity = s.sunI;
    sun.userData.dir = new THREE.Vector3(...s.sun).normalize();
    renderer.toneMappingExposure = s.exposure;
    lights.glows.forEach(g => { g.visible = s.lamps > 0; g.material.opacity = s.lamps; });
    if (s.lamps) lights.lampMat.color.setRGB(3.6, 3.5, 3.2); else lights.lampMat.color.setHex(0xbfc6cf);
    st.uni.uDim.value = s.crowd; scene.environment = envs[name] || (envs[name] = lightMap(renderer, s)); scene.environmentIntensity = s.env; bloomBy = s.bloom; if (bloom) bloom.strength = s.bloom;
    cl.forEach(c => { c.visible = name !== "night" && !s.stars && name !== "storm"; c.material.color.setHex(name === "sunset" ? 0xd98aa0 : 0xffffff); });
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
    FU.t.value = t; if (earth) earth.rotation.y = t * .03;
    st.uni.uTime.value = t;
    st.ledTex.offset.x = (t * 0.02) % 1;
    // net: a damped spring
    netVel += (-netAmp * 60 - netVel * 7) * dt; netAmp += netVel * dt;
    goal.userData.net.uAmp.value = netAmp;
  }

  // glow around lamps and bright kit; a phone that cannot keep up drops it first
  function render(sc, cam) { if (quality.still) return; if (quality.glow === false) return renderer.render(sc, cam);
    if (!comp) { comp = new EffectComposer(renderer, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 })); pass = new RenderPass(sc, cam); bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), bloomBy, .55, .95); comp.addPass(pass); comp.addPass(bloom); comp.addPass(new OutputPass); }
    const v = renderer.getSize(new THREE.Vector2), r = renderer.getPixelRatio(), k = v.x + "/" + v.y + "/" + r; if (k !== comp.k) { comp.k = k; comp.setPixelRatio(r); comp.setSize(v.x, v.y); }
    pass.scene = sc; pass.camera = cam; bloom.strength = sc === scene ? bloomBy : .16; comp.render(); }
  return { render, quality, goal, screen:st.screen, crowd:st.crowd, scene, setSky, wind: v => { FU.w.value = v; }, aimShadow, netHit, update, cheer, sun };
}

import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { HALF, GOAL_H, POST_R, NET_D, rng } from "./physics.js";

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
  day: { top: 0x3f8fe0, mid: 0x8cc8f5, low: 0xd9efff, sun: [0.4, 0.75, -0.55], sunCol: 0xfff3d6, sunI: 2.6, hemi: [0xdff1ff, 0x4f7a32, 1.15], fog: 0xcfe7fb, exposure: 1.0, lamps: 0 },
  sunset: { top: 0x2e3f86, mid: 0xe8845a, low: 0xffc27a, sun: [-0.8, 0.28, -0.55], sunCol: 0xffb36b, sunI: 2.4, hemi: [0xffd2a8, 0x3d4f2a, 0.95], fog: 0xf0a477, exposure: 1.0, lamps: 0.5 },
  night: { top: 0x050a1c, mid: 0x0e1d45, low: 0x263c74, sun: [0.25, 0.9, 0.35], sunCol: 0xe8f0ff, sunI: 2.2, hemi: [0x9fb6ff, 0x203018, 0.75], fog: 0x14244c, exposure: 1.05, lamps: 1 },
};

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
        if (stars > 0.) { vec3 q = floor(vDir * 180.); float st = step(0.996, h(q)) * smoothstep(0.05, 0.3, y); c += vec3(st) * stars * 0.9; }
        gl_FragColor = vec4(c, 1.); }`,
  });
  const m = new THREE.Mesh(new THREE.SphereGeometry(400, 32, 16), mat);
  m.renderOrder = -10; m.frustumCulled = false;
  return m;
}

/* ---------------- pitch ---------------- */

function grassTexture() {
  const c = canvas(512, 512), g = c.getContext("2d");
  // two mown stripes per tile; the tile repeats along the pitch
  for (let i = 0; i < 2; i++) { g.fillStyle = i ? "#3f9a35" : "#4fae3f"; g.fillRect(0, i * 256, 512, 256); }
  const r = rng(7);
  for (let i = 0; i < 26000; i++) {
    const x = r() * 512, y = r() * 512, l = 1 + r() * 3;
    const band = y < 256 ? 0 : 1;
    const v = (r() - 0.5) * 26;
    const base = band ? [63, 154, 53] : [79, 174, 63];
    g.fillStyle = `rgba(${base[0] + v | 0},${base[1] + v * 1.4 | 0},${base[2] + v | 0},0.55)`;
    g.fillRect(x, y, 1, l);
  }
  return tex(c, [PW / 11, PL / 11]);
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
  const white = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive:0xbccfe2,roughness: 0.35, metalness: 0.1 });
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
  const mat = new THREE.MeshLambertMaterial({ map: netTexture(), emissive:0x465263, transparent: true, alphaTest: 0.35, side: THREE.DoubleSide, color: 0xffffff });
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

function boardTexture() {
  const c = canvas(2048, 128), g = c.getContext("2d");
  const ads = [["KICKADEMY", "#0c69b8", "#ffffff"], ["PLAY · LEARN · SCORE", "#ffd60a", "#0b2545"], ["MATCH NIGHT", "#e63946", "#ffffff"], ["PENALTY DUEL", "#111827", "#38e07b"]];
  ads.forEach(([t, bg, fg], i) => {
    g.fillStyle = bg; g.fillRect(i * 512, 0, 512, 128);
    g.fillStyle = fg; g.font = "900 58px Nunito, Arial, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
    g.fillText(t, i * 512 + 256, 68, 480);
  });
  const t = tex(c); t.wrapS = THREE.RepeatWrapping;
  return t;
}

const SHIRTS = [0x0c69b8, 0x0c69b8, 0x0c69b8, 0xffffff, 0xffffff, 0xffd60a, 0xe63946, 0xff8c1a, 0x2a9d8f, 0x7b2cbf, 0x38e07b, 0xf72585, 0x111111];
const SKINC = [0xf1c7a3, 0xe0ac86, 0xc68b62, 0x9c6644, 0x6f4a32];

function stands(scene, cheer) {
  const seatMat = new THREE.MeshLambertMaterial({ vertexColors: true });
  const parts = [], seats = [];
  // a stand is a run of steps; seats are recorded for the crowd
  const stand = (cx, cz, along, rot, rows, step = 0.85, rise = 0.5, base = 1.6, roof = true) => {
    const cos = Math.cos(rot), sin = Math.sin(rot);
    const put = (g, lx, ly, lz) => { g.rotateY(rot); g.translate(cx + lx * cos + lz * sin, ly, cz - lx * sin + lz * cos); parts.push(g); };
    put(colored(new THREE.BoxGeometry(along, base, 0.6), 0x2b3a55), 0, base / 2, 0);
    for (let r = 0; r < rows; r++) {
      const y = base + r * rise, z = 0.3 + r * step;
      put(colored(new THREE.BoxGeometry(along, rise, step + 0.02), r % 2 ? 0x1f5fa8 : 0x1a4f8f), 0, y + rise / 2 - rise, z + step / 2);
      seats.push({ cx, cz, cos, sin, along, y, z: z + step * 0.55 });
    }
    const top = base + rows * rise, back = 0.3 + rows * step;
    put(colored(new THREE.BoxGeometry(along, top + 3, 0.6), 0x26334d), 0, (top + 3) / 2, back + 0.3);
    if (roof) {
      put(colored(new THREE.BoxGeometry(along + 2, 0.5, back * 0.75), 0xdfe6ee), 0, top + 6, back - back * 0.37);
      for (let x = -along / 2; x <= along / 2; x += along / 6) put(colored(new THREE.BoxGeometry(0.4, 6, 0.4), 0xcfd6df), x, top + 3, back);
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
      spots.push([wx, s.y, wz, r()]);
    }
  }
  const body = new THREE.CylinderGeometry(0.16, 0.2, 0.62, 5, 1, true); body.translate(0, 0.31, 0);
  const head = new THREE.OctahedronGeometry(0.14, 0); head.translate(0, 0.79, 0);
  const uni = { uTime: { value: 0 }, uCheer: cheer };
  const crowdMat = () => {
    const m = new THREE.MeshLambertMaterial({ color: 0xffffff });
    m.onBeforeCompile = sh => {
      sh.uniforms.uTime = uni.uTime; sh.uniforms.uCheer = uni.uCheer;
      sh.vertexShader = "uniform float uTime, uCheer;\n" + sh.vertexShader.replace("#include <begin_vertex>",
        `#include <begin_vertex>
         float ph = float(gl_InstanceID) * 1.618;
         float idle = sin(uTime * 2.0 + ph * 3.1) * 0.025;
         float jump = max(0.0, sin(uTime * 10.0 + ph * 2.3)) * 0.42 * uCheer;
         transformed.y += idle + jump;`);
    };
    return m;
  };
  const B = new THREE.InstancedMesh(body, crowdMat(), spots.length);
  const H = new THREE.InstancedMesh(head, crowdMat(), spots.length);
  const m4 = new THREE.Matrix4(), col = new THREE.Color();
  spots.forEach((s, i) => {
    const sc = 0.92 + s[3] * 0.18;
    m4.makeScale(sc, sc, sc).setPosition(s[0], s[1], s[2]);
    B.setMatrixAt(i, m4); H.setMatrixAt(i, m4);
    B.setColorAt(i, col.setHex(SHIRTS[Math.floor(r() * SHIRTS.length)]).multiplyScalar(.48));
    H.setColorAt(i, col.setHex(SKINC[Math.floor(r() * SKINC.length)]));
  });
  B.frustumCulled = H.frustumCulled = false;
  scene.add(B, H);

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
  const bt = boardTexture();
  const bm = new THREE.MeshBasicMaterial({ map: bt, toneMapped: false });
  const boardGeo = (len) => { const g = new THREE.BoxGeometry(len, 0.95, 0.12); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * len / 16); return g; };
  for(const side of [-1,1]){
 const back=new THREE.Mesh(boardGeo(23),bm);back.position.set(side*18.5,.48,-4.7);scene.add(back)}
 const screen=new THREE.Mesh(new THREE.BoxGeometry(14,1.5,.12),new THREE.MeshBasicMaterial({color:0x102746}));screen.position.set(0,.74,-4.7);scene.add(screen);
  for (const s of [-1, 1]) {
    const side = new THREE.Mesh(boardGeo(56), bm); side.position.set(s * (PW / 2 + 3.2), 0.48, 26); side.rotation.y = Math.PI / 2; scene.add(side);
  }
  // camera platforms and a little dugout colour
  return { screen, crowd:[B,H], uni, ledTex: bt, flags };
}

function floodlights(scene) {
  const group = new THREE.Group();
  const pole = new THREE.MeshLambertMaterial({ color: 0x9aa4b2 });
  const lampMat = new THREE.MeshBasicMaterial({ color: 0xfffbe8, toneMapped: false });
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

export function buildWorld(renderer, quality) {
  const scene = new THREE.Scene();
  const sky = makeSky(); scene.add(sky);
  scene.fog = new THREE.Fog(0xcfe7fb, 90, 330);

  const hemi = new THREE.HemisphereLight(0xffffff, 0x446622, 1); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffffff, 2.5);
  sun.castShadow = quality.shadows;
  sun.shadow.mapSize.set(quality.shadowSize, quality.shadowSize);
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03;
  const sc = sun.shadow.camera; sc.near = 1; sc.far = 160; sc.left = -24; sc.right = 24; sc.top = 24; sc.bottom = -24;
  scene.add(sun, sun.target);

  // pitch with the surround
  const grass = grassTexture();
  const pitch = new THREE.Mesh(new THREE.PlaneGeometry(PW, PL), new THREE.MeshLambertMaterial({ map: grass }));
  pitch.rotation.x = -Math.PI / 2; pitch.position.set(0, 0, PL / 2); pitch.receiveShadow = true; scene.add(pitch);
  const surround = new THREE.Mesh(new THREE.PlaneGeometry(PW + 30, PL + 30), new THREE.MeshLambertMaterial({ color: 0x3b8a31 }));
  surround.rotation.x = -Math.PI / 2; surround.position.set(0, -0.01, PL / 2); surround.receiveShadow = true; scene.add(surround);
  const track = new THREE.Mesh(new THREE.PlaneGeometry(PW + 70, PL + 70), new THREE.MeshLambertMaterial({ color: 0x2a3446 }));
  track.rotation.x = -Math.PI / 2; track.position.set(0, -0.03, PL / 2); scene.add(track);
  scene.add(lineQuads());

  const goal = makeGoal(); scene.add(goal);
  const cheer = { value: 0 };
  const st = stands(scene, cheer);
  const lights = floodlights(scene);
  const cl = clouds(scene);

  function setSky(name) {
    const s = SKIES[name] || SKIES.day;
    const u = sky.material.uniforms;
    u.top.value.setHex(s.top); u.mid.value.setHex(s.mid); u.low.value.setHex(s.low);
    u.sunDir.value.set(...s.sun).normalize(); u.sunCol.value.setHex(s.sunCol); u.stars.value = name === "night" ? 1 : 0;
    scene.fog.color.setHex(s.fog);
    hemi.color.setHex(s.hemi[0]); hemi.groundColor.setHex(s.hemi[1]); hemi.intensity = s.hemi[2];
    sun.color.setHex(s.sunCol); sun.intensity = s.sunI;
    sun.userData.dir = new THREE.Vector3(...s.sun).normalize();
    renderer.toneMappingExposure = s.exposure;
    lights.glows.forEach(g => { g.visible = s.lamps > 0; g.material.opacity = s.lamps; });
    lights.lampMat.color.setHex(s.lamps ? 0xfffbe8 : 0xbfc6cf);
    cl.forEach(c => { c.visible = name !== "night"; c.material.color.setHex(name === "sunset" ? 0xffc9a0 : 0xffffff); });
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
    st.uni.uTime.value = t;
    st.ledTex.offset.x = (t * 0.02) % 1;
    // net: a damped spring
    netVel += (-netAmp * 60 - netVel * 7) * dt; netAmp += netVel * dt;
    goal.userData.net.uAmp.value = netAmp;
  }

  return { goal, screen:st.screen, crowd:st.crowd, scene, setSky, aimShadow, netHit, update, cheer, sun };
}

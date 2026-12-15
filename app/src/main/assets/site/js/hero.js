// The front page's hero: a floodlit pitch meets a pool at a tiled edge. A match ball
// rolls on the grass, a ring buoy and lane ropes float on moving water, and the app
// hangs above where the two meet. The camera follows the pointer and drifts as the
// page scrolls. Off screen it stops; with reduced motion it barely moves.
import * as THREE from "three";
import { makeBall, canWebGL, still, grassTexture, shadowTexture } from "./ball.js";

const host = document.getElementById("hero3d");
if (host && canWebGL()) start(host); else document.documentElement.classList.add("no3d");

function waterMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: { uT: { value: 0 } },
    vertexShader: `
      uniform float uT; varying vec2 vUv; varying float vH;
      void main() {
        vUv = uv;
        vec3 p = position;
        float h = sin(p.x * 1.3 + uT * 1.4) * 0.05 + sin(p.y * 1.7 - uT * 1.1) * 0.04;
        p.z += h; vH = h;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }`,
    fragmentShader: `
      uniform float uT; varying vec2 vUv; varying float vH;
      float caustic(vec2 p) {
        float v = 0.0;
        for (int i = 0; i < 5; i++) {
          float a = float(i) * 1.7;
          vec2 d = vec2(cos(a), sin(a));
          v += sin(dot(p, d) * (6.0 + float(i)) + uT * (0.9 + 0.2 * float(i)) + 2.0 * sin(p.y * 2.3 + float(i)));
        }
        return exp(-pow(abs(v / 5.0) / 0.09, 2.0));
      }
      void main() {
        vec3 deep = vec3(0.02, 0.18, 0.30), shallow = vec3(0.05, 0.52, 0.66);
        vec3 col = mix(deep, shallow, smoothstep(0.0, 1.0, vUv.y * 0.7 + 0.25));
        col += vec3(0.55, 0.95, 1.0) * caustic(vUv * 3.0) * 0.32;
        float lane = smoothstep(0.03, 0.0, abs(fract(vUv.y * 4.0) - 0.5) - 0.42);
        col = mix(col, vec3(0.01, 0.10, 0.22), lane * 0.55 * step(0.12, vUv.x));
        col += vH * 1.2;
        gl_FragColor = vec4(col, 1.0);
      }`
  });
}

function buoy() {
  const geo = new THREE.TorusGeometry(0.62, 0.24, 32, 96);
  const col = [], pos = geo.attributes.position, red = new THREE.Color("#E8413A"), white = new THREE.Color("#F6F8FA");
  for (let i = 0; i < pos.count; i++) {
    const a = Math.atan2(pos.getY(i), pos.getX(i)) + Math.PI;
    const c = Math.floor(a / (Math.PI / 2)) % 2 ? white : red;
    col.push(c.r, c.g, c.b);
  }
  geo.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  const g = new THREE.Group();
  g.add(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.4 })));
  g.add(new THREE.Mesh(new THREE.TorusGeometry(0.86, 0.022, 8, 120), new THREE.MeshStandardMaterial({ color: 0xd8c9a3, roughness: 0.9 })));
  return g;
}

function laneRope(len) {
  const g = new THREE.Group();
  const geo = new THREE.CylinderGeometry(0.11, 0.11, 0.2, 20);
  const blue = new THREE.MeshStandardMaterial({ color: 0x1d4fd8, roughness: 0.35 }), white = new THREE.MeshStandardMaterial({ color: 0xf2f5f8, roughness: 0.35 });
  for (let i = 0; i < len; i++) {
    const m = new THREE.Mesh(geo, Math.floor(i / 5) % 2 ? white : blue);
    m.rotation.z = Math.PI / 2; m.position.x = i * 0.22; g.add(m);
  }
  return g;
}

export function phone(src) {
  const g = new THREE.Group(), W = 2.0, H = 4.33;
  const s = new THREE.Shape(), r = 0.3, x = -W / 2, y = -H / 2;
  s.moveTo(x + r, y); s.lineTo(x + W - r, y); s.quadraticCurveTo(x + W, y, x + W, y + r); s.lineTo(x + W, y + H - r);
  s.quadraticCurveTo(x + W, y + H, x + W - r, y + H); s.lineTo(x + r, y + H); s.quadraticCurveTo(x, y + H, x, y + H - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  const body = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.14, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 4, curveSegments: 16 }),
    new THREE.MeshStandardMaterial({ color: 0x0b1118, roughness: 0.3, metalness: 0.7 }));
  body.position.z = -0.1; g.add(body);
  const mask = document.createElement("canvas"); mask.width = 195; mask.height = 422;
  const m = mask.getContext("2d"); m.fillStyle = "#000"; m.fillRect(0, 0, 195, 422); m.fillStyle = "#fff"; m.beginPath(); m.roundRect(0, 0, 195, 422, 22); m.fill();
  const tex = new THREE.TextureLoader().load(src); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.12, H - 0.12), new THREE.MeshBasicMaterial({ map: tex, alphaMap: new THREE.CanvasTexture(mask), transparent: true }));
  screen.position.z = 0.09; g.add(screen);
  return g;
}

function start(host) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  host.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x08131d, 14, 28);
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 80);
  scene.add(new THREE.HemisphereLight(0xdfefff, 0x0b1a10, 1.4));
  const flood = new THREE.DirectionalLight(0xffffff, 2.4); flood.position.set(-4, 8, 6); scene.add(flood);

  // the ground: grass up to x = 0, a white tiled edge, then the water
  const ground = new THREE.Group(); ground.rotation.x = -Math.PI / 2; scene.add(ground);
  const grass = new THREE.Mesh(new THREE.PlaneGeometry(16, 16), new THREE.MeshStandardMaterial({
    map: grassTexture(1024, 1024, 12, (g, w, h) => { g.beginPath(); g.moveTo(w * 0.55, 0); g.lineTo(w * 0.55, h); g.stroke(); g.beginPath(); g.arc(w * 0.55, h * 0.5, w * 0.12, 0, Math.PI * 2); g.stroke(); }),
    roughness: 0.95 }));
  grass.position.set(-8, 0, 0); ground.add(grass);
  const edge = new THREE.Mesh(new THREE.BoxGeometry(0.5, 16, 0.12), new THREE.MeshStandardMaterial({ color: 0xe9eef2, roughness: 0.6 }));
  edge.position.set(0.25, 0, 0.06); ground.add(edge);
  const water = waterMaterial();
  const pool = new THREE.Mesh(new THREE.PlaneGeometry(16, 16, 96, 96), water);
  pool.position.set(8.5, 0, -0.05); ground.add(pool);

  const ball = makeBall(0.55, { pent: "#0A1622", hex: "#F3F6F8", rim: "#C8FF38" });
  scene.add(ball);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.6), new THREE.MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2; scene.add(shadow);
  const ring = buoy(); ring.rotation.x = -Math.PI / 2 + 0.25; scene.add(ring);
  const rope = laneRope(40); rope.position.set(1.2, 0.08, 1.6); scene.add(rope);
  const rope2 = laneRope(40); rope2.position.set(1.2, 0.08, -2.6); scene.add(rope2);
  const app = phone("/site/img/screen-coach.webp"); scene.add(app);

  let wide = true;
  function size() {
    const w = host.clientWidth, h = host.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    wide = w / h > 1.1;
    // on a wide screen the scene sits right of the words; on a phone it fills the top
    app.position.x = wide ? 2.5 : 0.3;
    app.scale.setScalar(wide ? 0.7 : 0.46);
  }
  size(); new ResizeObserver(size).observe(host);

  const ptr = { x: 0, y: 0, tx: 0, ty: 0 };
  window.addEventListener("pointermove", e => { ptr.tx = e.clientX / innerWidth - 0.5; ptr.ty = e.clientY / innerHeight - 0.5; }, { passive: true });
  const timer = new THREE.Timer(), spin = new THREE.Quaternion(), axis = new THREE.Vector3(0, 0, 1);
  let t = 0;
  function frame(ts) {
    timer.update(ts);
    const dt = Math.min(timer.getDelta(), 0.05) * (still ? 0.25 : 1); t += dt;
    ptr.x += (ptr.tx - ptr.x) * 0.04; ptr.y += (ptr.ty - ptr.y) * 0.04;
    const sc = Math.min(window.scrollY / Math.max(host.clientHeight, 1), 1);
    camera.position.set((wide ? 0.6 : 0.1) + ptr.x * 1.4, 4.6 + sc * 1.6 - ptr.y * 0.6, 9.2 - sc * 1.2);
    camera.lookAt(wide ? 0.9 : 0.1, 1.5 - sc * 0.4, 0);
    water.uniforms.uT.value = t;
    // the ball rolls toward the edge and back, a small bounce on the way
    const bx = (wide ? -0.45 : -1.1) + Math.sin(t * 0.6) * 0.25;
    ball.position.set(bx, 0.55 + Math.abs(Math.sin(t * 2.4)) * 0.18, 0.9);
    spin.setFromAxisAngle(axis, -Math.cos(t * 0.6) * dt * 1.2); ball.quaternion.premultiply(spin);
    shadow.position.set(bx, 0.02, 0.9);
    ring.position.set(wide ? 4.3 : 2.1, 0.2 + Math.sin(t * 1.3) * 0.06, 0.2);
    ring.rotation.z = t * 0.2;
    rope.position.y = 0.08 + Math.sin(t * 1.3 + 1) * 0.04; rope2.position.y = 0.08 + Math.sin(t * 1.3 + 2) * 0.04;
    app.rotation.set(-0.12 + ptr.y * 0.1, -0.35 + ptr.x * 0.3, 0.04);
    app.position.y = (wide ? 2.45 : 3.55) + Math.sin(t * 1.1) * 0.1;
    renderer.render(scene, camera);
  }
  new IntersectionObserver(([e]) => renderer.setAnimationLoop(e.isIntersecting ? frame : null)).observe(host);
  host.classList.add("live");
}

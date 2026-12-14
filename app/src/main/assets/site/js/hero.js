// Two sports, one app: two phones showing the real app (a soccer coach's home and a
// swim family's evening), with a match ball and a ring buoy floating beside them.
// The group leans toward the pointer; with reduced motion it only drifts slowly.
import * as THREE from "three";
import { makeBall, canWebGL, still } from "./ball.js";

const host = document.getElementById("stage3d");
if (host && canWebGL()) start(host); else document.documentElement.classList.add("no3d");

function roundedRect(w, h, r) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

// a phone: a dark rounded body with the screenshot on its face, corners rounded by an alpha mask
function phone(src, edge) {
  const g = new THREE.Group();
  const W = 2.05, H = 4.3;
  const body = new THREE.Mesh(
    new THREE.ExtrudeGeometry(roundedRect(W, H, 0.32), { depth: 0.16, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 4, curveSegments: 16 }),
    new THREE.MeshStandardMaterial({ color: 0x0b1118, roughness: 0.35, metalness: 0.6 }));
  body.position.z = -0.1;
  g.add(body);
  // a thin coloured rim: lime for soccer, aqua for the pool
  const rim = new THREE.Mesh(new THREE.ShapeGeometry(roundedRect(W + 0.06, H + 0.06, 0.34), 16),
    new THREE.MeshBasicMaterial({ color: edge, transparent: true, opacity: 0.85 }));
  rim.position.z = -0.12;
  g.add(rim);
  const mask = document.createElement("canvas"); mask.width = 195; mask.height = 422;
  const m = mask.getContext("2d"); m.fillStyle = "#000"; m.fillRect(0, 0, 195, 422);
  m.fillStyle = "#fff"; m.beginPath(); m.roundRect(0, 0, 195, 422, 24); m.fill();
  const tex = new THREE.TextureLoader().load(src); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.14, H - 0.14),
    new THREE.MeshBasicMaterial({ map: tex, alphaMap: new THREE.CanvasTexture(mask), transparent: true }));
  screen.position.z = 0.111;
  g.add(screen);
  return g;
}

// a ring buoy: red and white quarters, soft plastic, with its rope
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
  g.add(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.45 })));
  const rope = new THREE.Mesh(new THREE.TorusGeometry(0.86, 0.022, 8, 120), new THREE.MeshStandardMaterial({ color: 0xd8c9a3, roughness: 0.9 }));
  g.add(rope);
  return g;
}

function start(host) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  host.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 60);
  camera.position.set(0, 0, 14);
  scene.add(new THREE.AmbientLight(0xffffff, 1.1));
  const sun = new THREE.DirectionalLight(0xffffff, 2.2); sun.position.set(-3, 5, 6); scene.add(sun);
  const pool = new THREE.PointLight(0x4fe0ee, 30, 20); pool.position.set(4, -2, 4); scene.add(pool);

  const rig = new THREE.Group(); scene.add(rig);
  const soccer = phone("/site/img/screen-coach.webp", 0xc8ff38);
  soccer.position.set(-1.35, 0.15, 0.4); soccer.rotation.set(0.05, 0.38, -0.06);
  const swim = phone("/site/img/screen-swim-parent.webp", 0x4fe0ee);
  swim.position.set(1.45, -0.35, -0.6); swim.rotation.set(0.02, -0.4, 0.07);
  const ball = makeBall(0.62, { pent: "#0A1622", hex: "#F3F6F8", rim: "#C8FF38" });
  ball.position.set(-2.55, -1.95, 1.3);
  const ring = buoy();
  ring.position.set(2.75, 1.95, 0.4); ring.rotation.set(0.9, 0.35, 0);
  rig.add(soccer, swim, ball, ring);

  let narrow = false;
  function size() {
    const w = host.clientWidth, h = host.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    narrow = w / h < 0.9;
    rig.scale.setScalar(narrow ? 0.92 : 1);
  }
  size(); new ResizeObserver(size).observe(host);

  const ptr = { x: 0, y: 0, tx: 0, ty: 0 };
  window.addEventListener("pointermove", e => { ptr.tx = e.clientX / innerWidth - 0.5; ptr.ty = e.clientY / innerHeight - 0.5; }, { passive: true });
  const timer = new THREE.Timer(), spin = new THREE.Quaternion(), axis = new THREE.Vector3(0.4, 1, 0.2).normalize();
  let t = 0;
  function frame(ts) {
    timer.update(ts);
    const dt = Math.min(timer.getDelta(), 0.05) * (still ? 0.3 : 1); t += dt;
    ptr.x += (ptr.tx - ptr.x) * 0.05; ptr.y += (ptr.ty - ptr.y) * 0.05;
    rig.rotation.y = ptr.x * 0.35 + Math.sin(t * 0.35) * 0.06;
    rig.rotation.x = ptr.y * 0.18;
    soccer.position.y = 0.15 + Math.sin(t * 1.1) * 0.08;
    swim.position.y = -0.35 + Math.sin(t * 1.1 + 1.6) * 0.08;
    ball.position.y = -1.95 + Math.sin(t * 1.9) * 0.14;
    spin.setFromAxisAngle(axis, dt * 1.6); ball.quaternion.premultiply(spin);
    ring.rotation.z += dt * 0.5; ring.position.y = 1.95 + Math.sin(t * 1.4 + 0.8) * 0.12;
    renderer.render(scene, camera);
  }
  new IntersectionObserver(([e]) => renderer.setAnimationLoop(e.isIntersecting ? frame : null)).observe(host);
  host.classList.add("live");
}

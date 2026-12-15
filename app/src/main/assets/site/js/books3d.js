// The books, in 3D: a laptop open on the real Books page, with the month's numbers
// floating out of it as cards and a few coins turning beside it. It leans toward the
// pointer; off screen it stops.
import * as THREE from "three";
import { canWebGL, still } from "./ball.js";

const host = document.getElementById("books3d");
if (host && canWebGL()) start(host); else document.documentElement.classList.add("no3d");

// a card drawn on a canvas: a small label and a big figure, in the app's own colours
function card(label, value, colour, w = 560, h = 250) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const g = c.getContext("2d");
  g.fillStyle = "#ffffff"; g.beginPath(); g.roundRect(0, 0, w, h, 34); g.fill();
  g.fillStyle = "#4b5b55"; g.font = "600 40px Inter, Arial, sans-serif"; g.fillText(label, 40, 82);
  g.fillStyle = colour; g.font = "800 92px Inter, Arial, sans-serif"; g.fillText(value, 38, 192);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return new THREE.Mesh(new THREE.PlaneGeometry(w / 220, h / 220), new THREE.MeshBasicMaterial({ map: t, transparent: true }));
}

function laptop(src) {
  const g = new THREE.Group();
  const shell = new THREE.MeshStandardMaterial({ color: 0x2b3440, roughness: 0.35, metalness: 0.8 });
  const base = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.18, 4.2), shell); base.position.y = -0.09; g.add(base);
  const deck = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 3.4), new THREE.MeshStandardMaterial({ color: 0x1a2129, roughness: 0.8 }));
  deck.rotation.x = -Math.PI / 2; deck.position.set(0, 0.005, 0.2); g.add(deck);
  const lid = new THREE.Group(); lid.position.set(0, 0, -2.1); lid.rotation.x = -0.28; g.add(lid);
  const back = new THREE.Mesh(new THREE.BoxGeometry(6.4, 4.1, 0.12), shell); back.position.set(0, 2.05, -0.06); lid.add(back);
  const tex = new THREE.TextureLoader().load(src); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(6.0, 3.75), new THREE.MeshBasicMaterial({ map: tex }));
  screen.position.set(0, 2.05, 0.01); lid.add(screen);
  return g;
}

function coin() {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.09, 48),
    [new THREE.MeshStandardMaterial({ color: 0xd99a2b, metalness: 0.9, roughness: 0.3 }),
     new THREE.MeshStandardMaterial({ color: 0xffc65a, metalness: 0.9, roughness: 0.25 }),
     new THREE.MeshStandardMaterial({ color: 0xffc65a, metalness: 0.9, roughness: 0.25 })]);
  return m;
}

function start(host) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  host.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 60);
  camera.position.set(0, 5.4, 13.6); camera.lookAt(0, 1.6, 0);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x203040, 1.5));
  const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(4, 7, 6); scene.add(key);
  const warm = new THREE.PointLight(0xffb547, 40, 14); warm.position.set(-4, 3, 3); scene.add(warm);

  const rig = new THREE.Group(); scene.add(rig);
  const lap = laptop("/site/img/screen-books-desk.webp"); rig.add(lap);
  const cards = [
    [card("Received", "$290.40", "#14834b"), -3.3, 3.9, 1.0, 0.12],
    [card("Still to collect", "$122.05", "#9a5a00"), 3.4, 3.5, 1.0, -0.14],
    [card("HST this quarter", "$412.30", "#0b1824"), -3.5, 1.0, 2.0, 0.18],
    [card("T4A list", "2 coaches", "#0b1824"), 3.6, 0.8, 2.0, -0.2]
  ];
  cards.forEach(c => { c[0].position.set(c[1], c[2], c[3]); c[0].rotation.y = c[4]; rig.add(c[0]); });
  const coins = [];
  [[-1.3, 0.5, 3.4], [-0.3, 0.25, 3.8], [0.9, 0.6, 3.5]].forEach(p => { const k = coin(); k.position.set(...p); rig.add(k); coins.push(k); });
  // a short stack on the desk
  for (let i = 0; i < 5; i++) { const k = coin(); k.position.set(2.1, 0.05 + i * 0.095, 2.7); k.rotation.y = i; rig.add(k); }

  function size() {
    const w = host.clientWidth, h = host.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    rig.scale.setScalar(w / h < 1.1 ? 0.6 : 0.92);
  }
  size(); new ResizeObserver(size).observe(host);

  const ptr = { x: 0, y: 0, tx: 0, ty: 0 };
  host.addEventListener("pointermove", e => { const r = host.getBoundingClientRect(); ptr.tx = (e.clientX - r.left) / r.width - 0.5; ptr.ty = (e.clientY - r.top) / r.height - 0.5; }, { passive: true });
  host.addEventListener("pointerleave", () => { ptr.tx = 0; ptr.ty = 0; });
  const timer = new THREE.Timer();
  let t = 0;
  function frame(ts) {
    timer.update(ts);
    const dt = Math.min(timer.getDelta(), 0.05) * (still ? 0.25 : 1); t += dt;
    ptr.x += (ptr.tx - ptr.x) * 0.06; ptr.y += (ptr.ty - ptr.y) * 0.06;
    rig.rotation.y = -0.18 + ptr.x * 0.4 + Math.sin(t * 0.3) * 0.04;
    rig.rotation.x = ptr.y * 0.12;
    cards.forEach((c, i) => { c[0].position.y = c[2] + Math.sin(t * 1.2 + i * 1.3) * 0.12; });
    coins.forEach((k, i) => { k.rotation.x = Math.PI / 2; k.rotation.z = t * (1.2 + i * 0.3); k.position.y = [0.5, 0.25, 0.6][i] + 0.6 + Math.sin(t * 1.6 + i) * 0.15; });
    renderer.render(scene, camera);
  }
  new IntersectionObserver(([e]) => renderer.setAnimationLoop(e.isIntersecting ? frame : null)).observe(host);
  host.classList.add("live");
}

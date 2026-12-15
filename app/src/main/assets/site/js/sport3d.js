// The sport cards each hold a 3D object breaking out of the photo: a match ball for
// soccer, a ring buoy for swimming. They turn slowly and spin up while the card is hovered.
import * as THREE from "three";
import { makeBall, canWebGL, still } from "./ball.js";

if (canWebGL()) document.querySelectorAll("[data-obj]").forEach(start);

function buoy() {
  const geo = new THREE.TorusGeometry(0.62, 0.25, 32, 96);
  const col = [], pos = geo.attributes.position, red = new THREE.Color("#E8413A"), white = new THREE.Color("#F6F8FA");
  for (let i = 0; i < pos.count; i++) {
    const a = Math.atan2(pos.getY(i), pos.getX(i)) + Math.PI;
    const c = Math.floor(a / (Math.PI / 2)) % 2 ? white : red;
    col.push(c.r, c.g, c.b);
  }
  geo.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  const g = new THREE.Group();
  g.add(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.4 })));
  g.add(new THREE.Mesh(new THREE.TorusGeometry(0.87, 0.024, 8, 120), new THREE.MeshStandardMaterial({ color: 0xd8c9a3, roughness: 0.9 })));
  return g;
}

function start(host) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  host.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 20);
  camera.position.set(0, 0, 4.6);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x223344, 1.6));
  const key = new THREE.DirectionalLight(0xffffff, 2.4); key.position.set(-2, 3, 4); scene.add(key);
  const obj = host.dataset.obj === "buoy" ? buoy() : makeBall(0.85, { pent: "#0A1622", hex: "#F3F6F8", rim: "#C8FF38" });
  if (host.dataset.obj === "buoy") obj.rotation.x = 0.6;
  scene.add(obj);
  function size() { const w = host.clientWidth, h = host.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
  size(); new ResizeObserver(size).observe(host);
  const card = host.closest("a, article") || host;
  let fast = 0, want = 0;
  card.addEventListener("pointerenter", () => { want = 1; });
  card.addEventListener("pointerleave", () => { want = 0; });
  card.addEventListener("focusin", () => { want = 1; });
  card.addEventListener("focusout", () => { want = 0; });
  const timer = new THREE.Timer(); let t = 0;
  function frame(ts) {
    timer.update(ts);
    const dt = Math.min(timer.getDelta(), 0.05) * (still ? 0.25 : 1); t += dt;
    fast += (want - fast) * 0.08;
    obj.rotation.y += dt * (0.5 + fast * 3);
    if (host.dataset.obj === "buoy") obj.rotation.z += dt * (0.2 + fast);
    else obj.rotation.x += dt * (0.3 + fast * 2);
    obj.position.y = Math.sin(t * 1.6) * 0.08 + fast * 0.12;
    renderer.render(scene, camera);
  }
  new IntersectionObserver(([e]) => renderer.setAnimationLoop(e.isIntersecting ? frame : null)).observe(host);
}

// The ball in the eye of the storm: a 3D Tornado match ball that spins and bobs
// where the vortex is centred (vortex.js draws the storm around it).
import * as THREE from "three";
import { makeBall, canWebGL, still } from "./ball.js";

const host = document.getElementById("hero3d");
if (host && canWebGL()) start(host);

function start(host) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  host.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
  camera.position.set(0, 0, 12);
  const ball = makeBall(1); scene.add(ball);

  let size = 1;
  // put the ball where the storm stands: 70% across near the funnel's base, or centred on phones
  function place() {
    const w = host.clientWidth, h = host.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    const narrow = w < 760;
    const sx = narrow ? 0.55 : 0.7, sy = narrow ? 262 / h : 0.7;
    const v = new THREE.Vector3(sx * 2 - 1, -(sy * 2 - 1), 0.5).unproject(camera).sub(camera.position).normalize();
    ball.userData.home = camera.position.clone().add(v.multiplyScalar(12 / -v.z));
    const worldPerPx = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * 12 / h;
    size = (narrow ? 50 : 82) * worldPerPx;          // a radius of about 82px on a desktop
    ball.scale.setScalar(size);
  }
  place(); new ResizeObserver(place).observe(host);

  const ptr = { x: 0, tx: 0 };
  window.addEventListener("pointermove", e => { ptr.tx = e.clientX / innerWidth - 0.5; }, { passive: true });
  const timer = new THREE.Timer(), axis = new THREE.Vector3(1, 0.35, 0).normalize(), q = new THREE.Quaternion();
  let t = 0;
  function frame(ts) {
    timer.update(ts);
    const dt = Math.min(timer.getDelta(), 0.05); t += dt;
    ptr.x += (ptr.tx - ptr.x) * 0.05;
    const home = ball.userData.home;
    ball.position.set(home.x + ptr.x * 0.4, home.y + Math.sin(t * 2.2) * size * 0.18, home.z);
    q.setFromAxisAngle(axis, dt * 2.6); ball.quaternion.premultiply(q);
    renderer.render(scene, camera);
  }
  if (still) { frame(performance.now()); return; }
  new IntersectionObserver(([e]) => renderer.setAnimationLoop(e.isIntersecting ? frame : null)).observe(host);
}

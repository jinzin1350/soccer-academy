// "Up and running tonight" in 3D: one object over each step (the club's crest, a phone
// with families joining, the register on a clipboard), joined by a glowing path. A light
// runs along the path from step to step, and each object lifts as the light reaches it.
import * as THREE from "three";
import { makeBall, canWebGL, still } from "./ball.js";

const host = document.getElementById("steps3d");
if (host && canWebGL()) start(host);

function rounded(w, h, r) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  return s;
}
function canvasTex(w, h, draw) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

// step 1: the club's crest, a shield in lime with a white star
function crest() {
  const g = new THREE.Group();
  const s = new THREE.Shape();
  s.moveTo(0, 1.15); s.quadraticCurveTo(0.55, 0.95, 0.95, 1.0); s.lineTo(0.95, 0.1);
  s.quadraticCurveTo(0.9, -0.75, 0, -1.2); s.quadraticCurveTo(-0.9, -0.75, -0.95, 0.1); s.lineTo(-0.95, 1.0);
  s.quadraticCurveTo(-0.55, 0.95, 0, 1.15);
  const geo = new THREE.ExtrudeGeometry(s, { depth: 0.22, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.07, bevelSegments: 6, curveSegments: 24 });
  geo.center();
  g.add(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0xc8ff38, roughness: 0.32, metalness: 0.15 })));
  const star = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? 0.2 : 0.46, a = Math.PI / 2 + i * Math.PI / 5;
    const p = [Math.cos(a) * r, Math.sin(a) * r];
    if (i === 0) star.moveTo(...p); else star.lineTo(...p);
  }
  const sg = new THREE.ExtrudeGeometry(star, { depth: 0.08, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 3 });
  sg.center();
  const sm = new THREE.Mesh(sg, new THREE.MeshStandardMaterial({ color: 0x08131d, roughness: 0.4 }));
  sm.position.set(0, 0.05, 0.24); g.add(sm);
  return g;
}

// step 2: a phone with the join link, and family bubbles popping up beside it
function phoneWithFamilies() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.ExtrudeGeometry(rounded(1.15, 2.3, 0.2), { depth: 0.1, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 3, curveSegments: 12 }),
    new THREE.MeshStandardMaterial({ color: 0x0b1118, roughness: 0.3, metalness: 0.7 }));
  body.position.z = -0.08; g.add(body);
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(1.06, 2.2), new THREE.MeshBasicMaterial({ map: canvasTex(212, 440, (c, w, h) => {
    c.fillStyle = "#0b2a44"; c.beginPath(); c.roundRect(0, 0, w, h, 22); c.fill();
    c.fillStyle = "#4fe0ee"; c.font = "800 22px Inter, Arial"; c.fillText("Join Aqua Swim", 18, 60);
    c.fillStyle = "#cfe3f0"; c.font = "600 15px Inter, Arial"; c.fillText("Who is your child?", 18, 96);
    [130, 190].forEach(y => { c.fillStyle = "#123c5e"; c.beginPath(); c.roundRect(18, y, w - 36, 44, 10); c.fill(); });
    c.fillStyle = "#e9f4fa"; c.font = "600 16px Inter, Arial"; c.fillText("Lily", 32, 158); c.fillText("Level 2", 32, 218);
    c.fillStyle = "#4fe0ee"; c.beginPath(); c.roundRect(18, 268, w - 36, 50, 25); c.fill();
    c.fillStyle = "#032233"; c.font = "800 17px Inter, Arial"; c.fillText("Ask to join", 58, 299);
  }), transparent: true }));
  screen.position.z = 0.06; g.add(screen);
  const bubbles = [];
  [["Sarah joined", "#c8ff38", 1.05, 0.75], ["Priya joined", "#4fe0ee", -1.1, 0.2], ["Omid joined", "#ffb547", 1.0, -0.55]].forEach(([t, col, x, y]) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 0.42), new THREE.MeshBasicMaterial({ transparent: true, map: canvasTex(300, 100, (c, w, h) => {
      c.fillStyle = "#ffffff"; c.beginPath(); c.roundRect(0, 0, w, h, 50); c.fill();
      c.fillStyle = col; c.beginPath(); c.arc(48, 50, 22, 0, Math.PI * 2); c.fill();
      c.fillStyle = "#0a1824"; c.font = "800 30px Inter, Arial"; c.fillText(t, 86, 61);
    }) }));
    m.position.set(x, y, 0.35); m.userData.home = y; g.add(m); bubbles.push(m);
  });
  g.userData.bubbles = bubbles;
  return g;
}

// step 3: the register on a clipboard, and a ball beside it
function register() {
  const g = new THREE.Group();
  const board = new THREE.Mesh(new THREE.ExtrudeGeometry(rounded(1.55, 2.0, 0.12), { depth: 0.08, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 3 }),
    new THREE.MeshStandardMaterial({ color: 0xb07a43, roughness: 0.7 }));
  board.position.z = -0.06; g.add(board);
  const paper = new THREE.Mesh(new THREE.PlaneGeometry(1.38, 1.72), new THREE.MeshBasicMaterial({ map: canvasTex(276, 344, (c, w, h) => {
    c.fillStyle = "#fbfcfd"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#0a1824"; c.font = "800 22px Inter, Arial"; c.fillText("Tonight's register", 18, 42);
    ["Alex", "Jamie", "Taylor", "Sam"].forEach((n, i) => {
      const y = 86 + i * 58;
      c.strokeStyle = "#d5dde3"; c.beginPath(); c.moveTo(18, y + 24); c.lineTo(w - 18, y + 24); c.stroke();
      c.fillStyle = "#24384a"; c.font = "600 19px Inter, Arial"; c.fillText(n, 18, y + 12);
      c.fillStyle = i === 2 ? "#f3c24b" : "#14834b"; c.beginPath(); c.roundRect(w - 96, y - 8, 78, 28, 14); c.fill();
      c.fillStyle = "#ffffff"; c.font = "800 14px Inter, Arial"; c.fillText(i === 2 ? "Late" : "Present", w - 88, y + 11);
    });
  }) }));
  paper.position.set(0, -0.06, 0.06); g.add(paper);
  const clip = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.18, 0.16), new THREE.MeshStandardMaterial({ color: 0xc9d3dc, metalness: 0.9, roughness: 0.25 }));
  clip.position.set(0, 0.98, 0.1); g.add(clip);
  const ball = makeBall(0.36, { pent: "#0A1622", hex: "#F3F6F8", rim: "#C8FF38" });
  ball.position.set(1.0, -0.85, 0.4); g.add(ball); g.userData.ball = ball;
  return g;
}

function start(host) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  host.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 60);
  camera.position.set(0, 0.6, 16);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x1b2b3a, 1.5));
  const key = new THREE.DirectionalLight(0xffffff, 2.4); key.position.set(-3, 4, 6); scene.add(key);

  const objs = [crest(), phoneWithFamilies(), register()];
  objs.forEach(o => scene.add(o));
  const glows = objs.map((o, i) => {
    const m = new THREE.Mesh(new THREE.CircleGeometry(1.35, 48), new THREE.MeshBasicMaterial({ color: [0xc8ff38, 0x4fe0ee, 0xffb547][i], transparent: true, opacity: 0.0, depthWrite: false }));
    m.position.z = -0.6; o.add(m); return m;
  });

  // the path joining the three steps, and the light that runs along it
  let curve, tube;
  const tubeMat = new THREE.MeshBasicMaterial({ color: 0x9db0c2, transparent: true, opacity: 0.35 });
  const runner = new THREE.Mesh(new THREE.SphereGeometry(0.12, 24, 16), new THREE.MeshBasicMaterial({ color: 0xffffff }));
  const halo = new THREE.Mesh(new THREE.SphereGeometry(0.32, 24, 16), new THREE.MeshBasicMaterial({ color: 0xc8ff38, transparent: true, opacity: 0.35, depthWrite: false }));
  scene.add(runner, halo);

  let xs = [-5, 0, 5], spanY = 0;
  function layout() {
    const w = host.clientWidth, h = host.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    // put each object over the middle of its card
    const cards = [...document.querySelectorAll(".steps li")];
    const r = host.getBoundingClientRect();
    const visW = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z * camera.aspect;
    const stacked = cards.length && Math.abs(cards[0].getBoundingClientRect().top - cards[1].getBoundingClientRect().top) > 10;
    xs = cards.length && !stacked
      ? cards.map(c => { const b = c.getBoundingClientRect(); return ((b.left + b.width / 2 - r.left) / r.width - 0.5) * visW; })
      : [-visW * 0.3, 0, visW * 0.3];
    const sc = stacked ? Math.min(1.05, visW / 10.5) : Math.min(1.75, visW / 10.5);
    objs.forEach((o, i) => { o.position.set(xs[i], 0, 0); o.scale.setScalar(sc); });
    spanY = 0;
    curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(xs[0] - 2.5, -1.95 * sc, -0.8), new THREE.Vector3(xs[0], -1.85 * sc, -0.4), new THREE.Vector3((xs[0] + xs[1]) / 2, -1.15 * sc, -0.6),
      new THREE.Vector3(xs[1], -1.85 * sc, -0.4), new THREE.Vector3((xs[1] + xs[2]) / 2, -1.15 * sc, -0.6), new THREE.Vector3(xs[2], -1.85 * sc, -0.4), new THREE.Vector3(xs[2] + 2.5, -1.95 * sc, -0.8)]);
    if (tube) { scene.remove(tube); tube.geometry.dispose(); }
    tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 200, 0.035, 8, false), tubeMat);
    scene.add(tube);
  }
  layout(); new ResizeObserver(layout).observe(host);
  window.addEventListener("resize", layout);

  const ptr = { x: 0, tx: 0 };
  window.addEventListener("pointermove", e => { ptr.tx = e.clientX / innerWidth - 0.5; }, { passive: true });
  const timer = new THREE.Timer(), colors = [new THREE.Color(0xc8ff38), new THREE.Color(0x4fe0ee), new THREE.Color(0xffb547)];
  const stops = [1 / 6, 3 / 6, 5 / 6];   // where each step sits along the path
  let t = 0;
  function frame(ts) {
    timer.update(ts);
    const dt = Math.min(timer.getDelta(), 0.05) * (still ? 0.3 : 1); t += dt;
    ptr.x += (ptr.tx - ptr.x) * 0.05;
    const u = (t * 0.12) % 1;
    const p = curve.getPointAt(u);
    runner.position.copy(p); halo.position.copy(p);
    const near = stops.map(s => Math.max(0, 1 - Math.abs(u - s) / 0.09));
    const k = near.indexOf(Math.max(...near));
    halo.material.color.copy(colors[k]);
    objs.forEach((o, i) => {
      const lift = near[i];
      o.position.y = 0.15 + Math.sin(t * 1.2 + i) * 0.08 + lift * 0.35;
      o.rotation.y = Math.sin(t * 0.6 + i * 1.7) * 0.35 + ptr.x * 0.5;
      o.rotation.x = -0.05 + Math.sin(t * 0.5 + i) * 0.05;
      glows[i].material.opacity = 0.05 + lift * 0.22;
    });
    objs[1].userData.bubbles.forEach((b, i) => { const ph = (t * 0.5 + i / 3) % 1; b.position.y = b.userData.home + ph * 0.4; b.material.opacity = Math.sin(ph * Math.PI); });
    const ball = objs[2].userData.ball; ball.rotation.y += dt * 1.5; ball.rotation.x += dt * 0.6;
    renderer.render(scene, camera);
  }
  new IntersectionObserver(([e]) => renderer.setAnimationLoop(e.isIntersecting ? frame : null)).observe(host);
  host.classList.add("live");
}

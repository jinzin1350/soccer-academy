// "What your child learns": a 3D tactics board that plays one drill from each program.
// Tabs switch the drill; the board turns slowly and can be dragged around.
import * as THREE from "three";
import { makeBall, grassTexture, canWebGL, still } from "./ball.js";

const host = document.getElementById("drills3d");
const tabs = Array.from(document.querySelectorAll("[data-drill]"));
if (host && canWebGL()) start(host); else if (host) host.classList.add("flat");

function start(host) {
  const mobile = window.matchMedia("(max-width: 760px)").matches;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.5 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  host.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);

  // the board: a slab of pitch with a goal at one end
  const W = 14, D = 9;
  const tex = grassTexture(1400, 900, 10, (g, w, h) => {
    const m = 14; g.strokeRect(m, m, w - 2 * m, h - 2 * m);
    g.strokeRect(w - m - 190, h / 2 - 240, 190, 480); g.strokeRect(w - m - 70, h / 2 - 110, 70, 220);
    g.beginPath(); g.arc(m, h / 2, 140, -Math.PI / 2, Math.PI / 2); g.stroke();
  });
  const side = new THREE.MeshStandardMaterial({ color: 0x0a1b4d, roughness: 0.8 });
  const top = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95 });
  const slab = new THREE.Mesh(new THREE.BoxGeometry(W, 0.4, D), [side, side, top, side, side, side]);
  slab.position.y = -0.2; slab.receiveShadow = true; scene.add(slab);
  const goal = new THREE.Group();
  const postMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4 });
  const post = new THREE.CylinderGeometry(0.06, 0.06, 1.2, 12);
  [-1.3, 1.3].forEach(z => { const m = new THREE.Mesh(post, postMat); m.position.set(0, 0.6, z); m.castShadow = true; goal.add(m); });
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.72, 12), postMat); bar.rotation.x = Math.PI / 2; bar.position.y = 1.2; goal.add(bar);
  const net = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.2, 12, 6), new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true, transparent: true, opacity: 0.35 }));
  net.rotation.y = Math.PI / 2; net.position.set(0.5, 0.6, 0); goal.add(net);
  goal.position.x = W / 2 - 0.35; scene.add(goal);

  scene.add(new THREE.HemisphereLight(0xffffff, 0x1f4fb4, 1.2));
  const sun = new THREE.DirectionalLight(0xffffff, 2.2); sun.position.set(-5, 10, 6); sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 7, bottom: -7 }); scene.add(sun);

  // players: claret for Tornado, navy for the other side; cones are orange
  const body = new THREE.CapsuleGeometry(0.22, 0.55, 6, 16);
  const head = new THREE.SphereGeometry(0.17, 20, 14);
  const mats = { us: new THREE.MeshStandardMaterial({ color: 0xe0312b, roughness: 0.55 }), them: new THREE.MeshStandardMaterial({ color: 0x12304d, roughness: 0.55 }),
    skin: new THREE.MeshStandardMaterial({ color: 0xd9a77c, roughness: 0.7 }) };
  function player(team) {
    const g = new THREE.Group();
    const b = new THREE.Mesh(body, mats[team]); b.position.y = 0.5; b.castShadow = true; g.add(b);
    const h = new THREE.Mesh(head, mats.skin); h.position.y = 1.05; h.castShadow = true; g.add(h);
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.3, 0.38, 32), new THREE.MeshBasicMaterial({ color: team === "us" ? 0xffc93c : 0xffffff, transparent: true, opacity: 0.8 }));
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.02; g.add(ring);
    return g;
  }
  const coneGeo = new THREE.ConeGeometry(0.16, 0.4, 16), coneMat = new THREE.MeshStandardMaterial({ color: 0xff7a1a, roughness: 0.6 });
  const ball = makeBall(0.17); ball.castShadow = true; scene.add(ball);
  const trailMat = new THREE.LineDashedMaterial({ color: 0x1f4fb4, dashSize: 0.25, gapSize: 0.18 });

  const V = (x, z) => new THREE.Vector3(x, 0, z);
  // each drill: who stands where, and a loop of moves; the ball goes to whoever has it
  const DRILLS = {
    fundamentals: {
      cones: [V(-4, 0), V(-2, 0), V(0, 0), V(2, 0), V(4, 0)],
      players: [{ team: "us", path: [V(-6, 0), V(-5, 1), V(-3, -1), V(-1, 1), V(1, -1), V(3, 1), V(5, -1), V(6, 0)] }],
      length: 7, ballWith: () => 0
    },
    technical: {
      cones: [V(-3, -2.5), V(3, -2.5), V(0, 2.8)],
      players: [{ team: "us", path: [V(-3.4, -2.8)] }, { team: "us", path: [V(3.4, -2.8)] }, { team: "us", path: [V(0, 3.2)] }],
      length: 6, passes: [[0, 1], [1, 2], [2, 0]]
    },
    match: {
      cones: [],
      players: [{ team: "us", path: [V(-4, -2), V(-1, -2), V(-0.5, -2), V(0, -2)] }, { team: "us", path: [V(-4, 1.5), V(-2, 2.2), V(1.5, 2.2), V(3.5, 0.8)] },
        { team: "them", path: [V(0.5, -0.5), V(-0.2, -1.4), V(0.2, -1.2), V(0.8, 0)] }],
      length: 6, story: true
    }
  };
  const group = new THREE.Group(); scene.add(group);
  let cur = null, actors = [], trail = null;
  function along(path, k) {   // a point k (0..1) of the way along a path
    if (path.length === 1) return path[0].clone();
    const seg = Math.min(path.length - 2, Math.floor(k * (path.length - 1))), f = k * (path.length - 1) - seg;
    return new THREE.Vector3().lerpVectors(path[seg], path[seg + 1], f);
  }
  function setDrill(name) {
    cur = DRILLS[name]; group.clear(); actors = [];
    cur.cones.forEach(c => { const m = new THREE.Mesh(coneGeo, coneMat); m.position.copy(c).setY(0.2); m.castShadow = true; group.add(m); });
    cur.players.forEach(p => { const g = player(p.team); g.position.copy(p.path[0]); group.add(g); actors.push(g); });
    if (trail) { scene.remove(trail); trail.geometry.dispose(); trail = null; }
    if (cur.passes) {
      const pts = cur.passes.map(([a]) => cur.players[a].path[0].clone().setY(0.05)); pts.push(pts[0].clone());
      trail = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), trailMat); trail.computeLineDistances(); scene.add(trail);
    }
    tabs.forEach(t => t.setAttribute("aria-selected", t.dataset.drill === name ? "true" : "false"));
    document.querySelectorAll("[data-drill-text]").forEach(p => { p.hidden = p.dataset.drillText !== name; });
    clock = 0;
  }
  let clock = 0;
  const tmp = new THREE.Vector3();
  function play(dt) {
    clock = (clock + dt) % cur.length;
    const k = clock / cur.length;
    if (cur.passes) {
      // three players pass round the triangle; the ball rolls between them with a small lift
      const n = cur.passes.length, seg = Math.floor(k * n), f = (k * n) % 1, [a, b] = cur.passes[seg];
      const from = cur.players[a].path[0], to = cur.players[b].path[0];
      const e = f < 0.25 ? 0 : (f - 0.25) / 0.75;     // a short pause to receive, then the pass
      tmp.lerpVectors(from, to, e); ball.position.set(tmp.x, 0.17 + Math.sin(e * Math.PI) * 0.35, tmp.z);
      actors.forEach((g, i) => { g.position.y = (i === a && f < 0.25) ? Math.sin(f * 4 * Math.PI) * 0.05 : 0; g.lookAt(ball.position.x, 0, ball.position.z); });
    } else if (cur.story) {
      // 2 against 1: the first player draws the defender, passes wide, the overlap runs on and shoots
      actors.forEach((g, i) => { const p = along(cur.players[i].path, Math.min(1, k * 1.35)); g.position.set(p.x, 0, p.z); });
      const A = actors[0].position, B = actors[1].position, goalMouth = V(W / 2 - 0.4, 0.3);
      if (k < 0.35) ball.position.set(A.x + 0.35, 0.17, A.z);
      else if (k < 0.55) { const e = (k - 0.35) / 0.2; tmp.lerpVectors(V(A.x + 0.35, A.z), V(B.x + 0.4, B.z), e); ball.position.set(tmp.x, 0.17, tmp.z); }
      else if (k < 0.78) ball.position.set(B.x + 0.4, 0.17, B.z);
      else { const e = Math.min(1, (k - 0.78) / 0.15); tmp.lerpVectors(V(B.x + 0.4, B.z), goalMouth, e); ball.position.set(tmp.x, 0.17 + Math.sin(e * Math.PI) * 0.6, tmp.z); }
      actors.forEach(g => g.lookAt(ball.position.x, 0, ball.position.z));
    } else {
      // dribbling a slalom: the ball stays a step ahead of the player
      const p = along(cur.players[0].path, k), ahead = along(cur.players[0].path, Math.min(1, k + 0.02));
      actors[0].position.copy(p); actors[0].lookAt(ahead.x, 0, ahead.z);
      tmp.subVectors(ahead, p).normalize().multiplyScalar(0.4); ball.position.set(p.x + tmp.x, 0.17, p.z + tmp.z);
    }
    ball.rotation.z -= dt * 6; ball.rotation.x += dt * 2;
  }

  function resize() { const w = host.clientWidth, h = host.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
  resize(); new ResizeObserver(resize).observe(host);
  // drag to turn the board
  let yaw = -0.5, yawT = -0.5, drag = null;
  host.addEventListener("pointerdown", e => { drag = e.clientX; host.setPointerCapture(e.pointerId); });
  host.addEventListener("pointermove", e => { if (drag !== null) { yawT += (e.clientX - drag) * 0.008; drag = e.clientX; } });
  host.addEventListener("pointerup", () => { drag = null; });
  tabs.forEach(t => t.addEventListener("click", () => setDrill(t.dataset.drill)));
  setDrill("fundamentals");

  const timer = new THREE.Timer();
  function frame(ts) {
    timer.update(ts);
    const dt = Math.min(timer.getDelta(), 0.05);
    play(dt);
    if (drag === null) yawT += dt * 0.06;
    yaw += (yawT - yaw) * 0.08;
    const r = mobile ? 17.5 : 14.5;
    camera.position.set(Math.sin(yaw) * r, mobile ? 12 : 9.2, Math.cos(yaw) * r);
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
  }
  if (still) { play(1.2); frame(performance.now()); tabs.forEach(t => t.addEventListener("click", () => { play(1.2); frame(performance.now()); })); return; }
  new IntersectionObserver(([e]) => renderer.setAnimationLoop(e.isIntersecting ? frame : null)).observe(host);
}

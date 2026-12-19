import * as THREE from "three";
import { R } from "./physics.js";

/* the match ball: panels drawn in the shader from the shape of a truncated icosahedron */
export function makeBallMesh() {
  const mat = new THREE.MeshPhongMaterial({ color: 0xffffff, shininess: 70, specular: 0x555555 });
  const phi = (1 + Math.sqrt(5)) / 2;
  const ico = [[-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0], [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi], [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]]
    .map(v => new THREE.Vector3(...v).normalize());
  const dod = [];
  for (const a of [-1, 1]) for (const b of [-1, 1]) for (const c of [-1, 1]) dod.push(new THREE.Vector3(a, b, c));
  for (const a of [-1, 1]) for (const b of [-1, 1]) { dod.push(new THREE.Vector3(0, a / phi, b * phi)); dod.push(new THREE.Vector3(a / phi, b * phi, 0)); dod.push(new THREE.Vector3(a * phi, 0, b / phi)); }
  dod.forEach(v => v.normalize());
  mat.onBeforeCompile = sh => {
    sh.uniforms.uP = { value: ico }; sh.uniforms.uH = { value: dod };
    sh.vertexShader = "varying vec3 vObj;\n" + sh.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nvObj = position;");
    sh.fragmentShader = "uniform vec3 uP[12]; uniform vec3 uH[20]; varying vec3 vObj;\n" + sh.fragmentShader.replace("#include <color_fragment>",
      `#include <color_fragment>
       vec3 n = normalize(vObj);
       float b1 = -2., b2 = -2.; float isP = 0.;
       for (int i = 0; i < 12; i++) { float d = dot(n, uP[i]); if (d > b1) { b2 = b1; b1 = d; isP = 1.; } else if (d > b2) b2 = d; }
       for (int i = 0; i < 20; i++) { float d = dot(n, uH[i]); if (d > b1) { b2 = b1; b1 = d; isP = 0.; } else if (d > b2) b2 = d; }
       float seam = 1. - smoothstep(0.004, 0.016, b1 - b2);
       vec3 panel = mix(vec3(0.97), vec3(0.03, 0.27, 0.62), isP);
       // a thin gold ring around each blue panel
       float ring = isP * (1. - smoothstep(0.012, 0.03, abs(b1 - 0.945)));
       panel = mix(panel, vec3(1.0, 0.78, 0.1), ring * 0.9);
       diffuseColor.rgb *= mix(panel, vec3(0.55), seam * 0.8);`);
  };
  const m = new THREE.Mesh(new THREE.SphereGeometry(R, 32, 24), mat);
  m.castShadow = true;
  return m;
}

/* curved flight trail: a ribbon that faces the camera and fades towards its tail */
export function makeTrail(max = 90) {
  const pos = new Float32Array(max * 2 * 3), alpha = new Float32Array(max * 2);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("alpha", new THREE.BufferAttribute(alpha, 1));
  const idx = [];
  for (let i = 0; i < max - 1; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  geo.setIndex(idx);
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    uniforms: { color: { value: new THREE.Color(0xffffff) }, fade: { value: 1 } },
    vertexShader: "attribute float alpha; varying float vA; void main(){ vA = alpha; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",
    fragmentShader: "uniform vec3 color; uniform float fade; varying float vA; void main(){ gl_FragColor = vec4(color * vA * fade, vA * fade); }",
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  const pts = [];
  const side = new THREE.Vector3(), tan = new THREE.Vector3(), view = new THREE.Vector3();
  return {
    mesh,
    clear() { pts.length = 0; geo.setDrawRange(0, 0); mat.uniforms.fade.value = 1; },
    push(p) {
      const last = pts[pts.length - 1];
      if (last && last.distanceToSquared(p) < 0.04) return;
      pts.push(p.clone()); if (pts.length > max) pts.shift();
    },
    update(camera) {
      const n = pts.length;
      if (n < 2) { geo.setDrawRange(0, 0); return; }
      for (let i = 0; i < n; i++) {
        const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
        tan.subVectors(b, a).normalize();
        view.subVectors(camera.position, pts[i]).normalize();
        side.crossVectors(tan, view).normalize();
        const k = i / (n - 1);
        const w = 0.03 + 0.07 * k;
        pos.set([pts[i].x + side.x * w, pts[i].y + side.y * w, pts[i].z + side.z * w], i * 6);
        pos.set([pts[i].x - side.x * w, pts[i].y - side.y * w, pts[i].z - side.z * w], i * 6 + 3);
        alpha[i * 2] = alpha[i * 2 + 1] = Math.pow(k, 1.4) * 0.85;
      }
      geo.attributes.position.needsUpdate = true; geo.attributes.alpha.needsUpdate = true;
      geo.setDrawRange(0, (n - 1) * 6);
    },
    set fade(v) { mat.uniforms.fade.value = v; },
  };
}

/* dotted aim path shown while swiping */
export function makeGuide(n = 46) {
  const mat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85, depthWrite: false, toneMapped: false });
  const m = new THREE.InstancedMesh(new THREE.SphereGeometry(0.055, 8, 6), mat, n);
  m.count = 0; m.frustumCulled = false; m.renderOrder = 5;
  const m4 = new THREE.Matrix4(), col = new THREE.Color();
  return {
    mesh: m,
    show(pts, upto, warn) {
      // dots every ~0.7 m along the path
      let acc = 0, k = 0;
      const total = Math.floor(pts.length * upto);
      for (let i = 1; i < total && k < n; i++) {
        const a = pts[i - 1], b = pts[i];
        acc += Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
        if (acc < 0.75) continue;
        acc = 0;
        const s = 1 - 0.55 * (i / total);
        m4.makeScale(s, s, s).setPosition(b[0], b[1], b[2]);
        m.setMatrixAt(k, m4);
        m.setColorAt(k, col.setHex(warn && i > total - 6 ? 0xff6b6b : 0xffffff));
        k++;
      }
      m.count = k; m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true;
    },
    hide() { m.count = 0; },
  };
}

/* confetti and grass bits */
export function makeBurst(n = 220) {
  const geo = new THREE.PlaneGeometry(0.09, 0.14);
  const mat = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, toneMapped: false });
  const m = new THREE.InstancedMesh(geo, mat, n);
  m.count = 0; m.frustumCulled = false;
  const parts = [];
  const cols = [0xffd60a, 0x0c69b8, 0xffffff, 0x38e07b, 0xf72585, 0xff8c1a].map(c => new THREE.Color(c));
  const o = new THREE.Object3D();
  return {
    mesh: m,
    fire(at, count = n, spread = 1) {
      parts.length = 0;
      for (let i = 0; i < Math.min(n, count); i++) {
        parts.push({ p: at.clone().add(new THREE.Vector3((Math.random() - 0.5) * 6 * spread, Math.random() * 1.5, (Math.random() - 0.5) * 2)),
          v: new THREE.Vector3((Math.random() - 0.5) * 6, 5 + Math.random() * 7, 2 + Math.random() * 5),
          r: new THREE.Vector3(Math.random() * 6, Math.random() * 6, Math.random() * 6), c: cols[i % cols.length], life: 3 + Math.random() * 1.5 });
        m.setColorAt(i, parts[i].c);
      }
      m.count = parts.length; if (m.instanceColor) m.instanceColor.needsUpdate = true;
    },
    update(dt, t) {
      if (!parts.length) return;
      let alive = 0;
      parts.forEach((q, i) => {
        q.life -= dt;
        q.v.y -= 4.5 * dt; q.v.multiplyScalar(1 - 1.6 * dt);
        q.v.x += Math.sin(t * 3 + i) * 0.6 * dt;
        q.p.addScaledVector(q.v, dt);
        if (q.p.y < 0.02) { q.p.y = 0.02; q.v.set(0, 0, 0); }
        if (q.life > 0) alive++;
        o.position.copy(q.p); o.rotation.set(q.r.x * t, q.r.y * t, q.r.z * t);
        const s = q.life > 0 ? 1 : 0; o.scale.set(s, s, s);
        o.updateMatrix(); m.setMatrixAt(i, o.matrix);
      });
      m.instanceMatrix.needsUpdate = true;
      if (!alive) { parts.length = 0; m.count = 0; }
    },
  };
}

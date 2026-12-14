// A Tornado match ball: 12 claret pentagons and 20 white hexagons with stitched seams.
// The panels are the Voronoi cells of the 32 face centres of a truncated icosahedron,
// worked out in the shader, so the ball stays sharp at any size.
import * as THREE from "three";

const p = (1 + Math.sqrt(5)) / 2;
function centres() {
  const ico = [[-1, p, 0], [1, p, 0], [-1, -p, 0], [1, -p, 0], [0, -1, p], [0, 1, p], [0, -1, -p], [0, 1, -p], [p, 0, -1], [p, 0, 1], [-p, 0, -1], [-p, 0, 1]]
    .map(v => new THREE.Vector3(...v).normalize());
  const faces = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
    [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
  const out = ico.slice();
  faces.forEach(f => out.push(ico[f[0]].clone().add(ico[f[1]]).add(ico[f[2]]).normalize()));
  return out;   // first 12 are the pentagons
}

export function ballMaterial(opts = {}) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uC: { value: centres() },
      uPent: { value: new THREE.Color(opts.pent || "#0A1B4D") },
      uHex: { value: new THREE.Color(opts.hex || "#F5F1EA") },
      uSeam: { value: new THREE.Color("#2A1A1F") },
      uRim: { value: new THREE.Color(opts.rim || "#7DB8F0") },
      uLight: { value: new THREE.Vector3(-0.5, 0.8, 0.6).normalize() }
    },
    vertexShader: `
      varying vec3 vObj; varying vec3 vN; varying vec3 vView;
      void main() {
        vObj = normalize(position);
        vN = normalize(normalMatrix * normal);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vView = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      uniform vec3 uC[32]; uniform vec3 uPent; uniform vec3 uHex; uniform vec3 uSeam; uniform vec3 uRim; uniform vec3 uLight;
      varying vec3 vObj; varying vec3 vN; varying vec3 vView;
      void main() {
        float d1 = -2.0, d2 = -2.0; int id = 0;
        for (int i = 0; i < 32; i++) {
          float d = dot(vObj, uC[i]);
          if (d > d1) { d2 = d1; d1 = d; id = i; } else if (d > d2) { d2 = d; }
        }
        float edge = d1 - d2;
        vec3 base = id < 12 ? uPent : uHex;
        float puff = mix(0.72, 1.0, smoothstep(0.0, 0.07, edge));      // panels bulge between seams
        vec3 col = base * puff;
        col = mix(uSeam, col, smoothstep(0.004, 0.011, edge));          // the stitched seam
        vec3 n = normalize(vN);
        vec3 l = normalize((viewMatrix * vec4(uLight, 0.0)).xyz);
        float diff = max(dot(n, l), 0.0);
        float spec = pow(max(dot(reflect(-l, n), vView), 0.0), 36.0) * (id < 12 ? 0.25 : 0.55);
        float rim = pow(1.0 - max(dot(n, vView), 0.0), 3.0);
        vec3 lit = col * (0.28 + 0.85 * diff) + spec + uRim * rim * 0.55;
        gl_FragColor = vec4(lit, 1.0);
      }`
  });
}

export function makeBall(r = 1, opts) {
  return new THREE.Mesh(new THREE.SphereGeometry(r, 96, 64), ballMaterial(opts));
}

// a soft round shadow for under the ball
export function shadowTexture() {
  const c = document.createElement("canvas"); c.width = c.height = 128;
  const g = c.getContext("2d"), grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grd.addColorStop(0, "rgba(0,0,0,.65)"); grd.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = grd; g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

// grass with mowing stripes and chalk lines drawn on a canvas
export function grassTexture(w, h, stripes, draw) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const g = c.getContext("2d");
  for (let i = 0; i < stripes; i++) {
    g.fillStyle = i % 2 ? "#1E5E30" : "#246B37";
    g.fillRect(Math.floor(i * w / stripes), 0, Math.ceil(w / stripes) + 1, h);
  }
  // fine grain so the grass isn't flat
  const img = g.getImageData(0, 0, w, h), d = img.data;
  for (let i = 0; i < d.length; i += 4) { const n = (Math.random() - 0.5) * 16; d[i] += n; d[i + 1] += n; d[i + 2] += n; }
  g.putImageData(img, 0, 0);
  g.strokeStyle = "rgba(255,255,255,.88)"; g.lineWidth = Math.max(3, w / 300);
  if (draw) draw(g, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

export function canWebGL() {
  try { const c = document.createElement("canvas"); return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl"))); }
  catch (e) { return false; }
}
export const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

import * as THREE from "three";
import { makeBoot } from "./boots.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

// Rounded, chunky footballers built from simple shapes. Every part carries its colour in the vertices,
// so a whole team shares one material and a standing player can be merged into a single mesh.

export const bodyMat = new THREE.MeshLambertMaterial({ vertexColors: true });

const SKINS = [0xf1c7a3, 0xe0ac86, 0xc68b62, 0x9c6644, 0x6f4a32, 0xf5d0b5];
const HAIRS = [0x2b1b12, 0x3d2817, 0x111111, 0x6b4226, 0xb8873b, 0x1d1d1d];

function painted(geo, color) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  const c = new THREE.Color(color);
  const n = g.attributes.position.count, arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { arr[i * 3] = c.r; arr[i * 3 + 1] = c.g; arr[i * 3 + 2] = c.b; }
  g.setAttribute("color", new THREE.BufferAttribute(arr, 3));
  if (g.attributes.uv) g.deleteAttribute("uv");
  return g;
}

function cap(r, l, color, seg = 10) { return painted(new THREE.CapsuleGeometry(r, l, 4, seg), color); }
function ball(r, color, seg = 12) { return painted(new THREE.SphereGeometry(r, seg, Math.round(seg * 0.75)), color); }
function cyl(rt, rb, h, color, seg = 12) { return painted(new THREE.CylinderGeometry(rt, rb, h, seg), color); }

function piece(group, geo, x, y, z, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0) {
  const m = new THREE.Mesh(geo, bodyMat);
  m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.rotation.set(rx, ry, rz);
  m.castShadow = true;
  group.add(m);
  return m;
}

/*
 kit: { shirt, shorts, socks, boots?, gloves?, skin?, hair? }
 Returns { root, j } where j holds the joints that animations turn.
*/
export function makePlayer(kit, seed = 0) {
  const skin = kit.skin ?? SKINS[seed % SKINS.length];
  const hair = kit.hair ?? HAIRS[(seed * 7 + 3) % HAIRS.length];
  const boots = kit.boots ?? [0x111111, 0xffffff, 0xff3d00, 0x00b4d8][seed % 4];
  const hands = kit.gloves ?? skin;
  const root = new THREE.Group();
  const j = {};
  const pelvis = j.pelvis = new THREE.Group(); pelvis.position.y = 0.93; root.add(pelvis);
  piece(pelvis, cyl(0.185, 0.2, 0.26, kit.shorts), 0, -0.04, 0, 1, 1, 0.82);

  const torso = j.torso = new THREE.Group(); torso.position.y = 0.06; pelvis.add(torso);
  // Athletic cut: curved shoulder, rib cage, waist, hem.
  const rings=[[.179,-.072],[.19,-.03],[.177,.055],[.178,.14],[.19,.21],[.212,.32],[.228,.41],[.211,.458],[.125,.495],[.079,.503]];
  piece(torso,painted(new THREE.LatheGeometry(rings.map(([x,y])=>new THREE.Vector2(x,y)),24),kit.shirt),0,0,0,1,1,.673);
  piece(torso,cyl(.188,.19,.019,kit.trim),0,-.037,0,1,1,.68);
  piece(torso,cyl(.23,.231,.018,kit.trim),0,.399,0,1,1,.685);
  piece(torso,ball(.03,kit.trim),.09,.326,.136,1,1.27,.19);
  piece(torso,ball(.021,kit.shirt),.09,.329,.142,1,1.27,.17);
  if (kit.trim) piece(torso, cyl(0.07, 0.085, 0.05, kit.trim), 0, 0.49, 0.0, 1, 1, 0.9);
  piece(torso, cap(0.055, 0.06, skin, 8), 0, 0.53, 0);

  const head = j.head = new THREE.Group(); head.position.y = 0.65; torso.add(head);
  piece(head,ball(.121,skin,18),0,.009,0,.87,1.155,.89);
  piece(head,ball(.079,skin,14),0,-.04,.022,.99,1.05,.99);
  piece(head,ball(.021,skin,8),0,-.015,.103,.63,1.19,1);
  piece(head,ball(.126,hair,18),0,.056,-.018,.88,.87,.92,-.28);
  piece(head,ball(.111,hair,16),0,.022,-.052,.95,.88,.71);
  for(let i=-4;i<=4;i++){
   piece(head,ball(.031,hair,8),i*.02,.124-Math.abs(i)*.008,.039,.92,.98,1.9,-.36,.16);
  }
  piece(head,ball(.019,0x894739,8),0,-.064,.099,1,.18,.12);
  for(const s of [-1,1]){
   piece(head,ball(.011,0x191829,8),s*.042,.008,.10,1,.83,.73);
   piece(head,ball(.019,hair,6),s*.043,.027,.099,1.12,.21,.21,0,0,s*.088);
   piece(head,ball(.018,skin,8),s*.104,-.008,-.001,.64,1.53,.88);
  }
  for (const s of [-1, 1]) {
    const k = s < 0 ? "L" : "R";
    const sh = j["sh" + k] = new THREE.Group(); sh.position.set(0.25 * s, 0.43, 0); torso.add(sh);
    piece(sh,cap(.079,.101,kit.shirt,12),0,-.044,0);
    piece(sh,cyl(.077,.075,.027,kit.trim),0,-.125,0);
    piece(sh,ball(.084,kit.shirt),-.022*s,.004,0);
    piece(sh, cap(0.058, 0.18, skin, 8), 0, -0.16, 0);
    const el = j["el" + k] = new THREE.Group(); el.position.y = -0.3; sh.add(el);
    piece(el, cap(0.052, 0.17, skin, 8), 0, -0.12, 0);
    piece(el,ball(.051,skin),0,0,0);
    piece(el,cyl(.055,.043,.115,kit.gloves?kit.shirt:skin),0,-.199,0);
    piece(el,cyl(.051,.048,.034,kit.gloves?kit.trim:0xf0f5fc),0,-.241,0);
    piece(el,ball(kit.gloves?.074:.053,hands,10),0,-.306,0,1,1.24,.68);
    if(kit.gloves){
      for(let f=-2;f<2;f++)piece(el,cap(.018,.065,hands),.033*(f+.5),-.377+Math.abs(f)*.006,0);
      piece(el,cap(.027,.04,hands),-.075*s,-.31,.021,1,1,1,0,0,-s*.37);
      piece(el,ball(.037,0x10284a),0,-.303,.047,1,.62,.21);
    }

    const hip = j["hip" + k] = new THREE.Group(); hip.position.set(0.1 * s, -0.07, 0); pelvis.add(hip);
    piece(hip,cap(.085,.26,skin,12),0,-.222,0);
    piece(hip,cyl(.11,.101,.20,kit.shorts),0,-.09,0);
    piece(hip,cyl(.101,.102,.015,kit.trim),0,-.185,0);
    piece(hip,cyl(.012,.012,.18,kit.trim),s*.102,-.095,0);
    const kn = j["kn" + k] = new THREE.Group(); kn.position.y = -0.42; hip.add(kn);
    piece(kn, ball(.072,skin,10),0,.008,0);
    if (kit.kicker) {
      piece(kn, cap(0.071, 0.19, kit.socks, 10), 0, -0.151, 0);
      piece(kn, cyl(0.065, 0.045, 0.185, kit.socks), 0, -0.296, 0);
      piece(kn, cyl(.072, .072, .021, kit.trim), 0, -.081, 0);
      j["boot" + k] = makeBoot(boots, bodyMat);
      kn.add(j["boot" + k]);
    } else {
      piece(kn, cap(0.075, 0.24, kit.socks, 8), 0, -0.2, 0);
      piece(kn, cap(0.07, 0.15, boots, 8), 0, -0.4, 0.06, 1, 1, 1.05, Math.PI / 2);
    }
  }
  root.userData.j = j;
  return { root, j };
}

export function numberPatch(text, color, ink) {
  const c = document.createElement("canvas"); c.width = 128; c.height = 128;
  const g = c.getContext("2d");
  g.clearRect(0,0,128,128);
  g.fillStyle = ink; g.font = "900 92px Nunito, Arial, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
  const [num,tag]=text.split('|');g.fillText(num,64,81,122);g.font='900 24px Arial';g.fillText(tag||'',64,17,124);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.26), new THREE.MeshLambertMaterial({ map: t, transparent:true, depthWrite:false }));
  return m;
}

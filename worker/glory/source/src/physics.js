// Ball flight, wall, goal frame and goalkeeper. Pure maths (no three.js), so it also runs in tests.
// Units: metres, seconds, radians. Goal line is z = 0, the goal mouth spans x = -3.66..3.66, the pitch is z > 0.

export const G = 9.81;
export const R = 0.11;             // ball radius
export const KD = 0.0135;          // drag: 0.5 * rho * Cd * A / m
export const KM = 0.0102;          // Magnus lift (a little stronger than real life so the bend reads on a phone)
export const SPIN_TAU = 6;         // seconds for spin to fall to 1/e
export const HALF = 3.66;
export const GOAL_H = 2.44;
export const POST_R = 0.06;
export const NET_D = 2.0;
export const KEEPER_LEN = 2.12;    // feet to finger tips with arms up
export const KEEPER_R = 0.24;
export const WALL_R = 0.25;
export const WALL_LOW = 0.18, WALL_HIGH = 1.6;   // capsule segment; with the radius it covers 0 .. 1.85 m

const v3 = (x = 0, y = 0, z = 0) => [x, y, z];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const len = a => Math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2]);

// seeded random, so a level always lays out the same way
export function rng(seed) {
  let s = (seed >>> 0) || 1;
  return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
}

/* ---------------- layout ---------------- */

// A fixed wall: n players side by side, the outermost one on the line from the ball to just outside the near post.
export function layWall(ball, n, dist, side) {
  const s = side || (ball[0] >= 0 ? 1 : -1);   // which post the wall covers
  const ax = s * (HALF + 0.35), az = 0;
  let ux = ax - ball[0], uz = az - ball[2];
  const l = Math.hypot(ux, uz); ux /= l; uz /= l;
  // perpendicular pointing towards the middle of the goal
  let px = -uz, pz = ux;
  if (px * -s < 0) { px = -px; pz = -pz; }
  const out = [];
  for (let i = 0; i < n; i++) {
    const o = 0.12 + i * 0.5;
    out.push({ x: ball[0] + ux * dist + px * o, z: ball[2] + uz * dist + pz * o });
  }
  return { players: out, side: s, face: n===0?0:Math.atan2(ball[0] - out[0].x, ball[2] - out[0].z) };
}

// The keeper stands on the line that splits the angle between the posts, a step towards the far post.
export function keeperSpot(ball, wallSide) {
  const lx = -HALF - ball[0], lz = -ball[2], rx = HALF - ball[0], rz = -ball[2];
  const ll = Math.hypot(lx, lz), rl = Math.hypot(rx, rz);
  let bx = lx / ll + rx / rl, bz = lz / ll + rz / rl;
  const z = 0.45;
  const t = (z - ball[2]) / bz;
  let x = ball[0] + bx * t;
  x += -wallSide * 0.45;
  return { x: Math.max(-1.6, Math.min(1.6, x)), z };
}

/* ---------------- keeper ---------------- */

export function makeKeeper(spot, skill) {
  return {
    x0: spot.x, z: spot.z,
    react: skill.react, reach: skill.reach, read: skill.read, quick: skill.quick, track: skill.track ?? 0.6, early: skill.early ?? 0.42,
    plan: null, t: 0, side: 1,
    // pose: feet point B and body angle th (0 upright, + leans towards +x)
    bx: spot.x, by: 0, th: 0, crouch: 0, mode: "ready", caught: false,
  };
}

// Choose the whole body, feet to gloves, so that it is really in the way of a ball crossing at (dx, h): beside him he
// leans and steps, farther out he dives, and he never throws himself over or past a ball he could have touched.
const TH = Array.from({ length: 16 }, (_, i) => i * 0.1 + 0.02);
// f: how much of a full dive he has time for (a far ball seen late can't be reached, and he is seen to fall short of it).
function divePose(dx, h, k, f = 1) {
  const s = Math.sign(dx) || 1, ax = Math.abs(dx), maxX = 1.15 * k.reach * f, maxY = 0.78 * k.reach * f, maxTh = 0.5 + 1.04 * f, L = KEEPER_LEN;
  let best = null, low = 1e9;
  for (const th of TH) {
    if (th > maxTh) break;
    const sn = Math.sin(th), cs = Math.cos(th);
    for (let i = 0; i <= 8; i++) for (let j = 0; j <= 4; j++) {
      const bx = maxX * i / 8, by = maxY * j / 4;
      const px = ax - bx, py = h - by - 0.12, t = Math.max(0, Math.min(1, (px * sn * L + py * (cs * L - 0.12)) / (L * L)));
      const d = Math.hypot(px - sn * L * t, py - (cs * L - 0.12) * t);
      // touch it first of all, with the hands or chest rather than the shins, and no farther than needed
      const cost = Math.max(0, d - 0.05) * 9 + Math.max(0, 0.5 - t) * 0.5 + bx * 0.22 + by * 0.4 + th * 0.16;
      if (cost < low) { low = cost; best = { bx, by, th }; }
    }
  }
  const dive = best.th > 0.55 || best.bx > 0.75, mode = dive ? "dive" : best.by > 0.05 ? "jump" : "stand";
  return { bx: best.bx * s, by: best.by, th: best.th * s, crouch: mode === "stand" && h < 0.7 ? 1 : 0, mode };
}

export function keeperStep(k, dt, ball, predict) {
  k.t += dt;
  if (k.caught) return;
  k.n = (k.n || 0) + 1;
  const near = c => ({ cx: Math.max(-HALF - 0.4, Math.min(HALF + 0.4, c.x)), cy: Math.max(0.15, Math.min(2.6, c.y)) });
  if (k.t >= k.react && ball && !(k.plan && k.plan.pose) && (!k.plan || k.n % 4 === 0)) {
    // he keeps reading the flight until he commits, and sees more of the bend as it comes
    const seen = k.plan ? Math.min(1, (k.t - k.react) / Math.max(0.2, k.plan.tc - k.react)) : 0;
    const c = predict(k.read + (1 - k.read) * k.track * seen), at = c ? near(c) : { cx: k.x0, cy: 1 };
    k.plan = { ...at, tc: c ? k.t + c.t : k.t + 0.8, start: null, pose: null, dur: 0 };
  }
  if (!k.plan) return;
  const P = k.plan;
  if (!P.pose) {
    // set his feet first, then go so that he arrives with the ball
    const far = P.cx - k.x0;
    k.x0 += Math.sign(far) * Math.min(Math.abs(far) * 0.6, 2.1 * k.quick * dt);
    const ax = Math.abs(P.cx - k.x0), dur = (ax < 0.6 ? 0.2 : 0.2 + 0.2 * (ax - 0.6)) / k.quick, go = Math.min(dur, k.early);
    if (k.t >= P.tc - go - 0.03 || k.t > k.react + 1.2) { P.f = Math.min(1, Math.max(0.2, (P.tc - k.t) / dur)); P.pose = divePose(P.cx - k.x0, P.cy, k, P.f); P.start = k.t; P.dur = Math.max(0.16, Math.min(dur, P.tc - k.t - 0.02)); k.mode = P.pose.mode; }
    else { k.bx = k.x0; return; }
  }
  const p = P.pose;
  const u = Math.min(1, (k.t - P.start) / P.dur);
  // on the way he still sees the ball, and his body bends towards where it is really going
  if (ball && u < 0.8 && k.n % 4 === 0 && ball.v[2] < -3) {
    const c = predict(1);
    if (c) {
      const q = near(c), m = 1.5 * k.quick * dt * 4, dx = q.cx - P.cx, dy = q.cy - P.cy, d = Math.hypot(dx, dy), g = d > m ? m / d : 1;
      P.cx += dx * g; P.cy += dy * g; P.tc = k.t + c.t;
      const n = divePose(P.cx - k.x0, P.cy, k, P.f), w = Math.min(1, dt * 4 * 16);
      if (Math.sign(n.th) === Math.sign(p.th) || Math.abs(p.th) < 0.4) { p.bx += (n.bx - p.bx) * w; p.by += (n.by - p.by) * w; p.th += (n.th - p.th) * w; }
    }
  }
  const e = 1 - (1 - u) * (1 - u);
  if (p.mode === "stand") {
    k.bx = k.x0 + p.bx * e; k.by = 0; k.th = p.th * e; k.crouch = p.crouch * e;
    return;
  }
  const after = k.t - P.start - P.dur;
  k.bx = k.x0 + p.bx * e;
  k.th = p.th * e;
  if (after <= 0.08) k.by = p.by * Math.sin(Math.min(1, u * 1.15) * Math.PI / 2);
  else {          // gravity brings him down
    const f = Math.min(1, (after - 0.08) / 0.4);
    k.by = p.by * (1 - f * f);
    if (p.mode === "dive") { const lie = Math.sign(p.th) * Math.PI / 2; k.th = p.th + (lie - p.th) * f * f; }
  }
}

// capsule from feet to finger tips
export function keeperCapsule(k) {
  const L = k.crouch ? KEEPER_LEN - 0.55 * k.crouch : KEEPER_LEN;
  const a = v3(k.bx, k.by + 0.12, k.z);
  const b = v3(k.bx + Math.sin(k.th) * L, k.by + Math.cos(k.th) * L, k.z);
  return { a, b, r: KEEPER_R };
}

/* ---------------- flight ---------------- */

export function makeBall(p) {
  return { p: [...p], v: v3(), w: v3(), knuckle: null, t: 0, rolled: 0 };
}

function accel(b, out) {
  const v = b.v, w = b.w, s = len(v);
  out[0] = -KD * s * v[0] + KM * (w[1] * v[2] - w[2] * v[1]) + (b.wind && b.p[1] > R + .02 ? b.wind[0] : 0);
  out[1] = -(b.g || G) - KD * s * v[1] + KM * (w[2] * v[0] - w[0] * v[2]);
  out[2] = -KD * s * v[2] + KM * (w[0] * v[1] - w[1] * v[0]);
  const k = b.knuckle;
  if (k && s > 14 && b.p[1] > R + 0.02) {
    const f = Math.min(1, (s - 14) / 10);
    out[0] += k.ax * f * Math.sin(b.t * k.fx + k.px);
    out[1] += k.ay * f * Math.sin(b.t * k.fy + k.py);
  }
}

function hitSegment(b, a, c, r, e, keepSpin) {
  // closest point on segment a-c to the ball centre
  const x = c[0] - a[0], y = c[1] - a[1], z = c[2] - a[2], px = b.p[0] - a[0], py = b.p[1] - a[1], pz = b.p[2] - a[2];
  const t = Math.max(0, Math.min(1, (px * x + py * y + pz * z) / ((x * x + y * y + z * z) || 1)));
  const dx = px - x * t, dy = py - y * t, dz = pz - z * t, dl = Math.sqrt(dx * dx + dy * dy + dz * dz), min = R + r;
  if (dl >= min || dl === 0) return null;
  const q = [a[0] + x * t, a[1] + y * t, a[2] + z * t], n = [dx / dl, dy / dl, dz / dl];
  b.p[0] = q[0] + n[0] * min; b.p[1] = q[1] + n[1] * min; b.p[2] = q[2] + n[2] * min;
  const vn = dot(b.v, n);
  if (vn >= 0) return null;
  const speed = -vn;
  b.v[0] -= (1 + e) * vn * n[0]; b.v[1] -= (1 + e) * vn * n[1]; b.v[2] -= (1 + e) * vn * n[2];
  if (!keepSpin) { b.w[0] *= 0.3; b.w[1] *= 0.3; b.w[2] *= 0.3; }
  b.knuckle = null;
  return { n, q, t, speed };
}

/*
 world: { wall: [{x,z}], keeper: keeper | null, track: bool }
 Returns events into state.ev; state.result is set once it is decided.
*/
export function makeShot(ball, world) {
  return { b: ball, world, ev: [], result: null, flags: { head: false, ring: false, sheet: false, wall: 0, keeper: 0, post: 0, crossed: false, goal: false },
    time: 0, settle: 0, cross: null, inGoal: false };
}

let lastDt = 0, decay = 1;
const tmp = v3(), POSTS = [[[-HALF, 0, 0], [-HALF, GOAL_H, 0]], [[HALF, 0, 0], [HALF, GOAL_H, 0]], [[-HALF, GOAL_H, 0], [HALF, GOAL_H, 0]]];
export function step(S, dt) {
  const b = S.b, W = S.world, F = S.flags;
  S.time += dt; b.t += dt;
  if (W.keeper) {
    const k = W.keeper;
    if (k.caught) {   // ball sits in his gloves
      const c = keeperCapsule(k);
      b.p[0] = c.a[0] + (c.b[0] - c.a[0]) * 0.62; b.p[1] = Math.max(R, c.a[1] + (c.b[1] - c.a[1]) * 0.62); b.p[2] = k.z + 0.25;
      b.v[0] = b.v[1] = b.v[2] = 0;
      keeperStep(k, dt, b, () => null);
      decide(S);
      return;
    }
    keeperStep(k, dt, b, read => predictCross(b, read, W, S.time, k.z > 1 ? k.z : 0));
  }
  accel(b, tmp);
  b.v[0] += tmp[0] * dt; b.v[1] += tmp[1] * dt; b.v[2] += tmp[2] * dt;
  const pz = b.p[2];
  b.p[0] += b.v[0] * dt; b.p[1] += b.v[1] * dt; b.p[2] += b.v[2] * dt;
  if (dt !== lastDt) { lastDt = dt; decay = Math.exp(-dt / SPIN_TAU); }
  b.w[0] *= decay; b.w[1] *= decay; b.w[2] *= decay;

  // ground
  if (b.p[1] < R) {
    b.p[1] = R;
    if (b.v[1] < 0) {
      const hit = -b.v[1];
      b.v[1] = hit > 0.7 ? hit * 0.5 : 0;
      if (hit > 1.2) S.ev.push({ type: "bounce", speed: hit, p: [...b.p] });
      // a spinning ball grips the grass a little
      b.v[0] *= 0.93; b.v[2] *= 0.93;
      b.w[0] *= 0.7; b.w[1] *= 0.85; b.w[2] *= 0.7;
      b.knuckle = null;
    }
    if (b.v[1] === 0) {
      const f = Math.max(0, 1 - 1.1 * dt);
      b.v[0] *= f; b.v[2] *= f;
      b.rolled = 1;
    }
  }

  // wall
  if (W.wall) for (const m of W.wall) {
    let mx = m.x, mz = m.z, my = 0;
    if (m.mv || m.jump) { const q = manAt(m, (W.at || 0) + S.time, S.time); mx = q[0]; mz = q[1]; my = q[2]; }
    const mr = m.r || WALL_R, mh = (m.h || WALL_HIGH + WALL_R) - mr;
    if (Math.abs(b.p[0] - mx) > 0.7 || Math.abs(b.p[2] - mz) > 0.7) continue;
    if (b.blast) {   // a wall breaker sends them flying and goes on
      if (!(S.down || (S.down = [])).includes(m) && Math.hypot(b.p[0] - mx, b.p[2] - mz) < R + mr && b.p[1] < mh + mr + my) { S.down.push(m); if (S.down.length === 1) for (const i of [0, 1, 2]) b.v[i] *= 0.94; S.ev.push({ type: "blast", p: [...b.p], who: m }); }
      continue;
    }
    const h = hitSegment(b, [mx, WALL_LOW + my, mz], [mx, mh + my, mz], mr, 0.3, false);
    if (h) { F.wall++; S.ev.push({ type: "wall", speed: h.speed, p: [...b.p], who: m }); }
  }

  // keeper
  if (W.keeper && !W.keeper.caught && b.p[2] < W.keeper.z + 2.55 && b.p[2] > W.keeper.z - 1.45) {
    const k = W.keeper, c = keeperCapsule(k);
    const h = hitSegment(b, c.a, c.b, c.r, 0.28, false);
    if (h) {
      F.keeper++;
      const torso = h.t < 0.75;
      if (h.speed < 14.5 && torso && !F.goal) {
        k.caught = true;
        S.ev.push({ type: "catch", speed: h.speed, p: [...b.p] });
      } else {
        // a parry pushes the ball wide of the goal
        b.v[0] += Math.sign(b.p[0] - k.x0 || 1) * h.speed * 0.25;
        b.v[2] = Math.abs(b.v[2]) * 0.6 + 1.5;
        S.ev.push({ type: "save", speed: h.speed, p: [...b.p] });
      }
    }
  }

  // goal frame
  if (b.p[2] > -NET_D - 0.3 && b.p[2] < 0.5) {
    for (let i = 0; i < 3; i++) {
      if (i < 2 ? Math.abs(b.p[0] - POSTS[i][0][0]) > .4 : Math.abs(b.p[1] - GOAL_H) > .4) continue;
      const h = hitSegment(b, POSTS[i][0], POSTS[i][1], POST_R, 0.62, true);
      if (h) { F.post++; S.ev.push({ type: i === 2 ? "bar" : "post", speed: h.speed, p: [...b.p] }); }
    }
  }

  // the hoop on the way
  const H = W.ring;
  if (H && !F.ring) { const d = (b.p[0] - H.x) * H.nx + (b.p[2] - H.z) * H.nz, was = S.hoop; S.hoop = d;
    if (was > 0 && d <= 0) { S.past = true; if (Math.hypot((b.p[0] - H.x) * H.nz - (b.p[2] - H.z) * H.nx, b.p[1] - H.y) < H.r) { F.ring = true; S.ev.push({ type: "ring", p: [...b.p] }); } } }
  // a friend who heads it on, away from the keeper: the cleaner he gets it, the harder it goes
  const M = W.mate;
  if (M && !F.head && !F.wall) { const d = Math.hypot(b.p[0] - M.x, (b.p[1] - M.y) * .8, b.p[2] - M.z);
    if (d < M.r && (S.md === undefined || d <= S.md)) S.md = d;
    else if (S.md !== undefined) { const q = 1 - S.md / M.r, k = W.keeper, side = k ? (k.bx > M.x * .3 ? -1 : 1) : 1, v = 13 + 6 * q, tx = side * (1.5 + 1.5 * q), ty = q > .4 ? .45 : 1.0;
      F.head = true; S.headQ = q; const dx = tx - b.p[0], dz = -b.p[2], far = Math.hypot(dx, dz), t = far / v;
      b.v = [dx / t, (ty - b.p[1]) / t + .5 * (b.g || G) * t, dz / t]; b.w = [0, 0, 0]; b.knuckle = null; b.wind = null;
      if (k) { k.x0 = k.bx; k.plan = null; k.t = .06; k.mode = "ready"; }
      S.ev.push({ type: "head", p: [...b.p], q }); } }
  // a sheet over the goal, with holes in it
  if (W.sheet && !F.crossed && b.p[2] < 0 && pz >= 0 && Math.abs(b.p[0]) < HALF && b.p[1] < GOAL_H && !W.sheet.some(h => Math.hypot(b.p[0] - h.x, b.p[1] - h.y) < h.r)) {
    F.sheet = true; S.ev.push({ type: "sheet", p: [...b.p], v: [...b.v] }); b.p[2] = .02; b.v[2] *= -.22; b.v[0] *= .4; b.v[1] *= .3; b.w = [0, 0, 0]; b.knuckle = null; }

  // crossing the goal line
  if (!F.crossed && b.p[2] < -R && pz >= -R) {
    F.crossed = true;
    S.cross = { x: b.p[0], y: b.p[1], t: S.time, speed: len(b.v) };
    if (Math.abs(b.p[0]) < HALF && b.p[1] < GOAL_H && (!W.ring || F.ring)) { F.goal = true; S.inGoal = true; S.ev.push({ type: "goal", p: [...b.p] }); }
  }

  // the net
  if (S.inGoal) {
    let netHit = false;
    if (b.p[2] < -NET_D + R) { b.p[2] = -NET_D + R; if (b.v[2] < 0) { netHit = len(b.v) > 3; b.v[2] *= -0.08; b.v[0] *= 0.35; b.v[1] *= 0.35; } }
    if (Math.abs(b.p[0]) > HALF - R) { b.p[0] = Math.sign(b.p[0]) * (HALF - R); if (b.v[0] * b.p[0] > 0) { netHit = netHit || Math.abs(b.v[0]) > 3; b.v[0] *= -0.1; b.v[2] *= 0.5; } }
    if (b.p[1] > GOAL_H - R) { b.p[1] = GOAL_H - R; if (b.v[1] > 0) { netHit = netHit || b.v[1] > 3; b.v[1] *= -0.1; b.v[2] *= 0.6; } }
    if (netHit) S.ev.push({ type: "net", p: [...b.p], v: [...b.v] });
  } else if (F.crossed) {
    // advertising boards behind the goal stop stray balls
    if (b.p[2] < -4.6 && b.v[2] < 0) { b.p[2] = -4.6; b.v[2] *= -0.3; b.v[0] *= 0.5; if (b.p[1] < 1.1) S.ev.push({ type: "board", p: [...b.p] }); }
  }
  // side boards
  if (Math.abs(b.p[0]) > 33 && b.v[0] * b.p[0] > 0) { b.v[0] *= -0.3; }

  decide(S);
}

function decide(S) {
  if (S.result) return;
  const F = S.flags, b = S.b;
  if (F.goal) { S.result = classify(S, "goal"); return; }
  const speed = len(b.v);
  const stopped = speed < 0.4 && b.p[1] <= R + 0.01;
  const keeperHold = S.world.keeper && S.world.keeper.caught;
  if (F.crossed || stopped || keeperHold || F.sheet || S.time > (S.world.mate || b.g ? 7 : 5) || (F.keeper && S.time > (S.keeperAt || (S.keeperAt = S.time)) + 1.4)) {
    let r = "short";
    if (F.sheet) r = "sheet";
    else if (F.keeper) r = "save";
    else if (F.wall) r = "wall";
    else if (F.post) r = "post";
    else if (F.crossed) r = S.cross.y >= GOAL_H ? "over" : S.world.ring && !F.ring && Math.abs(S.cross.x) < HALF ? "noring" : "wide";
    S.result = classify(S, r);
  }
}

function classify(S, kind) {
  return { kind, at: S.time, cross: S.cross, post: S.flags.post > 0, keeper: S.flags.keeper > 0, wall: S.flags.wall > 0 };
}

// where a player of the wall stands: some walk from side to side, some jump when the ball is struck
export function manAt(m, t, since = 0) { let x = m.x, z = m.z, y = 0; if (m.mv) { const q = Math.sin((t / m.mv[2] + m.mv[3]) * Math.PI * 2); x += m.mv[0] * q; z += m.mv[1] * q; }
  if (m.jump && since > .10 && since < .92) y = m.jump * Math.sin((since - .10) / .82 * Math.PI); return [x, z, y]; }

// where (and when) the ball will cross the goal line, as a keeper reads it: read 0..1 is how much of the bend he sees
export function predictCross(b0, read, world, since = 0, line = 0) {
  const b = { p: [...b0.p], v: [...b0.v], w: [b0.w[0] * read, b0.w[1] * read, b0.w[2] * read], knuckle: null, blast: b0.blast, t: b0.t, g: b0.g, wind: b0.wind && [b0.wind[0] * read, 0] };
  const S = makeShot(b, { ...world, sheet: null, ring: null, mate: null, keeper: null, at: (world.at || 0) + since });
  for (let i = 0; i < 400; i++) {
    stepFlight(S, 1 / 120);
    if (S.flags.crossed || S.result) break;
    if (b.p[2] < line + 0.6 && b.v[2] < 0) {
      // close enough: extrapolate to the line
      const t = Math.max(0, b.p[2] - line) / -b.v[2];
      return { x: b.p[0] + b.v[0] * t, y: Math.max(R, b.p[1] + b.v[1] * t - 4.9 * t * t), t: S.time + t };
    }
  }
  return S.cross ? { x: S.cross.x, y: S.cross.y, t: S.cross.t } : null;
}

// flight without the keeper (used for prediction, aim lines and the solver)
export function stepFlight(S, dt) {
  const k = S.world.keeper; S.world.keeper = null;
  step(S, dt);
  S.world.keeper = k;
}

// ball path for drawing: returns points until it crosses the line, stops or hits something
export function path(p, v, w, world, maxT = 2.2, dt = 1 / 60, shot = null) {
  const b = makeBall(p); b.g = world.g; b.wind = world.wind; if (shot) { b.knuckle = shot.knuckle; b.blast = shot.blast; } b.v = [...v]; b.w = [...w];
  const S = makeShot(b, { ...world, keeper: null });
  const pts = [[...b.p]];
  const n = Math.ceil(maxT / dt);
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < 4; j++) stepFlight(S, dt / 4);
    pts.push([...b.p]);
    if (S.flags.wall || S.flags.post || S.flags.head || S.flags.sheet || b.p[2] < -0.3 || S.result) break;
  }
  return { pts, hit: S.flags.wall ? "wall" : S.flags.post ? "post" : null };
}

/* ---------------- aiming ---------------- */

const dirOf = (yaw, pitch) => [Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch)];

// where a ball kicked this way crosses the goal line (no wall, no keeper)
function crossAt(p, speed, yaw, pitch, w, kn, g) {
  const b = makeBall(p); b.g = g; b.knuckle = kn || null;
  const d = dirOf(yaw, pitch);
  b.v = [d[0] * speed, d[1] * speed, d[2] * speed]; b.w = [...w];
  const S = makeShot(b, { wall: null, keeper: null });
  for (let i = 0; i < 480; i++) {
    stepFlight(S, 1 / 120);
    if (S.flags.crossed) return { x: S.cross.x, y: S.cross.y };
    if (S.result || b.v[2] > 0) break;
  }
  // fell short: report how short as a very low crossing
  return { x: b.p[0], y: -1 - Math.max(0, b.p[2]) };
}

// Find the kick (direction) that takes a ball with this speed and spin to target (x, y) on the goal line.
export function solve(p, target, speed, w, kn, g) {
  const dx = target.x - p[0], dz = p[2];
  let yaw = Math.atan2(dx, dz);
  const dist = Math.hypot(dx, dz);
  let pitch = Math.atan2(target.y - p[1], dist) + 0.5 * Math.asin(Math.min(1, (g || G) * dist / (speed * speed)));
  const e = 0.003;
  for (let it = 0; it < 7; it++) {
    const c = crossAt(p, speed, yaw, pitch, w, kn, g);
    const fx = c.x - target.x, fy = c.y - target.y;
    if (Math.abs(fx) < 0.01 && Math.abs(fy) < 0.01) break;
    const cy = crossAt(p, speed, yaw + e, pitch, w, kn, g), cp = crossAt(p, speed, yaw, pitch + e, w, kn, g);
    const a = (cy.x - c.x) / e, bb = (cp.x - c.x) / e, cc = (cy.y - c.y) / e, d = (cp.y - c.y) / e;
    const det = a * d - bb * cc;
    if (Math.abs(det) < 1e-6) break;
    let dyaw = (d * fx - bb * fy) / det, dpitch = (-cc * fx + a * fy) / det;
    const m = Math.max(Math.abs(dyaw), Math.abs(dpitch));
    if (m > 0.15) { dyaw *= 0.15 / m; dpitch *= 0.15 / m; }
    yaw -= dyaw; pitch -= dpitch;
    pitch = Math.max(-0.06, Math.min(0.78, pitch));
  }
  const d = dirOf(yaw, pitch);
  return [d[0] * speed, d[1] * speed, d[2] * speed];
}

// Gathering Storm: a living tornado of particles in the club colours around the ball.
// Two canvases sandwich the 3D ball: particles behind the funnel's axis draw on the back one,
// particles in front of it on the front one, so the storm wraps around the ball.
(function () {
  const back = document.getElementById("vortexBack"), front = document.getElementById("vortexFront");
  if (!back || !front) return;
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const host = back.parentElement;
  const bx = back.getContext("2d"), fx = front.getContext("2d");

  // seeded randomness, so the storm is the same family every visit but never identical
  let seed = (Date.now() % 100000) + 1;
  function rand() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
  // smooth value noise for the axis sway
  const perm = Array.from({ length: 256 }, () => rand());
  function noise(t) { const i = Math.floor(t), f = t - i, u = f * f * (3 - 2 * f); return perm[i & 255] * (1 - u) + perm[(i + 1) & 255] * u; }

  const COLORS = [["#0A1B4D", 0.34], ["#1F4FB4", 0.26], ["#7DB8F0", 0.2], ["#E0312B", 0.12], ["#FFFFFF", 0.08]];
  function pick() { let r = rand(), a = 0; for (const [c, w] of COLORS) { a += w; if (r <= a) return c; } return COLORS[0][0]; }

  let W = 0, H = 0, dpr = 1, P = [];
  const mobile = window.matchMedia("(max-width: 760px)").matches;
  const N = mobile ? 260 : 520, TRAIL = 7;
  function spawn(p, fresh) {
    p.h = fresh ? rand() : rand() * 0.15;          // 0 = ground, 1 = top of the funnel
    p.a = rand() * Math.PI * 2;
    p.v = 0.6 + rand() * 0.8;                       // its own pace
    p.rise = 0.035 + rand() * 0.05;
    p.c = pick(); p.w = 1 + rand() * 2.6;
    p.fling = 0; p.hist = [];
    return p;
  }
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = host.clientWidth; H = host.clientHeight;
    [back, front].forEach(c => { c.width = W * dpr; c.height = H * dpr; c.style.width = W + "px"; c.style.height = H + "px"; });
    bx.setTransform(dpr, 0, 0, dpr, 0, 0); fx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize(); new ResizeObserver(resize).observe(host);
  for (let i = 0; i < N; i++) P.push(spawn({}, true));

  const ptr = { x: 0, tx: 0 };
  window.addEventListener("pointermove", e => { ptr.tx = (e.clientX / innerWidth - 0.5) * 2; }, { passive: true });

  // where the funnel stands in the hero: the same spot the ball is drawn
  function centre() {
    const narrow = W < 760;
    return { x: narrow ? W * 0.55 : W * 0.7, base: narrow ? 310 : H * 0.88, top: narrow ? 0 : H * 0.04, r0: narrow ? 30 : 54, r1: narrow ? W * 0.4 : Math.min(W * 0.26, 360) };
  }
  let t = 0, last = performance.now();
  function frame(now) {
    const dt = Math.min((now - last) / 1000, 0.05); last = now; t += dt;
    ptr.x += (ptr.tx - ptr.x) * 0.04;
    const C = centre();
    bx.clearRect(0, 0, W, H); fx.clearRect(0, 0, W, H);
    bx.lineCap = fx.lineCap = "round";
    for (const p of P) {
      p.h += p.rise * dt * p.v;
      if (p.h > 1.05) spawn(p, false);
      const r = C.r0 + (C.r1 - C.r0) * Math.pow(p.h, 1.6);
      // angular speed falls with radius: a fast base, a slow crown
      p.a += dt * p.v * (2.4 * (C.r0 + 40) / (r + 40) + 0.6);
      // the axis sways on two speeds of noise and leans toward the pointer
      const sway = (noise(t * 0.25 + p.h * 1.6) - 0.5) * 120 * p.h + (noise(t * 1.4 + 40) - 0.5) * 18 + ptr.x * 70 * p.h;
      const y = C.base - (C.base - C.top) * p.h;
      let x = C.x + sway + Math.cos(p.a) * r;
      const depth = Math.sin(p.a);                    // > 0 means in front of the ball
      // now and then a particle is flung clear on a tangent
      if (!p.fling && rand() < 0.0006) p.fling = 1;
      let fy = 0;
      if (p.fling) { p.fling += dt * 1.8; x += Math.sign(-Math.sin(p.a)) * p.fling * p.fling * 60; fy = -p.fling * 26; if (p.fling > 2.2) spawn(p, false); }
      p.hist.push([x, y + fy * 0.4 + depth * r * 0.18]);
      if (p.hist.length > TRAIL) p.hist.shift();
      if (p.hist.length < 2) continue;
      const g = depth > 0 ? fx : bx;
      const alpha = (depth > 0 ? 0.95 : 0.45) * Math.min(1, p.h * 6) * (p.fling ? Math.max(0, 1 - p.fling / 2.2) : 1);
      const width = p.w * (depth > 0 ? 1.25 : 0.7) * (0.6 + p.h * 0.8);
      g.strokeStyle = p.c; g.globalAlpha = alpha;
      for (let k = 1; k < p.hist.length; k++) {
        if (Math.abs(p.hist[k][0] - p.hist[k - 1][0]) + Math.abs(p.hist[k][1] - p.hist[k - 1][1]) > 90) continue;
        g.lineWidth = width * (k / p.hist.length);       // tapered toward the tail
        g.beginPath(); g.moveTo(p.hist[k - 1][0], p.hist[k - 1][1]); g.lineTo(p.hist[k][0], p.hist[k][1]); g.stroke();
      }
    }
    bx.globalAlpha = fx.globalAlpha = 1;
  }
  if (still) { for (let i = 0; i < 90; i++) frame(last + 16 * (i + 1)); return; }
  let on = true;
  function loop(now) { if (on) frame(now); requestAnimationFrame(loop); }
  requestAnimationFrame(loop);
  new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on) last = performance.now(); }).observe(host);
})();

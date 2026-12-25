// The moments in the lessons: tap a choice and the picture plays it out. Without this file every answer is simply readable on the page.
(() => {
  document.documentElement.classList.add("js");
  const calm = matchMedia("(prefers-reduced-motion:reduce)").matches, ease = (t) => t < .5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2, at = (el) => el.getAttribute("transform").match(/-?[\d.]+/g).slice(0, 2).map(Number);
  document.querySelectorAll("[data-moment]").forEach((m) => {
    const A = JSON.parse(m.dataset.moment), $ = (q) => m.querySelector(q), all = (q) => [...m.querySelectorAll(q)], ball = $(".ball"), flag = $(".flag"), arrow = $(".arrow");
    const who = { u: all(".pl.u"), t: all(".pl.t"), g: all(".pl.gk") }, men = [...who.u, ...who.t, ...who.g], home = men.map(at), b0 = at(ball); let run = 0;
    const put = (el, x, y) => el.setAttribute("transform", `translate(${x.toFixed(2)} ${y.toFixed(2)})`);
    function play(i) {
      const a = A[i], me = ++run, way = [b0, ...(a.ball || [])], moves = Object.entries(a.run || {}).map(([k, to]) => { const el = k === "g" ? who.g[0] : who[k[0]][+k.slice(1)]; return [el, home[men.indexOf(el)], to]; });
      men.forEach((el, n) => put(el, ...home[n])); put(ball, ...b0); flag.classList.remove("up");
      const leg = []; let len = 0; for (let n = 1; n < way.length; n++) { const d = Math.hypot(way[n][0] - way[n - 1][0], way[n][1] - way[n - 1][1]); leg.push(d); len += d; }
      // a curled ball is one smooth line through its points
      const pt = (u) => { if (a.curve && way.length === 4) { const k = 1 - u, f = (j) => k * k * k * way[0][j] + 3 * k * k * u * (way[1][j] * 1.25 - way[0][j] * .25) + 3 * k * u * u * way[2][j] + u * u * u * way[3][j]; return [f(0), f(1)]; }
        let s = u * len; for (let n = 0; n < leg.length; n++) { if (s <= leg[n] || n === leg.length - 1) { const k = leg[n] ? Math.min(1, s / leg[n]) : 1; return [0, 1].map((j) => way[n][j] + (way[n + 1][j] - way[n][j]) * k); } s -= leg[n]; } return b0; };
      arrow.setAttribute("d", way.length > 1 ? "M" + Array.from({ length: 25 }, (_, n) => pt(n / 24).map((v) => v.toFixed(1)).join(" ")).join("L") : "");
      const T = calm ? 1 : 700 + len * 16, t0 = performance.now();
      const step = (now) => { if (me !== run) return; const u = Math.min(1, (now - t0) / T), k = ease(u); if (way.length > 1) put(ball, ...pt(k)); moves.forEach(([el, p, q]) => put(el, p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k)); if (u < 1) requestAnimationFrame(step); else if (a.flag) flag.classList.add("up"); };
      requestAnimationFrame(step);
    }
    // a ball that ends with a player lies at his feet, not on his number
    A.forEach((a) => { const l = a.ball && a.ball[a.ball.length - 1]; if (!l || a.flag) return; const ends = men.map((el, n) => { const k = Object.entries(a.run || {}).find(([k]) => (k === "g" ? who.g[0] : who[k[0]][+k.slice(1)]) === el); return k ? k[1] : home[n]; }); if (ends.some((q) => Math.hypot(q[0] - l[0], q[1] - l[1]) < 2.4)) { l[0] += 2.8; l[1] += 2.4; } });
    all(".ask button").forEach((b) => b.onclick = () => { const i = +b.dataset.i; all(".ask button").forEach((x) => x.classList.remove("yes", "no")); all(".why").forEach((x) => x.classList.remove("on")); b.classList.add(A[i].ok ? "yes" : "no"); const w = b.nextElementSibling; w.classList.add("on"); w.setAttribute("role", "status"); play(i); });
  });
})();

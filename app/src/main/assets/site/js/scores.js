/* Football at a glance for children: shirts, big numbers, no reading. Kickademy.
   KickScores(root, data, {audio, img}) draws it; data comes from /api/scores (worker/scores.js). */
(function () {
  "use strict";
  const BODY = "M36 14 14 25 5 50l17 8 6-10v64h64V48l6 10 17-8-9-25-22-11c-4 9-13 13-24 13s-20-4-24-13z";
  let uid = 0;
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  function shirt(t) {
    const i = "k" + ++uid, p = t.p === "s" ? [28, 48, 68, 88].map((x) => `<path d="M${x - 4} 10h10v110h-10z"/>`).join("") : t.p === "v" ? '<path d="M5 20h23v45H5zM92 20h23v45H92z"/>' : t.p === "d" ? '<path d="M28 40l64 60v18L28 58z"/>' : "";
    return `<svg class="ks-shirt" viewBox="0 0 120 120" aria-hidden="true"><clipPath id="${i}"><path d="${BODY}"/></clipPath><path d="${BODY}" fill="${t.a}"/><g clip-path="url(#${i})" fill="${t.b}">${p}<path d="M5 50l17 8 4-7-19-8zM115 50l-17 8-4-7 19-8z"/></g><path d="M36 14c4 9 13 13 24 13s20-4 24-13" fill="none" stroke="${t.b}" stroke-width="6"/><path d="${BODY}" fill="none" stroke="#0b102e" stroke-opacity=".35" stroke-width="2.5" stroke-linejoin="round"/></svg>`;
  }
  const BALL = '<svg class="ks-ball" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.6" fill="#fff" stroke="#0b102e" stroke-width="1.6"/><path d="M12 7.4l4.4 3.2-1.7 5.1H9.3l-1.7-5.1z" fill="#0b102e"/><path d="M12 7.4V2M16.4 10.600l5-1.700M14.7 15.700l3.2 4.300M9.3 15.700l-3.2 4.300M7.6 10.600l-5-1.7" stroke="#0b102e" stroke-width="1.5"/></svg>';
  const CUP = (c) => `<svg class="ks-cup" viewBox="0 0 64 70" aria-hidden="true"><g fill="${c}"><path d="M14 5h36v17c0 13-7 21-18 21S14 35 14 22zM28 42h8v12h-8zM18 54h28v11H18z"/></g><path d="M14 10H5c0 12 4 18 12 20M50 10h9c0 12-4 18-12 20" fill="none" stroke="${c}" stroke-width="5"/></svg>`;
  const ICON = { games: BALL, next: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M12 6.500V12l4 2.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>', table: CUP("currentColor"), goals: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21.100l1.4-7L2 9.300l7-.8z" fill="currentColor"/></svg>' };
  // the News front page: the newest results and the next games in one row; a tap opens the scores
  function peek(root, D, open) {
    const G = [];
    Object.keys(D.leagues).forEach((k) => D.leagues[k].g.forEach((g) => G.push(Object.assign({ k }, g))));
    const by = (n) => (a, b) => (a.at < b.at ? -n : a.at > b.at ? n : 0), now = Date.now();
    const list = G.filter((g) => g.hs != null).sort(by(-1)).slice(0, 6).concat(G.filter((g) => g.hs == null && new Date(g.at) > now).sort(by(1)).slice(0, 6));
    const T = (a) => D.teams[a] || { n: a, a: "#2b3676", b: "#fff", p: "" }, day = (g) => new Date(g.at).toLocaleDateString("en-CA", { weekday: "short", month: "short", day: "numeric", timeZone: "America/Toronto" });
    root.innerHTML = list.map((g) => { const o = g.hs != null, s = (a, w) => `<span class="ks-ps${w ? " win" : ""}">${shirt(T(a))}<b>${esc(T(a).n)}</b></span>`;
      return `<button type="button" class="ks-peek" data-lg="${g.k}" data-view="${o ? "games" : "next"}"><small>${esc(day(g))}</small>${s(g.h, o && g.hs > g.as)}<span class="ks-pn">${o ? `${g.hs} : ${g.as}` : new Date(g.at).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: "America/Toronto" })}</span>${s(g.a, o && g.as > g.hs)}</button>`; }).join("");
    root.addEventListener("click", (e) => { const b = e.target.closest(".ks-peek"); if (b) open(b.dataset.lg, b.dataset.view); });
  }
  window.KickScores = function (root, D, opt) {
    const O = Object.assign({ audio: "/audio/teams/", img: "", open: null }, opt), KEY = "ks.guess";
    let lg = D.leagues[O.lg] ? O.lg : Object.keys(D.leagues)[0], tab = O.view || "games", snd = null, guess = {};
    try { guess = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { /* no storage: guesses last until the page closes */ }
    const T = (a) => D.teams[a] || { n: a, a: "#2b3676", b: "#ffc23a", p: "" };
    const when = (at) => new Date(at), day = (d) => d.toLocaleDateString("en-CA", { weekday: "long", timeZone: "America/Toronto" }), date = (d) => d.toLocaleDateString("en-CA", { month: "short", day: "numeric", timeZone: "America/Toronto" }), hour = (d) => d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: "America/Toronto" });
    function say(a) { try { if (snd) snd.pause(); snd = new Audio(O.audio + a + ".mp3"); snd.play().catch(() => {}); } catch (e) { /* silent */ } }
    const side = (a, cls, tag) => `<${tag || "button type=button"} class="ks-side ${cls || ""}" data-team="${a}">${shirt(T(a))}<b>${esc(T(a).n)}</b></${tag ? tag : "button"}>`;
    const groups = (list, f) => { const out = []; list.forEach((g) => { const k = day(when(g.at)) + ", " + date(when(g.at)); if (!out.length || out[out.length - 1][0] !== k) out.push([k, []]); out[out.length - 1][1].push(f(g)); }); return out.map(([k, v]) => `<h3>${k}</h3><div class="ks-list">${v.join("")}</div>`).join(""); };
    const ahead = (l) => l.filter((g) => g.hs == null && when(g.at) > Date.now()).sort((a, b) => a.at < b.at ? -1 : 1);
    const face = (n, a, s) => (D.stars[a] || []).find((x) => s ? x.s === s : x.n === n);
    const views = {
      games() { const l = D.leagues[lg].g.filter((g) => g.hs != null).sort((a, b) => a.at < b.at ? 1 : -1);
        return groups(l, (g) => `<div class="ks-game">${side(g.h, g.hs > g.as ? "win" : g.hs < g.as ? "lost" : "")}<span class="ks-num"><i class="${g.hs > g.as ? "w" : ""}">${g.hs}</i><i class="${g.as > g.hs ? "w" : ""}">${g.as}</i></span>${side(g.a, g.as > g.hs ? "win" : g.as < g.hs ? "lost" : "")}</div>`); },
      next() { const l = ahead(D.leagues[lg].g); if (!l.length) return '<p class="ks-tip">New games soon!</p>';
        return '<p class="ks-tip">Who wins? Tap a shirt!</p>' + groups(l, (g) => { const id = g.h + g.a + g.at.slice(0, 10), x = guess[id]; return `<div class="ks-game pick" data-id="${id}">${side(g.h, x === g.h ? "mine" : "")}<span class="ks-vs"><b>${hour(when(g.at))}</b></span>${side(g.a, x === g.a ? "mine" : "")}</div>`; }); },
      table() { const t = D.leagues[lg].t, max = t[0].p || 1, n = t.length;
        return `<ol class="ks-table">${t.map((r, i) => `<li class="${i < 3 ? "top" : i >= n - 3 ? "low" : ""}"><button type="button" data-team="${r.t}"><span class="ks-pos">${i < 3 ? CUP(["#ffc52e", "#cfdae6", "#d98a4b"][i]) : i + 1}</span>${shirt(T(r.t))}<span class="ks-nm"><b>${esc(T(r.t).n)}</b><i style="width:${Math.max(4, r.p / max * 100)}%"></i></span><span class="ks-pts">${r.p}</span></button></li>`).join("")}</ol>`; },
      goals() { const l = D.leagues[lg].top;
        return `<div class="ks-kings">${l.map(([n, a, g, s], i) => { const st = face(n, a, s); return `<button type="button" class="ks-king k${i}" data-team="${a}"><span class="ks-face">${st ? `<img src="${O.img + esc(st.img)}" alt="">` : shirt(T(a))}</span><span><b>${esc(n)}</b><small>${esc(T(a).n)}</small><em>${BALL.repeat(Math.min(g, 20))}</em></span><strong>${g}</strong></button>`; }).join("")}</div>`; } };
    function card(a) { const t = T(a), L = D.leagues[Object.keys(D.leagues).find((k) => D.leagues[k].t.some((r) => r.t === a))], i = L.t.findIndex((r) => r.t === a), g = L.g.filter((x) => x.h === a || x.a === a), last = g.filter((x) => x.hs != null).pop(), nx = ahead(g)[0], st = D.stars[a] || [];
      const el = document.createElement("div"); el.className = "ks-shade"; el.innerHTML = `<div class="ks-card" role="dialog" aria-modal="true" aria-label="${esc(t.n)}" style="--a:${t.a}"><button type="button" class="ks-x" aria-label="Close">×</button><div class="ks-big">${shirt(t)}<button type="button" class="ks-say" aria-label="Say the name"><svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M4 9v6h4l5 4.500v-15L8 9z" fill="currentColor"/><path d="M16 8.500c2 2 2 5 0 7M18.6 6c3.4 3.4 3.4 8.6 0 12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button></div><h2>${esc(t.n)}</h2><div class="ks-facts"><span><b>${i + 1}</b>place</span><span><b>${L.t[i].p}</b>points</span><span><b>${L.t[i].w}</b>wins</span></div>
${last ? `<div class="ks-mini"><small>Last game</small>${shirt(T(last.h))}<b>${last.hs} : ${last.as}</b>${shirt(T(last.a))}</div>` : ""}${nx ? `<div class="ks-mini"><small>Next game</small>${shirt(T(nx.h))}<b>${date(when(nx.at))}</b>${shirt(T(nx.a))}</div>` : ""}${st.length ? `<h3>Star players</h3><div class="ks-stars">${st.map((p) => `<button type="button" data-player="${p.s}"><img src="${O.img + esc(p.img)}" alt=""><b>${esc(p.n)}</b></button>`).join("")}</div>` : ""}</div>`;
      document.body.appendChild(el); say(a); const back = document.activeElement; el.querySelector(".ks-x").focus();
      const shut = () => { el.remove(); document.removeEventListener("keydown", k); if (back) back.focus(); }, k = (e) => { if (e.key === "Escape") shut(); }; document.addEventListener("keydown", k);
      el.addEventListener("click", (e) => { if (e.target === el || e.target.closest(".ks-x")) return shut(); if (e.target.closest(".ks-say")) return say(a); const p = e.target.closest("[data-player]"); if (p) { shut(); if (O.open) O.open(p.dataset.player, p.textContent); else location.href = "/players/" + p.dataset.player; } }); }
    function draw() { root.innerHTML = `<div class="ks"><div class="ks-lgs" role="group" aria-label="Country">${Object.keys(D.leagues).map((k) => `<button type="button" data-lg="${k}" aria-pressed="${k === lg}">${esc(D.leagues[k].n)}</button>`).join("")}</div><div class="ks-tabs" role="group" aria-label="What to see">${[["games", "Results"], ["next", "Next"], ["table", "Table"], ["goals", "Goals"]].filter(([k]) => k !== "goals" || D.leagues[lg].top.length).map(([k, n]) => `<button type="button" data-tab2="${k}" aria-pressed="${k === tab}">${ICON[k]}<span>${n}</span></button>`).join("")}</div><div class="ks-body">${views[tab]()}</div><p class="ks-up">Updated ${date(when(D.leagues[lg].up))}${D.leagues[lg].live ? ". Football data provided by the Football-Data.org API" : ""}</p></div>`; }
    root.addEventListener("click", (e) => { const q = (s) => e.target.closest(s); let b; if ((b = q("[data-lg]"))) { lg = b.dataset.lg; if (tab === "goals" && !D.leagues[lg].top.length) tab = "table"; return draw(); } if ((b = q("[data-tab2]"))) { tab = b.dataset.tab2; return draw(); }
      if ((b = q("[data-team]"))) { const p = q(".pick"); if (!p) return card(b.dataset.team); guess[p.dataset.id] = b.dataset.team; try { localStorage.setItem(KEY, JSON.stringify(guess)); } catch (x) { /* fine */ } p.querySelectorAll(".ks-side").forEach((s) => s.classList.toggle("mine", s === b)); say(b.dataset.team); } });
    draw();
  };
  window.KickScores.peek = peek;
})();

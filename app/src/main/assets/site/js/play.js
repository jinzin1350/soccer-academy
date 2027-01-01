// The free games page: opens a game on the whole screen, keeps points and progress, and lets a child
// have a player name without an email, a real name or a password to type.
(() => {
  const $ = (s, r = document) => r.querySelector(s), KEY = "kickademy.play", HERO = { kian: "Kian", zuri: "Zuri", mika: "Mika", ruby: "Ruby" };
  const ADJ = "Fast Brave Lucky Mighty Golden Turbo Magic Clever Cosmic Happy Super Rapid Silver Sunny Bold Electric Royal Swift Mega Jolly Fearless Flying Daring Epic Frosty Stormy Shiny Speedy Wild Quick".split(" ");
  const NOUN = "Fox Tiger Eagle Comet Rocket Moose Beaver Otter Raccoon Falcon Panda Wolf Lynx Dolphin Cheetah Hawk Dragon Penguin Koala Shark Owl Bison Gecko Turtle Puma Phoenix Rhino Zebra Husky Maple".split(" ");
  const GAMES = window.KICK_GAMES;   // id -> [title, address], in games.js, written by scripts/play_build.py
  const PIC = [["Ball", '<circle cx="24" cy="24" r="19" fill="#fff" stroke="#17213f" stroke-width="4"/><path d="M24 15l8 6-3 9H19l-3-9z" fill="#17213f"/><path d="M24 15V6M32 21l9-3M29 30l5 8M19 30l-5 8M16 21l-9-3" stroke="#17213f" stroke-width="3.4"/>'],
    ["Star", '<path d="M24 4l6 13 14 2-10 10 2 14-12-7-12 7 2-14L4 19l14-2z" fill="#ffb300" stroke="#a86a00" stroke-width="3" stroke-linejoin="round"/>'],
    ["Rocket", '<path d="M24 3c9 7 11 17 9 27H15C13 20 15 10 24 3z" fill="#fff" stroke="#17213f" stroke-width="3.4"/><circle cx="24" cy="18" r="4.6" fill="#1fa2ff"/><path d="M15 24l-8 9 8 1M33 24l8 9-8 1" fill="#ff4a3d" stroke="#17213f" stroke-width="3" stroke-linejoin="round"/><path d="M19 33l5 12 5-12z" fill="#ffc23a"/>'],
    ["Trophy", '<path d="M13 6h22v13a11 11 0 0 1-22 0z" fill="#ffc23a" stroke="#a86a00" stroke-width="3"/><path d="M13 10H5c0 8 4 12 9 12M35 10h8c0 8-4 12-9 12M24 30v7M14 42h20" fill="none" stroke="#a86a00" stroke-width="4" stroke-linecap="round"/>'],
    ["Bolt", '<path d="M28 3L9 27h13l-4 18 21-26H25z" fill="#ffe14a" stroke="#a86a00" stroke-width="3" stroke-linejoin="round"/>'],
    ["Moon", '<path d="M33 6a19 19 0 1 0 9 26A16 16 0 0 1 33 6z" fill="#7b4dff" stroke="#3d1fa0" stroke-width="3" stroke-linejoin="round"/>'],
    ["Fish", '<path d="M4 24c8-13 22-13 29 0-7 13-21 13-29 0z" fill="#1fb6c4" stroke="#0b5e67" stroke-width="3"/><path d="M32 24l12-10v20z" fill="#1fb6c4" stroke="#0b5e67" stroke-width="3" stroke-linejoin="round"/><circle cx="14" cy="21" r="2.6" fill="#0b3a40"/>'],
    ["Crown", '<path d="M5 13l10 9 9-15 9 15 10-9-4 26H9z" fill="#ffc23a" stroke="#a86a00" stroke-width="3" stroke-linejoin="round"/>'],
    ["Pizza", '<path d="M4 11c13-7 27-7 40 0L24 45z" fill="#ffd77a" stroke="#a8590f" stroke-width="3" stroke-linejoin="round"/><path d="M4 11c13-7 27-7 40 0l-3 5c-11-6-23-6-34 0z" fill="#d9822b"/><circle cx="19" cy="22" r="4" fill="#e23b2e"/><circle cx="29" cy="21" r="4" fill="#e23b2e"/><circle cx="24" cy="32" r="3.4" fill="#e23b2e"/>'],
    ["Heart", '<path d="M24 43C2 27 5 8 16 8c4 0 7 3 8 6 1-3 4-6 8-6 11 0 14 19-8 35z" fill="#ff2e88" stroke="#9c0f4c" stroke-width="3" stroke-linejoin="round"/>'],
    ["Leaf", '<path d="M24 3l4 8 6-3-2 9 9-2-3 7 5 4-11 7 1 5-9-2-9 2 1-5L5 26l5-4-3-7 9 2-2-9 6 3z" fill="#ff5a1f" stroke="#a02c00" stroke-width="2.6" stroke-linejoin="round"/><path d="M24 36v10" stroke="#a02c00" stroke-width="4" stroke-linecap="round"/>'],
    ["Whistle", '<path d="M20 15h24v9H33a13 13 0 1 1-13-9z" fill="#19b36b" stroke="#0a5b34" stroke-width="3" stroke-linejoin="round"/><circle cx="20" cy="28" r="5" fill="#0a5b34"/><path d="M27 9l-2-5M34 8l1-5" stroke="#0a5b34" stroke-width="3.4" stroke-linecap="round"/>']];
  const svg = (i) => `<svg viewBox="0 0 48 48" aria-hidden="true">${PIC[i][1]}</svg>`, face = (h) => `/game/street-3v3/hero-${HERO[h] ? h : "kian"}.webp`;
  const today = () => new Intl.DateTimeFormat("en-CA", { timeZone: "America/Toronto" }).format(new Date());
  // what this device knows: {token, me, card, rev, wins, day, hint}
  let S = {}; try { S = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch { /* private window */ }
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* private window: this visit only */ } };
  if (S.day !== today()) { S.day = today(); S.wins = []; }
  const who = () => "play/" + (S.token && S.me ? S.me.id : "guest"), guestPoints = () => (S.wins || []).reduce((n, w) => n + (w.points || 0), 0);
  const WHY = { wrong: "That name and those pictures don't match. Try again.", slow_down: "Too many tries. Wait a while, then try again.", name_taken: "Somebody already plays with that name. Roll again!", offline: "No internet right now. Try again in a moment." };
  async function api(op, more) {
    let r; try { r = await fetch("/api/play", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ op, ...(S.token ? { token: S.token } : {}), ...more }) }); } catch { throw Error("offline"); }
    const j = await r.json().catch(() => ({}));
    if (r.status === 401 && S.token) { S = { day: today(), wins: [] }; keep(); paint(); }
    if (!r.ok) throw Object.assign(Error(j.error || "offline"), { rev: j.rev });
    if (j.me) { S.me = j.me; keep(); paint(); }
    return j;
  }
  const why = (e) => WHY[e.message] || "That didn't work. Try again in a moment.";

  // ---- progress inside the games, so it follows the name to another tablet
  const mine = (k, id) => k.startsWith("kickademy.") && k.includes(id) && !/\.(clips|pending)$|crewMatch/.test(k);
  function pack() { const id = who(), o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (mine(k, id)) o[k.replace(id, "@")] = localStorage.getItem(k); } return JSON.stringify(o); }
  function unpack(t) { const id = who(); let o; try { o = JSON.parse(t || "{}"); } catch { return; } for (const [k, v] of Object.entries(o)) if (k.startsWith("kickademy.") && k.includes("@") && typeof v === "string") try { localStorage.setItem(k.replace("@", id), v); } catch { /* full */ } }
  let last = "";
  async function sync() {
    if (!S.token || !S.me) return;
    let t; try { t = pack(); } catch { return; }
    if (t === last || t === "{}" || t.length > 58000) return;
    try { S.rev = (await api("save", { data: t, rev: S.rev || 0 })).rev; last = t; keep(); }
    catch (e) { if (e.message === "newer") await pull(); }
  }
  async function pull() { try { const j = await api("load"); if (j.data) { unpack(j.data); last = j.data; } S.rev = j.rev; keep(); } catch { /* next time */ } }
  function moveGuest() { const id = who(), list = []; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (mine(k, "play/guest")) list.push(k); } for (const k of list) { localStorage.setItem(k.replace("play/guest", id), localStorage.getItem(k)); localStorage.removeItem(k); } } catch { /* nothing to move */ } }

  // ---- the page
  function paint() {
    const b = $("#me"); if (!b) return;
    if (S.token && S.me) { b.innerHTML = `<img src="${face(S.me.hero)}" alt=""><span></span>`; b.lastChild.textContent = S.me.name + ", " + S.me.total + " pts"; }
    else b.textContent = guestPoints() ? "Keep your " + guestPoints() + " points" : "Pick a player name";
  }
  async function board(period) {
    const ol = $("#board"); if (!ol) return;
    document.querySelectorAll("[data-period]").forEach((x) => x.setAttribute("aria-pressed", x.dataset.period === period));
    try {
      const { rows } = await api("board", { period }), n = Number(ol.dataset.n) || 10;
      ol.replaceChildren(...(rows.length ? rows.slice(0, n).map((r, i) => { const li = document.createElement("li"); if (S.me && r.name === S.me.name) li.className = "mine"; li.innerHTML = `<b>${i + 1}</b><img src="${face(r.hero)}" alt="" loading="lazy"><span></span><span></span>`; li.children[2].textContent = r.name; li.children[3].textContent = r.points; return li; })
        : [Object.assign(document.createElement("li"), { className: "none", textContent: "Nobody has scored yet this week. Win a game and you are number one!" })]));
    } catch { ol.innerHTML = '<li class="none">The board didn\'t load. Check your internet and open the page again.</li>'; }
  }

  // ---- a game on the whole screen
  let live = null;
  function open(id) {
    const first = id; if (live || !GAMES[id]) return;
    const me = who(), stage = document.createElement("div"); let port = null, won = 0, chain = Promise.resolve();
    try { localStorage.setItem("kickademy.player", me); } catch { /* private window */ }
    stage.className = "stage turn"; stage.setAttribute("role", "dialog"); stage.setAttribute("aria-modal", "true"); stage.setAttribute("aria-label", GAMES[id][0]);
    stage.innerHTML = `<div class="rail"><button type="button" data-x aria-label="Close the game"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button><output></output></div>`;
    const f = document.createElement("iframe"), say = $("output", stage); f.name = me; f.title = GAMES[id][0]; f.allow = "autoplay; fullscreen";
    const vp = $('meta[name="viewport"]'), was = vp.content; vp.content = was + ", maximum-scale=1, user-scalable=no";
    say.textContent = S.token ? S.me.name : "Wins earn points";
    // a win: on the server for a player with a name, on this device for a guest
    const win = (game, ref, picks) => { chain = chain.then(async () => {
      let n = 0, text;
      if (S.token) {
        try { n = (await api(picks ? "keep" : "win", picks ? { picks } : { game, ref })).points; text = n ? `+${n} points on the board!` : "That one already counted today. Try something new!"; }
        catch (e) { text = "Couldn't save the points. Check the internet."; }
      } else {
        n = picks ? 0 : guestWin(game, ref);
        text = picks ? "Pick a player name to earn points for right answers." : n ? `+${n} points! Pick a player name to keep them.` : "That one already counted today.";
        if (picks) { S.wins.push({ game: "keep-ball", picks: picks.slice(0, 54).map((x) => ({ id: x.id, pick: x.pick })), points: 0 }); S.wins = S.wins.slice(-25); keep(); won += 1; }
      }
      won += n; say.textContent = text;
      if (picks) f.contentWindow?.postMessage({ type: "kb-points", text }, location.origin); else port?.postMessage({ type: "points", text });
    }); };
    f.onload = () => {
      if (!f.contentWindow) return;
      let id = first; try { id = (f.contentWindow.location.pathname.match(/\/game\/([a-z0-9-]+)\//) || [])[1] || first; } catch { /* fine */ }   // a door in the city opens another game in the same frame
      try { f.contentDocument.documentElement.style.touchAction = "pan-x pan-y"; } catch { /* fine */ }
      const c = new MessageChannel(); port?.close(); port = c.port1;
      port.onmessage = (e) => { const d = e.data; if (d === "close") return shut(); if (!d || typeof d !== "object") return;
        if (d.type === "award" || d.type === "win") win(id, typeof d.ref === "string" && /^[a-z0-9-]{1,40}$/.test(d.ref) ? d.ref : "");
        if (d.type === "club") port.postMessage({ type: "club", off: true });
        if (d.type === "online") port.postMessage({ type: "online", off: true }); };
      if (id === "stadium-league") port.postMessage({ type: "club", off: true });
      f.contentWindow.postMessage(id === "pitch-crew" ? "rush-connect-v1" : "kickademy-connect-v1", location.origin, [c.port2]);
    };
    const hear = (e) => { if (e.origin !== location.origin || e.source !== f.contentWindow || !e.data) return; if (e.data.type === "glory-clear" && Number.isInteger(e.data.n)) win("road-to-glory", "level-" + e.data.n); if (e.data.type === "kb-result" && Array.isArray(e.data.picks)) win("keep-ball", "", e.data.picks); };
    const esc = (e) => { if (e.key === "Escape") shut(); }, timer = setInterval(sync, 60000);
    function shut() {
      if (!live) return; live = null; clearInterval(timer); removeEventListener("message", hear); removeEventListener("keydown", esc); port?.close(); stage.remove(); document.body.classList.remove("on"); vp.content = was;
      chain.then(() => { sync(); if (won) board("week"); paint(); if (won && !S.token) nameSheet(guestPoints()); });
    }
    live = { shut }; $("[data-x]", stage).onclick = shut;
    addEventListener("message", hear); addEventListener("keydown", esc);
    if (innerHeight > innerWidth && innerWidth <= 820) { const t = Object.assign(document.createElement("div"), { className: "tip", textContent: "Turn your phone sideways" }); stage.append(t); setTimeout(() => t.remove(), 3400); }
    f.src = GAMES[id][1]; stage.append(f); document.body.append(stage); document.body.classList.add("on"); $("[data-x]", stage).focus({ preventScroll: true });
  }
  const MOST = { "pitch-crew": 8, "road-to-glory": 5, "draw-the-play": 5, "dream-draft": 1 }; for (const g of ["hoops-3x3", "karate-tower", "karate-city", "karate-clash", "karate-robots", "karate-team", "karate-giants", "karate-spar", "karate-cup", "base-cup", "flag-cup", "ice-cup", "swim-race"]) MOST[g] = 5;
  function guestWin(game, ref) { S.wins ||= []; const l = S.wins.filter((w) => w.game === game); if (ref && l.some((w) => w.ref === ref) || l.length >= (MOST[game] || 3) || S.wins.length >= 25) return 0; S.wins.push({ game, ref, points: 20 }); keep(); return 20; }

  // ---- sheets
  let dlg = null;
  function sheet(html) { if (!dlg) { dlg = document.createElement("dialog"); document.body.append(dlg); dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); }); } dlg.innerHTML = `<div class="sh"><button class="x" type="button" aria-label="Close">×</button>${html}</div>`; $(".x", dlg).onclick = () => dlg.close(); if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0; return dlg; }
  const roll = () => { const p = (l) => l[Math.random() * l.length | 0]; return `${p(ADJ)} ${p(NOUN)} ${10 + (Math.random() * 90 | 0)}`; };
  function nameSheet(points) {
    let name = roll(), hero = "kian";
    const d = sheet(`<h2>${points ? `Keep your ${points} points!` : "Pick your player name"}</h2><p>No email. Don't use your real name: roll until you like one.</p><div class="reel" aria-live="polite">${name}</div><button class="btn q" type="button" data-roll>Roll again</button>
      <div class="heroes">${Object.keys(HERO).map((h) => `<button type="button" data-h="${h}" aria-pressed="${h === hero}"><img src="${face(h)}" alt="">${HERO[h]}</button>`).join("")}</div><button class="btn" type="button" data-next>That's me!</button><button class="link" type="button" data-in>I already have a name</button>`);
    $("[data-roll]", d).onclick = () => { let n = 0; const t = setInterval(() => { name = roll(); $(".reel", d).textContent = name; if (++n > 7) clearInterval(t); }, 55); };
    d.querySelectorAll("[data-h]").forEach((b) => b.onclick = () => { hero = b.dataset.h; d.querySelectorAll("[data-h]").forEach((x) => x.setAttribute("aria-pressed", x === b)); });
    $("[data-in]", d).onclick = loginSheet; $("[data-next]", d).onclick = () => picSheet(name, hero);
  }
  // four pictures, the first time twice, so it is remembered
  function pics(d, done) { let got = []; const show = () => { d.querySelectorAll(".slots i").forEach((x, i) => { x.className = got[i] === undefined ? "" : "on"; x.innerHTML = got[i] === undefined ? "" : svg(got[i]); }); };
    d.querySelectorAll("[data-p]").forEach((b) => b.onclick = () => { if (got.length > 3) return; got.push(+b.dataset.p); show(); if (got.length === 4) setTimeout(() => { const g = got; got = []; done(g, show); }, 350); }); return { clear() { got = []; show(); } }; }
  const slots = '<div class="slots" aria-hidden="true"><i></i><i></i><i></i><i></i></div>', grid = () => `<div class="pics">${PIC.map((p, i) => `<button type="button" data-p="${i}" aria-label="${p[0]}">${svg(i)}</button>`).join("")}</div>`;
  function picSheet(name, hero) {
    let first = null;
    const d = sheet(`<h2>Your secret: 4 pictures</h2><p data-say>Tap four pictures. They are your password, so remember the order!</p>${slots}${grid()}<p class="err" role="alert"></p>`), say = $("[data-say]", d), err = $(".err", d);
    pics(d, async (g, show) => {
      if (!first) { first = g; show(); say.textContent = "Now tap the same four again."; return; }
      if (first.join() !== g.join()) { first = null; show(); err.textContent = "Those were different. Start again with four pictures."; say.textContent = "Tap four pictures."; return; }
      say.textContent = "Saving…"; err.textContent = "";
      try {
        const j = await api("create", { name, hero, pics: g, wins: S.wins || [] }); S = { token: j.token, me: j.me, card: j.card, rev: 0, day: today(), wins: [] }; keep(); moveGuest(); paint(); sync(); board("week"); cardSheet(true);
      } catch (e) { if (e.message === "name_taken") return nameSheet(guestPoints()); first = null; show(); say.textContent = "Tap four pictures."; err.textContent = why(e); }
    });
  }
  function loginSheet() {
    const opt = (l) => l.slice().sort().map((x) => `<option>${x}</option>`).join("");
    const d = sheet(`<h2>Welcome back!</h2><p>Choose your player name, then tap your four pictures.</p><div class="pick"><select aria-label="First word">${opt(ADJ)}</select><select aria-label="Second word">${opt(NOUN)}</select><select aria-label="Number">${Array.from({ length: 90 }, (_, i) => `<option>${i + 10}</option>`).join("")}</select></div>${slots}${grid()}<p class="err" role="alert"></p><p>Forgot the pictures? Scan the square on your player card with the camera.</p><button class="link" type="button" data-new>Make a new name</button>`), err = $(".err", d);
    if (S.hint) S.hint.split(" ").forEach((v, i) => { d.querySelectorAll("select")[i].value = v; });
    $("[data-new]", d).onclick = () => nameSheet(guestPoints());
    pics(d, async (g, show) => { err.textContent = ""; try { const name = [...d.querySelectorAll("select")].map((s) => s.value).join(" "); await enter(await api("login", { name, pics: g })); d.close(); } catch (e) { show(); err.textContent = why(e); } });
  }
  async function enter(j) { S = { token: j.token, me: j.me, rev: 0, day: today(), wins: [] }; keep(); await pull(); paint(); board("week"); }
  // the player card: a picture to keep, with a square that signs in
  async function cardPicture() {
    if (!S.card) S.card = (await api("newcard")).card, keep();
    if (!window.kickQR) await new Promise((ok, no) => { const s = document.createElement("script"); s.src = "/site/js/qr.js"; s.onload = ok; s.onerror = no; document.head.append(s); });
    await document.fonts.load('40px "Lilita One"');
    const c = document.createElement("canvas"), g = c.getContext("2d"), im = new Image; c.width = 1000; c.height = 600; im.src = face(S.me.hero); await im.decode().catch(() => 0);
    g.fillStyle = "#1449b8"; g.fillRect(0, 0, 1000, 600); g.strokeStyle = "#ffffff30"; g.lineWidth = 12; g.beginPath(); g.arc(180, 610, 330, 0, 7); g.stroke(); g.fillStyle = "#ffc23a"; g.fillRect(0, 0, 1000, 92); g.fillStyle = "#3b2500"; g.font = '50px "Lilita One"'; g.fillText("KICKADEMY PLAYER CARD", 40, 64);
    g.save(); g.beginPath(); g.roundRect(40, 132, 250, 250, 36); g.clip(); g.fillStyle = "#fff"; g.fillRect(40, 132, 250, 250); if (im.width) g.drawImage(im, 40, 132, 250, 250); g.restore();
    g.fillStyle = "#fff"; let z = 74; do { g.font = z + 'px "Lilita One"'; z -= 2; } while (g.measureText(S.me.name).width > 560); g.fillText(S.me.name, 40, 470); g.font = '30px "Lilita One"'; g.fillStyle = "#dbe6ff"; g.fillText("Scan the square to play as me", 40, 524); g.fillText("kickademy.ca/play", 40, 566);
    const q = window.kickQR(location.origin + "/play#card=" + S.card), W = 316, x = 644, y = 226, m = W / (q.n + 6); g.fillStyle = "#fff"; g.beginPath(); g.roundRect(x, y, W, W, 24); g.fill(); g.save(); g.translate(x + 3 * m, y + 3 * m); g.scale(m, m); g.fillStyle = "#071327"; g.fill(new Path2D(q.d)); g.restore();
    return c.toDataURL("image/png");
  }
  async function cardSheet(fresh) {
    const d = sheet(`<h2>${fresh ? "You're in!" : "Your player card"}</h2><p>Save this picture. If you forget your four pictures, or get a new tablet, scan its square with a camera. Don't show it to strangers: it opens your player.</p><img class="card-img" alt="Player card for ${S.me.name}" width="1000" height="600"><a class="btn" download="${S.me.name.replace(/ /g, "-")}-card.png">Save my card</a><button class="link" type="button" data-ok>${fresh ? "Go and play" : "Back"}</button><p class="err" role="alert"></p>`);
    $("[data-ok]", d).onclick = () => fresh ? d.close() : meSheet();
    try { const u = await cardPicture(); $(".card-img", d).src = u; $("a.btn", d).href = u; } catch { $(".err", d).textContent = "The card didn't load. Tap your name to try again."; }
  }
  function meSheet() {
    const m = S.me, d = sheet(`<h2>${m.name}</h2><p>${m.total} points in all. ${m.week ? `${m.week} this week${m.rank ? `, number ${m.rank} on the board` : ""}.` : "Win a game to get on this week's board."}</p>
      <div class="heroes">${Object.keys(HERO).map((h) => `<button type="button" data-h="${h}" aria-pressed="${h === m.hero}"><img src="${face(h)}" alt="">${HERO[h]}</button>`).join("")}</div>
      <button class="btn" type="button" data-card>My player card</button><button class="btn q" type="button" data-out>Someone else wants to play</button><button class="link" type="button" data-del>Delete my player</button><p class="err" role="alert"></p>`), err = $(".err", d);
    d.querySelectorAll("[data-h]").forEach((b) => b.onclick = async () => { try { await api("hero", { hero: b.dataset.h }); d.querySelectorAll("[data-h]").forEach((x) => x.setAttribute("aria-pressed", x === b)); } catch (e) { err.textContent = why(e); } });
    $("[data-card]", d).onclick = () => cardSheet(false);
    $("[data-out]", d).onclick = async () => { await sync(); const hint = m.name; try { await api("leave"); } catch { /* this device forgets it anyway */ } S = { day: today(), wins: [], hint }; last = ""; keep(); paint(); loginSheet(); };
    let sure = false; $("[data-del]", d).onclick = async (e) => { if (!sure) { sure = true; e.target.textContent = "Tap again to delete the name, points and progress for good"; return; } try { const id = who(); await api("delete"); for (const k of Object.keys(localStorage)) if (k.includes(id)) localStorage.removeItem(k); S = { day: today(), wins: [] }; last = ""; keep(); paint(); board("week"); d.close(); } catch (x) { err.textContent = why(x); } };
  }

  document.addEventListener("click", (e) => { const b = e.target.closest("[data-play],[data-period],#me,[data-name]"); if (!b) return; if (b.dataset.play) { e.preventDefault(); open(b.dataset.play); } else if (b.dataset.period) board(b.dataset.period); else if (S.token && S.me) meSheet(); else nameSheet(guestPoints()); });
  document.addEventListener("visibilitychange", () => { if (document.hidden) sync(); });
  // the hall: choose a sport or type a name
  const find = $("#find"); if (find) {
    let sport = ""; const groups = [...document.querySelectorAll("[data-group]")];
    const show = () => { const q = find.value.trim().toLowerCase().split(/\s+/).filter(Boolean); let n = 0; for (const g of groups) { let k = 0; for (const t of g.querySelectorAll("[data-t]")) { const ok = (!sport || g.dataset.group === sport) && q.every((w) => t.dataset.t.includes(w)); t.hidden = !ok; if (ok) k++; } g.hidden = !k; n += k; } $("#nogame").hidden = n > 0; };
    find.oninput = show; document.querySelectorAll("[data-sport]").forEach((b) => b.onclick = () => { sport = b.dataset.sport; document.querySelectorAll("[data-sport]").forEach((x) => x.setAttribute("aria-pressed", x === b)); show(); });
  }
  paint(); board("week");
  (async () => {
    const card = (location.hash.match(/^#card=([0-9a-f]{40})$/) || [])[1];
    if (card) { history.replaceState(null, "", location.pathname); try { await enter(await api("card", { card })); S.card = card; keep(); meSheet(); } catch (e) { sheet(`<h2>That card didn't work</h2><p>${e.message === "wrong" ? "It is an old card, or the player was deleted." : why(e)}</p>`); } return; }
    if (S.token) try { const j = await api("me"); if (j.me.rev > (S.rev || 0)) await pull(); else last = pack(); } catch { /* offline: play on */ }
  })();
})();

// Penalty Duel online: one lobby per academy (a Durable Object). It pairs two children, runs the shootout
// and decides every kick itself. There is no chat, and a rival is only ever a club name and a chosen player.
import { duel, legal, score } from "../games-src/penalty-duel/src/match.js";

const LETTERS = "0123456789";   // four digits: the game has its own number pad, no keyboard
const FIRST = ["Lake", "North", "Maple", "Storm", "River", "Golden", "Silver", "Thunder"], SECOND = ["Foxes", "Falcons", "Bears", "Wolves", "Comets", "Tigers", "Rockets", "United"];
const HEROES = ["kian", "zuri", "mika", "ruby"];
const RUN_UP = 2400, REACT = 3400, IDLE = 45000, READ = 14000, BACK = 25000;   // ms
const middle = [0, 1.08, 0];
const pick = (n) => crypto.getRandomValues(new Uint32Array(1))[0] % n;
const secret = () => [...crypto.getRandomValues(new Uint8Array(24))].map((b) => b.toString(16).padStart(2, "0")).join("");
const round = () => ({ plays: [null, null], history: [], ready: [false, false], stage: "choose", winner: -1, run: null });

export class DuelLobby {
  constructor(ctx) {
    this.ctx = ctx;
    this.people = new Map();   // player id -> {ws, room, seat, wait, ...card}
    this.rooms = new Map();    // code -> room
  }

  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/ticket") {      // only the site's worker can reach this, after the family is checked
      const t = secret();
      const old = await this.ctx.storage.list({ prefix: "t:", limit: 200 }), now = Date.now();
      const gone = [...old].filter(([, v]) => v.until < now).map(([k]) => k);
      if (gone.length) await this.ctx.storage.delete(gone.slice(0, 128));
      await this.ctx.storage.put("t:" + t, { who: await request.json(), until: now + 60000 });
      return Response.json({ ticket: t });
    }
    if (request.headers.get("Upgrade") !== "websocket") return new Response("websocket only", { status: 426 });
    const key = "t:" + (url.searchParams.get("t") || ""), t = await this.ctx.storage.get(key);
    if (!t || t.until < Date.now()) return new Response("no ticket", { status: 403 });
    await this.ctx.storage.delete(key);
    const pair = new WebSocketPair();
    pair[1].accept();
    this.enter(t.who, pair[1]);
    return new Response(null, { status: 101, webSocket: pair[0] });
  }

  enter(who, ws) {
    let p = this.people.get(who.player);
    if (p) { const was = p.ws; p.ws = ws; p.card = who.card; if (was) try { was.close(4001, "opened elsewhere"); } catch { /* gone */ } }
    else this.people.set(who.player, p = { id: who.player, card: who.card, ws, room: null, seat: 0, wait: false });
    p.count = 0; p.since = Date.now();
    ws.addEventListener("message", (e) => {
      if (p.ws !== ws || typeof e.data !== "string" || e.data.length > 600) return;
      const now = Date.now();
      if (now - p.since > 10000) { p.since = now; p.count = 0; }
      if (++p.count > 80) return;
      let m; try { m = JSON.parse(e.data); } catch { return; }
      if (m && typeof m.op === "string") try { this.hear(p, m); } catch (err) { console.log("duel", err && err.stack || err); }
    });
    const bye = () => { if (p.ws === ws) { p.ws = null; this.left(p); } };
    ws.addEventListener("close", bye); ws.addEventListener("error", bye);
    if (p.room) this.tell(p.room); else this.lobby();
  }

  say(p, data) { if (p && p.ws) try { p.ws.send(JSON.stringify(data)); } catch { /* closing */ } }
  // how many others are here; never who
  lobby() { let n = 0; for (const p of this.people.values()) if (p.ws && !p.room) n++; for (const p of this.people.values()) if (!p.room) this.say(p, { type: "lobby", waiting: p.wait, others: n - 1 }); }

  left(p) {
    p.wait = false;
    if (!p.room) { this.people.delete(p.id); this.lobby(); return; }
    if (p.room.stage === "invite") { this.close(p.room, ""); return; }
    this.tell(p.room);
    clearTimeout(p.timer); p.timer = setTimeout(() => { if (!p.ws && p.room) this.close(p.room, "Your rival left the match."); }, BACK);
  }
  close(r, why) {
    clearTimeout(r.timer); this.rooms.delete(r.code);
    for (const p of r.who) if (p) { p.room = null; clearTimeout(p.timer); this.say(p, { type: "closed", why }); if (!p.ws) this.people.delete(p.id); }
    this.lobby();
  }
  open(a, b) {
    let code; do code = Array.from({ length: 4 }, () => LETTERS[pick(LETTERS.length)]).join(""); while (this.rooms.has(code));
    const r = { ...round(), code, series: 1, who: [a, b], stage: b ? "choose" : "invite" };
    this.rooms.set(code, r); a.room = r; a.wait = false; if (b) { b.room = r; b.wait = false; }
    return r;
  }

  hear(p, m) {
    const r = p.room;
    if (!r) {
      if (m.op === "find") {
        const q = [...this.people.values()].find((x) => x !== p && x.wait && x.ws && !x.room);
        if (q) this.start(pick(2) ? this.open(p, q) : this.open(q, p)); else p.wait = true;
        this.lobby();
      } else if (m.op === "stop") { p.wait = false; this.lobby(); }
      else if (m.op === "create") { this.tell(this.open(p, null)); this.lobby(); }
      else if (m.op === "join") {
        const o = this.rooms.get(String(m.code || "").toUpperCase());
        if (!o || o.stage !== "invite") return this.say(p, { type: "nocode" });
        o.who[1] = p; p.room = o; p.wait = false; this.start(o); this.lobby();
      }
      return;
    }
    const seat = r.who.indexOf(p), turn = r.history.length, shooter = turn % 2, now = Date.now();
    if (m.op === "leave") { const o = r.who[1 - seat]; r.who[seat] = null; p.room = null; r.who = [o || null, null]; this.close(r, "Your rival left the match."); this.lobby(); return; }
    if (m.op === "sync") return this.tell(r, seat);
    if (m.turn !== turn || m.series !== r.series) return;
    if (m.op === "start" && r.stage === "choose" && seat === shooter && [0, 1, 2].includes(m.style) && [1, -1].includes(m.foot)) {
      r.run = { contact: now + RUN_UP, style: m.style, foot: m.foot, seed: 1 + pick(4294967294), at: null };
      r.stage = "run"; this.tell(r); this.later(r, RUN_UP + 6500, () => { r.stage = "choose"; r.run = null; r.plays = [null, null]; this.start(r); });
    } else if (m.op === "play" && r.stage === "run" && !r.plays[seat] && legal(m.play, seat === shooter)) {
      if (seat === shooter) {
        if (now < r.run.contact - 120 || m.play[2] !== r.run.style || m.play[3] !== r.run.foot) return;
        r.run.at = now; r.plays[seat] = m.play.slice(); this.tell(r);
        this.later(r, REACT, () => { r.plays[1 - shooter] = r.plays[1 - shooter] || middle.slice(); this.settle(r); });
      } else {
        if (!r.plays[shooter] || m.play.length !== 3) return;
        r.plays[seat] = m.play.slice(); this.settle(r);
      }
    } else if (m.op === "ready" && (r.stage === "reveal" || r.stage === "final")) {
      r.ready[seat] = true;
      if (r.ready.every(Boolean)) this.next(r); else this.tell(r);
    }
  }
  later(r, ms, f) { clearTimeout(r.timer); r.timer = setTimeout(() => { if (this.rooms.get(r.code) === r) f(); }, ms); }
  start(r) { r.stage = "choose"; this.tell(r); this.later(r, IDLE, () => this.close(r, "The match ended: nobody took the kick.")); }
  settle(r) {
    const s = r.history.length % 2, kick = r.plays[s], block = r.plays[1 - s], { result } = duel(kick, block, r.run.seed);
    r.history.push({ kick, block, seed: r.run.seed, result });
    r.winner = score(r.history).winner; r.stage = r.winner === -1 ? "reveal" : "final";
    r.ready = [false, false]; r.plays = [null, null]; r.run = null;
    this.tell(r);
    // between kicks nobody can hold the match up; a rematch needs both
    this.later(r, r.stage === "final" ? 60000 : READ, () => r.stage === "final" ? this.close(r, "") : this.next(r));
  }
  next(r) {
    if (r.stage === "final") { Object.assign(r, round()); r.series++; r.who.reverse(); } else r.ready = [false, false];
    this.start(r);
  }
  tell(r, only) {
    const now = Date.now(), turn = r.history.length;
    r.who.forEach((p, seat) => {
      if (!p || (only !== undefined && only !== seat)) return;
      const o = r.who[1 - seat];
      this.say(p, { type: "match", room: r.code, seat, series: r.series, stage: r.stage, turn, winner: r.winner, now,
        run: r.stage === "run" ? { contact: r.run.contact, style: r.run.style, foot: r.run.foot, seed: r.run.seed, kick: r.plays[turn % 2] } : null,
        ready: r.ready[seat], connected: !!(o && o.ws), rival: o ? o.card : null, history: r.history.map((x) => ({ result: x.result })),
        last: r.stage === "final" || r.stage === "reveal" ? r.history[r.history.length - 1] : null });
    });
  }
}

// POST /api/duel {code, player}: checks the family with the database and hands back a one-minute ticket.
// GET /api/duel?l=<lobby>&t=<ticket>: the game's connection.
export async function duelRoute(request, env, url, { rpc, body, json, fail }) {
  if (!env.DUEL) return json({ error: "unavailable" }, 503);
  if (request.method === "GET") {
    if (request.headers.get("Origin") && new URL(request.headers.get("Origin")).host !== url.host) return json({ error: "origin" }, 403);
    const l = url.searchParams.get("l") || "";
    if (!/^[0-9a-f]{64}$/.test(l)) return json({ error: "bad_lobby" }, 400);
    return env.DUEL.get(env.DUEL.idFromString(l)).fetch(request);
  }
  if (request.method !== "POST") return json({ error: "method" }, 405);
  const b = await body(request);
  const d = await rpc(env, "pr_duel_pass", { p_code: String(b.code || ""), p_player: String(b.player || "") });
  const hero = HEROES.includes(d.hero) ? d.hero : "kian", c = Array.isArray(d.club) ? d.club : null;
  const card = { name: c && FIRST[c[0]] && SECOND[c[1]] ? FIRST[c[0]] + " " + SECOND[c[1]] : hero[0].toUpperCase() + hero.slice(1), hero, level: Number(d.level) || 1 };
  const id = env.DUEL.idFromName("academy:" + d.academy);
  const t = await (await env.DUEL.get(id).fetch("https://duel/ticket", { method: "POST", body: JSON.stringify({ player: String(b.player), card }) })).json();
  return json({ path: "/api/duel?l=" + id.toString() + "&t=" + t.ticket });
}

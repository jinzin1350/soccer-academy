// Penalty Duel online: one lobby per academy (a Durable Object). Children see who else
// is here, invite one another by tapping a name, and the lobby runs the shootout and decides every kick itself.
// There is no chat; others see a first name with the family name's first letter, and the chosen player.
import { duel, legal, score } from "../games-src/penalty-duel/src/match.js";
import { glory } from "./glory-duel.js";

const HEROES = ["kian", "zuri", "mika", "ruby"];
const RUN_UP = 2400, REACT = 3400, IDLE = 45000, READ = 14000, BACK = 25000, ANSWER = 25000, REST = 60000, QUIET = 60000;   // ms
const middle = [0, 1.08, 0];
const pick = (n) => crypto.getRandomValues(new Uint32Array(1))[0] % n;
const secret = () => [...crypto.getRandomValues(new Uint8Array(24))].map((b) => b.toString(16).padStart(2, "0")).join("");
const round = () => ({ plays: [null, null], history: [], ready: [false, false], stage: "choose", winner: -1, run: null });

export class DuelLobby {
  constructor(ctx) {
    this.ctx = ctx;
    this.people = new Map();   // player id -> {ws, room, card, ref, away, ask, asked}
    this.rooms = new Map();    // number -> room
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

  round() { return round(); }

  enter(who, ws) {
    // the free-kick lobby (Road to Glory) shares the list, the invitations and the reconnecting, and has its own match
    if (who.game === "glory" && !this.glory) { this.glory = true; Object.assign(this, glory); }
    let p = this.people.get(who.player);
    if (p) { const was = p.ws; p.ws = ws; p.card = who.card; if (was) try { was.close(4001, "opened elsewhere"); } catch { /* gone */ } }
    else this.people.set(who.player, p = { id: who.player, card: who.card, ws, room: null, ref: secret().slice(0, 12), away: false, ask: null, asked: null, no: new Map() });
    p.count = 0; p.since = p.seen = Date.now(); p.away = false; this.unask(p);
    ws.addEventListener("message", (e) => {
      if (p.ws !== ws || typeof e.data !== "string" || e.data.length > 600) return;
      const now = Date.now();
      p.seen = now;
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
  free(p) { return !!p.ws && !p.room && !p.away && !p.ask && !p.asked; }
  // everyone else who is here, for each one's list
  lobby() {
    const all = [...this.people.values()].filter((p) => p.ws), free = new Map(all.map((p) => [p, this.free(p)]));
    all.sort((a, b) => free.get(b) - free.get(a) || a.card.name.localeCompare(b.card.name));
    for (const p of all) if (!p.room) this.say(p, { type: "lobby", players: all.filter((x) => x !== p).slice(0, 40).map((x) => ({ ref: x.ref, ...x.card, free: free.get(x) })) });
  }
  // a phone that went quiet is no longer here
  sweep() { const now = Date.now(); for (const p of [...this.people.values()]) if (p.ws && now - p.seen > QUIET) { const w = p.ws; p.ws = null; try { w.close(4000, "quiet"); } catch { /* gone */ } this.left(p); } }
  // takes back p's invitation, given or received; the other one is told
  unask(p, why = "") {
    for (const [a, b] of [[p, p.ask], [p.asked, p]]) if (a && b) { clearTimeout(a.askT); a.ask = null; b.asked = null; const o = a === p ? b : a; this.say(o, { type: "unasked", why: o === a ? why : "" }); }
  }

  left(p) {
    this.unask(p, p.card.name + " has left.");
    if (!p.room) { this.people.delete(p.id); this.lobby(); return; }
    this.tell(p.room);
    clearTimeout(p.timer); p.timer = setTimeout(() => { if (!p.ws && p.room) this.close(p.room, "Your rival left the match."); }, BACK);
  }
  close(r, why) {
    clearTimeout(r.timer); this.rooms.delete(r.code);
    for (const p of r.who) if (p) { p.room = null; clearTimeout(p.timer); this.say(p, { type: "closed", why }); if (!p.ws) this.people.delete(p.id); }
    this.lobby();
  }
  open(a, b) {
    this.unask(a); this.unask(b);
    let code; do code = pick(1e9); while (this.rooms.has(code));
    const r = { ...this.round(), code, series: 1, who: [a, b] };
    this.rooms.set(code, r); a.room = b.room = r;
    return r;
  }

  hear(p, m) {
    if (m.op === "ping") return this.sweep();
    const r = p.room;
    if (!r) {
      const o = [...this.people.values()].find((x) => x !== p && x.ref === m.to);
      if (m.op === "here" || m.op === "away") {
        p.away = m.op === "away"; if (HEROES.includes(m.hero)) p.card.hero = m.hero;
        if (p.away) this.unask(p, p.card.name + " can’t play right now.");
        this.lobby();
      } else if (m.op === "ask" && !p.ask) {
        if (o && p.asked === o) return this.pair(p, o);              // they had just invited you too
        if (p.asked || !o || !this.free(o) || (o.no.get(p.id) || 0) > Date.now()) return this.say(p, { type: "unasked", why: (o ? o.card.name : "That player") + " can’t play right now." });
        p.ask = o; o.asked = p; p.away = false;
        this.say(p, { type: "asking", ...o.card }); this.say(o, { type: "asked", ref: p.ref, ...p.card });
        p.askT = setTimeout(() => { if (p.ask === o) { this.say(o, { type: "unasked", why: "" }); p.ask = null; o.asked = null; this.say(p, { type: "unasked", why: o.card.name + " didn’t answer." }); this.lobby(); } }, ANSWER);
        this.lobby();
      } else if (m.op === "unask" && p.ask) { this.unask(p); this.lobby(); }
      else if (m.op === "yes" && p.asked && p.asked === o) this.pair(p, o);
      else if (m.op === "no" && p.asked && p.asked === o) { p.no.set(o.id, Date.now() + REST); this.unask(p, p.card.name + " can’t play right now."); this.lobby(); }
      return;
    }
    const seat = r.who.indexOf(p), turn = r.history.length, shooter = turn % 2, now = Date.now();
    if (m.op === "leave") { const o = r.who[1 - seat]; r.who[seat] = null; p.room = null; r.who = [o || null, null]; this.close(r, "Your rival left the match."); this.lobby(); return; }
    if (m.op === "sync") return this.tell(r, seat);
    if (m.turn !== turn || m.series !== r.series) return;
    if (this.glory) return this.play(r, seat, m);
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
  pair(a, b) { this.start(pick(2) ? this.open(a, b) : this.open(b, a)); this.lobby(); }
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
  const hero = HEROES.includes(d.hero) ? d.hero : "kian";
  const card = { name: String(d.name || hero).slice(0, 24), hero, level: Number(d.level) || 1 };
  const game = b.game === "glory" ? "glory" : "";      // each game has a lobby of its own
  const id = env.DUEL.idFromName((game || "academy") + ":" + d.academy);
  const t = await (await env.DUEL.get(id).fetch("https://duel/ticket", { method: "POST", body: JSON.stringify({ player: String(d.player || b.player), card, game }) })).json();
  return json({ path: "/api/duel?l=" + id.toString() + "&t=" + t.ticket });
}

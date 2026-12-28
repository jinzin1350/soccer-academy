// Kickademy City online: one room per academy (a Durable Object). Children of the same academy see one
// another walk through the city and play matches together on its fields. There is no chat: only ready
// phrases by number. Others see the player the child made and its nickname, checked in names.js (without one:
// the first name with the family name's first letter).
// One player's phone runs a match; this room passes its news on. When that phone leaves, each goes on alone.
import { cityName } from "./names.js";

const HEROES = ["kian", "zuri", "mika", "ruby"], ZONES = ["central", "heights", "dojo", "hoop", "frost", "bay", "green", "homes", "docks", "store"];
const QUIET = 45000, STALL = 8000, GRACE = 6500, MOST = 40;   // GRACE: how long a lost connection may take to come back to its place
const secret = (n = 24) => [...crypto.getRandomValues(new Uint8Array(n))].map((b) => b.toString(16).padStart(2, "0")).join("");
const num = (v, m = 1000) => (Number.isFinite(v) ? Math.max(-m, Math.min(m, Math.round(v * 100) / 100)) : 0);
const int = (v, a, b) => (Number.isInteger(v) && v >= a && v <= b ? v : a);

// a child's own player: small numbers only, and a name that is all right
const HAIR = ["spikes", "parted", "curls", "buzz", "long", "knot", "none", "buns"];
const avatar = (a) => { a = a && typeof a === "object" ? a : {}; return { g: a.g === "F" ? "F" : "M", f: int(a.f, 0, 3), s: int(a.s, 0, 6), h: HAIR.includes(a.h) ? a.h : "spikes", c: int(a.c, 0, 9), k: int(a.k, 0, 7), t: int(a.t, 0, 6), b: int(a.b, 0, 5), no: int(a.no, 1, 99), n: cityName(a.n) }; };

export class CityRoom {
  constructor(ctx) { this.ctx = ctx; this.people = new Map(); this.refs = new Map(); this.rooms = new Map(); }

  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/ticket") {      // only the site's worker can reach this, after the family is checked
      const t = secret(), now = Date.now(), old = await this.ctx.storage.list({ prefix: "t:", limit: 200 });
      const gone = [...old].filter(([, v]) => v.until < now).map(([k]) => k);
      if (gone.length) await this.ctx.storage.delete(gone.slice(0, 128));
      await this.ctx.storage.put("t:" + t, { who: await request.json(), until: now + 60000 });
      return Response.json({ ticket: t });
    }
    if (request.headers.get("Upgrade") !== "websocket") return new Response("websocket only", { status: 426 });
    // a phone that lost its connection for a moment comes back with its own key, to the same place and the same match
    const back = url.searchParams.get("k"), old = back && [...this.people.values()].find((q) => q.key === back);
    if (back && !old) return new Response("too late", { status: 403 });
    if (old) {
      const pair = new WebSocketPair(); pair[1].accept(); const w = old.ws; this.bind(old, pair[1]);
      try { w.close(4002, "moved"); } catch { /* gone */ }
      const q = old.q; old.q = []; this.say(old, { o: "again", room: old.room ? old.room.f : null }); for (const m of q) this.say(old, m); this.tellRooms(old);
      return new Response(null, { status: 101, webSocket: pair[0] });
    }
    const key = "t:" + (url.searchParams.get("t") || ""), t = await this.ctx.storage.get(key);
    if (!t || t.until < Date.now()) return new Response("no ticket", { status: 403 });
    await this.ctx.storage.delete(key);
    // one child may have two devices open at the same time; they do not push each other out
    const dev = (url.searchParams.get("d") || "").replace(/[^a-z0-9]/g, "").slice(0, 12), id = t.who.player + ":" + dev;
    const mine = [...this.people.values()].filter((q) => q.who === t.who.player && q.id !== id); if (mine.length > 2) { this.left(mine[0]); try { mine[0].ws.close(4001, "opened elsewhere"); } catch { /* gone */ } }
    if (this.people.size >= MOST && !this.people.has(id)) return new Response("full", { status: 503 });
    const pair = new WebSocketPair();
    pair[1].accept(); this.enter(t.who, id, pair[1]);
    return new Response(null, { status: 101, webSocket: pair[0] });
  }

  enter(who, id, ws) {
    const was = this.people.get(id);
    if (was) { this.left(was); try { was.ws.close(4001, "opened elsewhere"); } catch { /* gone */ } }
    const now = Date.now(), p = { id, who: who.player, key: secret(16), ref: secret(5), name: who.card.name, real: who.card.name, av: avatar({}), ws, zone: "", at: [0, 0, 0, 0, 0], room: null, seen: now, since: now, count: 0, off: 0, q: [] };
    this.people.set(p.id, p); this.refs.set(p.ref, p); this.bind(p, ws); this.greet(p);
  }
  bind(p, ws) {
    p.ws = ws; p.off = 0; p.seen = Date.now(); clearTimeout(p.timer);
    ws.addEventListener("message", (e) => {
      if (this.people.get(p.id) !== p || p.ws !== ws || typeof e.data !== "string" || e.data.length > 7000) return;
      const t = Date.now(); p.seen = t;
      if (t - p.since > 10000) { p.since = t; p.count = 0; }
      if (++p.count > 320) return;
      let m; try { m = JSON.parse(e.data); } catch { return; }
      if (m && typeof m.o === "string") try { if (m.o === "bye") this.left(p); else this.hear(p, m); } catch (err) { console.log("city", err && err.message); }
    });
    const bye = () => { try { ws.close(); } catch { /* done */ } if (p.ws !== ws || p.off || this.people.get(p.id) !== p) return; p.off = Date.now(); p.timer = setTimeout(() => { if (p.off) this.left(p); }, GRACE); };
    ws.addEventListener("close", bye); ws.addEventListener("error", bye);
  }

  // the player this child made before, on whatever phone it was
  async greet(p) {
    let a = null; try { a = await this.ctx.storage.get("a:" + p.who); } catch { /* none */ }
    this.say(p, { o: "hello", ref: p.ref, key: p.key, name: p.name, a }); this.tellRooms(p);
  }
  wear(p, a, keep) {
    const v = avatar(a); if (a && a.n && !v.n) this.say(p, { o: "noname" });
    p.av = v; p.name = v.n || p.real;
    if (keep) this.ctx.storage.put("a:" + p.who, v);
  }
  // while a phone is away for a moment its news waits, except what is old at once: places, poses and thumbs
  say(p, d) { if (!p) return; const s = typeof d === "string" ? d : JSON.stringify(d); if (p.off) { if (!/^\{"o":"[spi]"/.test(s) && p.q.length < 80) p.q.push(s); return; } try { p.ws.send(s); } catch { /* closing */ } }
  card(p) { return { r: p.ref, n: p.name, a: p.av, p: p.at }; }
  zone(p, d) { if (!p.zone) return; const s = JSON.stringify(d); for (const q of this.people.values()) if (q !== p && q.zone === p.zone) this.say(q, s); }
  mates(r, p, d) { const s = JSON.stringify(d); for (const x of r.seats.values()) if (x !== p) this.say(x, s); }
  sweep() { const t = Date.now(); for (const p of [...this.people.values()]) if (t - p.seen > QUIET) { this.left(p); try { p.ws.close(4000, "quiet"); } catch { /* gone */ } } }
  left(p) {
    if (this.people.get(p.id) !== p) return;
    clearTimeout(p.timer); this.leave(p); this.zone(p, { o: "out", r: p.ref }); this.people.delete(p.id); this.refs.delete(p.ref);
  }

  // the matches that are on, for everyone in the city
  tellRooms(only) {
    const l = [...this.rooms.values()].map((r) => ({ f: r.f, z: r.size, n: [...r.seats.values()].map((p) => p.name), full: r.seats.size >= r.size * 2, host: r.host.ref }));
    const s = JSON.stringify({ o: "rooms", l });
    if (only) this.say(only, s); else for (const p of this.people.values()) this.say(p, s);
  }
  leave(p) {
    const r = p.room; if (!r) return;
    p.room = null; for (const [i, x] of r.seats) if (x === p) { r.seats.delete(i); this.mates(r, p, { o: "gone", i }); }
    if (!r.seats.size) this.rooms.delete(r.f);
    else if (r.host === p) { for (const x of r.seats.values()) { x.room = null; this.say(x, { o: "left" }); } this.rooms.delete(r.f); }   // each goes on alone, with the score so far
    this.tellRooms();
  }
  sit(r, p) {   // the team with fewer children gets the next one; a computer player gives up the place
    const n = [0, 0]; for (const i of r.seats.keys()) n[i >= r.per ? 1 : 0]++;
    for (const t of n[0] <= n[1] ? [0, 1] : [1, 0]) for (let s = 0; s < r.size; s++) { const i = t * r.per + s; if (!r.seats.has(i)) { r.seats.set(i, p); p.room = r; return i; } }
    return -1;
  }

  hear(p, m) {
    const r = p.room;
    if (m.o === "p") { if (Array.isArray(m.p)) { p.at = [0, 1, 2, 3, 4].map((i) => num(m.p[i])); this.zone(p, { o: "p", r: p.ref, p: p.at }); } }
    else if (m.o === "ping") { this.say(p, '{"o":"pong"}'); if (Date.now() - (this.swept || 0) > 9000) { this.swept = Date.now(); this.sweep(); } }
    else if (m.o === "z" && ZONES.includes(m.z)) {
      this.leave(p); this.zone(p, { o: "out", r: p.ref });
      p.zone = m.z; this.wear(p, m.a, false);
      if (Array.isArray(m.p)) p.at = [0, 1, 2, 3, 4].map((i) => num(m.p[i]));
      this.zone(p, { o: "in", c: this.card(p) });
      this.say(p, { o: "here", l: [...this.people.values()].filter((q) => q !== p && q.zone === p.zone).map((q) => this.card(q)) });
    } else if (m.o === "me") {
      if (Date.now() - (p.wore || 0) < 700) return; p.wore = Date.now();
      this.wear(p, m.a, true); this.zone(p, { o: "new", c: this.card(p) }); if (r) this.tellRooms();
    } else if (m.o === "say") this.zone(p, { o: "say", r: p.ref, i: int(m.i, 0, 9) });
    else if (m.o === "open") {
      if (typeof m.f !== "string" || !/^[a-z]{3,8}:[cfr]\d$/.test(m.f)) return;
      if (r) this.leave(p);
      if (this.rooms.has(m.f)) return this.say(p, { o: "taken", f: m.f });
      const size = int(m.n, 1, 4), q = { f: m.f, size, per: size, seats: new Map(), host: p, beat: Date.now() };
      this.rooms.set(m.f, q); q.seats.set(0, p); p.room = q; this.tellRooms();
    } else if (m.o === "join") {
      const q = this.rooms.get(m.f); if (r && r !== q) this.leave(p);
      if (!q || q === r) return this.say(p, { o: "nojoin" });
      if (Date.now() - q.beat > STALL) { const h = q.host; this.say(h, { o: "drop" }); this.leave(h); }
      if (!this.rooms.has(m.f)) return this.say(p, { o: "nojoin" });
      const i = this.sit(q, p); if (i < 0) return this.say(p, { o: "nojoin" });
      this.say(p, { o: "seat", f: q.f, n: q.size, i }); this.mates(q, p, { o: "came", i, c: this.card(p) });
      for (const [k, x] of q.seats) if (x !== p) this.say(p, { o: "who", i: k, c: this.card(x) });
      this.tellRooms();
    } else if (m.o === "quit") this.leave(p);
    else if (r && r.host === p) {
      if (m.o === "s" && m.m) { r.beat = Date.now(); this.mates(r, p, { o: "s", m: m.m }); }
      else if (m.o === "v" && m.e) this.mates(r, p, { o: "v", e: m.e });
      else if (m.o === "beat") r.beat = Date.now();
      else if (m.o === "over") { for (const x of r.seats.values()) x.room = null; this.mates(r, p, { o: "over" }); this.rooms.delete(r.f); this.tellRooms(); }
    } else if (r && (m.o === "i" || m.o === "a")) {
      if (Date.now() - r.beat > STALL) { const h = r.host; this.say(h, { o: "drop" }); this.leave(h); return; }
      for (const [i, x] of r.seats) if (x === p) this.say(r.host, m.o === "i" ? { o: "i", i, d: [num(m.d && m.d[0], 1), num(m.d && m.d[1], 1), m.d && m.d[2] ? 1 : 0] } : { o: "a", i, k: String(m.k || "").slice(0, 40) });
    }
  }
}

// POST /api/city {code, player}: checks the family with the database and hands back a one-minute ticket.
// GET /api/city?l=<room>&t=<ticket>: the city's connection.
export async function cityRoute(request, env, url, { rpc, body, json }) {
  if (!env.CITY) return json({ error: "unavailable" }, 503);
  if (request.method === "GET") {
    if (request.headers.get("Origin") && new URL(request.headers.get("Origin")).host !== url.host) return json({ error: "origin" }, 403);
    const l = url.searchParams.get("l") || "";
    if (!/^[0-9a-f]{64}$/.test(l)) return json({ error: "bad_lobby" }, 400);
    return env.CITY.get(env.CITY.idFromString(l)).fetch(request);
  }
  if (request.method !== "POST") return json({ error: "method" }, 405);
  const b = await body(request);
  const d = await rpc(env, "pr_duel_pass", { p_code: String(b.code || ""), p_player: String(b.player || "") });
  const hero = HEROES.includes(d.hero) ? d.hero : "kian", card = { name: String(d.name || hero).slice(0, 24), hero };
  const id = env.CITY.idFromName("academy:" + d.academy);
  const t = await (await env.CITY.get(id).fetch("https://city/ticket", { method: "POST", body: JSON.stringify({ player: String(d.player || b.player), card }) })).json();
  return json({ path: "/api/city?l=" + id.toString() + "&t=" + t.ticket });
}

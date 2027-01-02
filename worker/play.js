// The free games (kickademy.ca/play): a player name made from our own words, four pictures instead of a
// password, points, a public board and the games' saves. Nothing here says who a child is: no email,
// no real name, no age, no chat. Kept in its own small D1 database (binding PLAY), apart from the academies.
//   POST /api/play {op, ...}   ops: create, login, card, me, win, keep, save, load, board, leave, delete
export const ADJ = ["Fast","Brave","Lucky","Mighty","Golden","Turbo","Magic","Clever","Cosmic","Happy","Super","Rapid","Silver","Sunny","Bold","Electric","Royal","Swift","Mega","Jolly","Fearless","Flying","Daring","Epic","Frosty","Stormy","Shiny","Speedy","Wild","Quick"];
export const NOUN = ["Fox","Tiger","Eagle","Comet","Rocket","Moose","Beaver","Otter","Raccoon","Falcon","Panda","Wolf","Lynx","Dolphin","Cheetah","Hawk","Dragon","Penguin","Koala","Shark","Owl","Bison","Gecko","Turtle","Puma","Phoenix","Rhino","Zebra","Husky","Maple"];
export const PICS = 12, HEROES = ["kian", "zuri", "mika", "ruby"];
// the same worth as on an academy's board: points for a win, and how many count a day
const RULES = { "pitch-crew": [20, 8], "stadium-league": [20, 3], "street-3v3": [20, 3], "penalty-duel": [20, 3], "road-to-glory": [20, 5], "draw-the-play": [20, 5], "dream-draft": [20, 1], "skill-runner": [20, 3] };
// every game of the other sports: a new level or match counts, three a day, five in the ones with matches
for (const g of "hoops-shot hoops-dribble hoops-cross hoops-layup hoops-spots hoops-defense hoops-pass hoops-rebound hoops-eye karate-combo karate-rules karate-strikes karate-kicks karate-blocks karate-onestep karate-kata karate-boards karate-eye base-rules base-bat base-pitch base-fly base-throw base-field base-run base-derby base-eye strong-squat strong-eye flag-rules flag-throw flag-catch flag-routes flag-pull flag-run flag-read flag-plays flag-eye ice-rules ice-skate ice-handle ice-pass ice-shot ice-deke ice-goalie ice-defend ice-eye swim-free swim-back swim-breast swim-fly coach-eye swim-coach swim-relay swim-turns swim-medley".split(" ")) RULES[g] = [20, 3];
for (const g of "hoops-3x3 karate-tower karate-city karate-clash karate-robots karate-team karate-giants karate-spar karate-cup base-cup flag-cup ice-cup swim-race".split(" ")) RULES[g] = [20, 5];
const KEYS = [1,3,0,2,2,0,3,1,0,2,1,3,2,0,3,1,0,2,1,3,2,1,3,0,1,3,0,2,1,0,3,2,0,1,3,2,0,1,3,2,0,1,3,2,0,1,3,2,0,1,3,2,0,1];   // Keep Ball: the right move in each of its 54 moments
const MAX_SAVE = 60000, DAY = 86400000;

const hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
const sha = async (t) => hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)));
const secret = () => hex(crypto.getRandomValues(new Uint8Array(32)));
const today = (t = Date.now()) => new Intl.DateTimeFormat("en-CA", { timeZone: "America/Toronto" }).format(t);
export const weekOf = (day) => { const d = new Date(day + "T12:00Z"); return new Date(d - ((d.getUTCDay() + 6) % 7) * DAY).toISOString().slice(0, 10); };
export const goodName = (n) => { const m = /^([A-Z][a-z]+) ([A-Z][a-z]+) ([1-9][0-9])$/.exec(String(n || "")); return !!m && ADJ.includes(m[1]) && NOUN.includes(m[2]); };
const goodPics = (p) => Array.isArray(p) && p.length === 4 && p.every((x) => Number.isInteger(x) && x >= 0 && x < PICS);
const out = (o, status = 200) => Response.json(o, { status, headers: { "Cache-Control": "no-store" } });
class No extends Error { constructor(why, status = 400) { super(why); this.status = status; } }
const no = (why, status) => { throw new No(why, status); };

export async function play(request, env) {
  if (!env.PLAY) return out({ error: "unavailable" }, 503);
  if (request.method !== "POST" || request.headers.get("Origin") !== new URL(request.url).origin) return out({ error: "origin" }, 403);
  try {
    const text = await request.text();
    if (text.length > MAX_SAVE + 4000) no("too_big", 413);
    let b; try { b = JSON.parse(text); } catch { no("bad_request"); }
    if (!b || typeof b !== "object") no("bad_request");
    const q = (sql, ...a) => env.PLAY.prepare(sql).bind(...a), now = Date.now();
    // how often something may be tried: a counter that forgets by itself
    const limit = async (key, most, ms) => {
      const r = await q("INSERT INTO limits(k,n,until) VALUES(?1,1,?2) ON CONFLICT(k) DO UPDATE SET n=CASE WHEN until<?3 THEN 1 ELSE n+1 END, until=CASE WHEN until<?3 THEN ?2 ELSE until END RETURNING n", key, now + ms, now).first();
      if (r.n > most) no("slow_down", 429);
    };
    const place = async () => (await sha((request.headers.get("cf-connecting-ip") || "?") + today())).slice(0, 24);   // changes every day; the address itself is not kept
    const session = async (id) => { const t = "play" + secret(); await q("INSERT INTO sessions(hash,player,at) VALUES(?,?,?)", await sha(t), id, now).run();
      await q("DELETE FROM sessions WHERE player=?1 AND hash NOT IN (SELECT hash FROM sessions WHERE player=?1 ORDER BY at DESC LIMIT 8)", id).run(); return t; };
    const me = async (p) => {
      const w = weekOf(today()), s = await q("SELECT points FROM scores WHERE week=? AND player=?", w, p.id).first(), pts = s ? s.points : 0;
      const above = pts ? (await q("SELECT count(*) n FROM (SELECT 1 FROM scores WHERE week=? AND points>? LIMIT 999)", w, pts).first()).n : 0;
      return { id: p.id, name: p.name, hero: p.hero, total: p.total, week: pts, rank: pts ? above + 1 : 0, rev: p.rev };
    };
    const byToken = async () => {
      if (!/^play[0-9a-f]{64}$/.test(b.token || "")) no("signed_out", 401);
      const p = await q("SELECT p.id,p.name,p.hero,p.total,p.rev,p.seen FROM sessions s JOIN players p ON p.id=s.player WHERE s.hash=?", await sha(b.token)).first();
      if (!p) no("signed_out", 401);
      if (now - p.seen > 3600000) await q("UPDATE players SET seen=? WHERE id=?", now, p.id).run();
      return p;
    };
    // one win: the same level or mission counts once a day, and each game has a most per day
    const count = async (p, game, ref, points, most) => {
      const day = today(), w = weekOf(day);
      const r = await q("INSERT INTO wins(player,day,game,ref) SELECT ?1,?2,?3,?4 WHERE (SELECT count(*) FROM wins WHERE player=?1 AND day=?2 AND game=?3)<?5 ON CONFLICT DO NOTHING", p.id, day, game, ref, most).run();
      if (!r.meta.changes) return 0;
      await env.PLAY.batch([q("UPDATE players SET total=total+? WHERE id=?", points, p.id),
        q("INSERT INTO scores(week,player,points) VALUES(?1,?2,?3) ON CONFLICT(week,player) DO UPDATE SET points=points+?3", w, p.id, points)]);
      p.total += points;
      return points;
    };
    const win = async (p, game, ref) => {
      const rule = Object.hasOwn(RULES, game) && RULES[game];
      if (!rule) no("unknown_game");
      if (ref && !/^[a-z0-9-]{1,40}$/.test(ref)) no("bad_ref");
      return count(p, game, ref || "win-" + secret().slice(0, 12), rule[0], rule[1]);
    };
    const keep = async (p, picks) => {
      if (!Array.isArray(picks) || !picks.length || picks.length > KEYS.length) no("bad_picks");
      let got = 0; const seen = new Set();
      for (const x of picks) {
        const id = Number(x && x.id), pick = Number(x && x.pick);
        if (!Number.isInteger(id) || id < 1 || id > KEYS.length || seen.has(id)) no("bad_picks");
        seen.add(id);
        if (KEYS[id - 1] === pick) got += await count(p, "keep-ball", "play-" + id, 10, KEYS.length);
      }
      return got;
    };

    switch (b.op) {
      case "create": {
        if (!goodName(b.name)) no("bad_name");
        if (!goodPics(b.pics)) no("bad_pics");
        await limit("new:" + await place(), 30, DAY);
        const id = crypto.randomUUID(), salt = secret().slice(0, 32), card = secret().slice(0, 40), hero = HEROES.includes(b.hero) ? b.hero : "kian";
        const r = await q("INSERT INTO players(id,name,hero,salt,pics,card,made,seen) VALUES(?,?,?,?,?,?,?,?) ON CONFLICT DO NOTHING",
          id, b.name, hero, salt, await sha(salt + b.pics.join("-")), await sha(card), now, now).run();
        if (!r.meta.changes) no("name_taken", 409);
        const p = { id, name: b.name, hero, total: 0, rev: 0 };
        // what was won before choosing a name, within the same daily limits
        for (const w of (Array.isArray(b.wins) ? b.wins : []).slice(0, 25)) try {
          if (w && w.game === "keep-ball") await keep(p, w.picks); else if (w) await win(p, String(w.game), String(w.ref || ""));
        } catch (e) { if (!(e instanceof No)) throw e; }
        return out({ token: await session(id), card, me: await me(p) });
      }
      case "login": {
        if (!goodName(b.name) || !goodPics(b.pics)) no("wrong", 403);
        await limit("in:" + await place(), 40, 900000);
        const p = await q("SELECT * FROM players WHERE name=?", b.name).first();
        if (!p) no("wrong", 403);
        if (p.locked > now) no("slow_down", 429);
        if (await sha(p.salt + b.pics.join("-")) !== p.pics) {
          const f = p.fails + 1;                       // five tries, then a wait that grows
          await q("UPDATE players SET fails=?, locked=? WHERE id=?", f, f % 5 ? 0 : now + Math.min(DAY, 900000 * 2 ** (f / 5 - 1)), p.id).run();
          no("wrong", 403);
        }
        if (p.fails) await q("UPDATE players SET fails=0, locked=0 WHERE id=?", p.id).run();
        return out({ token: await session(p.id), me: await me(p) });
      }
      case "card": {                                    // the player card's QR: a long key, no pictures needed
        if (!/^[0-9a-f]{40}$/.test(b.card || "")) no("wrong", 403);
        await limit("in:" + await place(), 40, 900000);
        const p = await q("SELECT * FROM players WHERE card=?", await sha(b.card)).first();
        if (!p) no("wrong", 403);
        return out({ token: await session(p.id), me: await me(p) });
      }
      case "newcard": { const p = await byToken(), card = secret().slice(0, 40); await limit("card:" + p.id, 20, DAY);
        await q("UPDATE players SET card=? WHERE id=?", await sha(card), p.id).run(); return out({ card }); }
      case "me": return out({ me: await me(await byToken()) });
      case "hero": { const p = await byToken(); if (!HEROES.includes(b.hero)) no("bad_request"); await q("UPDATE players SET hero=? WHERE id=?", b.hero, p.id).run(); p.hero = b.hero; return out({ me: await me(p) }); }
      case "win": { const p = await byToken(); await limit("win:" + p.id, 120, 3600000); const points = await win(p, String(b.game), String(b.ref || "")); return out({ points, me: await me(p) }); }
      case "keep": { const p = await byToken(); await limit("win:" + p.id, 120, 3600000); const points = await keep(p, b.picks); return out({ points, me: await me(p) }); }
      case "save": {
        const p = await byToken(), s = b.data;
        if (typeof s !== "string" || s.length > MAX_SAVE) no("too_big", 413);
        await limit("save:" + p.id, 90, 3600000);
        const r = await q("UPDATE players SET save=?, rev=rev+1 WHERE id=? AND rev=?", s, p.id, Number(b.rev) || 0).run();
        return r.meta.changes ? out({ rev: (Number(b.rev) || 0) + 1 }) : out({ error: "newer", rev: p.rev }, 409);
      }
      case "load": { const p = await byToken(), r = await q("SELECT save,rev FROM players WHERE id=?", p.id).first(); return out({ data: r.save, rev: r.rev }); }
      case "board": {
        const all = b.period === "all", w = weekOf(today());
        const { results } = await (all ? q("SELECT name,hero,total AS points FROM players WHERE total>0 ORDER BY total DESC, name LIMIT 50")
          : q("SELECT p.name,p.hero,s.points FROM scores s JOIN players p ON p.id=s.player WHERE s.week=? ORDER BY s.points DESC, p.name LIMIT 50", w)).all();
        return out({ rows: results });
      }
      case "leave": { await byToken(); await q("DELETE FROM sessions WHERE hash=?", await sha(b.token)).run(); return out({ ok: true }); }
      case "delete": {
        const p = await byToken();
        await env.PLAY.batch(["wins", "scores", "sessions"].map((t) => q(`DELETE FROM ${t} WHERE player=?`, p.id)).concat(q("DELETE FROM players WHERE id=?", p.id)));
        return out({ ok: true });
      }
      default: no("bad_request");
    }
  } catch (e) {
    if (e instanceof No) return out({ error: e.message }, e.status);
    console.log("play error", e && e.stack || e);
    return out({ error: "server_error" }, 500);
  }
}
// once a day, from the cron: old counters and old daily wins (points are already added up)
export async function tidyPlay(env) {
  if (!env.PLAY) return;
  const old = today(Date.now() - 3 * DAY), weeks = weekOf(today(Date.now() - 35 * DAY));
  await env.PLAY.batch([env.PLAY.prepare("DELETE FROM limits WHERE until<?").bind(Date.now()), env.PLAY.prepare("DELETE FROM wins WHERE day<?").bind(old), env.PLAY.prepare("DELETE FROM scores WHERE week<?").bind(weeks)]);
}

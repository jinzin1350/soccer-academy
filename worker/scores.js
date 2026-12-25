// The football results, next games, tables and top scorers on the News page (kickademy.ca/news and the app's News tab).
//   GET /api/scores   everything the page draws (site/js/scores.js), one small JSON
// The starting numbers are a file (news-data/scores.json: team names, shirt colours, star players, a first snapshot).
// When the FOOTBALL_DATA_KEY secret is set in Cloudflare, the worker asks football-data.org twice an hour per league
// and keeps the answer in the bucket (scores/<league>.json). The free plan allows 10 questions a minute; this uses 3.

const LEAGUES = { PL: 7, PD: 17 }; // the minute (and 30 minutes later) at which each league is asked for
const API = "https://api.football-data.org/v4/competitions/";
const plain = (s) => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
// football-data.org's club names to ours; the order matters (Espanyol de Barcelona, Rayo Vallecano de Madrid, Deportivo Alaves)
const CLUBS = [["espanyol", "ESP"], ["vallecano", "RVC"], ["alaves", "ALA"], ["arsenal", "ARS"], ["manchester city", "MCI"], ["manchester united", "MUN"], ["brighton", "BRI"], ["liverpool", "LFC"],
  ["leeds", "LEE"], ["brentford", "BRE"], ["aston villa", "AVL"], ["newcastle", "NEW"], ["hull city", "HUL"], ["chelsea", "CFC"], ["bournemouth", "BOU"], ["tottenham", "TOT"], ["nottingham", "NFO"],
  ["everton", "EVE"], ["coventry", "COV"], ["sunderland", "SUN"], ["fulham", "FUL"], ["crystal palace", "CRY"], ["ipswich", "IPS"], ["barcelona", "BAR"], ["real madrid", "RMA"], ["atletico", "ATM"],
  ["betis", "BET"], ["sevilla", "SEV"], ["athletic club", "ATH"], ["villarreal", "VIL"], ["real sociedad", "RSO"], ["racing", "RAC"], ["deportivo", "DEP"], ["osasuna", "OSA"], ["valencia", "VCF"],
  ["getafe", "GET"], ["celta", "RCC"], ["levante", "LEV"], ["elche", "ELC"], ["malaga", "MCF"]];

export async function scoresRoute(env, url) {
  const base = await (await env.ASSETS.fetch(new Request(url.origin + "/news-data/scores.json"))).json();
  await Promise.all(Object.keys(LEAGUES).map(async (k) => {
    try {
      const o = env.VIDEOS && await env.VIDEOS.get("scores/" + k + ".json");
      if (!o) return;
      const d = await o.json();
      base.leagues[k] = { ...base.leagues[k], t: d.t, g: d.g, top: d.top, up: d.up, live: true };
      for (const [a, t] of Object.entries(d.teams || {})) if (!base.teams[a]) base.teams[a] = t;
    } catch (e) { console.log("scores read failed", k, e && e.message); }
  }));
  return base;
}

export async function scoresTick(env, now) {
  if (!env.FOOTBALL_DATA_KEY || !env.VIDEOS) return;
  const k = Object.keys(LEAGUES).find((x) => now.getUTCMinutes() % 30 === LEAGUES[x]);
  if (k) await refreshLeague(env, k, now);
}

async function refreshLeague(env, k, now) {
  const get = async (path) => {
    const r = await fetch((env.FOOTBALL_DATA_URL || API) + k + path, { headers: { "X-Auth-Token": env.FOOTBALL_DATA_KEY } });
    if (!r.ok) throw new Error("football-data " + r.status);
    return r.json();
  };
  const date = (days) => new Date(now.getTime() + days * 864e5).toISOString().slice(0, 10);
  const [st, ma, sc] = await Promise.all([get("/standings"), get(`/matches?dateFrom=${date(-16)}&dateTo=${date(21)}`), get("/scorers")]);
  const d = shape(st, ma, sc, now);
  if (d.t.length < 10) throw new Error("scores: the table is too short"); // keep the last good one
  await env.VIDEOS.put("scores/" + k + ".json", JSON.stringify(d), { httpMetadata: { contentType: "application/json" } });
}

export function shape(st, ma, sc, now) {
  const teams = {};
  const id = (t) => {
    const n = plain(t && (t.name || t.shortName)), hit = CLUBS.find(([w]) => n.includes(w));
    if (hit) return hit[1];
    const a = "X" + ((t && t.id) || "0");
    teams[a] = { n: (t && (t.shortName || t.name)) || "?", a: "#5b6bb5", b: "#ffffff", p: "" }; // a club we don't know yet: a plain shirt
    return a;
  };
  const total = (st.standings || []).find((x) => x.type === "TOTAL") || { table: [] };
  const t = total.table.map((r) => ({ t: id(r.team), w: r.won, d: r.draw, l: r.lost, p: r.points }));
  const all = (ma.matches || []).map((m) => {
    const f = (m.score && m.score.fullTime) || {}, over = m.status === "FINISHED" && f.home != null && f.away != null;
    return over || m.status === "TIMED" || m.status === "SCHEDULED" ? { h: id(m.homeTeam), a: id(m.awayTeam), hs: over ? f.home : null, as: over ? f.away : null, at: m.utcDate } : null;
  }).filter(Boolean).sort((a, b) => (a.at < b.at ? -1 : 1));
  const g = all.filter((x) => x.hs != null).slice(-20).concat(all.filter((x) => x.hs == null).slice(0, 20));
  const top = (sc.scorers || []).filter((x) => x.goals > 0 && x.player).slice(0, 10).map((x) => [x.player.name, id(x.team), x.goals, ""]);
  return { t, g, top, teams, up: now.toISOString() };
}

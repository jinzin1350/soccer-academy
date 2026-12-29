// The monthly report. The database hands over what the coach marked and the family filled in, this file does the sums,
// DeepSeek writes the words, and the app draws the page.
// The child's name is never sent: DeepSeek writes {child}, and the app puts the first name in on the screen.
// Academy, place, other players and family details are not sent either.
import { costOf } from "./ask.js";

const MODEL = "deepseek-flash";
const ENDPOINT = "https://api.deepseek.com/chat/completions";
const WORDS = { passing: "passing technique", control: "ball control", shooting: "shooting technique", coordination: "coordination", understanding: "understanding the drill",
  decisions: "decision making", awareness: "awareness on the pitch", communication: "communication with teammates", listening: "listening to the coach",
  confidence: "self-confidence", focus: "focus in training", mistakes: "reaction after a mistake", motivation: "motivation in training" };
const LEVEL = ["", "poor", "fair", "good", "very good", "excellent"];
const GOOD_BED = 570;
const mean = (a) => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null;
const r1 = (x) => x === null ? null : Math.round(x * 10) / 10;
export const clock = (m) => m === null ? null : m >= 645 ? "after 10:00 pm" : `${Math.floor(m / 60)}:${String(Math.round(m) % 60).padStart(2, "0")} pm`;
const weekday = (iso) => new Date(iso + "T12:00:00Z").getUTCDay();
const human = (id) => String(id).replace(/[-_]+/g, " ");

export function sums(f) {
  const names = {}; (Array.isArray(f.skills) ? f.skills : []).forEach((s) => { if (s && s.id) names[s.id] = s.name || s.label || human(s.id); });
  const came = f.sessions.filter((s) => s.att === "P" || s.att === "L"), graded = came.filter((s) => Object.values(s.g || {}).some((v) => +v > 0));
  const ids = [...new Set(graded.flatMap((s) => Object.keys(s.g).filter((k) => +s.g[k] > 0)))];
  const skills = ids.map((id) => { const v = graded.map((s) => +s.g[id] || 0).filter(Boolean);
    return { id, name: names[id] || (f.sport === "football" && WORDS[id]) || human(id), first: v[0], last: v[v.length - 1], average: r1(mean(v)), times_graded: v.length }; });
  const beds = f.evenings.filter((e) => typeof e.bed === "number"), school = (e) => ![5, 6].includes(weekday(e.d));   // the night before a school day
  const count = (k, v) => f.evenings.filter((e) => e[k] === v).length;
  return {
    month: f.month, sport: f.sport,
    training: { sessions_marked: f.sessions.length, came: came.length, late: f.sessions.filter((s) => s.att === "L").length, missed: f.sessions.length - came.length },
    average_grade_by_session: graded.map((s) => r1(mean(Object.values(s.g).map(Number).filter(Boolean)))),
    average_grade_last_month: f.before && f.before.grade !== null ? r1(+f.before.grade) : "no grades last month",
    skills,
    evenings: { filled_in: f.evenings.length, bedtimes: beds.length, in_bed_by_930: beds.filter((e) => e.bed <= GOOD_BED).length, after_10: beds.filter((e) => e.bed >= 645).length,
      average_bedtime: clock(mean(beds.map((e) => e.bed)) === null ? null : Math.min(644, Math.round(mean(beds.map((e) => e.bed)) / 5) * 5)),
      school_nights: { nights: beds.filter(school).length, by_930: beds.filter((e) => school(e) && e.bed <= GOOD_BED).length },
      friday_saturday: { nights: beds.filter((e) => !school(e)).length, by_930: beds.filter((e) => !school(e) && e.bed <= GOOD_BED).length },
      eating: { good: count("eat", 3), okay: count("eat", 2), not_great: count("eat", 1) }, keen_on_training: { cant_wait: count("keen", 3), okay: count("keen", 2), not_keen: count("keen", 1) },
      days_with_home_practice: f.evenings.filter((e) => e.practice).length },
    kickademy_games: { days_played: f.game_days, points: f.games.reduce((t, g) => t + g.pts, 0), most_played: f.games.slice(0, 5).map((g) => human(g.id) + ": " + g.n + " times") },
    training_videos_watched_to_the_end: f.videos
  };
}

const SYSTEM = `You write the monthly progress report that a youth sports academy gives to a child's parents. The child is between 7 and 12.
Write warm, plain, honest English that a parent who is still learning English understands. Short sentences. Speak to the parents as "you".
Rules:
- Write {child} wherever the child's name belongs, for example "{child} came to 5 sessions". Never invent a name. You don't know if it is a boy or a girl: write {child} or they/their, never he, she, his or her.
- Use only the facts in DATA. Every number you write must be in DATA. Never invent events, quotes, matches or reasons. If something is not in DATA, leave it out.
- Grades: 1 poor, 2 fair, 3 good, 4 very good, 5 excellent. Never write "poor" about the child: say what they are still learning. Say fair, good or very good with the number where you can. Be honest where there is no change yet, and never compare with other children.
- Call a skill by its "name", never by its id: write "the reaction after a mistake went from fair to good", never "mistakes went up".
- "first" is the grade in the first graded session of the month and "last" the newest one. A skill improved only when last is higher than first.
- Good bedtime for this age is by 9:30 pm. Be kind about it, never blaming. Nothing medical, nothing about weight or calories.
- If every answer about eating or keenness is "okay", say only that it was okay. Don't make a story of it.
- No exclamation marks except in for_child. No long dashes. No headings or markdown inside the texts.
Answer with one JSON object with exactly these keys:
{"headline": "6 to 10 words, the most important good news of this month",
"summary": "3 or 4 sentences: attendance, how the grades moved, what comes next",
"growth": "3 or 4 sentences, not repeating the summary, about how the grades moved, naming the skills that went up and the ones that stayed level",
"strengths": [{"skill": "a skill id from DATA", "why": "one or two sentences"}, 3 items, the best or most improved skills],
"next": [{"skill": "a skill id from DATA", "why": "one sentence: why this one", "at_home": "one drill the family can do in 10 minutes at home, step by step in 2 or 3 sentences, with a ball or nothing at all"}, 3 items, the lowest skills that stayed level],
"sleep": "2 or 3 sentences about bedtime with one easy idea",
"habits": "2 or 3 sentences about home practice, eating and keenness",
"play": "1 or 2 sentences about the games and training videos in the app, or an empty string if there were none",
"goal": "one clear goal for next month that the family can count, in one short sentence that starts with {child}, for example {child} practises ball control at home on 8 days",
"for_child": "2 short happy sentences to the child, written to them as you"}`;

// what DeepSeek wrote has to pass before a family can read it
const TEXTS = ["headline", "summary", "growth", "sleep", "habits", "play", "goal", "for_child"];
export function check(b, data) {
  if (!b || typeof b !== "object") return "not_json";
  for (const k of TEXTS) if (typeof b[k] !== "string" || (!b[k].trim() && k !== "play") || b[k].length > 900) return "text_" + k;
  const ids = data.skills.map((s) => s.id);
  if (ids.length) for (const k of ["strengths", "next"]) {
    if (!Array.isArray(b[k]) || !b[k].length) return "list_" + k;
    b[k] = b[k].slice(0, 3);
    for (const x of b[k]) if (!x || !ids.includes(x.skill) || typeof x.why !== "string" || (k === "next" && typeof x.at_home !== "string")) return "item_" + k;
  } else b.strengths = b.next = [];
  const known = new Set((JSON.stringify(data).match(/\d+(?:[.:]\d+)?/g) || []).concat(["9:30", "10", "7", "12", "5"]).map((n) => n.replace(/^0+(?=\d)/, "")));
  data.skills.forEach((s) => known.add(String(Math.abs(s.last - s.first))));
  known.add(String(data.skills.length)).add(String(data.skills.filter((s) => s.last > s.first).length)).add(String(data.skills.filter((s) => s.last === s.first).length));
  const facts = ["headline", "summary", "growth", "sleep", "habits", "play"].map((k) => b[k]).concat(b.strengths.map((x) => x.why), b.next.map((x) => x.why)).join(" ");
  for (const n of facts.match(/\d+(?:[.:]\d+)?/g) || []) if (!known.has(n)) return "number_" + n;
  const all = facts + " " + b.goal + " " + b.for_child + " " + b.next.map((x) => x.at_home).join(" ");
  if (/\b(he|she|him|her|his|hers)\b/i.test(all)) return "he_or_she";
  if (/https?:|www\.|[<>]/i.test(all)) return "link";
  return "";
}
const clean = (s) => String(s).replace(/\s*[\u2014\u2013]\s*/g, ", ").replace(/\{\s*child\s*\}/gi, "{child}").trim();

async function write(env, data, notes, again) {
  const chat = [{ role: "system", content: SYSTEM }, { role: "user", content: "DATA: " + JSON.stringify(data) + (notes.length ? "\nThe coach's own notes this month: " + JSON.stringify(notes) : "") }];
  if (again) chat.push({ role: "user", content: "Your last answer was not accepted (" + again + "). Follow every rule and answer with the JSON object only." });
  const r = await fetch(env.DEEPSEEK_URL || ENDPOINT, { method: "POST", headers: { "content-type": "application/json", authorization: "Bearer " + env.DEEPSEEK_API_KEY },
    body: JSON.stringify({ model: MODEL, messages: chat, max_tokens: 12000, temperature: 0.6, response_format: { type: "json_object" } }) });
  const out = await r.json().catch(() => null), u = (out && out.usage) || {};
  let b = null, why = "";
  if (!r.ok) why = "http_" + r.status;
  else { try { b = JSON.parse(String(out.choices[0].message.content || "").replace(/^```(?:json)?|```$/g, "")); } catch (e) { why = "not_json"; } }
  if (b) {
    for (const k of TEXTS) if (typeof b[k] === "string") b[k] = clean(b[k]);
    for (const k of ["strengths", "next"]) if (Array.isArray(b[k])) for (const x of b[k]) if (x) for (const q of ["why", "at_home"]) if (typeof x[q] === "string") x[q] = clean(x[q]);
    why = check(b, data);
  }
  return { b: why ? null : b, why, model: out && out.model, u };
}

const esc = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
export const hideNames = (text, names) => [...new Set(names.flatMap((n) => [String(n).trim(), ...String(n).trim().split(/\s+/)]).filter((n) => n.length > 1))]
  .sort((a, b) => b.length - a.length).reduce((t, n) => t.replace(new RegExp("(^|[^\\p{L}])" + esc(n) + "(?![\\p{L}])", "giu"), "$1a player"), String(text || ""));

// one waiting report at a time; called every minute, and right after a coach asks for one
export async function runReports(env, { rpc, dbKey }) {
  if (!env.DEEPSEEK_API_KEY || !env.VAPID_PRIVATE_KEY) return null;
  const key = await dbKey(env.VAPID_PRIVATE_KEY), job = await rpc(env, "pr_report_take", { p_key: key });
  if (!job || !job.player) return null;
  const f = job.facts, data = sums(f), notes = (f.notes || []).map((n) => hideNames(n, job.names || []));
  let res = { b: null, why: "nothing_yet", u: {} };
  const use = { p: 0, h: 0, c: 0, cost: 0 };
  if (f.sessions.length || f.evenings.length) for (let i = 0; i < 2 && !res.b; i++) {
    try { res = await write(env, data, notes, i ? res.why : ""); } catch (e) { res = { b: null, why: "unreachable", u: {} }; }
    use.p += +res.u.prompt_tokens || 0; use.h += +res.u.prompt_cache_hit_tokens || 0; use.c += +res.u.completion_tokens || 0; use.cost += costOf(res.u);
  }
  if (res.why) console.log("report", res.why);
  delete f.notes;
  await rpc(env, "pr_report_save", { p_key: key, p_player: job.player, p_month: job.month, p_facts: f, p_body: res.b, p_model: res.model || MODEL, p_why: res.why,
    p_prompt: use.p, p_hit: use.h, p_completion: use.c, p_cost: use.cost });
  return res.b ? "ready" : res.why;
}

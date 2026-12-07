// The coach's Ask tab. The academy's data goes to DeepSeek without names:
// each player becomes P1, P2, ... and the names are put back in the answer.
// Parents' names, phones and emails are never sent.

const MODEL = "deepseek-flash";
// US dollars per million tokens at peak; off-peak is half (DeepSeek's published rates)
const PRICE = { hit: 0.006, miss: 0.3, out: 1.2 };
const ENDPOINT = "https://api.deepseek.com/chat/completions";

// peak: 01:00-04:00 and 06:00-10:00 UTC, Monday to Friday
export function isPeak(d = new Date()) {
  const day = d.getUTCDay(), h = d.getUTCHours();
  if (day === 0 || day === 6) return false;
  return (h >= 1 && h < 4) || (h >= 6 && h < 10);
}
export function costOf(usage, when = new Date()) {
  const hit = Number(usage.prompt_cache_hit_tokens) || 0;
  const total = Number(usage.prompt_tokens) || 0;
  const miss = Number(usage.prompt_cache_miss_tokens) || Math.max(0, total - hit);
  const out = Number(usage.completion_tokens) || 0;
  const usd = (hit * PRICE.hit + miss * PRICE.miss + out * PRICE.out) / 1e6;
  return isPeak(when) ? usd : usd / 2;
}

const esc = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// names -> codes, longest names first so "Ario Adibi" wins over "Ario"
export function makeAliases(players) {
  const map = [], back = {};
  players.forEach((p, i) => { const code = "P" + (i + 1); back[code] = p.name; map.push([String(p.name || "").trim(), code]); });
  const first = {};
  players.forEach((p, i) => { const f = String(p.name || "").trim().split(/\s+/)[0]; if (f) (first[f.toLowerCase()] = first[f.toLowerCase()] || []).push("P" + (i + 1)); });
  Object.keys(first).forEach((f) => { if (first[f].length === 1) map.push([f, first[f][0]]); });
  map.sort((a, b) => b[0].length - a[0].length);
  const hide = (text) => map.reduce((t, [name, code]) => name ? t.replace(new RegExp("(^|[^\\p{L}])" + esc(name) + "(?![\\p{L}])", "giu"), "$1" + code) : t, String(text || ""));
  const show = (text) => String(text || "").replace(/\bP(\d{1,3})\b/g, (m) => back[m] || m);
  return { hide, show };
}

function compact(ctx) {
  return (ctx.players || []).map((p, i) => ({
    id: "P" + (i + 1), group: p.group || "", goal: p.goal || "", family_in_app: !!p.has_family,
    sessions: (p.sessions || []).map((s) => ({ d: s.day, k: s.kind === "match" ? "match" : "training", att: s.att || "", g: s.grades || {} })),
    notes: (p.notes || []).map((n) => ({ d: n.day, t: n.text })),
    evenings: (p.evenings || []).map((e) => ({ d: e.day, bed: e.bed, eat: e.eat, keen: e.keen, practice: !!e.practice }))
  }));
}

function systemPrompt(ctx, players, hide) {
  const skills = Array.isArray(ctx.skills) ? ctx.skills.map((s) => (s && (s.label || s.id)) || s) : null;
  return [
    "You help a youth football (soccer) coach of players aged 7 to 12 understand their academy's data.",
    "Players are named only by codes like P1, P2. Always refer to players by those codes; never guess real names.",
    "Answer in the same language the coach writes in; if they write Persian in Latin letters (Finglish), answer in Persian script. Be short and practical: a few sentences or a short list.",
    "Write dates as a day and month name (for example 6 Dec, or ۶ دسامبر in Persian), never as 2026-12-06.",
    "Use only the data below. If the data doesn't answer the question, say so plainly. Don't give medical advice; for health worries, suggest talking to the family.",
    "Data guide: att P = present, L = late, A = absent. Grades g are per skill, 1 (poor) to 5 (excellent).",
    "Evenings are filled in by the family: bed = bedtime in minutes after noon (540 = 9:00 pm, 570 = 9:30 pm, 645 = after 10 pm);",
    "eat and keen are 1 (not great / not keen), 2 (okay), 3 (good / can't wait), 0 = no answer; practice = home practice done.",
    "Good bedtime for ages 7 to 12 is by 9:30 pm.",
    skills ? "Skills graded: " + JSON.stringify(skills) + "." : "",
    "Today is " + ctx.today + ".",
    "DATA: " + hide(JSON.stringify(compact({ players })))
  ].filter(Boolean).join("\n");
}

export async function ask(request, env, ctx, { rpc, dbKey, body, json, fail }) {
  if (!env.DEEPSEEK_API_KEY || !env.VAPID_PRIVATE_KEY) fail(503, "ask_not_set_up");
  const b = await body(request);
  const msgs = Array.isArray(b.messages) ? b.messages.slice(-12) : [];
  if (!msgs.length || msgs[msgs.length - 1].role !== "user") fail(400, "no_question");
  const key = await dbKey(env.VAPID_PRIVATE_KEY);
  const data = await rpc(env, "pr_ai_context", { p_key: key, p_code: String(b.code || "") });
  if (data.used >= data.limit) fail(429, "ask_limit");
  const players = data.players || [];
  const { hide, show } = makeAliases(players);
  const chat = [{ role: "system", content: systemPrompt(data, players, hide) }].concat(msgs.map((m) => ({
    role: m.role === "assistant" ? "assistant" : "user",
    content: hide(String(m.content || "").slice(0, 2000))
  })));
  let r, out;
  try {
    r = await fetch(env.DEEPSEEK_URL || ENDPOINT, { method: "POST",
      headers: { "content-type": "application/json", authorization: "Bearer " + env.DEEPSEEK_API_KEY },
      body: JSON.stringify({ model: MODEL, messages: chat, max_tokens: 900, temperature: 0.4 }) });
    out = await r.json().catch(() => null);
  } catch (e) { fail(502, "ask_unreachable"); }
  const usage = (out && out.usage) || {};
  const ok = r.ok && out && out.choices && out.choices[0];
  ctx.waitUntil(rpc(env, "pr_ai_log", { p_key: key, p_academy: data.academy, p_model: (out && out.model) || MODEL,
    p_prompt: Number(usage.prompt_tokens) || 0, p_hit: Number(usage.prompt_cache_hit_tokens) || 0,
    p_completion: Number(usage.completion_tokens) || 0, p_cost: costOf(usage), p_ok: !!ok }).catch((e) => console.log("ai log failed", e && e.message)));
  if (!ok) { console.log("deepseek", r.status, out && out.error && out.error.message); fail(502, r.status === 402 ? "ask_no_credit" : "ask_failed"); }
  const answer = show(String(out.choices[0].message && out.choices[0].message.content || "").trim());
  return json({ answer, left: Math.max(0, data.limit - data.used - 1) });
}

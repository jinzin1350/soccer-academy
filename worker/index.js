// Kickademy site router.
// The front page (/) is the landing page, kept in landing.html. /api/* and /v/*
// are the training videos. Every other path is served as before: files by name,
// and anything else (/app, /join/<academy>) gets the app.
//
// Videos live in a private bucket (env.VIDEOS) that only this worker can reach.
// The database decides who may upload and who may watch; this worker moves bytes.
//   coach upload:  POST /api/videos/start -> PUT /api/videos/<id>/parts/<n> ... -> POST /api/videos/<id>/complete
//   compressor:    /api/jobs/* (a GitHub Actions run, proven by GitHub's own signed token)
//   watching:      GET /v/<pass>/<id>.mp4 and /v/<pass>/<id>.jpg

const SUPABASE_URL = "https://pklgynkyabqfyazmzuvu.supabase.co";
const SUPABASE_KEY = "sb_publishable_oT5pYRHhOP98QzbHu7fCsw_CyRCTKMC";   // public by design
const PART_SIZE = 10 * 1024 * 1024;
const GIVE_UP_MS = 6 * 60 * 60 * 1000;   // a queued video still failing after 6 hours is marked failed
const GITHUB_REPO = "jinzin1350/soccer-academy";
const WORKFLOW = "compress-video.yml";
const OIDC_ISSUER = "https://token.actions.githubusercontent.com";
const OIDC_AUDIENCE = "kickademy-videos";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, HEAD, POST, PUT, OPTIONS",
  "Access-Control-Allow-Headers": "content-type, x-upload-token, x-upload-id, range, authorization",
  "Access-Control-Expose-Headers": "content-range, content-length, accept-ranges",
  "Access-Control-Max-Age": "86400",
};

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === "/") {
      url.pathname = "/landing";            // landing.html, without the .html redirect
      return env.ASSETS.fetch(new Request(url, request));
    }
    if (url.pathname.startsWith("/api/") || url.pathname.startsWith("/v/")) {
      if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
      try {
        const res = await route(request, env, ctx, url);
        for (const [k, v] of Object.entries(CORS)) res.headers.set(k, v);
        return res;
      } catch (e) {
        const status = e instanceof HttpError ? e.status : 500;
        if (status === 500) console.log("video error", e && e.stack || e);
        return json({ error: e instanceof HttpError ? e.message : "server_error" }, status);
      }
    }
    return env.ASSETS.fetch(request);
  }
};

class HttpError extends Error { constructor(status, message) { super(message); this.status = status; } }
const fail = (status, message) => { throw new HttpError(status, message); };
function json(body, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store", ...CORS } });
}
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const keys = (id) => ({ raw: `raw/${id}`, video: `v/${id}/video.mp4`, poster: `v/${id}/poster.jpg`, job: `queue/${id}.json` });

async function route(request, env, ctx, url) {
  const p = url.pathname.split("/").filter(Boolean);
  const m = request.method;
  if (!env.VIDEOS) fail(503, "videos_not_set_up");

  // ---- watching
  if (p[0] === "v" && p.length === 3 && (m === "GET" || m === "HEAD")) {
    const [, pass, file] = p;
    const mm = file.match(/^([0-9a-f-]{36})\.(mp4|jpg)$/);
    if (!mm || !UUID.test(mm[1]) || !/^[0-9a-f]{64}$/.test(pass)) fail(404, "not_found");
    await checkPass(env, pass, mm[1]);
    return serveObject(request, env, mm[2] === "mp4" ? keys(mm[1]).video : keys(mm[1]).poster, mm[2] === "mp4" ? "video/mp4" : "image/jpeg");
  }

  // ---- coach upload
  if (p[0] === "api" && p[1] === "videos") {
    if (p.length === 3 && p[2] === "start" && m === "POST") {
      const b = await body(request);
      const size = Number(b.size) || 0;
      const v = await rpc(env, "pr_video_create", { p_code: b.code, p_title: b.title, p_team: b.team || "", p_size: size });
      const up = await env.VIDEOS.createMultipartUpload(keys(v.id).raw, {
        httpMetadata: { contentType: String(b.type || "application/octet-stream").slice(0, 80) } });
      return json({ id: v.id, token: v.token, uploadId: up.uploadId, partSize: PART_SIZE, parts: Math.max(1, Math.ceil(size / PART_SIZE)) });
    }
    const id = p[2];
    if (!UUID.test(id || "")) fail(404, "not_found");
    if (p.length === 5 && p[3] === "parts" && m === "PUT") {
      const n = Number(p[4]);
      if (!Number.isInteger(n) || n < 1 || n > 10000) fail(400, "bad_part");
      await checkUpload(env, id, request.headers.get("x-upload-token"), "uploading");
      const up = env.VIDEOS.resumeMultipartUpload(keys(id).raw, request.headers.get("x-upload-id") || "");
      const len = Number(request.headers.get("content-length"));
      const part = await closedIsConflict(async () => up.uploadPart(n, len > 0 ? request.body : await request.arrayBuffer()));
      return json({ partNumber: part.partNumber, etag: part.etag });
    }
    if (p.length === 4 && p[3] === "complete" && m === "POST") {
      const b = await body(request);
      const token = String(b.token || "");
      await checkUpload(env, id, token, "uploading");
      const parts = (Array.isArray(b.parts) ? b.parts : []).map(x => ({ partNumber: Number(x.partNumber), etag: String(x.etag) }))
        .sort((a, c) => a.partNumber - c.partNumber);
      if (!parts.length) fail(400, "no_parts");
      await closedIsConflict(() => env.VIDEOS.resumeMultipartUpload(keys(id).raw, String(b.uploadId || "")).complete(parts));
      const v = await rpc(env, "pr_video_uploaded", { p_id: id, p_token: token });
      forget("u:" + id + ":");
      await env.VIDEOS.put(keys(id).job, JSON.stringify({ id, token, at: Date.now() }), { httpMetadata: { contentType: "application/json" } });
      ctx.waitUntil(startCompressor(env));
      return json(v);
    }
    if (p.length === 4 && p[3] === "abort" && m === "POST") {
      const b = await body(request);
      await checkUpload(env, id, b.token, "uploading");
      try { await env.VIDEOS.resumeMultipartUpload(keys(id).raw, String(b.uploadId || "")).abort(); } catch (e) { /* already gone */ }
      forget("u:" + id + ":");
      return json({ ok: true });
    }
    if (p.length === 4 && p[3] === "delete" && m === "POST") {
      const b = await body(request);
      await rpc(env, "pr_video_delete", { p_code: b.code, p_id: id });
      forget("u:" + id + ":");
      const k = keys(id);
      await env.VIDEOS.delete([k.raw, k.video, k.poster, k.job]);
      return json({ ok: true });
    }
  }

  // ---- the compressor (a GitHub Actions run of this repository's workflow)
  if (p[0] === "api" && p[1] === "jobs") {
    await checkGitHub(env, request);
    if (p.length === 3 && p[2] === "next" && m === "POST") {
      const list = await env.VIDEOS.list({ prefix: "queue/", limit: 20 });
      const giveUpAfter = Number(env.JOB_GIVE_UP_MS) || GIVE_UP_MS, jobs = [];
      for (const o of list.objects) {
        const id = o.key.slice(6, -5);
        if (!UUID.test(id)) continue;
        if (Date.now() - new Date(o.uploaded).getTime() < giveUpAfter) jobs.push(id);
        else await giveUp(env, id);
      }
      return json({ jobs });
    }
    const id = p[2];
    if (!UUID.test(id || "")) fail(404, "not_found");
    const k = keys(id);
    const job = await env.VIDEOS.get(k.job);
    if (!job) fail(404, "no_such_job");
    const info = await job.json();
    if (p.length === 4 && p[3] === "source" && m === "GET") return serveObject(request, env, k.raw, "application/octet-stream");
    if (p.length === 4 && p[3] === "poster" && m === "PUT") {
      await env.VIDEOS.put(k.poster, await request.arrayBuffer(), { httpMetadata: { contentType: "image/jpeg" } });
      return json({ ok: true });
    }
    if (p.length === 5 && p[3] === "video" && p[4] === "start" && m === "POST") {
      const up = await env.VIDEOS.createMultipartUpload(k.video, { httpMetadata: { contentType: "video/mp4" } });
      return json({ uploadId: up.uploadId, partSize: PART_SIZE });
    }
    if (p.length === 6 && p[3] === "video" && p[4] === "part" && m === "PUT") {
      const n = Number(p[5]);
      if (!Number.isInteger(n) || n < 1 || n > 10000) fail(400, "bad_part");
      const up = env.VIDEOS.resumeMultipartUpload(k.video, url.searchParams.get("upload") || "");
      const len = Number(request.headers.get("content-length"));
      const part = await up.uploadPart(n, len > 0 ? request.body : await request.arrayBuffer());
      return json({ partNumber: part.partNumber, etag: part.etag });
    }
    if (p.length === 5 && p[3] === "video" && p[4] === "complete" && m === "POST") {
      const b = await body(request);
      const parts = (b.parts || []).map(x => ({ partNumber: Number(x.partNumber), etag: String(x.etag) })).sort((a, c) => a.partNumber - c.partNumber);
      await env.VIDEOS.resumeMultipartUpload(k.video, String(b.uploadId || "")).complete(parts);
      return json({ ok: true });
    }
    if (p.length === 4 && p[3] === "done" && m === "POST") {
      const b = await body(request);
      const okay = b.ok === true;
      if (okay && !(await env.VIDEOS.head(k.video))) fail(409, "video_missing");
      let v;
      try {
        v = await rpc(env, "pr_video_done", { p_id: id, p_token: info.token, p_ok: okay,
          p_duration: okay ? Number(b.duration) || 0 : null, p_width: okay ? Math.round(Number(b.width)) || null : null,
          p_height: okay ? Math.round(Number(b.height)) || null : null, p_error: okay ? null : String(b.error || "processing_failed").slice(0, 200) });
      } catch (e) {
        await env.VIDEOS.delete([k.raw, k.job, k.video, k.poster]);   // deleted by the coach meanwhile
        throw e;
      }
      await env.VIDEOS.delete(okay ? [k.raw, k.job] : [k.raw, k.job, k.video, k.poster]);
      return json({ status: v.status });
    }
  }
  fail(404, "not_found");
}

// A video that keeps failing to convert is not tried forever: after GIVE_UP_MS the
// coach sees "could not be converted" and the files are removed. If the database is
// down, nothing is removed and it is tried again on the next run.
async function giveUp(env, id) {
  const k = keys(id);
  const job = await env.VIDEOS.get(k.job);
  const info = job ? await job.json().catch(() => null) : null;
  if (info && info.token) {
    try {
      await rpc(env, "pr_video_done", { p_id: id, p_token: info.token, p_ok: false, p_duration: null,
        p_width: null, p_height: null, p_error: "this video could not be converted" });
    } catch (e) {
      if (!(e instanceof HttpError) || e.status >= 500) return;   // try again next run
      // otherwise the coach deleted it meanwhile, or it is already finished
    }
  }
  await env.VIDEOS.delete([k.raw, k.job, k.video, k.poster]);
}

async function body(request) {
  try { return await request.json(); } catch (e) { fail(400, "bad_json"); }
}

// Supabase function call, with the database's own refusal passed on
async function rpc(env, fn, args) {
  const base = env.SUPABASE_URL || SUPABASE_URL, key = env.SUPABASE_KEY || SUPABASE_KEY;
  const r = await fetch(`${base}/rest/v1/rpc/${fn}`, {
    method: "POST", body: JSON.stringify(args),
    headers: { "content-type": "application/json", apikey: key, authorization: `Bearer ${key}` } });
  const out = await r.json().catch(() => null);
  if (!r.ok) {
    const msg = out && out.message ? String(out.message) : "database_error";
    fail(r.status === 403 ? 403 : r.status >= 500 ? 502 : 400, msg);
  }
  return out;
}

// Small per-isolate memory of recent checks, so a video's many range requests
// do not each ask the database.
const seen = new Map();
function remember(k, ms) { seen.set(k, Date.now() + ms); if (seen.size > 2000) seen.delete(seen.keys().next().value); }
function forget(prefix) { for (const k of [...seen.keys()]) if (k.startsWith(prefix)) seen.delete(k); }
// R2 says "does not exist" for an upload that was completed or cancelled
async function closedIsConflict(fn) {
  try { return await fn(); }
  catch (e) { if (/does not exist|NoSuchUpload|10024/i.test(String(e && e.message))) fail(409, "upload_closed"); throw e; }
}
function known(k) { const t = seen.get(k); if (t && t > Date.now()) return true; if (t) seen.delete(k); return false; }

async function checkPass(env, pass, id) {
  const k = "p:" + pass + ":" + id;
  if (known(k)) return;
  const r = await rpc(env, "pr_video_pass", { p_pass: pass, p_video: id });
  if (!r || !r.ok) fail(403, "no_access");
  remember(k, 5 * 60 * 1000);
}

async function checkUpload(env, id, token, status) {
  token = String(token || "");
  if (token.length < 32) fail(403, "no_access");
  const k = "u:" + id + ":" + token + ":" + status;
  if (known(k)) return;
  const r = await rpc(env, "pr_video_upload_ok", { p_id: id, p_token: token });
  if (!r || !r.ok) fail(403, "no_access");
  if (r.status !== status) fail(409, "upload_closed");
  remember(k, 60 * 1000);
}

async function serveObject(request, env, key, type) {
  const range = request.headers.get("range");
  const obj = request.method === "HEAD" ? await env.VIDEOS.head(key)
    : await env.VIDEOS.get(key, range ? { range: request.headers } : undefined);
  if (!obj) fail(404, "not_found");
  const h = new Headers({ "content-type": obj.httpMetadata && obj.httpMetadata.contentType || type,
    "accept-ranges": "bytes", "cache-control": "private, max-age=3600", etag: obj.httpEtag });
  let status = 200, len = obj.size;
  if (range && obj.range && request.method !== "HEAD") {
    const off = obj.range.offset !== undefined ? obj.range.offset : obj.size - obj.range.suffix;
    len = obj.range.length !== undefined ? obj.range.length : obj.size - off;
    h.set("content-range", `bytes ${off}-${off + len - 1}/${obj.size}`);
    status = 206;
  }
  h.set("content-length", String(len));
  return new Response(request.method === "HEAD" ? null : obj.body, { status, headers: h });
}

// ---- GitHub: start the compressor, and check that a job call really comes from it
async function startCompressor(env) {
  if (!env.GITHUB_TOKEN) return;          // without it, the scheduled run picks the job up
  try {
    const r = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/actions/workflows/${WORKFLOW}/dispatches`, {
      method: "POST", body: JSON.stringify({ ref: "main" }),
      headers: { authorization: `Bearer ${env.GITHUB_TOKEN}`, accept: "application/vnd.github+json",
        "x-github-api-version": "2022-11-28", "user-agent": "kickademy-site", "content-type": "application/json" } });
    if (!r.ok) console.log("compressor start failed", r.status);
  } catch (e) { console.log("compressor start failed", e && e.message); }
}

let jwks = null, jwksAt = 0;
async function getKeys(env) {
  if (jwks && Date.now() - jwksAt < 60 * 60 * 1000) return jwks;
  const src = env.OIDC_JWKS_JSON ? JSON.parse(env.OIDC_JWKS_JSON)
    : await (await fetch(`${OIDC_ISSUER}/.well-known/jwks`)).json();
  jwks = src.keys || []; jwksAt = Date.now();
  return jwks;
}
const b64 = (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4)), c => c.charCodeAt(0));

async function checkGitHub(env, request) {
  const auth = request.headers.get("authorization") || "";
  const jwt = auth.startsWith("Bearer ") ? auth.slice(7) : "";
  const parts = jwt.split(".");
  if (parts.length !== 3) fail(401, "no_access");
  let head, claims;
  try { head = JSON.parse(new TextDecoder().decode(b64(parts[0]))); claims = JSON.parse(new TextDecoder().decode(b64(parts[1]))); }
  catch (e) { fail(401, "no_access"); }
  if (head.alg !== "RS256") fail(401, "no_access");
  let jwk = (await getKeys(env)).find(k => k.kid === head.kid);
  if (!jwk && !env.OIDC_JWKS_JSON) { jwksAt = 0; jwk = (await getKeys(env)).find(k => k.kid === head.kid); }
  if (!jwk) fail(401, "no_access");
  const key = await crypto.subtle.importKey("jwk", { kty: "RSA", n: jwk.n, e: jwk.e, alg: "RS256", ext: true },
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
  const good = await crypto.subtle.verify("RSASSA-PKCS1-v1_5", key, b64(parts[2]), new TextEncoder().encode(parts[0] + "." + parts[1]));
  const now = Math.floor(Date.now() / 1000);
  const issuer = env.OIDC_ISSUER || OIDC_ISSUER;
  const aud = Array.isArray(claims.aud) ? claims.aud : [claims.aud];
  if (!good || claims.iss !== issuer || !aud.includes(OIDC_AUDIENCE) || !(claims.exp > now) || (claims.nbf && claims.nbf > now + 60)
      || claims.repository !== GITHUB_REPO || claims.ref !== "refs/heads/main"
      || !String(claims.job_workflow_ref || claims.workflow_ref || "").startsWith(`${GITHUB_REPO}/.github/workflows/${WORKFLOW}@`)) {
    fail(401, "no_access");
  }
}

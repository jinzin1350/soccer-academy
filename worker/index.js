// Kickademy site router.
// The front page (/) is home.html, for every sport; /soccer, /swim, /basketball, /karate, /baseball, /flag-football and /hockey are the pages of the sports. /a/<academy>/ and
// /join/<academy> are the app wearing that academy's name and logo, so adding it to a
// home screen gives the academy's own app. /api/* and /v/* are the training videos and
// the academy logo upload. Every other path is served as before: files by name, and
// anything else (/app) gets the app.
//
// Videos live in a private bucket (env.VIDEOS) that only this worker can reach.
// The database decides who may upload and who may watch; this worker moves bytes.
//   coach upload:  POST /api/videos/start -> PUT /api/videos/<id>/parts/<n> ... -> POST /api/videos/<id>/complete
//   compressor:    /api/jobs/* (a GitHub Actions run, proven by GitHub's own signed token)
//   watching:      GET /v/<pass>/<id>.mp4 and /v/<pass>/<id>.jpg

import { glory } from "./glory/bridge/handler.mjs";
import { runPush, dbKey, sendTest, VAPID_PUBLIC_KEY } from "./push.js";
import { sendCode } from "./email.js";
import { ask } from "./ask.js";
import { runReports } from "./report.js";
import { play, tidyPlay } from "./play.js";
import { duelRoute, DuelLobby } from "./duel.js";
import { cityRoute, CityRoom } from "./city.js";
import { newsRoute } from "./news.js";
import { scoresRoute, scoresTick } from "./scores.js";
export { DuelLobby };   // Penalty Duel online: one lobby per academy
export { CityRoom };     // Kickademy City online: one city per academy

const SUPABASE_URL = "https://pklgynkyabqfyazmzuvu.supabase.co";
const SUPABASE_KEY = "sb_publishable_oT5pYRHhOP98QzbHu7fCsw_CyRCTKMC";   // public by design
const PART_SIZE = 10 * 1024 * 1024;
const GIVE_UP_MS = 6 * 60 * 60 * 1000;   // a queued video still failing after 6 hours is marked failed
// what each sport changes outside the app's own code: the browser bar, the class on <html> and the Bolt icon
const SPORT_LOOK = { swimming: { bar: "#051A2C", css: "swim", icon: "swim-" }, basketball: { bar: "#0B1730", css: "hoops", icon: "hoops-" },
  karate: { bar: "#0E0F12", css: "karate", icon: "karate-" }, baseball: { bar: "#241009", css: "baseball", icon: "baseball-" },
  "flag-football": { bar: "#1C0F38", css: "flag", icon: "flag-football-" },
  hockey: { bar: "#33080F", css: "hockey", icon: "hockey-" } };
const GITHUB_REPO = "jinzin1350/soccer-academy";
const WORKFLOW = "compress-video.yml";
const OIDC_ISSUER = "https://token.actions.githubusercontent.com";
const OIDC_AUDIENCE = "kickademy-videos";

// the articles on tornado.kickademy.ca/blog/<name>
const TORNADO_POSTS = ["soccer-ball-control-games", "first-soccer-practice", "choose-youth-soccer-program", "4-vs-8-soccer-sessions"];
// the articles on kickademy.ca/blog/<name> (built by blog_build.py)
const KICK_POSTS = ["collect-monthly-fees", "hst-for-small-clubs", "evening-check-in", "swim-skills-level-by-level"];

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
    // one address for every page: https, and without www (only pages; the APIs answer as they are asked)
    const page = (request.method === "GET" || request.method === "HEAD") && !/^\/(api|v)\//.test(url.pathname);
    if (page && url.protocol === "http:" && url.hostname.endsWith("kickademy.ca")) { url.protocol = "https:"; return Response.redirect(url.href, 301); }
    if (page && url.hostname === "www.kickademy.ca" && /^\/($|blog|news)/.test(url.pathname)) { url.hostname = "kickademy.ca"; return Response.redirect(url.href, 301); }
    // Tornado Soccer Academy's own site, on its own address
    if (url.hostname === "tornado.kickademy.ca") {
      if (url.pathname === "/" || url.pathname === "/index.html") { url.pathname = "/tornado-site/"; return env.ASSETS.fetch(new Request(url, request)); }
      if (url.pathname === "/blog" || url.pathname === "/blog/") return Response.redirect("https://tornado.kickademy.ca/#blog", 301);
      const post = url.pathname.match(/^\/blog\/([a-z0-9-]+)\/?$/);
      if (post) {
        if (!TORNADO_POSTS.includes(post[1])) return Response.redirect("https://tornado.kickademy.ca/#blog", 302);
        url.pathname = "/tornado-site/blog/" + post[1];
        return env.ASSETS.fetch(new Request(url, request));
      }
      if (url.pathname === "/app" || url.pathname === "/join") return Response.redirect("https://kickademy.ca/" + (url.pathname === "/app" ? "a" : "join") + "/tornado-soccer-academy" + (url.pathname === "/app" ? "/" : ""), 302);
    }
    // the club blog: the list, and each article; an unknown article goes back to the list
    if (url.pathname === "/blog/") return Response.redirect(`${url.origin}/blog`, 301);
    const kpost = url.pathname.match(/^\/blog\/([a-z0-9-]+)\/?$/);
    if (kpost && !KICK_POSTS.includes(kpost[1])) return Response.redirect(`${url.origin}/blog`, 302);
    if (url.pathname === "/") {
      url.pathname = "/home";               // home.html: the club app for every sport, without the .html redirect
      return env.ASSETS.fetch(new Request(url, request));
    }
    if (url.pathname.startsWith("/a/") || url.pathname.startsWith("/join/")) {
      try { return await academyPage(request, env, url); }
      catch (e) { console.log("academy page error", e && e.stack || e); return appShell(request, env); }
    }
    // football scores for kids (worker/news.js, worker/scores.js)
    if (url.pathname === "/news" || url.pathname.startsWith("/news/")) {
      try { return await newsRoute(request, env, url); }
      catch (e) { console.log("news error", e && e.stack || e); return new Response("Something went wrong. Please try again.", { status: 503 }); }
    }
    // the free games: names, points, the public board and saves (their own D1 database, PLAY)
    if (url.pathname === "/api/play") return play(request, env);
    // the install file for a child's own tablet (kickademy.ca/kid). On an iPad the page adds a
    // one-time code, so the app on the home screen can sign in by itself; that copy is never kept.
    if (url.pathname === "/kid/app.webmanifest") {
      const k = url.searchParams.get("k") || "", ok = /^[A-Za-z0-9]{8}$/.test(k);
      const png = (src, size, purpose) => ({ src, sizes: size + "x" + size, type: "image/png", purpose });
      return new Response(JSON.stringify({ id: "/kid", name: "Kickademy Kids", short_name: "Kickademy", description: "Soccer games, missions and the academy board.",
        start_url: ok ? "/kid?k=" + k.toUpperCase() : "/kid", scope: "/kid", display: "standalone", orientation: "any",
        background_color: "#071B16", theme_color: "#071B16", lang: "en", categories: ["games", "sports", "kids"],
        icons: [png("/icon-192.png", 192, "any"), png("/icon-512.png", 512, "any"), png("/icon-maskable-512.png", 512, "maskable")] }),
        { headers: { "content-type": "application/manifest+json; charset=utf-8", "cache-control": ok ? "private, no-store" : "public, max-age=3600" } });
    }
    // Road to Glory: the free-kick game's own wallet, unlocks and weekly cup (D1 database GLORY).
    // The game frame and this API are on the same origin; the handler checks the parent's sign-in.
    if (url.pathname === "/api/road-to-glory") {
      if (!env.GLORY) return json({ error: "unavailable" }, 503);
      return glory(request, { GLORY: env.GLORY, SUPABASE_URL: env.SUPABASE_URL || SUPABASE_URL, SUPABASE_ANON_KEY: env.SUPABASE_KEY || SUPABASE_KEY });
    }
    // Penalty Duel online: the live connection (its answer must go back untouched)
    if (url.pathname === "/api/duel" && request.method === "GET") {
      try { return await duelRoute(request, env, url, { rpc, body, json, fail }); } catch (e) { return json({ error: "bad_lobby" }, 400); }
    }
    // Kickademy City online: the same, for the academy's own city
    if (url.pathname === "/api/city" && request.method === "GET") {
      try { return await cityRoute(request, env, url, { rpc, body, json, fail }); } catch (e) { return json({ error: "bad_lobby" }, 400); }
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
    if (/^\/(app|admin|kid|join)\/?$/.test(url.pathname)) return appShell(request, env);
    const file = await env.ASSETS.fetch(request);
    return file.status === 404 ? notFound(request, env) : file;
  },

  // every minute: the reminders and coach news that are due go out as push notifications
  async scheduled(event, env, ctx) {
    if (new Date(event.scheduledTime).toISOString().slice(11, 16) === "08:07") ctx.waitUntil(tidyPlay(env).catch((e) => console.log("tidy failed", e && e.message)));
    ctx.waitUntil(scoresTick(env, new Date(event.scheduledTime)).catch((e) => console.log("scores failed", e && e.message)));
    ctx.waitUntil(runReports(env, { rpc, dbKey }).catch((e) => console.log("report failed", e && e.message)));
    ctx.waitUntil(runPush(env, rpc).then(
      (r) => { if (r && (r.sent || r.gone || r.failed)) console.log("push", JSON.stringify(r)); },
      (e) => console.log("push run failed", e && e.message)));
  }
};

class HttpError extends Error { constructor(status, message) { super(message); this.status = status; } }
const fail = (status, message) => { throw new HttpError(status, message); };
function json(body, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store", ...CORS } });
}
const KID_KEY = /^kid[0-9a-f]{64}$/;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const keys = (id) => ({ raw: `raw/${id}`, video: `v/${id}/video.mp4`, poster: `v/${id}/poster.jpg`, job: `queue/${id}.json` });

async function route(request, env, ctx, url) {
  const p = url.pathname.split("/").filter(Boolean);
  const m = request.method;
  // ---- push: is the sending key in place and known to the database? (sends nothing)
  if (p[0] === "api" && p[1] === "push" && p[2] === "check" && p.length === 3 && m === "GET") {
    if (!env.VAPID_PRIVATE_KEY) return json({ key: false, database: false, publicKey: VAPID_PUBLIC_KEY });
    let database = true;
    try { await rpc(env, "pr_push_result", { p_key: await dbKey(env.VAPID_PRIVATE_KEY), p_gone: [], p_failed: [], p_ok: [] }); }
    catch (e) { database = false; }
    return json({ key: true, database, publicKey: VAPID_PUBLIC_KEY });
  }
  // the football scores the News tab draws
  if (p[0] === "api" && p[1] === "scores" && p.length === 2 && m === "GET") {
    const r = json(await scoresRoute(env, url)); r.headers.set("cache-control", "public, max-age=300"); return r;
  }
  if (p[0] === "api" && p[1] === "duel" && p.length === 2) return duelRoute(request, env, url, { rpc, body, json, fail });
  if (p[0] === "api" && p[1] === "city" && p.length === 2) return cityRoute(request, env, url, { rpc, body, json, fail });
  // a sign-in code by email
  if (p[0] === "api" && p[1] === "email" && p[2] === "code" && p.length === 3 && m === "POST") {
    const out = await sendCode(env, rpc, await body(request));
    return json(out.body, out.status);
  }
  // the coach's Ask tab
  if (p[0] === "api" && p[1] === "ask" && p.length === 2 && m === "POST") {
    return ask(request, env, ctx, { rpc, dbKey, body, json, fail });
  }
  // a coach has just asked for a monthly report (pr_report_make): start now instead of at the next minute
  if (p[0] === "api" && p[1] === "report" && p[2] === "run" && p.length === 3 && m === "POST") {
    // the phone waits for the answer: work left for after it would be cut off after 30 seconds
    const out = await runReports(env, { rpc, dbKey }).catch((e) => { console.log("report failed", e && e.message); return "failed"; });
    return json({ ok: true, out });
  }
  // the admin deletes an academy for good, with its videos' files
  if (p[0] === "api" && p[1] === "admin" && p[2] === "delete-academy" && p.length === 3 && m === "POST") {
    const b = await body(request);
    const out = await rpc(env, "pr_admin_delete_academy", { p_token: b.token, p_academy: b.academy, p_confirm: b.confirm });
    const ids = (out && Array.isArray(out.videos) ? out.videos : []).filter((id) => UUID.test(String(id)));
    if (env.VIDEOS && ids.length) {
      const all = [];
      for (const id of ids) { const k = keys(id); all.push(k.raw, k.video, k.poster, k.job); forget("u:" + id + ":"); }
      for (let i = 0; i < all.length; i += 1000) {
        try { await env.VIDEOS.delete(all.slice(i, i + 1000)); } catch (e) { /* the academy is gone either way */ }
      }
    }
    return json({ ok: true, name: out && out.name, videos: ids.length });
  }
  // the phone saying what happened to a message (shown, or why not)
  if (p[0] === "api" && p[1] === "push" && p[2] === "ack" && p.length === 3 && m === "POST") {
    const b = await body(request);
    const ep = typeof b.endpoint === "string" ? b.endpoint : "";
    if (env.VAPID_PRIVATE_KEY) {
      try {
        await rpc(env, "pr_push_log", { p_key: await dbKey(env.VAPID_PRIVATE_KEY), p_rows: [{ id: null, service: "phone " + ep.slice(-12),
          status: null, kind: "ack:" + String(b.tag || "").slice(0, 12), why: (String(b.stage || "").slice(0, 200) + " | permission " + String(b.perm || "").slice(0, 12)) }] });
      } catch (e) { /* the log is a bonus */ }
    }
    return json({ ok: true });
  }
  if (p[0] === "api" && p[1] === "push" && p[2] === "test" && p.length === 3 && m === "POST") {
    const b = await body(request);
    if (typeof b.code !== "string" || typeof b.endpoint !== "string" || !/^https:\/\//.test(b.endpoint)) fail(400, "bad_request");
    return json(await sendTest(env, rpc, b.code, b.endpoint));
  }
  if (!env.VIDEOS) fail(503, "videos_not_set_up");

  // ---- watching
  if (p[0] === "v" && p.length === 3 && (m === "GET" || m === "HEAD")) {
    const [, pass, file] = p;
    const mm = file.match(/^([0-9a-f-]{36})\.(mp4|jpg)$/);
    if (!mm || !UUID.test(mm[1]) || !/^[0-9a-f]{64}$/.test(pass)) fail(404, "not_found");
    await checkPass(env, pass, mm[1]);
    return serveObject(request, env, mm[2] === "mp4" ? keys(mm[1]).video : keys(mm[1]).poster, mm[2] === "mp4" ? "video/mp4" : "image/jpeg");
  }

  // ---- an academy's own logo for its app on the home screen
  if (p[0] === "api" && p[1] === "brand" && p.length === 3 && m === "POST") {
    if (p[2] === "logo") {
      if (Number(request.headers.get("content-length") || 0) > 3 * 1024 * 1024) fail(413, "file_too_big");
      let form;
      try { form = await request.formData(); } catch (e) { fail(400, "bad_form"); }
      const files = {};
      for (const [name, [w, h]] of Object.entries(ICONS)) {
        const f = form.get(name);
        if (!f || typeof f === "string") fail(400, "missing_" + name);
        const bytes = new Uint8Array(await f.arrayBuffer());
        if (bytes.length > 600 * 1024) fail(413, "file_too_big");
        if (!isPng(bytes, w, h)) fail(400, "bad_picture");
        files[name] = bytes;
      }
      const L = await rpc(env, "pr_set_logo", { p_code: String(form.get("code") || ""), p_on: true });
      await Promise.all(Object.keys(ICONS).map(name => env.VIDEOS.put(`brand/${L.slug}/${L.v}/${name}`, files[name],
        { httpMetadata: { contentType: "image/png" } })));
      if (L.hadLogo) await env.VIDEOS.delete(Object.keys(ICONS).map(name => `brand/${L.slug}/${L.oldV}/${name}`));
      brandCache.delete(L.slug);
      return json({ brand: L.brand });
    }
    if (p[2] === "remove") {
      const b = await body(request);
      const L = await rpc(env, "pr_set_logo", { p_code: String(b.code || ""), p_on: false });
      if (L.hadLogo) await env.VIDEOS.delete(Object.keys(ICONS).map(name => `brand/${L.slug}/${L.oldV}/${name}`));
      brandCache.delete(L.slug);
      return json({ brand: L.brand });
    }
  }

  // ---- coach upload
  if (p[0] === "api" && p[1] === "videos") {
    if (p.length === 3 && p[2] === "start" && m === "POST") {
      const b = await body(request);
      const size = Number(b.size) || 0;
      const v = await rpc(env, "pr_video_create", { p_code: b.code, p_title: b.title, p_team: b.team || "", p_size: size,
        p_notes: typeof b.notes === "string" ? b.notes.slice(0, 5000) : "" });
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
      let part;
      try { part = await closedIsConflict(async () => up.uploadPart(n, len > 0 ? request.body : await request.arrayBuffer())); }
      catch (e) {
        if (e instanceof HttpError) throw e;
        ctx.waitUntil(uploadLog(env, id, "part", "part " + n + " len " + len + ": " + String(e && e.message || e)));
        fail(502, "storage_error");
      }
      return json({ partNumber: part.partNumber, etag: part.etag });
    }
    // the phone saying why an upload is stuck (file unreadable, no connection, server errors)
    if (p.length === 4 && p[3] === "report" && m === "POST") {
      const b = await body(request);
      const r = await rpc(env, "pr_video_upload_ok", { p_id: id, p_token: String(b.token || "") });
      if (!r || !r.ok) fail(403, "no_access");
      await uploadLog(env, id, String(b.stage || "phone").slice(0, 20), String(b.detail || "").slice(0, 240));
      return json({ ok: true });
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
      // say whether the compressor was started, so a missing or wrong GitHub key shows up
      const compressor = await startCompressor(env);
      return json(Object.assign({}, v, { compressor }));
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

// ---- each academy's own app
// /a/<slug>/ is the app with the academy's name and icon in the page head, so adding
// it to the home screen gives that name and icon. /join/<slug> (the link coaches send)
// gets the same head. The academy's install file and icons live next to it.
const SLUG = /^[a-z0-9][a-z0-9-]{0,60}$/;
const ICONS = { "icon-192.png": [192, 192], "icon-512.png": [512, 512], "icon-maskable-512.png": [512, 512], "apple-touch-icon.png": [180, 180] };
const brandCache = new Map();

// wantTag: the version a phone asked for (?v=); a different cached one is fetched again
async function brandInfo(env, slug, wantTag) {
  const hit = brandCache.get(slug);
  if (hit && hit.until > Date.now() && !(wantTag && hit.info && hit.info.brand.tag !== wantTag)) return hit.info;
  let info = null;
  try { info = await rpc(env, "pr_academy", { p_slug: slug }); }
  catch (e) { if (!(e instanceof HttpError && /unknown_academy/.test(e.message))) throw e; }
  brandCache.set(slug, { info, until: Date.now() + (env.BRAND_CACHE_MS !== undefined ? Number(env.BRAND_CACHE_MS) : 60 * 1000) });
  if (brandCache.size > 500) brandCache.delete(brandCache.keys().next().value);
  return info;
}

// the app itself (index.html), for the addresses that have no file of their own
function appShell(request, env) {
  return env.ASSETS.fetch(new Request(new URL("/", request.url), { method: request.method === "HEAD" ? "HEAD" : "GET", headers: request.headers }));
}
// a page that isn't there: says so with a real 404, so search engines don't keep wrong addresses
async function notFound(request, env) {
  if (!/text\/html|^$|\*\/\*/.test(request.headers.get("accept") || "") || /\.[a-z0-9]{2,11}$/i.test(new URL(request.url).pathname)) return new Response("Not found", { status: 404, headers: { "content-type": "text/plain; charset=utf-8" } });
  const p = await env.ASSETS.fetch(new Request(new URL("/404", request.url)));
  return new Response(request.method === "HEAD" ? null : p.body, { status: 404, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-cache", "x-robots-tag": "noindex" } });
}

async function academyPage(request, env, url) {
  const p = url.pathname.split("/").filter(Boolean);
  const slug = decodeURIComponent(p[1] || "").toLowerCase();
  if (!SLUG.test(slug) || !(request.method === "GET" || request.method === "HEAD")) return appShell(request, env);
  const base = `/a/${slug}/`;
  if (p[0] === "a") {
    if (p.length === 2 && !url.pathname.endsWith("/")) return Response.redirect(`${url.origin}${base}${url.search}`, 301);
    const file = p.length === 3 ? p[2] : "";
    const wantTag = url.searchParams.get("v") || "";
    // the academy's own service worker, so its notifications belong to its own installed app
    // (Android shows them under that app and a tap opens it, not the other academy's app)
    if (file === "sw.js") {
      const sw = await env.ASSETS.fetch(new Request(`${url.origin}/sw.js`));
      return new Response(sw.body, { status: sw.status, headers: { "content-type": "text/javascript; charset=utf-8", "cache-control": "no-cache" } });
    }
    if (file === "manifest.webmanifest") {
      const info = await brandInfo(env, slug, wantTag);
      if (!info) return new Response("Not found", { status: 404 });
      const v = info.brand.tag;
      const bg = (SPORT_LOOK[info.sport] || { bar: "#071B16" }).bar;   // the pitch's green, unless the sport has its own
      // on an iPhone the page adds a one-time code (k) so the installed app can sign in
      // by itself; it is personal, so that version of the file is never shared or kept
      const k = url.searchParams.get("k") || "";
      const handed = /^[A-Za-z0-9]{8}$/.test(k) ? k.toUpperCase() : "";
      return new Response(JSON.stringify({
        id: base, name: info.name, short_name: info.brand.appName,
        description: `${info.name}: the training register for coaches and the evening check-in for families.`,
        start_url: handed ? `${base}?k=${handed}` : base,
        // each academy's app covers only its own address, so Android can install two side by side
        scope: base, display: "standalone", orientation: "portrait",
        background_color: bg, theme_color: bg, lang: "en", categories: ["sports", "education", "lifestyle"],
        icons: [
          { src: `${base}icon-192.png?v=${v}`, sizes: "192x192", type: "image/png", purpose: "any" },
          { src: `${base}icon-512.png?v=${v}`, sizes: "512x512", type: "image/png", purpose: "any" },
          { src: `${base}icon-maskable-512.png?v=${v}`, sizes: "512x512", type: "image/png", purpose: "maskable" }
        ]
      }), { headers: { "content-type": "application/manifest+json", "cache-control": handed ? "private, no-store" : "public, max-age=300" } });
    }
    if (ICONS[file]) {
      const info = await brandInfo(env, slug, wantTag);
      if (info && info.brand.logo && env.VIDEOS) {
        const obj = await env.VIDEOS.get(`brand/${slug}/${info.brand.v}/${file}`);
        if (obj) return new Response(obj.body, { headers: { "content-type": "image/png", "cache-control": "public, max-age=86400" } });
      }
      // the standard Bolt icon; an academy of another sport gets Bolt in that kit
      const std = await env.ASSETS.fetch(new Request(`${url.origin}/${(info && SPORT_LOOK[info.sport] || { icon: "" }).icon}${file}`));
      return new Response(std.body, { status: std.status, headers: { "content-type": "image/png", "cache-control": "public, max-age=3600" } });
    }
    if (file.includes(".") || p.length > 3) return new Response("Not found", { status: 404 });
  }
  const info = await brandInfo(env, slug);
  if (!info) {
    if (p[0] === "a") return Response.redirect(`${url.origin}/app`, 302);
    return appShell(request, env);        // the app says the link is not right
  }
  const page = await env.ASSETS.fetch(new Request(`${url.origin}/`));
  const v = info.brand.tag;
  const look = SPORT_LOOK[info.sport];
  const out = new Response(page.body, { status: 200, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-cache" } });
  return new HTMLRewriter()
    .on('link[rel="manifest"]', { element(e) { e.setAttribute("href", `${base}manifest.webmanifest?v=${v}`); } })
    .on('link[rel="apple-touch-icon"]', { element(e) { e.setAttribute("href", `${base}apple-touch-icon.png?v=${v}`); } })
    .on('link[rel="icon"]', { element(e) { e.setAttribute("href", `${base}icon-192.png?v=${v}`); } })
    .on('meta[name="apple-mobile-web-app-title"]', { element(e) { e.setAttribute("content", info.brand.appName); } })
    .on("title", { element(e) { e.setInnerContent(info.name); } })
    // an academy opens in its sport's colours from the first frame
    .on('meta[name="theme-color"]', { element(e) { if (look) e.setAttribute("content", look.bar); } })
    .on("html", { element(e) { if (look) e.setAttribute("class", look.css); } })
    .transform(out);
}

function isPng(b, w, h) {
  const sig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (b.length < 33 || sig.some((x, i) => b[i] !== x)) return false;
  if (String.fromCharCode(b[12], b[13], b[14], b[15]) !== "IHDR") return false;
  const dv = new DataView(b.buffer, b.byteOffset, b.byteLength);
  return dv.getUint32(16) === w && dv.getUint32(20) === h;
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
  // a child's own tablet: its key goes through pr_kid, which knows the child by itself
  if (KID_KEY.test(args.p_code || "")) {
    const { p_code, p_player, ...rest } = args;
    args = { p_token: p_code, p_fn: fn, p_args: rest }; fn = "pr_kid";
  }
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

// upload problems go to the same log as push messages, so they can be looked up later
async function uploadLog(env, id, stage, why) {
  if (!env.VAPID_PRIVATE_KEY) return;
  try {
    await rpc(env, "pr_push_log", { p_key: await dbKey(env.VAPID_PRIVATE_KEY), p_rows: [{ id: null, service: "video " + String(id).slice(0, 8),
      status: null, kind: "upload:" + stage, why: why }] });
  } catch (e) { console.log("upload log failed", e && e.message); }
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
// starts the compressor on GitHub now; answers "started", "no_key" or what GitHub said
async function startCompressor(env) {
  if (!env.GITHUB_TOKEN) return "no_key";          // without it, the scheduled run picks the job up
  try {
    const r = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/actions/workflows/${WORKFLOW}/dispatches`, {
      method: "POST", body: JSON.stringify({ ref: "main" }),
      headers: { authorization: `Bearer ${String(env.GITHUB_TOKEN).trim()}`, accept: "application/vnd.github+json",
        "x-github-api-version": "2022-11-28", "user-agent": "kickademy-site", "content-type": "application/json" } });
    if (r.ok) return "started";
    let why = "";
    try { why = String((await r.json()).message || ""); } catch (e) { /* no message */ }
    console.log("compressor start failed", r.status, why);
    return `github_${r.status}${why ? ": " + why.slice(0, 120) : ""}`;
  } catch (e) {
    console.log("compressor start failed", e && e.message);
    return "github_unreachable";
  }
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

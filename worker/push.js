// Web Push for Kickademy: reminders to families and news for coaches.
// No outside service: each message is encrypted for the one phone (RFC 8291, aes128gcm),
// signed with the site's VAPID key (RFC 8292) and handed to that phone's own push service
// (Apple, Google or Mozilla), which cannot read it.
//
// Every minute the scheduled run asks the database what is due (pr_push_due), sends it,
// and reports back which phones are gone. The database knows the worker by a key derived
// from VAPID_PRIVATE_KEY; only its hash is stored there.

export const VAPID_PUBLIC_KEY = "BDctD6wYSdZN9R_TLVkboLdnEY8RuVGf06XAMTdunKlpWp1X0n6Sjym__OBrVUH-ys62yFr41mFLdaAkB0rrA7U";
const SUBJECT = "https://kickademy.ca";
const enc = new TextEncoder();

export const b64u = {
  decode(s) {
    s = String(s).replace(/-/g, "+").replace(/_/g, "/").replace(/=+$/, "");
    const bin = atob(s + "===".slice((s.length + 3) % 4));
    return Uint8Array.from(bin, (c) => c.charCodeAt(0));
  },
  encode(bytes) {
    let bin = "";
    for (const b of new Uint8Array(bytes)) bin += String.fromCharCode(b);
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  },
};
function concat(...parts) {
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let i = 0;
  for (const p of parts) { out.set(p, i); i += p.length; }
  return out;
}
async function hkdf(salt, ikm, info, length) {
  const key = await crypto.subtle.importKey("raw", ikm, "HKDF", false, ["deriveBits"]);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: "HKDF", hash: "SHA-256", salt, info }, key, length * 8));
}

// the key the database checks the worker with
export async function dbKey(privateKey) {
  const k = await crypto.subtle.importKey("raw", enc.encode(String(privateKey).trim()), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = new Uint8Array(await crypto.subtle.sign("HMAC", k, enc.encode("kickademy-push-db")));
  return [...sig].map((b) => b.toString(16).padStart(2, "0")).join("");
}

let signer = null, signerFor = "";
async function vapidKey(privateKey, publicKey) {
  if (signer && signerFor === privateKey) return signer;
  const pub = b64u.decode(publicKey);
  signer = await crypto.subtle.importKey("jwk", {
    kty: "EC", crv: "P-256", d: String(privateKey).trim(),
    x: b64u.encode(pub.slice(1, 33)), y: b64u.encode(pub.slice(33, 65)), ext: true,
  }, { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
  signerFor = privateKey;
  return signer;
}

// the Authorization header for one push service
export async function vapidHeader(endpoint, privateKey, publicKey = VAPID_PUBLIC_KEY, now = Date.now()) {
  const aud = new URL(endpoint).origin;
  const head = b64u.encode(enc.encode(JSON.stringify({ typ: "JWT", alg: "ES256" })));
  const body = b64u.encode(enc.encode(JSON.stringify({ aud, exp: Math.floor(now / 1000) + 12 * 3600, sub: SUBJECT })));
  const sig = await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, await vapidKey(privateKey, publicKey), enc.encode(head + "." + body));
  return `vapid t=${head}.${body}.${b64u.encode(sig)}, k=${publicKey}`;
}

// the message, encrypted for one phone
export async function encrypt(payload, p256dh, auth) {
  const uaPublic = b64u.decode(p256dh);
  const authSecret = b64u.decode(auth);
  const uaKey = await crypto.subtle.importKey("raw", uaPublic, { name: "ECDH", namedCurve: "P-256" }, false, []);
  const local = await crypto.subtle.generateKey({ name: "ECDH", namedCurve: "P-256" }, true, ["deriveBits"]);
  const asPublic = new Uint8Array(await crypto.subtle.exportKey("raw", local.publicKey));
  const secret = new Uint8Array(await crypto.subtle.deriveBits({ name: "ECDH", public: uaKey }, local.privateKey, 256));
  const ikm = await hkdf(authSecret, secret, concat(enc.encode("WebPush: info\0"), uaPublic, asPublic), 32);
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const cek = await hkdf(salt, ikm, enc.encode("Content-Encoding: aes128gcm\0"), 16);
  const nonce = await hkdf(salt, ikm, enc.encode("Content-Encoding: nonce\0"), 12);
  const key = await crypto.subtle.importKey("raw", cek, "AES-GCM", false, ["encrypt"]);
  const plain = concat(enc.encode(payload), new Uint8Array([2]));       // one record, no padding
  const sealed = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv: nonce }, key, plain));
  const header = new Uint8Array(21);
  header.set(salt, 0);
  new DataView(header.buffer).setUint32(16, 4096);
  header[20] = asPublic.length;
  return concat(header, asPublic, sealed);
}

// one message to one phone: "ok", "gone" (unsubscribed or expired) or "failed"
function hostOf(u) { try { return new URL(u).hostname; } catch (e) { return ""; } }

export async function sendOne(msg, privateKey, fetchImpl = fetch, info = {}) {
  const payload = JSON.stringify({ title: msg.title, body: msg.body, url: msg.url, tag: msg.tag });
  try {
    const body = await encrypt(payload, msg.p256dh, msg.auth);
    const headers = {
      authorization: await vapidHeader(msg.endpoint, privateKey),
      "content-encoding": "aes128gcm",
      "content-type": "application/octet-stream",
      ttl: "43200",
      urgency: "normal",
    };
    if (/^[A-Za-z0-9_-]{1,32}$/.test(msg.tag || "")) headers.topic = msg.tag;
    const r = await fetchImpl(msg.endpoint, { method: "POST", headers, body });
    info.status = r.status;
    if (r.status === 404 || r.status === 410) return "gone";
    if (r.ok) return "ok";
    let why = "";
    try { why = (await r.text()).slice(0, 160); } catch (e) { /* no text */ }
    info.why = why;
    console.log("push refused", new URL(msg.endpoint).hostname, r.status, why);
    return "failed";
  } catch (e) {
    info.status = 0; info.why = String(e && e.message || e).slice(0, 160);
    console.log("push error", e && e.message);
    return "failed";
  }
}

// a test message to the phone asking for it, right away
export async function sendTest(env, rpc, code, endpoint) {
  if (!env.VAPID_PRIVATE_KEY) return { result: "no_key" };
  const key = await dbKey(env.VAPID_PRIVATE_KEY);
  const sub = await rpc(env, "pr_push_test", { p_key: key, p_code: code, p_endpoint: endpoint });
  const info = {};
  const result = await sendOne(Object.assign({}, sub, { title: "Kickademy", body: "Notifications work on this phone.", url: sub.url, tag: "test" }), env.VAPID_PRIVATE_KEY, fetch, info);
  try { await rpc(env, "pr_push_log", { p_key: key, p_rows: [{ id: sub.id, service: hostOf(endpoint), status: info.status, why: info.why, kind: "test" }] }); } catch (e) { /* bonus */ }
  return { result, status: info.status, why: info.why || undefined, service: hostOf(endpoint) };
}

// the scheduled run
export async function runPush(env, rpc, now) {
  if (!env.VAPID_PRIVATE_KEY) return { skipped: "no_key" };
  const key = await dbKey(env.VAPID_PRIVATE_KEY);
  // join requests: one reminder to the coach after a day, closed after 7 days
  try { await rpc(env, "pr_requests_upkeep", { p_key: key }); } catch (e) { console.log("requests upkeep", e && e.message); }
  const due = (await rpc(env, "pr_push_due", now ? { p_key: key, p_now: now } : { p_key: key })) || [];
  // news for families, like a new training video
  if (!now) { try { due.push(...((await rpc(env, "pr_push_news", { p_key: key })) || [])); } catch (e) { console.log("push news", e && e.message); } }
  const res = { ok: [], gone: [], failed: [] }, log = [];
  for (let i = 0; i < due.length; i += 8) {
    const batch = due.slice(i, i + 8);
    const out = await Promise.all(batch.map(async (m) => {
      const info = {};
      const o = await sendOne(m, env.VAPID_PRIVATE_KEY, fetch, info);
      log.push({ id: m.id, service: hostOf(m.endpoint), status: info.status, why: info.why, kind: m.tag });
      return o;
    }));
    out.forEach((o, j) => res[o].push(batch[j].id));
  }
  if (log.length) { try { await rpc(env, "pr_push_log", { p_key: key, p_rows: log }); } catch (e) { /* the log is a bonus */ } }
  if (res.gone.length || res.failed.length || res.ok.length) {
    await rpc(env, "pr_push_result", { p_key: key, p_gone: res.gone, p_failed: res.failed, p_ok: res.ok });
  }
  return { sent: res.ok.length, gone: res.gone.length, failed: res.failed.length };
}

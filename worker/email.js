// Sign-in codes by email, sent through Resend.
// The database makes the code (only for this worker, which proves itself with the same key as
// for push) and keeps its hash; the code itself only travels in the email.

import { dbKey } from "./push.js";

const FROM = "Kickademy <no-reply@kickademy.ca>";
const WHAT = {
  join: "to join",
  login: "to sign in",
  add: "to add your email",
  coach_login: "to sign in as a coach",
  coach_signup: "to start your academy",
  coach_add: "to sign in with your email",
  admin_login: "to open the admin panel",
};
const NEEDS_ACADEMY = { join: true, login: true, add: true };

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

export function emailBody(code, academy, purpose) {
  const pretty = code.slice(0, 3) + " " + code.slice(3);
  const why = WHAT[purpose] || "to sign in";
  const text = `Your Kickademy code ${why} at ${academy}: ${pretty}\n\nIt works for 10 minutes. If you didn't ask for it, you can ignore this email.\n\nKickademy, kickademy.ca`;
  const html = `<!doctype html><html><body style="margin:0;background:#f1f4f0;font-family:Arial,Helvetica,sans-serif;color:#0b2a1f">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:28px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:460px;background:#ffffff;border-radius:16px;overflow:hidden">
<tr><td style="background:#071b16;padding:18px 24px;color:#d2fa39;font-weight:800;font-size:20px;letter-spacing:.5px">KICKADEMY</td></tr>
<tr><td style="padding:24px">
<p style="margin:0 0 6px;font-size:15px;color:#3a5a4c">${esc(academy)}</p>
<p style="margin:0 0 18px;font-size:17px">Your code ${esc(why)}:</p>
<p style="margin:0 0 18px;font-size:36px;font-weight:800;letter-spacing:6px">${esc(pretty)}</p>
<p style="margin:0;font-size:14px;color:#3a5a4c">It works for 10 minutes. If you didn't ask for it, you can ignore this email.</p>
</td></tr></table></td></tr></table></body></html>`;
  return { subject: `${pretty} is your Kickademy code`, text, html };
}

// POST /api/email/code {slug, email, purpose, token?}: makes a code and emails it
export async function sendCode(env, rpc, b, fetchImpl = fetch) {
  if (!env.RESEND_API_KEY) return { status: 503, body: { error: "email_not_set_up" } };
  if (!env.VAPID_PRIVATE_KEY) return { status: 503, body: { error: "email_not_set_up" } };
  if (typeof b.email !== "string" || !WHAT[b.purpose] || (NEEDS_ACADEMY[b.purpose] && typeof b.slug !== "string")) {
    return { status: 400, body: { error: "bad_request" } };
  }
  const made = await rpc(env, "pr_email_code", { p_key: await dbKey(env.VAPID_PRIVATE_KEY), p_slug: typeof b.slug === "string" ? b.slug : null, p_email: b.email,
    p_purpose: b.purpose, p_token: typeof b.token === "string" ? b.token : null });
  const mail = emailBody(made.code, made.academy, b.purpose);
  let r;
  try {
    r = await fetchImpl(env.RESEND_URL || "https://api.resend.com/emails", {
      method: "POST",
      headers: { authorization: `Bearer ${String(env.RESEND_API_KEY).trim()}`, "content-type": "application/json" },
      body: JSON.stringify({ from: env.EMAIL_FROM || FROM, to: [made.email], subject: mail.subject, text: mail.text, html: mail.html }),
    });
  } catch (e) {
    console.log("email send failed", e && e.message);
    return { status: 502, body: { error: "email_failed" } };
  }
  if (!r.ok) {
    let why = "";
    try { why = (await r.text()).slice(0, 200); } catch (e) { /* none */ }
    console.log("email refused", r.status, why);
    return { status: 502, body: { error: "email_failed" } };
  }
  return { status: 200, body: { ok: true, email: made.email } };
}

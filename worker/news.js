// kickademy.ca/news: the daily football stories for kids, read from the database (public.news_story,
// written each morning by the daily writing run) and drawn with the same look as /players and /world-cup.
//   GET /news                  today's stories and the story sections
//   GET /news/<slug>           one story
//   GET /audio/daily/<slug>.mp3  its read-aloud audio, from the bucket (news-audio/<slug>.mp3)
//   PUT /api/news/audio/<slug>?t=<ticket>  the writing run's upload: a one-time ticket from the database
//   GET /news-sitemap.xml      every story, for search engines
// The evergreen pages (/players, /world-cup, /awards) are plain files built by scripts/news_build.py.

const SITE = "https://kickademy.ca";
const ORG = { "@type": "Organization", "@id": SITE + "/#org", name: "Kickademy", url: SITE + "/", logo: SITE + "/icon-512.png" };
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const NAV = [["/news", "Today's news"], ["/players", "Players"], ["/world-cup", "World Cup"], ["/awards", "Awards"], ["/play", "Games"]];

export async function newsRoute(request, env, url, { rpcPublic }) {
  const p = url.pathname;
  if (p === "/news/") return Response.redirect(url.origin + "/news", 301);
  if (p === "/news-sitemap.xml") return sitemap(env, rpcPublic);
  const au = p.match(/^\/audio\/daily\/([a-z0-9-]{8,90})\.mp3$/);
  if (au) return audio(request, env, au[1]);
  const cards = await cardMap(env, url);
  if (p === "/news") {
    let list = [];
    try { list = (await rpcPublic(env, "pr_news_list", { p_limit: 40 })) || []; } catch (e) { console.log("news list failed", e && e.message); }
    return html(hub(list, cards), 300);
  }
  const m = p.match(/^\/news\/([a-z0-9-]+)\/?$/);
  if (m && SLUG.test(m[1])) {
    let s = null;
    try { s = await rpcPublic(env, "pr_news_get", { p_slug: m[1] }); } catch (e) { console.log("news get failed", e && e.message); }
    if (!s) return Response.redirect(url.origin + "/news", 302);
    return html(story(s, cards), 600);
  }
  return Response.redirect(url.origin + "/news", 302);
}

function html(body, maxAge) {
  return new Response(body, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": `public, max-age=${maxAge}, stale-while-revalidate=3600` } });
}

// the photo, name and page of each player, from the list the build script made
async function cardMap(env, url) {
  try {
    const r = await env.ASSETS.fetch(new Request(url.origin + "/news-data/index.json"));
    const d = await r.json(), map = {};
    (d.items || []).forEach((i) => { if (i.kind === "player") map[i.slug] = i; });
    return map;
  } catch (e) { return {}; }
}

function frame(path, title, desc, body, section, image, ld, type) {
  const nav = NAV.map(([h, t]) => `<a href="${h}"${h === section ? ' aria-current="page"' : ""}>${t}</a>`).join("");
  return `<!doctype html>
<html lang="en-CA">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<script>if(/[?&]embed=1/.test(location.search))document.documentElement.classList.add("embed")</script>
<title>${esc(title)} | Kickademy</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${SITE + path}">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">
<meta property="og:type" content="${type || "article"}"><meta property="og:site_name" content="Kickademy"><meta property="og:url" content="${SITE + path}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:image" content="${esc(image)}">
<meta name="twitter:card" content="summary_large_image"><meta name="theme-color" content="#0b102e">
<link rel="icon" type="image/png" href="/favicon-64.png"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" as="font" type="font/woff2" href="/game/street-3v3/lilita.woff2" crossorigin>
<link rel="stylesheet" href="/site/news.css?v=2">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>
</head>
<body>
<a class="skip" href="#main">Skip to the story</a>
<header class="top"><div class="w"><a class="logo" href="/news"><img src="/media/logo.webp" alt="Kickademy" width="173" height="30"></a><nav aria-label="Main">${nav}</nav></div></header>
<main id="main">
${body}
</main>
<footer><div class="w"><a href="/news">Football news for kids</a><a href="/players">100+ football players</a><a href="/world-cup">World Cup history</a><a href="/awards/ballon-dor">Ballon d'Or</a><a href="/awards/golden-boot">Golden Boot</a><a href="/play">Free soccer games</a><a href="/play/safety">For parents</a><a href="/">Kickademy for clubs</a>
<p>Football stories for young fans, to read or to listen to. Each news story is written in our own words for children, with a link to where the facts came from. Made by Kickademy (InfraAI) in Holland Landing, Ontario, Canada.</p></div></footer>
<script src="/site/js/news.js?v=1" defer></script>
</body></html>`;
}

const crumbs = (items) => '<p class="crumbs">' + items.map(([n, u], i) => i < items.length - 1 ? `<a href="${u}">${esc(n)}</a>` : esc(n)).join("<span>›</span>") + "</p>";
const crumbsLd = (items) => ({ "@type": "BreadcrumbList", itemListElement: items.map(([n, u], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: SITE + u })) });
const day = (iso) => { try { return new Date(iso + (iso.length === 10 ? "T12:00:00Z" : "")).toLocaleDateString("en-CA", { month: "long", day: "numeric", year: "numeric", timeZone: "America/Toronto" }); } catch (e) { return iso; } };
function pic(s, cards) {
  const c = (s.players || []).map((x) => cards[x]).find((x) => x && x.img);
  return c ? c.img : null;
}

function hub(list, cards) {
  const items = list.map((s) => {
    const img = pic(s, cards);
    return `<a class="ncard" href="/news/${esc(s.slug)}"><div class="pic">${img ? `<img src="${esc(img)}" alt="" loading="lazy">` : '<span class="big" style="font:400 40px/1 var(--head);color:var(--gold)">K</span>'}</div>
<div class="tx"><small>${esc(s.league || "Football")} · ${esc(day(s.published_on))}${s.audio_seconds ? " · Listen" : ""}</small><b>${esc(s.title)}</b><p>${esc(s.summary)}</p></div></a>`;
  }).join("");
  const body = `<section class="hub"><div class="w"><span class="kick">Football news for kids</span><h1>Today in football</h1>
<p class="lede">Fresh stories every morning from England, Spain, Italy, Germany and France, written for young fans and read aloud. Plus the great players, the World Cup and the big awards.</p><img class="hub-art" src="/media/newsart/today.webp" alt="" width="760" height="760"></div></section>
<div class="w section"><div class="bans">
<a class="ban ban-players" href="/players"><i class="bg"></i><em aria-hidden="true">LEGENDS</em><img src="/media/newsart/players.webp" alt="" width="1080" height="673"><span><b>100+ players</b>The legends and the stars of today</span></a>
<a class="ban ban-planet" href="/world-cup"><i class="bg"></i><img src="/media/newsart/planet.webp" alt="" width="820" height="742"><span><b>World Cup</b>Every champion from 1930 to 2026</span></a>
<a class="ban ban-ballon" href="/awards/ballon-dor"><i class="bg"></i><img src="/media/newsart/ballon.webp" alt="" width="560" height="565"><span><b>Ballon d'Or</b>The golden ball and everyone who won it</span></a>
<a class="ban ban-boot" href="/awards/golden-boot"><i class="bg"></i><img src="/media/newsart/boot.webp" alt="" width="480" height="546"><span><b>Golden Boot</b>The top scorers, year by year</span></a>
</div></div>
<div class="w section"><h2>Latest stories</h2><div class="newslist">${items || '<p class="empty">The first stories arrive tomorrow morning. Meanwhile, meet the players above.</p>'}</div></div>`;
  const ld = { "@context": "https://schema.org", "@graph": [{ "@type": "CollectionPage", url: SITE + "/news", name: "Football news for kids", publisher: ORG,
    mainEntity: { "@type": "ItemList", itemListElement: list.slice(0, 20).map((s, i) => ({ "@type": "ListItem", position: i + 1, url: SITE + "/news/" + s.slug, name: s.title })) } }] };
  return frame("/news", "Football news for kids: today's stories, read aloud", "Daily football news for kids aged 8 to 14, from the Premier League, La Liga, Serie A, Bundesliga and Ligue 1, written simply and read aloud.",
    body, "/news", SITE + "/media/news/news-og.jpg", ld, "website");
}

function story(s, cards) {
  const path = "/news/" + s.slug, img = pic(s, cards), key = "daily/" + s.slug;
  const listen = s.audio_seconds ? `<div class="listen" data-src="/audio/daily/${esc(s.slug)}.mp3" data-dur="${Number(s.audio_seconds)}" data-key="${esc(key)}"><button class="play" type="button" aria-label="Play the story"></button><div class="meta"><b>Listen to the story</b><small></small><div class="bar"><i></i></div></div><button class="speed" type="button" aria-label="Change the reading speed">1x</button></div>`
    : `<div class="listen tts" data-key="${esc(key)}"><button class="play" type="button" aria-label="Read the story aloud"></button><div class="meta"><b>Listen to the story</b><small>Read aloud by your device</small><div class="bar"><i></i></div></div><button class="speed" type="button" aria-label="Change the reading speed">1x</button></div>`;
  const paras = (s.story || []).map((p) => `<p>${esc(p)}</p>`).join("");
  const quiz = Array.isArray(s.quiz) && s.quiz.length ? `<h2>Quick quiz</h2><div class="quiz" data-key="${esc(key)}">` + s.quiz.map((q, i) =>
    `<fieldset data-a="${Number(q.answer) || 0}"><legend>${i + 1}. ${esc(q.q)}</legend><div class="opts">${(q.options || []).map((o) => `<button class="opt" type="button">${esc(o)}</button>`).join("")}</div></fieldset>`).join("") + '<p class="score" aria-live="polite"></p></div>' : "";
  const ppl = (s.players || []).map((x) => cards[x]).filter(Boolean);
  const meet = ppl.length ? '<h2>Meet the players</h2><div class="grid">' + ppl.map((c) => `<a class="card" href="${esc(c.path)}"><div class="pic">${c.img ? `<img src="${esc(c.img)}" alt="${esc(c.title)}" loading="lazy">` : ""}</div><div class="tx"><b>${esc(c.title)}</b><small>${esc(c.sub)}</small></div></a>`).join("") + "</div>" : "";
  const src = (s.sources || []).filter((x) => /^https:\/\//.test(x.url || "")).map((x) => `<a href="${esc(x.url)}" rel="nofollow noopener" target="_blank">${esc(x.name)}</a>`).join(", ");
  const items = [["News", "/news"], [s.title, path]];
  const body = `<div class="w art"><div class="art-hero"><div>${crumbs(items)}<p class="kick">${esc(s.league || "Football")} · ${esc(day(s.published_on))}</p><h1>${esc(s.title)}</h1><p class="sub">${esc(s.summary)}</p></div>
${img ? `<figure class="photo"><img src="${esc(img)}" alt="" width="500" height="625"><figcaption>Photo of ${esc(ppl[0] ? ppl[0].title : "")}: Wikimedia Commons, see the player's page for the credit</figcaption></figure>` : `<div class="art-badge"><span class="big">${esc((s.league || "News").split(" ").map((w) => w[0]).join("").slice(0, 3))}</span></div>`}</div>
<article class="sheet">${listen}<div class="story">${paras}</div>
${s.fun_fact ? `<p class="lesson"><span>Did you know?</span>${esc(s.fun_fact)}</p>` : ""}
${quiz}${meet}
<ul class="tags">${(s.tags || []).map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
<p class="src">${src ? "Where the facts came from: " + src + ". " : ""}Written in our own words for young readers by the Kickademy team on ${esc(day(s.published_on))}.</p></article></div>`;
  const art = { "@type": "NewsArticle", headline: s.title, description: s.summary, url: SITE + path, datePublished: s.published_at, dateModified: s.published_at, inLanguage: "en",
    author: ORG, publisher: ORG, articleSection: s.league || "Football", keywords: (s.tags || []).join(", "), isAccessibleForFree: true,
    audience: { "@type": "Audience", audienceType: "Children aged 8 to 14 and their families" },
    about: ppl.map((c) => ({ "@type": "Person", name: c.title, url: SITE + c.path })) };
  if (img) art.image = img;
  if (s.audio_seconds) { const t = Math.round(s.audio_seconds); art.audio = { "@type": "AudioObject", contentUrl: SITE + "/audio/daily/" + s.slug + ".mp3", encodingFormat: "audio/mpeg", duration: `PT${Math.floor(t / 60)}M${t % 60}S` }; }
  return frame(path, s.title, s.summary, body, "/news", img || SITE + "/media/news/news-og.jpg", { "@context": "https://schema.org", "@graph": [art, crumbsLd(items)] });
}

// the audio, from the bucket, with byte ranges (phones ask for pieces)
async function audio(request, env, slug) {
  const key = "news-audio/" + slug + ".mp3";
  const obj = await env.VIDEOS.head(key);
  if (!obj) return new Response("not found", { status: 404 });
  const size = obj.size, range = request.headers.get("range");
  const base = { "content-type": "audio/mpeg", "accept-ranges": "bytes", "cache-control": "public, max-age=86400" };
  const m = range && range.match(/^bytes=(\d*)-(\d*)$/);
  if (m && (m[1] || m[2])) {
    const start = m[1] ? Number(m[1]) : Math.max(0, size - Number(m[2])), end = m[1] && m[2] ? Math.min(Number(m[2]), size - 1) : size - 1;
    if (start >= size || start > end) return new Response(null, { status: 416, headers: { ...base, "content-range": `bytes */${size}` } });
    const part = await env.VIDEOS.get(key, { range: { offset: start, length: end - start + 1 } });
    return new Response(part.body, { status: 206, headers: { ...base, "content-range": `bytes ${start}-${end}/${size}`, "content-length": String(end - start + 1) } });
  }
  if (request.method === "HEAD") return new Response(null, { headers: { ...base, "content-length": String(size) } });
  const full = await env.VIDEOS.get(key);
  return new Response(full.body, { headers: { ...base, "content-length": String(size) } });
}

// the writing run sends the audio here with a ticket it got from the database (news_upload_ticket);
// the ticket works once, for that story, for 30 minutes
export async function newsUpload(request, env, url, { rpcPublic }) {
  const m = url.pathname.match(/^\/api\/news\/audio\/([a-z0-9-]{8,90})$/);
  const t = url.searchParams.get("t") || "";
  if (!m || request.method !== "PUT" || !/^[0-9a-f]{48}$/.test(t)) return new Response(JSON.stringify({ error: "bad_request" }), { status: 400 });
  const len = Number(request.headers.get("content-length") || 0);
  if (!len || len > 8 * 1024 * 1024) return new Response(JSON.stringify({ error: "size" }), { status: 413 });
  let ok = false;
  try { ok = await rpcPublic(env, "pr_news_ticket_use", { p_token: t, p_slug: m[1] }); } catch (e) { ok = false; }
  if (ok !== true) return new Response(JSON.stringify({ error: "ticket" }), { status: 403 });
  const bytes = new Uint8Array(await request.arrayBuffer());
  const id3 = bytes[0] === 0x49 && bytes[1] === 0x44 && bytes[2] === 0x33, frame = bytes[0] === 0xff && (bytes[1] & 0xe0) === 0xe0;
  if (!id3 && !frame) return new Response(JSON.stringify({ error: "not_mp3" }), { status: 415 });
  await env.VIDEOS.put("news-audio/" + m[1] + ".mp3", bytes, { httpMetadata: { contentType: "audio/mpeg" } });
  return new Response(JSON.stringify({ ok: true, bytes: bytes.length }), { headers: { "content-type": "application/json" } });
}

async function sitemap(env, rpcPublic) {
  let list = [];
  try { list = (await rpcPublic(env, "pr_news_list", { p_limit: 200 })) || []; } catch (e) {}
  const urls = list.map((s) => `<url><loc>${SITE}/news/${esc(s.slug)}</loc><lastmod>${esc(String(s.published_at).slice(0, 10))}</lastmod></url>`).join("\n");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { "content-type": "application/xml; charset=utf-8", "cache-control": "public, max-age=1800" } });
}

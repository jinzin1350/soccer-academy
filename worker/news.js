// kickademy.ca/news: football results, next games, tables and top scorers for children, in pictures and numbers.
// The numbers come from worker/scores.js; the page is drawn by site/js/scores.js, the same file the app's News tab uses.
// The evergreen pages (/players, /world-cup, /awards) are plain files built by scripts/news_build.py.
import { scoresRoute } from "./scores.js";

const SITE = "https://kickademy.ca";
const ORG = { "@type": "Organization", "@id": SITE + "/#org", name: "Kickademy", url: SITE + "/", logo: SITE + "/icon-512.png" };
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const NAV = [["/news", "News"], ["/news/scores", "Scores"], ["/players", "Players"], ["/world-cup", "World Cup"], ["/awards", "Awards"], ["/play", "Games"]];

export async function newsRoute(request, env, url) {
  const p = url.pathname;
  if (p === "/news/scores") return html(scoresPage(await scoresRoute(env, url)), 300);
  // the written stories are gone: their old addresses lead to the front page
  if (p !== "/news") return Response.redirect(url.origin + "/news" + url.search, 302);
  const [D, idx] = await Promise.all([scoresRoute(env, url), env.ASSETS.fetch(new Request(url.origin + "/news-data/index.json")).then((r) => r.json())]);
  return html(hub(D, idx.items || []), 300);
}

function html(body, maxAge) {
  return new Response(body, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": `public, max-age=${maxAge}, stale-while-revalidate=3600` } });
}

function frame(path, title, desc, body, section, image, ld, type, script) {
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
<link rel="stylesheet" href="/site/news.css?v=6"><link rel="stylesheet" href="/site/scores.css?v=2">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>
</head>
<body>
<a class="skip" href="#main">Skip to the page</a>
<header class="top"><div class="w"><a class="logo" href="/news"><img src="/media/logo.webp" alt="Kickademy" width="173" height="30"></a><nav aria-label="Main">${nav}</nav></div></header>
<main id="main">
${body}
</main>
<footer><div class="w"><a href="/learn">Learn soccer</a><a href="/news">Football scores for kids</a><a href="/players">100+ football players</a><a href="/world-cup">World Cup history</a><a href="/awards/ballon-dor">Ballon d'Or</a><a href="/awards/golden-boot">Golden Boot</a><a href="/play">Free sports games</a><a href="/play/soccer">Free soccer games</a><a href="/play/safety">For parents</a><a href="/">Kickademy for clubs</a>
<p>Football scores and stories for young fans. Made by Kickademy (InfraAI) in Holland Landing, Ontario, Canada.</p></div></footer>
${script}
</body></html>`;
}

const data = (D) => `<script type="application/json" id="scoresData">${JSON.stringify(D).replace(/</g, "\\u003c")}</script>`;
const draw = (js) => `<script src="/site/js/scores.js?v=2"></script><script>var D=JSON.parse(document.getElementById("scoresData").textContent);${js}</script>`;
const page = (path, name) => ({ "@context": "https://schema.org", "@type": "WebPage", url: SITE + path, name, publisher: ORG, inLanguage: "en" });

// the scores: the tables as plain text for search engines and slow phones; site/js/scores.js draws the real thing over them
function scoresPage(D) {
  const plain = Object.values(D.leagues).map((l) => `<h2>${esc(l.n)}</h2><ol>${l.t.map((r) => `<li>${esc((D.teams[r.t] || {}).n)} ${Number(r.p)}</li>`).join("")}</ol>`).join("");
  const body = `<div class="w section ks-page"><h1>Football scores</h1><div id="scores">${plain}</div>${data(D)}</div>`;
  return frame("/news/scores", "Football scores and tables for kids", "Football results, next games, league tables and top scorers from England and Spain, made so simple that any child can follow. Tap a team to hear its name and meet its stars.",
    body, "/news/scores", SITE + "/media/news/news-og.jpg", page("/news/scores", "Football scores and tables for kids"), "website",
    draw('var q=new URLSearchParams(location.search);KickScores(document.getElementById("scores"),D,{lg:q.get("league"),view:q.get("show")==="next"?"next":""})'));
}

// the front page: four doors, then a taste of each part (the app's News tab has the same order)
const DOORS = [["scores", "Scores", "/news/scores", "today", 760, 760], ["players", "Players", "/players", "players", 1080, 673], ["world-cup", "World Cup", "/world-cup", "planet", 820, 742], ["awards", "Awards", "/awards", "awards", 620, 658]];
function hub(D, items) {
  const head = (t, href) => `<div class="kh-head"><h2>${t}</h2><a class="kh-all" href="${href}" aria-label="See all: ${t}">See all</a></div>`;
  const stars = items.filter((i) => i.kind === "player" && i.pic), day = Math.floor((Date.now() - 5 * 36e5) / 864e5), s = stars[(day * 7) % stars.length];
  const cups = items.filter((i) => i.kind === "world-cup" && /^\d{4}$/.test(i.slug));
  const body = `<div class="w section kh ks-page"><h1>Football for kids</h1>
<nav class="kh-doors" aria-label="Parts of the news">${DOORS.map(([k, t, h, a, w, y]) => `<a class="kh-door kh-${k}" href="${h}">${k === "scores" ? '<span class="kh-board" aria-hidden="true"><i>2</i><i>1</i></span>' : `<img src="/media/newsart/${a}.webp" alt="" width="${w}" height="${y}">`}<b>${t}</b></a>`).join("")}</nav>
<section class="kh-part">${head("Scores", "/news/scores")}<div class="kh-row" id="peek"></div></section>
${s ? `<section class="kh-part">${head("Player of the day", "/players")}<a class="kh-star" href="${esc(s.path)}"><img src="${esc(s.pic)}" alt=""><span><b>${esc(s.title)}</b>${esc(s.sub.split(" · ")[0])}</span></a></section>` : ""}
<section class="kh-part">${head("World Cup", "/world-cup")}<div class="kh-row">${cups.slice(0, 10).map((c) => `<a class="kh-cup" href="${esc(c.path)}"><img src="/media/cups/${c.slug}-1.webp" alt="" loading="lazy"><span><b>${c.slug}</b>${esc(c.sub.replace("Winner: ", ""))}</span></a>`).join("")}</div></section>
<section class="kh-part">${head("Awards", "/awards")}<div class="kh-two"><a class="kh-prize" href="/awards/ballon-dor"><img src="/media/newsart/ballon.webp" alt="" width="560" height="565"><b>Ballon d'Or</b></a><a class="kh-prize" href="/awards/golden-boot"><img src="/media/newsart/boot.webp" alt="" width="480" height="546"><b>Golden Boot</b></a></div></section>
${data(D)}</div>`;
  return frame("/news", "Football for kids: scores, players and the World Cup", "Football made simple for kids: the latest scores, a new player to meet every day, every World Cup champion, the Ballon d'Or and the Golden Boot.",
    body, "/news", SITE + "/media/news/news-og.jpg", page("/news", "Football for kids"), "website",
    draw('KickScores.peek(document.getElementById("peek"),D,function(l,v){location.href="/news/scores?league="+l+"&show="+v})'));
}

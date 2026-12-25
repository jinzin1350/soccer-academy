// kickademy.ca/news: football results, next games, tables and top scorers for children, in pictures and numbers.
// The numbers come from worker/scores.js; the page is drawn by site/js/scores.js, the same file the app's News tab uses.
// The evergreen pages (/players, /world-cup, /awards) are plain files built by scripts/news_build.py.
import { scoresRoute } from "./scores.js";

const SITE = "https://kickademy.ca";
const ORG = { "@type": "Organization", "@id": SITE + "/#org", name: "Kickademy", url: SITE + "/", logo: SITE + "/icon-512.png" };
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const NAV = [["/news", "Scores"], ["/players", "Players"], ["/world-cup", "World Cup"], ["/awards", "Awards"], ["/play", "Games"]];

export async function newsRoute(request, env, url) {
  // the written stories are gone: their old addresses lead to the scores
  if (url.pathname !== "/news") return Response.redirect(url.origin + "/news" + url.search, 302);
  return html(hub(await scoresRoute(env, url)), 300);
}

function html(body, maxAge) {
  return new Response(body, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": `public, max-age=${maxAge}, stale-while-revalidate=3600` } });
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
<link rel="stylesheet" href="/site/news.css?v=6"><link rel="stylesheet" href="/site/scores.css?v=1">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>
</head>
<body>
<a class="skip" href="#main">Skip to the scores</a>
<header class="top"><div class="w"><a class="logo" href="/news"><img src="/media/logo.webp" alt="Kickademy" width="173" height="30"></a><nav aria-label="Main">${nav}</nav></div></header>
<main id="main">
${body}
</main>
<footer><div class="w"><a href="/news">Football scores for kids</a><a href="/players">100+ football players</a><a href="/world-cup">World Cup history</a><a href="/awards/ballon-dor">Ballon d'Or</a><a href="/awards/golden-boot">Golden Boot</a><a href="/play">Free soccer games</a><a href="/play/safety">For parents</a><a href="/">Kickademy for clubs</a>
<p>Football scores and stories for young fans. Made by Kickademy (InfraAI) in Holland Landing, Ontario, Canada.</p></div></footer>
<script src="/site/js/scores.js?v=1"></script><script>KickScores(document.getElementById("scores"),JSON.parse(document.getElementById("scoresData").textContent))</script>
</body></html>`;
}

function hub(D) {
  // the tables as plain text for search engines and slow phones; site/js/scores.js draws the real thing over them
  const plain = Object.values(D.leagues).map((l) => `<h2>${esc(l.n)}</h2><ol>${l.t.map((r) => `<li>${esc((D.teams[r.t] || {}).n)} ${Number(r.p)}</li>`).join("")}</ol>`).join("");
  const body = `<div class="w section ks-page"><h1>Football scores</h1><div id="scores">${plain}</div>
<script type="application/json" id="scoresData">${JSON.stringify(D).replace(/</g, "\\u003c")}</script></div>
<div class="w section"><h2>More football</h2><div class="bans">
<a class="ban ban-players" href="/players"><i class="bg"></i><em aria-hidden="true">LEGENDS</em><img src="/media/newsart/players.webp" alt="" width="1080" height="673"><span><b>100+ players</b>The legends and the stars of today</span></a>
<a class="ban ban-planet" href="/world-cup"><i class="bg"></i><img src="/media/newsart/planet.webp" alt="" width="820" height="742"><span><b>World Cup</b>Every champion from 1930 to 2026</span></a>
<a class="ban ban-ballon" href="/awards/ballon-dor"><i class="bg"></i><img src="/media/newsart/ballon.webp" alt="" width="560" height="565"><span><b>Ballon d'Or</b>The golden ball and everyone who won it</span></a>
<a class="ban ban-boot" href="/awards/golden-boot"><i class="bg"></i><img src="/media/newsart/boot.webp" alt="" width="480" height="546"><span><b>Golden Boot</b>The top scorers, year by year</span></a>
</div></div>`;
  const ld = { "@context": "https://schema.org", "@type": "WebPage", url: SITE + "/news", name: "Football scores and tables for kids", publisher: ORG, inLanguage: "en" };
  return frame("/news", "Football scores and tables for kids", "Football results, next games, league tables and top scorers from England and Spain, made so simple that any child can follow. Tap a team to hear its name and meet its stars.", body, "/news", SITE + "/media/news/news-og.jpg", ld, "website");
}

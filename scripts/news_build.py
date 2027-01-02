#!/usr/bin/env python3
"""Builds the football story pages of kickademy.ca from news/content/*.json.

    python3 scripts/news_build.py

Writes, under app/src/main/assets/:
  players.html, players/<slug>.html        the 100 player stories
  world-cup.html, world-cup/<year>.html    the World Cup story and each tournament
  awards.html, awards/<slug>.html          the Ballon d'Or and the Golden Boot
  news-data/index.json                     the cards the app's News tab and the /news page show
and adds every page to sitemap.xml (between the "news pages" markers).
The audio files are in app/src/main/assets/audio/ (made by scripts/news_speak.py) and their
lengths in news/audio-manifest.json. Only the standard library is used.
"""
import html, json, os, re, sys, datetime, urllib.parse

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CONTENT = os.path.join(ROOT, "news", "content")
ASSETS = os.path.join(ROOT, "app", "src", "main", "assets")
SITE = "https://kickademy.ca"
TODAY = os.environ.get("NEWS_BUILD_DATE") or datetime.date.today().isoformat()
CSS_V, JS_V = "6", "2"

def load(p): return json.load(open(p, encoding="utf-8"))
def e(s): return html.escape(str(s if s is not None else ""), quote=True)
PHOTOS = load(os.path.join(CONTENT, "photos.json"))
BYNAME = {v["name"]: v for v in PHOTOS.values() if v and v.get("name")}   # award winners without a page of their own
DUR = load(os.path.join(ROOT, "news", "audio-manifest.json")) if os.path.exists(os.path.join(ROOT, "news", "audio-manifest.json")) else {}
if os.environ.get("NEWS_ALL_AUDIO"):   # previews: a player on every page, for audio still being made
    class _All(dict):
        def __contains__(self, k): return True
        def __missing__(self, k): return 0
    DUR = _All(DUR)

players = {}
for f in sorted(os.listdir(os.path.join(CONTENT, "players"))):
    d = load(os.path.join(CONTENT, "players", f)); players[d["slug"]] = d
cups = {}
for f in sorted(os.listdir(os.path.join(CONTENT, "world-cup"))):
    d = load(os.path.join(CONTENT, "world-cup", f)); cups[d["slug"]] = d
awards = {}
for f in sorted(os.listdir(os.path.join(CONTENT, "awards"))):
    d = load(os.path.join(CONTENT, "awards", f)); awards[d["slug"]] = d
YEARS = sorted(int(k) for k in cups if k != "index")

def nice_date(iso):
    try: d = datetime.date.fromisoformat(iso); return d.strftime("%B %-d, %Y")
    except Exception: return iso or ""
def age(iso):
    try:
        b = datetime.date.fromisoformat(iso); t = datetime.date.fromisoformat(TODAY)
        return t.year - b.year - ((t.month, t.day) < (b.month, b.day))
    except Exception: return None

# ---------------------------------------------------------------- page frame
NAV = [("/news", "News"), ("/news/scores", "Scores"), ("/players", "Players"), ("/world-cup", "World Cup"), ("/awards", "Awards"), ("/play", "Games")]
def page(path, title, desc, body, section, og_image, ld, og_type="article", preload=""):
    nav = "".join('<a href="%s"%s>%s</a>' % (h, ' aria-current="page"' if h == section else "", t) for h, t in NAV)
    url = SITE + path
    return f"""<!doctype html>
<html lang="en-CA">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<script>if(/[?&]embed=1/.test(location.search))document.documentElement.classList.add("embed")</script>
<title>{e(title)}{" | Kickademy" if len(title) < 54 else ""}</title>
<meta name="description" content="{e(desc)}">
<link rel="canonical" href="{url}">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">
<meta property="og:type" content="{og_type}"><meta property="og:site_name" content="Kickademy"><meta property="og:url" content="{url}">
<meta property="og:title" content="{e(title)}"><meta property="og:description" content="{e(desc)}"><meta property="og:image" content="{e(og_image)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0b102e">
<link rel="icon" type="image/png" href="/favicon-64.png"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
{preload}<link rel="preload" as="font" type="font/woff2" href="/game/street-3v3/lilita.woff2" crossorigin>
<link rel="stylesheet" href="/site/news.css?v={CSS_V}">
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")}</script>
</head>
<body>
<a class="skip" href="#main">Skip to the story</a>
<header class="top"><div class="w"><a class="logo" href="/news"><img src="/media/logo.webp" alt="Kickademy" width="173" height="30"></a>
<nav aria-label="Main">{nav}</nav></div></header>
<main id="main">
{body}
</main>
<footer><div class="w"><a href="/learn">Learn soccer</a><a href="/news">Football scores for kids</a><a href="/players">100+ football players</a><a href="/world-cup">World Cup history</a><a href="/awards/ballon-dor">Ballon d'Or</a><a href="/awards/golden-boot">Golden Boot</a><a href="/play">Free sports games</a><a href="/play/soccer">Free soccer games</a><a href="/play/safety">For parents</a><a href="/">Kickademy for clubs</a>
<p>Football stories for young fans, to read or to listen to. Made by Kickademy (InfraAI) in Holland Landing, Ontario, Canada. Player photos come from Wikimedia Commons under the licence shown with each photo.</p></div></footer>
<script src="/site/js/news.js?v={JS_V}" defer></script>
</body></html>
"""

ORG = {"@type": "Organization", "@id": SITE + "/#org", "name": "Kickademy", "url": SITE + "/", "logo": SITE + "/icon-512.png"}
def crumbs_ld(items):
    return {"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": n, "item": SITE + u} for i, (n, u) in enumerate(items)]}
def crumbs_html(items):
    out = []
    for n, u in items[:-1]: out.append('<a href="%s">%s</a>' % (u, e(n)))
    out.append(e(items[-1][0]))
    return '<p class="crumbs">' + "<span>›</span>".join(out) + "</p>"

def listen(key, label="Listen to the story"):
    if key not in DUR: return ""
    return (f'<div class="listen" data-src="/audio/{key}.mp3" data-dur="{DUR[key]}" data-key="{e(key)}">'
            f'<button class="play" type="button" aria-label="Play the story"></button>'
            f'<div class="meta"><b>{e(label)}</b><small></small><div class="bar"><i></i></div></div>'
            f'<button class="speed" type="button" aria-label="Change the reading speed">1x</button></div>')
def audio_ld(key, name):
    if not DUR.get(key): return None
    s = int(round(DUR[key]))
    return {"@type": "AudioObject", "name": name, "contentUrl": SITE + "/audio/" + key + ".mp3", "encodingFormat": "audio/mpeg",
            "duration": "PT%dM%dS" % (s // 60, s % 60), "inLanguage": "en"}
def story_html(paras, pics=None):
    pics = pics or {}   # pictures between the paragraphs: {paragraph number: html}
    return '<div class="story">' + "".join("<p>%s</p>%s" % (e(p), pics.get(i, "")) for i, p in enumerate(paras)) + "</div>"

# a team's shirt, drawn in its colours: for the winners we have no photo of. (body, trim, pattern)
SHIRTS = {"Argentina": ("#7cc4ee", "#ffffff", "s"), "Austria": ("#ffffff", "#c8202c", ""), "Brazil": ("#f8d41c", "#157a3c", ""), "Bulgaria": ("#ffffff", "#157a3c", ""), "Chile": ("#d0202c", "#ffffff", ""),
    "Colombia": ("#f8d41c", "#1c3f94", ""), "Croatia": ("#ffffff", "#d9202e", "c"), "Czech Republic": ("#c8202c", "#1d3f94", ""), "Czechoslovakia": ("#c8202c", "#ffffff", ""), "Denmark": ("#c8202c", "#ffffff", ""),
    "England": ("#ffffff", "#1b2a57", ""), "France": ("#1f3f9e", "#ffffff", ""), "Germany": ("#ffffff", "#111318", ""), "West Germany": ("#ffffff", "#111318", ""), "Hungary": ("#b5202b", "#ffffff", ""), "Italy": ("#1b55c4", "#ffffff", ""),
    "Liberia": ("#c8202c", "#ffffff", "s"), "Netherlands": ("#f36c1c", "#ffffff", ""), "Northern Ireland": ("#12804a", "#ffffff", ""), "Poland": ("#ffffff", "#d0202c", ""), "Portugal": ("#a8172b", "#0f7a45", ""), "Russia": ("#ffffff", "#1d3f94", ""),
    "Scotland": ("#17264f", "#ffffff", ""), "Soviet Union": ("#c8202c", "#ffffff", ""), "Spain": ("#cc1b2b", "#f6c51c", ""), "Sweden": ("#f7d117", "#0b56a4", ""), "Ukraine": ("#f8d41c", "#1c57b8", ""), "Uruguay": ("#6cb8ea", "#101014", ""), "Yugoslavia": ("#1d3f94", "#ffffff", "")}
def shirt(country):
    a, b, k = SHIRTS.get(country, ("#2b3676", "#ffc23a", "")); body = "M36 14 14 25 5 50l17 8 6-10v64h64V48l6 10 17-8-9-25-22-11c-4 9-13 13-24 13s-20-4-24-13z"
    pat = "".join('<path d="M%d 10h9v110h-9z"/>' % x for x in (32, 50, 68, 86)) if k == "s" else "".join('<path d="M%d %dh16v16H%dz"/>' % (28 + 16 * x, 16 + 16 * y, 28 + 16 * x) for x in range(4) for y in range(6) if (x + y) % 2) if k == "c" else ""
    i = "s" + re.sub(r"\W", "", country or "x")
    return ('<svg class="shirt" viewBox="0 0 120 120" aria-hidden="true"><clipPath id="%s"><path d="%s"/></clipPath><path d="%s" fill="%s"/><g clip-path="url(#%s)" fill="%s">%s<path d="M5 50l17 8 3-5-18-8zM115 50l-17 8-3-5 18-8z"/></g><path d="M36 14c4 9 13 13 24 13s20-4 24-13" fill="none" stroke="%s" stroke-width="6"/><path d="%s" fill="none" stroke="#0b102e" stroke-opacity=".28" stroke-width="2.5"/></svg>'
            % (i, body, body, a, i, b, pat, b, body))
full = lambda u: SITE + u if u.startswith("/") else u
SHOWN = {}   # whose photo is on this page, for the credits under it
def credits_html():
    out = "".join("<li><b>%s</b> %s</li>" % (e(n), photo_credit(p)[7:]) for n, p in sorted(SHOWN.items())); SHOWN.clear()
    return '<details class="credits"><summary>Who took these photos?</summary><ul>%s</ul></details>' % out if out else ""
def winner_card(name, slug, country, when, line, note=""):
    known = slug and slug in players; ph = PHOTOS.get(slug) if known else BYNAME.get(name)
    if ph: SHOWN[name] = ph
    pic = ('<img src="%s" alt="%s" loading="lazy" width="500" height="550">' % (e(ph["thumb"]), e(name))) if ph else shirt(country)
    tag, end = ('a href="/players/%s"' % slug, "a") if known else ("div", "div")
    return '<%s class="wcard%s"><span class="pic">%s</span><span class="yr">%s</span><span class="tx"><b>%s</b><small>%s</small><small>%s</small>%s</span></%s>' % (tag, "" if ph else " kit", pic, e(when), e(name), e(country), e(line), note, end)
def winners_grid(cards, tid, label): return ('<input class="find" type="search" placeholder="Find a player, country or club" data-table="%s" aria-label="%s">' % (tid, label) if label else "") + '<div class="wgrid" id="%s">%s</div>' % (tid, "".join(cards))
def fun_html(facts):
    return '<h2>Fun facts</h2><ul class="fun">' + "".join('<li><b>%d</b>%s</li>' % (i + 1, e(f)) for i, f in enumerate(facts)) + "</ul>"
def quiz_html(key, quiz):
    out = ['<h2>Quick quiz</h2><div class="quiz" data-key="%s">' % e(key)]
    for i, q in enumerate(quiz):
        out.append('<fieldset data-a="%d"><legend>%d. %s</legend><div class="opts">%s</div></fieldset>' % (
            int(q["answer"]), i + 1, e(q["q"]), "".join('<button class="opt" type="button">%s</button>' % e(o) for o in q["options"])))
    out.append('<p class="score" aria-live="polite"></p></div>')
    return "".join(out)
def sources_html(sources, photo=None):
    bits = []
    if sources: bits.append("Facts checked with: " + ", ".join(e(s["name"]) for s in sources) + ".")
    if photo: bits.append(photo_credit(photo) + ".")
    bits.append("Story written for young readers by the Kickademy team. Last checked " + nice_date(TODAY) + ".")
    return '<p class="src">' + " ".join(bits) + "</p>"
def photo_credit(p):
    # no links to other sites, anywhere: the credit is plain text, with the licence's address written out
    where = re.sub(r"^https?://(www\.)?|/$|/deed.*$", "", p["license_url"] or "")
    return "Photo: %s, %s%s, from Wikimedia Commons" % (e(p["author"]), e(p["license"]), " (%s)" % e(where) if where else "")
def tags_html(tags): return '<ul class="tags">' + "".join("<li>%s</li>" % e(t) for t in tags) + "</ul>" if tags else ""

TROPHY = ('<svg viewBox="0 0 120 150" aria-hidden="true"><defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#ffe08a"/><stop offset=".5" stop-color="#ffc23a"/><stop offset="1" stop-color="#d98a00"/></linearGradient></defs>'
          '<path fill="url(#g)" d="M30 10h60v28c0 22-12 38-30 42-18-4-30-20-30-42z"/><path fill="none" stroke="#ffc23a" stroke-width="7" d="M30 20H14c0 16 8 26 20 28M90 20h16c0 16-8 26-20 28"/>'
          '<path fill="url(#g)" d="M53 80h14v26H53z"/><path fill="#1fb6c4" d="M34 106h52l6 18H28z"/><path fill="#1449b8" d="M24 124h72v16H24z"/></svg>')
BALL = ('<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54" fill="#ffc23a"/><path fill="#0b102e" d="M60 34l20 14-8 24H48l-8-24z"/>'
        '<path fill="none" stroke="#0b102e" stroke-width="5" d="M60 34V8M80 48l24-8M72 72l14 22M48 72L34 94M40 48l-24-8"/></svg>')

def player_card(p, href=None):
    ph = PHOTOS.get(p["slug"])
    pic = ('<img src="%s" alt="%s" loading="lazy" width="500" height="550">' % (e(ph["thumb"]), e(p["name"]))) if ph else '<span class="big">%s</span>' % e(initials(p["name"]))
    sub = p.get("current_club") or ("Legend · " + p["country"])
    return ('<a class="card" href="%s" data-kind="%s" data-pos="%s"><div class="pic">%s</div><div class="tx"><b>%s</b><small>%s · %s</small></div></a>'
            % (href or "/players/" + p["slug"], e(p["status"]), e(p["position"]), pic, e(p["name"]), e(p["country"]), e(sub)))
def initials(n): return "".join(w[0] for w in n.split()[:2]).upper()

written = []
def write(rel, text):
    path = os.path.join(ASSETS, rel); os.makedirs(os.path.dirname(path), exist_ok=True)
    open(path, "w", encoding="utf-8").write(text); written.append(rel)

# ---------------------------------------------------------------- players
CUPPICS = load(os.path.join(CONTENT, "cup-photos.json"))
def strip_html(pics, label, head="Photos"):   # real photos, side by side, each with its credit
    if not pics: return ""
    figs = "".join('<figure><img src="%s" alt="%s" loading="lazy" width="%d" height="%d"><figcaption>%s <small>%s</small></figcaption></figure>' % (e(m["src"]), e(m["text"]), m["w"], m["h"], e(m["text"]), photo_credit(m)) for m in pics)
    return '<h2>%s</h2><div class="pstrip" tabindex="0" role="group" aria-label="%s">%s</div>' % (e(head), e(label), figs)
def player_page(p):
    slug = p["slug"]; key = "players/" + slug; ph = PHOTOS.get(slug); path = "/players/" + slug
    a = age(p.get("born"))
    kick = " · ".join(x for x in [p["country"], p["position"], p.get("current_club") or "Legend"] if x)
    sub = p["title"].split(":", 1)[1].strip() if ":" in p["title"] else p["description"]
    hero_pic = ('<figure class="photo"><img src="%s" alt="%s" width="500" height="625" fetchpriority="high"><figcaption>%s</figcaption></figure>'
                % (e(ph["thumb"]), e(p["name"]), photo_credit(ph))) if ph else '<div class="art-badge"><span class="big">%s</span></div>' % e(initials(p["name"]))
    clubs = "".join("<li>%s%s</li>" % (e(c["name"]), " <span>%s</span>" % e(c["years"].replace("-", "–")) if c["years"] else "") for c in p.get("clubs", []))
    honours = "".join("<li>%s</li>" % e(h) for h in p.get("honours", []))
    born = nice_date(p.get("born")) + ((" (age %d)" % a) if a is not None and p["status"] == "current" else "")
    dl = "".join("<dt>%s</dt><dd>%s</dd>" % (k, e(v)) for k, v in [("Nickname", p.get("nickname")), ("Born", born), ("Birthplace", p.get("birthplace")),
                 ("Country", p["country"]), ("Position", p["position"]), ("Club now", p.get("current_club"))] if v)
    rel = [players[s] for s in p.get("related", []) if s in players]
    more = strip_html((ph or {}).get("more", []), "Photos of " + p["name"])
    crumbs = [("News", "/news"), ("Players", "/players"), (p["name"], path)]
    body = f"""<div class="w art">
<div class="art-hero"><div>{crumbs_html(crumbs)}<p class="kick">{e(kick)}</p><h1>{e(p["name"])}</h1><p class="sub">{e(sub)}</p></div>{hero_pic}</div>
<article class="sheet"><div class="cols"><div>
{listen(key, "Listen to " + p["name"] + "'s story")}
{story_html(p["story"])}
<p class="lesson"><span>What we can learn</span>{e(p.get("lesson", ""))}</p>
{more}{fun_html(p["fun_facts"])}
{quiz_html(key, p["quiz"])}
{('<h2>More players to meet</h2><div class="grid">' + "".join(player_card(r) for r in rel) + "</div>") if rel else ""}
{tags_html(p.get("tags"))}
{sources_html(p.get("sources"), ph)}
</div><aside>
<div class="facts"><h3>Player card</h3><dl>{dl}</dl></div>
<div class="facts"><h3>Clubs</h3><ul>{clubs}</ul></div>
<div class="facts honours"><h3>Biggest honours</h3><ul>{honours}</ul></div>
</aside></div></article></div>"""
    person = {"@type": "Person", "@id": SITE + path + "#person", "name": p["name"], "birthDate": p.get("born"), "nationality": {"@type": "Country", "name": p["country"]},
              "jobTitle": "Professional footballer" if p["status"] == "current" else "Former professional footballer", "description": p["description"],
              **({"sameAs": ["https://en.wikipedia.org/wiki/" + urllib.parse.quote(p["wikipedia"])]} if p.get("wikipedia") else {})}
    if p.get("birthplace"): person["birthPlace"] = {"@type": "Place", "name": p["birthplace"]}
    if p.get("nickname"): person["alternateName"] = p["nickname"]
    if p.get("current_club"): person["memberOf"] = {"@type": "SportsTeam", "name": p["current_club"], "sport": "Association football"}
    if ph: person["image"] = full(ph["thumb"])
    art = {"@type": "Article", "@id": SITE + path + "#article", "headline": p["title"], "description": p["description"], "url": SITE + path,
           "inLanguage": "en", "datePublished": "2026-12-24", "dateModified": TODAY, "author": ORG, "publisher": ORG, "about": {"@id": person["@id"]},
           "keywords": ", ".join(p.get("tags", [])), "audience": {"@type": "Audience", "audienceType": "Children aged 8 to 14 and their families"},
           "isAccessibleForFree": True, "articleSection": "Football players"}
    if ph: art["image"] = full(ph["thumb"])
    au = audio_ld(key, p["name"] + "'s story")
    if au: art["audio"] = au
    ld = {"@context": "https://schema.org", "@graph": [art, person, crumbs_ld(crumbs)]}
    og = full(ph["thumb"]) if ph else SITE + "/media/news/players-og.jpg"
    pre = ('<link rel="preload" as="image" href="%s">\n' % e(ph["thumb"])) if ph else ""
    write("players/%s.html" % slug, page(path, p["title"], p["description"], body, "/players", og, ld, preload=pre))

def players_index():
    order = sorted(players.values(), key=lambda p: (p["status"] != "current", p["name"]))
    chips = "".join('<button type="button" data-f="%s" aria-pressed="%s">%s</button>' % (f, "true" if f == "all" else "false", t)
                    for f, t in [("all", "All"), ("current", "Stars today"), ("legend", "Legends"), ("Forward", "Forwards"), ("Midfielder", "Midfielders"), ("Defender", "Defenders"), ("Goalkeeper", "Goalkeepers")])
    title = "%d football players every young fan should know" % len(players)
    desc = "Meet more than 100 of the world's best football players, from Pelé and Maradona to Messi, Mbappé and Lamine Yamal. Short life stories for kids, to read or listen to."
    body = f"""<section class="hub"><div class="w">{crumbs_html([("News", "/news"), ("Players", "/players")])}<span class="kick">Legends and stars</span><h1>{len(players)} players to know</h1>
<p class="lede">The life stories of the legends and the stars of today: where they grew up, the clubs they played for and what made them great. Every story can be read or heard.</p><img class="hub-art" src="/media/newsart/players.webp" alt="" width="1080" height="673"></div></section>
<div class="w section"><div class="chips" data-filter>{chips}</div><div class="grid">{"".join(player_card(p) for p in order)}</div></div>"""
    ld = {"@context": "https://schema.org", "@graph": [{"@type": "CollectionPage", "url": SITE + "/players", "name": title, "description": desc, "publisher": ORG, "dateModified": TODAY,
          "mainEntity": {"@type": "ItemList", "numberOfItems": len(order), "itemListElement": [{"@type": "ListItem", "position": i + 1, "url": SITE + "/players/" + p["slug"], "name": p["name"]} for i, p in enumerate(order)]}},
          crumbs_ld([("News", "/news"), ("Players", "/players")])]}
    write("players.html", page("/players", title, desc, body, "/players", SITE + "/media/news/players-og.jpg", ld, og_type="website"))

# ---------------------------------------------------------------- World Cup
def cup_card(c):
    return ('<a class="card" href="/world-cup/%s"><div class="pic" style="aspect-ratio:16/10"><img src="/media/cups/%s-1.webp" alt="" loading="lazy" width="960" height="600"><span class="cy">%s</span></div><div class="tx"><b>%s</b><small>Winner: %s · Host: %s</small></div></a>'
            % (c["slug"], c["year"], c["year"], e(c["host"]), e(c["winner"]), e(c["host"])))
def cup_pics(c):
    y = c["year"]; w, r = c["winner"], c["runner_up"]; score = (c.get("final_score") or "").split(" (")[0]; town = (c.get("final_venue") or "").split(",")[-1].strip()
    m = re.match(r"^([^(,]+) \(([^)]+)\), (\d+) goals", c.get("top_scorer") or ""); top = "The shirt of %s, the team of top scorer %s, who scored %s goals." % (m.group(2), m.group(1).strip(), m.group(3)) if m else "A star of the tournament celebrates."
    ball = "In those days the ball was made of leather, and it got heavy in the rain." if y <= 1966 else "The black and white ball, ready for a free kick." if y < 1998 else "The ball is ready. Who dares to shoot?"
    cap = ["%s with the cup, champions of %d." % (w, y), "The final: %s against %s. It ended %s." % (w, r, score), "%s go for goal." % w, "Up they go! %s and %s fight for a high ball." % (r, w), "What a save! Every World Cup has a hero in gloves.",
           "Goal! %s celebrate." % w, "Two captains, one ball, one cup. The final is about to begin.", top, ball, "The cup is waiting. Only one team can take it home."]
    if y == 1950: cap[1] = "The last game: Uruguay against Brazil. It ended 2-1."; cap[6] = "Two captains, one ball. This game will decide who is champion."
    return [('/media/cups/%d-%d.webp' % (y, i + 1), t) for i, t in enumerate(cap)]
def fig(p, lazy=True): return '<figure class="cupic"><img src="%s" alt="%s" width="960" height="600"%s><figcaption>%s</figcaption></figure>' % (p[0], e(p[1]), ' loading="lazy"' if lazy else "", e(p[1]))
def cup_page(c):
    y = c["year"]; key = "world-cup/%d" % y; path = "/world-cup/%d" % y
    i = YEARS.index(y); prev = cups[str(YEARS[i - 1])] if i else None; nxt = cups[str(YEARS[i + 1])] if i + 1 < len(YEARS) else None
    rows = [("Host", c["host"]), ("Teams", c.get("teams")), ("Champion", c["winner"]), ("Runner-up", c["runner_up"]), ("Final", c.get("final_score")),
            ("Final played at", c.get("final_venue")), ("Final date", nice_date(c.get("final_date"))), ("Third place", c.get("third")),
            ("Top scorer", c.get("top_scorer")), ("Best player", c.get("best_player"))]
    dl = "".join("<dt>%s</dt><dd>%s</dd>" % (k, e(v)) for k, v in rows if v)
    note = '<p class="aside" style="margin-top:12px;font-size:14px;color:var(--muted)">%s</p>' % e(c["note"]) if c.get("note") else ""
    rel = [players[s] for s in c.get("related_players", []) if s in players]
    crumbs = [("News", "/news"), ("World Cup", "/world-cup"), (str(y), path)]
    pn = '<div class="pn">%s%s</div>' % (('<a href="/world-cup/%s">← %s, %s</a>' % (prev["slug"], prev["year"], e(prev["host"]))) if prev else "<span></span>",
                                         ('<a href="/world-cup/%s">%s, %s →</a>' % (nxt["slug"], nxt["year"], e(nxt["host"]))) if nxt else "")
    sub = c["title"].split(":", 1)[1].strip() if ":" in c["title"] else ""
    pics = cup_pics(c); n = len(c["story"]); inside = {0: fig(pics[6]), max(1, n // 2): fig(pics[1]), n - 2: fig(pics[5])}
    body = f"""<div class="w art">
<div class="art-hero"><div>{crumbs_html(crumbs)}<p class="kick">FIFA World Cup · {e(c["host"])}</p><h1>The {y} World Cup</h1><p class="sub">{e(sub)}</p></div><div class="cup-hero"><img src="{pics[0][0]}" alt="{e(pics[0][1])}" width="960" height="600" fetchpriority="high"><span>{y}</span></div></div>
<article class="sheet"><div class="cols"><div>
{listen(key, "Listen to the story of " + str(y))}
{story_html(c["story"], inside)}
{strip_html(CUPPICS.get(str(y)), "Real photos of the %s World Cup" % y, "Real photos")}<h2>{y} in drawings</h2><div class="cupics">{"".join(fig(pics[k]) for k in (2, 3, 4, 7, 8, 9))}</div><p class="aside picnote">Pictures by Kickademy, in the colours the teams wore. The players in them are made up.</p>
{fun_html(c["fun_facts"])}
{quiz_html(key, c["quiz"])}
{('<h2>Stars of this World Cup</h2><div class="grid">' + "".join(player_card(r) for r in rel) + "</div>") if rel else ""}
{pn}
{tags_html(c.get("tags"))}
{sources_html(c.get("sources"))}
</div><aside><div class="facts"><h3>{y} in numbers</h3><dl>{dl}</dl>{note}</div></aside></div></article></div>"""
    ev = {"@type": "SportsEvent", "name": "%d FIFA World Cup" % y, "sport": "Association football", "location": {"@type": "Place", "name": c["host"]},
          "eventStatus": "https://schema.org/EventScheduled", "description": c["description"]}
    if c.get("final_date"): ev["endDate"] = c["final_date"]
    art = {"@type": "Article", "headline": c["title"], "description": c["description"], "url": SITE + path, "inLanguage": "en", "datePublished": "2026-12-24",
           "dateModified": TODAY, "author": ORG, "publisher": ORG, "about": ev, "keywords": ", ".join(c.get("tags", [])), "articleSection": "World Cup history",
           "image": SITE + "/media/news/world-cup-%d.jpg" % y}
    au = audio_ld(key, "The %d World Cup" % y)
    if au: art["audio"] = au
    write("world-cup/%d.html" % y, page(path, c["title"], c["description"], body, "/world-cup", SITE + "/media/news/world-cup-%d.jpg" % y,
          {"@context": "https://schema.org", "@graph": [art, crumbs_ld(crumbs)]}))

def cup_index():
    c = cups["index"]; key = "world-cup/index"
    wc = "".join("<tr><td><b>%s</b>%s</td><td>%d</td><td>%s</td></tr>" % (e(w["team"]), (' <small style="color:var(--muted)">(%s)</small>' % e(w["note"])) if w.get("note") else "",
                 w["titles"], ", ".join('<a href="/world-cup/%d">%d</a>' % (y, y) for y in w["years"])) for w in c["winners_count"])
    cards = "".join(cup_card(cups[str(y)]) for y in reversed(YEARS))
    crumbs = [("News", "/news"), ("World Cup", "/world-cup")]
    body = f"""<section class="hub"><div class="w">{crumbs_html(crumbs)}<span class="kick">From 1930 to 2026</span><h1>The story of the World Cup</h1><p class="lede">{e(c["description"])}</p><img class="hub-art" src="/media/newsart/planet.webp" alt="" width="820" height="742"></div></section>
<div class="w art"><article class="sheet"><div class="cols"><div>
{listen(key, "Listen to the story of the World Cup")}
{story_html(c["story"])}
<h2>Every champion</h2><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Country</th><th>Titles</th><th>Years</th></tr></thead><tbody>{wc}</tbody></table></div>
{fun_html(c["fun_facts"][:3])}
{quiz_html(key, c["quiz"])}
{sources_html(c.get("sources"))}
</div><aside><div class="art-badge" style="aspect-ratio:1">{TROPHY}</div></aside></div></article>
<div class="section"><h2>Every World Cup</h2><div class="grid">{cards}</div></div></div>"""
    art = {"@type": "Article", "headline": c["title"], "description": c["description"], "url": SITE + "/world-cup", "inLanguage": "en", "datePublished": "2026-12-24",
           "dateModified": TODAY, "author": ORG, "publisher": ORG, "image": SITE + "/media/news/world-cup-og.jpg", "articleSection": "World Cup history"}
    au = audio_ld(key, "The story of the World Cup")
    if au: art["audio"] = au
    lst = {"@type": "ItemList", "name": "Every FIFA World Cup", "itemListElement": [{"@type": "ListItem", "position": i + 1, "url": SITE + "/world-cup/%d" % y, "name": "%d World Cup" % y} for i, y in enumerate(YEARS)]}
    write("world-cup.html", page("/world-cup", c["title"], c["description"], body, "/world-cup", SITE + "/media/news/world-cup-og.jpg",
          {"@context": "https://schema.org", "@graph": [art, lst, crumbs_ld(crumbs)]}))

# ---------------------------------------------------------------- awards
def pl(name, slug): return ('<a href="/players/%s">%s</a>' % (slug, e(name))) if slug and slug in players else e(name or "")
def award_page(a):
    slug = a["slug"]; key = "awards/" + slug; path = "/awards/" + slug
    crumbs = [("News", "/news"), ("Awards", "/awards"), (a["name"].split(" (")[0], path)]
    tables = ""
    if slug == "ballon-dor":
        cards = [winner_card(w["winner"], w.get("slug"), w.get("country"), w["year"], w.get("club") or "") if w.get("winner") else '<div class="wcard none"><span class="yr">%d</span><span class="tx"><b>No winner</b><small>%s</small></span></div>' % (w["year"], e(w.get("note", "Not awarded"))) for w in reversed(a["winners"])]
        tables = "<h2>Every winner</h2>" + winners_grid(cards, "t1", "Find a winner")
    if slug == "golden-boot":
        un = ' <small>Not official</small>'
        c1 = [winner_card(w["winner"], w.get("slug"), w.get("country"), w["season"], "%s goals, %s" % (w.get("goals"), w.get("club")), "" if w.get("official", True) else un) for w in reversed(a["winners"])]
        c2 = [winner_card(w["winner"], w.get("slug"), w.get("country"), w["year"], "%s goals" % w.get("goals")) for w in reversed(a["world_cup_winners"])]
        tables = "<h2>World Cup Golden Boot winners</h2>" + winners_grid(c2, "t2", "") + "<h2>European Golden Shoe winners</h2>" + winners_grid(c1, "t1", "Find a Golden Shoe winner")
    records = ('<div class="facts honours"><h3>Records</h3><ul>' + "".join("<li>%s</li>" % e(r) for r in a.get("records", [])) + "</ul></div>") if a.get("records") else ""
    badge = BALL if slug == "ballon-dor" else TROPHY
    other = '<div class="tiles" style="margin-top:30px">' + "".join('<a class="tile %s" href="/awards/%s"><b>%s</b><span>%s</span></a>' % (t, s, n, d) for t, s, n, d in
             [("t1", "ballon-dor", "Ballon d'Or", "The golden ball for the best player in the world."), ("t2", "golden-boot", "Golden Boot", "The prize for scoring the most goals.")] if s != slug) + "</div>"
    sub = a["title"].split(":", 1)[1].strip() if ":" in a["title"] else ""
    body = f"""<div class="w art">
<div class="art-hero"><div>{crumbs_html(crumbs)}<p class="kick">Football's big awards</p><h1>{e(a["name"].split(" (")[0])}</h1><p class="sub">{e(sub)}</p></div><div class="art-badge">{badge}</div></div>
<article class="sheet"><div class="cols"><div>
{listen(key)}
{story_html(a["story"])}
{tables}
{credits_html()}
{fun_html(a["fun_facts"])}
{quiz_html(key, a["quiz"])}
{other}
{tags_html(a.get("tags"))}
{sources_html(a.get("sources"))}
</div><aside>{records}</aside></div></article></div>"""
    art = {"@type": "Article", "headline": a["title"], "description": a["description"], "url": SITE + path, "inLanguage": "en", "datePublished": "2026-12-24",
           "dateModified": TODAY, "author": ORG, "publisher": ORG, "image": SITE + "/media/news/%s-og.jpg" % slug, "articleSection": "Football awards", "keywords": ", ".join(a.get("tags", []))}
    au = audio_ld(key, a["name"])
    if au: art["audio"] = au
    write("awards/%s.html" % slug, page(path, a["title"], a["description"], body, "/awards", SITE + "/media/news/%s-og.jpg" % slug,
          {"@context": "https://schema.org", "@graph": [art, crumbs_ld(crumbs)]}))

def awards_index():
    a = awards["index"]; key = "awards/index"; crumbs = [("News", "/news"), ("Awards", "/awards")]
    tiles = ('<div class="tiles">' + '<a class="tile t1" href="/awards/ballon-dor"><b>Ballon d\'Or</b><span>Every winner since 1956, and how the golden ball is chosen.</span></a>'
             '<a class="tile t2" href="/awards/golden-boot"><b>Golden Boot</b><span>Europe\'s top scorers since 1968 and every World Cup top scorer.</span></a>'
             '<a class="tile t3" href="/world-cup"><b>World Cup</b><span>Every tournament from 1930 to 2026.</span></a></div>')
    body = f"""<section class="hub"><div class="w">{crumbs_html(crumbs)}<span class="kick">Golden balls and golden boots</span><h1>Football's big awards</h1><p class="lede">{e(a["description"])}</p><img class="hub-art" src="/media/newsart/awards.webp" alt="" width="620" height="658"></div></section>
<div class="w section">{tiles}</div>
<div class="w art"><article class="sheet">{listen(key)}{story_html(a["story"])}{fun_html(a["fun_facts"])}{quiz_html(key, a["quiz"])}{sources_html(a.get("sources"))}</article></div>"""
    art = {"@type": "Article", "headline": a["title"], "description": a["description"], "url": SITE + "/awards", "inLanguage": "en", "datePublished": "2026-12-24",
           "dateModified": TODAY, "author": ORG, "publisher": ORG, "image": SITE + "/media/news/awards-og.jpg", "articleSection": "Football awards"}
    au = audio_ld(key, a["name"])
    if au: art["audio"] = au
    write("awards.html", page("/awards", a["title"], a["description"], body, "/awards", SITE + "/media/news/awards-og.jpg",
          {"@context": "https://schema.org", "@graph": [art, crumbs_ld(crumbs)]}))

# ---------------------------------------------------------------- the app's list and the sitemap
def app_index():
    items = []
    for p in sorted(players.values(), key=lambda p: (p["status"] != "current", p["name"])):
        ph = PHOTOS.get(p["slug"])
        items.append({"kind": "player", "status": p["status"], "slug": p["slug"], "title": p["name"], "sub": "%s · %s" % (p["country"], p.get("current_club") or "Legend"),
                      "path": "/players/" + p["slug"], "img": full(ph["thumb"]) if ph else None, "pic": next((m["src"] for m in (ph or {}).get("more", []) if m["h"] > m["w"] * 1.1), None), "audio": DUR.get("players/" + p["slug"])})
    for y in reversed(YEARS):
        c = cups[str(y)]
        items.append({"kind": "world-cup", "slug": str(y), "title": "%d · %s" % (y, c["host"]), "sub": "Winner: " + c["winner"], "path": "/world-cup/%d" % y, "img": None, "audio": DUR.get("world-cup/%d" % y)})
    items.insert(100, {"kind": "world-cup", "slug": "index", "title": "The story of the World Cup", "sub": "How it began, and every champion", "path": "/world-cup", "img": None, "audio": DUR.get("world-cup/index")})
    for s, n, sub in [("ballon-dor", "Ballon d'Or", "Every winner since 1956"), ("golden-boot", "Golden Boot", "The top scorers"), ("index", "Football's big awards", "All the prizes, explained")]:
        items.append({"kind": "awards", "slug": s, "title": n, "sub": sub, "path": "/awards" + ("" if s == "index" else "/" + s), "img": None, "audio": DUR.get("awards/" + s)})
    os.makedirs(os.path.join(ASSETS, "news-data"), exist_ok=True)
    json.dump({"built": TODAY, "items": items}, open(os.path.join(ASSETS, "news-data", "index.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    written.append("news-data/index.json")

def sitemap():
    path = os.path.join(ASSETS, "sitemap.xml"); xml = open(path, encoding="utf-8").read()
    urls = ['<url><loc>%s/news</loc><changefreq>daily</changefreq><priority>0.9</priority></url>' % SITE,
            '<url><loc>%s/players</loc><lastmod>%s</lastmod><priority>0.8</priority></url>' % (SITE, TODAY)]
    for p in sorted(players):
        ph = PHOTOS.get(p)
        img = '<image:image><image:loc>%s</image:loc></image:image>' % e(full(ph["thumb"])) if ph else ""
        urls.append('<url><loc>%s/players/%s</loc><lastmod>%s</lastmod><priority>0.7</priority>%s</url>' % (SITE, p, TODAY, img))
    urls.append('<url><loc>%s/world-cup</loc><lastmod>%s</lastmod><priority>0.8</priority></url>' % (SITE, TODAY))
    urls += ['<url><loc>%s/world-cup/%d</loc><lastmod>%s</lastmod><priority>0.6</priority></url>' % (SITE, y, TODAY) for y in YEARS]
    urls.append('<url><loc>%s/awards</loc><lastmod>%s</lastmod><priority>0.7</priority></url>' % (SITE, TODAY))
    urls += ['<url><loc>%s/awards/%s</loc><lastmod>%s</lastmod><priority>0.7</priority></url>' % (SITE, s, TODAY) for s in ("ballon-dor", "golden-boot")]
    block = "<!-- news pages (scripts/news_build.py) -->\n" + "\n".join(urls) + "\n<!-- /news pages -->\n"
    if "<!-- news pages" in xml: xml = re.sub(r"<!-- news pages.*?<!-- /news pages -->\n", lambda m: block, xml, flags=re.S)
    else: xml = xml.replace("</urlset>", block + "</urlset>")
    open(path, "w", encoding="utf-8").write(xml)

if __name__ == "__main__":
    for p in players.values(): player_page(p)
    players_index()
    for y in YEARS: cup_page(cups[str(y)])
    cup_index()
    for s in ("ballon-dor", "golden-boot"): award_page(awards[s])
    awards_index()
    app_index(); sitemap()
    import hoops_news, sport_news; hoops_news.build(sys.modules[__name__])   # the basketball stories, then the other sports
    for x in sport_news.SPORTS: sport_news.build(sys.modules[__name__], x)
    print("wrote", len(written), "files; audio for", sum(1 for k in DUR), "stories")

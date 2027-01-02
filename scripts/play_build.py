"""Builds the free games part of kickademy.ca: /play, a page per sport, a page per game and three guides,
with their pictures, structured data, links, sitemap lines and the games part of llms.txt.
Words: play_copy.py (games) and this file (sports, guides). Level names: play_levels.json.
Run from the repository: python3 scripts/play_build.py [--pictures <folder with <game>-1.jpg and <game>-2.jpg>]"""
import html, json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); A = os.path.join(HERE, "..", "app/src/main/assets"); sys.path.insert(0, HERE)
from play_copy import GAMES as COPY
LEVELS = json.load(open(os.path.join(HERE, "play_levels.json"), encoding="utf-8"))
SITE, DAY, V = "https://kickademy.ca", "2027-01-02", 1
esc = lambda s: html.escape(s, quote=True)
rd = lambda p: open(os.path.join(A, p), encoding="utf-8").read()
def wr(p, s):
    os.makedirs(os.path.dirname(os.path.join(A, p)) or A, exist_ok=True); open(os.path.join(A, p), "w", encoding="utf-8").write(s)

# ------------------------------------------------------------------ the sports
# the six first games keep their own pages (written by hand before this file); here only what the lists need
FIRST = {"pitch-crew": ("Pitch Crew", "Run around a 3D Toronto with the ball, win missions and build your crew.", "An adventure with 33 missions and 12 captains to beat"),
 "street-3v3": ("Street 3v3", "Three against three on a street court under the lights.", "Passing, moving and shooting low"),
 "stadium-league": ("Stadium League", "Your own club: pick the team, sign players, climb three divisions.", "Eleven-a-side matches and running a club"),
 "penalty-duel": ("Penalty Duel", "Shoot, then dive and save. Five each.", "Penalties, as shooter and as goalkeeper"),
 "road-to-glory": ("Road to Glory", "Bend it over the wall. 100 levels in ten places.", "Bending free kicks over and around a wall"),
 "keep-ball": ("Keep Ball", "What would you do? 54 soccer moments, four choices each.", "Decisions with the ball: soccer IQ")}
SP = {
"soccer": dict(n="Soccer", h="Free 3D soccer games for kids", t="Free 3D soccer games for kids: 9 to play in the browser | Kickademy", club="/soccer", clubn="soccer", hero="stadium-league", games="pitch-crew stadium-league street-3v3 road-to-glory penalty-duel draw-the-play dream-draft skill-runner keep-ball".split(),
  d="Nine free 3D soccer games for kids: full matches, street 3v3, free kicks, penalties and tactics. No download, no ads, no sign-up. Works on Chromebook, iPad and phone.",
  a="Kickademy has nine free 3D soccer games for kids that run in the browser. They cover full eleven-a-side matches, street soccer, free kicks, penalties, tactics you draw with a finger and quick decisions. Nothing is downloaded, there are no ads and no sign-up.",
  start=[("stadium-league","if you want real matches in a big stadium"),("pitch-crew","if you like to explore and do missions"),("penalty-duel","if you only have three minutes")],
  q=[("Which free soccer game is best for a child who has never played?","Penalty Duel is the easiest to understand, and Street 3v3 on easy comes next. Keep Ball is slower and explains what to do with the ball."),("Is there a free soccer game that teaches tactics?","Two of ours do. In Draw the Play you draw passes and runs, and in Keep Ball you choose between four moves and see what each one leads to."),("Do the soccer games have real clubs or players?","No. All teams and players are invented. Real players have their own stories for kids on our players pages.")],
  more=[("/learn","Learn soccer: ten free lessons"),("/players","Stories of 100+ football players"),("/world-cup","World Cup history for kids"),("/news","Football scores for kids")]),
"basketball": dict(n="Basketball", h="Free 3D basketball games for kids", t="Free basketball games for kids: shooting, dribbling, 3x3 | Kickademy", club="/basketball", clubn="basketball", hero="hoops-3x3", games="hoops-3x3 hoops-shot hoops-dribble hoops-cross hoops-layup hoops-spots hoops-pass hoops-defense hoops-rebound hoops-eye".split(),
  d="Ten free 3D basketball games for kids: 3x3 matches, a shooting contest, and games that teach dribbling, lay-ups, passing and defence. In the browser, no download, no ads.",
  a="Kickademy has ten free 3D basketball games for kids that run in the browser. One is a full 3x3 game, and the others each teach one skill from zero: shooting, dribbling, the crossover, lay-ups, passing, defence and rebounds. Each game has 50 levels.",
  start=[("hoops-shot","if you are new to basketball"),("hoops-3x3","if you want a real game at once"),("hoops-spots","if you like contests against the clock")],
  q=[("What is the best order for a beginner?","Basketball Shooting School, Dribble School, Lay-up Lane, Pass Master, and then Court Kings 3x3, where you use all of it."),("Are there free basketball games without ads for school?","Ours have no ads, no sign-up and nothing to buy, and they open in a normal browser. Whether a school network allows the site is up to the school."),("Which game teaches defence?","Lockdown. You slide your feet, watch the hips and steal only when it is safe.")],
  more=[("/basketball/stories","Basketball stories for kids"),("/play/learn-the-rules","Games that teach the rules of a sport")]),
"karate": dict(n="Karate", h="Free 3D karate games for kids", t="Free karate games for kids: learn moves, no blood | Kickademy", club="/karate", clubn="karate", hero="karate-clash", games="karate-tower karate-city karate-clash karate-combo karate-robots karate-team karate-giants karate-rules karate-strikes karate-kicks karate-blocks karate-kata karate-onestep karate-spar karate-cup karate-boards karate-eye".split(),
  d="Seventeen free 3D karate games for kids: learn strikes, kicks, blocks and the kata Heian Shodan, or play fighting games without blood. In the browser, no download, no ads.",
  a="Kickademy has seventeen free 3D karate games for kids that run in the browser. Ten of them teach real karate from zero: rules, strikes, kicks, blocks, the form Heian Shodan and matches on points. Seven are cartoon fighting games without blood or injuries.",
  start=[("karate-rules","if you have never been in a dojo"),("karate-kicks","if you want to learn real moves"),("karate-tower","if you want an adventure with magic")],
  q=[("Are there fighting games for kids without blood?","Yes, these. A hit costs energy, and who has none left sits down and breathes. Fighters bow before and after a match."),("Can a child learn karate from a game?","They can learn names, order, timing and rules. Balance, power and safety come from a teacher in a dojo. Our games are good practice between two classes."),("Which style of karate is it?","The form in Kata Road is Heian Shodan from Shotokan. Strikes, kicks and blocks are the basic ones most styles share."),("Can two kids play together?","Yes, in Dojo Clash, on one phone, tablet or computer.")],
  more=[("/karate/stories","Karate stories for kids"),("/play/learn-the-rules","Games that teach the rules of a sport")]),
"hockey": dict(n="Hockey", h="Free 3D hockey games for kids", t="Free 3D hockey games for kids, no body checking | Kickademy", club="/hockey", clubn="hockey", hero="ice-cup", games="ice-cup ice-rules ice-skate ice-handle ice-pass ice-shot ice-deke ice-goalie ice-defend ice-eye".split(),
  d="Ten free 3D ice hockey games for kids: 3 on 3 matches, breakaways, goalie saves, and games that teach skating, passing, offside and icing. In the browser, no download, no ads.",
  a="Kickademy has ten free 3D ice hockey games for kids that run in the browser. You can play three-on-three matches, take breakaways or stand in goal, and learn skating, puck control, passing, shooting and the rules from zero. There is no fighting and no body checking.",
  start=[("ice-rules","if offside and icing are a mystery"),("ice-deke","if you want the most exciting moment of a match"),("ice-cup","if you want to play a whole match")],
  q=[("What is the easiest way to explain offside and icing to a child?","Show it in motion. First Day on the Ice plays short scenes and asks: was the puck or the player over the blue line first?"),("Is there a free hockey goalie game?","Yes, The Goalie. You use pads, glove and blocker, and learn to stand in the right place."),("Is there fighting in these games?","No. They follow kids' hockey: you take the puck with your stick, never with your body.")],
  more=[("/hockey/stories","Hockey stories for kids"),("/play/learn-the-rules","Games that teach the rules of a sport")]),
"baseball": dict(n="Baseball", h="Free 3D baseball games for kids", t="Free 3D baseball games for kids: hit, pitch, catch | Kickademy", club="/baseball", clubn="baseball", hero="base-derby", games="base-derby base-cup base-rules base-bat base-pitch base-fly base-throw base-field base-run base-eye".split(),
  d="Ten free 3D baseball games for kids: a home run derby, short real matches, and games that teach batting, pitching, catching and the rules. In the browser, no download, no ads.",
  a="Kickademy has ten free 3D baseball games for kids that run in the browser. There is a home run derby and a cup with short real matches, and each of the others teaches one thing from zero: the rules, hitting, pitching, catching, throwing, fielding decisions and base running.",
  start=[("base-derby","if you just want to hit the ball over the fence"),("base-rules","if you don't know the rules yet"),("base-cup","if you want to bat and pitch in a match")],
  q=[("What is a good free baseball game for a 7 year old?","Home Run Derby. There is one thing to do, circle on the ball and let go, and it is fun from the first try. Swing School is the next step."),("Is there a game that teaches baseball rules?","Yes, First Day at the Diamond. It explains bases, strikes, balls, outs, innings and the umpire's signs with short plays."),("Do the pitching games teach curveballs?","No. We leave them out to protect young elbows. Kids learn a fastball and a change-up.")],
  more=[("/baseball/stories","Baseball stories for kids"),("/play/learn-the-rules","Games that teach the rules of a sport")]),
"flag-football": dict(n="Flag football", h="Free flag football games for kids", t="Free flag football games for kids: throw, catch, routes | Kickademy", club="/flag-football", clubn="flag football", hero="flag-cup", games="flag-cup flag-rules flag-throw flag-catch flag-routes flag-read flag-run flag-pull flag-plays flag-eye".split(),
  d="Ten free 3D flag football games for kids: be the quarterback, catch, run routes, pull flags and learn the rules. In the browser, no download, no ads, no tackling.",
  a="Kickademy has ten free 3D flag football games for kids that run in the browser. You can be the quarterback, catch on the run, learn the routes, dodge defenders, pull flags and play short five-a-side matches. Everything is without tackling or contact.",
  start=[("flag-rules","if downs and no-run zones are new to you"),("flag-read","if you want to be the quarterback"),("flag-run","if you like to run with the ball")],
  q=[("Is there a game that teaches football routes?","Yes, Route Runner. The board shows the line, you run it and turn at the cone: slant, out, in, hook, corner, post and go."),("What do kids need to know before their first flag football practice?","Four downs to the middle, four to the end zone, no pushing, and hands off your own flags. First Day on the Field explains all of it."),("Are these games good for football players, too?","Throwing, catching and routes are the same. Tackling is not part of the games.")],
  more=[("/flag-football/stories","Flag football stories for kids"),("/play/learn-the-rules","Games that teach the rules of a sport")]),
"swimming": dict(n="Swimming", h="Free swimming games for kids", t="Free swimming games for kids: four strokes in 3D | Kickademy", club="/swim", clubn="swimming", hero="swim-race", games="swim-race swim-free swim-back swim-breast swim-fly swim-turns swim-relay swim-medley aqua-rush swim-iq coach-eye swim-coach".split(),
  d="Twelve free swimming games for kids: learn freestyle, backstroke, breaststroke and butterfly step by step, race, and play a water adventure. In the browser, no download, no ads.",
  a="Kickademy has twelve free swimming games for kids that run in the browser. Four schools teach freestyle, backstroke, breaststroke and butterfly in the order a swim teacher does. In the others you race, dive, turn, swim relays, coach a swimmer or explore islands.",
  start=[("swim-free","if you are learning front crawl"),("swim-race","if you want to race"),("aqua-rush","if you like to explore")],
  q=[("Can a child learn to swim with a game?","No. A game helps them understand and remember what the teacher says. Swimming is learned in the water, with a teacher and with an adult watching."),("Which stroke comes first?","Most swim schools begin with freestyle and backstroke. Breaststroke and butterfly come later, and our games follow that."),("Are there games about breath holding?","No. We never reward holding the breath under water, because that is dangerous.")],
  more=[("/blog/swim-skills-level-by-level","Swim skills, level by level"),("/play/learn-the-rules","Games that teach a sport from zero")]),
"fitness": dict(n="Fitness", h="Free fitness games for kids", t="Free fitness games for kids: squats, jumps, push-ups | Kickademy", club="/", clubn="sports", hero="strong-squat", games="strong-squat strong-eye".split(),
  d="Two free 3D fitness games for kids: learn a good squat and a soft landing, and spot mistakes like a coach. In the browser, no download, no ads, nothing about weight.",
  a="Kickademy has two free 3D fitness games for kids that run in the browser. In one you learn to squat, jump and land softly together with a coach. In the other you are the coach, and you find the mistake in squats, lunges, push-ups, planks and jumps. They are about moving well, never about weight or looks.",
  start=[("strong-squat","if you want to move along with a coach"),("strong-eye","if you like to look closely and give advice")],
  q=[("Are these games about losing weight or building muscles?","No. There is nothing about weight, calories or looks. Points are only for moving the right way."),("Can my child do the exercises while playing?","Yes, they use only the body. Take a clear, flat spot and go slowly. Stop if anything hurts, and ask a coach or a doctor if you are unsure."),("Which one comes first?","Squat School. After it, the mistakes in Coach's Eye are easier to see.")],
  more=[("/play/by-age","Which game for which age?"),("/play/learn-the-rules","Games that teach a sport from zero")]),
}
ORDER = ["soccer", "basketball", "karate", "hockey", "baseball", "flag-football", "swimming", "fitness"]
SPORT = {g: s for s in ORDER for g in SP[s]["games"]}; SPORT["city"] = "city"
LOVE = {"soccer": "soccer", "basketball": "basketball", "karate": "karate", "hockey": "hockey", "baseball": "baseball", "flag-football": "flag football", "swimming": "swimming", "fitness": "fitness", "city": "sports"}
slug = lambda g: COPY[g][0] if g in COPY else g
name = lambda g: COPY[g][1] if g in COPY else FIRST[g][0]
line = lambda g: COPY[g][3] if g in COPY else FIRST[g][1]
trains = lambda g: COPY[g][5] if g in COPY else FIRST[g][2] + "."
# games of other sports with the same idea, so a child finds them and every page is linked from several others
KIN = [["hoops-eye", "karate-eye", "base-eye", "flag-eye", "ice-eye", "coach-eye", "strong-eye"], ["karate-rules", "base-rules", "flag-rules", "ice-rules", "swim-iq", "keep-ball"],
 ["stadium-league", "hoops-3x3", "karate-cup", "base-cup", "flag-cup", "ice-cup", "swim-medley"], ["hoops-pass", "ice-pass", "flag-throw", "base-throw", "draw-the-play"],
 ["hoops-defense", "flag-pull", "ice-defend", "karate-blocks", "ice-goalie"], ["hoops-cross", "flag-run", "ice-handle", "skill-runner", "hoops-dribble", "base-run"],
 ["hoops-shot", "ice-shot", "base-bat", "karate-strikes", "karate-kicks", "swim-free", "strong-squat"], ["penalty-duel", "ice-deke", "base-derby", "hoops-spots", "karate-boards", "road-to-glory"],
 ["city", "pitch-crew", "aqua-rush", "karate-city", "karate-tower"], ["dream-draft", "flag-read", "base-field", "flag-plays", "swim-coach", "karate-kata"],
 ["karate-clash", "street-3v3", "karate-team", "swim-relay", "karate-giants", "karate-robots", "swim-race"], ["flag-routes", "karate-onestep", "base-fly", "flag-catch", "hoops-rebound", "swim-turns", "base-pitch", "karate-combo", "ice-skate", "hoops-layup", "karate-spar", "swim-back", "swim-breast", "swim-fly"]]
def kin(g):
    for k in KIN:
        if g in k:
            i = k.index(g); r = [x for x in k[i + 1:] + k[:i] if SPORT[x] != SPORT[g] and x not in mates(g)]; return r[:2]
    return []
def mates(g):
    l = SP[SPORT[g]]["games"] if SPORT[g] in SP else []
    if not l: return ["pitch-crew", "hoops-3x3", "ice-cup", "karate-clash"]
    i = l.index(g)
    if len(l) < 5: return [x for x in l if x != g] + ["karate-kicks", "hoops-rebound", "swim-free", "ice-skate"][:5 - len(l)]
    return [l[(i + k) % len(l)] for k in (1, 2, 3, 4)]

# ------------------------------------------------------------------ addresses of the games, as the app has them
app = rd("index.html"); SRC = {}
for g in list(SPORT):
    m = re.search(r'/game/%s/index\.html\?v=(\d+)' % re.escape(g), app); SRC[g] = int(m[1]) if m else 1 if g.startswith("strong-") else None
for m in re.finditer(r'\["((?:karate|base|flag|ice)-[a-z]+)", "[^"]*", "[^"]*"(?:, (\d+))?(?:, (\d+))?\]', app): SRC[m[1]] = int(m[3] or (10 if m[1].startswith("karate") else 1))
bad = [g for g, v in SRC.items() if v is None or not os.path.exists(os.path.join(A, "game", g, "index.html"))]; assert not bad, bad
PLAIN = lambda g: "&a=-&c=-" if g == "city" or SPORT[g] == "soccer" else ""   # no academy's own shop sign or coach on the public pages
wr("site/js/games.js", "// every free game: id -> [title, address]. Written by scripts/play_build.py\nwindow.KICK_GAMES=" + json.dumps({g: [name(g), f"/game/{g}/index.html?v={v}{PLAIN(g)}"] for g, v in SRC.items()}, ensure_ascii=False) + ";\n")

# ------------------------------------------------------------------ pictures
IMG = os.path.join(A, "play/img")
def pictures(shots):
    from PIL import Image, ImageOps
    only = sys.argv[sys.argv.index('--only') + 1].split(',') if '--only' in sys.argv else COPY
    for g in only:
        s = slug(g); c = os.path.join(A, "game", g, "cover.webp"); own = os.path.join(shots, f"{g}-cover.jpg")
        im = Image.open(own if os.path.exists(own) else c).convert("RGB")
        ImageOps.fit(im, (1200, 800)).save(f"{IMG}/{s}.webp", quality=74, method=6); ImageOps.fit(im, (600, 400)).save(f"{IMG}/{s}-s.webp", quality=72, method=6)
        ImageOps.fit(im, (1200, 630), centering=(.5, .35)).save(f"{IMG}/{s}-og.jpg", quality=78, optimize=True, progressive=True)
        for n in (1, 2):
            p = os.path.join(shots, f"{g}-{n}.jpg")
            if os.path.exists(p): i = Image.open(p).convert("RGB"); i.resize((1120, 630), Image.LANCZOS).save(f"{IMG}/{s}-{n}.webp", quality=72, method=6); i.resize((560, 315), Image.LANCZOS).save(f"{IMG}/{s}-{n}-s.webp", quality=70, method=6)
if "--pictures" in sys.argv: pictures(sys.argv[sys.argv.index("--pictures") + 1])
def pic(g, sizes, alt="", lazy=True, cls=""):
    s = slug(g); q = 12 if g in FIRST else V; w = 640 if g in FIRST else 600
    return f'<img{cls} src="/play/img/{s}.webp?v={q}" srcset="/play/img/{s}-s.webp?v={q} {w}w, /play/img/{s}.webp?v={q} 1200w" sizes="{sizes}" width="1200" height="800" alt="{esc(alt)}"' + (' loading="lazy" decoding="async">' if lazy else ' fetchpriority="high">')
img1 = lambda g: f"{SITE}/play/img/{slug(g)}.webp?v={12 if g in FIRST else V}"

# ------------------------------------------------------------------ parts every page has
ORG = {"@type": "Organization", "@id": SITE + "/#org", "name": "Kickademy", "url": SITE + "/", "logo": SITE + "/icon-512.png", "description": "Kickademy makes free 3D sports games for kids and a club app for youth sports clubs in Ontario, Canada.",
 "parentOrganization": {"@type": "Organization", "name": "InfraAI", "address": {"@type": "PostalAddress", "addressLocality": "Holland Landing", "addressRegion": "ON", "addressCountry": "CA"}}}
NAV = '<a class="keep" href="/play">Games</a><a href="/learn">Learn soccer</a><a href="/play#top">Leaderboard</a><a href="/news">News</a><a href="/play/safety">For parents</a><a href="/">For clubs</a>'
HEADER = f'<header class="top"><div class="w"><a class="logo" href="/play"><img src="/media/logo.webp" alt="Kickademy" width="173" height="30"></a>\n<nav aria-label="Main">{NAV}</nav>\n<button class="me" id="me" type="button">Pick a player name</button></div></header>'
FOOTER = ('<footer><div class="w">' + "".join(f'<a href="/play/{s}">{SP[s]["n"]} games</a>' for s in ORDER) + '<a href="/play/kickademy-city">Kickademy City</a><a href="/play/chromebook">Games for Chromebook</a><a href="/play/by-age">Games by age</a><a href="/play/learn-the-rules">Learn the rules</a><a href="/learn">Learn soccer</a><a href="/news">Football scores for kids</a><a href="/players">100+ players</a><a href="/play/safety">Safety and privacy</a><a href="/">Kickademy for clubs</a><a href="/blog">Blog</a>\n'
 '<p>Free sports games by Kickademy, made by InfraAI in Holland Landing, Ontario, Canada.</p></div></footer>')
SCRIPTS = '<script src="/site/js/games.js?v=2" defer></script>\n<script src="/site/js/play.js?v=4" defer></script>'
faq = lambda q: {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": a, "acceptedAnswer": {"@type": "Answer", "text": b}} for a, b in q]}
crumbs = lambda l: {"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": i, "name": n, "item": SITE + u} for i, (n, u) in enumerate([("Kickademy", "/"), ("Free games", "/play")] + l, 1)]}
items = lambda l: {"@type": "ItemList", "numberOfItems": len(l), "itemListElement": [{"@type": "ListItem", "position": i, "name": name(g), "url": f"{SITE}/play/{slug(g)}"} for i, g in enumerate(l, 1)]}
details = lambda q: "".join(f"<details><summary>{esc(a)}</summary><p>{esc(b)}</p></details>" for a, b in q)
def page(path, title, desc, hero, graph, main, sport=""):
    u = SITE + path; og = f"{SITE}/play/img/{slug(hero)}-og.jpg?v={12 if hero in FIRST else V}"; q = 12 if hero in FIRST else V
    assert len(desc) <= 200, (path, len(desc))
    return f'''<!doctype html>
<html lang="en-CA">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{esc(title if len(title) < 66 else title.replace(" | Kickademy", ""))}</title>
<meta name="description" content="{esc(desc)}">
<link rel="canonical" href="{u}">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">
<meta property="og:type" content="website"><meta property="og:site_name" content="Kickademy"><meta property="og:url" content="{u}">
<meta property="og:title" content="{esc(title.replace(" | Kickademy", ""))}"><meta property="og:description" content="{esc(desc)}"><meta property="og:image" content="{og}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0b102e">
<link rel="icon" type="image/png" href="/favicon-64.png"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><link rel="manifest" href="/play/app.webmanifest"><meta name="apple-mobile-web-app-title" content="Kickademy games">
<link rel="preload" as="image" href="/play/img/{slug(hero)}.webp?v={q}" imagesrcset="/play/img/{slug(hero)}-s.webp?v={q} {640 if hero in FIRST else 600}w, /play/img/{slug(hero)}.webp?v={q} 1200w" imagesizes="100vw" fetchpriority="high"><link rel="preload" as="font" type="font/woff2" href="/game/street-3v3/lilita.woff2" crossorigin>
<link rel="stylesheet" href="/site/play.css?v=4">
<script type="application/ld+json">{json.dumps({"@context": "https://schema.org", "@graph": [ORG] + graph}, ensure_ascii=False, separators=(",", ":"))}</script>
</head>
<body{f' class="s-{sport}"' if sport else ""}>
<a class="skip" href="#main">Skip to the page</a>
{HEADER}
<main id="main">
{main}
</main>
{FOOTER}
{SCRIPTS}
</body></html>
'''
def tile(g, h="h3", show=False):
    return (f'<article class="tile"{f""" data-t="{esc((name(g) + " " + LOVE[SPORT[g]] + " " + line(g)).lower())}" """ if show else ""}>{pic(g, "(max-width:620px) 46vw, (max-width:900px) 30vw, 270px")}'
            f'<{h}><a href="/play/{slug(g)}">{esc(name(g))}</a></{h}><p>{esc(line(g))}</p><button class="go2" type="button" data-play="{g}" aria-label="Play {esc(name(g))}">PLAY</button></article>')
tiles = lambda l, **k: '<div class="tiles">' + "".join(tile(g, **k) for g in l) + "</div>"
def heroart(g, h1, p, note, crumb="", button=True):
    return (f'<section class="hero">{pic(g, "100vw", f"{name(g)}, a free 3D game by Kickademy", False, " class=" + chr(34) + "art" + chr(34))}<div class="w">{crumb}<h1>{esc(h1)}</h1><p>{esc(p)}</p>'
            f'<div class="go"><button class="kick" type="button" data-play="{g}" aria-label="Play {esc(name(g))}">PLAY</button><p>{esc(note)}</p></div></div></section>')
def coach(s):
    if s in SP and SP[s]["club"] != "/": return f'<section class="sec coach"><div class="w"><div><h2>Run a {SP[s]["clubn"]} club?</h2><p>With Kickademy your members get these games with your club\'s own leaderboard and your coaches\' comments. You also get registers, skill reports, chat with parents and the club\'s books.</p></div><a class="btn" href="{SP[s]["club"]}">See Kickademy for {SP[s]["clubn"]} clubs</a></div></section>'
    return '<section class="sec coach"><div class="w"><div><h2>Run a youth sports club?</h2><p>With Kickademy your members get these games with your club\'s own leaderboard. You also get registers, skill reports, chat with parents and the club\'s books.</p></div><a class="btn" href="/">See Kickademy for clubs</a></div></section>'

# ------------------------------------------------------------------ one page per game
COMMON = [("Is it free?", "Yes. No price, no ads, nothing to buy and no trial that runs out."), ("Do I need to download anything or sign up?", "No. It opens in the browser on a phone, tablet, Chromebook or computer. A player name is optional and only keeps your points.")]
FLAT = {"swim-iq"}
def game(g):
    s, n, kw, one, what, train, steps, qa = COPY[g]; sp = SPORT[g]; L = LEVELS.get(g, {}); S = SP.get(sp); parts = L.get("parts") or []
    title = f"{n}: {kw} | Kickademy"; title = title if len(title) <= 66 else title[:-12]
    lv = sum(len(p[1]) for p in parts); unit = "matches" if g in ("karate-clash", "karate-spar", "karate-cup", "karate-team", "base-cup", "flag-cup", "ice-cup") else "races" if g == "swim-race" else "games" if g == "hoops-3x3" else "meets" if g == "swim-coach" else "levels"
    desc = f"{one} {'Free 3D' if g not in FLAT else 'Free'} {LOVE[sp]} game for kids in the browser" + (f", {lv} {unit}" if lv >= 40 else "") + ". No download, no ads, no sign-up."
    link = f'<a href="/play/{sp}">{LOVE[sp][0].upper() + LOVE[sp][1:]} games</a> / ' if S else ""
    shots = [k for k in (1, 2) if os.path.exists(f"{IMG}/{s}-{k}.webp")]
    cap = [f"A moment from {n}", f"Later in {n}"]
    if parts and len(parts) > 1: cap = [f"{parts[0][0]}: an early level of {n}", f"{parts[len(parts) * 33 // 50][0]}: a later level of {n}"]
    if g == "city": cap = ["Central Station, where you start", "A soccer match in the city's stadium"]
    q = qa + COMMON + ([("Is the game a way to learn swimming?", "It helps to understand a lesson. Children swim only with a teacher or an adult watching them.")] if sp == "swimming" and g not in ("swim-free",) else [])
    facts = [("Price", "Free, no ads, nothing to buy"), ("Ages", "About 6 to 14")] + ([("Length", f"{lv} short {unit}" + (f" in {len(parts)} parts" if len(parts) > 1 else ""))] if lv else []) + [("Plays on", "iPad, Android tablet, phone, Chromebook, PC and Mac, in the browser"), ("Controls", "Touch on a phone or tablet, mouse or keys on a computer"), ("Players", "One player, or two on one device" if g == "karate-clash" else "One player")]
    graph = [{"@type": ["VideoGame", "WebApplication"], "@id": f"{SITE}/play/{s}#game", "name": n, "url": f"{SITE}/play/{s}", "description": what, "image": [img1(g)] + [f"{SITE}/play/img/{s}-{k}.webp?v={V}" for k in shots], "genre": ["Sports", LOVE[sp].capitalize()], "applicationCategory": "GameApplication",
      "gamePlatform": ["Web browser", "iPad", "iPhone", "Android", "Chromebook", "PC"], "operatingSystem": "Any", "browserRequirements": "Requires JavaScript" + ("" if g in FLAT else " and WebGL"), "playMode": "https://schema.org/" + ("MultiPlayer" if g == "karate-clash" else "SinglePlayer"), "inLanguage": ["en", "fr"] if g == "aqua-rush" else "en",
      "isAccessibleForFree": True, "isFamilyFriendly": True, "audience": {"@type": "PeopleAudience", "suggestedMinAge": 6, "suggestedMaxAge": 14}, "offers": {"@type": "Offer", "price": "0", "priceCurrency": "CAD", "availability": "https://schema.org/InStock"}, "publisher": {"@id": SITE + "/#org"}, "author": {"@id": SITE + "/#org"}, "dateModified": DAY},
      faq(q), crumbs(([(SP[sp]["n"] + " games", "/play/" + sp)] if S else []) + [(n, "/play/" + s)])]
    m = heroart(g, n, one + " Free, in your browser.", "No download. No sign-up.", f'<p class="crumb"><a href="/play">Free games</a> / {link}{esc(n)}</p>') + "\n"
    if shots: m += '<section class="sec court"><div class="w"><h2>See it in play</h2><div class="shots two2">' + "".join(f'<figure><img src="/play/img/{s}-{k}.webp?v={V}" srcset="/play/img/{s}-{k}-s.webp?v={V} 560w, /play/img/{s}-{k}.webp?v={V} 1120w" sizes="(max-width:620px) 82vw, 560px" width="1120" height="630" alt="{esc(cap[k - 1])}" loading="lazy" decoding="async"><figcaption>{esc(cap[k - 1])}</figcaption></figure>' for k in shots) + "</div></div></section>\n"
    tips = L.get("tips") or []; fx = L.get("facts") or []
    m += f'<section class="sec paper"><div class="w two"><div class="prose"><h2 style="margin-top:0">What is {esc(n)}?</h2><p>{esc(what)}</p><dl class="facts">' + "".join(f"<dt>{a}</dt><dd>{esc(b)}</dd>" for a, b in facts) + f'</dl><h2>What kids practise</h2><p>{esc(train)}</p>'
    if tips: m += f'<h2>Tips from the {"teacher" if sp == "karate" else "coach"}</h2><ul>' + "".join(f"<li>{esc(t)}</li>" for t in tips) + "</ul>"
    if fx: m += "<h2>City facts from the game</h2><ul>" + "".join(f"<li>{esc(t)}</li>" for t in fx) + "</ul>"
    m += '</div>\n<div><h2 style="font-size:34px;margin-bottom:18px">How to play</h2><ol class="how">' + "".join(f"<li><p><b>{esc(a)}.</b> {esc(b)}</p></li>" for a, b in steps) + f'</ol><h2 style="font-size:34px;margin:38px 0 10px">Questions</h2>{details(q)}</div></div>'
    if lv:
        m += f'<div class="w parts"><h2>{f"The {lv} {unit}" if lv > 12 else f"All {lv} {unit}"}</h2><div class="pgrid">' + "".join((f"<div><h3>{esc(a)}</h3>" if a else "<div>") + "<p>" + esc(", ".join(b)) + "</p></div>" for a, b in parts) + "</div></div>"
    m += "</section>\n"
    mt, kn = mates(g), kin(g)
    m += f'<section class="sec court b"><div class="w"><h2>More free {LOVE[sp] + " " if S and len(S["games"]) > 4 else "sports "}games</h2>{tiles(mt)}' + (f'<h2 class="h2b">Similar games in other sports</h2>{tiles(kn)}' if kn else "") + '<p class="links">' + (f'<a class="btn q" href="/play/{sp}">{"All" if len(S["games"]) > 2 else "Both"} {str(len(S["games"])) + " " if len(S["games"]) > 2 else ""}{LOVE[sp]} games</a>' if S else "") + '<a class="btn q" href="/play">All free games</a></p></div></section>\n' + coach(sp)
    return page("/play/" + s, title, desc, g, graph, m, sp if S else "")

# ------------------------------------------------------------------ one page per sport
def sport(s):
    S = SP[s]; l = S["games"]
    m = heroart(S["hero"], S["h"], f"{len(l)} games that open right in the browser. No download, no ads, no sign-up.", f"Start with {name(S['hero'])}.", f'<p class="crumb"><a href="/play">Free games</a> / {S["n"]}</p>')
    m += f'\n<section class="sec court"><div class="w"><h2>{"All " if len(l) > 4 else ""}{len(l)} {LOVE[s]} games</h2>{tiles(l)}</div></section>\n'
    m += f'<section class="sec paper"><div class="w two"><div class="prose"><h2 style="margin-top:0">{esc(S["h"])}, in short</h2><p>{esc(S["a"])}</p><h2>Where to start</h2><ul>' + "".join(f'<li><a href="/play/{slug(g)}">{esc(name(g))}</a> {esc(w)}</li>' for g, w in S["start"]) + "</ul><h2>More to read</h2><ul>" + "".join(f'<li><a href="{u}">{esc(t)}</a></li>' for u, t in S["more"]) + f'</ul></div><div><h2 style="font-size:34px;margin-bottom:10px">Questions</h2>{details(S["q"] + COMMON)}</div></div>'
    m += f'<div class="w parts"><h2>Which {LOVE[s]} game teaches what?</h2><div class="tw"><table><thead><tr><th scope="col">Game</th><th scope="col">What kids practise</th></tr></thead><tbody>' + "".join(f'<tr><th scope="row"><a href="/play/{slug(g)}">{esc(name(g))}</a></th><td>{esc(trains(g))}</td></tr>' for g in l) + "</tbody></table></div></div></section>\n"
    m += '<section class="sec court b"><div class="w"><h2>Games in other sports</h2>' + doors([x for x in ORDER if x != s]) + "</div></section>\n" + coach(s)
    graph = [{"@type": "CollectionPage", "@id": f"{SITE}/play/{s}#page", "name": S["h"], "url": f"{SITE}/play/{s}", "description": S["a"], "inLanguage": "en", "isAccessibleForFree": True, "publisher": {"@id": SITE + "/#org"}, "dateModified": DAY, "mainEntity": items(l)}, faq(S["q"] + COMMON), crumbs([(S["n"] + " games", "/play/" + s)])]
    return page("/play/" + s, S["t"], S["d"], S["hero"], graph, m, s)
def doors(l): return '<div class="doors">' + "".join(f'<a class="door s-{s}" href="/play/{s}">{pic(SP[s]["hero"], "(max-width:620px) 46vw, 180px")}<b>{SP[s]["n"]}</b><span>{len(SP[s]["games"])} games</span></a>' for s in l) + "</div>"

# ------------------------------------------------------------------ the hall: every game
ALL = ["city"] + [g for s in ORDER for g in SP[s]["games"]]; TOTAL = len(ALL)
HQ = [("What are the best free sports games for kids on this page?", "It depends on the child. For real matches try Stadium League in soccer, Court Kings 3x3 in basketball or Ice Cup in hockey. To explore, try Kickademy City or Pitch Crew. To learn a sport from zero, start with the games called First Day."),
 ("Do the games work on a Chromebook, an iPad and a phone?", "Yes. They run in Chrome, Safari, Edge and Firefox on Chromebooks, tablets, phones and computers from the last few years. Nothing is installed."),
 ("Are the games really free?", "Yes. No ads, no purchases, no trial. Kickademy earns its money from the app that sports clubs pay for."), ("Do kids need an account?", "No. Every game opens straight away. A free player name keeps points and progress, and it needs no email, no real name and no age."),
 ("What age are the games for?", "About 6 to 14. The school games start very slowly, and later levels keep older children busy."), ("Is there chat or contact with strangers?", "No. There is no chat and no online play with strangers. The public leaderboard only shows made-up names such as Lucky Otter 42.")]
def hall():
    old = rd("play.html"); board = re.search(r'<section class="sec court b" id="top">[\s\S]*?</section>', old)[0].replace("Every win earns 20 points, and every right answer in Keep Ball earns 10.", "A win or a new level earns 20 points, and every right answer in Keep Ball earns 10.")
    chips = '<div class="find" role="search"><div class="chips" role="group" aria-label="Choose a sport"><button type="button" data-sport="" aria-pressed="true">All</button>' + "".join(f'<button type="button" data-sport="{s}" aria-pressed="false">{SP[s]["n"]}</button>' for s in ORDER) + '</div><input id="find" type="search" placeholder="Find a game" aria-label="Find a game" autocomplete="off"></div>'
    m = heroart("city", "Free 3D sports games for kids", f"{TOTAL} games in eight sports, right in the browser. No download, no ads, no sign-up.", "Start in Kickademy City: a whole city full of sports.")
    m += f'\n<section class="sec court" id="games"><div class="w"><h2>Pick a game</h2>{chips}<p class="none" id="nogame" hidden>No game with that name. Try another word.</p>'
    for s in ORDER:
        l = (["city"] if s == "soccer" else []) + SP[s]["games"]
        m += f'<div class="group" data-group="{s}"><div class="gh"><h2><a href="/play/{s}">{SP[s]["n"]} games</a></h2><a href="/play/{s}">About our {LOVE[s]} games</a></div>{tiles(l, show=True)}</div>'
    m += "</div></section>\n" + board + "\n"
    m += '<section class="sec paper"><div class="w two"><div class="prose"><h2 style="margin-top:0">For parents, in short</h2><p>Kickademy is a collection of free 3D sports games for children aged about 6 to 14, in soccer, basketball, karate, hockey, baseball, flag football, swimming and fitness. We built them for the young players of sports clubs, and opened them to everyone. Most of them teach a real skill: how to bend a free kick, when to pass, how to block, what offside is.</p><ul><li>No ads and nothing to buy</li><li>No chat and no strangers</li><li>No email, real name, age or photo</li><li>Short levels, so it is easy to stop</li></ul><p><a href="/play/safety">What we keep, and how to delete it</a></p><h2>Help to choose</h2><ul><li><a href="/play/by-age">Which game for which age?</a></li><li><a href="/play/chromebook">Sports games for Chromebook, iPad and phone</a></li><li><a href="/play/learn-the-rules">Games that teach the rules of a sport</a></li></ul></div>'
    m += f'<div><h2 style="font-size:34px;margin-bottom:14px">Questions</h2>{details(HQ)}</div></div></section>\n' + coach("")
    graph = [{"@type": "WebSite", "@id": SITE + "/#site", "name": "Kickademy", "url": SITE + "/", "publisher": {"@id": SITE + "/#org"}}, {"@type": "CollectionPage", "@id": SITE + "/play#page", "name": "Free 3D sports games for kids", "url": SITE + "/play", "description": f"{TOTAL} free 3D sports games for kids in soccer, basketball, karate, hockey, baseball, flag football, swimming and fitness. They run in the browser without download, ads or sign-up.", "inLanguage": "en", "isAccessibleForFree": True, "publisher": {"@id": SITE + "/#org"}, "dateModified": DAY, "mainEntity": items(ALL)}, faq(HQ), {"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Kickademy", "item": SITE + "/"}, {"@type": "ListItem", "position": 2, "name": "Free games", "item": SITE + "/play"}]}]
    return page("/play", f"Free 3D sports games for kids: {TOTAL} to play online | Kickademy", f"{TOTAL} free 3D sports games for kids: soccer, basketball, karate, hockey, baseball, flag football, swimming and fitness. Play in the browser. No download, no ads, no sign-up.", "city", graph, m)

# ------------------------------------------------------------------ three guides for questions people ask
GUIDES = {
"chromebook": dict(t="Free sports games for Chromebook, iPad and phone | Kickademy", h="Free sports games for Chromebook, iPad and phone", d="Free 3D sports games for kids that run in the browser of a Chromebook, iPad, phone or PC. Nothing to install, no ads, no account. Which ones run best, and what to do if one is slow.", hero="hoops-3x3",
  lead="All Kickademy games run in a normal browser, so a Chromebook, an iPad, a phone or an old family computer is enough. Nothing is installed and no account is needed.",
  body=[("What you need", ["A browser from the last few years: Chrome, Safari, Edge or Firefox.", "An internet connection to open a game.", "On a phone, hold it sideways. The games are wide."]),
        ("If a game feels slow", ["Close other tabs and programs first.", "Try a game with few players on the field, such as Kick School, Penalty Duel or Home Run Derby.", "The heaviest ones are Kickademy City and the eleven-a-side matches of Stadium League."]),
        ("At school", ["There are no ads, no sign-up, no chat and no links out of the games.", "Whether a school network allows the site is up to the school. A teacher can ask for kickademy.ca/play."])],
  lists=[("Light games for a Chromebook or an older tablet", ["karate-kicks", "penalty-duel", "base-derby", "hoops-shot", "swim-iq", "ice-shot", "keep-ball", "flag-catch"]), ("Bigger games for a newer device", ["city", "stadium-league", "pitch-crew", "karate-city"])],
  q=[("Can I play with a keyboard and a mouse?", "Yes. Most games take both, and everything you tap on a tablet can be clicked."), ("Do I have to install an app?", "No. Open the page and press PLAY. If you like, you can add the page to the home screen."), ("Do the games work offline?", "No. They need the internet to open.")]),
"by-age": dict(t="Free sports games by age: 6-8, 9-11 and 12-14 | Kickademy", h="Which free sports game for which age?", d="Free sports games for kids by age: what suits a 6, 8, 10 or 12 year old, picked from Kickademy's free 3D games in eight sports. No ads, no sign-up, in the browser.", hero="karate-robots",
  lead="Every child is different, so take this as a starting point. All games are free, have no ads and need no account. If one is too hard, go one step back.",
  body=[("Ages 6 to 8", ["One button, one idea, quick success.", "Most games show text, so read the first hint together. Many also speak it."]), ("Ages 9 to 11", ["Short matches, adventures and the skill schools.", "This is a good age to learn rules and names."]), ("Ages 12 to 14", ["Tactics, longer cups and games that need patience."])],
  lists=[("Good first games, about 6 to 8", ["base-derby", "penalty-duel", "karate-robots", "hoops-cross", "aqua-rush", "skill-runner", "karate-boards", "ice-deke"]), ("About 9 to 11", ["pitch-crew", "street-3v3", "karate-kicks", "hoops-shot", "flag-read", "ice-cup", "karate-city", "swim-race"]), ("About 12 to 14", ["stadium-league", "draw-the-play", "flag-plays", "karate-tower", "dream-draft", "karate-kata", "hoops-3x3", "base-field"])],
  q=[("Is there anything scary in the games?", "No blood and no injuries. The karate fights are cartoon fights, and Aqua Rush has a cartoon shark. If your child is sensitive, start with the ball sports."), ("How long should a child play?", "That is for you to decide. Levels are short, so there is always a good moment to stop."), ("Does my child need to read?", "A little. The hints are short and written in easy English, and many are spoken.")]),
"learn-the-rules": dict(t="Free games that teach kids the rules of a sport | Kickademy", h="Free games that teach kids the rules of a sport", d="Free games that explain the rules of hockey, baseball, flag football, karate and soccer to kids: offside, icing, strikes, downs and points. In the browser, no ads, no sign-up.", hero="ice-rules",
  lead="Before the first practice, a child mostly wants to know what is going on. These free games explain a sport from zero with short scenes and questions. Guessing is allowed.",
  body=[("Five rules children ask about", ["Hockey, offside: the puck has to cross the blue line before the attacking players.", "Baseball, strike: the batter swings and misses, or the pitch goes over the plate between knees and chest.", "Flag football, downs: four tries to reach the middle, then four more to reach the end zone.", "Karate, points: a punch is 1, a kick to the body 2, a kick to the head 3.", "Soccer, offside: closer to the goal than the ball and the second-last defender when the pass is played, in the other half."])],
  lists=[("Start from zero", ["ice-rules", "base-rules", "flag-rules", "karate-rules", "keep-ball", "swim-iq"]), ("Then see it from the coach's side", ["hoops-eye", "karate-eye", "base-eye", "flag-eye", "ice-eye", "coach-eye"])],
  q=[("Are these games for parents too?", "Yes. If your child starts a sport you never played, one evening with the game and you can follow a match."), ("Are the rules the same in every league?", "The main ones are. Youth leagues change details such as field size, number of players or time, so ask your coach."), ("Where are soccer's rules?", "In our free lessons: the rules of soccer, offside and positions, each with moments to decide.")], more=[("/learn/rules", "Soccer rules for kids"), ("/learn/offside", "Offside in soccer, explained"), ("/learn/positions", "Soccer positions")]),
}
def guide(k):
    G = GUIDES[k]; l = [g for _, x in G["lists"] for g in x]
    m = heroart(G["hero"], G["h"], G["lead"], f"Try {name(G['hero'])} now.", f'<p class="crumb"><a href="/play">Free games</a> / {esc(G["h"])}</p>')
    m += '\n<section class="sec paper"><div class="w two"><div class="prose">' + "".join(f'<h2{" style=margin-top:0" if not i else ""}>{esc(h)}</h2><ul>' + "".join(f"<li>{esc(x)}</li>" for x in b) + "</ul>" for i, (h, b) in enumerate(G["body"])) + ("<h2>More to read</h2><ul>" + "".join(f'<li><a href="{u}">{esc(t)}</a></li>' for u, t in G["more"]) + "</ul>" if G.get("more") else "") + f'</div><div><h2 style="font-size:34px;margin-bottom:10px">Questions</h2>{details(G["q"] + COMMON[:1])}</div></div></section>\n'
    m += '<section class="sec court"><div class="w">' + "".join(f'<h2{" class=h2b" if i else ""}>{esc(h)}</h2>{tiles(x)}' for i, (h, x) in enumerate(G["lists"])) + '<h2 class="h2b">All sports</h2>' + doors(ORDER) + "</div></section>\n" + coach("")
    return page("/play/" + k, G["t"], G["d"], G["hero"], [{"@type": "CollectionPage", "@id": f"{SITE}/play/{k}#page", "name": G["h"], "url": f"{SITE}/play/{k}", "description": G["lead"], "inLanguage": "en", "publisher": {"@id": SITE + "/#org"}, "dateModified": DAY, "mainEntity": items(l)}, faq(G["q"] + COMMON[:1]), crumbs([(G["h"], "/play/" + k)])], m)

wr("play.html", hall())
for s in ORDER: wr(f"play/{s}.html", sport(s))
for g in COPY: wr(f"play/{slug(g)}.html", game(g))
for k in GUIDES: wr(f"play/{k}.html", guide(k))

# an address that doesn't exist (sent by worker/index.js with status 404)
x = page("/404", "Page not found | Kickademy", "This page isn't here. Pick a free sports game, or go back to the front page.", "penalty-duel", [], heroart("penalty-duel", "That one went wide", "This page isn't here. The address may be old or mistyped.", "Or play a penalty now.") + '<section class="sec court"><div class="w"><h2>Where do you want to go?</h2><p class="links" style="margin:0 0 44px"><a class="btn" href="/play">All free games</a><a class="btn q" href="/learn">Learn soccer</a><a class="btn q" href="/app">Open the club app</a><a class="btn q" href="/">Kickademy for clubs</a></p>' + doors(ORDER) + "</div></section>")
x = re.sub(r'<link rel="canonical"[^>]*>\n', "", x).replace('content="index,follow,max-image-preview:large,max-snippet:-1"', 'content="noindex"'); wr("404.html", x)
# ------------------------------------------------------------------ the pages that were here before: same bar, footer and games list, and links to the new ones
def patch(p, more=None):
    t = rd(p); t = re.sub(r'<nav aria-label="Main">[\s\S]*?</nav>', f'<nav aria-label="Main">{NAV}</nav>', t, count=1); t = re.sub(r"<footer>[\s\S]*?</footer>", lambda m: FOOTER, t, count=1)
    t = re.sub(r'<script>window\.KICK_GAMES=[\s\S]*?</script>\s*<script src="/site/js/play\.js\?v=\d+" defer></script>', SCRIPTS, t); t = re.sub(r'<script src="/site/js/games\.js\?v=\d+" defer></script>\s*<script src="/site/js/play\.js\?v=\d+" defer></script>', SCRIPTS, t); t = re.sub(r"/site/play\.css\?v=\d+", "/site/play.css?v=4", t)
    if more: t = more(t)
    wr(p, t)
def first(g):
    def f(t):
        t = re.sub(r'<p class="crumb"><a href="/play">[^<]*</a> / (?:<a href="/play/soccer">Soccer games</a> / )?', '<p class="crumb"><a href="/play">Free games</a> / <a href="/play/soccer">Soccer games</a> / ', t, count=1)
        t = re.sub(r'<section class="sec court(?: b)?"><div class="w"><h2>More free soccer games</h2>[\s\S]*?</section>', lambda m: f'<section class="sec court b"><div class="w"><h2>More free soccer games</h2>{tiles(mates(g))}<h2 class="h2b">Similar games in other sports</h2>{tiles(kin(g))}<p class="links"><a class="btn q" href="/play/soccer">All {len(SP["soccer"]["games"])} soccer games</a><a class="btn q" href="/play">All free games</a></p></div></section>', t, count=1)
        m = re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', t); d = json.loads(m[1])
        d["@graph"] = [x for x in d["@graph"] if x["@type"] != "BreadcrumbList"] + [crumbs([("Soccer games", "/play/soccer"), (name(g), "/play/" + g)])]; d["@graph"][0] = ORG
        return t.replace(m[0], '<script type="application/ld+json">' + json.dumps(d, ensure_ascii=False, separators=(",", ":")) + "</script>")
    return f
for g in FIRST: patch(f"play/{g}.html", first(g))
patch("play/safety.html", lambda t: t.replace("Free soccer games</a> / Safety", "Free games</a> / Safety")); patch("learn.html")
for f in sorted(os.listdir(os.path.join(A, "learn"))):
    if f.endswith(".html"): patch("learn/" + f)
# the club pages: every game picture there leads to its page
for p in ("soccer", "basketball", "karate", "hockey", "baseball", "flag-football", "swim"):
    t = rd(p + ".html"); n = 0
    def f(m):
        global n
        g = m[2]
        if g not in COPY: return m[0]
        n += 1; return f'{m[1]}{m[3]}<figcaption><a href="/play/{slug(g)}" style="color:inherit">{re.sub("<[^>]*>", "", m[4])}</a></figcaption>'
    t = re.sub(r'(<figure><img src="/game/)([a-z0-9-]+)(/cover[^>]*>)<figcaption>([\s\S]*?)</figcaption>', lambda m: f(type("M", (), {"__getitem__": lambda s, i: [m[0], m[1] + m[2], m[2], m[3], m[4]][i]})()), t); s = "swimming" if p == "swim" else p
    a = f'<a href="/play/{s}">Free {LOVE[s]} games</a>'
    if a not in t: t = t.replace('<a href="/">Kickademy for every club</a>', a + ' · <a href="/">Kickademy for every club</a>', 1)
    print(p, "links", n, a in t); wr(p + ".html", t)
# the story pages of each sport
for p in ("basketball", "karate", "hockey", "baseball", "flag-football"):
    for f in sorted(os.listdir(os.path.join(A, p))):
        if f.endswith(".html"):
            t = rd(f"{p}/{f}"); a = f'<a href="/play/{p}">Free {LOVE[p]} games</a>'
            if a not in t: t = re.sub(r'<footer><div class="w">', lambda m: m[0] + a, t, count=1); assert a in t, (p, f); wr(f"{p}/{f}", t)
# the front page: a door to every sport
h = rd("home.html"); box = f'''<!-- free games (scripts/play_build.py) -->
  <section class="play" id="play"><div class="wrap"><div class="box">{pic("city", "(max-width:1200px) 100vw, 1180px")}
    <h2>Kids play here. Free.</h2><p>{TOTAL} free 3D sports games that run in the browser. No download, no ads, no sign-up. Most of them teach a real skill.</p><a class="btn go" href="/play">See all free games</a>
    <ul>''' + "".join(f'<li><a href="/play/{s}">{pic(SP[s]["hero"], "(max-width:620px) 45vw, 160px")}<span>{SP[s]["n"]} games</span></a></li>' for s in ORDER) + "</ul>\n  </div></div></section><!-- /free games -->"
h, n = re.subn(r"<!-- free games [\s\S]*?<!-- /free games -->", lambda m: box, h); assert n == 1; wr("home.html", h)
# ------------------------------------------------------------------ sitemap and llms.txt
urls = [("/play", 1.0, ["city"]), *[(f"/play/{s}", .9, [SP[s]["hero"]]) for s in ORDER], *[(f"/play/{slug(g)}", .8, [g]) for g in COPY], *[(f"/play/{k}", .7, []) for k in GUIDES]]
x = rd("sitemap.xml"); x = re.sub(r"<!-- games pages[\s\S]*?<!-- /games pages -->\n?", "", x); x = re.sub(r"<url><loc>https://kickademy\.ca/play</loc>[\s\S]*?</url>\n?", "", x, count=1)
b = "<!-- games pages (scripts/play_build.py) -->\n" + "".join(f"<url><loc>{SITE}{u}</loc><lastmod>{DAY}</lastmod><priority>{p}</priority>" + "".join(f"<image:image><image:loc>{img1(g)}</image:loc></image:image>" for g in i) + "</url>\n" for u, p, i in urls) + "<!-- /games pages -->\n"
i = x.index("</loc>"); i = x.index("</url>", i) + 6; x = x[:i] + "\n" + b + x[i:].lstrip("\n"); wr("sitemap.xml", x)
t = rd("llms.txt"); firsttext = {m[1]: m[0] for m in re.finditer(r"- \[[^\]]*\]\(https://kickademy\.ca/play/([a-z0-9-]+)\): [^\n]*", t)}
g1 = ["## Free sports games", f"- [All {TOTAL} free games]({SITE}/play): every game, the leaderboard and answers for parents", f"- [Kickademy City]({SITE}/play/kickademy-city): {COPY['city'][4]}"]
for k, G in GUIDES.items(): g1.append(f"- [{G['h']}]({SITE}/play/{k}): {G['lead']}")
g1.append(firsttext.get("safety", f"- [Safety and privacy]({SITE}/play/safety): what is kept about a child and how to delete it"))
for s in ORDER:
    g1 += ["", f"## Free {LOVE[s]} games", f"- [{SP[s]['h']}]({SITE}/play/{s}): {SP[s]['a']}"] + [firsttext[g] if g in FIRST else f"- [{name(g)}]({SITE}/play/{slug(g)}): {COPY[g][4]}" for g in SP[s]["games"]]
t = re.sub(r"## Free (?:soccer|sports) games\n[\s\S]*?(?=## Learn soccer by playing)", lambda m: "\n".join(g1) + "\n\n", t, count=1)
t = re.sub(r"> Kickademy \(kickademy\.ca\)[^\n]*", f"> Kickademy (kickademy.ca) is a collection of {TOTAL} free 3D sports games for kids that run in the browser, in soccer, basketball, karate, hockey, baseball, flag football, swimming and fitness. It also has free soccer lessons, and a club app for small and medium youth sports clubs in Ontario, Canada. Made by InfraAI in Holland Landing, Ontario.", t, count=1)
full = f"- [Everything on one page]({SITE}/llms-full.txt): all games with how to play, what kids practise and questions\n"
if "llms-full.txt" not in t: t = t.replace("## Free sports games\n", "## Free sports games\n" + full, 1)
wr("llms.txt", t)
# llms-full.txt: the words of every game, sport and guide page, and of the lessons
import html as H
def words(p):
    x = re.search(r"<main[^>]*>([\s\S]*?)</main>", rd(p)); x = x[1] if x else ""
    x = re.sub(r"<section class=\"sec court(?: b)?\" id=\"(?:games|top)\">[\s\S]*?</section>", "", x); x = re.sub(r"<(script|style|svg|button|figure|form)[\s\S]*?</\1>|<p class=\"(?:crumb|links|none)\"[\s\S]*?</p>|<section class=\"sec coach\">[\s\S]*?</section>|<article class=\"tile\"[\s\S]*?</article>|<div class=\"(?:doors|find)\"[\s\S]*?</div>", "", x)
    x = re.sub(r"<h1[^>]*>", "\n\n# ", x); x = re.sub(r"<h2[^>]*>", "\n\n## ", x); x = re.sub(r"<(?:h3|summary)[^>]*>", "\n\n### ", x); x = re.sub(r"<li[^>]*>", "\n- ", x); x = re.sub(r"</dt>", ": ", x); x = re.sub(r"</?(?:p|dt|tr|div|ul|ol|section|details)[^>]*>|</h\d>|</summary>", "\n", x); x = re.sub(r"</t[hd]>", " | ", x)
    x = H.unescape(re.sub(r"<[^>]+>", "", x)); x = re.sub(r"[ \t]+", " ", x); x = re.sub(r" *\n *", "\n", x); x = re.sub(r"\n-\n+", "\n- ", x); x = re.sub(r"(?m)^#+ (?:More free .*|Similar games in other sports|All sports|Games in other sports|See it in play)$", "", x); return re.sub(r"\n{3,}", "\n\n", x).strip()
F = ["play.html"] + [f"play/{s}.html" for s in ORDER] + [f"play/{k}.html" for k in GUIDES] + [f"play/{slug(g)}.html" for g in ALL] + ["play/safety.html", "learn.html"] + sorted("learn/" + f for f in os.listdir(os.path.join(A, "learn")) if f.endswith(".html"))
wr("llms-full.txt", re.search(r"^# [\s\S]*?(?=\n## )", t)[0] + "\n\nThis file holds the full text of the free games and the free soccer lessons. The short list of pages is at " + SITE + "/llms.txt\n\n" + "\n\n".join(f"<!-- {SITE}/{p[:-5]} -->\n\n{words(p)}" for p in F) + "\n")
print("pages", 1 + len(ORDER) + len(COPY) + len(GUIDES), "games", TOTAL)

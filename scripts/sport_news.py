"""Stories of the newer sports: news/content/<sport>/*.json -> <sport>/<slug>.html, <sport>/stories.html, their cards in
news-data/index.json (the News tab of those clubs) and their lines in sitemap.xml. Run: python3 scripts/sport_news.py karate
The pictures are our own 3D children, never the real person."""
import json, os, re, sys

SPORTS = {
    "karate": {"name": "Karate", "clubs": "karate dojos", "pics": "karate", "pre": "ka-", "bg": "#121316", "bg2": "#1f2126", "accent": "#ffffff", "deep": "#b01c26", "soft": "#f3f2ee", "line": "#17181c", "at": "in the dojo", "card": "Good to know",
               "groups": [("current", "Champions"), ("legend", "Great teachers"), ("history", "How it all began")],
               "title": "Karate stories for kids: champions, teachers and history", "desc": "Short karate stories for children to read or listen to: Grace Lau, Ryo Kiyuna, Sandra Sánchez, Gichin Funakoshi, the father of Canadian karate, and where the belts come from.",
               "lede": "short stories about champions, great teachers and how karate began. Each one ends with something to try and a small quiz."},
    "baseball": {"name": "Baseball", "clubs": "baseball clubs", "pics": "baseball", "pre": "ba-", "bg": "#241009", "bg2": "#46251a", "accent": "#ffe2ae", "deep": "#b81a28", "soft": "#fbf6ec", "line": "#2a1218", "at": "on the diamond", "card": "Player card",
               "groups": [("current", "Stars of today"), ("legend", "Legends"), ("history", "How it all began")],
               "title": "Baseball stories for kids: stars, legends and history", "desc": "Short baseball stories for children to read or listen to: Shohei Ohtani, Vladimir Guerrero Jr., Jackie Robinson in Montreal, Fergie Jenkins, and the old game in Beachville, Ontario.",
               "lede": "short stories about players of today, legends and how baseball began. Each one ends with something to try and a small quiz."},
    "flag-football": {"name": "Flag football", "clubs": "flag football clubs", "pics": "flag-football", "pre": "ff-", "bg": "#1c0f38", "bg2": "#382466", "accent": "#ffc629", "deep": "#5a2ab8", "soft": "#f6f3fd", "line": "#2a1458", "at": "on the field", "card": "Player card",
               "groups": [("current", "Stars of today"), ("legend", "Legends"), ("history", "How it all began")],
               "title": "Flag football stories for kids: stars, legends and history", "desc": "Short football stories for children to read or listen to: Sara Parker and Canada’s world title, Diana Flores, the Brown twins from London, Ontario, the first huddle and the Fog Bowl.",
               "lede": "short stories about players of today, legends and how the game began. Each one ends with something to try and a small quiz."},
    "hockey": {"name": "Hockey", "clubs": "hockey clubs", "pics": "hockey", "pre": "ho-", "bg": "#33080f", "bg2": "#5c1826", "accent": "#bfe8ff", "deep": "#b20d28", "soft": "#f3f9fd", "line": "#4a0f1a", "at": "on the ice", "card": "Player card",
               "groups": [("current", "Stars of today"), ("legend", "Legends"), ("history", "How it all began")],
               "title": "Hockey stories for kids: stars, legends and history", "desc": "Short hockey stories for children to read or listen to: Marie-Philip Poulin, Connor McDavid’s paint cans, Sidney Crosby’s dryer, Willie O’Ree’s secret, the first goalie mask and the longest game.",
               "lede": "short stories about players of today, legends and how hockey began. Each one ends with something to try and a small quiz."},
}

def build(N, sp):
    Z = SPORTS[sp]
    e, SITE = N.e, N.SITE
    D = os.path.join(N.CONTENT, sp); S = sorted((N.load(os.path.join(D, f)) for f in os.listdir(D) if f.endswith(".json")), key=lambda d: d["order"])
    M = os.path.join(D, "..", "..", "audio-%s.json" % sp); dur = N.load(M) if os.path.exists(M) else {}
    N.DUR.update(dur)
    GROUPS = Z["groups"]
    img = lambda d: "/media/%s/%s.webp" % (Z["pics"], d["slug"])
    card = lambda d: '<a class="card" href="/%s/%s"><div class="pic" style="aspect-ratio:16/10"><img src="%s" alt="" loading="lazy" width="1200" height="750"></div><div class="tx"><b>%s</b><small>%s</small></div></a>' % (sp, d["slug"], img(d), e(d["name"]), e(d["sub"]))
    STYLE = ('<style>:root{--night:%(bg)s;--night-2:%(bg2)s;--gold:%(accent)s;--grass:%(deep)s;--court:%(deep)s}body,.top{background:%(bg)s}.card .pic{background:%(bg2)s}.art-hero .photo{aspect-ratio:16/10;max-width:560px}.photo img{object-position:50%% 50%%}'
             '.tryit{margin-top:22px;background:%(soft)s;color:#1a1410;border:3px solid %(line)s;border-radius:16px;padding:18px 22px;font-size:18px;font-weight:700}.tryit span{display:block;font:900 12px/1 var(--body);letter-spacing:.1em;text-transform:uppercase;color:%(deep)s;margin-bottom:7px}.grid.wide{grid-template-columns:repeat(auto-fill,minmax(240px,1fr))}</style>') % Z
    was = N.NAV; N.NAV = [("/%s/stories" % sp, "Stories"), ("/" + sp, "Kickademy for " + Z["name"].lower()), ("/news", "Football news")]
    fix = lambda h: h.replace('<a class="logo" href="/news">', '<a class="logo" href="/%s/stories">' % sp).replace('content="#0b102e"', 'content="%s"' % Z["bg"]).replace(
        re.search(r"<footer>.*?</footer>", h, re.S).group(0), '<footer><div class="w"><a href="/' + sp + '/stories">' + Z["name"] + ' stories</a><a href="/' + sp + '">Kickademy for ' + Z["clubs"] + '</a><a href="/news">Football news</a><a href="/">Kickademy</a>'
        '<p>' + Z["name"] + ' stories for young fans, to read or to listen to. Made by Kickademy (InfraAI) in Holland Landing, Ontario, Canada. The pictures show invented characters from our games, not the real people.</p></div></footer>')
    for i, d in enumerate(S):
        path = "/%s/%s" % (sp, d["slug"]); key = path[1:]
        crumbs = [(Z["name"], "/%s/stories" % sp), (d["name"], path)]
        same = [x for x in S if x["kind"] == d["kind"] and x is not d]; j = [x for x in S if x["kind"] == d["kind"]].index(d); more = [same[(j + k) % len(same)] for k in range(3)]
        dl = "".join("<dt>%s</dt><dd>%s</dd>" % (e(Z.get("facts", {}).get(k, k)), e(v)) for k, v in d["facts"].items())
        person = d["kind"] != "history"
        body = f"""{STYLE}<div class="w art"><div class="art-hero"><div>{N.crumbs_html(crumbs)}<p class="kick">{e(dict(GROUPS)[d["kind"]])}</p><h1>{e(d["name"])}</h1><p class="sub">{e(d["sub"])}</p></div>
<figure class="photo"><img src="{img(d)}" alt="A child from our games {'tries a move like ' + e(d['name']) if person else Z['at']}" width="1200" height="750" fetchpriority="high"></figure></div>
<article class="sheet"><div class="cols"><div>
{N.listen(key, "Listen to the story")}
{N.story_html(d["story"])}
<p class="tryit"><span>Try it yourself</span>{e(d["try_it"])}</p>
{N.fun_html(d["fun_facts"])}
{N.quiz_html(key, d["quiz"])}
<h2>More stories</h2><div class="grid wide">{"".join(card(x) for x in more)}</div>
{N.sources_html(d["sources"])}
</div><aside><div class="facts"><h3>{Z['card'] if person else 'Good to know'}</h3><dl>{dl}</dl></div></aside></div></article></div>"""
        art = {"@type": "Article", "@id": SITE + path + "#article", "headline": d["title"], "description": d["description"], "url": SITE + path, "inLanguage": "en", "datePublished": "2026-12-26", "dateModified": N.TODAY,
               "author": N.ORG, "publisher": N.ORG, "image": SITE + img(d), "isAccessibleForFree": True, "articleSection": Z["name"], "audience": {"@type": "Audience", "audienceType": "Children aged 8 to 14 and their families"}}
        if person: art["about"] = {"@type": "Person", "name": d["name"]}
        au = N.audio_ld(key, d["name"])
        if au: art["audio"] = au
        N.write("%s/%s.html" % (sp, d["slug"]), fix(N.page(path, d["title"], d["description"], body, "/%s/stories" % sp, SITE + img(d), {"@context": "https://schema.org", "@graph": [art, N.crumbs_ld(crumbs)]})))
    title = Z["title"]; desc = Z["desc"]
    parts = "".join('<h2 style="margin:34px 0 14px">%s</h2><div class="grid wide">%s</div>' % (e(n), "".join(card(d) for d in S if d["kind"] == k)) for k, n in GROUPS)
    body = f"""{STYLE}<section class="hub"><div class="w">{N.crumbs_html([(Z["name"], "/" + sp), ("Stories", "/%s/stories" % sp)])}<span class="kick">Read or listen</span><h1>{Z['name']} stories</h1><p class="lede">{len(S)} {Z['lede']}</p></div></section><div class="w section">{parts}</div>"""
    ld = {"@context": "https://schema.org", "@graph": [{"@type": "CollectionPage", "url": SITE + "/%s/stories" % sp, "name": title, "description": desc, "publisher": N.ORG, "dateModified": N.TODAY,
          "mainEntity": {"@type": "ItemList", "numberOfItems": len(S), "itemListElement": [{"@type": "ListItem", "position": i + 1, "url": SITE + "/%s/%s" % (sp, d["slug"]), "name": d["name"]} for i, d in enumerate(S)]}}]}
    N.write("%s/stories.html" % sp, fix(N.page("/%s/stories" % sp, title, desc, body, "/%s/stories" % sp, SITE + "/media/%s-og.jpg" % Z["pics"], ld, og_type="website"))); N.NAV = was
    p = os.path.join(N.ASSETS, "news-data", "index.json"); x = N.load(p)
    x["items"] = [i for i in x["items"] if i.get("sport") != sp] + [{"kind": Z["pre"] + d["kind"], "sport": sp, "slug": d["slug"], "title": d["name"], "sub": d["sub"], "path": "/%s/%s" % (sp, d["slug"]), "img": img(d), "audio": dur.get(sp + "/" + d["slug"])} for d in S]
    json.dump(x, open(p, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    p = os.path.join(N.ASSETS, "sitemap.xml"); xml = open(p, encoding="utf-8").read()
    u = lambda p, w: "<url><loc>%s/%s</loc><lastmod>%s</lastmod><priority>%s</priority></url>" % (SITE, p, N.TODAY, w)
    urls = [u(sp, "0.8"), u(sp + "/stories", "0.8")] + [u("%s/%s" % (sp, d["slug"]), "0.6") for d in S]
    block = "<!-- %s pages (scripts/sport_news.py) -->\n" % sp + "\n".join(urls) + "\n<!-- /%s pages -->\n" % sp
    xml = re.sub(r"<!-- %s pages.*?<!-- /%s pages -->\n" % (sp, sp), "", xml, flags=re.S).replace("</urlset>", block + "</urlset>"); open(p, "w", encoding="utf-8").write(xml)
    print(sp, "stories:", len(S), "with audio:", len(dur))

if __name__ == "__main__":
    import news_build
    for x in sys.argv[1:] or list(SPORTS): build(news_build, x)

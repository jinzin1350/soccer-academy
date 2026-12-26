"""The basketball stories: news/content/basketball/*.json -> basketball/<slug>.html, basketball/stories.html,
their cards in news-data/index.json (the News tab of basketball academies) and their lines in sitemap.xml.
Called at the end of news_build.py. The pictures are our own 3D children trying the player's move, never the player."""
import json, os, re

def build(N):
    e, SITE = N.e, N.SITE
    D = os.path.join(N.CONTENT, "basketball"); S = sorted((N.load(os.path.join(D, f)) for f in os.listdir(D) if f.endswith(".json")), key=lambda d: d["order"])
    M = os.path.join(D, "..", "..", "audio-basketball.json"); dur = N.load(M) if os.path.exists(M) else {}
    N.DUR.update(dur)
    GROUPS = [("current", "Stars of today"), ("legend", "Legends"), ("history", "How it all began")]
    img = lambda d: "/media/hoops/%s.webp" % d["slug"]
    card = lambda d: '<a class="card" href="/basketball/%s"><div class="pic" style="aspect-ratio:16/10"><img src="%s" alt="" loading="lazy" width="1200" height="750"></div><div class="tx"><b>%s</b><small>%s</small></div></a>' % (d["slug"], img(d), e(d["name"]), e(d["sub"]))
    STYLE = ('<style>:root{--night:#0b1730;--night-2:#14244a;--gold:#ff8a3d;--grass:#c84a08}body{background:#0b1730}.art-hero .photo{aspect-ratio:16/10;max-width:560px}.photo img{object-position:50%% 50%%}'
             '.tryit{margin-top:22px;background:#fff1e6;color:#2a1002;border:3px solid #ff8a3d;border-radius:16px;padding:18px 22px;font-size:18px;font-weight:700}.tryit span{display:block;font:900 12px/1 var(--body);letter-spacing:.1em;text-transform:uppercase;color:#b03f04;margin-bottom:7px}.grid.wide{grid-template-columns:repeat(auto-fill,minmax(240px,1fr))}</style>').replace("%%", "%")
    was = N.NAV; N.NAV = [("/basketball/stories", "Stories"), ("/basketball", "Kickademy for basketball"), ("/news", "Football news")]
    fix = lambda h: h.replace('<a class="logo" href="/news">', '<a class="logo" href="/basketball/stories">').replace('content="#0b102e"', 'content="#0b1730"').replace(
        re.search(r"<footer>.*?</footer>", h, re.S).group(0), '<footer><div class="w"><a href="/basketball/stories">Basketball stories</a><a href="/basketball">Kickademy for basketball clubs</a><a href="/news">Football news</a><a href="/">Kickademy</a>'
        '<p>Basketball stories for young fans, to read or to listen to. Made by Kickademy (InfraAI) in Holland Landing, Ontario, Canada. The pictures show invented children from our games, not the real players.</p></div></footer>')
    for i, d in enumerate(S):
        path = "/basketball/" + d["slug"]; key = "basketball/" + d["slug"]
        crumbs = [("Basketball", "/basketball/stories"), (d["name"], path)]
        same = [x for x in S if x["kind"] == d["kind"] and x is not d]; j = [x for x in S if x["kind"] == d["kind"]].index(d); more = [same[(j + k) % len(same)] for k in range(3)]
        dl = "".join("<dt>%s</dt><dd>%s</dd>" % (e({"In3x3": "In 3x3"}.get(k, k)), e(v)) for k, v in d["facts"].items())
        person = d["kind"] != "history"
        body = f"""{STYLE}<div class="w art"><div class="art-hero"><div>{N.crumbs_html(crumbs)}<p class="kick">{e(dict(GROUPS)[d["kind"]])}</p><h1>{e(d["name"])}</h1><p class="sub">{e(d["sub"])}</p></div>
<figure class="photo"><img src="{img(d)}" alt="A child from our games {'tries the move of ' + e(d['name']) if person else 'on the basketball court'}" width="1200" height="750" fetchpriority="high"></figure></div>
<article class="sheet"><div class="cols"><div>
{N.listen(key, "Listen to the story")}
{N.story_html(d["story"])}
<p class="tryit"><span>Try it yourself</span>{e(d["try_it"])}</p>
{N.fun_html(d["fun_facts"])}
{N.quiz_html(key, d["quiz"])}
<h2>More stories</h2><div class="grid wide">{"".join(card(x) for x in more)}</div>
{N.sources_html(d["sources"])}
</div><aside><div class="facts"><h3>{'Player card' if person else 'Good to know'}</h3><dl>{dl}</dl></div></aside></div></article></div>"""
        art = {"@type": "Article", "@id": SITE + path + "#article", "headline": d["title"], "description": d["description"], "url": SITE + path, "inLanguage": "en", "datePublished": "2026-12-26", "dateModified": N.TODAY,
               "author": N.ORG, "publisher": N.ORG, "image": SITE + img(d), "isAccessibleForFree": True, "articleSection": "Basketball", "audience": {"@type": "Audience", "audienceType": "Children aged 8 to 14 and their families"}}
        if person: art["about"] = {"@type": "Person", "name": d["name"]}
        au = N.audio_ld(key, d["name"])
        if au: art["audio"] = au
        N.write("basketball/%s.html" % d["slug"], fix(N.page(path, d["title"], d["description"], body, "/basketball/stories", SITE + img(d), {"@context": "https://schema.org", "@graph": [art, N.crumbs_ld(crumbs)]})))
    title = "Basketball stories for kids: players, legends and history"
    desc = "Short basketball stories for children to read or listen to: Shai Gilgeous-Alexander, Stephen Curry, A’ja Wilson, Michael Jordan, Hamed Haddadi, and how a Canadian invented the game."
    parts = "".join('<h2 style="margin:34px 0 14px">%s</h2><div class="grid wide">%s</div>' % (e(n), "".join(card(d) for d in S if d["kind"] == k)) for k, n in GROUPS)
    body = f"""{STYLE}<section class="hub"><div class="w">{N.crumbs_html([("Basketball", "/basketball"), ("Stories", "/basketball/stories")])}<span class="kick">Read or listen</span><h1>Basketball stories</h1><p class="lede">{len(S)} short stories about the players, the legends and how the game began. Each one ends with a move to try and a small quiz.</p></div></section><div class="w section">{parts}</div>"""
    ld = {"@context": "https://schema.org", "@graph": [{"@type": "CollectionPage", "url": SITE + "/basketball/stories", "name": title, "description": desc, "publisher": N.ORG, "dateModified": N.TODAY,
          "mainEntity": {"@type": "ItemList", "numberOfItems": len(S), "itemListElement": [{"@type": "ListItem", "position": i + 1, "url": SITE + "/basketball/" + d["slug"], "name": d["name"]} for i, d in enumerate(S)]}}]}
    N.write("basketball/stories.html", fix(N.page("/basketball/stories", title, desc, body, "/basketball/stories", SITE + "/media/hoops-og.jpg", ld, og_type="website"))); N.NAV = was
    p = os.path.join(N.ASSETS, "news-data", "index.json"); x = N.load(p)
    x["items"] = [i for i in x["items"] if i.get("sport") != "basketball"] + [{"kind": "bb-" + d["kind"], "sport": "basketball", "slug": d["slug"], "title": d["name"], "sub": d["sub"], "path": "/basketball/" + d["slug"], "img": img(d), "audio": dur.get("basketball/" + d["slug"])} for d in S]
    json.dump(x, open(p, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    p = os.path.join(N.ASSETS, "sitemap.xml"); xml = open(p, encoding="utf-8").read()
    urls = ["<url><loc>%s/basketball</loc><priority>0.8</priority></url>" % SITE, "<url><loc>%s/basketball/stories</loc><lastmod>%s</lastmod><priority>0.8</priority></url>" % (SITE, N.TODAY)] + ["<url><loc>%s/basketball/%s</loc><lastmod>%s</lastmod><priority>0.6</priority></url>" % (SITE, d["slug"], N.TODAY) for d in S]
    block = "<!-- basketball pages (scripts/hoops_news.py) -->\n" + "\n".join(urls) + "\n<!-- /basketball pages -->\n"
    xml = re.sub(r"<!-- basketball pages.*?<!-- /basketball pages -->\n", "", xml, flags=re.S).replace("</urlset>", block + "</urlset>"); open(p, "w", encoding="utf-8").write(xml)
    print("basketball stories:", len(S), "with audio:", len(dur))

if __name__ == "__main__":   # only the basketball pages; the football stories keep their own "last checked" date
    import news_build; build(news_build)

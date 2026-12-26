import re
P='/home/claude/pitch/'; R='/home/claude/soccer-academy/'; A=R+'app/src/main/assets/'
def ed(p,L):
    s=open(p,encoding='utf-8').read()
    for a,b in L:
        if b in s and a in b: print('already',p,b[:50]); continue
        assert a in s,(p,a[:90]); s=s.replace(a,b,1)
    open(p,'w',encoding='utf-8').write(s)
SK=[('throwing','Passing','Throwing the ball','Ball to the ear, elbow high, step, throw, thumb to the pocket. 20 easy throws from 8 big steps.'),
('accuracy','Passing','Accuracy','Hang up a towel or draw a square on a wall. How many of 15 throws hit it? Write the number down.'),
('leading','Passing','Leading the runner','Walk past, then jog past. They throw the ball a little in front of you, never behind. 10 each way.'),
('snap','Passing','Snap and hand-off','10 snaps back to you, 10 hand-offs: one arm high, one arm low, make a pocket for the ball.'),
('catch_high','Catching','High catches','Thumbs together, fingers up. 15 soft throws above the chest. The eyes stay on the ball until it is in the hands.'),
('catch_low','Catching','Low catches','Little fingers together, fingers down, soft knees. 15 throws below the belly.'),
('catch_run','Catching','Catching on the run','They run across in front of you and look over the shoulder. 10 throws, change sides after five.'),
('routes','Running','Routes','Put down one shoe as a cone. Run up, plant the outside foot, turn sharply: slant, out, in, hook. Three times each.'),
('ball_carrying','Running','Carrying the ball','Ball in the elbow, hand over the tip, tight to the ribs. Walk, jog and turn while you try to tap it out.'),
('cuts','Running','Cuts and dodges','Three shoes in a line. Run at each one, one quick step left or right, go. 8 rounds with a rest.'),
('flag_pulling','Defence','Pulling flags','A sock in each side of the trousers. Low knees, eyes on the hips, two hands to the sock. First to five.'),
('stance','Defence','Stance and quick feet','Knees bent, back flat, small steps back and to the sides without crossing the feet. 5 rounds of 20 seconds.'),
('coverage','Defence','Staying with a player','Mirror game: you move left and right, they stay in front of you. 30 seconds, then swap.'),
('rules','Game sense','Rules','At dinner ask one question: how many downs, how many points, where must you pass? Let them explain it to you.'),
('decisions','Game sense','Who is free?','Two people hold up a hand or not. They have two seconds to throw to the one with the hand up. 10 times.'),
('teamwork','Mindset & team','Teamwork and fair play','Ask who helped the team today, before you ask about their own touchdowns.')]
js='  // the standard list for a flag football club\n  const FLAG_SKILLS = [\n'+',\n'.join('    { id: "%s", group: "%s", name: "%s", drill: "%s" }'%x for x in SK)+'\n  ];\n\n'
G=[('flag-rules','First Day on the Field','New to flag football? Start here: the field, four downs, the two flags, and what the referee shows. 50 levels.','gold'),
('flag-throw','Quarterback School','Ball to the ear, step, throw. First the rhythm, then a target, then ahead of a runner. 50 levels.','blue'),
('flag-catch','Sticky Hands','High ball: thumbs together. Low ball: little fingers together. Then on the run. 50 levels.','green'),
('flag-routes','Route Runner','Slant, out, hook, corner, post: read the board, run the line, turn at the cone. 50 levels.','orange'),
('flag-pull','Flag Hunter','Watch the hips, step with the runner and pull the flag at the right moment. 50 levels.','red'),
('flag-run','Flag Dodger','You have the ball. Cut left, cut right, spin, and keep your flags. 50 levels.','pink'),
('flag-read','Open Receiver','A real play: look at everybody, find the free one, throw in time. 50 levels.','blue'),
('flag-plays','Playbook','The coach draws a play. Know the routes, beat the cover, choose the right play. 50 levels.','night'),
('flag-cup','Flag Cup','A short real match: choose a play, throw, run, and then stop them. Five cups, fifty matches.','gold'),
('flag-eye','Coach’s Eye: Flag Football','You are the coach. Watch the player, find the mistake and say how to fix it. 50 levels.','green')]
gj='  const FLAG_GAMES = gameCards([\n'+',\n'.join('    ["%s", "%s", "%s"%s]'%(a,b,c,', 5' if a=='flag-cup' else '') for a,b,c,_ in G)+'\n  ]);\n'
def app():
    s=open(P+'v2/app.js',encoding='utf-8').read(); assert 'FLAG_SKILLS' not in s
    def r(a,b,n=1):
        nonlocal s
        assert a in s,a[:90]; s=s.replace(a,b,n)
    r('  const NEW_SKILLS = { basketball: HOOPS_SKILLS, karate: KARATE_SKILLS, baseball: BASEBALL_SKILLS };',js+'  const NEW_SKILLS = { basketball: HOOPS_SKILLS, karate: KARATE_SKILLS, baseball: BASEBALL_SKILLS, "flag-football": FLAG_SKILLS };')
    r('big: "20 for each new Diamond Cup match you win (up to 5 a day)" }\n','big: "20 for each new Diamond Cup match you win (up to 5 a day)" },\n'+'''    "flag-football": { name: "Flag football", css: "flag", bar: "#1C0F38", kit0: { name: "Royal violet", p: "#5A2AB8", s: "#FFC629", lt: "#FFFFFF", a: "#FFC629" }, team: "Maple Lions", motivation: "Keen on flag football", motivationQ: "How keen is {n} on flag football?", practiceHint: "10 minutes of throwing, catching or pulling flags", game: true,
      bolt: ["media/bolt-flag-football-300.webp", 213], hello: "Let's get you on the field.", coach: "media/flag-football-coach.webp", rules: "flag-football", board: "Touchdown board", earn: "How to earn touchdown points",
      family: ["media/flag-football-family.webp", "100% 20%"], join: "media/flag-football-join.webp",
      kit: "The app and every player's shirt wear these, for you and for every family.", create: "Create your flag football club",
      wear: "flags", news: "Players and the story of the game", big: "20 for each new Flag Cup match you win (up to 5 a day)" }
''')
    r('  // karate students wear a white gi; the belt has the club\'s colour\n','''  // flag football: a shirt with coloured sleeves, a belt, and the two flags hanging from it
  const FLAGTEE = "M13.6 3.6 L26.4 3.6 C30.2 4.4 34.2 6.4 38 10.2 L34 17.4 L30.2 15.4 L30.2 29 L9.8 29 L9.8 15.4 L6 17.4 L2 10.2 C5.8 6.4 9.8 4.4 13.6 3.6 Z";
  function flagShape(body, trim) {
    const g = sv("g", {});
    g.appendChild(sv("path", { d: "M8.6 29.4 L12.6 29.4 L13.6 39.2 L10.2 37.6 L7.4 39.4 Z M27.4 29.4 L31.4 29.4 L32.6 39.4 L29.8 37.6 L26.4 39.2 Z", style: "fill:" + trim }));
    g.appendChild(sv("path", { d: FLAGTEE, style: "fill:" + body }));
    g.appendChild(sv("path", { d: "M6.9 7.2 C5 8 3.4 9 2 10.2 L6 17.4 L9.4 15.6 Z M33.1 7.2 C35 8 36.6 9 38 10.2 L34 17.4 L30.6 15.6 Z M15 3.6 L20 9.2 L25 3.6 L22.9 3.6 L20 6.8 L17.1 3.6 Z", style: "fill:" + trim }));
    g.appendChild(sv("rect", { x: 9.2, y: 27.4, width: 21.6, height: 3, rx: 1.2, fill: "#FFFFFF" }));
    g.appendChild(sv("path", { d: FLAGTEE, fill: "none", stroke: "rgba(255,255,255,.32)", "stroke-width": "1" }));
    return g;
  }
  function flagShirt(p, size) {
    const s = sv("svg", { viewBox: "0 0 40 40", width: size, height: size, class: "shirt flagshirt", "aria-hidden": "true" });
    s.appendChild(flagShape("var(--kit)", "var(--kit-trim)"));
    const num = String((p && p.jersey) || "").trim();
    const label = num || String((p && p.name) || "?").trim().split(/\\s+/).slice(0, 2).map(function (w) { return w.charAt(0); }).join("").toUpperCase();
    const t = sv("text", { x: 20, y: 18.6, "text-anchor": "middle", "dominant-baseline": "central", "font-size": num ? (num.length > 2 ? "9.5" : "13") : "10.5", style: "fill:var(--kit-trim);stroke:var(--kit);stroke-width:2.2;paint-order:stroke" });
    t.textContent = label || "?";
    s.appendChild(t);
    return s;
  }
  // karate students wear a white gi; the belt has the club's colour
''')
    r('    if (sport().wear === "jersey") return jersey(p, size);\n','    if (sport().wear === "jersey") return jersey(p, size);\n    if (sport().wear === "flags") return flagShirt(p, size);\n')
    r('  function kitSwatch(k) {\n','''  function kitSwatch(k) {
    if (sport().wear === "flags") {
      const f = sv("svg", { viewBox: "0 0 40 40", "aria-hidden": "true" });
      f.appendChild(flagShape(k.p, k.s));
      return f;
    }
''')
    r('  const NEW_GAMES = { basketball: HOOPS_GAMES, karate: KARATE_GAMES, baseball: BASEBALL_GAMES };',gj+'  const NEW_GAMES = { basketball: HOOPS_GAMES, karate: KARATE_GAMES, baseball: BASEBALL_GAMES, "flag-football": FLAG_GAMES };')
    i=s.index('    if (sport().wear === "jersey") {\n      svg.innerHTML'); s=s[:i]+'''    if (sport().wear === "flags") {
      svg.innerHTML = '<path d="M2.2 21.8C.8 13 4.200 3.600 21.800 2.200 23.200 11 19.800 20.400 2.200 21.800Z" fill="#9A4A22" stroke="#1C0F38" stroke-width="1.5"/><path d="M8.300 15.700l7.400-7.400M9.700 12.300l2 2M11.400 10.600l2 2M13.100 8.900l2 2" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/><path d="M3.400 15.500l5.100 5.100M15.500 3.400l5.100 5.100" stroke="#fff" stroke-width="1.6"/>';
      return svg;
    }
'''+s[i:]
    r('["ba-legend", "Legends"], ["ba-history", "History"]] };','["ba-legend", "Legends"], ["ba-history", "History"]], "flag-football": [["ff-current", "Stars of today"], ["ff-legend", "Legends"], ["ff-history", "History"]] };')
    r('"base-eye": "Coach’s Eye: Baseball" };','"base-eye": "Coach’s Eye: Baseball",\n    '+', '.join('"%s": "%s"'%(a,b) for a,b,_,_ in G)+' };')
    m=re.search(r'"karate-rules": "gold".*\n.*"base-rules": "[a-z]+"[^\n]*',s) or re.search(r'"base-rules": "(gold|red|blue|green)"[^\n]*',s); assert m; t=m.group(0); k=t.rstrip(); cut=k.rfind('"'); s=s.replace(t,k[:cut+1]+',\n    '+', '.join('"%s": "%s"'%(a,d) for a,_,_,d in G)+k[cut+1:]+t[len(k):],1)
    open(P+'v2/app.js','w',encoding='utf-8').write(s)
    ed(P+'v2/style.css',[('  /* ---------- karate: white and black','''  /* ---------- flag football: violet and gold, white lines on the field ---------- */
  html.flag {
    --paper: #1C0F38; --card: #2A1A50; --raised: #382466; --soft: #46307C; --line: #5F479C;
    --ink: #FFFFFF; --muted: #CFC5E8;
    --accent: #FFC629; --on-accent: #1C0F38; --accent-rgb: 255, 198, 41;
    --paper-rgb: 28, 15, 56; --paper-top: #41247F;
  }
  html.flag .player-notes { background: #130A28; }
  html.flag .photo-banner p { color: #EEE8FB; }
  html.flag .tabs { background: rgba(28, 15, 56, .97); }
  html.flag .player { background: rgba(13, 7, 28, .97); }
  html.flag .msg.me .time { color: rgba(28, 15, 56, .74); }
  html.flag header.bar {
    background: linear-gradient(180deg, rgba(28, 15, 56, .42) 0%, rgba(28, 15, 56, .78) 62%, var(--paper) 100%), url("/media/flag-football-field.webp") center 60% / cover no-repeat;
  }
  /* ---------- karate: white and black''')])
app() if 'FLAG_SKILLS' not in open(P+'v2/app.js').read() else print('app.js done before')
# the server's outside
ed(R+'worker/index.js',[('/karate and /baseball are the pages','/karate, /baseball and /flag-football are the pages'),('icon: "baseball-" } };','icon: "baseball-" },\n  "flag-football": { bar: "#1C0F38", css: "flag", icon: "flag-football-" } };')])
ed(A+'sw.js',[('karate|baseball|','karate|baseball|flag-football|')])
BL='<a href="/baseball">Kickademy for baseball</a>'; FL=BL+' · <a href="/flag-football">Kickademy for flag football</a>'
for f in ('basketball','soccer','swim'): ed(A+f+'.html',[(BL,FL)])
s=open(R+'scripts/sport_page.py',encoding='utf-8').read()
if '"flag-football"' not in s:
    s=s.replace(BL,FL)
    # on baseball's own page the link to baseball is left out, so flag football goes behind karate
    s=s.replace('<a href="/karate">Kickademy for karate</a> · <a href="/baseball/stories">Baseball stories</a>','<a href="/karate">Kickademy for karate</a> · <a href="/flag-football">Kickademy for flag football</a> · <a href="/baseball/stories">Baseball stories</a>')
    foot='<a href="/karate">Kickademy for karate</a> · '+FL+' · <a href="/basketball/stories">Basketball stories</a>'; assert foot in s
    Z='''"flag-football": {"gp": "flag",
    "colors": {"#f4f6fc": "#f6f3fd", "#0b1730": "#1c0f38", "#ff8a3d": "#ffc629", "#1d3160": "#41247f", "#b4c1de": "#cfc5e8", "#ffb27d": "#ffd766", "#14244a": "#2a1a50", "#b03f04": "#5a2ab8", "#081124": "#120925", "#101f42": "#24143f", "#e8641a": "#6a35d0", "#ffb98a": "#d9c8f7", "#ffe9da": "#eee6fc", "#eef5f9": "#f6f3fd", "#e1eef6": "#ebe4fa"},
    "games": [("cup", "Flag Cup"), ("rules", "First Day on the Field"), ("throw", "Quarterback School"), ("catch", "Sticky Hands"), ("routes", "Route Runner"), ("pull", "Flag Hunter"), ("run", "Flag Dodger"), ("read", "Open Receiver"), ("plays", "Playbook"), ("eye", "Coach’s Eye")],
    "words": [
        ("The app for kids' basketball clubs. Training registers, player progress by skill, ten 3D basketball games", "The app for kids' flag football clubs. Training registers, player progress by skill, ten 3D flag football games that start from zero"),
        ("Kickademy Basketball: the app for kids' basketball clubs", "Kickademy Flag Football: the app for kids' flag football clubs"), ("Kickademy Basketball: small habits, big buckets", "Kickademy Flag Football: small habits, big plays"),
        ("The app for kids' basketball clubs", "The app for kids' flag football clubs"), ('<br>buckets.</h1>', '<br>plays.</h1>'),
        ("Every great shot starts with two good feet.", "Every good pass starts with one small step."), ("EVERY POSSESSION COUNTS / 01", "EVERY DOWN COUNTS / 01"), ("HEAR THE SWISH", "KEEP YOUR FLAGS"),
        ("A coach talking with a young player who holds a basketball, from our 3D games", "A coach next to a young player with a football, from our 3D games"),
        ("on sixteen skills, from dribbling and passing to shooting form and defence.", "on sixteen skills, from passing and catching to routes and pulling flags."),
        ("Two smiling children in orange jerseys, one holding a basketball", "Two cheering children in violet shirts with golden flags"), ("A young player dribbling low with one hand", "A young quarterback with the ball at the ear"),
        ("learn real moves in ten 3D games: dribbling, shooting, lay-ups, passing, defence and 3x3.", "learn real flag football in ten 3D games: the rules, passing, catching, routes, dodging, pulling flags and short matches."), ("Your digital bench", "Your digital sideline"),
        ("Basketball grades from 1 to 5", "Flag football grades from 1 to 5"), ("Shooting form <span", "Passing <span"), ("Dribbling <span class=\\"pill\\">4", "Pulling flags <span class=\\"pill\\">4"), ("Great defence today. Next: elbow under the ball.", "Great catches today. Next: elbow high, then throw."),
        ("Every game teaches a real skill, step by step, in 3D: where the feet go, when the elbow lifts, how the hand follows the ball. Children earn points for your club's own board.", "Your child knows nothing about football? Good. The first game starts with the field, four downs and two flags. The others teach every pass, catch and cut step by step in 3D, and then a short match. No tackling, no contact. Children earn points for your club's own board."),
        ("Ready for tip-off?", "Ready for kickoff?"), ("on the court and at home", "on the field and at home"), ("Before tip-off", "Before the first snap"), ("Who is Kickademy Basketball for?", "Who is Kickademy Flag Football for?"), ("Basketball clubs and academies for children", "Flag football clubs and academies for children"),
        ("replace the standard basketball skills", "replace the standard flag football skills"), ("how keen your child is on basketball, and a few minutes of dribbling or shooting form at home", "how keen your child is on flag football, and a few minutes of throwing, catching or pulling flags at home"),
        ("Small habits. Big buckets.", "Small habits. Big plays."), ("Read basketball stories", "Read football stories"), ("Ready for tip-off", "Ready for kickoff"), ("sport=basketball", "sport=flag-football"), ("Start your basketball club", "Start your flag football club"),
        ("Keen on basketball", "Keen on flag football"), ("Dribbling <span class=\\"pill\\">Done", "Passing <span class=\\"pill\\">Done"), ("child’s basketball journey", "child’s flag football journey"),
        ('@@FOOT', '<a href="/basketball">Kickademy for basketball</a> · <a href="/karate">Kickademy for karate</a> · <a href="/baseball">Kickademy for baseball</a> · <a href="/flag-football/stories">Flag football stories</a>'), ("https://kickademy.ca/basketball", "https://kickademy.ca/flag-football")]}}'''.replace('@@FOOT',foot)
    a='("https://kickademy.ca/basketball", "https://kickademy.ca/baseball")]}}'; assert a in s; s=s.replace(a,a[:-1]+',\n'+Z); open(R+'scripts/sport_page.py','w',encoding='utf-8').write(s)
s=open(R+'scripts/sport_news.py',encoding='utf-8').read()
if '"flag-football"' not in s:
    i=s.index("}\n\ndef build"); s=s[:i]+'''    "flag-football": {"name": "Flag football", "clubs": "flag football clubs", "pics": "flag-football", "pre": "ff-", "bg": "#1c0f38", "bg2": "#382466", "accent": "#ffc629", "deep": "#5a2ab8", "soft": "#f6f3fd", "line": "#2a1458", "at": "on the field", "card": "Player card",
               "groups": [("current", "Stars of today"), ("legend", "Legends"), ("history", "How it all began")],
               "title": "Flag football stories for kids: stars, legends and history", "desc": "Short football stories for children to read or listen to: Sara Parker and Canada’s world title, Diana Flores, the Brown twins from London, Ontario, the first huddle and the Fog Bowl.",
               "lede": "short stories about players of today, legends and how the game began. Each one ends with something to try and a small quiz."},
'''+s[i:]; open(R+'scripts/sport_news.py','w',encoding='utf-8').write(s)
H=A+'home.html'; h=open(H,encoding='utf-8').read()
if '/flag-football' not in h:
    h=h.replace('basketball and baseball clubs and karate dojos','basketball, baseball and flag football clubs and karate dojos').replace('basketball, karate and baseball"','basketball, karate, baseball and flag football"')
    a='.sport.base .more{background:#ffe2ae}.sports .sport.base{grid-column:1/-1}'; assert a in h; h=h.replace(a,'.sport.base .more{background:#ffe2ae}.sport.flag .more{background:#ffc629}')
    a='<a class="chip" href="/baseball"><i style="background:#e8404c"></i>Baseball clubs</a>'; assert a in h; h=h.replace(a,a+'\n        <a class="chip" href="/flag-football"><i style="background:#8a55f0"></i>Flag football clubs</a>')
    F1='<figure><img src="/media/baseball-card-players.webp" alt="A young pitcher letting the ball go, from the Kickademy baseball games" loading="lazy" width="512" height="458"><figcaption>Baseball</figcaption></figure>'; F2='<figure aria-hidden="true"><img src="/media/baseball-card-players.webp" alt="" loading="lazy" width="512" height="458"><figcaption>Baseball</figcaption></figure>'
    for f in (F1,F2): assert f in h; h=h.replace(f,f+'\n      '+f.replace('baseball-card','flag-football-card').replace('A young pitcher letting the ball go, from the Kickademy baseball games','A young quarterback with the ball at the ear, from the Kickademy flag football games').replace('>Baseball<','>Flag football<'))
    a='            <span class="more">Kickademy for baseball →</span>\n          </div>\n        </a>'; assert a in h; h=h.replace(a,a+'''
        <a class="sport flag rise" href="/flag-football">
          <div class="ph"><img src="/media/flag-football-hero.webp" alt="" loading="lazy" width="1672" height="941" style="object-position:70% center"></div>
          <div class="copy">
            <h3>Flag football</h3>
            <p>For flag football clubs: training registers, 16 skills from passing to pulling flags, and ten 3D games that begin with four downs and two flags and end with a real short match. No tackling.</p>
            <span class="more">Kickademy for flag football →</span>
          </div>
        </a>''')
    a='<a href="/baseball">Kickademy for baseball</a></div>'; assert a in h; h=h.replace(a,a[:-6]+'<a href="/flag-football">Kickademy for flag football</a></div>'); a='<a href="/baseball/stories">Baseball stories</a></div>'; assert a in h; h=h.replace(a,a[:-6]+'<a href="/flag-football/stories">Flag football stories</a></div>'); open(H,'w',encoding='utf-8').write(h)
l=open(A+'llms.txt',encoding='utf-8').read()
if 'flag-football' not in l:
    l=l.replace('- [Blog](https://kickademy.ca/blog)','- [Kickademy for flag football clubs](https://kickademy.ca/flag-football): the same for flag football, with ten 3D games that start from zero: rules, passing, catching, routes, dodging, pulling flags, reading a play and short matches, all without contact\n- [Blog](https://kickademy.ca/blog)',1).rstrip('\n')+'\n\n## Flag football stories for kids\n- [Flag football stories](https://kickademy.ca/flag-football/stories): players of today, legends and the history of the game, each with a story, something to try, a quiz and audio\n'; open(A+'llms.txt','w',encoding='utf-8').write(l)
# the database
q=open(P+'migration_baseball.sql').read(); i=q.index('insert into public.game_rules'); head=q[:i].replace("'baseball')","'baseball', 'flag-football')").replace('Kickademy baseball: the fifth sport','Kickademy flag football: the sixth sport'); e=lambda x:x.replace("'","''")
rows=',\n'.join("  ('%s', '%s', 'flag-football', 20, %d, 'for each new %s %s (up to %d a day)', %d)"%(a,e(b),5 if a=='flag-cup' else 3,e(b),'match you win' if a=='flag-cup' else 'level',5 if a=='flag-cup' else 3,90+k) for k,(a,b,_,_) in enumerate(G))
Q=[("ff-points","points",None,60,"Score 60 points in any game"),("ff-video","video",None,1,"Watch a team video to the end"),("ff-tonight","tonight",None,1,"Do Tonight with mom or dad")]+[('ff-'+a[5:],"wins",a,1,('Win a new %s match' if a=='flag-cup' else 'Pass a new %s level')%b) for a,b,_,_ in G]
qr=',\n'.join("  ('%s', 'flag-football', '%s', %s, %d, '%s')"%(k,kd,"'%s'"%g if g else 'null',t,e(x)) for k,kd,g,t,x in Q)
conf1=q[q.index('on conflict (game)'):q.index('insert into public.quest_pool')]; tail=q[q.index('on conflict (key)'):].replace("'''basketball'', ''karate'')', '''basketball'', ''karate'', ''baseball'')'","'''karate'', ''baseball'')', '''karate'', ''baseball'', ''flag-football'')'")
open(P+'migration_flag.sql','w').write(head+'insert into public.game_rules (game, title, sport, points, daily_cap, earn_text, sort) values\n'+rows+'\n'+conf1+'insert into public.quest_pool (key, sport, kind, game, target, title) values\n'+qr+'\n'+tail)
ed(P+'test/rpc_server.js',[("  await db.exec(fs.readFileSync(path.join(__dirname, '..', 'migration_baseball.sql'), 'utf8'));","  await db.exec(fs.readFileSync(path.join(__dirname, '..', 'migration_baseball.sql'), 'utf8'));\n  await db.exec(fs.readFileSync(path.join(__dirname, '..', 'migration_flag.sql'), 'utf8'));"),('baseball|gridiron|','baseball|flag-football|')])

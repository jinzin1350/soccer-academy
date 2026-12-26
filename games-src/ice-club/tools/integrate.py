import re
P='/home/claude/pitch/'; R='/home/claude/soccer-academy/'; A=R+'app/src/main/assets/'
def ed(p,L):
    s=open(p,encoding='utf-8').read()
    for a,b in L:
        if b in s and a in b: print('already',p,b[:50]); continue
        assert a in s,(p,a[:90]); s=s.replace(a,b,1)
    open(p,'w',encoding='utf-8').write(s)
SK=[('forward_skating','Skating','Forward skating','In socks on a smooth floor: low knees, push to the side, glide, bring the foot home. 3 times across the room.'),
('stopping','Skating','Stopping','On the ice, one side at a time: turn the skates sideways and make snow. At home: jump and land sideways with soft knees, 10 times.'),
('crossovers','Skating','Crossovers','Walk around a chair and step the outside foot over the inside foot. 5 rounds each way, knees bent.'),
('backward_skating','Skating','Backward skating','Sit like on a chair, head up, and move backwards with small C steps. Hold their hands for the first rounds.'),
('balance','Skating','Edges and balance','Stand on one leg while you brush your teeth, one minute each side. Then with the eyes closed.'),
('stickhandling','Puck','Stickhandling','A golf ball or a tennis ball on a smooth floor: left, right, soft wrists. 3 minutes, eyes up every few seconds.'),
('puck_protection','Puck','Protecting the puck','They keep the ball on the stick for 20 seconds while you try to touch it. Their body goes between you and the ball.'),
('passing','Puck','Passing','Sweep the ball along the floor to you, 20 times. The stick ends where the ball should go.'),
('receiving','Puck','Receiving a pass','Roll a ball to them, first slowly, then faster. The blade gives a little, so the ball stays. 20 times.'),
('wrist_shot','Shooting','Wrist shot','Into a net or an old blanket: weight from the back foot to the front foot, then roll the wrists. 25 shots.'),
('backhand','Shooting','Backhand','The same with the other side of the blade, from close. 15 shots, low first.'),
('positioning','Game sense','Being in the right place','Watch five minutes of a match together. Ask: where is somebody free? Where would you go?'),
('checking','Defence','Poke and stick checks','You move a ball left and right. They wait, stay low, and poke it away with one long arm. First to five, sticks low.'),
('goalie','Goalie','Goalie basics','Low, wide, hands in front. Throw 20 soft balls: catch high ones, close the feet for low ones.'),
('rules','Game sense','Rules','At dinner ask one question: what is offside? What is icing? Let them explain it with a glass and a coin.'),
('teamwork','Mindset & team','Teamwork and fair play','Ask who passed to them today, and whether they said thank you, before you ask about the goals.')]
js='  // the standard list for a hockey club\n  const ICE_SKILLS = [\n'+',\n'.join('    { id: "%s", group: "%s", name: "%s", drill: "%s" }'%x for x in SK)+'\n  ];\n\n'
G=[('ice-rules','First Day on the Ice','New to hockey? Start here: the rink, the players, offside, icing, and what the referee shows. 50 levels.','gold'),
('ice-skate','Skating School','Push, glide, stop, cross over, go backwards. Find the beat of your skates. 50 levels.','blue'),
('ice-handle','Puck Control','Around the cones, over a stick, past a defender. And your head stays up. 50 levels.','green'),
('ice-pass','Tape to Tape','To a friend, ahead of a friend, off the boards, over a stick. And take it softly. 50 levels.','orange'),
('ice-shot','Shooting School','Aim, load, let it go: low corners, top corners, backhand, and past a goalie. 50 levels.','red'),
('ice-deke','Breakaway','You against the goalie. Pull him to one side, then score on the other. 50 levels.','pink'),
('ice-goalie','The Goalie','Glove, blocker, pads. Stand in the net and let nothing in. 50 levels.','blue'),
('ice-defend','Poke Check','Skate backwards, stay in front, and take the puck with your stick. 50 levels.','night'),
('ice-cup','Ice Cup','A real match, three against three with two goalies. Five cups, fifty matches.','gold'),
('ice-eye','Coach’s Eye: Hockey','You are the coach. Watch the player, find the mistake and say how to fix it. 50 levels.','green')]
gj='  const ICE_GAMES = gameCards([\n'+',\n'.join('    ["%s", "%s", "%s"%s]'%(a,b,c,', 5' if a=='ice-cup' else '') for a,b,c,_ in G)+'\n  ]);\n'
def app():
    s=open(P+'v2/app.js',encoding='utf-8').read(); assert 'ICE_SKILLS' not in s
    def r(a,b,n=1):
        nonlocal s
        assert a in s,a[:90]; s=s.replace(a,b,n)
    r('  const NEW_SKILLS = {',js+'  const NEW_SKILLS = {'); r('"flag-football": FLAG_SKILLS };','"flag-football": FLAG_SKILLS, hockey: ICE_SKILLS };')
    r('big: "20 for each new Flag Cup match you win (up to 5 a day)" }\n','big: "20 for each new Flag Cup match you win (up to 5 a day)" },\n'+'''    hockey: { name: "Hockey", css: "hockey", bar: "#33080F", kit0: { name: "Maple red", p: "#C8102E", s: "#FFFFFF", lt: "#BFE8FF", a: "#0C2F5C" }, team: "Maple Lions", motivation: "Keen on hockey", motivationQ: "How keen is {n} on hockey?", practiceHint: "10 minutes of stickhandling, passing or balance", game: true,
      bolt: ["media/bolt-hockey-300.webp", 213], hello: "Let's get you on the ice.", coach: "media/hockey-coach.webp", rules: "hockey", board: "Goal board", earn: "How to earn goal points",
      family: ["media/hockey-family.webp", "100% 20%"], join: "media/hockey-join.webp",
      kit: "The app and every player's jersey wear these, for you and for every family.", create: "Create your hockey club",
      wear: "sweater", news: "Players and the story of hockey", big: "20 for each new Ice Cup match you win (up to 5 a day)" }
''')
    r('  // flag football: a shirt with coloured sleeves,','''  // hockey: a wide jersey with long sleeves, stripes on the arms and at the hem, and laces at the neck
  const SWEATER = "M14 4 C16 6.4 24 6.4 26 4 C29.6 4.6 32.4 5.8 34 8.2 L38.6 27.4 L32.6 29.4 L30.8 22 L31.6 35 L8.4 35 L9.2 22 L7.4 29.400 L1.4 27.4 L6 8.2 C7.6 5.8 10.4 4.6 14 4 Z";
  function sweaterShape(body, trim) {
    const g = sv("g", {});
    g.appendChild(sv("path", { d: SWEATER, style: "fill:" + body }));
    g.appendChild(sv("path", { d: "M8.65 29.2 L31.35 29.2 L31.5 32 L8.5 32 Z M36.9 20.4 L30.4 20.3 L31.1 23.2 L37.6 23.3 Z M3.1 20.4 L9.6 20.3 L8.9 23.2 L2.400 23.3 Z M14 4 C16 6.4 24 6.4 26 4 L27.6 4.3 C25 8.4 15 8.4 12.4 4.3 Z", style: "fill:" + trim }));
    g.appendChild(sv("path", { d: "M18.4 7 L21.6 9.4 M21.6 7 L18.4 9.4", fill: "none", style: "stroke:" + trim, "stroke-width": "1" }));
    g.appendChild(sv("path", { d: SWEATER, fill: "none", stroke: "rgba(255,255,255,.32)", "stroke-width": "1" }));
    return g;
  }
  function sweater(p, size) {
    const s = sv("svg", { viewBox: "0 0 40 40", width: size, height: size, class: "shirt sweater", "aria-hidden": "true" });
    s.appendChild(sweaterShape("var(--kit)", "var(--kit-trim)"));
    const num = String((p && p.jersey) || "").trim();
    const label = num || String((p && p.name) || "?").trim().split(/\\s+/).slice(0, 2).map(function (w) { return w.charAt(0); }).join("").toUpperCase();
    const t = sv("text", { x: 20, y: 19.4, "text-anchor": "middle", "dominant-baseline": "central", "font-size": num ? (num.length > 2 ? "9.5" : "13") : "10.5", style: "fill:var(--kit-trim);stroke:var(--kit);stroke-width:2.2;paint-order:stroke" });
    t.textContent = label || "?";
    s.appendChild(t);
    return s;
  }
  // flag football: a shirt with coloured sleeves,''')
    r('    if (sport().wear === "flags") return flagShirt(p, size);\n','    if (sport().wear === "flags") return flagShirt(p, size);\n    if (sport().wear === "sweater") return sweater(p, size);\n')
    r('  function kitSwatch(k) {\n','''  function kitSwatch(k) {
    if (sport().wear === "sweater") {
      const h = sv("svg", { viewBox: "0 0 40 40", "aria-hidden": "true" });
      h.appendChild(sweaterShape(k.p, k.s));
      return h;
    }
''')
    r('  const NEW_GAMES = {',gj+'  const NEW_GAMES = {'); r('"flag-football": FLAG_GAMES };','"flag-football": FLAG_GAMES, hockey: ICE_GAMES };')
    r('    if (sport().wear === "flags") {\n      svg.innerHTML','''    if (sport().wear === "sweater") {
      svg.innerHTML = '<path d="M1.6 9.4v5.4c0 3.300 4.700 5.800 10.400 5.800s10.400-2.500 10.400-5.800V9.400Z" fill="#17191F" stroke="#BFE8FF" stroke-width="1.200"/><ellipse cx="12" cy="9.400" rx="10.400" ry="5.400" fill="#2C2F38" stroke="#BFE8FF" stroke-width="1.200"/><path d="M5 15.800v2.400M8.300 17.100v2.400M12 17.500v2.500M15.700 17.100v2.400M19 15.800v2.400" stroke="#5C6270" stroke-width="1.200"/>';
      return svg;
    }
    if (sport().wear === "flags") {
      svg.innerHTML''')
    r('["ff-legend", "Legends"], ["ff-history", "History"]] };','["ff-legend", "Legends"], ["ff-history", "History"]], hockey: [["ho-current", "Stars of today"], ["ho-legend", "Legends"], ["ho-history", "History"]] };')
    r('"flag-eye": "Coach’s Eye: Flag Football" };','"flag-eye": "Coach’s Eye: Flag Football",\n    '+', '.join('"%s": "%s"'%(a,b) for a,b,_,_ in G)+' };')
    r('"flag-cup": "gold", "flag-eye": "green" };','"flag-cup": "gold", "flag-eye": "green",\n    '+', '.join('"%s": "%s"'%(a,d) for a,_,_,d in G)+' };')
    open(P+'v2/app.js','w',encoding='utf-8').write(s)
    ed(P+'v2/style.css',[('  /* ---------- flag football: violet and gold','''  /* ---------- hockey: maple red and the blue of the ice ---------- */
  html.hockey {
    --paper: #33080F; --card: #48101A; --raised: #5C1826; --soft: #702132; --line: #8E3448;
    --ink: #FFFFFF; --muted: #EFC9CF;
    --accent: #BFE8FF; --on-accent: #2B0710; --accent-rgb: 191, 232, 255;
    --paper-rgb: 51, 8, 15; --paper-top: #7A1426;
  }
  html.hockey .player-notes { background: #22050A; }
  html.hockey .photo-banner p { color: #FBE9EC; }
  html.hockey .tabs { background: rgba(51, 8, 15, .97); }
  html.hockey .player { background: rgba(24, 4, 8, .97); }
  html.hockey .msg.me .time { color: rgba(43, 7, 16, .74); }
  html.hockey header.bar {
    background: linear-gradient(180deg, rgba(51, 8, 15, .38) 0%, rgba(51, 8, 15, .76) 62%, var(--paper) 100%), url("/media/hockey-field.webp") center 60% / cover no-repeat;
  }
  /* ---------- flag football: violet and gold''')])
app() if 'ICE_SKILLS' not in open(P+'v2/app.js').read() else print('app.js done before')
ed(R+'worker/index.js',[('/baseball and /flag-football are the pages','/baseball, /flag-football and /hockey are the pages'),('icon: "flag-football-" } };','icon: "flag-football-" },\n  hockey: { bar: "#33080F", css: "hockey", icon: "hockey-" } };')])
ed(A+'sw.js',[('baseball|flag-football|','baseball|flag-football|hockey|')])
FL='<a href="/flag-football">Kickademy for flag football</a>'; HO=FL+' · <a href="/hockey">Kickademy for hockey</a>'
for f in ('basketball','soccer','swim'): ed(A+f+'.html',[(FL,HO)])
s=open(R+'scripts/sport_page.py',encoding='utf-8').read()
if '"hockey"' not in s:
    s=s.replace(FL,HO)
    # on the page of flag football its own link is left out, so hockey goes behind baseball there
    a='<a href="/baseball">Kickademy for baseball</a> · <a href="/flag-football/stories">Flag football stories</a>'; assert a in s; s=s.replace(a,'<a href="/baseball">Kickademy for baseball</a> · <a href="/hockey">Kickademy for hockey</a> · <a href="/flag-football/stories">Flag football stories</a>')
    foot='<a href="/karate">Kickademy for karate</a> · <a href="/baseball">Kickademy for baseball</a> · '+HO+' · <a href="/basketball/stories">Basketball stories</a>'; assert foot in s
    Z='''"hockey": {"gp": "ice",
    "colors": {"#f4f6fc": "#f3f9fd", "#0b1730": "#2b0710", "#ff8a3d": "#bfe8ff", "#1d3160": "#7a1426", "#b4c1de": "#efc9cf", "#ffb27d": "#cfeeff", "#14244a": "#48101a", "#b03f04": "#b20d28", "#081124": "#1c0409", "#101f42": "#3a0a14", "#e8641a": "#c8102e", "#ffb98a": "#f3b9c2", "#ffe9da": "#e2f3fc", "#eef5f9": "#f3f9fd", "#e1eef6": "#dceef8"},
    "games": [("cup", "Ice Cup"), ("rules", "First Day on the Ice"), ("skate", "Skating School"), ("handle", "Puck Control"), ("pass", "Tape to Tape"), ("shot", "Shooting School"), ("deke", "Breakaway"), ("goalie", "The Goalie"), ("defend", "Poke Check"), ("eye", "Coach’s Eye")],
    "words": [
        ("The app for kids' basketball clubs. Training registers, player progress by skill, ten 3D basketball games", "The app for kids' hockey clubs. Training registers, player progress by skill, ten 3D hockey games that start from zero"),
        ("Kickademy Basketball: the app for kids' basketball clubs", "Kickademy Hockey: the app for kids' hockey clubs"), ("Kickademy Basketball: small habits, big buckets", "Kickademy Hockey: small habits, big goals"),
        ("The app for kids' basketball clubs", "The app for kids' hockey clubs"), ('<br>buckets.</h1>', '<br>goals.</h1>'),
        ("Every great shot starts with two good feet.", "Every good goal starts with one long push."), ("EVERY POSSESSION COUNTS / 01", "EVERY SHIFT COUNTS / 01"), ("HEAR THE SWISH", "HEAR THE ICE"),
        ("A coach talking with a young player who holds a basketball, from our 3D games", "A coach on the ice with young players, from our 3D games"),
        ("on sixteen skills, from dribbling and passing to shooting form and defence.", "on sixteen skills, from skating and stopping to passing and the wrist shot."),
        ("Two smiling children in orange jerseys, one holding a basketball", "Two cheering children in red hockey jerseys"), ("A young player dribbling low with one hand", "A young skater with the puck on the stick"),
        ("learn real moves in ten 3D games: dribbling, shooting, lay-ups, passing, defence and 3x3.", "learn real hockey in ten 3D games: the rules, skating, puck control, passing, shooting, goalkeeping and short matches."), ("Your digital bench", "Your digital bench"),
        ("Basketball grades from 1 to 5", "Hockey grades from 1 to 5"), ("Shooting form <span", "Forward skating <span"), ("Dribbling <span class=\\"pill\\">4", "Passing <span class=\\"pill\\">4"), ("Great defence today. Next: elbow under the ball.", "Great skating today. Next: head up with the puck."),
        ("Every game teaches a real skill, step by step, in 3D: where the feet go, when the elbow lifts, how the hand follows the ball. Children earn points for your club's own board.", "Your child knows nothing about hockey? Good. The first game starts with a puck, a stick and the lines on the ice. The others teach every push, pass, shot and save step by step in 3D, and then a short match. No body checks. Children earn points for your club's own board."),
        ("Ready for tip-off?", "Ready for the face-off?"), ("on the court and at home", "on the ice and at home"), ("Before tip-off", "Before the first face-off"), ("Who is Kickademy Basketball for?", "Who is Kickademy Hockey for?"), ("Basketball clubs and academies for children", "Hockey clubs and academies for children"),
        ("replace the standard basketball skills", "replace the standard hockey skills"), ("how keen your child is on basketball, and a few minutes of dribbling or shooting form at home", "how keen your child is on hockey, and a few minutes of stickhandling, passing or balance at home"),
        ("Small habits. Big buckets.", "Small habits. Big goals."), ("Read basketball stories", "Read hockey stories"), ("Ready for tip-off", "Ready for the face-off"), ("sport=basketball", "sport=hockey"), ("Start your basketball club", "Start your hockey club"),
        ("Keen on basketball", "Keen on hockey"), ("Dribbling <span class=\\"pill\\">Done", "Stickhandling <span class=\\"pill\\">Done"), ("child’s basketball journey", "child’s hockey journey"),
        ('@@FOOT', '<a href="/basketball">Kickademy for basketball</a> · <a href="/karate">Kickademy for karate</a> · <a href="/baseball">Kickademy for baseball</a> · @@FL · <a href="/hockey/stories">Hockey stories</a>'), ("https://kickademy.ca/basketball", "https://kickademy.ca/hockey")]}}'''.replace('@@FOOT',foot).replace('@@FL',FL)
    a='("https://kickademy.ca/basketball", "https://kickademy.ca/flag-football")]}}'; assert a in s; s=s.replace(a,a[:-1]+',\n'+Z); open(R+'scripts/sport_page.py','w',encoding='utf-8').write(s)
s=open(R+'scripts/sport_news.py',encoding='utf-8').read()
if '"hockey"' not in s:
    i=s.index("}\n\ndef build"); s=s[:i]+'''    "hockey": {"name": "Hockey", "clubs": "hockey clubs", "pics": "hockey", "pre": "ho-", "bg": "#33080f", "bg2": "#5c1826", "accent": "#bfe8ff", "deep": "#b20d28", "soft": "#f3f9fd", "line": "#4a0f1a", "at": "on the ice", "card": "Player card",
               "groups": [("current", "Stars of today"), ("legend", "Legends"), ("history", "How it all began")],
               "title": "Hockey stories for kids: stars, legends and history", "desc": "Short hockey stories for children to read or listen to: Marie-Philip Poulin, Connor McDavid’s paint cans, Sidney Crosby’s dryer, Willie O’Ree’s secret, the first goalie mask and the longest game.",
               "lede": "short stories about players of today, legends and how hockey began. Each one ends with something to try and a small quiz."},
'''+s[i:]; open(R+'scripts/sport_news.py','w',encoding='utf-8').write(s)
H=A+'home.html'; h=open(H,encoding='utf-8').read()
if '"/hockey"' not in h:
    def r(a,b,n=1):
        global h
        assert a in h,a[:80]; h=h.replace(a,b) if n==0 else h.replace(a,b,n)
    r('basketball, baseball and flag football clubs and karate dojos','basketball, baseball, flag football and hockey clubs and karate dojos',0); r('basketball, karate, baseball and flag football"','basketball, karate, baseball, flag football and hockey"')
    r('.sport.flag .more{background:#ffc629}','.sport.flag .more{background:#ffc629}.sport.ice .more{background:#bfe8ff}.sports .sport.ice{grid-column:1/-1}')
    a='<a class="chip" href="/flag-football"><i style="background:#8a55f0"></i>Flag football clubs</a>'; r(a,a+'\n        <a class="chip" href="/hockey"><i style="background:#bfe8ff"></i>Hockey clubs</a>')
    for alt,ar in (('A young quarterback with the ball at the ear, from the Kickademy flag football games','<figure>'),('','<figure aria-hidden="true">')):
        f=ar+'<img src="/media/flag-football-card-players.webp" alt="'+alt+'" loading="lazy" width="512" height="458"><figcaption>Flag football</figcaption></figure>'; r(f,f+'\n      '+f.replace('flag-football-card','hockey-card').replace(alt or '@@','A young skater with the puck, from the Kickademy hockey games').replace('>Flag football<','>Hockey<'))
    a='            <span class="more">Kickademy for flag football →</span>\n          </div>\n        </a>'; r(a,a+'''
        <a class="sport ice rise" href="/hockey">
          <div class="ph"><img src="/media/hockey-hero.webp" alt="" loading="lazy" width="1672" height="941" style="object-position:70% center"></div>
          <div class="copy">
            <h3>Hockey</h3>
            <p>For hockey clubs: training registers, 16 skills from the first push to the wrist shot, and ten 3D games that begin with a puck and a stick and end with a real match. No body checks.</p>
            <span class="more">Kickademy for hockey →</span>
          </div>
        </a>''')
    r(FL+'</div>',FL+'<a href="/hockey">Kickademy for hockey</a></div>'); r('<a href="/flag-football/stories">Flag football stories</a></div>','<a href="/flag-football/stories">Flag football stories</a><a href="/hockey/stories">Hockey stories</a></div>'); open(H,'w',encoding='utf-8').write(h)
l=open(A+'llms.txt',encoding='utf-8').read()
if 'kickademy.ca/hockey' not in l:
    l=l.replace('- [Blog](https://kickademy.ca/blog)','- [Kickademy for hockey clubs](https://kickademy.ca/hockey): the same for ice hockey, with ten 3D games that start from zero: rules, skating, puck control, passing, shooting, breakaways, goalkeeping, poke checks and three-against-three matches, all without body checks\n- [Blog](https://kickademy.ca/blog)',1).rstrip('\n')+'\n\n## Hockey stories for kids\n- [Hockey stories](https://kickademy.ca/hockey/stories): players of today, legends and the history of hockey, each with a story, something to try, a quiz and audio\n'; open(A+'llms.txt','w',encoding='utf-8').write(l)
q=open(P+'migration_flag.sql').read(); i=q.index('insert into public.game_rules'); head=q[:i].replace("'baseball', 'flag-football')","'baseball', 'flag-football', 'hockey')").replace('Kickademy flag football: the sixth sport','Kickademy hockey: the seventh sport'); assert "'hockey')" in head; e=lambda x:x.replace("'","''")
rows=',\n'.join("  ('%s', '%s', 'hockey', 20, %d, 'for each new %s %s (up to %d a day)', %d)"%(a,e(b),5 if a=='ice-cup' else 3,e(b),'match you win' if a=='ice-cup' else 'level',5 if a=='ice-cup' else 3,110+k) for k,(a,b,_,_) in enumerate(G))
Q=[("ho-points","points",None,60,"Score 60 points in any game"),("ho-video","video",None,1,"Watch a team video to the end"),("ho-tonight","tonight",None,1,"Do Tonight with mom or dad")]+[('ho-'+a[4:],"wins",a,1,('Win a new %s match' if a=='ice-cup' else 'Pass a new %s level')%b) for a,b,_,_ in G]
qr=',\n'.join("  ('%s', 'hockey', '%s', %s, %d, '%s')"%(k,kd,"'%s'"%g if g else 'null',t,e(x)) for k,kd,g,t,x in Q)
conf1=q[q.index('on conflict (game)'):q.index('insert into public.quest_pool')]; tail=q[q.index('on conflict (key)'):]; a="'''karate'', ''baseball'')', '''karate'', ''baseball'', ''flag-football'')'"; assert a in tail; tail=tail.replace(a,"'''baseball'', ''flag-football'')', '''baseball'', ''flag-football'', ''hockey'')'")
open(P+'migration_hockey.sql','w').write(head+'insert into public.game_rules (game, title, sport, points, daily_cap, earn_text, sort) values\n'+rows+'\n'+conf1+'insert into public.quest_pool (key, sport, kind, game, target, title) values\n'+qr+'\n'+tail)
ed(P+'test/rpc_server.js',[("  await db.exec(fs.readFileSync(path.join(__dirname, '..', 'migration_flag.sql'), 'utf8'));","  await db.exec(fs.readFileSync(path.join(__dirname, '..', 'migration_flag.sql'), 'utf8'));\n  await db.exec(fs.readFileSync(path.join(__dirname, '..', 'migration_hockey.sql'), 'utf8'));")])

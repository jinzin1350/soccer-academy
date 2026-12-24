# Kickademy News: content spec (for writers)

Readers: children aged 8 to 14 (and their parents), in Canada. English (Canadian/American spelling: "soccer" is fine
alongside "football"; use "football" mostly, as the app does both). Every story is ALSO read aloud by a warm storyteller
voice, so write to be heard: short sentences, vivid but simple words, a story shape (a scene, a challenge, a turning
point, what we learn). No headings inside the story. No lists inside the story. No emoji. No URLs in story text.
Never mention AI, Claude, chatbots or how the text was made. Original wording only: never copy sentences from
Wikipedia or news sites. Facts must be correct; check anything you are not sure of on the web (Wikipedia, FIFA,
UEFA, club sites, major news). Keep it kind and age-appropriate: no gambling, no violence details, no scandals,
no politics, no injuries described graphically. Today is 24 December 2026. Facts must be true as of today.

Known 2026 facts (checked):
- 2026 World Cup (USA, Canada, Mexico; first with 48 teams): Spain beat Argentina 1-0 after extra time in the final,
  19 July 2026, MetLife Stadium, East Rutherford, New Jersey; Ferran Torres scored in extra time. England beat France
  6-4 for third place. Golden Ball Rodri, Golden Boot Kylian Mbappe (10 goals, his second WC Golden Boot), Golden Glove
  Unai Simon, Best Young Player Pau Cubarsi.
- Ballon d'Or 2026 (26 Oct 2026, London Palladium): Harry Kane (Bayern Munich) won. Top 5: Kane, Mbappe, Lamine Yamal,
  Rodri, Messi. Women's: Alexia Putellas. Kopa: Lamine Yamal (third straight). Yashin: Unai Simon. Gerd Muller Trophy: Kane.
  (Verify anything else, e.g. clubs after the 2026 summer transfer window.)

## File format: one JSON file per page, UTF-8, pretty-printed

Player file: content/players/<slug>.json
{
  "slug": "lionel-messi",
  "name": "Lionel Messi",
  "wikipedia": "Lionel_Messi",                 // exact English Wikipedia page title, for the photo
  "status": "current" | "legend",              // current = still playing professionally today
  "country": "Argentina",
  "position": "Forward",                       // Goalkeeper, Defender, Midfielder or Forward
  "born": "1987-06-24",
  "birthplace": "Rosario, Argentina",
  "current_club": "Inter Miami" ,              // null for legends
  "clubs": [ {"name": "Barcelona", "years": "2004-2021"}, ... ],   // senior clubs in order; loans may be skipped
  "honours": ["World Cup winner (2022)", "8 Ballon d'Or awards", ...],  // 3 to 7 short lines, the biggest ones
  "title": "Lionel Messi: the boy from Rosario who became a legend",   // SEO page title, max 65 chars, no site name
  "description": "...",                        // meta description, 140-160 chars, plain, includes the name
  "nickname": "La Pulga (The Flea)" | null,
  "story": ["paragraph 1", "paragraph 2", ...],  // 300-420 words total, 4-7 paragraphs, read-aloud story
  "fun_facts": ["...", "...", "..."],          // exactly 3, one sentence each, surprising and true
  "lesson": "...",                             // one sentence: what a young player can learn from them
  "quiz": [ {"q": "...", "options": ["...","...","..."], "answer": 0}, x3 ],  // answers in the story; vary answer index
  "tags": ["Argentina", "Barcelona", "Forward", "World Cup winner", ...],    // 4-8
  "related": ["diego-maradona", "cristiano-ronaldo"],   // 2-4 slugs ONLY from the master list below
  "sources": [ {"name": "Wikipedia", "url": "https://en.wikipedia.org/wiki/Lionel_Messi"}, ... ]  // 1-3 you checked
}

World Cup file: content/world-cup/<year>.json (and content/world-cup/index.json for the overview)
{
  "year": 1930, "slug": "1930",
  "host": "Uruguay", "teams": 13, "winner": "Uruguay", "runner_up": "Argentina", "final_score": "4-2",
  "final_venue": "Estadio Centenario, Montevideo", "final_date": "1930-07-30",
  "third": "United States",                    // third place (if no third-place match, put null and explain in a note)
  "top_scorer": "Guillermo Stabile (Argentina), 8 goals",
  "best_player": "..." | null,                 // Golden Ball winner from 1982 on; null before
  "title": "...", "description": "...",        // SEO, as above
  "story": [...],                              // 220-320 words, read-aloud story of that tournament
  "fun_facts": [3], "quiz": [3], "tags": [...], "related_players": [slugs from master list who starred], "sources": [...]
}
index.json for the overview: { "slug": "index", "title", "description", "story": [400-550 words: what the World Cup is,
how it began (Jules Rimet), how it works today, the trophies], "fun_facts": [5], "quiz": [3], "tags", "sources",
"winners_count": [{"team":"Brazil","titles":5,"years":[1958,1962,1970,1994,2002]}, ...] }

Awards files: content/awards/ballon-dor.json and content/awards/golden-boot.json
{ "slug", "title", "description", "name": "Ballon d'Or",
  "story": [600-850 words: what it is, who gives it, how it began in 1956 with Stanley Matthews, how voting works,
           famous moments, records, the women's award, the latest winner],
  "winners": [ {"year": 1956, "winner": "Stanley Matthews", "country": "England", "club": "Blackpool", "slug": null}, ...]
             // every year to 2026; note 2020 not awarded; slug = master-list slug when the player is in it
  "records": ["Lionel Messi has won it 8 times, more than anyone", ...],  // 4-6
  "fun_facts": [3], "quiz": [3], "tags", "sources" }
golden-boot.json covers BOTH the European Golden Shoe (top scorer in Europe's leagues each season, since 1967-68;
explain the points system) AND the World Cup Golden Boot (top scorer at each World Cup). Put two lists:
"winners" (European Golden Shoe by season: {"season":"2024-25","winner","country","club","goals","slug"}) and
"world_cup_winners" ({"year","winner","country","goals","slug"}).

## Master list of player slugs (the only slugs allowed in "related" / "slug" fields)
Legends: pele, diego-maradona, johan-cruyff, franz-beckenbauer, alfredo-di-stefano, ferenc-puskas, zinedine-zidane,
ronaldo-nazario, ronaldinho, thierry-henry, paolo-maldini, michel-platini, gerd-muller, eusebio, george-best,
bobby-charlton, lev-yashin, garrincha, marco-van-basten, lothar-matthaus, franco-baresi, roberto-baggio, zico,
xavi-hernandez, andres-iniesta, kaka, rivaldo, romario, andrea-pirlo, gianluigi-buffon, iker-casillas,
steven-gerrard, frank-lampard, wayne-rooney, zlatan-ibrahimovic, didier-drogba, samuel-etoo, george-weah, luis-figo,
andriy-shevchenko, fabio-cannavaro, roberto-carlos, cafu, philipp-lahm, bobby-moore, ali-daei,
karl-heinz-rummenigge, dennis-bergkamp, hristo-stoichkov, ruud-gullit
Current stars: lionel-messi, cristiano-ronaldo, kylian-mbappe, erling-haaland, lamine-yamal, jude-bellingham,
vinicius-junior, harry-kane, mohamed-salah, kevin-de-bruyne, rodri, pedri, bukayo-saka, phil-foden, cole-palmer,
declan-rice, martin-odegaard, florian-wirtz, jamal-musiala, joshua-kimmich, raphinha, robert-lewandowski,
ousmane-dembele, achraf-hakimi, khvicha-kvaratskhelia, lautaro-martinez, victor-osimhen, rafael-leao,
federico-valverde, antoine-griezmann, virgil-van-dijk, alisson-becker, thibaut-courtois, gianluigi-donnarumma,
luka-modric, son-heung-min, bruno-fernandes, alexander-isak, viktor-gyokeres, julian-alvarez, nico-williams,
dani-olmo, michael-olise, desire-doue, pau-cubarsi, william-saliba, ruben-dias, alexis-mac-allister, vitinha, neymar
(If a "current star" has retired by today, set status "legend" and say so in the story.)

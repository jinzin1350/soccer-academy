# The daily football news run

Once a day (morning, Toronto time) a writing run adds 4 to 6 new stories to kickademy.ca/news and the app's
News tab. Everything it needs is free: web pages to read, the Supabase project it writes to, and the Kokoro
voice it runs itself.

## What it needs

- Web search and page reading, for the news.
- The Supabase connector, project `pklgynkyabqfyazmzuvu` (Kickademy), to add the stories (`execute_sql`).
- A shell with internet, to make the audio with Kokoro and send it to kickademy.ca. If the audio step fails,
  the story still goes live and the visitor's device reads it aloud instead.

## Steps

1. **Today:** take today's date in Toronto. Read what is already there:
   `select slug, title from news_story where published_on = current_date order by published_at;`
   Stop if there are 6 already. Also read the last 3 days' titles, so no story is told twice.

2. **Find the news of the last 24 hours** in the Premier League, La Liga, Serie A, Bundesliga, Ligue 1, the
   Champions League and national teams, and about the 50 current stars on the site
   (`news/content/players/*.json` with `"status": "current"`). Read the article pages themselves on big,
   reliable outlets (BBC Sport, ESPN, Sky Sports, The Guardian, the leagues' and clubs' own sites).
   Check every number and name against a second source where you can.

3. **Pick 4 to 6 stories. This is a news page: real, hard news first.** In this order: results of big matches
   (with the score in the title), confirmed transfers and new contracts, the race in the tables, records and
   cups, national teams, and one story from Toronto or Canada when there is one (Toronto FC, AFC Toronto, the
   national teams, Canadians abroad). At most one softer story (a birthday, a kind visit) and only on a day with
   other news. Only confirmed news: no rumours, no "could join". Leave out betting, violence and crime, scandals,
   racism or abuse incidents, politics, fees and wages, and injuries in detail. Say plainly in the first two
   sentences what happened, who, where and when.

4. **Write each story** in your own words for ages 8 to 14 (the rules in `news/WRITING.md`): a story shape,
   short sentences, 150 to 250 words in 3 to 5 paragraphs, no lists, no links in the text, no copying.
   Fields:
   - `slug`: `yyyy-mm-dd-` plus a few words, lowercase with hyphens (for example `2026-12-26-kane-scores-twice`)
   - `league`: one of Premier League, La Liga, Serie A, Bundesliga, Ligue 1, Champions League, MLS, Canada, International, Other
   - `title` (10-110 characters), `summary` (40-220 characters, it is also the search result text)
   - `story` (array of paragraphs), `fun_fact` (one true sentence), `quiz` (3 questions, 3 options, `answer` 0-2, answers in the story)
   - `players`: slugs from `news/content/players/` only, `teams`, `tags` (3-6)
   - `sources`: the pages you read, `[{"name": "BBC Sport", "url": "https://..."}]`

   Add it:
   ```sql
   insert into news_story (slug, league, title, summary, story, fun_fact, quiz, players, teams, tags, sources)
   values ($s$2026-12-26-kane-scores-twice$s$, 'Bundesliga', $s$...$s$, $s$...$s$, $s$[...]$s$::jsonb, $s$...$s$,
           $s$[...]$s$::jsonb, '{harry-kane}', '{Bayern Munich}', '{Bundesliga,Harry Kane}', $s$[...]$s$::jsonb);
   ```
   It is live on the site and in the app as soon as it is added.

5. **Make and send the audio** for each story:
   ```sh
   git clone --depth 1 https://github.com/jinzin1350/soccer-academy.git && cd soccer-academy
   python3 -m venv /tmp/k && /tmp/k/bin/pip install -q kokoro-onnx soundfile
   curl -sLO https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx
   curl -sLO https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin
   # story.json holds {"title": ..., "story": [...]} exactly as added
   /tmp/k/bin/python scripts/news_speak.py --story story.json --out story.mp3     # prints the seconds
   ```
   Get a one-time ticket (it works once, for 30 minutes): `select news_upload_ticket('<slug>');`
   ```sh
   curl -sf -X PUT --data-binary @story.mp3 -H 'content-type: audio/mpeg' "https://kickademy.ca/api/news/audio/<slug>?t=<ticket>"
   ```
   When that answers `{"ok":true,...}`: `update news_story set audio_seconds = <seconds> where slug = '<slug>';`

6. **Report** the titles added, which have audio, and anything left out and why.

To take a story down: `update news_story set status = 'hidden' where slug = '...';`

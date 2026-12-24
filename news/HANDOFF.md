# Kickademy News: how to put it live

This package adds a **News** section to Kickademy (repo `jinzin1350/soccer-academy`, site kickademy.ca,
Cloudflare worker `pitch-ready`, Supabase project `pklgynkyabqfyazmzuvu`). It was built on top of commit
`a6e28f8` ("Game page shows the games; the player's level and skills live inside them").

What it gives:
- **Site pages** (plain files, built by `scripts/news_build.py`):
  `/players` and `/players/<slug>` (100 players: 50 legends, 50 stars of today),
  `/world-cup` and `/world-cup/<year>` (1930 to 2026), `/awards`, `/awards/ballon-dor`, `/awards/golden-boot`.
  Each page has the story, a read-aloud audio player (warm American storyteller voice), fun facts, a 3-question
  quiz, a player card or facts box, related links, Article/Person/SportsEvent schema, breadcrumbs, Open Graph
  tags and a sitemap entry. Player photos are hot-linked from Wikimedia Commons (free licences, credited on the page).
- **Daily news** at `/news` and `/news/<slug>`, drawn by the worker (`worker/news.js`) from the table
  `public.news_story`, plus `/news-sitemap.xml` and `/audio/daily/<slug>.mp3` (from the R2 bucket).
- **The app**: a News tab (after Game) for families, waiting families and the child's tablet, football academies
  only. It lists today's stories and the three sections, and opens a story over the app as the site page with
  `?embed=1` (no site menus).
- **The daily news run**: `news/DAILY.md` is the step list for a scheduled run that writes 3 to 5 stories every
  morning, adds them to the table and sends their audio.

Everything is free: no paid API, no new account. The voice is Kokoro (open source, Apache-2.0), run on a
normal computer.

## What is in the package

Five files, each small enough to upload anywhere (under 30 MB):

| File | What |
|---|---|
| `kickademy-news.zip` | This guide, `0001-News-section.patch` (one commit with all code, content, pages and share pictures; apply with `git am` on `a6e28f8`) and `repo/` (the same files in their repo places, in case the patch does not apply). |
| `kickademy-news-audio-1-of-4.zip` to `4-of-4.zip` | The 127 read-aloud MP3 files (about 92 MB, 4.4 hours). Unzip each at the repo root: they land in `app/src/main/assets/audio/`. |

Inside the patch: `news/kickademy_news.sql` (the database part), `news/DAILY.md` (the daily news run),
`news/content/` (the source text of every story, and `photos.json`), `news/audio-manifest.json` (audio lengths).

## Steps

1. **Apply the code.**
   ```sh
   git clone https://github.com/jinzin1350/soccer-academy.git && cd soccer-academy
   git checkout -b news a6e28f8
   git am /path/to/0001-News-section.patch
   git rebase main          # if main has moved on; conflicts would only be in index.html, worker/index.js, wrangler.jsonc, sitemap.xml, robots.txt, _headers, app/build.gradle
   ```
   If `git am` fails, copy `repo/` over the checkout instead (`cp -r repo/. soccer-academy/`) and look at
   `git diff` for the files listed above.
   Then add the audio and commit it:
   ```sh
   for z in /path/to/kickademy-news-audio-*-of-4.zip; do unzip -o "$z"; done
   ls app/src/main/assets/audio/*/*.mp3 | wc -l     # 127
   git add app/src/main/assets/audio && git commit -m "News: the read-aloud audio for every story"
   ```
   (If the audio files are lost, they can be made again for free, about 1.5 hours on a laptop:
   see the top of `scripts/news_speak.py`, then run
   `python scripts/news_speak.py news/content app/src/main/assets/audio`.)

2. **Check it locally** (no network needed):
   ```sh
   node --check worker/news.js && node --check worker/index.js
   python3 scripts/news_build.py          # rebuilds the pages; must say "wrote 129 files; audio for 127 stories"
   git status                             # the rebuild should change nothing except dates
   ```
   Serve `app/src/main/assets` with any static server and open `/players/lionel-messi.html`,
   `/world-cup/2026.html`, `/awards/ballon-dor.html`: the audio plays, the quiz scores, the player list filters.

3. **Create the database part** on Supabase project `pklgynkyabqfyazmzuvu`: run
   `news/kickademy_news.sql` (as a migration named `kickademy_news`). It only adds new objects:
   `news_story`, `news_ticket`, `pr_news_list`, `pr_news_get`, `pr_news_ticket_use` (callable by everyone) and
   `news_upload_ticket` (owner only). It needs `gen_random_bytes` from the `pgcrypto` extension, which Supabase
   has in the `extensions` schema. Check:
   `select public.pr_news_list(5, null);` gives `[]`.

4. **Push** the branch to `main`. A push to `main` builds a new APK (GitHub Actions `build-apk.yml`).
   The APK leaves out the site-only files (audio, pages, share pictures; see `ignoreAssetsPattern` in
   `app/build.gradle`), so it grows only by the News tab code.

5. **Deploy the site** from the repo root: `npx wrangler deploy`. New routes the worker handles first:
   `/news`, `/news/*`, `/audio/daily/*`, `/news-sitemap.xml`; and `PUT /api/news/audio/<slug>?t=<ticket>`.
   Static pages and audio are plain assets. After the deploy check:
   - `https://kickademy.ca/players/lionel-messi` shows the photo, plays the audio
   - `https://kickademy.ca/news` shows the four section tiles and "The first stories arrive tomorrow morning"
   - `https://kickademy.ca/news-data/index.json` answers with `Access-Control-Allow-Origin: *` (the app needs it)
   - `https://kickademy.ca/sitemap.xml` lists the new pages, and `robots.txt` names `/news-sitemap.xml`
   Then submit both sitemaps in Google Search Console.

6. **Start the daily news run** as a daily scheduled task (for example 7:00 AM Toronto time) with
   `news/DAILY.md` as its instructions. It needs: web search and page reading, the Supabase connector on project
   `pklgynkyabqfyazmzuvu`, and a shell with internet (pip, github.com and kickademy.ca) for the audio.
   Stories go live the moment they are added. To take one down:
   `update news_story set status = 'hidden' where slug = '...';`

## Things to know

- **Copyright:** news stories are written fresh in simple words with a link to where the facts came from. No
  article text or press photo is copied. Player photos come only from Wikimedia Commons with their credit and
  licence on the page. George Weah and Cole Palmer have no photo on purpose (the only free photos showed
  politicians); their pages show initials.
- **Kid-safe:** the run leaves out betting, violence, crime, scandals, politics and money talk (rules in `DAILY.md`).
- **If a story's audio is missing**, its page reads the text aloud with the device's own voice.
- **Adding or fixing a player or tournament:** edit its JSON in `news/content/`, make its audio with
  `scripts/news_speak.py news/content app/src/main/assets/audio <key>` (for example `players/lionel-messi`),
  run `scripts/news_build.py` (and `scripts/news_og.py` for share pictures), commit, deploy.
- Facts were checked on 24 December 2026, including the summer 2026 transfers, the 2026 World Cup
  (Spain 1-0 Argentina after extra time) and the 2026 Ballon d'Or (Harry Kane).

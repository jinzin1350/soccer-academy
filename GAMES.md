# Games and board points

Every game in the app puts its points on the same academy board. A child's weekly and all-time
totals add up points from all games, whatever game they came from.

## How points work

There are two kinds of game:

- **Quiz games** (Keep Ball, Swim IQ). The server holds the answer key and pays 10 points for each
  right answer the first time it is answered that day, plus 10 for a perfect set.
- **Award games** (Pitch Crew, Penalty Duel, Road to Glory and every new game). The game reports an
  achievement, and the row for that game in `public.game_rules` decides what it is worth:

| column      | meaning                                                      |
|-------------|--------------------------------------------------------------|
| `game`      | the game's id, the same as its folder under `game/`          |
| `title`     | the name shown in reports                                    |
| `sport`     | `football` or `swim`: which app shows it                     |
| `points`    | points for one achievement                                   |
| `daily_cap` | how many achievements count each day                         |
| `earn_text` | the line on the "How to earn board points" card              |
| `active`    | set to false to stop paying points without removing the game |

On top of that, every game shares the +20 bonus for playing 7 days in a row. Coach games are always
practice. Families still waiting for approval have their points saved, and the points join the
board once the coach approves the child.

An achievement can carry a `ref`, a short name in lowercase letters, numbers and dashes such as
`mission-3` or `level-12`. The same `ref` counts once a day. Achievements without a `ref` (a plain
win) only count toward `daily_cap`.

## Adding a new game

1. Put the game in `app/src/main/assets/game/<id>/` with an `index.html`, a `cover.svg` and
   versioned script links (`game.js?v=1`).
2. Connect the game to the app. When the game page loads, the app sends it the message
   `"kickademy-connect-v1"` together with one `MessagePort`. The game keeps the port and posts:
   - `{type: "award", ref: "level-4"}` when the child achieves something (leave out `ref` for a plain win);
   - `{type: "where", place: "Shop"}` (optional) for the admin activity report.

   The app answers on the same port with `{type: "points", text: "+20 points on the academy board!"}`.
   The game should show that text to the child.

   ```js
   let port = null;
   addEventListener('message', e => {
     if (e.source !== parent || e.data !== 'kickademy-connect-v1' || !e.ports[0]) return;
     if (location.protocol !== 'file:' && e.origin !== location.origin) return;
     port = e.ports[0];
     port.onmessage = m => { if (m.data && m.data.type === 'points') showToast(m.data.text); };
   });
   function award(ref) { if (port) port.postMessage({type: 'award', ref}); }
   ```

   The game never sees the family's sign-in. The app makes the call to the server.
3. Add the game to `FOOTBALL_GAMES` or `SWIM_GAMES` in the app, and open it with `openDuel`. This
   function opens any award game.
4. Add its row to `public.game_rules`, for example:

   ```sql
   insert into public.game_rules (game, title, sport, points, daily_cap, earn_text, sort)
   values ('my-game', 'My Game', 'football', 20, 3, 'for each My Game win (up to 3 a day)', 40);
   ```

The "How to earn" card, the board and the admin activity report all pick up the new game from that
row. You don't need to change any other SQL.

## Games with their own server

Road to Glory checks every shot on its own server (`worker/glory`). That server calls
`pr_game_award` with `ref` `level-<n>` the first time a level is cleared. Reporting from a server
like this is the safer pattern for games whose results can be checked.

## The swimming games

Ten games share one engine in `game/swim-club/` (source in `games-src/swim-club/`): Freestyle, Backstroke, Breaststroke and
Butterfly School, Swim Race, Coach's Eye, Be the Coach, Relay Team, Start and Turn, and Medley Cup. Each game folder holds only a
small `index.html` that names the game, and its cover. The levels are data in `src/games.js`; the mistakes a coach looks for are in
`src/tech.js`. After a change raise the version in `tools/install.sh`, because the pages link `game.js?v=N`.

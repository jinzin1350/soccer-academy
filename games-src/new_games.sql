-- Three games: Draw the Play (a new level is 20 points, up to 5 a day), Dream Draft (the first goal of the day) and
-- Skill Runner (a run of 500 metres or more, up to 3 a day).
insert into public.game_rules (game, title, sport, points, daily_cap, earn_text, sort) values
  ('draw-the-play', 'Draw the Play', 'football', 20, 5, 'for each new Draw the Play level you win (up to 5 a day)', 7),
  ('dream-draft', 'Dream Draft', 'football', 20, 1, 'for your first Dream Draft goal of the day', 8),
  ('skill-runner', 'Skill Runner', 'football', 20, 3, 'for each Skill Runner run of 500 metres (up to 3 a day)', 9)
on conflict (game) do update set title = excluded.title, sport = excluded.sport, points = excluded.points,
  daily_cap = excluded.daily_cap, earn_text = excluded.earn_text, sort = excluded.sort;
insert into public.quest_pool (key, sport, kind, game, target, title) values
  ('dp-1', 'football', 'wins', 'draw-the-play', 1, 'Win a new level in Draw the Play'),
  ('dd-1', 'football', 'wins', 'dream-draft', 1, 'Score a goal in Dream Draft'),
  ('sr-1', 'football', 'wins', 'skill-runner', 1, 'Run 500 metres in Skill Runner')
on conflict (key) do update set sport = excluded.sport, kind = excluded.kind, game = excluded.game, target = excluded.target, title = excluded.title;

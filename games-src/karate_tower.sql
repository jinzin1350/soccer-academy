-- Kickademy karate: the tower with fifty fighters and the fifty cities.
insert into public.game_rules (game, title, sport, points, daily_cap, earn_text, sort) values
  ('karate-tower', 'Tower of 50', 'karate', 20, 5, 'for each new floor of the Tower of 50 (up to 5 a day)', 69),
  ('karate-city', 'City Heroes', 'karate', 20, 5, 'for each new city you save (up to 5 a day)', 70)
on conflict (game) do update set title = excluded.title, sport = excluded.sport, points = excluded.points,
  daily_cap = excluded.daily_cap, earn_text = excluded.earn_text, sort = excluded.sort;
insert into public.quest_pool (key, sport, kind, game, target, title) values
  ('ka-tower', 'karate', 'wins', 'karate-tower', 1, 'Beat a new fighter in the Tower of 50'),
  ('ka-city', 'karate', 'wins', 'karate-city', 1, 'Save a new city in City Heroes')
on conflict (key) do update set sport = excluded.sport, kind = excluded.kind, game = excluded.game, target = excluded.target, title = excluded.title;

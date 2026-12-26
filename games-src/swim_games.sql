-- Ten swimming games: a new lesson, race, level or medal is 20 points, a few each day. Each one can be a daily quest.
insert into public.game_rules (game, title, sport, points, daily_cap, earn_text, sort) values
  ('swim-free', 'Freestyle School', 'swim', 20, 3, 'for each new Freestyle School lesson (up to 3 a day)', 40),
  ('swim-back', 'Backstroke School', 'swim', 20, 3, 'for each new Backstroke School lesson (up to 3 a day)', 41),
  ('swim-breast', 'Breaststroke School', 'swim', 20, 3, 'for each new Breaststroke School lesson (up to 3 a day)', 42),
  ('swim-fly', 'Butterfly School', 'swim', 20, 3, 'for each new Butterfly School lesson (up to 3 a day)', 43),
  ('swim-race', 'Swim Race', 'swim', 20, 5, 'for each new Swim Race you pass (up to 5 a day)', 44),
  ('coach-eye', 'Coach’s Eye', 'swim', 20, 3, 'for each new Coach’s Eye level (up to 3 a day)', 45),
  ('swim-coach', 'Be the Coach', 'swim', 20, 3, 'for each new medal in Be the Coach (up to 3 a day)', 46),
  ('swim-relay', 'Relay Team', 'swim', 20, 3, 'for each new Relay Team race (up to 3 a day)', 47),
  ('swim-turns', 'Start and Turn', 'swim', 20, 3, 'for each new Start and Turn level (up to 3 a day)', 48),
  ('swim-medley', 'Medley Cup', 'swim', 20, 3, 'for each new Medley Cup round (up to 3 a day)', 49)
on conflict (game) do update set title = excluded.title, sport = excluded.sport, points = excluded.points,
  daily_cap = excluded.daily_cap, earn_text = excluded.earn_text, sort = excluded.sort;
insert into public.quest_pool (key, sport, kind, game, target, title) values
  ('sw-free', 'swimming', 'wins', 'swim-free', 1, 'Pass a new Freestyle School lesson'),
  ('sw-back', 'swimming', 'wins', 'swim-back', 1, 'Pass a new Backstroke School lesson'),
  ('sw-breast', 'swimming', 'wins', 'swim-breast', 1, 'Pass a new Breaststroke School lesson'),
  ('sw-fly', 'swimming', 'wins', 'swim-fly', 1, 'Pass a new Butterfly School lesson'),
  ('sw-race', 'swimming', 'wins', 'swim-race', 1, 'Pass a new Swim Race'),
  ('sw-eye', 'swimming', 'wins', 'coach-eye', 1, 'Pass a new Coach’s Eye level'),
  ('sw-coach', 'swimming', 'wins', 'swim-coach', 1, 'Win a medal in Be the Coach'),
  ('sw-relay', 'swimming', 'wins', 'swim-relay', 1, 'Finish a new Relay Team race'),
  ('sw-turns', 'swimming', 'wins', 'swim-turns', 1, 'Pass a new Start and Turn level'),
  ('sw-medley', 'swimming', 'wins', 'swim-medley', 1, 'Pass a new Medley Cup round')
on conflict (key) do update set sport = excluded.sport, kind = excluded.kind, game = excluded.game, target = excluded.target, title = excluded.title;

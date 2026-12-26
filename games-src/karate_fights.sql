-- Kickademy karate: five fighting games on one new engine, their points and their quests.
insert into public.game_rules (game, title, sport, points, daily_cap, earn_text, sort) values
  ('karate-clash', 'Dojo Clash', 'karate', 20, 5, 'for each new Dojo Clash match you win (up to 5 a day)', 64),
  ('karate-combo', 'Combo Master', 'karate', 20, 3, 'for each new Combo Master level (up to 3 a day)', 65),
  ('karate-robots', 'Robot Rush', 'karate', 20, 5, 'for each new Robot Rush level (up to 5 a day)', 66),
  ('karate-team', 'Team Battle', 'karate', 20, 5, 'for each new Team Battle you win (up to 5 a day)', 67),
  ('karate-giants', 'Giants', 'karate', 20, 5, 'for each new giant you beat (up to 5 a day)', 68)
on conflict (game) do update set title = excluded.title, sport = excluded.sport, points = excluded.points,
  daily_cap = excluded.daily_cap, earn_text = excluded.earn_text, sort = excluded.sort;
insert into public.quest_pool (key, sport, kind, game, target, title) values
  ('ka-clash', 'karate', 'wins', 'karate-clash', 1, 'Win a new Dojo Clash match'),
  ('ka-combo', 'karate', 'wins', 'karate-combo', 1, 'Pass a new Combo Master level'),
  ('ka-robots', 'karate', 'wins', 'karate-robots', 1, 'Pass a new Robot Rush level'),
  ('ka-team', 'karate', 'wins', 'karate-team', 1, 'Win a new Team Battle'),
  ('ka-giants', 'karate', 'wins', 'karate-giants', 1, 'Beat a new giant')
on conflict (key) do update set sport = excluded.sport, kind = excluded.kind, game = excluded.game, target = excluded.target, title = excluded.title;

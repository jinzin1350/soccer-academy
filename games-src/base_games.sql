-- Kickademy baseball: the fifth sport for an academy, its ten games and its quests.
alter table public.academies drop constraint academies_sport_check, add constraint academies_sport_check check (sport in ('football', 'swimming', 'basketball', 'karate', 'baseball'));
alter table public.game_rules drop constraint game_rules_sport_check, add constraint game_rules_sport_check check (sport in ('football', 'swim', 'basketball', 'karate', 'baseball'));
alter table public.quest_pool drop constraint quest_pool_sport_check, add constraint quest_pool_sport_check check (sport in ('football', 'swimming', 'basketball', 'karate', 'baseball'));

create or replace function public.pr_save_sport(p_code text, p_sport text)
returns jsonb language plpgsql security definer set search_path to '' as $function$
declare v_id uuid;
begin
  v_id := app.require_coach(p_code);
  if p_sport not in ('football', 'swimming', 'basketball', 'karate', 'baseball') then raise exception 'bad_sport' using errcode = '22023'; end if;
  update public.academies set sport = p_sport where id = v_id;
  return jsonb_build_object('ok', true, 'sport', p_sport);
end $function$;

insert into public.game_rules (game, title, sport, points, daily_cap, earn_text, sort) values
  ('base-rules', 'First Day at the Diamond', 'baseball', 20, 3, 'for each new First Day at the Diamond level (up to 3 a day)', 80),
  ('base-bat', 'Swing School', 'baseball', 20, 3, 'for each new Swing School level (up to 3 a day)', 81),
  ('base-pitch', 'Pitching School', 'baseball', 20, 3, 'for each new Pitching School level (up to 3 a day)', 82),
  ('base-fly', 'Catch School', 'baseball', 20, 3, 'for each new Catch School level (up to 3 a day)', 83),
  ('base-throw', 'Strong Arm', 'baseball', 20, 3, 'for each new Strong Arm level (up to 3 a day)', 84),
  ('base-field', 'Golden Glove', 'baseball', 20, 3, 'for each new Golden Glove level (up to 3 a day)', 85),
  ('base-run', 'Base Runner', 'baseball', 20, 3, 'for each new Base Runner level (up to 3 a day)', 86),
  ('base-derby', 'Home Run Derby', 'baseball', 20, 3, 'for each new Home Run Derby level (up to 3 a day)', 87),
  ('base-cup', 'Diamond Cup', 'baseball', 20, 5, 'for each new Diamond Cup match you win (up to 5 a day)', 88),
  ('base-eye', 'Coach’s Eye: Baseball', 'baseball', 20, 3, 'for each new Coach’s Eye: Baseball level (up to 3 a day)', 89)
on conflict (game) do update set title = excluded.title, sport = excluded.sport, points = excluded.points,
  daily_cap = excluded.daily_cap, earn_text = excluded.earn_text, sort = excluded.sort;

insert into public.quest_pool (key, sport, kind, game, target, title) values
  ('ba-points', 'baseball', 'points', null, 60, 'Score 60 points in any game'),
  ('ba-video', 'baseball', 'video', null, 1, 'Watch a team video to the end'),
  ('ba-tonight', 'baseball', 'tonight', null, 1, 'Do Tonight with mom or dad'),
  ('ba-rules', 'baseball', 'wins', 'base-rules', 1, 'Pass a new First Day at the Diamond level'),
  ('ba-bat', 'baseball', 'wins', 'base-bat', 1, 'Pass a new Swing School level'),
  ('ba-pitch', 'baseball', 'wins', 'base-pitch', 1, 'Pass a new Pitching School level'),
  ('ba-fly', 'baseball', 'wins', 'base-fly', 1, 'Pass a new Catch School level'),
  ('ba-throw', 'baseball', 'wins', 'base-throw', 1, 'Pass a new Strong Arm level'),
  ('ba-field', 'baseball', 'wins', 'base-field', 1, 'Pass a new Golden Glove level'),
  ('ba-run', 'baseball', 'wins', 'base-run', 1, 'Pass a new Base Runner level'),
  ('ba-derby', 'baseball', 'wins', 'base-derby', 1, 'Pass a new Home Run Derby level'),
  ('ba-cup', 'baseball', 'wins', 'base-cup', 1, 'Win a new Diamond Cup match'),
  ('ba-eye', 'baseball', 'wins', 'base-eye', 1, 'Pass a new Coach’s Eye: Baseball level')
on conflict (key) do update set sport = excluded.sport, kind = excluded.kind, game = excluded.game, target = excluded.target, title = excluded.title;

-- today's quests come from the academy's own sport
do $mig$
declare d text := pg_get_functiondef('app.quests_for(text,uuid)'::regprocedure); n text;
begin
  n := replace(d, '''basketball'', ''karate'')', '''basketball'', ''karate'', ''baseball'')');
  if n = d then raise exception 'quests_for was not changed'; end if;
  execute n;
end $mig$;

-- Kickademy karate: the fourth sport for an academy, its ten games and its quests.
alter table public.academies drop constraint academies_sport_check, add constraint academies_sport_check check (sport in ('football', 'swimming', 'basketball', 'karate'));
alter table public.game_rules drop constraint game_rules_sport_check, add constraint game_rules_sport_check check (sport in ('football', 'swim', 'basketball', 'karate'));
alter table public.quest_pool drop constraint quest_pool_sport_check, add constraint quest_pool_sport_check check (sport in ('football', 'swimming', 'basketball', 'karate'));

create or replace function public.pr_save_sport(p_code text, p_sport text)
returns jsonb language plpgsql security definer set search_path to '' as $function$
declare v_id uuid;
begin
  v_id := app.require_coach(p_code);
  if p_sport not in ('football', 'swimming', 'basketball', 'karate') then raise exception 'bad_sport' using errcode = '22023'; end if;
  update public.academies set sport = p_sport where id = v_id;
  return jsonb_build_object('ok', true, 'sport', p_sport);
end $function$;

insert into public.game_rules (game, title, sport, points, daily_cap, earn_text, sort) values
  ('karate-rules', 'First Day at the Dojo', 'karate', 20, 3, 'for each new First Day at the Dojo level (up to 3 a day)', 70),
  ('karate-strikes', 'Strike School', 'karate', 20, 3, 'for each new Strike School level (up to 3 a day)', 71),
  ('karate-kicks', 'Kick School', 'karate', 20, 3, 'for each new Kick School level (up to 3 a day)', 72),
  ('karate-blocks', 'Block School', 'karate', 20, 3, 'for each new Block School level (up to 3 a day)', 73),
  ('karate-kata', 'Kata Road', 'karate', 20, 3, 'for each new Kata Road level (up to 3 a day)', 74),
  ('karate-onestep', 'Block and Counter', 'karate', 20, 3, 'for each new Block and Counter level (up to 3 a day)', 75),
  ('karate-spar', 'Point Fighter', 'karate', 20, 5, 'for each new Point Fighter match you win (up to 5 a day)', 76),
  ('karate-cup', 'Karate Cup', 'karate', 20, 5, 'for each new Karate Cup match you win (up to 5 a day)', 77),
  ('karate-boards', 'Board Breaker', 'karate', 20, 3, 'for each new Board Breaker level (up to 3 a day)', 78),
  ('karate-eye', 'Sensei’s Eye', 'karate', 20, 3, 'for each new Sensei’s Eye level (up to 3 a day)', 79)
on conflict (game) do update set title = excluded.title, sport = excluded.sport, points = excluded.points,
  daily_cap = excluded.daily_cap, earn_text = excluded.earn_text, sort = excluded.sort;

insert into public.quest_pool (key, sport, kind, game, target, title) values
  ('ka-points', 'karate', 'points', null, 60, 'Score 60 points in any game'),
  ('ka-video', 'karate', 'video', null, 1, 'Watch a team video to the end'),
  ('ka-tonight', 'karate', 'tonight', null, 1, 'Do Tonight with mom or dad'),
  ('ka-rules', 'karate', 'wins', 'karate-rules', 1, 'Pass a new First Day at the Dojo level'),
  ('ka-strikes', 'karate', 'wins', 'karate-strikes', 1, 'Pass a new Strike School level'),
  ('ka-kicks', 'karate', 'wins', 'karate-kicks', 1, 'Pass a new Kick School level'),
  ('ka-blocks', 'karate', 'wins', 'karate-blocks', 1, 'Pass a new Block School level'),
  ('ka-kata', 'karate', 'wins', 'karate-kata', 1, 'Pass a new Kata Road level'),
  ('ka-onestep', 'karate', 'wins', 'karate-onestep', 1, 'Pass a new Block and Counter level'),
  ('ka-spar', 'karate', 'wins', 'karate-spar', 1, 'Win a new Point Fighter match'),
  ('ka-cup', 'karate', 'wins', 'karate-cup', 1, 'Win a new Karate Cup match'),
  ('ka-boards', 'karate', 'wins', 'karate-boards', 1, 'Pass a new Board Breaker level'),
  ('ka-eye', 'karate', 'wins', 'karate-eye', 1, 'Pass a new Sensei’s Eye level')
on conflict (key) do update set sport = excluded.sport, kind = excluded.kind, game = excluded.game, target = excluded.target, title = excluded.title;

-- today's quests come from the academy's own sport
do $mig$
declare d text := pg_get_functiondef('app.quests_for(text,uuid)'::regprocedure); n text;
begin
  n := replace(d, 'in (''swimming'', ''basketball'')', 'in (''swimming'', ''basketball'', ''karate'')');
  n := replace(n, 'case when a.sport = ''swimming'' then ''swimming'' when a.sport = ''basketball'' then ''basketball'' else ''football'' end', 'case when a.sport in (''swimming'', ''basketball'', ''karate'') then a.sport else ''football'' end');
  if n = d then raise exception 'quests_for was not changed'; end if;
  execute n;
end $mig$;

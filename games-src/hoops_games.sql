-- Kickademy basketball: the third sport for an academy, its ten games and its quests.
alter table public.academies drop constraint academies_sport_check, add constraint academies_sport_check check (sport in ('football', 'swimming', 'basketball'));
alter table public.game_rules drop constraint game_rules_sport_check, add constraint game_rules_sport_check check (sport in ('football', 'swim', 'basketball'));
alter table public.quest_pool drop constraint quest_pool_sport_check, add constraint quest_pool_sport_check check (sport in ('football', 'swimming', 'basketball'));

create or replace function public.pr_save_sport(p_code text, p_sport text)
returns jsonb language plpgsql security definer set search_path to '' as $function$
declare v_id uuid;
begin
  v_id := app.require_coach(p_code);
  if p_sport not in ('football', 'swimming', 'basketball') then raise exception 'bad_sport' using errcode = '22023'; end if;
  update public.academies set sport = p_sport where id = v_id;
  return jsonb_build_object('ok', true, 'sport', p_sport);
end $function$;

insert into public.game_rules (game, title, sport, points, daily_cap, earn_text, sort) values
  ('hoops-dribble', 'Dribble School', 'basketball', 20, 3, 'for each new Dribble School level (up to 3 a day)', 60),
  ('hoops-shot', 'Shooting School', 'basketball', 20, 3, 'for each new Shooting School level (up to 3 a day)', 61),
  ('hoops-layup', 'Lay-up Lane', 'basketball', 20, 3, 'for each new Lay-up Lane level (up to 3 a day)', 62),
  ('hoops-pass', 'Pass Master', 'basketball', 20, 3, 'for each new Pass Master level (up to 3 a day)', 63),
  ('hoops-cross', 'Crossover Run', 'basketball', 20, 3, 'for each new Crossover Run level (up to 3 a day)', 64),
  ('hoops-defense', 'Lockdown', 'basketball', 20, 3, 'for each new Lockdown level (up to 3 a day)', 65),
  ('hoops-rebound', 'Rebound King', 'basketball', 20, 3, 'for each new Rebound King level (up to 3 a day)', 66),
  ('hoops-spots', 'Hot Spots', 'basketball', 20, 3, 'for each new Hot Spots contest (up to 3 a day)', 67),
  ('hoops-3x3', 'Court Kings 3x3', 'basketball', 20, 5, 'for each new Court Kings game you win (up to 5 a day)', 68),
  ('hoops-eye', 'Coach’s Eye: Hoops', 'basketball', 20, 3, 'for each new Coach’s Eye level (up to 3 a day)', 69)
on conflict (game) do update set title = excluded.title, sport = excluded.sport, points = excluded.points,
  daily_cap = excluded.daily_cap, earn_text = excluded.earn_text, sort = excluded.sort;

insert into public.quest_pool (key, sport, kind, game, target, title) values
  ('bb-points', 'basketball', 'points', null, 60, 'Score 60 points in any game'),
  ('bb-video', 'basketball', 'video', null, 1, 'Watch a team video to the end'),
  ('bb-tonight', 'basketball', 'tonight', null, 1, 'Do Tonight with mom or dad'),
  ('bb-dribble', 'basketball', 'wins', 'hoops-dribble', 1, 'Pass a new Dribble School level'),
  ('bb-shot', 'basketball', 'wins', 'hoops-shot', 1, 'Pass a new Shooting School level'),
  ('bb-layup', 'basketball', 'wins', 'hoops-layup', 1, 'Pass a new Lay-up Lane level'),
  ('bb-pass', 'basketball', 'wins', 'hoops-pass', 1, 'Pass a new Pass Master level'),
  ('bb-cross', 'basketball', 'wins', 'hoops-cross', 1, 'Finish a new Crossover Run'),
  ('bb-defense', 'basketball', 'wins', 'hoops-defense', 1, 'Pass a new Lockdown level'),
  ('bb-rebound', 'basketball', 'wins', 'hoops-rebound', 1, 'Pass a new Rebound King level'),
  ('bb-spots', 'basketball', 'wins', 'hoops-spots', 1, 'Win a new Hot Spots contest'),
  ('bb-3x3', 'basketball', 'wins', 'hoops-3x3', 1, 'Win a new Court Kings game'),
  ('bb-eye', 'basketball', 'wins', 'hoops-eye', 1, 'Pass a new Coach’s Eye level')
on conflict (key) do update set sport = excluded.sport, kind = excluded.kind, game = excluded.game, target = excluded.target, title = excluded.title;

-- today's quests come from the academy's own sport
do $mig$
declare d text := pg_get_functiondef('app.quests_for(text,uuid)'::regprocedure); n text;
begin
  n := replace(d, 'case when a.sport = ''swimming'' then ''swimming'' else ''football'' end', 'case when a.sport in (''swimming'', ''basketball'') then a.sport else ''football'' end');
  if n <> d then execute n; end if;
end $mig$;

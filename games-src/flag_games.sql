-- Kickademy flag football: the sixth sport for an academy, its ten games and its quests.
alter table public.academies drop constraint academies_sport_check, add constraint academies_sport_check check (sport in ('football', 'swimming', 'basketball', 'karate', 'baseball', 'flag-football'));
alter table public.game_rules drop constraint game_rules_sport_check, add constraint game_rules_sport_check check (sport in ('football', 'swim', 'basketball', 'karate', 'baseball', 'flag-football'));
alter table public.quest_pool drop constraint quest_pool_sport_check, add constraint quest_pool_sport_check check (sport in ('football', 'swimming', 'basketball', 'karate', 'baseball', 'flag-football'));

create or replace function public.pr_save_sport(p_code text, p_sport text)
returns jsonb language plpgsql security definer set search_path to '' as $function$
declare v_id uuid;
begin
  v_id := app.require_coach(p_code);
  if p_sport not in ('football', 'swimming', 'basketball', 'karate', 'baseball', 'flag-football') then raise exception 'bad_sport' using errcode = '22023'; end if;
  update public.academies set sport = p_sport where id = v_id;
  return jsonb_build_object('ok', true, 'sport', p_sport);
end $function$;

insert into public.game_rules (game, title, sport, points, daily_cap, earn_text, sort) values
  ('flag-rules', 'First Day on the Field', 'flag-football', 20, 3, 'for each new First Day on the Field level (up to 3 a day)', 90),
  ('flag-throw', 'Quarterback School', 'flag-football', 20, 3, 'for each new Quarterback School level (up to 3 a day)', 91),
  ('flag-catch', 'Sticky Hands', 'flag-football', 20, 3, 'for each new Sticky Hands level (up to 3 a day)', 92),
  ('flag-routes', 'Route Runner', 'flag-football', 20, 3, 'for each new Route Runner level (up to 3 a day)', 93),
  ('flag-pull', 'Flag Hunter', 'flag-football', 20, 3, 'for each new Flag Hunter level (up to 3 a day)', 94),
  ('flag-run', 'Flag Dodger', 'flag-football', 20, 3, 'for each new Flag Dodger level (up to 3 a day)', 95),
  ('flag-read', 'Open Receiver', 'flag-football', 20, 3, 'for each new Open Receiver level (up to 3 a day)', 96),
  ('flag-plays', 'Playbook', 'flag-football', 20, 3, 'for each new Playbook level (up to 3 a day)', 97),
  ('flag-cup', 'Flag Cup', 'flag-football', 20, 5, 'for each new Flag Cup match you win (up to 5 a day)', 98),
  ('flag-eye', 'Coach’s Eye: Flag Football', 'flag-football', 20, 3, 'for each new Coach’s Eye: Flag Football level (up to 3 a day)', 99)
on conflict (game) do update set title = excluded.title, sport = excluded.sport, points = excluded.points,
  daily_cap = excluded.daily_cap, earn_text = excluded.earn_text, sort = excluded.sort;

insert into public.quest_pool (key, sport, kind, game, target, title) values
  ('ff-points', 'flag-football', 'points', null, 60, 'Score 60 points in any game'),
  ('ff-video', 'flag-football', 'video', null, 1, 'Watch a team video to the end'),
  ('ff-tonight', 'flag-football', 'tonight', null, 1, 'Do Tonight with mom or dad'),
  ('ff-rules', 'flag-football', 'wins', 'flag-rules', 1, 'Pass a new First Day on the Field level'),
  ('ff-throw', 'flag-football', 'wins', 'flag-throw', 1, 'Pass a new Quarterback School level'),
  ('ff-catch', 'flag-football', 'wins', 'flag-catch', 1, 'Pass a new Sticky Hands level'),
  ('ff-routes', 'flag-football', 'wins', 'flag-routes', 1, 'Pass a new Route Runner level'),
  ('ff-pull', 'flag-football', 'wins', 'flag-pull', 1, 'Pass a new Flag Hunter level'),
  ('ff-run', 'flag-football', 'wins', 'flag-run', 1, 'Pass a new Flag Dodger level'),
  ('ff-read', 'flag-football', 'wins', 'flag-read', 1, 'Pass a new Open Receiver level'),
  ('ff-plays', 'flag-football', 'wins', 'flag-plays', 1, 'Pass a new Playbook level'),
  ('ff-cup', 'flag-football', 'wins', 'flag-cup', 1, 'Win a new Flag Cup match'),
  ('ff-eye', 'flag-football', 'wins', 'flag-eye', 1, 'Pass a new Coach’s Eye: Flag Football level')
on conflict (key) do update set sport = excluded.sport, kind = excluded.kind, game = excluded.game, target = excluded.target, title = excluded.title;

-- today's quests come from the academy's own sport
do $mig$
declare d text := pg_get_functiondef('app.quests_for(text,uuid)'::regprocedure); n text;
begin
  n := replace(d, '''karate'', ''baseball'')', '''karate'', ''baseball'', ''flag-football'')');
  if n = d then raise exception 'quests_for was not changed'; end if;
  execute n;
end $mig$;

-- Kickademy hockey: the seventh sport for an academy, its ten games and its quests.
alter table public.academies drop constraint academies_sport_check, add constraint academies_sport_check check (sport in ('football', 'swimming', 'basketball', 'karate', 'baseball', 'flag-football', 'hockey'));
alter table public.game_rules drop constraint game_rules_sport_check, add constraint game_rules_sport_check check (sport in ('football', 'swim', 'basketball', 'karate', 'baseball', 'flag-football', 'hockey'));
alter table public.quest_pool drop constraint quest_pool_sport_check, add constraint quest_pool_sport_check check (sport in ('football', 'swimming', 'basketball', 'karate', 'baseball', 'flag-football', 'hockey'));

create or replace function public.pr_save_sport(p_code text, p_sport text)
returns jsonb language plpgsql security definer set search_path to '' as $function$
declare v_id uuid;
begin
  v_id := app.require_coach(p_code);
  if p_sport not in ('football', 'swimming', 'basketball', 'karate', 'baseball', 'flag-football', 'hockey') then raise exception 'bad_sport' using errcode = '22023'; end if;
  update public.academies set sport = p_sport where id = v_id;
  return jsonb_build_object('ok', true, 'sport', p_sport);
end $function$;

insert into public.game_rules (game, title, sport, points, daily_cap, earn_text, sort) values
  ('ice-rules', 'First Day on the Ice', 'hockey', 20, 3, 'for each new First Day on the Ice level (up to 3 a day)', 110),
  ('ice-skate', 'Skating School', 'hockey', 20, 3, 'for each new Skating School level (up to 3 a day)', 111),
  ('ice-handle', 'Puck Control', 'hockey', 20, 3, 'for each new Puck Control level (up to 3 a day)', 112),
  ('ice-pass', 'Tape to Tape', 'hockey', 20, 3, 'for each new Tape to Tape level (up to 3 a day)', 113),
  ('ice-shot', 'Shooting School', 'hockey', 20, 3, 'for each new Shooting School level (up to 3 a day)', 114),
  ('ice-deke', 'Breakaway', 'hockey', 20, 3, 'for each new Breakaway level (up to 3 a day)', 115),
  ('ice-goalie', 'The Goalie', 'hockey', 20, 3, 'for each new The Goalie level (up to 3 a day)', 116),
  ('ice-defend', 'Poke Check', 'hockey', 20, 3, 'for each new Poke Check level (up to 3 a day)', 117),
  ('ice-cup', 'Ice Cup', 'hockey', 20, 5, 'for each new Ice Cup match you win (up to 5 a day)', 118),
  ('ice-eye', 'Coach’s Eye: Hockey', 'hockey', 20, 3, 'for each new Coach’s Eye: Hockey level (up to 3 a day)', 119)
on conflict (game) do update set title = excluded.title, sport = excluded.sport, points = excluded.points,
  daily_cap = excluded.daily_cap, earn_text = excluded.earn_text, sort = excluded.sort;

insert into public.quest_pool (key, sport, kind, game, target, title) values
  ('ho-points', 'hockey', 'points', null, 60, 'Score 60 points in any game'),
  ('ho-video', 'hockey', 'video', null, 1, 'Watch a team video to the end'),
  ('ho-tonight', 'hockey', 'tonight', null, 1, 'Do Tonight with mom or dad'),
  ('ho-rules', 'hockey', 'wins', 'ice-rules', 1, 'Pass a new First Day on the Ice level'),
  ('ho-skate', 'hockey', 'wins', 'ice-skate', 1, 'Pass a new Skating School level'),
  ('ho-handle', 'hockey', 'wins', 'ice-handle', 1, 'Pass a new Puck Control level'),
  ('ho-pass', 'hockey', 'wins', 'ice-pass', 1, 'Pass a new Tape to Tape level'),
  ('ho-shot', 'hockey', 'wins', 'ice-shot', 1, 'Pass a new Shooting School level'),
  ('ho-deke', 'hockey', 'wins', 'ice-deke', 1, 'Pass a new Breakaway level'),
  ('ho-goalie', 'hockey', 'wins', 'ice-goalie', 1, 'Pass a new The Goalie level'),
  ('ho-defend', 'hockey', 'wins', 'ice-defend', 1, 'Pass a new Poke Check level'),
  ('ho-cup', 'hockey', 'wins', 'ice-cup', 1, 'Win a new Ice Cup match'),
  ('ho-eye', 'hockey', 'wins', 'ice-eye', 1, 'Pass a new Coach’s Eye: Hockey level')
on conflict (key) do update set sport = excluded.sport, kind = excluded.kind, game = excluded.game, target = excluded.target, title = excluded.title;

-- today's quests come from the academy's own sport
do $mig$
declare d text := pg_get_functiondef('app.quests_for(text,uuid)'::regprocedure); n text;
begin
  n := replace(d, '''baseball'', ''flag-football'')', '''baseball'', ''flag-football'', ''hockey'')');
  if n = d then raise exception 'quests_for was not changed'; end if;
  execute n;
end $mig$;

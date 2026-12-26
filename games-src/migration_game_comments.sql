-- Coaches see how a child is doing in the games, and leave a short comment on a game. The family sees it with the game.
create table if not exists public.game_comments (
  id uuid primary key default gen_random_uuid(),
  academy_id uuid not null references public.academies(id) on delete cascade,
  player_id uuid not null references public.players(id) on delete cascade,
  coach_id uuid references public.coaches(id) on delete set null,
  game text not null,
  body text not null check (length(body) between 1 and 400),
  created_at timestamptz not null default now()
);
create index if not exists game_comments_player on public.game_comments (player_id, created_at desc);
create index if not exists game_comments_academy on public.game_comments (academy_id);
create index if not exists game_comments_coach on public.game_comments (coach_id);
alter table public.game_comments enable row level security;
revoke all on public.game_comments from anon, authenticated;

-- every game the child has scored in: levels passed, points, the last day; and the comments, newest first
create or replace function public.pr_player_games(p_code text, p_player uuid)
returns jsonb language plpgsql stable security definer set search_path to '' as $function$
declare v_aid uuid; v_today date;
begin
  v_aid := app.require_player(p_code, p_player);
  v_today := app.academy_today(v_aid);
  return jsonb_build_object(
    'games', coalesce((select jsonb_agg(jsonb_build_object('game', q.game, 'levels', q.levels, 'points', q.points, 'days', q.days, 'last', q.last, 'week', q.week) order by q.last desc, q.points desc)
      from (select g.game, count(distinct g.set_name) filter (where g.set_name ~ '^level-[0-9]+$') as levels, sum(g.points) filter (where g.counted) as points,
                   count(distinct g.played_on) as days, max(g.played_on) as last, coalesce(sum(g.points) filter (where g.counted and g.played_on > v_today - 7), 0) as week
            from public.game_plays g where g.player_id = p_player group by g.game) q), '[]'::jsonb),
    'comments', coalesce((select jsonb_agg(jsonb_build_object('id', c.id, 'game', c.game, 'body', c.body, 'by', coalesce(c.name, ''), 'at', c.created_at) order by c.created_at desc)
      from (select x.id, x.game, x.body, x.created_at, k.name from public.game_comments x left join public.coaches k on k.id = x.coach_id
            where x.player_id = p_player order by x.created_at desc limit 60) c), '[]'::jsonb));
end $function$;

create or replace function public.pr_game_comment(p_code text, p_player uuid, p_game text, p_body text)
returns jsonb language plpgsql security definer set search_path to '' as $function$
declare v_aid uuid; v_id uuid; v_body text := btrim(coalesce(p_body, ''));
begin
  v_aid := app.require_coach(p_code);
  if not exists (select 1 from public.players p where p.id = p_player and p.academy_id = v_aid) then raise exception 'not_found' using errcode = 'P0002'; end if;
  if coalesce(p_game, '') !~ '^[a-z0-9-]{2,40}$' then raise exception 'unknown_game' using errcode = '22023'; end if;
  if v_body = '' or length(v_body) > 400 then raise exception 'bad_note' using errcode = '22023'; end if;
  insert into public.game_comments (academy_id, player_id, coach_id, game, body) values (v_aid, p_player, app.coach_of(p_code), p_game, v_body) returning id into v_id;
  return jsonb_build_object('ok', true, 'id', v_id);
end $function$;

create or replace function public.pr_game_comment_delete(p_code text, p_id uuid)
returns jsonb language plpgsql security definer set search_path to '' as $function$
declare v_aid uuid;
begin
  v_aid := app.require_coach(p_code);
  delete from public.game_comments c where c.id = p_id and c.academy_id = v_aid;
  return jsonb_build_object('ok', true);
end $function$;
revoke all on function public.pr_player_games(text, uuid), public.pr_game_comment(text, uuid, text, text), public.pr_game_comment_delete(text, uuid) from public;
grant execute on function public.pr_player_games(text, uuid), public.pr_game_comment(text, uuid, text, text), public.pr_game_comment_delete(text, uuid) to anon, authenticated;

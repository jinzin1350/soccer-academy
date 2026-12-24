-- Kickademy daily football news for kids (kickademy.ca/news and the app's News tab).
-- A daily writing run adds one row per story with the database owner's access; nobody
-- else can write. Everyone can read published stories through pr_news_list and pr_news_get.
-- The read-aloud audio lives in the site's bucket (news-audio/<slug>.mp3). The writing run
-- puts it there with a one-time ticket from news_upload_ticket(), which only the owner can call.

create table if not exists public.news_story (
  id            uuid primary key default gen_random_uuid(),
  slug          text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and length(slug) between 8 and 90),
  published_on  date not null default (now() at time zone 'America/Toronto')::date,
  published_at  timestamptz not null default now(),
  status        text not null default 'published' check (status in ('draft', 'published', 'hidden')),
  league        text,                                   -- Premier League, La Liga, Serie A, Bundesliga, Ligue 1, Champions League, International, Other
  title         text not null check (length(title) between 10 and 110),
  summary       text not null check (length(summary) between 40 and 220),   -- also the page's meta description
  story         jsonb not null check (jsonb_typeof(story) = 'array' and jsonb_array_length(story) between 2 and 8),
  fun_fact      text,
  quiz          jsonb check (quiz is null or jsonb_typeof(quiz) = 'array'),  -- [{q, options[3], answer}]
  players       text[] not null default '{}',           -- slugs of /players pages the story is about
  teams         text[] not null default '{}',
  tags          text[] not null default '{}',
  sources       jsonb not null check (jsonb_typeof(sources) = 'array' and jsonb_array_length(sources) >= 1),  -- [{name, url}]
  audio_seconds numeric(6,1),                           -- set once the audio is in the bucket
  created_at    timestamptz not null default now()
);
create index if not exists news_story_pub on public.news_story (published_at desc) where status = 'published';
alter table public.news_story enable row level security;   -- no policies: no direct access for anon or signed-in users
revoke all on public.news_story from anon, authenticated;

-- the list: newest first, without the audio bytes
create or replace function public.pr_news_list(p_limit int default 30, p_before timestamptz default null)
returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(x order by x->>'published_at' desc), '[]'::jsonb) from (
    select jsonb_build_object('slug', slug, 'published_on', published_on, 'published_at', published_at, 'league', league,
             'title', title, 'summary', summary, 'players', players, 'tags', tags, 'audio_seconds', audio_seconds) as x
    from news_story where status = 'published' and (p_before is null or published_at < p_before)
    order by published_at desc limit least(greatest(coalesce(p_limit, 30), 1), 200)) s;
$$;

-- one story
create or replace function public.pr_news_get(p_slug text)
returns jsonb language sql stable security definer set search_path = public as $$
  select jsonb_build_object('slug', slug, 'published_on', published_on, 'published_at', published_at, 'league', league, 'title', title,
           'summary', summary, 'story', story, 'fun_fact', fun_fact, 'quiz', quiz, 'players', players, 'teams', teams, 'tags', tags,
           'sources', sources, 'audio_seconds', audio_seconds)
  from news_story where slug = p_slug and status = 'published';
$$;

-- one-time upload tickets for the audio: the writing run asks for one (owner only), the site
-- checks and uses it once (pr_news_ticket_use) when the file arrives, then stores the file
create table if not exists public.news_ticket (
  token      text primary key,
  slug       text not null references public.news_story(slug) on delete cascade,
  expires_at timestamptz not null default now() + interval '30 minutes',
  used_at    timestamptz
);
alter table public.news_ticket enable row level security;
revoke all on public.news_ticket from anon, authenticated;

create or replace function public.news_upload_ticket(p_slug text)
returns text language plpgsql security definer set search_path = public, extensions as $$
declare t text;
begin
  if not exists (select 1 from news_story where slug = p_slug) then raise exception 'no story %', p_slug; end if;
  t := encode(gen_random_bytes(24), 'hex');
  insert into news_ticket (token, slug) values (t, p_slug);
  return t;
end $$;
revoke all on function public.news_upload_ticket(text) from public, anon, authenticated;

create or replace function public.pr_news_ticket_use(p_token text, p_slug text)
returns boolean language plpgsql security definer set search_path = public as $$
begin
  update news_ticket set used_at = now()
   where token = p_token and slug = p_slug and used_at is null and expires_at > now();
  return found;
end $$;

revoke all on function public.pr_news_list(int, timestamptz), public.pr_news_get(text), public.pr_news_ticket_use(text, text) from public;
grant execute on function public.pr_news_list(int, timestamptz), public.pr_news_get(text), public.pr_news_ticket_use(text, text) to anon, authenticated;

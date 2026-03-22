-- ================================================================
-- VibeCoder OS v1 — MVP Database Migration FINAL
-- Spusť v Supabase SQL Editor celé najednou.
-- Před spuštěním zapni: Authentication → Providers → Email
-- ================================================================

-- 1. PROFILES
create table public.profiles (
  id                   uuid references auth.users(id) on delete cascade primary key,
  display_name         text,
  avatar_url           text,
  current_level        text default 'level-0',
  current_phase        int default 0,
  onboarding_completed boolean default false,
  created_at           timestamptz default now(),
  updated_at           timestamptz default now()
);

alter table public.profiles enable row level security;
create policy "profiles_select_own" on public.profiles
  for select using (auth.uid() = id);
create policy "profiles_update_own" on public.profiles
  for update using (auth.uid() = id) with check (auth.uid() = id);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    coalesce(
      new.raw_user_meta_data->>'display_name',
      new.raw_user_meta_data->>'name',
      split_part(new.email, '@', 1)
    )
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 2. LESSON PROGRESS
create table public.lesson_progress (
  id            uuid default gen_random_uuid() primary key,
  user_id       uuid references public.profiles(id) on delete cascade not null,
  lesson_id     text not null,
  level_id      text not null,
  status        text not null default 'not_started'
                check (status in ('not_started', 'in_progress', 'completed')),
  started_at    timestamptz,
  completed_at  timestamptz,
  notes         text,
  created_at    timestamptz default now(),
  updated_at    timestamptz default now(),
  unique (user_id, lesson_id)
);

alter table public.lesson_progress enable row level security;
create policy "lp_select" on public.lesson_progress for select using (auth.uid() = user_id);
create policy "lp_insert" on public.lesson_progress for insert with check (auth.uid() = user_id);
create policy "lp_update" on public.lesson_progress for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create index idx_lp_user on public.lesson_progress(user_id);
create index idx_lp_user_level on public.lesson_progress(user_id, level_id);

-- 3. CHALLENGE PROGRESS
create table public.challenge_progress (
  id            uuid default gen_random_uuid() primary key,
  user_id       uuid references public.profiles(id) on delete cascade not null,
  challenge_id  text not null,
  lesson_id     text not null,
  status        text not null default 'not_started'
                check (status in ('not_started', 'attempted', 'completed')),
  reflection    text,
  completed_at  timestamptz,
  created_at    timestamptz default now(),
  updated_at    timestamptz default now(),
  unique (user_id, challenge_id)
);

alter table public.challenge_progress enable row level security;
create policy "cp_all" on public.challenge_progress for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create index idx_cp_user on public.challenge_progress(user_id);

-- 4. WORKSPACE NOTES
create table public.workspace_notes (
  id            uuid default gen_random_uuid() primary key,
  user_id       uuid references public.profiles(id) on delete cascade not null,
  title         text not null default 'Bez názvu',
  content       text default '',
  lesson_id     text,
  tags          text[] default '{}',
  created_at    timestamptz default now(),
  updated_at    timestamptz default now()
);

alter table public.workspace_notes enable row level security;
create policy "wn_all" on public.workspace_notes for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create index idx_wn_user on public.workspace_notes(user_id);

-- 5. SAVED PROMPTS
create table public.saved_prompts (
  id            uuid default gen_random_uuid() primary key,
  user_id       uuid references public.profiles(id) on delete cascade not null,
  title         text not null,
  prompt_text   text not null,
  category      text check (category in ('scaffold', 'debug', 'refactor', 'explain', 'other')),
  lesson_id     text,
  is_favorite   boolean default false,
  created_at    timestamptz default now(),
  updated_at    timestamptz default now()
);

alter table public.saved_prompts enable row level security;
create policy "sp_all" on public.saved_prompts for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create index idx_sp_user on public.saved_prompts(user_id);

-- 6. LESSON REFLECTIONS
create table public.lesson_reflections (
  id            uuid default gen_random_uuid() primary key,
  user_id       uuid references public.profiles(id) on delete cascade not null,
  lesson_id     text not null,
  understood    text not null default '',
  struggled     text not null default '',
  will_use      text not null default '',
  created_at    timestamptz default now(),
  updated_at    timestamptz default now(),
  unique (user_id, lesson_id)
);

alter table public.lesson_reflections enable row level security;
create policy "lr_all" on public.lesson_reflections for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create index idx_lr_user on public.lesson_reflections(user_id);

-- 7. REALITY CHECK PROGRESS
create table public.reality_check_progress (
  id            uuid default gen_random_uuid() primary key,
  user_id       uuid references public.profiles(id) on delete cascade not null,
  lesson_id     text not null,
  check_index   int not null,
  is_checked    boolean default false,
  checked_at    timestamptz,
  unique (user_id, lesson_id, check_index)
);

alter table public.reality_check_progress enable row level security;
create policy "rcp_all" on public.reality_check_progress for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create index idx_rcp_user_lesson on public.reality_check_progress(user_id, lesson_id);

-- 8. MILESTONES
create table public.milestones (
  id            uuid default gen_random_uuid() primary key,
  user_id       uuid references public.profiles(id) on delete cascade not null,
  milestone_key text not null,
  achieved_at   timestamptz default now(),
  metadata      jsonb default '{}',
  unique (user_id, milestone_key)
);

alter table public.milestones enable row level security;
create policy "ms_all" on public.milestones for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- AUTO-UPDATE TRIGGERS
create or replace function public.update_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end;
$$;

create trigger trg_updated before update on public.profiles for each row execute function public.update_updated_at();
create trigger trg_updated before update on public.lesson_progress for each row execute function public.update_updated_at();
create trigger trg_updated before update on public.challenge_progress for each row execute function public.update_updated_at();
create trigger trg_updated before update on public.workspace_notes for each row execute function public.update_updated_at();
create trigger trg_updated before update on public.saved_prompts for each row execute function public.update_updated_at();
create trigger trg_updated before update on public.lesson_reflections for each row execute function public.update_updated_at();

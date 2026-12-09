-- ════════════════════════════════════════════════════════════════════
-- Deutsch Journey — skema database (Supabase / PostgreSQL 15+)
-- Jalankan seluruh file ini di Supabase → SQL Editor. Aman dijalankan ulang.
--
-- Prinsip:
--   • progress_snapshots  = sumber kebenaran (dokumen UserProgress utuh, jsonb),
--                           sehingga aplikasi cukup 1 query untuk memuat progres.
--   • tabel lain          = salinan ternormalisasi untuk riwayat, analitik,
--                           dan papan peringkat (diisi saat menyimpan sesi).
--   • Row Level Security  = setiap pengguna hanya bisa membaca/menulis datanya
--                           sendiri. Peringkat dibaca lewat fungsi khusus.
-- ════════════════════════════════════════════════════════════════════

-- ── Utilitas ─────────────────────────────────────────────────────────
create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ── Profil (1 baris per akun Supabase Auth) ─────────────────────────
create table if not exists public.profiles (
  id           uuid primary key references auth.users (id) on delete cascade,
  display_name text not null check (char_length(display_name) between 1 and 32),
  avatar       text not null default '🦊',
  daily_goal   int  not null default 50 check (daily_goal between 10 and 500),
  settings     jsonb not null default '{}'::jsonb,   -- UserSettings
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

drop trigger if exists profiles_touch on public.profiles;
create trigger profiles_touch
  before update on public.profiles
  for each row execute function public.touch_updated_at();

-- Buat profil otomatis saat pengguna mendaftar.
-- Nama diambil dari metadata sign-up: options.data.display_name
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    left(coalesce(nullif(trim(new.raw_user_meta_data ->> 'display_name'), ''), 'Pelajar'), 32)
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ── Snapshot progres (sumber kebenaran) ─────────────────────────────
create table if not exists public.progress_snapshots (
  user_id    uuid primary key references public.profiles (id) on delete cascade,
  data       jsonb not null,                      -- UserProgress (v: 1)
  version    int   not null default 1,
  updated_at timestamptz not null default now()
);

drop trigger if exists progress_snapshots_touch on public.progress_snapshots;
create trigger progress_snapshots_touch
  before update on public.progress_snapshots
  for each row execute function public.touch_updated_at();

-- ── Bagian yang diselesaikan (L01-P01 … L10-P50) ────────────────────
create table if not exists public.part_completions (
  user_id    uuid not null references public.profiles (id) on delete cascade,
  part_id    text not null check (part_id ~ '^L(0[1-9]|10)-P(0[1-9]|[1-4][0-9]|50)$'),
  best_score numeric(4, 3) not null check (best_score between 0 and 1),
  attempts   int not null default 1 check (attempts >= 1),
  xp         int not null default 0 check (xp >= 0),
  first_at   timestamptz not null default now(),
  last_at    timestamptz not null default now(),
  primary key (user_id, part_id)
);

-- ── Log XP (dasar papan peringkat mingguan & target harian) ─────────
create table if not exists public.xp_events (
  id         bigint generated always as identity primary key,
  user_id    uuid not null references public.profiles (id) on delete cascade,
  amount     int  not null check (amount between 0 and 1000),
  source     text not null check (source in ('lesson', 'practice', 'checkpoint', 'final', 'exam')),
  part_id    text,
  created_at timestamptz not null default now()
);
create index if not exists xp_events_user_time on public.xp_events (user_id, created_at desc);
create index if not exists xp_events_time on public.xp_events (created_at);

-- ── Kosakata (kunci: L01-T01-V01) ───────────────────────────────────
create table if not exists public.vocab_progress (
  user_id   uuid not null references public.profiles (id) on delete cascade,
  vocab_key text not null check (vocab_key ~ '^L(0[1-9]|10)-T(0[1-9]|10)-V[0-9]{2}$'),
  learned   boolean not null default false,
  correct   int not null default 0 check (correct >= 0),
  wrong     int not null default 0 check (wrong >= 0),
  last_seen timestamptz,
  primary key (user_id, vocab_key)
);

-- ── Hasil kuis / sesi latihan ───────────────────────────────────────
create table if not exists public.quiz_results (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null references public.profiles (id) on delete cascade,
  part_id      text,
  kind         text not null,          -- learn | practice | listen | read | review | checkpoint | final
  title        text not null,
  total        int  not null check (total >= 0),
  correct      int  not null,
  xp           int  not null default 0,
  duration_sec int  not null default 0,
  passed       boolean not null,
  created_at   timestamptz not null default now(),
  constraint quiz_results_correct_range check (correct between 0 and total)
);
create index if not exists quiz_results_user_time on public.quiz_results (user_id, created_at desc);

-- ── Hasil simulasi ujian A1 (masing-masing bagian bernilai 25) ──────
create table if not exists public.exam_results (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references public.profiles (id) on delete cascade,
  hoeren      numeric(5, 2) not null check (hoeren between 0 and 25),
  lesen       numeric(5, 2) not null check (lesen between 0 and 25),
  schreiben   numeric(5, 2) not null check (schreiben between 0 and 25),
  sprechen    numeric(5, 2) not null check (sprechen between 0 and 25),
  total       numeric(5, 2) not null check (total between 0 and 100),
  passed      boolean not null,
  weak_levels int[] not null default '{}',
  detail      jsonb,                   -- ExamResult utuh (opsional)
  created_at  timestamptz not null default now()
);
create index if not exists exam_results_user_time on public.exam_results (user_id, created_at desc);

-- ── Daftar kesalahan untuk diulang ──────────────────────────────────
create table if not exists public.mistakes (
  user_id    uuid not null references public.profiles (id) on delete cascade,
  sig        text not null,            -- tanda tangan soal (exerciseSig)
  part_id    text,
  exercise   jsonb not null,           -- objek Exercise
  given      text,
  created_at timestamptz not null default now(),
  primary key (user_id, sig)
);

-- ════════════════════════════════════════════════════════════════════
-- Row Level Security
-- ════════════════════════════════════════════════════════════════════
alter table public.profiles           enable row level security;
alter table public.progress_snapshots enable row level security;
alter table public.part_completions   enable row level security;
alter table public.xp_events          enable row level security;
alter table public.vocab_progress     enable row level security;
alter table public.quiz_results       enable row level security;
alter table public.exam_results       enable row level security;
alter table public.mistakes           enable row level security;

drop policy if exists "profiles: baca milik sendiri" on public.profiles;
create policy "profiles: baca milik sendiri" on public.profiles
  for select to authenticated using ((select auth.uid()) = id);

drop policy if exists "profiles: buat milik sendiri" on public.profiles;
create policy "profiles: buat milik sendiri" on public.profiles
  for insert to authenticated with check ((select auth.uid()) = id);

drop policy if exists "profiles: ubah milik sendiri" on public.profiles;
create policy "profiles: ubah milik sendiri" on public.profiles
  for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

drop policy if exists "profiles: hapus milik sendiri" on public.profiles;
create policy "profiles: hapus milik sendiri" on public.profiles
  for delete to authenticated using ((select auth.uid()) = id);

-- Tabel data pengguna: akses penuh hanya untuk baris milik sendiri.
do $$
declare
  t text;
begin
  foreach t in array array[
    'progress_snapshots', 'part_completions', 'xp_events', 'vocab_progress',
    'quiz_results', 'exam_results', 'mistakes'
  ]
  loop
    execute format('drop policy if exists "%1$s: milik sendiri" on public.%1$I', t);
    execute format(
      'create policy "%1$s: milik sendiri" on public.%1$I for all to authenticated '
      || 'using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id)',
      t
    );
  end loop;
end;
$$;

-- ════════════════════════════════════════════════════════════════════
-- Papan peringkat mingguan (hanya nama, avatar, dan total XP 7 hari)
-- ════════════════════════════════════════════════════════════════════
create or replace function public.weekly_leaderboard(limit_count int default 50)
returns table (user_id uuid, display_name text, avatar text, xp bigint)
language sql
stable
security definer
set search_path = public
as $$
  select p.id, p.display_name, p.avatar, sum(e.amount)::bigint as xp
  from public.profiles p
  join public.xp_events e
    on e.user_id = p.id
   and e.created_at >= now() - interval '7 days'
  group by p.id, p.display_name, p.avatar
  order by xp desc, p.display_name
  limit greatest(1, least(coalesce(limit_count, 50), 100));
$$;

revoke all on function public.weekly_leaderboard(int) from public, anon;
grant execute on function public.weekly_leaderboard(int) to authenticated;

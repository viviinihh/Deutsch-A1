# Menghubungkan Deutsch Journey ke backend (Supabase)

Versi bawaan menyimpan semua data di **localStorage** browser. Itu cukup untuk belajar sendiri, tetapi progres tidak ikut pindah antar-perangkat (kecuali lewat Ekspor/Impor di halaman Profil) dan papan peringkat hanya berisi profil di perangkat yang sama.

Dokumen ini menjelaskan cara memindahkan penyimpanan ke **Supabase** (PostgreSQL + Auth) **tanpa mengubah halaman, konten, maupun mesin kuis**.

---

## 1. Peta lapisan

```
Halaman (src/pages)
   │
   ▼
AppState (src/state/AppState.tsx) ── satu-satunya yang membaca/menulis data
   │
   ├─ services/auth/authService.ts        akun: daftar, masuk, keluar, hapus
   ├─ services/progress/progressService.ts aturan XP, streak, hati, unlock, lencana
   │                                       (fungsi murni — tidak menyentuh penyimpanan)
   └─ services/storage/index.ts  ──►  ProgressRepository (interface)
                                        ├─ LocalRepository     ← bawaan (localStorage)
                                        └─ SupabaseRepository  ← contoh di bawah

src/content  (kurikulum, ujian, lencana)   ┐ tidak bergantung
src/engine   (pembuat soal & pemeriksa)    ┘ pada penyimpanan
```

Kontraknya ada di `src/services/storage/types.ts`:

```ts
export interface ProgressRepository {
  readonly name: string;
  listUsers(): Promise<UserProfile[]>;
  saveUser(user: UserProfile): Promise<void>;
  deleteUser(id: string): Promise<void>;
  getCurrentUserId(): Promise<string | null>;
  setCurrentUserId(id: string | null): Promise<void>;
  loadProgress(userId: string): Promise<UserProgress>;
  saveProgress(userId: string, progress: UserProgress): Promise<void>;
}
```

Seluruh progres seorang pengguna adalah satu dokumen `UserProgress` (XP, XP per hari, rekor tiap bagian, streak, hati, statistik kosakata, daftar kesalahan, lencana, riwayat kuis, hasil ujian). Karena itu backend paling sederhana cukup menyimpan dokumen tersebut sebagai `jsonb`, lalu (opsional) menyalin sebagian ke tabel ternormalisasi untuk analitik dan peringkat.

---

## 2. Siapkan Supabase

1. Buat project di [supabase.com](https://supabase.com).
2. Buka **SQL Editor**, tempel isi `supabase/schema.sql`, lalu **Run**. File ini aman dijalankan ulang. Isinya:

   | Tabel / fungsi | Fungsi |
   |---|---|
   | `profiles` | nama, avatar, target harian, pengaturan (1 baris per akun Auth; dibuat otomatis oleh trigger saat daftar) |
   | `progress_snapshots` | **sumber kebenaran**: dokumen `UserProgress` utuh |
   | `part_completions` | skor terbaik & jumlah percobaan per bagian (`L01-P01` … `L10-P50`) |
   | `xp_events` | log XP — dasar target harian & peringkat mingguan |
   | `vocab_progress` | statistik per kosakata (`L01-T01-V01`) |
   | `quiz_results` | riwayat sesi latihan |
   | `exam_results` | hasil simulasi ujian A1 per bagian |
   | `mistakes` | soal yang salah untuk diulang |
   | `weekly_leaderboard(limit)` | fungsi peringkat: hanya nama, avatar, total XP 7 hari |

   Semua tabel memakai **Row Level Security**: pengguna hanya bisa membaca dan menulis datanya sendiri.
3. **Authentication → Providers**: aktifkan Email (atau Google). Untuk aplikasi pribadi, kamu bisa mematikan *Confirm email* supaya bisa langsung masuk setelah mendaftar.
4. Pasang klien:

   ```bash
   npm install @supabase/supabase-js
   ```

5. Buat `.env.local` (jangan di-commit — sudah ada di `.gitignore`):

   ```bash
   VITE_SUPABASE_URL=https://xxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGciOi...   # kunci "anon"/publishable, BUKAN service_role
   ```

   Di Vercel: **Project → Settings → Environment Variables**, isi dua variabel yang sama, lalu deploy ulang.

---

## 3. Klien dan repository

`src/services/storage/supabaseClient.ts`

```ts
import { createClient } from '@supabase/supabase-js';

export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL as string,
  import.meta.env.VITE_SUPABASE_ANON_KEY as string,
);
```

`src/services/storage/supabaseRepository.ts`

```ts
import { supabase } from './supabaseClient';
import { migrateProgress } from './localRepository';
import { DEFAULT_SETTINGS, emptyProgress, type ProgressRepository, type UserProfile, type UserProgress } from './types';

interface ProfileRow {
  id: string;
  display_name: string;
  avatar: string;
  daily_goal: number;
  settings: Partial<UserProfile['settings']> | null;
  created_at: string;
}

function toProfile(r: ProfileRow): UserProfile {
  return {
    id: r.id,
    name: r.display_name,
    avatar: r.avatar,
    createdAt: Date.parse(r.created_at),
    settings: { ...DEFAULT_SETTINGS, ...(r.settings ?? {}), dailyGoal: r.daily_goal },
  };
}

export class SupabaseRepository implements ProgressRepository {
  readonly name = 'Supabase';

  async listUsers(): Promise<UserProfile[]> {
    const { data: auth } = await supabase.auth.getUser();
    if (!auth.user) return [];
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', auth.user.id)
      .maybeSingle<ProfileRow>();
    if (error) throw error;
    return data ? [toProfile(data)] : [];
  }

  async saveUser(user: UserProfile): Promise<void> {
    const { error } = await supabase.from('profiles').upsert({
      id: user.id,
      display_name: user.name,
      avatar: user.avatar,
      daily_goal: user.settings.dailyGoal,
      settings: user.settings,
    });
    if (error) throw error;
  }

  async deleteUser(id: string): Promise<void> {
    // Menghapus profil ikut menghapus semua datanya (on delete cascade).
    // Akun Auth-nya sendiri hanya bisa dihapus dengan service role,
    // misalnya lewat Supabase Edge Function atau dashboard.
    const { error } = await supabase.from('profiles').delete().eq('id', id);
    if (error) throw error;
    await supabase.auth.signOut();
  }

  async getCurrentUserId(): Promise<string | null> {
    const { data } = await supabase.auth.getSession();
    return data.session?.user.id ?? null;
  }

  async setCurrentUserId(id: string | null): Promise<void> {
    // Sesi dikelola Supabase Auth; null artinya keluar.
    if (id === null) await supabase.auth.signOut();
  }

  async loadProgress(userId: string): Promise<UserProgress> {
    const { data, error } = await supabase
      .from('progress_snapshots')
      .select('data')
      .eq('user_id', userId)
      .maybeSingle<{ data: Partial<UserProgress> }>();
    if (error) throw error;
    return data ? migrateProgress(data.data) : emptyProgress();
  }

  async saveProgress(userId: string, progress: UserProgress): Promise<void> {
    const { error } = await supabase
      .from('progress_snapshots')
      .upsert({ user_id: userId, data: progress, version: progress.v });
    if (error) throw error;
  }
}
```

Lalu ganti **satu baris** di `src/services/storage/index.ts`:

```ts
import { SupabaseRepository } from './supabaseRepository';
export const repository: ProgressRepository = new SupabaseRepository();
```

---

## 4. Akun sungguhan

Versi lokal memakai profil tanpa kata sandi (`authService.ts`). Dengan Supabase, ID profil harus sama dengan ID akun Auth, jadi ganti fungsi pendaftaran dan tambahkan kolom email + kata sandi di `src/pages/Onboarding.tsx` (dan tombol "Masuk" di `src/pages/Home.tsx`):

```ts
// src/services/auth/authService.ts (versi Supabase)
import { supabase } from '../storage/supabaseClient';
import { repository } from '../storage';
import { DEFAULT_SETTINGS, emptyProgress, type UserProfile } from '../storage/types';

export async function signUp(name: string, avatar: string, dailyGoal: number, email: string, password: string): Promise<UserProfile> {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { display_name: name } }, // dipakai trigger handle_new_user
  });
  if (error || !data.user) throw error ?? new Error('Pendaftaran gagal');
  const user: UserProfile = {
    id: data.user.id,
    name: name.trim().slice(0, 32) || 'Pelajar',
    avatar,
    createdAt: Date.now(),
    settings: { ...DEFAULT_SETTINGS, dailyGoal },
  };
  // Jika "Confirm email" aktif, belum ada sesi di sini: simpan profil & progres
  // setelah pengguna masuk pertama kali.
  if (data.session) {
    await repository.saveUser(user);
    await repository.saveProgress(user.id, emptyProgress());
  }
  return user;
}

export async function signInWithEmail(email: string, password: string): Promise<void> {
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
}

export async function signOut(): Promise<void> {
  await supabase.auth.signOut();
}
```

Setelah masuk, panggil `loadAll()` / muat ulang state seperti yang sudah dilakukan `AppState` saat aplikasi dibuka.

---

## 5. (Opsional) Isi tabel analitik & peringkat

`progress_snapshots` sudah cukup agar progres tersinkron. Agar peringkat online dan riwayat bisa dipakai, salin hasil tiap sesi ke tabel lain. Contoh helper:

```ts
// src/services/storage/supabaseSync.ts
import { supabase } from './supabaseClient';
import type { Session } from '../../engine/generate';
import type { SessionReport } from '../progress/progressService';
import type { ExamResult, UserProgress } from './types';

function xpSource(s: Session): 'lesson' | 'practice' | 'checkpoint' | 'final' {
  if (!s.partId) return 'practice';
  if (s.kind === 'checkpoint' || s.kind === 'final') return s.kind;
  return 'lesson';
}

export async function syncSession(userId: string, s: Session, r: SessionReport, durationSec: number, p: UserProgress) {
  await supabase.from('quiz_results').insert({
    user_id: userId,
    part_id: s.partId ?? null,
    kind: s.kind,
    title: s.title[1],
    total: r.total,
    correct: r.correct,
    xp: r.xp,
    duration_sec: durationSec,
    passed: r.passed,
  });
  if (r.xp > 0) {
    await supabase.from('xp_events').insert({ user_id: userId, amount: r.xp, source: xpSource(s), part_id: s.partId ?? null });
  }
  const rec = s.partId ? p.parts[s.partId] : undefined;
  if (s.partId && rec) {
    await supabase.from('part_completions').upsert({
      user_id: userId,
      part_id: s.partId,
      best_score: rec.best,
      attempts: rec.attempts,
      xp: rec.xp,
      first_at: new Date(rec.firstAt).toISOString(),
      last_at: new Date(rec.lastAt).toISOString(),
    });
  }
}

export async function syncExam(userId: string, e: ExamResult, xp: number) {
  await supabase.from('exam_results').insert({
    user_id: userId,
    hoeren: e.sections.hoeren.points,
    lesen: e.sections.lesen.points,
    schreiben: e.sections.schreiben.points,
    sprechen: e.sections.sprechen.points,
    total: e.total,
    passed: e.passed,
    weak_levels: e.weakLevels,
    detail: e,
  });
  if (xp > 0) await supabase.from('xp_events').insert({ user_id: userId, amount: xp, source: 'exam' });
}
```

Panggil dari `AppState.tsx` setelah `persist(next)`:

```ts
// di commitSession
if (userRef.current) void syncSession(userRef.current.id, session, report, durationSec, next).catch(console.warn);
// di commitExam
if (userRef.current) void syncExam(userRef.current.id, result, xp).catch(console.warn);
```

Peringkat mingguan di `src/pages/Leaderboard.tsx`:

```ts
const { data, error } = await supabase.rpc('weekly_leaderboard', { limit_count: 50 });
// data: { user_id, display_name, avatar, xp }[]
```

---

## 6. Catatan desain

- **Konflik antar-perangkat.** Snapshot memakai prinsip "penyimpanan terakhir menang". Jika kamu sering belajar di dua perangkat sekaligus, bandingkan `updated_at` sebelum menyimpan, atau gabungkan per bagian (ambil `best` tertinggi, jumlahkan `xpByDay`).
- **Offline.** Supabase butuh koneksi. Jika ingin tetap bisa belajar offline, simpan dulu ke `LocalRepository`, lalu kirim ke Supabase saat online.
- **Keamanan.** Jangan pernah memasukkan kunci `service_role` ke frontend. Semua akses dari browser memakai kunci anon + RLS di `schema.sql`.
- **Konten tetap statis.** Kurikulum (`src/content`) sengaja dibundel ke frontend agar cepat dan bisa dipakai tanpa server. Jika nanti ingin mengelola konten dari CMS/database, cukup buat loader yang menghasilkan struktur `LevelContent` yang sama (lihat `src/content/types.ts`) dan jalankan `npm run check:content` untuk validasi.

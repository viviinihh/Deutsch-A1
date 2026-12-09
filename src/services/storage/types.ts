import type { Exercise } from '../../engine/types';

export interface UserSettings {
  dailyGoal: number;
  sound: boolean;
  ttsRate: number;
  unlimitedHearts: boolean;
  exploreMode: boolean;
}

export interface UserProfile {
  id: string;
  name: string;
  avatar: string;
  createdAt: number;
  settings: UserSettings;
}

export interface PartRecord {
  best: number; // skor terbaik 0..1
  attempts: number;
  firstAt: number;
  lastAt: number;
  xp: number;
}

export interface VocabStat {
  learned: boolean;
  correct: number;
  wrong: number;
  last: number;
}

export interface MistakeItem {
  sig: string;
  ex: Exercise;
  given?: string;
  at: number;
  partId?: string;
}

export interface QuizResult {
  id: string;
  partId?: string;
  kind: string;
  title: string;
  at: number;
  total: number;
  correct: number;
  xp: number;
  durationSec: number;
  passed: boolean;
}

export interface ExamSectionScore {
  points: number; // dari 25
  max: number;
  correct: number;
  total: number;
}

export interface ExamResult {
  id: string;
  at: number;
  sections: Record<'hoeren' | 'lesen' | 'schreiben' | 'sprechen', ExamSectionScore>;
  total: number; // dari 100
  passed: boolean;
  weakLevels: number[];
}

export interface ProgressStats {
  lessons: number;
  perfect: number;
  exercises: number;
  correct: number;
  listening: number;
  speaking: number;
  writing: number;
  reviews: number;
  checkpoints: number;
}

export interface UserProgress {
  v: 1;
  xp: number;
  xpByDay: Record<string, number>;
  parts: Record<string, PartRecord>;
  streak: { current: number; best: number; last: string | null };
  hearts: { count: number; at: number };
  vocab: Record<string, VocabStat>;
  mistakes: MistakeItem[];
  badges: Record<string, number>;
  stats: ProgressStats;
  history: QuizResult[];
  exams: ExamResult[];
}

/**
 * Lapisan penyimpanan data pengguna.
 * Implementasi bawaan memakai localStorage (lihat localRepository.ts).
 * Untuk backend sungguhan (mis. Supabase/Postgres), buat implementasi baru
 * dari interface ini — lihat docs/BACKEND.md dan supabase/schema.sql.
 */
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

export const MAX_HEARTS = 5;

export function emptyProgress(now = Date.now()): UserProgress {
  return {
    v: 1,
    xp: 0,
    xpByDay: {},
    parts: {},
    streak: { current: 0, best: 0, last: null },
    hearts: { count: MAX_HEARTS, at: now },
    vocab: {},
    mistakes: [],
    badges: {},
    stats: { lessons: 0, perfect: 0, exercises: 0, correct: 0, listening: 0, speaking: 0, writing: 0, reviews: 0, checkpoints: 0 },
    history: [],
    exams: [],
  };
}

export const DEFAULT_SETTINGS: UserSettings = {
  dailyGoal: 50,
  sound: true,
  ttsRate: 0.95,
  unlimitedHearts: false,
  exploreMode: false,
};

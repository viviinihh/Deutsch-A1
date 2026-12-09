import { DEFAULT_SETTINGS, emptyProgress, type ProgressRepository, type UserProfile, type UserProgress } from './types';

const PREFIX = 'dj:v1:';
const memory = new Map<string, string>();

function safeGet(key: string): string | null {
  try {
    return window.localStorage.getItem(PREFIX + key);
  } catch {
    return memory.get(key) ?? null;
  }
}

function safeSet(key: string, value: string) {
  try {
    window.localStorage.setItem(PREFIX + key, value);
  } catch {
    memory.set(key, value);
  }
}

function safeRemove(key: string) {
  try {
    window.localStorage.removeItem(PREFIX + key);
  } catch {
    memory.delete(key);
  }
}

function readJSON<T>(key: string, fallback: T): T {
  const raw = safeGet(key);
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

/** Gabungkan data lama dengan struktur terbaru (migrasi ringan). */
export function migrateProgress(p: Partial<UserProgress>): UserProgress {
  const base = emptyProgress();
  return {
    ...base,
    ...p,
    streak: { ...base.streak, ...(p.streak ?? {}) },
    hearts: { ...base.hearts, ...(p.hearts ?? {}) },
    stats: { ...base.stats, ...(p.stats ?? {}) },
    v: 1,
  };
}

/** Repository bawaan: menyimpan semua data di localStorage peramban. */
export class LocalRepository implements ProgressRepository {
  readonly name = 'localStorage';

  async listUsers(): Promise<UserProfile[]> {
    const users = readJSON<UserProfile[]>('users', []);
    return users.map((u) => ({ ...u, settings: { ...DEFAULT_SETTINGS, ...(u.settings ?? {}) } }));
  }

  async saveUser(user: UserProfile): Promise<void> {
    const users = await this.listUsers();
    const idx = users.findIndex((u) => u.id === user.id);
    if (idx >= 0) users[idx] = user;
    else users.push(user);
    safeSet('users', JSON.stringify(users));
  }

  async deleteUser(id: string): Promise<void> {
    const users = (await this.listUsers()).filter((u) => u.id !== id);
    safeSet('users', JSON.stringify(users));
    safeRemove(`progress:${id}`);
    if ((await this.getCurrentUserId()) === id) await this.setCurrentUserId(null);
  }

  async getCurrentUserId(): Promise<string | null> {
    return safeGet('current');
  }

  async setCurrentUserId(id: string | null): Promise<void> {
    if (id) safeSet('current', id);
    else safeRemove('current');
  }

  async loadProgress(userId: string): Promise<UserProgress> {
    return migrateProgress(readJSON<Partial<UserProgress>>(`progress:${userId}`, {}));
  }

  async saveProgress(userId: string, progress: UserProgress): Promise<void> {
    safeSet(`progress:${userId}`, JSON.stringify(progress));
  }
}


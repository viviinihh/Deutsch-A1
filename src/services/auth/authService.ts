/**
 * Autentikasi lokal berbasis profil.
 * Setiap profil = satu "akun" di perangkat ini. Saat backend tersedia,
 * ganti fungsi-fungsi di sini dengan sign-up / sign-in sungguhan
 * (mis. Supabase Auth) tanpa perlu mengubah halaman.
 */
import { repository } from '../storage';
import { DEFAULT_SETTINGS, emptyProgress, type UserProfile } from '../storage/types';

export const AVATARS = ['🦊', '🐻', '🐼', '🐯', '🦁', '🐸', '🐧', '🐶', '🐱', '🐰', '🐨', '🦄', '🐝', '🌻', '🥨', '🚲'];

function newId() {
  try {
    return crypto.randomUUID();
  } catch {
    return `u-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  }
}

export async function signUp(name: string, avatar: string, dailyGoal: number): Promise<UserProfile> {
  const user: UserProfile = {
    id: newId(),
    name: name.trim().slice(0, 32) || 'Pelajar',
    avatar,
    createdAt: Date.now(),
    settings: { ...DEFAULT_SETTINGS, dailyGoal },
  };
  await repository.saveUser(user);
  await repository.saveProgress(user.id, emptyProgress());
  await repository.setCurrentUserId(user.id);
  return user;
}

export async function signIn(userId: string): Promise<void> {
  await repository.setCurrentUserId(userId);
}

export async function signOut(): Promise<void> {
  await repository.setCurrentUserId(null);
}

export async function removeAccount(userId: string): Promise<void> {
  await repository.deleteUser(userId);
}

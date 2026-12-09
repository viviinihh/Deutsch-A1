import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { Badge } from '../content/badges';
import type { Pair } from '../content/types';
import type { Session } from '../engine/generate';
import type { ExerciseOutcome } from '../engine/types';
import { removeAccount, signIn, signOut, signUp } from '../services/auth/authService';
import { setSpeechRate } from '../services/audio/audio';
import { applyExam, applySession, heartsNow, loseHeart as loseHeartFn, type SessionReport } from '../services/progress/progressService';
import { repository } from '../services/storage';
import { emptyProgress, type ExamResult, type UserProfile, type UserProgress, type UserSettings } from '../services/storage/types';

export interface Toast {
  id: number;
  icon: string;
  text: Pair;
}

interface AppState {
  ready: boolean;
  users: UserProfile[];
  user: UserProfile | null;
  progress: UserProgress | null;
  now: number;
  toasts: Toast[];
  createUser(name: string, avatar: string, dailyGoal: number): Promise<UserProfile>;
  switchUser(id: string): Promise<void>;
  logout(): Promise<void>;
  deleteUser(id: string): Promise<void>;
  updateUser(patch: { name?: string; avatar?: string; settings?: Partial<UserSettings> }): Promise<void>;
  commitSession(session: Session, outcomes: ExerciseOutcome[], durationSec: number): SessionReport;
  commitExam(result: ExamResult): { xp: number; newBadges: Badge[] };
  loseHeart(): number;
  resetProgress(): Promise<void>;
  exportData(): string;
  importData(json: string): Promise<boolean>;
  loadAll(): Promise<{ user: UserProfile; progress: UserProgress }[]>;
  toast(icon: string, text: Pair): void;
}

const Ctx = createContext<AppState | null>(null);

export function useApp(): AppState {
  const v = useContext(Ctx);
  if (!v) throw new Error('useApp di luar AppProvider');
  return v;
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [progress, setProgressState] = useState<UserProgress | null>(null);
  const [now, setNow] = useState(Date.now());
  const [toasts, setToasts] = useState<Toast[]>([]);
  const progressRef = useRef<UserProgress | null>(null);
  const userRef = useRef<UserProfile | null>(null);
  const toastId = useRef(0);

  const persist = useCallback((p: UserProgress) => {
    progressRef.current = p;
    setProgressState(p);
    const u = userRef.current;
    if (u) void repository.saveProgress(u.id, p);
  }, []);

  const activate = useCallback(async (u: UserProfile | null) => {
    userRef.current = u;
    setUser(u);
    if (u) {
      setSpeechRate(u.settings.ttsRate);
      const p = await repository.loadProgress(u.id);
      progressRef.current = p;
      setProgressState(p);
    } else {
      progressRef.current = null;
      setProgressState(null);
    }
  }, []);

  useEffect(() => {
    (async () => {
      const list = await repository.listUsers();
      setUsers(list);
      const cur = await repository.getCurrentUserId();
      await activate(list.find((u) => u.id === cur) ?? null);
      setReady(true);
    })();
  }, [activate]);

  useEffect(() => {
    const t = window.setInterval(() => setNow(Date.now()), 20000);
    const onFocus = () => setNow(Date.now());
    window.addEventListener('focus', onFocus);
    return () => {
      window.clearInterval(t);
      window.removeEventListener('focus', onFocus);
    };
  }, []);

  const toast = useCallback((icon: string, text: Pair) => {
    const id = ++toastId.current;
    setToasts((cur) => [...cur, { id, icon, text }]);
    window.setTimeout(() => setToasts((cur) => cur.filter((t) => t.id !== id)), 4200);
  }, []);

  const value = useMemo<AppState>(
    () => ({
      ready,
      users,
      user,
      progress,
      now,
      toasts,
      async createUser(name, avatar, dailyGoal) {
        const u = await signUp(name, avatar, dailyGoal);
        setUsers(await repository.listUsers());
        await activate(u);
        return u;
      },
      async switchUser(id) {
        await signIn(id);
        const list = await repository.listUsers();
        setUsers(list);
        await activate(list.find((u) => u.id === id) ?? null);
      },
      async logout() {
        await signOut();
        await activate(null);
      },
      async deleteUser(id) {
        await removeAccount(id);
        const list = await repository.listUsers();
        setUsers(list);
        if (userRef.current?.id === id) await activate(null);
      },
      async updateUser(patch) {
        const u = userRef.current;
        if (!u) return;
        const next: UserProfile = {
          ...u,
          name: patch.name ?? u.name,
          avatar: patch.avatar ?? u.avatar,
          settings: { ...u.settings, ...(patch.settings ?? {}) },
        };
        if (patch.settings?.ttsRate) setSpeechRate(patch.settings.ttsRate);
        await repository.saveUser(next);
        userRef.current = next;
        setUser(next);
        setUsers(await repository.listUsers());
      },
      commitSession(session, outcomes, durationSec) {
        const p = progressRef.current ?? emptyProgress();
        const { progress: next, report } = applySession(p, session, outcomes, durationSec);
        persist(next);
        report.newBadges.forEach((b) => toast(b.icon, [`Neues Abzeichen: ${b.title[0]}`, `Lencana baru: ${b.title[1]}`]));
        return report;
      },
      commitExam(result) {
        const p = progressRef.current ?? emptyProgress();
        const { progress: next, xp, newBadges } = applyExam(p, result);
        persist(next);
        newBadges.forEach((b) => toast(b.icon, [`Neues Abzeichen: ${b.title[0]}`, `Lencana baru: ${b.title[1]}`]));
        return { xp, newBadges };
      },
      loseHeart() {
        const p = progressRef.current;
        const u = userRef.current;
        if (!p || u?.settings.unlimitedHearts) return 99;
        const next = loseHeartFn(p);
        persist(next);
        return heartsNow(next);
      },
      async resetProgress() {
        persist(emptyProgress());
      },
      exportData() {
        return JSON.stringify(
          { app: 'deutsch-journey', version: 1, exportedAt: new Date().toISOString(), user: userRef.current, progress: progressRef.current },
          null,
          2,
        );
      },
      async importData(json) {
        try {
          const data = JSON.parse(json) as { app?: string; user?: UserProfile; progress?: UserProgress };
          if (data.app !== 'deutsch-journey' || !data.user?.id || !data.progress) return false;
          await repository.saveUser(data.user);
          await repository.saveProgress(data.user.id, data.progress);
          await signIn(data.user.id);
          setUsers(await repository.listUsers());
          await activate(data.user);
          return true;
        } catch {
          return false;
        }
      },
      async loadAll() {
        const list = await repository.listUsers();
        return Promise.all(list.map(async (u) => ({ user: u, progress: await repository.loadProgress(u.id) })));
      },
      toast,
    }),
    [ready, users, user, progress, now, toasts, activate, persist, toast],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

/**
 * Logika progres (murni, tanpa efek samping): XP, streak, hati, kunci bagian,
 * statistik kosakata, daftar kesalahan, dan lencana.
 */
import { BADGES, type Badge, type BadgeStats } from '../../content/badges';
import { LEVELS, PARTS, PARTS_PER_LEVEL, TOTAL_PARTS, getPart, partsOfLevel, vocabKey } from '../../content/curriculum';
import type { Part } from '../../content/types';
import type { Session } from '../../engine/generate';
import type { Exercise, ExerciseOutcome } from '../../engine/types';
import { MAX_HEARTS, type ExamResult, type UserProgress, type UserSettings } from '../storage/types';

export const HEART_REGEN_MS = 30 * 60 * 1000;

// ---------------------------------------------------------------- tanggal
export function dayKey(d: Date = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function addDays(key: string, delta: number): string {
  const [y, m, d] = key.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + delta);
  return dayKey(dt);
}

export function lastDays(n: number, today = dayKey()): string[] {
  return Array.from({ length: n }, (_, i) => addDays(today, i - n + 1));
}

// ---------------------------------------------------------------- streak & XP
export function effectiveStreak(p: UserProgress, today = dayKey()): number {
  const last = p.streak.last;
  if (!last) return 0;
  if (last === today || last === addDays(today, -1)) return p.streak.current;
  return 0;
}

export function xpToday(p: UserProgress, today = dayKey()): number {
  return p.xpByDay[today] ?? 0;
}

export function xpLastDays(p: UserProgress, n = 7, today = dayKey()): number {
  return lastDays(n, today).reduce((sum, d) => sum + (p.xpByDay[d] ?? 0), 0);
}

function bumpStreak(p: UserProgress, today: string) {
  const s = p.streak;
  if (s.last === today) return;
  s.current = s.last === addDays(today, -1) ? s.current + 1 : 1;
  s.last = today;
  s.best = Math.max(s.best, s.current);
}

// ---------------------------------------------------------------- hati
export function normalizeHearts(h: { count: number; at: number }, now = Date.now()) {
  if (h.count >= MAX_HEARTS) return { count: MAX_HEARTS, at: now };
  const ticks = Math.floor((now - h.at) / HEART_REGEN_MS);
  if (ticks <= 0) return { ...h };
  const count = Math.min(MAX_HEARTS, h.count + ticks);
  return { count, at: count >= MAX_HEARTS ? now : h.at + ticks * HEART_REGEN_MS };
}

export function heartsNow(p: UserProgress, now = Date.now()): number {
  return normalizeHearts(p.hearts, now).count;
}

export function nextHeartMs(p: UserProgress, now = Date.now()): number {
  const h = normalizeHearts(p.hearts, now);
  if (h.count >= MAX_HEARTS) return 0;
  return Math.max(0, h.at + HEART_REGEN_MS - now);
}

export function loseHeart(p: UserProgress, now = Date.now()): UserProgress {
  const h = normalizeHearts(p.hearts, now);
  const wasFull = h.count >= MAX_HEARTS;
  return { ...p, hearts: { count: Math.max(0, h.count - 1), at: wasFull ? now : h.at } };
}

export function gainHeart(p: UserProgress, n = 1, now = Date.now()): UserProgress {
  const h = normalizeHearts(p.hearts, now);
  const count = Math.min(MAX_HEARTS, h.count + n);
  return { ...p, hearts: { count, at: count >= MAX_HEARTS ? now : h.at } };
}

// ---------------------------------------------------------------- bagian & level
export function isCompleted(p: UserProgress, partId: string) {
  return !!p.parts[partId];
}

export function isUnlocked(p: UserProgress, part: Part, settings?: UserSettings): boolean {
  if (settings?.exploreMode) return true;
  if (part.global === 1) return true;
  const prev = PARTS[part.global - 2];
  return !!p.parts[prev.id] || !!p.parts[part.id];
}

export function nextPart(p: UserProgress): Part {
  return PARTS.find((pt) => !p.parts[pt.id]) ?? PARTS[PARTS.length - 1];
}

export function completedCount(p: UserProgress): number {
  return Object.keys(p.parts).filter((id) => getPart(id)).length;
}

export function levelDone(p: UserProgress, level: number): number {
  return partsOfLevel(level).filter((pt) => p.parts[pt.id]).length;
}

export function levelCompleted(p: UserProgress, level: number): boolean {
  return !!p.parts[partsOfLevel(level)[PARTS_PER_LEVEL - 1].id];
}

export function levelsCompleted(p: UserProgress): number {
  return LEVELS.filter((l) => levelCompleted(p, l.n)).length;
}

export function overallPct(p: UserProgress): number {
  return Math.round((completedCount(p) / TOTAL_PARTS) * 100);
}

export function vocabLearned(p: UserProgress): number {
  return Object.values(p.vocab).filter((v) => v.learned).length;
}

/** Kosakata yang sudah dipelajari, diurutkan dari yang paling lemah. */
export function weakVocab(p: UserProgress): string[] {
  return Object.entries(p.vocab)
    .filter(([, v]) => v.learned)
    .sort(([, a], [, b]) => b.wrong - b.correct - (a.wrong - a.correct) || a.last - b.last)
    .map(([k]) => k);
}

// ---------------------------------------------------------------- lencana
export function badgeStats(p: UserProgress): BadgeStats {
  return {
    xp: p.xp,
    streakBest: p.streak.best,
    lessons: p.stats.lessons,
    perfect: p.stats.perfect,
    vocab: vocabLearned(p),
    checkpoints: p.stats.checkpoints,
    levels: levelsCompleted(p),
    listening: p.stats.listening,
    speaking: p.stats.speaking,
    writing: p.stats.writing,
    reviews: p.stats.reviews,
    exams: p.exams.length,
    examPassed: p.exams.some((e) => e.passed),
  };
}

function awardBadges(p: UserProgress, now: number): Badge[] {
  const s = badgeStats(p);
  const fresh: Badge[] = [];
  for (const b of BADGES) {
    if (!p.badges[b.id] && b.test(s)) {
      p.badges[b.id] = now;
      fresh.push(b);
    }
  }
  return fresh;
}

// ---------------------------------------------------------------- kesalahan
export function exerciseSig(ex: Exercise): string | null {
  switch (ex.kind) {
    case 'mc':
      return `mc:${ex.prompt[0]}:${ex.optionsLang}`;
    case 'complete':
    case 'fill':
      return `${ex.kind}:${ex.sentence[0]}`;
    case 'arrange':
      return `arrange:${ex.target}`;
    case 'translate':
      return `translate:${ex.source[1]}`;
    case 'listen':
      return `listen:${ex.mode}:${ex.audio}`;
    case 'reading':
      return `reading:${ex.title[0]}`;
    default:
      return null; // match, speak, write tidak dimasukkan ke daftar kesalahan
  }
}

function markTopicVocab(p: UserProgress, level: number, topic: number, now: number) {
  LEVELS[level - 1].topics[topic].vocab.forEach((_, i) => {
    const key = vocabKey(level, topic, i);
    const cur = p.vocab[key];
    p.vocab[key] = cur ? { ...cur, learned: true } : { learned: true, correct: 0, wrong: 0, last: now };
  });
}

// ---------------------------------------------------------------- hasil sesi
export interface SessionReport {
  xp: number;
  passed: boolean;
  scorePct: number;
  correct: number;
  total: number;
  perfect: boolean;
  streakBefore: number;
  streakAfter: number;
  dailyBefore: number;
  dailyAfter: number;
  newBadges: Badge[];
  levelCompleted?: number;
  heartGained: boolean;
  jumped: number;
}

export function applySession(
  p0: UserProgress,
  session: Session,
  outcomes: ExerciseOutcome[],
  durationSec: number,
  now = Date.now(),
): { progress: UserProgress; report: SessionReport } {
  const p: UserProgress = structuredClone(p0);
  const today = dayKey(new Date(now));
  const total = outcomes.length;
  const correct = outcomes.filter((o) => o.correct).length;
  const scorePct = total ? outcomes.reduce((s, o) => s + o.score, 0) / total : 1;
  const passed = session.passThreshold ? scorePct >= session.passThreshold - 1e-9 : true;
  const perfect = total > 0 && outcomes.every((o) => o.correct && !o.hint);

  let xp = outcomes.reduce((s, o) => s + (o.correct ? (o.hint ? 1 : 2) : 0), 0);
  if (passed) {
    xp += session.kind === 'final' ? 30 : session.kind === 'checkpoint' ? 15 : 5;
    if (perfect) xp += 5;
  }

  const streakBefore = effectiveStreak(p0, today);
  const dailyBefore = xpToday(p0, today);
  p.xp += xp;
  p.xpByDay[today] = (p.xpByDay[today] ?? 0) + xp;
  if (passed) bumpStreak(p, today);

  // statistik soal
  p.stats.exercises += total;
  p.stats.correct += correct;
  for (const o of outcomes) {
    if (!o.correct) continue;
    if (o.ex.kind === 'speak') p.stats.speaking++;
    else if (o.ex.kind === 'write') p.stats.writing++;
    else if (o.ex.skill === 'listening') p.stats.listening++;
  }

  // statistik kosakata
  for (const o of outcomes) {
    const key = o.ex.vocabKey;
    if (!key) continue;
    const cur = p.vocab[key] ?? { learned: false, correct: 0, wrong: 0, last: now };
    p.vocab[key] = { ...cur, correct: cur.correct + (o.correct ? 1 : 0), wrong: cur.wrong + (o.correct ? 0 : 1), last: now };
  }

  // daftar kesalahan
  if (session.mode === 'mistakes') {
    const fixed = new Set(outcomes.filter((o) => o.correct).map((o) => exerciseSig(o.ex)));
    p.mistakes = p.mistakes.filter((m) => !fixed.has(m.sig));
  }
  for (const o of outcomes) {
    if (o.correct) continue;
    const sig = exerciseSig(o.ex);
    if (!sig) continue;
    p.mistakes = [{ sig, ex: o.ex, given: o.given, at: now, partId: session.partId }, ...p.mistakes.filter((m) => m.sig !== sig)].slice(0, 150);
  }

  // bagian & level
  let jumped = 0;
  let levelDoneNow: number | undefined;
  if (session.partId && passed) {
    const rec = p.parts[session.partId];
    p.parts[session.partId] = rec
      ? { ...rec, best: Math.max(rec.best, scorePct), attempts: rec.attempts + 1, lastAt: now, xp: rec.xp + xp }
      : { best: scorePct, attempts: 1, firstAt: now, lastAt: now, xp };
    p.stats.lessons++;
    if (perfect) p.stats.perfect++;
    if (session.kind === 'checkpoint') p.stats.checkpoints++;
    if (session.kind === 'learn' && session.level && session.topic !== undefined) {
      markTopicVocab(p, session.level, session.topic, now);
    }
    if (session.jumpTest) {
      const target = getPart(session.partId)!;
      for (const pt of PARTS) {
        if (pt.global >= target.global) break;
        if (!p.parts[pt.id]) {
          p.parts[pt.id] = { best: 0, attempts: 0, firstAt: now, lastAt: now, xp: 0 };
          jumped++;
          if (pt.kind === 'learn') markTopicVocab(p, pt.level, pt.topic, now);
        }
      }
    }
    if (session.kind === 'final' && !levelCompleted(p0, session.level ?? 0)) levelDoneNow = session.level;
  } else if (session.kind === 'practice' && total > 0) {
    p.stats.reviews++;
  }

  // latihan mengembalikan 1 hati
  let heartGained = false;
  if (session.kind === 'practice' && total > 0 && normalizeHearts(p.hearts, now).count < MAX_HEARTS) {
    p.hearts = gainHeart(p, 1, now).hearts;
    heartGained = true;
  }

  p.history = [
    {
      id: session.id,
      partId: session.partId,
      kind: session.kind,
      title: session.title[1],
      at: now,
      total,
      correct,
      xp,
      durationSec,
      passed,
    },
    ...p.history,
  ].slice(0, 200);

  const newBadges = awardBadges(p, now);

  return {
    progress: p,
    report: {
      xp,
      passed,
      scorePct,
      correct,
      total,
      perfect,
      streakBefore,
      streakAfter: effectiveStreak(p, today),
      dailyBefore,
      dailyAfter: xpToday(p, today),
      newBadges,
      levelCompleted: levelDoneNow,
      heartGained,
      jumped,
    },
  };
}

export function applyExam(p0: UserProgress, result: ExamResult, now = Date.now()) {
  const p: UserProgress = structuredClone(p0);
  const today = dayKey(new Date(now));
  const xp = Math.round(result.total / 2);
  p.xp += xp;
  p.xpByDay[today] = (p.xpByDay[today] ?? 0) + xp;
  bumpStreak(p, today);
  p.exams = [result, ...p.exams].slice(0, 30);
  const newBadges = awardBadges(p, now);
  return { progress: p, xp, newBadges };
}

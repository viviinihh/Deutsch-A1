import type { LevelContent, Part, PartKind, Pair, Topic } from './types';
import level01 from './levels/level01.ts';
import level02 from './levels/level02.ts';
import level03 from './levels/level03.ts';
import level04 from './levels/level04.ts';
import level05 from './levels/level05.ts';
import level06 from './levels/level06.ts';
import level07 from './levels/level07.ts';
import level08 from './levels/level08.ts';
import level09 from './levels/level09.ts';
import level10 from './levels/level10.ts';

export const LEVELS: LevelContent[] = [
  level01, level02, level03, level04, level05,
  level06, level07, level08, level09, level10,
];

export const PARTS_PER_LEVEL = 50;
export const TOPICS_PER_LEVEL = 10;
export const TOTAL_PARTS = LEVELS.length * PARTS_PER_LEVEL;

/**
 * Setiap topik terdiri dari 5 bagian dengan fokus keterampilan berbeda:
 * Pelajari → Latihan → Dengar & Ucapkan → Baca & Tulis → Ulasan/Checkpoint.
 * Bagian ke-5 dari topik genap (2, 4, 6, 8) adalah checkpoint,
 * bagian ke-5 dari topik ke-10 adalah ujian akhir level.
 */
export function kindFor(index: number): PartKind {
  const topic = Math.floor(index / 5);
  const slot = index % 5;
  if (slot === 0) return 'learn';
  if (slot === 1) return 'practice';
  if (slot === 2) return 'listen';
  if (slot === 3) return 'read';
  if (topic === TOPICS_PER_LEVEL - 1) return 'final';
  return topic % 2 === 1 ? 'checkpoint' : 'review';
}

export const KIND_META: Record<PartKind, { label: Pair; icon: string; desc: Pair }> = {
  learn: {
    label: ['Lernen', 'Pelajari'],
    icon: '📘',
    desc: ['Neue Wörter und Regeln kennenlernen.', 'Mengenal kosakata dan aturan baru.'],
  },
  practice: {
    label: ['Üben', 'Latihan'],
    icon: '✏️',
    desc: ['Lücken füllen, Sätze bauen, übersetzen.', 'Mengisi kalimat, menyusun kata, menerjemahkan.'],
  },
  listen: {
    label: ['Hören & Sprechen', 'Dengar & Ucapkan'],
    icon: '🎧',
    desc: ['Gut zuhören und laut nachsprechen.', 'Mendengarkan dengan baik dan menirukan dengan suara.'],
  },
  read: {
    label: ['Lesen & Schreiben', 'Baca & Tulis'],
    icon: '📖',
    desc: ['Einen kurzen Text lesen und selbst schreiben.', 'Membaca teks pendek dan menulis sendiri.'],
  },
  review: {
    label: ['Wiederholung', 'Ulasan'],
    icon: '🔁',
    desc: ['Das Thema gemischt wiederholen.', 'Mengulang seluruh topik secara acak.'],
  },
  checkpoint: {
    label: ['Checkpoint', 'Checkpoint'],
    icon: '🛡️',
    desc: ['Zwei Themen testen. Ab 70 % geht es weiter.', 'Menguji dua topik. Lulus mulai skor 70%.'],
  },
  final: {
    label: ['Abschlusstest', 'Ujian Akhir Level'],
    icon: '🏆',
    desc: ['Das ganze Level testen. Ab 70 % ist das Level geschafft.', 'Menguji seluruh level. Lulus mulai skor 70%.'],
  },
};

export const PASS_THRESHOLD: Partial<Record<PartKind, number>> = {
  checkpoint: 0.7,
  final: 0.7,
};

function pad(n: number) {
  return n.toString().padStart(2, '0');
}

export function partId(level: number, index: number) {
  return `L${pad(level)}-P${pad(index + 1)}`;
}

export const PARTS: Part[] = LEVELS.flatMap((lvl, li) =>
  Array.from({ length: PARTS_PER_LEVEL }, (_, index) => ({
    id: partId(lvl.n, index),
    level: lvl.n,
    index,
    global: li * PARTS_PER_LEVEL + index + 1,
    topic: Math.floor(index / 5),
    kind: kindFor(index),
  })),
);

const PART_MAP = new Map(PARTS.map((p) => [p.id, p]));

export function getPart(id: string): Part | undefined {
  return PART_MAP.get(id);
}

export function getLevel(n: number): LevelContent {
  return LEVELS[n - 1];
}

export function getTopic(level: number, topic: number): Topic {
  return LEVELS[level - 1].topics[topic];
}

export function topicKey(level: number, topic: number) {
  return `L${pad(level)}-T${pad(topic + 1)}`;
}

export function vocabKey(level: number, topic: number, i: number) {
  return `${topicKey(level, topic)}-V${pad(i + 1)}`;
}

export function partsOfLevel(level: number): Part[] {
  const start = (level - 1) * PARTS_PER_LEVEL;
  return PARTS.slice(start, start + PARTS_PER_LEVEL);
}

export function partTitle(part: Part): Pair {
  const t = getTopic(part.level, part.topic).title;
  const k = KIND_META[part.kind].label;
  if (part.kind === 'checkpoint') {
    const prev = getTopic(part.level, part.topic - 1).title;
    return [`Checkpoint: ${prev[0]} + ${t[0]}`, `Checkpoint: ${prev[1]} + ${t[1]}`];
  }
  if (part.kind === 'final') {
    const l = getLevel(part.level).title;
    return [`Abschlusstest: ${l[0]}`, `Ujian Akhir: ${l[1]}`];
  }
  return [`${k[0]}: ${t[0]}`, `${k[1]}: ${t[1]}`];
}

export interface VocabRef {
  key: string;
  de: string;
  id: string;
  note?: string;
  level: number;
  topic: number;
}

export const ALL_VOCAB: VocabRef[] = LEVELS.flatMap((lvl) =>
  lvl.topics.flatMap((t, ti) =>
    t.vocab.map(([de, id, note], vi) => ({ key: vocabKey(lvl.n, ti, vi), de, id, note, level: lvl.n, topic: ti })),
  ),
);

export const VOCAB_MAP = new Map(ALL_VOCAB.map((v) => [v.key, v]));

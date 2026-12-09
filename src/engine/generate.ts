/**
 * Quiz engine: membuat soal dari data konten (kosakata, contoh kalimat, drill, teks).
 * Setiap jenis bagian (Pelajari, Latihan, Dengar & Ucapkan, Baca & Tulis, Ulasan,
 * Checkpoint, Ujian Akhir) punya resep soal sendiri.
 */
import {
  LEVELS,
  PASS_THRESHOLD,
  getTopic,
  partId,
  partTitle,
  topicKey,
  vocabKey,
  VOCAB_MAP,
} from '../content/curriculum';
import type { Drill, Pair, Part, PartKind, Topic } from '../content/types';
import { INSTR } from '../content/ui';
import { sentencePunct, tokenize } from './check';
import { makeRng, pick, sample, shuffle, type Rng } from './random';
import type {
  ArrangeEx,
  CompleteEx,
  Exercise,
  FillEx,
  ListenEx,
  MatchEx,
  MCEx,
  ReadingEx,
  SpeakEx,
  TranslateEx,
  WriteEx,
} from './types';

export type PracticeMode = 'mistakes' | 'vocab' | 'listening' | 'speaking';

export interface Session {
  id: string;
  partId?: string;
  level?: number;
  topic?: number;
  kind: PartKind | 'practice';
  mode?: PracticeMode;
  title: Pair;
  exercises: Exercise[];
  useHearts: boolean;
  passThreshold?: number;
  showIntro: boolean;
  jumpTest?: boolean;
}

interface Ctx {
  level: number;
  t: number;
  topic: Topic;
  key: string;
  rng: Rng;
  uid: () => string;
  used: Set<string>;
}

const ARTICLES = new Set(['der', 'die', 'das', 'ein', 'eine', 'einen', 'den', 'dem']);

function stripArticle(de: string): string | null {
  const m = de.match(/^(der|die|das)\s+(.+)$/);
  return m ? m[2] : null;
}

function makeCtx(level: number, t: number, rng: Rng, uid: () => string, used: Set<string>): Ctx {
  return { level, t, topic: getTopic(level, t), key: topicKey(level, t), rng, uid, used };
}

/** Pilih indeks item yang belum dipakai di sesi ini jika memungkinkan. */
function pickIndex(c: Ctx, length: number, prefix: string, filter: (i: number) => boolean = () => true): number {
  const all = Array.from({ length }, (_, i) => i).filter(filter);
  if (!all.length) return -1;
  const fresh = all.filter((i) => !c.used.has(`${c.key}:${prefix}:${i}`));
  const idx = pick(fresh.length ? fresh : all, c.rng);
  c.used.add(`${c.key}:${prefix}:${idx}`);
  return idx;
}

/** Distraktor kosakata: dari topik yang sama, lalu dari topik lain di level yang sama. */
function vocabPool(c: Ctx, exclude: number) {
  const v = c.topic.vocab[exclude];
  const seenDe = new Set([v[0].toLowerCase()]);
  const seenId = new Set([v[1].toLowerCase()]);
  const out: { de: string; id: string }[] = [];
  const add = (de: string, id: string) => {
    if (seenDe.has(de.toLowerCase()) || seenId.has(id.toLowerCase())) return;
    seenDe.add(de.toLowerCase());
    seenId.add(id.toLowerCase());
    out.push({ de, id });
  };
  shuffle(c.topic.vocab, c.rng).forEach(([de, id]) => add(de, id));
  if (out.length < 3) {
    const lvl = LEVELS[c.level - 1];
    shuffle(lvl.topics, c.rng).forEach((tp) => tp.vocab.forEach(([de, id]) => add(de, id)));
  }
  return out;
}

function vocabExplain(de: string, id: string, note?: string): Pair {
  return [`„${de}“ bedeutet „${id}“.`, `“${de}” artinya “${id}”${note ? ` (${note})` : ''}.`];
}

function vocabMC(c: Ctx, dir: 'de2id' | 'id2de'): MCEx | null {
  const vi = pickIndex(c, c.topic.vocab.length, 'v');
  if (vi < 0) return null;
  const [de, id, note] = c.topic.vocab[vi];
  const pool = vocabPool(c, vi);
  if (pool.length < 2) return null;
  const distract = sample(pool, 3, c.rng);
  const optsRaw = [dir === 'de2id' ? id : de, ...distract.map((d) => (dir === 'de2id' ? d.id : d.de))];
  const options = shuffle(optsRaw, c.rng);
  return {
    uid: c.uid(),
    kind: 'mc',
    skill: 'vocab',
    topicKey: c.key,
    vocabKey: vocabKey(c.level, c.t, vi),
    instr: dir === 'de2id' ? INSTR.vocabDe2Id : INSTR.vocabId2De,
    prompt: [de, id],
    promptLang: dir === 'de2id' ? 'de' : 'id',
    options,
    optionsLang: dir === 'de2id' ? 'id' : 'de',
    answer: options.indexOf(optsRaw[0]),
    explain: vocabExplain(de, id, note),
  };
}

function exampleOthers(c: Ctx, si: number): Pair[] {
  const mine = c.topic.examples[si];
  const others = c.topic.examples.filter((e, i) => i !== si && e[0] !== mine[0] && e[1] !== mine[1]);
  if (others.length >= 3) return others;
  const more = LEVELS[c.level - 1].topics
    .filter((_, ti) => ti !== c.t)
    .flatMap((tp) => tp.examples)
    .filter((e) => e[0] !== mine[0] && e[1] !== mine[1]);
  return [...others, ...shuffle(more, c.rng).slice(0, 3 - others.length)];
}

function sentenceMC(c: Ctx, dir: 'de2id' | 'id2de'): MCEx | null {
  const si = pickIndex(c, c.topic.examples.length, 's');
  if (si < 0) return null;
  const [de, id] = c.topic.examples[si];
  const others = sample(exampleOthers(c, si), 3, c.rng);
  if (others.length < 2) return null;
  const correct = dir === 'de2id' ? id : de;
  const optsRaw = [correct, ...others.map((o) => (dir === 'de2id' ? o[1] : o[0]))];
  const options = shuffle(optsRaw, c.rng);
  return {
    uid: c.uid(),
    kind: 'mc',
    skill: 'reading',
    topicKey: c.key,
    instr: dir === 'de2id' ? INSTR.sentDe2Id : INSTR.sentId2De,
    prompt: [de, id],
    promptLang: dir === 'de2id' ? 'de' : 'id',
    options,
    optionsLang: dir === 'de2id' ? 'id' : 'de',
    answer: options.indexOf(correct),
    explain: [`„${de}“ bedeutet: „${id}“`, `“${de}” artinya: “${id}”`],
  };
}

function matchEx(c: Ctx, n = 5): MatchEx | null {
  const seenDe = new Set<string>();
  const seenId = new Set<string>();
  const pairs: [string, string][] = [];
  for (const [de, id] of shuffle(c.topic.vocab, c.rng)) {
    if (seenDe.has(de) || seenId.has(id)) continue;
    seenDe.add(de);
    seenId.add(id);
    pairs.push([de, id]);
    if (pairs.length >= n) break;
  }
  if (pairs.length < 3) return null;
  return { uid: c.uid(), kind: 'match', skill: 'vocab', topicKey: c.key, instr: INSTR.match, pairs };
}

function listenChoose(c: Ctx): ListenEx | null {
  const si = pickIndex(c, c.topic.examples.length, 'ls');
  if (si < 0) return null;
  const [de, id] = c.topic.examples[si];
  const others = sample(exampleOthers(c, si), 2, c.rng).map((o) => o[0]);
  if (others.length < 2) return null;
  const options = shuffle([de, ...others], c.rng);
  return {
    uid: c.uid(),
    kind: 'listen',
    mode: 'choose',
    skill: 'listening',
    topicKey: c.key,
    instr: INSTR.listenChoose,
    audio: de,
    audioId: id,
    options,
    answer: options.indexOf(de),
    explain: [`Du hast gehört: „${de}“`, `Yang diucapkan: “${de}” — artinya “${id}”.`],
  };
}

function listenMeaning(c: Ctx): ListenEx | null {
  const vi = pickIndex(c, c.topic.vocab.length, 'lm');
  if (vi < 0) return null;
  const [de, id, note] = c.topic.vocab[vi];
  const distract = sample(vocabPool(c, vi), 3, c.rng).map((d) => d.id);
  if (distract.length < 2) return null;
  const options = shuffle([id, ...distract], c.rng);
  return {
    uid: c.uid(),
    kind: 'listen',
    mode: 'meaning',
    skill: 'listening',
    topicKey: c.key,
    vocabKey: vocabKey(c.level, c.t, vi),
    instr: INSTR.listenMeaning,
    audio: de,
    audioId: id,
    options,
    answer: options.indexOf(id),
    explain: vocabExplain(de, id, note),
  };
}

function listenType(c: Ctx): ListenEx | null {
  const vi = pickIndex(c, c.topic.vocab.length, 'lt', (i) => tokenize(c.topic.vocab[i][0]).length <= 4);
  if (vi < 0) return null;
  const [de, id] = c.topic.vocab[vi];
  const bare = stripArticle(de);
  return {
    uid: c.uid(),
    kind: 'listen',
    mode: 'type',
    skill: 'listening',
    topicKey: c.key,
    vocabKey: vocabKey(c.level, c.t, vi),
    instr: INSTR.listenType,
    audio: de,
    audioId: id,
    answer: bare ? [de, bare] : [de],
    explain: [`Man schreibt: „${de}“ (${id}).`, `Ditulis: “${de}” (${id}).`],
  };
}

function distractorTiles(c: Ctx, target: string[], n: number): string[] {
  const lower = new Set(target.map((w) => w.toLowerCase()));
  const pool = new Set<string>();
  const sources = [...c.topic.examples, ...LEVELS[c.level - 1].topics.flatMap((tp) => tp.examples)];
  for (const [de] of sources) {
    for (const w of tokenize(de)) {
      if (!lower.has(w.toLowerCase()) && /^[A-Za-zÄÖÜäöüß-]+$/.test(w)) pool.add(w);
    }
    if (pool.size > 24) break;
  }
  return sample([...pool], n, c.rng);
}

function arrangeEx(c: Ctx, fromAudio: boolean): ArrangeEx | null {
  const si = pickIndex(c, c.topic.examples.length, fromAudio ? 'aa' : 'a', (i) => {
    const n = tokenize(c.topic.examples[i][0]).length;
    return n >= 2 && n <= 9;
  });
  if (si < 0) return null;
  const [de, id] = c.topic.examples[si];
  const words = tokenize(de);
  const tiles = shuffle([...words, ...distractorTiles(c, words, words.length > 6 ? 2 : 3)], c.rng);
  return {
    uid: c.uid(),
    kind: 'arrange',
    skill: fromAudio ? 'listening' : 'grammar',
    topicKey: c.key,
    instr: fromAudio ? INSTR.arrangeAudio : INSTR.arrange,
    source: fromAudio ? undefined : [de, id],
    audio: fromAudio ? de : undefined,
    target: words.join(' '),
    targetId: id,
    tiles,
    explain: [`Der Satz lautet: „${de}“`, `Kalimatnya: “${de}” — “${id}”`],
  };
}

/** Pilih kata yang dikosongkan: utamakan kata dari daftar kosakata, lalu kata kerja (posisi 2). */
function blankIndex(c: Ctx, words: string[]): number {
  const vocabWords = new Set(
    c.topic.vocab.flatMap(([de]) => tokenize(de).map((w) => w.toLowerCase())).filter((w) => !ARTICLES.has(w) && w.length > 1),
  );
  const cand = words
    .map((w, i) => ({ w, i }))
    .filter(({ w, i }) => vocabWords.has(w.toLowerCase()) && !(i > 0 && /^[A-ZÄÖÜ]/.test(w) && !vocabWords.has(w.toLowerCase())));
  if (cand.length) return pick(cand, c.rng).i;
  if (words.length > 1 && words[1].length > 1) return 1;
  let best = 0;
  words.forEach((w, i) => {
    if (w.length > words[best].length) best = i;
  });
  return best;
}

function fillEx(c: Ctx): FillEx | null {
  const si = pickIndex(c, c.topic.examples.length, 'f', (i) => tokenize(c.topic.examples[i][0]).length >= 2);
  if (si < 0) return null;
  const [de, id] = c.topic.examples[si];
  const words = tokenize(de);
  const bi = blankIndex(c, words);
  const answer = words[bi];
  const blanked = words.map((w, i) => (i === bi ? '___' : w)).join(' ') + sentencePunct(de);
  return {
    uid: c.uid(),
    kind: 'fill',
    skill: 'grammar',
    topicKey: c.key,
    instr: INSTR.fill,
    sentence: [blanked, id],
    answers: [answer],
    explain: [`Vollständig: „${de}“`, `Kalimat lengkap: “${de}” — “${id}”`],
  };
}

function translateVocab(c: Ctx): TranslateEx | null {
  const vi = pickIndex(c, c.topic.vocab.length, 'tv', (i) => tokenize(c.topic.vocab[i][0]).length <= 4);
  if (vi < 0) return null;
  const [de, id, note] = c.topic.vocab[vi];
  const bare = stripArticle(de);
  return {
    uid: c.uid(),
    kind: 'translate',
    skill: 'vocab',
    topicKey: c.key,
    vocabKey: vocabKey(c.level, c.t, vi),
    instr: INSTR.translateToDe,
    source: [de, id],
    from: 'id',
    answers: bare ? [de, bare] : [de],
    allowTypo: true,
    explain: vocabExplain(de, id, note),
  };
}

function translateSentence(c: Ctx): TranslateEx | null {
  const si = pickIndex(c, c.topic.examples.length, 'ts', (i) => tokenize(c.topic.examples[i][0]).length <= 6);
  if (si < 0) return null;
  const [de, id] = c.topic.examples[si];
  return {
    uid: c.uid(),
    kind: 'translate',
    skill: 'writing',
    topicKey: c.key,
    instr: INSTR.translateToDe,
    source: [de, id],
    from: 'id',
    answers: [de],
    allowTypo: false,
    explain: [`Richtig: „${de}“`, `Terjemahan yang benar: “${de}”`],
  };
}

function drillEx(c: Ctx, d: Drill): Exercise {
  if (d.t === 'fill') {
    const full = d.q[0].replace('___', d.a[0]);
    return {
      uid: c.uid(),
      kind: 'fill',
      skill: 'grammar',
      topicKey: c.key,
      instr: INSTR.fill,
      sentence: d.q,
      answers: d.a,
      explain: d.e ?? [`Richtig: „${full}“`, `Jawaban yang benar: “${full}”`],
    } satisfies FillEx;
  }
  const correct = d.o[0];
  const options = shuffle(d.o, c.rng);
  if (d.q[0].includes('___')) {
    const full = d.q[0].replace('___', correct);
    return {
      uid: c.uid(),
      kind: 'complete',
      skill: 'grammar',
      topicKey: c.key,
      instr: INSTR.complete,
      sentence: d.q,
      options,
      answer: options.indexOf(correct),
      explain: d.e ?? [`Richtig: „${full}“`, `Jawaban yang benar: “${full}”`],
    } satisfies CompleteEx;
  }
  return {
    uid: c.uid(),
    kind: 'mc',
    skill: 'grammar',
    topicKey: c.key,
    instr: INSTR.grammarMC,
    prompt: d.q,
    promptLang: 'id',
    options,
    optionsLang: d.ol ?? 'de',
    answer: options.indexOf(correct),
    explain: d.e ?? [`Richtig: „${correct}“`, `Jawaban yang benar: “${correct}”`],
  } satisfies MCEx;
}

function nextDrill(c: Ctx, prefer?: Drill['t']): Exercise | null {
  const drills = c.topic.drills ?? [];
  if (!drills.length) return null;
  const idx = pickIndex(c, drills.length, 'd', (i) => !prefer || drills[i].t === prefer);
  const use = idx >= 0 ? idx : pickIndex(c, drills.length, 'd');
  return use >= 0 ? drillEx(c, drills[use]) : null;
}

function readingEx(c: Ctx): ReadingEx {
  const tx = c.topic.text;
  return {
    uid: c.uid(),
    kind: 'reading',
    skill: 'reading',
    topicKey: c.key,
    instr: INSTR.reading,
    title: tx.title,
    lines: tx.lines,
    statements: tx.checks,
  };
}

function speakEx(c: Ctx): SpeakEx | null {
  const si = pickIndex(c, c.topic.examples.length, 'sp', (i) => tokenize(c.topic.examples[i][0]).length <= 8);
  if (si < 0) return null;
  return { uid: c.uid(), kind: 'speak', skill: 'speaking', topicKey: c.key, instr: INSTR.speak, text: c.topic.examples[si] };
}

function writeEx(c: Ctx): WriteEx {
  const w = c.topic.writing;
  return {
    uid: c.uid(),
    kind: 'write',
    skill: 'writing',
    topicKey: c.key,
    instr: INSTR.write,
    prompt: w.prompt,
    model: w.model,
    keys: w.keys,
    min: w.min ?? 4,
  };
}

function compact(list: (Exercise | null)[]): Exercise[] {
  return list.filter((x): x is Exercise => x !== null);
}

/** Kumpulan soal campuran untuk ulasan/checkpoint/ujian. */
function mixedPool(c: Ctx): Exercise[] {
  return compact([
    vocabMC(c, 'de2id'),
    vocabMC(c, 'id2de'),
    sentenceMC(c, 'de2id'),
    sentenceMC(c, 'id2de'),
    arrangeEx(c, false),
    fillEx(c),
    listenChoose(c),
    listenMeaning(c),
    nextDrill(c),
    nextDrill(c),
    translateVocab(c),
  ]);
}

function roundRobin(pools: Exercise[][], n: number, rng: Rng): Exercise[] {
  const shuffled = pools.map((p) => shuffle(p, rng));
  const out: Exercise[] = [];
  let guard = 0;
  while (out.length < n && guard < 200) {
    for (const p of shuffled) {
      const ex = p.shift();
      if (ex) out.push(ex);
      if (out.length >= n) break;
    }
    guard++;
    if (shuffled.every((p) => !p.length)) break;
  }
  return shuffle(out, rng);
}

/** Susun ulang agar latihan mudah di depan, tanpa dua soal jenis sama berturut-turut jika bisa. */
function spread(list: Exercise[]): Exercise[] {
  const out: Exercise[] = [];
  const rest = list.slice();
  while (rest.length) {
    const prev = out[out.length - 1];
    const idx = rest.findIndex((e) => !prev || e.kind !== prev.kind);
    out.push(rest.splice(idx >= 0 ? idx : 0, 1)[0]);
  }
  return out;
}

export function buildPartSession(part: Part, attempt: number, opts: { jumpTest?: boolean } = {}): Session {
  const seed = `${part.id}#${attempt}#${Date.now() % 100000}`;
  const rng = makeRng(seed);
  let n = 0;
  const sid = `${part.id}-${attempt}-${Math.floor(rng() * 1e6)}`;
  const uid = () => `${sid}-${n++}`;
  const used = new Set<string>();
  const c = makeCtx(part.level, part.topic, rng, uid, used);
  let exercises: Exercise[] = [];

  switch (part.kind) {
    case 'learn':
      exercises = compact([
        vocabMC(c, 'de2id'),
        vocabMC(c, 'de2id'),
        listenMeaning(c),
        vocabMC(c, 'id2de'),
        matchEx(c),
        nextDrill(c, 'mc') ?? sentenceMC(c, 'de2id'),
      ]);
      break;
    case 'practice':
      exercises = spread(
        compact([
          fillEx(c),
          arrangeEx(c, false),
          nextDrill(c) ?? sentenceMC(c, 'id2de'),
          sentenceMC(c, 'de2id'),
          fillEx(c),
          arrangeEx(c, false),
          nextDrill(c) ?? sentenceMC(c, 'id2de'),
          matchEx(c, 4),
        ]),
      );
      break;
    case 'listen':
      exercises = compact([
        listenChoose(c),
        listenMeaning(c),
        speakEx(c),
        listenChoose(c),
        arrangeEx(c, true),
        listenType(c),
        speakEx(c),
      ]);
      break;
    case 'read':
      exercises = compact([
        readingEx(c),
        translateVocab(c),
        nextDrill(c, 'fill') ?? fillEx(c),
        arrangeEx(c, false),
        translateSentence(c),
        writeEx(c),
      ]);
      break;
    case 'review':
      exercises = roundRobin([mixedPool(c)], 10, rng);
      break;
    case 'checkpoint': {
      const prev = makeCtx(part.level, part.topic - 1, rng, uid, used);
      exercises = roundRobin([mixedPool(prev), mixedPool(c)], 12, rng);
      break;
    }
    case 'final': {
      const pools = LEVELS[part.level - 1].topics.map((_, ti) => mixedPool(makeCtx(part.level, ti, rng, uid, used)));
      if (part.level === LEVELS.length) {
        // Level 10 (persiapan ujian): campur juga dengan level 1–9.
        const earlier = LEVELS.slice(0, -1).map((lvl) => {
          const ti = Math.floor(rng() * lvl.topics.length);
          return mixedPool(makeCtx(lvl.n, ti, rng, uid, used));
        });
        exercises = roundRobin([...pools, ...earlier], 20, rng);
      } else {
        exercises = roundRobin(pools, 15, rng);
      }
      break;
    }
  }

  const threshold = opts.jumpTest ? 0.8 : PASS_THRESHOLD[part.kind];
  return {
    id: sid,
    partId: part.id,
    level: part.level,
    topic: part.topic,
    kind: part.kind,
    title: partTitle(part),
    exercises: spread(exercises),
    useHearts: !threshold && !opts.jumpTest,
    passThreshold: threshold,
    showIntro: part.kind === 'learn',
    jumpTest: opts.jumpTest,
  };
}

// ---------------------------------------------------------------------------
// Sesi latihan di luar peta belajar
// ---------------------------------------------------------------------------

export const PRACTICE_TITLES: Record<PracticeMode, Pair> = {
  mistakes: ['Fehler wiederholen', 'Ulangi Kesalahan'],
  vocab: ['Wortschatz trainieren', 'Latihan Kosakata'],
  listening: ['Hörtraining', 'Latihan Mendengar'],
  speaking: ['Sprechtraining', 'Latihan Berbicara'],
};

/** Topik yang sudah dibuka (bagian "Pelajari" selesai). */
export function learnedTopics(completedPartIds: Set<string>): { level: number; t: number }[] {
  const out: { level: number; t: number }[] = [];
  LEVELS.forEach((lvl) =>
    lvl.topics.forEach((_, t) => {
      if (completedPartIds.has(partId(lvl.n, t * 5))) out.push({ level: lvl.n, t });
    }),
  );
  return out;
}

export function buildPracticeSession(
  mode: PracticeMode,
  data: { mistakes: Exercise[]; weakVocab: string[]; topics: { level: number; t: number }[] },
): Session {
  const rng = makeRng(`${mode}-${Date.now()}`);
  let n = 0;
  const sid = `P-${mode}-${Math.floor(rng() * 1e6)}`;
  const uid = () => `${sid}-${n++}`;
  const used = new Set<string>();
  let exercises: Exercise[] = [];

  if (mode === 'mistakes') {
    exercises = data.mistakes.slice(0, 10).map((ex) => ({ ...ex, uid: uid() }) as Exercise);
  } else if (mode === 'vocab') {
    const keys = data.weakVocab.slice(0, 10);
    exercises = compact(
      keys.map((key, i) => {
        const v = VOCAB_MAP.get(key);
        if (!v) return null;
        const c = makeCtx(v.level, v.topic, rng, uid, used);
        // paksa kata yang dimaksud
        const vi = c.topic.vocab.findIndex(([de]) => de === v.de);
        c.used.clear();
        c.topic.vocab.forEach((_, j) => {
          if (j !== vi) ['v', 'lm', 'tv'].forEach((p) => c.used.add(`${c.key}:${p}:${j}`));
        });
        const kind = i % 4;
        if (kind === 0) return vocabMC(c, 'de2id');
        if (kind === 1) return vocabMC(c, 'id2de');
        if (kind === 2) return listenMeaning(c);
        return translateVocab(c);
      }),
    );
  } else if (mode === 'listening') {
    const topics = sample(data.topics, 4, rng);
    exercises = roundRobin(
      topics.map((tp) => {
        const c = makeCtx(tp.level, tp.t, rng, uid, used);
        return compact([listenChoose(c), listenMeaning(c), arrangeEx(c, true), listenType(c)]);
      }),
      8,
      rng,
    );
  } else if (mode === 'speaking') {
    const topics = sample(data.topics, 6, rng);
    exercises = compact(topics.map((tp) => speakEx(makeCtx(tp.level, tp.t, rng, uid, used))));
  }

  return {
    id: sid,
    kind: 'practice',
    mode,
    title: PRACTICE_TITLES[mode],
    exercises: spread(exercises),
    useHearts: false,
    showIntro: false,
  };
}

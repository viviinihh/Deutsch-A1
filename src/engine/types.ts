import type { Lang, Pair } from '../content/types';

export type Skill = 'vocab' | 'grammar' | 'listening' | 'reading' | 'writing' | 'speaking';

export type ExerciseKind =
  | 'mc'
  | 'complete'
  | 'fill'
  | 'arrange'
  | 'match'
  | 'translate'
  | 'listen'
  | 'reading'
  | 'speak'
  | 'write';

interface Base {
  uid: string;
  kind: ExerciseKind;
  instr: Pair;
  skill: Skill;
  /** kunci topik, mis. L02-T04 */
  topicKey: string;
  /** kunci kosakata jika soal menguji satu kata */
  vocabKey?: string;
}

/** Pilihan ganda (kata atau kalimat). */
export interface MCEx extends Base {
  kind: 'mc';
  prompt: Pair;
  promptLang: Lang;
  options: string[];
  optionsLang: Lang;
  answer: number;
  explain: Pair;
}

/** Melengkapi kalimat dengan memilih kata. sentence[0] berisi ___ */
export interface CompleteEx extends Base {
  kind: 'complete';
  sentence: Pair;
  options: string[];
  answer: number;
  explain: Pair;
}

/** Isian: ketik kata yang hilang. */
export interface FillEx extends Base {
  kind: 'fill';
  sentence: Pair;
  answers: string[];
  explain: Pair;
}

/** Menyusun kata menjadi kalimat Jerman. */
export interface ArrangeEx extends Base {
  kind: 'arrange';
  /** kalimat sumber (Indonesia) — kosong jika dari audio */
  source?: Pair;
  audio?: string;
  target: string;
  targetId: string;
  tiles: string[];
  explain: Pair;
}

/** Mencocokkan pasangan kata. */
export interface MatchEx extends Base {
  kind: 'match';
  pairs: [de: string, id: string][];
}

/** Menerjemahkan dengan mengetik. */
export interface TranslateEx extends Base {
  kind: 'translate';
  source: Pair;
  from: Lang;
  answers: string[];
  allowTypo: boolean;
  explain: Pair;
}

/** Mendengarkan: pilih yang didengar / pilih artinya / tulis yang didengar. */
export interface ListenEx extends Base {
  kind: 'listen';
  mode: 'choose' | 'meaning' | 'type';
  audio: string;
  audioId: string;
  options?: string[];
  answer: number | string[];
  explain: Pair;
}

/** Membaca teks lalu menjawab benar/salah. */
export interface ReadingEx extends Base {
  kind: 'reading';
  title: Pair;
  lines: Pair[];
  statements: [de: string, id: string, isTrue: boolean][];
}

/** Berbicara: ucapkan kalimat (pengenalan suara jika tersedia). */
export interface SpeakEx extends Base {
  kind: 'speak';
  text: Pair;
}

/** Menulis jawaban singkat. */
export interface WriteEx extends Base {
  kind: 'write';
  prompt: Pair;
  model: Pair;
  keys: string[][];
  min: number;
}

export type Exercise =
  | MCEx
  | CompleteEx
  | FillEx
  | ArrangeEx
  | MatchEx
  | TranslateEx
  | ListenEx
  | ReadingEx
  | SpeakEx
  | WriteEx;

export interface AnswerResult {
  correct: boolean;
  /** 0..1 */
  score: number;
  /** jawaban yang benar untuk ditampilkan */
  expected?: string;
  expectedId?: string;
  /** jawaban pengguna (untuk ulasan kesalahan) */
  given?: string;
  /** catatan tambahan, mis. "perhatikan umlaut" */
  note?: Pair;
  /** apakah jawaban salah mengurangi hati */
  costsHeart: boolean;
}

export interface ExerciseOutcome {
  ex: Exercise;
  correct: boolean;
  score: number;
  hint: boolean;
  given?: string;
}

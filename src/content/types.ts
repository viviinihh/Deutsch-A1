/**
 * Tipe data konten pembelajaran.
 * Semua kalimat disimpan sebagai pasangan bilingual [Deutsch, Indonesia]
 * supaya setiap kalimat bisa diklik untuk melihat terjemahannya.
 */
export type Pair = [de: string, id: string];
export type Lang = 'de' | 'id';

/** [kata Jerman, arti Indonesia, catatan opsional (mis. bentuk jamak)] */
export type VocabEntry = [de: string, id: string, note?: string];

/**
 * Latihan tata bahasa yang ditulis manual.
 * - mc  : pilihan ganda. Opsi PERTAMA selalu jawaban benar (diacak oleh engine).
 *         Jika q[0] berisi "___", ditampilkan sebagai soal melengkapi kalimat.
 * - fill: isian. q[0] wajib berisi "___"; `a` = daftar jawaban yang diterima.
 */
export type Drill =
  | { t: 'mc'; q: Pair; o: string[]; e?: Pair; ol?: 'id' }
  | { t: 'fill'; q: Pair; a: string[]; e?: Pair };

export interface TopicText {
  title: Pair;
  lines: Pair[];
  /** Pernyataan benar/salah: [Deutsch, Indonesia, benar?] */
  checks: [de: string, id: string, isTrue: boolean][];
}

export interface WritingTask {
  prompt: Pair;
  model: Pair;
  /** Kelompok kata kunci. Satu kelompok terpenuhi jika salah satu katanya muncul. */
  keys: string[][];
  min?: number;
}

export interface Topic {
  title: Pair;
  explain: Pair[];
  /** speak: indeks kolom berbahasa Jerman yang bisa diklik untuk didengar (bawaan: semua kolom) */
  table?: { head: string[]; rows: string[][]; speak?: number[] };
  vocab: VocabEntry[];
  examples: Pair[];
  text: TopicText;
  writing: WritingTask;
  drills?: Drill[];
}

export interface LevelContent {
  n: number;
  title: Pair;
  icon: string;
  goal: Pair;
  topics: Topic[];
}

export type PartKind = 'learn' | 'practice' | 'listen' | 'read' | 'review' | 'checkpoint' | 'final';

export interface Part {
  /** contoh: L03-P12 */
  id: string;
  level: number; // 1..10
  index: number; // 0..49 di dalam level
  global: number; // 1..500
  topic: number; // 0..9
  kind: PartKind;
}

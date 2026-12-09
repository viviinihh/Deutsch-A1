import type { Pair } from '../content/types';

/** Normalisasi untuk perbandingan: huruf kecil, tanpa tanda baca, spasi rapi. */
export function normalize(s: string): string {
  return s
    .normalize('NFC')
    .toLowerCase()
    .replace(/[„“”"«»‚‘’'`´]/g, '')
    .replace(/[.,!?;:¿¡…()]/g, ' ')
    .replace(/\s+-\s+|\s+–\s+|\s+—\s+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Ganti umlaut dan ß dengan ejaan alternatif (ae, oe, ue, ss). */
export function fold(s: string): string {
  return s.replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
}

export function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  const m = a.length;
  const n = b.length;
  if (!m) return n;
  if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[n];
}

const ARTICLE_RE = /^(der|die|das)\s+(.+)$/i;

/** Kata dengan huruf kapital pertama dipertahankan untuk memberi catatan penulisan. */
function stripPunct(s: string) {
  return s.replace(/[.,!?;:„“”"«»‚‘’`´]/g, '').replace(/\s+/g, ' ').trim();
}

/** True jika pengguna menulis huruf kecil pada kata yang seharusnya berhuruf kapital (mis. kata benda). */
function missedCapital(input: string, answer: string): boolean {
  const iw = stripPunct(input).split(' ');
  const aw = stripPunct(answer).split(' ');
  if (iw.length !== aw.length) return false;
  return aw.some((w, idx) => {
    if (idx === 0 && aw.length > 1) return false; // awal kalimat tidak dipermasalahkan
    const a0 = w.charAt(0);
    const i0 = iw[idx].charAt(0);
    return a0 !== a0.toLowerCase() && i0 === a0.toLowerCase();
  });
}

export interface TypedCheck {
  ok: boolean;
  matched: string;
  note?: Pair;
}

/**
 * Bandingkan jawaban ketik dengan daftar jawaban yang diterima.
 * - Huruf besar/kecil & tanda baca diabaikan (dengan catatan jika kapitalisasi salah).
 * - "ae/oe/ue/ss" diterima sebagai pengganti "ä/ö/ü/ß" (dengan catatan).
 * - allowTypo: salah ketik 1 huruf pada kata panjang diterima (dengan catatan).
 */
export function checkTyped(input: string, answers: string[], allowTypo = false): TypedCheck {
  const raw = input.trim();
  const ni = normalize(raw);
  if (!ni) return { ok: false, matched: answers[0] ?? '' };

  for (const ans of answers) {
    const na = normalize(ans);
    if (ni === na) {
      if (missedCapital(raw, ans)) {
        return {
          ok: true,
          matched: ans,
          note: [
            `Achte auf die Großschreibung: „${stripPunct(ans)}“.`,
            `Perhatikan huruf kapital: “${stripPunct(ans)}”.`,
          ],
        };
      }
      return { ok: true, matched: ans };
    }
  }
  for (const ans of answers) {
    const na = normalize(ans);
    if (fold(ni) === fold(na)) {
      return {
        ok: true,
        matched: ans,
        note: [
          `Richtig! Mit Umlaut schreibt man: „${stripPunct(ans)}“.`,
          `Benar! Dengan umlaut/ß ditulis: “${stripPunct(ans)}”.`,
        ],
      };
    }
  }
  // Artikel salah tetapi kata bendanya benar → beri catatan khusus (tetap salah).
  for (const ans of answers) {
    const ma = normalize(ans).match(ARTICLE_RE);
    const mi = ni.match(ARTICLE_RE);
    if (ma && mi && fold(ma[2]) === fold(mi[2]) && ma[1] !== mi[1]) {
      return {
        ok: false,
        matched: ans,
        note: [
          `Das Nomen ist richtig, aber der Artikel ist „${ma[1]}“.`,
          `Kata bendanya benar, tetapi artikelnya “${ma[1]}”.`,
        ],
      };
    }
  }
  if (allowTypo) {
    for (const ans of answers) {
      const na = fold(normalize(ans));
      if (na.length >= 7 && levenshtein(fold(ni), na) === 1) {
        return {
          ok: true,
          matched: ans,
          note: [`Fast perfekt – kleiner Tippfehler: „${stripPunct(ans)}“.`, `Hampir sempurna — ada salah ketik kecil: “${stripPunct(ans)}”.`],
        };
      }
    }
  }
  return { ok: false, matched: answers[0] ?? '' };
}

/** Pecah kalimat Jerman menjadi token kata (untuk menyusun kata). */
export function tokenize(sentence: string): string[] {
  return sentence
    .replace(/[.,!?;:„“”"]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

export function sentencePunct(sentence: string): string {
  const m = sentence.trim().match(/[.!?]$/);
  return m ? m[0] : '.';
}

/** Kemiripan ucapan (0..1) berdasarkan kecocokan kata. */
export function speechSimilarity(target: string, heard: string): number {
  const t = fold(normalize(target)).split(' ').filter(Boolean);
  const h = fold(normalize(heard)).split(' ').filter(Boolean);
  if (!t.length) return 0;
  const pool = h.slice();
  let hit = 0;
  for (const w of t) {
    const idx = pool.findIndex((x) => x === w || (w.length >= 5 && levenshtein(x, w) <= 1));
    if (idx >= 0) {
      hit++;
      pool.splice(idx, 1);
    } else if (/^\d+$/.test(w) === false) {
      // angka bisa dikenali sebagai digit; cocokkan secara longgar
      const digitIdx = pool.findIndex((x) => /^\d+$/.test(x));
      if (digitIdx >= 0 && NUMBER_WORDS[w] === pool[digitIdx]) {
        hit++;
        pool.splice(digitIdx, 1);
      }
    }
  }
  const extra = Math.max(0, h.length - t.length);
  return Math.max(0, (hit - extra * 0.25) / t.length);
}

const NUMBER_WORDS: Record<string, string> = {
  null: '0', eins: '1', zwei: '2', drei: '3', vier: '4', fuenf: '5', sechs: '6', sieben: '7', acht: '8', neun: '9',
  zehn: '10', elf: '11', zwoelf: '12', dreizehn: '13', vierzehn: '14', fuenfzehn: '15', sechzehn: '16',
  siebzehn: '17', achtzehn: '18', neunzehn: '19', zwanzig: '20', dreissig: '30', vierzig: '40', fuenfzig: '50',
  hundert: '100',
};

/** Evaluasi tulisan pendek berdasarkan kelompok kata kunci. */
export function evaluateWriting(input: string, keys: string[][], min: number) {
  const text = fold(normalize(input));
  const words = text.split(' ').filter(Boolean).length;
  const covered = keys.map((group) => group.some((k) => text.includes(fold(normalize(k)))));
  const coverage = keys.length ? covered.filter(Boolean).length / keys.length : 1;
  const missing = keys.filter((_, i) => !covered[i]).map((g) => g[0]);
  return { words, coverage, missing, enoughWords: words >= min };
}

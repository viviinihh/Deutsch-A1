/**
 * Kamus per kata.
 * Memecah kalimat menjadi kata lalu mencari arti tiap kata:
 *   • Jerman → Indonesia (src/content/lexicon/de.ts)
 *   • Indonesia → Jerman (src/content/lexicon/id.ts)
 * Ditambah: frasa ("Guten Morgen"), kata kerja terpisah ("stehe … auf"),
 * bentuk kata (jamak, konjugasi), angka, akhiran -nya/-ku/-mu, kata ulang,
 * dan seluruh kosakata kurikulum sebagai cadangan.
 */
import type { Lang } from '../content/types';
import DE_SRC from '../content/lexicon/de.ts';
import ID_SRC from '../content/lexicon/id.ts';
import { ALL_VOCAB } from '../content/curriculum.ts';

// ───────────────────────── Tokenisasi ─────────────────────────

export interface Tok {
  /** teks asli */
  t: string;
  /** true jika berupa kata/angka */
  w: boolean;
  /** true jika berada di dalam tanda kutip */
  q: boolean;
}

const WORD_RE = /[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*/gu;
const CLOSER: Record<string, string> = { '„': '“', '“': '”', '"': '"', '«': '»', '»': '«', '‚': '‘' };

export function tokenize(text: string): Tok[] {
  const out: Tok[] = [];
  let quote: string | null = null;
  let last = 0;
  const gap = (s: string) => {
    if (!s) return;
    for (const ch of s) {
      if (quote !== null && ch === quote) quote = null;
      else if (quote === null && CLOSER[ch]) quote = CLOSER[ch];
    }
    out.push({ t: s, w: false, q: false });
  };
  for (const m of text.matchAll(WORD_RE)) {
    gap(text.slice(last, m.index));
    out.push({ t: m[0], w: true, q: quote !== null });
    last = m.index! + m[0].length;
  }
  gap(text.slice(last));
  return out;
}

// ───────────────────────── Kamus ─────────────────────────

export interface LexEntry {
  /** bentuk dasar untuk ditampilkan, mis. "das Haus", "kommen", "sich freuen" */
  head: string;
  senses: string[];
  plural?: string;
  noun?: boolean;
}

interface Hit {
  e: LexEntry;
  /** 'pl' = bentuk jamak, 'form' = bentuk lain (konjugasi, kasus) */
  form?: 'pl' | 'form';
}

class Dict {
  exact = new Map<string, Hit[]>();
  lower = new Map<string, Hit[]>();
  phrases = new Map<string, LexEntry>();
  maxPhrase = 1;
  sep = new Map<string, LexEntry>();
  verbForms = new Map<string, string[]>();
  heads = new Map<string, { origin: 'lex' | 'vocab'; e: LexEntry }>();

  readonly lang: Lang;
  constructor(lang: Lang) {
    this.lang = lang;
  }

  private put(map: Map<string, Hit[]>, key: string, hit: Hit) {
    const list = map.get(key);
    if (!list) map.set(key, [hit]);
    else if (!list.some((h) => h.e === hit.e)) list.push(hit);
  }

  addKey(key: string, hit: Hit) {
    const k = this.lang === 'id' ? key.toLowerCase() : key;
    this.put(this.exact, k, hit);
    this.put(this.lower, key.toLowerCase(), hit);
  }

  addPhrase(words: string[], e: LexEntry) {
    const key = words.map((w) => norm(w)).join(' ');
    if (!this.phrases.has(key)) this.phrases.set(key, e);
    this.maxPhrase = Math.max(this.maxPhrase, words.length);
  }
}

const norm = (w: string) => w.replace(/’/g, "'").toLowerCase();
const ARTICLES = new Set(['der', 'die', 'das']);
/** partikel kata kerja terpisah (dicocokkan dari yang terpanjang) */
const PARTICLES = [
  'zusammen', 'herein', 'heraus', 'vorbei', 'zurück', 'weiter', 'wieder', 'kennen', 'statt', 'hinzu',
  'fern', 'fest', 'frei', 'teil', 'nach', 'auf', 'aus', 'bei', 'ein', 'her', 'hin', 'los', 'mit', 'vor', 'weg',
  'ab', 'an', 'um', 'zu',
];
const PARTICLE_SET = new Set(PARTICLES);

function parseSource(d: Dict, src: string, origin: 'lex' | 'vocab') {
  for (const raw of src.split('\n')) {
    const line = raw.trim();
    if (!line || line.startsWith('#') || line.startsWith('//')) continue;
    if (line.startsWith('@')) {
      // "@nama orang: Budi Dewi …" → banyak kata dengan arti yang sama
      const colon = line.indexOf(':');
      const gloss = line.slice(1, colon).trim();
      line.slice(colon + 1).trim().split(/\s+/).filter(Boolean).forEach((w) => addEntry(d, w, gloss, [], origin));
      continue;
    }
    const eq = line.indexOf(' = ');
    if (eq < 0) continue;
    const headRaw = line.slice(0, eq).trim();
    const rest = line.slice(eq + 3);
    const bar = rest.indexOf(' | ');
    const gloss = (bar >= 0 ? rest.slice(0, bar) : rest).trim();
    const forms = bar >= 0 ? rest.slice(bar + 3).trim().split(/[\s,]+/).filter(Boolean) : [];
    addEntry(d, headRaw, gloss, forms, origin);
  }
}

/** Konjugasi kata kerja beraturan (ditandai * di kamus). */
function regularVerbForms(inf: string): string[] {
  let stem: string;
  if (/[^aeiou](el|er)n$/.test(inf)) stem = inf.slice(0, -1);
  else if (inf.endsWith('en')) stem = inf.slice(0, -2);
  else if (inf.endsWith('n')) stem = inf.slice(0, -1);
  else return [];
  const e = /(t|d|[^aeiouäöühlrmn][mn])$/.test(stem) ? 'e' : '';
  const sib = /(s|ß|x|z)$/.test(stem);
  const out = [stem + 'e', stem + (sib ? 't' : e + 'st'), stem + e + 't', inf, stem, stem + e + 'te', stem + e + 'test', stem + e + 'ten', stem + e + 'tet'];
  const particle = PARTICLES.find((p) => inf.startsWith(p) && inf.length > p.length + 3);
  if (/^(be|ge|er|ver|zer|ent|emp|miss)/.test(inf) || inf.endsWith('ieren')) out.push(stem + e + 't');
  else if (particle) {
    const rest = inf.slice(particle.length);
    const insepRest = /^(be|ge|er|ver|zer|ent|emp|miss)/.test(rest) || rest.endsWith('ieren');
    out.push(particle + (insepRest ? '' : 'ge') + stem.slice(particle.length) + e + 't', particle + 'zu' + rest);
  }
  else out.push('ge' + stem + e + 't');
  if (/[^aeiou]eln$/.test(inf)) out.push(stem.slice(0, -2) + 'le');
  return out;
}

/** Bentuk kata sifat dengan akhiran (ditandai ~ di kamus). */
function adjectiveForms(base: string): string[] {
  const b = base.endsWith('e') ? base.slice(0, -1) : base;
  return ['e', 'en', 'er', 'es', 'em'].map((x) => b + x).filter((f) => f !== base);
}

function addEntry(d: Dict, headIn: string, gloss: string, formsIn: string[], origin: 'lex' | 'vocab') {
  const mark = d.lang === 'de' && /[*~]$/.test(headIn) ? headIn.slice(-1) : '';
  const headRaw = mark ? headIn.slice(0, -1).trim() : headIn;
  const words = headRaw.match(WORD_RE) ?? [];
  let forms = formsIn;
  if (mark === '*' && words.length === 1) forms = [...regularVerbForms(words[0]), ...formsIn];
  if (mark === '~' && words.length === 1) forms = [...adjectiveForms(words[0]), ...formsIn];
  if (!words.length || !gloss) return;
  const headKey = headRaw.toLowerCase();
  const senses = gloss.split(/\s*;\s*/).filter(Boolean);
  const known = d.heads.get(headKey);
  if (known && origin === 'vocab') {
    // kosakata kurikulum hanya melengkapi; entri kamus buatan tangan diutamakan
    if (known.origin === 'vocab') senses.forEach((s) => !known.e.senses.includes(s) && known.e.senses.push(s));
    return;
  }
  const e: LexEntry = { head: headRaw, senses };
  d.heads.set(headKey, { origin, e });

  if (d.lang === 'de' && words.length === 2 && ARTICLES.has(words[0]) && /^\p{Lu}/u.test(words[1])) {
    e.noun = true;
    const noun = words[1];
    const plain = forms.filter((f) => !f.includes('+'));
    const pl = plain[0] && plain[0] !== '–' ? plain[0] : '';
    if (pl) e.plural = `die ${pl}`;
    d.addKey(noun, { e });
    if (pl && pl !== noun) d.addKey(pl, { e, form: 'pl' });
    // Dativ jamak (-n) dan Genitiv tunggal (-s/-es) dibuat otomatis
    if (pl && !/[ns]$/.test(pl)) d.addKey(pl + 'n', { e, form: 'form' });
    if (words[0] !== 'die' && /[^aeiouäöüy]$/i.test(noun)) [noun + 's', noun + 'es'].forEach((f) => !d.exact.has(f) && d.addKey(f, { e, form: 'form' }));
    plain.slice(1).forEach((f) => f !== '–' && f !== noun && d.addKey(f, { e, form: 'form' }));
    return;
  }
  if (d.lang === 'de' && words.length === 2 && words[0] === 'sich') {
    d.addKey(words[1], { e });
    d.addPhrase(words, e);
  } else if (words.length === 1) {
    d.addKey(words[0], { e });
  } else {
    d.addPhrase(words, e);
  }
  for (const f of forms) {
    if (f.includes('+')) {
      const [a, b] = f.split('+');
      if (!d.sep.has(`${norm(a)}+${norm(b)}`)) d.sep.set(`${norm(a)}+${norm(b)}`, e);
      if (a && !d.lower.has(a.toLowerCase())) d.addKey(a, { e, form: 'form' });
    } else if (f !== '–') {
      d.addKey(f, { e, form: 'form' });
    }
  }
  if (d.lang === 'de' && words.length <= 2) {
    const v = words[words.length - 1];
    if (/^\p{Ll}+n$/u.test(v)) {
      const plain = forms.filter((f) => !f.includes('+')).map(norm);
      const prev = d.verbForms.get(v) ?? [];
      d.verbForms.set(v, [...new Set([...prev, v, ...plain])]);
    }
  }
}

function buildSeparables(d: Dict) {
  for (const [head] of d.verbForms) {
    for (const p of PARTICLES) {
      if (!head.startsWith(p) || head.length < p.length + 3) continue;
      const base = head.slice(p.length);
      const baseForms = d.verbForms.get(base);
      if (!baseForms) continue;
      const entry = (d.lower.get(head) ?? []).find((h) => !h.form)?.e;
      if (!entry) continue;
      for (const f of baseForms) {
        const k = `${f}+${p}`;
        if (!d.sep.has(k)) d.sep.set(k, entry);
      }
      break;
    }
  }
}

function seedVocab(de: Dict, id: Dict) {
  for (const v of ALL_VOCAB) {
    const head = v.de.replace(/\([^)]*\)/g, '').replace(/[!?.…]+$/g, '').trim();
    const note = v.note && v.note.length < 40 ? ` (${v.note})` : '';
    addEntry(de, head, v.id + note, [], 'vocab');
    // kebalikannya: Indonesia → Jerman
    for (const alt of v.id.split(/\s*[,;/]\s*/)) {
      if (alt.includes('…') || /\d/.test(alt)) continue;
      const clean = alt.replace(/\([^)]*\)/g, '').replace(/[!?.]+$/g, '').trim();
      if (!clean) continue;
      addEntry(id, clean, head, [], 'vocab');
    }
  }
}

let DICTS: { de: Dict; id: Dict } | null = null;
function dicts() {
  if (DICTS) return DICTS;
  const de = new Dict('de');
  const id = new Dict('id');
  parseSource(de, DE_SRC, 'lex');
  parseSource(id, ID_SRC, 'lex');
  seedVocab(de, id);
  buildSeparables(de);
  DICTS = { de, id };
  return DICTS;
}

// ───────────────────────── Angka ─────────────────────────

const ONES = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'];
const TENS = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];

export function germanNumber(n: number): string {
  if (!Number.isFinite(n) || n < 0 || n > 999999) return String(n);
  if (n < 20) return ONES[n];
  if (n < 100) {
    const o = n % 10;
    const t = TENS[Math.floor(n / 10)];
    return o ? `${o === 1 ? 'ein' : ONES[o]}und${t}` : t;
  }
  if (n < 1000) {
    const h = Math.floor(n / 100);
    const r = n % 100;
    return `${h === 1 ? '' : ONES[h]}hundert${r ? germanNumber(r) : ''}` || 'hundert';
  }
  const th = Math.floor(n / 1000);
  const r = n % 1000;
  return `${th === 1 ? '' : germanNumber(th).replace(/eins$/, 'ein')}tausend${r ? germanNumber(r) : ''}`;
}

const digits = (s: string) => [...s].map((c) => ONES[Number(c)]).join(' ');

const ID_ONES = ['nol', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'delapan', 'sembilan'];
export function indonesianNumber(n: number): string {
  if (!Number.isFinite(n) || n < 0 || n > 999999) return String(n);
  if (n < 10) return ID_ONES[n];
  if (n === 10) return 'sepuluh';
  if (n === 11) return 'sebelas';
  if (n < 20) return `${ID_ONES[n - 10]} belas`;
  if (n < 100) return `${ID_ONES[Math.floor(n / 10)]} puluh${n % 10 ? ' ' + ID_ONES[n % 10] : ''}`;
  if (n < 1000) {
    const h = Math.floor(n / 100);
    return `${h === 1 ? 'seratus' : ID_ONES[h] + ' ratus'}${n % 100 ? ' ' + indonesianNumber(n % 100) : ''}`;
  }
  const t = Math.floor(n / 1000);
  return `${t === 1 ? 'seribu' : indonesianNumber(t) + ' ribu'}${n % 1000 ? ' ' + indonesianNumber(n % 1000) : ''}`;
}

let NUM_WORDS: Map<string, { n: number; ord: boolean }> | null = null;
function numberWords() {
  if (NUM_WORDS) return NUM_WORDS;
  const m = new Map<string, { n: number; ord: boolean }>();
  for (let n = 0; n < 2000; n++) {
    const w = germanNumber(n);
    m.set(w, { n, ord: false });
    if (n >= 100 && n < 200) m.set('ein' + w, { n, ord: false });
  }
  m.set('eintausend', { n: 1000, ord: false });
  for (let n = 1; n <= 100; n++) {
    const o = ordinal(n);
    for (const end of ['', 'n', 'r', 's', 'm']) m.set(o + end, { n, ord: true });
  }
  NUM_WORDS = m;
  return m;
}

const LETTER_NAMES: Record<string, string> = {
  a: 'A', b: 'Be', c: 'Ce (tse)', d: 'De', e: 'E', f: 'Ef', g: 'Ge', h: 'Ha', i: 'I', j: 'Jott', k: 'Ka', l: 'El', m: 'Em',
  n: 'En', o: 'O', p: 'Pe', q: 'Ku', r: 'Er', s: 'Es', t: 'Te', u: 'U', v: 'Vau (fau)', w: 'We', x: 'Ix', y: 'Ypsilon', z: 'Zett',
  ä: 'Ä', ö: 'Ö', ü: 'Ü', ß: 'Eszett',
};
const MONTHS = ['januar', 'februar', 'märz', 'april', 'mai', 'juni', 'juli', 'august', 'september', 'oktober', 'november', 'dezember'];
const ORD: Record<number, string> = { 1: 'erste', 3: 'dritte', 7: 'siebte', 8: 'achte' };
function ordinal(n: number) {
  if (ORD[n]) return ORD[n];
  return n < 20 ? `${germanNumber(n)}te` : `${germanNumber(n)}ste`;
}

// ───────────────────────── Pencarian ─────────────────────────

export interface Sense {
  head: string;
  senses: string[];
  /** keterangan bentuk, mis. "jamak dari das Haus" */
  note?: string;
  plural?: string;
}

export interface WordInfo {
  word: string;
  /** kamus yang dipakai: 'de' = kata Jerman (arti Indonesia), 'id' = kata Indonesia (arti Jerman) */
  from: Lang | null;
  entries: Sense[];
  phrase?: { text: string; head: string; senses: string[] };
  sep?: { text: string; head: string; senses: string[] };
  /** teks Jerman yang diputar oleh tombol audio */
  speak?: string;
  kind: 'word' | 'number' | 'derived' | 'missing';
}

const SUFFIX_DE: Record<string, string> = {
  ung: 'akhiran -ung → kata benda feminin (die Zeitung)',
  heit: 'akhiran -heit → kata benda feminin (die Gesundheit)',
  keit: 'akhiran -keit → kata benda feminin (die Möglichkeit)',
  schaft: 'akhiran -schaft → kata benda feminin (die Freundschaft)',
  ion: 'akhiran -ion → kata benda feminin (die Information)',
  tät: 'akhiran -tät → kata benda feminin (die Universität)',
  chen: 'akhiran -chen → kata benda neutral, bentuk kecil (das Mädchen)',
  lein: 'akhiran -lein → kata benda neutral, bentuk kecil (das Fräulein)',
  in: 'akhiran -in → bentuk perempuan (Lehrer → Lehrerin)',
  innen: 'akhiran -innen → jamak bentuk perempuan (Lehrerinnen)',
  er: 'akhiran -er',
  el: 'akhiran -el',
  en: 'akhiran -en (jamak; infinitif kata kerja)',
  e: 'akhiran -e',
  n: 'akhiran -n',
  s: 'akhiran -s (jamak kata serapan: Autos)',
  st: 'akhiran -st (kata kerja untuk du: du wohnst)',
  t: 'akhiran -t (kata kerja untuk er/sie/es/ihr: er wohnt)',
  te: 'akhiran -te → bilangan bertingkat sampai 19 (der vierte)',
  ste: 'akhiran -ste → bilangan bertingkat mulai 20 (der zwanzigste)',
  zig: 'akhiran -zig → puluhan (zwanzig, vierzig)',
  isch: 'akhiran -isch → kata sifat / nama bahasa (Japanisch)',
  d: 'akhiran -d',
  z: 'akhiran -z',
};

const SUFFIX_ID: Record<string, string> = {
  nya: 'sein/ihr (milik dia); der/die/das (penunjuk)',
  ku: 'mein (milikku)',
  mu: 'dein (milikmu)',
  lah: 'penegas (perintah/pernyataan)',
  kah: 'penanda pertanyaan',
  pun: 'auch (juga), sogar',
};

function hitsToSenses(hits: Hit[]): Sense[] {
  const seen = new Set<string>();
  const out: Sense[] = [];
  for (const h of hits) {
    const key = h.e.head + '|' + h.e.senses.join(';');
    if (seen.has(key)) continue;
    seen.add(key);
    const note = h.form === 'pl' ? `jamak dari ${h.e.head}` : h.form === 'form' ? `bentuk dari ${h.e.head}` : undefined;
    out.push({ head: h.e.head, senses: h.e.senses, note, plural: h.e.plural });
  }
  return out;
}

function lookupDe(word: string, sentenceStart: boolean): Sense[] {
  const d = dicts().de;
  const w = word.replace(/’/g, "'");
  const exact = d.exact.get(w) ?? [];
  const lower = (d.lower.get(w.toLowerCase()) ?? []).filter((h) => !exact.includes(h));
  // Di awal kalimat huruf kapital tidak berarti kata benda: kata dasar huruf kecil
  // (mis. kata kerja „Essen Sie …?“) didahulukan; bentuk turunan tetap di belakang.
  const lowerBase = lower.filter((h) => !h.e.noun && !h.form);
  const lowerFirst = sentenceStart ? [...lowerBase, ...exact, ...lower.filter((h) => !lowerBase.includes(h))] : [...exact, ...lower];
  let res = hitsToSenses(lowerFirst);
  const num = numberWords().get(w.toLowerCase());
  if (num) {
    res = [
      ...res,
      num.ord
        ? { head: w, senses: [`ke-${num.n} (${num.n === 1 ? 'pertama' : 'ke' + indonesianNumber(num.n)})`], note: 'bilangan bertingkat' }
        : { head: w, senses: [`${num.n} (${indonesianNumber(num.n)})`], note: 'angka' },
    ];
  }
  if (res.length) return res;
  if (/s$/.test(w) && w.length > 3) {
    const base = d.exact.get(w.slice(0, -1));
    if (base) return hitsToSenses(base).map((x) => ({ ...x, note: `bentuk milik (Genitiv -s): milik ${w.slice(0, -1)}` }));
  }
  if (w.includes('-')) {
    // E-Mail-Adresse → E-Mail + Adresse; ho-TEL → Hotel
    const joined = w.replace(/-/g, '');
    const j = d.lower.get(joined.toLowerCase());
    if (j) return hitsToSenses(j).map((s) => ({ ...s, note: s.note ?? `ditulis ${word}` }));
    const parts = w.split('-');
    const seg = segment(parts, (k) => d.exact.get(k) ?? d.lower.get(k.toLowerCase()));
    if (seg) {
      res = seg.flatMap((hits) => hitsToSenses(hits).slice(0, 1));
      return res.map((s, i) => (i === 0 ? { ...s, note: `gabungan: ${seg.length} bagian` } : s));
    }
  }
  return [];
}

function segment(parts: string[], get: (k: string) => Hit[] | undefined): Hit[][] | null {
  const n = parts.length;
  const best: (Hit[][] | null)[] = Array(n + 1).fill(null);
  best[0] = [];
  for (let i = 0; i < n; i++) {
    if (!best[i]) continue;
    for (let j = n; j > i; j--) {
      const hits = get(parts.slice(i, j).join('-'));
      if (hits && (!best[j] || best[j]!.length > best[i]!.length + 1)) best[j] = [...best[i]!, hits];
    }
  }
  return best[n];
}

function lookupId(word: string): { senses: Sense[]; derived: boolean } {
  const d = dicts().id;
  const w = word.toLowerCase();
  const direct = d.lower.get(w);
  if (direct) return { senses: hitsToSenses(direct), derived: false };
  if (w.includes('-')) {
    const [a, b, ...more] = w.split('-');
    if (!more.length && a && b) {
      if (b === a || b.startsWith(a)) {
        const base = d.lower.get(a);
        const suf = b.slice(a.length);
        if (base && (!suf || SUFFIX_ID[suf])) {
          const s: Sense[] = hitsToSenses(base).map((x) => ({ ...x, note: `kata ulang dari „${a}“ (jamak/berulang)` }));
          if (suf) s.push({ head: `-${suf}`, senses: [SUFFIX_ID[suf]] });
          return { senses: s, derived: true };
        }
      }
      if (SUFFIX_ID[b]) {
        const base = d.lower.get(a) ?? dicts().de.lower.get(a);
        if (base) return { senses: [...hitsToSenses(base), { head: `-${b}`, senses: [SUFFIX_ID[b]] }], derived: true };
      }
    }
  }
  for (const suf of ['nya', 'ku', 'mu', 'lah', 'kah', 'pun']) {
    if (w.length - suf.length < 3 || !w.endsWith(suf)) continue;
    const base = d.lower.get(w.slice(0, -suf.length));
    if (base) {
      const out: Sense[] = hitsToSenses(base).map((s) => ({ ...s, note: `dari „${w.slice(0, -suf.length)}“ + -${suf}` }));
      out.push({ head: `-${suf}`, senses: [SUFFIX_ID[suf]] });
      return { senses: out, derived: true };
    }
  }
  return { senses: [], derived: false };
}

function findPhrase(d: Dict, words: string[], i: number): { start: number; end: number; e: LexEntry } | null {
  let best: { start: number; end: number; e: LexEntry } | null = null;
  for (let s = Math.max(0, i - d.maxPhrase + 1); s <= i; s++) {
    for (let len = Math.min(d.maxPhrase, words.length - s); len >= 2; len--) {
      const end = s + len - 1;
      if (end < i) break;
      const e = d.phrases.get(words.slice(s, s + len).map(norm).join(' '));
      if (e && (!best || len > best.end - best.start + 1)) best = { start: s, end, e };
    }
  }
  return best;
}

const CLAUSE_END = /[.!?;:,–—]|[“”"»«]/;
const CLAUSE_WORDS = new Set(['und', 'oder', 'aber', 'denn', 'sondern']);

function findSeparable(toks: Tok[], wi: number[], i: number): { verb: number; part: number; e: LexEntry } | null {
  const d = dicts().de;
  const words = wi.map((k) => toks[k].t);
  const isClauseEnd = (j: number) => {
    const after = toks.slice(wi[j] + 1, j + 1 < wi.length ? wi[j + 1] : toks.length).map((t) => t.t).join('');
    return j + 1 >= wi.length || CLAUSE_END.test(after) || CLAUSE_WORDS.has(words[j + 1]?.toLowerCase());
  };
  const boundaryBetween = (a: number, b: number) => {
    for (let j = a; j < b; j++) {
      const between = toks.slice(wi[j] + 1, wi[j + 1]).map((t) => t.t).join('');
      if (/[.!?;:]/.test(between)) return true;
    }
    return false;
  };
  const w = norm(words[i]);
  if (PARTICLE_SET.has(w) && isClauseEnd(i)) {
    for (let j = i - 1; j >= 0; j--) {
      if (boundaryBetween(j, i)) break;
      const e = d.sep.get(`${norm(words[j])}+${w}`);
      if (e) return { verb: j, part: i, e };
    }
  }
  for (let k = i + 1; k < words.length; k++) {
    if (boundaryBetween(i, k)) break;
    const p = norm(words[k]);
    if (PARTICLE_SET.has(p) && isClauseEnd(k)) {
      const e = d.sep.get(`${w}+${p}`);
      if (e) return { verb: i, part: k, e };
    }
  }
  return null;
}

function numberInfo(toks: Tok[], wi: number[], i: number): WordInfo {
  const t = toks[wi[i]].t;
  const n = Number(t);
  const next = toks[wi[i] + 1]?.t ?? '';
  const nextWord = toks[wi[i + 1]]?.t ?? '';
  const prev = toks[wi[i] - 1]?.t ?? '';
  const prevWord = toks[wi[i - 1]]?.t ?? '';
  let text = t.length > 6 || (t.length > 1 && t.startsWith('0')) ? digits(t) : germanNumber(n);
  const extra: string[] = [];
  if ((next === ':' || next === '.') && /^\d{2}$/.test(nextWord) && n < 24) {
    const m = Number(nextWord);
    text = `${germanNumber(n)} Uhr${m ? ' ' + germanNumber(m) : ''}`;
    extra.push(`pukul ${t}.${nextWord}`);
  } else if ((prev === ':' || prev === '.') && /^\d{1,2}$/.test(prevWord) && /^\d{2}$/.test(t) && Number(prevWord) < 24) {
    text = `${germanNumber(Number(prevWord))} Uhr ${n ? germanNumber(n) : ''}`.trim();
    extra.push(`pukul ${prevWord}.${t}`);
  } else if (next === ',' && /^\d{2}$/.test(nextWord) && /€/.test(toks.slice(wi[i], wi[i] + 6).map((x) => x.t).join(''))) {
    const c = Number(nextWord);
    text = `${germanNumber(n).replace(/^eins$/, 'ein')} Euro${c ? ' ' + germanNumber(c) : ''}`;
    extra.push('harga dalam euro');
  } else if (prev === ',' && /^\d+$/.test(prevWord) && /^\d{2}$/.test(t) && /€/.test(toks.slice(wi[i], wi[i] + 4).map((x) => x.t).join(''))) {
    const e = Number(prevWord);
    text = `${germanNumber(e).replace(/^eins$/, 'ein')} Euro${n ? ' ' + germanNumber(n) : ''}`;
    extra.push('harga dalam euro');
  } else if (next.startsWith('.') && MONTHS.includes(nextWord.toLowerCase())) {
    text = `der ${ordinal(n)}`;
    extra.push(`tanggal ${n} (bilangan bertingkat)`);
  } else if (t.length === 5) {
    extra.push(`angka per angka: ${digits(t)}`);
  } else if (n >= 1100 && n <= 1999) {
    extra.push(`sebagai tahun: ${germanNumber(Math.floor(n / 100))}hundert${n % 100 ? germanNumber(n % 100) : ''}`);
  }
  return { word: t, from: 'de', kind: 'number', entries: [{ head: t, senses: [text, ...extra] }], speak: text };
}

/** Penjelasan untuk kata ke-`index` (dihitung dari token kata saja). */
export function explainWord(text: string, lang: Lang, index: number): WordInfo {
  const toks = tokenize(text);
  const wi = toks.map((t, k) => (t.w ? k : -1)).filter((k) => k >= 0);
  const tok = toks[wi[index]];
  if (!tok) return { word: '', from: null, entries: [], kind: 'missing' };
  const word = tok.t;
  if (/^\d+$/.test(word)) return numberInfo(toks, wi, index);
  const gapBefore = toks[wi[index] - 1]?.t ?? '';
  const gapAfter = toks[wi[index] + 1]?.t ?? '';
  if (gapBefore.endsWith('_') || gapAfter.startsWith('_')) {
    return { word, from: null, kind: 'derived', entries: [{ head: word, senses: ['potongan kata — lengkapi huruf yang hilang pada „___“'] }] };
  }
  if (/(^|[\s„“"(/,])[-–]$/.test(gapBefore) && word.length <= 6 && /^\p{Ll}+$/u.test(word)) {
    const sfx = SUFFIX_DE[word];
    return {
      word,
      from: 'de',
      kind: 'derived',
      entries: [{ head: `-${word}`, senses: [sfx ?? `akhiran -${word}`] }],
    };
  }
  if ([...word].length === 1 && /\p{L}/u.test(word)) {
    const name = LETTER_NAMES[word.toLowerCase()];
    if (name) {
      return {
        word,
        from: 'de',
        kind: 'word',
        entries: [{ head: word, senses: [`huruf „${word.toUpperCase()}“ — nama hurufnya dalam bahasa Jerman: ${name}`] }],
        speak: name.replace(/\s*\(.*\)/, ''),
      };
    }
  }

  const words = wi.map((k) => toks[k].t);
  const before = toks.slice(0, wi[index]).map((t) => t.t).join('');
  const sentenceStart = index === 0 || /[.!?:„“"]\s*$/.test(before);
  const D = dicts();

  const tryDe = (): WordInfo | null => {
    const s = lookupDe(word, sentenceStart);
    const ph = findPhrase(D.de, words, index);
    const sp = findSeparable(toks, wi, index);
    if (!s.length && !ph && !sp) return null;
    return {
      word,
      from: 'de',
      kind: 'word',
      entries: s,
      phrase: ph ? { text: words.slice(ph.start, ph.end + 1).join(' '), head: ph.e.head, senses: ph.e.senses } : undefined,
      sep: sp ? { text: `${words[sp.verb]} … ${words[sp.part]}`, head: sp.e.head, senses: sp.e.senses } : undefined,
      speak: word,
    };
  };
  const tryId = (): WordInfo | null => {
    const { senses, derived } = lookupId(word);
    const ph = findPhrase(D.id, words, index);
    if (!senses.length && !ph) return null;
    const first = (ph?.e.head ? ph.e.senses[0] : senses.find((s) => !s.head.startsWith('-'))?.senses[0]) ?? '';
    return {
      word,
      from: 'id',
      kind: derived ? 'derived' : 'word',
      entries: senses,
      phrase: ph ? { text: words.slice(ph.start, ph.end + 1).join(' '), head: ph.e.head, senses: ph.e.senses } : undefined,
      speak: first.replace(/\([^)]*\)/g, '').split(/[,/]/)[0].trim() || undefined,
    };
  };

  const order = lang === 'de' ? [tryDe, tryId] : tok.q ? [tryDe, tryId] : [tryId, tryDe];
  for (const f of order) {
    const r = f();
    if (r) return r;
  }
  return { word, from: null, entries: [], kind: 'missing' };
}

/** Untuk validasi: apakah kata ke-index punya arti? */
export function isCovered(text: string, lang: Lang, index: number): boolean {
  return explainWord(text, lang, index).kind !== 'missing';
}

/** Statistik kamus (untuk validator). */
export function lexiconStats() {
  const { de, id } = dicts();
  return { de: de.heads.size, id: id.heads.size, dePhrases: de.phrases.size, idPhrases: id.phrases.size, separable: de.sep.size };
}

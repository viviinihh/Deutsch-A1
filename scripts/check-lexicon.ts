/**
 * Validasi kamus per kata: setiap kata yang tampil di aplikasi (konten kurikulum,
 * ujian, lencana, teks antarmuka) harus punya arti saat diklik.
 * Jalankan: npm run check:lexicon   (opsi --dump <folder> untuk menulis daftar kata yang belum ada)
 */
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LEVELS, KIND_META } from '../src/content/curriculum.ts';
import * as UI from '../src/content/ui.ts';
import * as EXAM from '../src/content/exam.ts';
import { BADGES } from '../src/content/badges.ts';
import { explainWord, tokenize, lexiconStats } from '../src/engine/lexicon.ts';
import type { Lang } from '../src/content/types.ts';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const texts: Record<Lang, Set<string>> = { de: new Set(), id: new Set() };
const add = (s: unknown, lang: Lang) => {
  if (typeof s === 'string' && s.trim()) texts[lang].add(s);
};
const isPair = (v: unknown): v is [string, string] =>
  Array.isArray(v) && v.length >= 2 && v.length <= 3 && typeof v[0] === 'string' && typeof v[1] === 'string' &&
  (v.length === 2 || typeof v[2] === 'string' || typeof v[2] === 'boolean');

const LIST_KEYS = new Set(['o', 'options', 'choices', 'answers', 'a']);
function walk(v: unknown, key = '') {
  if (Array.isArray(v)) {
    if (isPair(v) && !LIST_KEYS.has(key)) {
      add(v[0], 'de');
      add(v[1], 'id');
      if (typeof v[2] === 'string') add(v[2], 'id');
      return;
    }
    v.forEach((x) => walk(x, key));
    return;
  }
  if (v && typeof v === 'object') {
    const o = v as Record<string, unknown>;
    if (typeof o.de === 'string' && typeof o.id === 'string') {
      add(o.de, 'de');
      add(o.id, 'id');
    }
    for (const [k, x] of Object.entries(o)) {
      if (['de', 'id', 'keys', 'table', 'test', 'icon', 'emoji', 'greeting', 'closing'].includes(k)) continue;
      if (LIST_KEYS.has(k) && Array.isArray(x)) {
        // Hanya teks yang tampil lewat <Tr>: jawaban benar drill (opsi pertama) dan
        // jawaban isian. Opsi pengecoh & pilihan formulir tampil sebagai teks biasa.
        if (k === 'o') add(x[0], o.ol === 'id' ? 'id' : 'de');
        else if (k === 'a') x.forEach((s) => add(s, 'de'));
        else x.forEach((s) => isPair(s) && (add(s[0], 'de'), add(s[1], 'id')));
        continue;
      }
      if (k === 'prefilled') continue;
      walk(x, k);
    }
  }
}
walk(LEVELS);
walk(KIND_META);
walk(UI);
walk(EXAM);
walk(BADGES);

// pasangan [de, id] yang ditulis langsung di kode halaman/komponen
function files(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? files(p) : [p];
  });
}
const PAIR_RE = /\[\s*(['"`])((?:\\.|(?!\1).)*)\1\s*,\s*(['"`])((?:\\.|(?!\3).)*)\3\s*\]/gs;
for (const f of files(join(ROOT, 'src')).filter((p) => /\.tsx?$/.test(p) && !p.includes('/content/'))) {
  const src = readFileSync(f, 'utf8');
  for (const m of src.matchAll(PAIR_RE)) {
    if (/^[a-z][a-zA-Z0-9-]*$/.test(m[2])) continue; // kunci kode (mis. 'weak'), bukan teks tampil
    add(m[2].replace(/\$\{[^}]*\}/g, ' ').replace(/\\(.)/g, '$1'), 'de');
    add(m[4].replace(/\$\{[^}]*\}/g, ' ').replace(/\\(.)/g, '$1'), 'id');
  }
}

const missing: Record<Lang, Map<string, { n: number; ex: string }>> = { de: new Map(), id: new Map() };
let words = 0;
for (const lang of ['de', 'id'] as Lang[]) {
  for (const text of texts[lang]) {
    const toks = tokenize(text).filter((t) => t.w);
    toks.forEach((t, i) => {
      words++;
      if (explainWord(text, lang, i).kind !== 'missing') return;
      const e = missing[lang].get(t.t);
      if (e) e.n++;
      else missing[lang].set(t.t, { n: 1, ex: text.slice(0, 110) });
    });
  }
}

const stats = lexiconStats();
console.log(`Kamus: ${stats.de} entri Jerman, ${stats.id} entri Indonesia, ${stats.dePhrases + stats.idPhrases} frasa, ${stats.separable} bentuk kata kerja terpisah`);
console.log(`Kalimat diperiksa: ${texts.de.size} Jerman, ${texts.id.size} Indonesia · ${words} kata`);
const dumpAt = process.argv.indexOf('--dump');
if (dumpAt > 0) {
  const dir = process.argv[dumpAt + 1];
  for (const lang of ['de', 'id'] as Lang[]) {
    const list = [...missing[lang].entries()].sort((a, b) => b[1].n - a[1].n);
    writeFileSync(join(dir, `missing-${lang}.txt`), list.map(([w, v]) => `${w}\t${v.n}\t${v.ex}`).join('\n'));
  }
}
const nDe = missing.de.size;
const nId = missing.id.size;
if (nDe || nId) {
  console.log(`❌ Kata tanpa arti: ${nDe} Jerman, ${nId} Indonesia`);
  for (const lang of ['de', 'id'] as Lang[]) {
    const list = [...missing[lang].entries()].sort((a, b) => b[1].n - a[1].n).slice(0, 15);
    if (list.length) console.log(`  ${lang}: ${list.map(([w]) => w).join(', ')}`);
  }
  process.exit(1);
}
console.log('✅ Semua kata punya arti');

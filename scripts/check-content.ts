/**
 * Validasi konten: jalankan dengan `npm run check:content`.
 * Memeriksa struktur 10 level × 10 topik, duplikasi, drill, dan apakah
 * contoh jawaban menulis lolos penilai otomatisnya sendiri.
 */
import { evaluateWriting, tokenize } from '../src/engine/check.ts';
import l01 from '../src/content/levels/level01.ts';
import l02 from '../src/content/levels/level02.ts';
import l03 from '../src/content/levels/level03.ts';
import l04 from '../src/content/levels/level04.ts';
import l05 from '../src/content/levels/level05.ts';
import l06 from '../src/content/levels/level06.ts';
import l07 from '../src/content/levels/level07.ts';
import l08 from '../src/content/levels/level08.ts';
import l09 from '../src/content/levels/level09.ts';
import l10 from '../src/content/levels/level10.ts';
import type { LevelContent, Pair } from '../src/content/types.ts';

const LEVELS: LevelContent[] = [l01, l02, l03, l04, l05, l06, l07, l08, l09, l10];
const errors: string[] = [];
const warns: string[] = [];
let vocab = 0;
let examples = 0;
let drills = 0;
let sentences = 0;

function pairOk(p: Pair, where: string) {
  sentences++;
  if (!Array.isArray(p) || p.length !== 2 || !p[0]?.trim() || !p[1]?.trim()) errors.push(`${where}: pasangan kosong/tidak valid`);
  for (const s of p) {
    const open = (s.match(/„/g) ?? []).length;
    const close = (s.match(/“/g) ?? []).length;
    if (s.includes('„') && open !== close) warns.push(`${where}: tanda kutip tidak seimbang → ${s}`);
  }
}

const seenTitles = new Set<string>();
LEVELS.forEach((lvl, li) => {
  const L = `L${li + 1}`;
  if (lvl.n !== li + 1) errors.push(`${L}: nomor level ${lvl.n} salah`);
  if (seenTitles.has(lvl.title[0])) errors.push(`${L}: judul level duplikat (stub?) ${lvl.title[0]}`);
  seenTitles.add(lvl.title[0]);
  if (lvl.topics.length !== 10) errors.push(`${L}: harus 10 topik, ada ${lvl.topics.length}`);
  lvl.topics.forEach((t, ti) => {
    const T = `${L}T${ti + 1}`;
    pairOk(t.title, `${T} title`);
    t.explain.forEach((p, i) => pairOk(p, `${T} explain${i}`));
    if (t.explain.length < 3) warns.push(`${T}: penjelasan hanya ${t.explain.length} kalimat`);
    if (t.vocab.length < 6) errors.push(`${T}: kosakata minimal 6, ada ${t.vocab.length}`);
    const de = new Set<string>();
    const id = new Set<string>();
    t.vocab.forEach(([d, i]) => {
      vocab++;
      if (de.has(d.toLowerCase())) errors.push(`${T}: kosakata Jerman duplikat "${d}"`);
      if (id.has(i.toLowerCase())) errors.push(`${T}: arti duplikat "${i}"`);
      de.add(d.toLowerCase());
      id.add(i.toLowerCase());
    });
    if (t.examples.length < 4) errors.push(`${T}: contoh minimal 4, ada ${t.examples.length}`);
    const exDe = new Set<string>();
    const exId = new Set<string>();
    t.examples.forEach((p, i) => {
      examples++;
      pairOk(p, `${T} example${i}`);
      if (exDe.has(p[0])) errors.push(`${T}: contoh duplikat ${p[0]}`);
      if (exId.has(p[1])) errors.push(`${T}: terjemahan contoh duplikat ${p[1]}`);
      exDe.add(p[0]);
      exId.add(p[1]);
      const n = tokenize(p[0]).length;
      if (n > 12) warns.push(`${T}: contoh panjang (${n} kata) ${p[0]}`);
      if (/[–—@]/.test(p[0])) errors.push(`${T}: contoh berisi karakter yang mengganggu soal susun kata: ${p[0]}`);
    });
    if (t.examples.filter((p) => tokenize(p[0]).length <= 6).length < 1) warns.push(`${T}: tidak ada contoh pendek (≤6 kata) untuk terjemahan ketik`);
    pairOk(t.text.title, `${T} text.title`);
    t.text.lines.forEach((p, i) => pairOk(p, `${T} text${i}`));
    if (t.text.checks.length < 2) errors.push(`${T}: pernyataan benar/salah minimal 2`);
    if (!t.text.checks.some((c) => c[2]) || !t.text.checks.some((c) => !c[2])) warns.push(`${T}: pernyataan sebaiknya campuran benar & salah`);
    t.text.checks.forEach((c, i) => pairOk([c[0], c[1]], `${T} check${i}`));
    pairOk(t.writing.prompt, `${T} writing.prompt`);
    pairOk(t.writing.model, `${T} writing.model`);
    const ev = evaluateWriting(t.writing.model[0], t.writing.keys, t.writing.min ?? 4);
    if (ev.coverage < 1 || !ev.enoughWords) errors.push(`${T}: contoh jawaban menulis tidak lolos penilai (coverage ${ev.coverage}, kata ${ev.words}/${t.writing.min ?? 4})`);
    (t.drills ?? []).forEach((d, i) => {
      drills++;
      const D = `${T} drill${i}`;
      pairOk(d.q, D);
      if (d.t === 'fill') {
        if ((d.q[0].match(/___/g) ?? []).length !== 1) errors.push(`${D}: isian harus punya tepat satu ___`);
        if (!d.a.length) errors.push(`${D}: jawaban kosong`);
      } else {
        if (d.o.length < 2) errors.push(`${D}: opsi kurang`);
        if (new Set(d.o).size !== d.o.length) errors.push(`${D}: opsi duplikat`);
        if ((d.q[0].match(/___/g) ?? []).length > 1) errors.push(`${D}: terlalu banyak ___`);
      }
      if (d.e) pairOk(d.e, `${D} explain`);
    });
    if ((t.drills ?? []).length < 3) warns.push(`${T}: drill hanya ${(t.drills ?? []).length}`);
  });
});

console.log(`Level: ${LEVELS.length} · Topik: ${LEVELS.reduce((s, l) => s + l.topics.length, 0)} · Bagian: ${LEVELS.length * 50}`);
console.log(`Kosakata: ${vocab} · Contoh kalimat: ${examples} · Drill: ${drills} · Kalimat bilingual: ${sentences}`);
warns.forEach((w) => console.log('⚠️ ', w));
errors.forEach((e) => console.log('❌', e));
console.log(errors.length ? `\n${errors.length} error` : '\n✅ Konten valid');
process.exit(errors.length ? 1 : 0);

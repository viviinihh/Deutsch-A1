// Kamus Jerman → Indonesia (gabungan beberapa berkas agar mudah dirawat)
import core from './de-core.ts';
import verbs from './de-verbs.ts';
import nouns from './de-nouns.ts';
import more from './de-more.ts';

export default [core, verbs, nouns, more].join('\n');

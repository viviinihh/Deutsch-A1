import type { Pair } from './types';

/** Instruksi soal (bilingual, bisa diklik untuk terjemahan). */
export const INSTR = {
  vocabDe2Id: ['Was bedeutet das?', 'Apa artinya?'] as Pair,
  vocabId2De: ['Wie sagt man das auf Deutsch?', 'Apa bahasa Jermannya?'] as Pair,
  sentDe2Id: ['Wähle die richtige Übersetzung.', 'Pilih terjemahan yang benar.'] as Pair,
  sentId2De: ['Welcher Satz ist richtig?', 'Kalimat Jerman mana yang benar?'] as Pair,
  grammarMC: ['Wähle die richtige Antwort.', 'Pilih jawaban yang benar.'] as Pair,
  complete: ['Ergänze den Satz.', 'Lengkapi kalimatnya.'] as Pair,
  fill: ['Schreib das fehlende Wort.', 'Tulis kata yang hilang.'] as Pair,
  arrange: ['Bilde den Satz auf Deutsch.', 'Susun kalimatnya dalam bahasa Jerman.'] as Pair,
  arrangeAudio: ['Hör zu und bilde den Satz.', 'Dengarkan, lalu susun kalimatnya.'] as Pair,
  match: ['Finde die Paare.', 'Cocokkan pasangan katanya.'] as Pair,
  translateToDe: ['Übersetze ins Deutsche.', 'Terjemahkan ke bahasa Jerman.'] as Pair,
  listenChoose: ['Hör zu. Was hörst du?', 'Dengarkan. Apa yang kamu dengar?'] as Pair,
  listenMeaning: ['Hör zu. Was bedeutet das?', 'Dengarkan. Apa artinya?'] as Pair,
  listenType: ['Hör zu und schreib, was du hörst.', 'Dengarkan dan tulis yang kamu dengar.'] as Pair,
  reading: ['Lies den Text. Richtig oder falsch?', 'Baca teksnya. Benar atau salah?'] as Pair,
  speak: ['Sprich den Satz laut nach.', 'Ucapkan kalimat ini dengan suara.'] as Pair,
  write: ['Schreib eine kurze Antwort auf Deutsch.', 'Tulis jawaban singkat dalam bahasa Jerman.'] as Pair,
};

/** Kalimat umpan balik & pesan UI. */
export const MSG = {
  correct: [
    ['Richtig! Sehr gut.', 'Benar! Bagus sekali.'],
    ['Super, das stimmt!', 'Hebat, itu benar!'],
    ['Genau so!', 'Tepat sekali!'],
    ['Prima, weiter so!', 'Mantap, pertahankan!'],
  ] as Pair[],
  incorrect: [
    ['Leider nicht richtig.', 'Sayang sekali, belum tepat.'],
    ['Fast! Schau dir die Lösung an.', 'Hampir! Lihat jawaban yang benar.'],
    ['Kein Problem, aus Fehlern lernt man.', 'Tidak apa-apa, kita belajar dari kesalahan.'],
  ] as Pair[],
  hintUsed: ['Du hast die Übersetzung angesehen: halbe XP für diese Aufgabe.', 'Kamu melihat terjemahan: XP soal ini setengah.'] as Pair,
  noHearts: ['Du hast keine Herzen mehr.', 'Hatimu sudah habis.'] as Pair,
  noHeartsHelp: [
    'Übe deine Fehler, um ein Herz zurückzubekommen, oder warte ein bisschen.',
    'Latih kesalahanmu untuk mendapatkan hati kembali, atau tunggu sebentar.',
  ] as Pair,
  heartsRegen: ['Alle 30 Minuten bekommst du ein Herz zurück.', 'Setiap 30 menit kamu mendapat satu hati kembali.'] as Pair,
  passed: ['Bestanden! Du kannst weitermachen.', 'Lulus! Kamu boleh lanjut.'] as Pair,
  failed: ['Noch nicht bestanden. Versuch es noch einmal!', 'Belum lulus. Coba sekali lagi!'] as Pair,
  lessonDone: ['Lektion geschafft!', 'Pelajaran selesai!'] as Pair,
  perfect: ['Perfekt! Keine Fehler.', 'Sempurna! Tanpa kesalahan.'] as Pair,
  streakUp: ['Deine Serie wächst!', 'Rentetan belajarmu bertambah!'] as Pair,
  goalReached: ['Tagesziel erreicht!', 'Target harian tercapai!'] as Pair,
  speakUnsupported: [
    'Dein Browser erkennt keine Sprache. Hör zu, sprich laut nach und bewerte dich selbst.',
    'Browser-mu belum mendukung pengenalan suara. Dengarkan, ucapkan dengan keras, lalu nilai dirimu sendiri.',
  ] as Pair,
  speakTip: ['Tipp: Chrome oder Edge erkennen deutsche Aussprache am besten.', 'Tips: Chrome atau Edge paling baik mengenali ucapan bahasa Jerman.'] as Pair,
  writingTip: ['Schreib ganze Sätze. Es gibt mehr als eine richtige Lösung.', 'Tulis kalimat lengkap. Ada lebih dari satu jawaban yang benar.'] as Pair,
  examNoTranslate: [
    'Während der Prüfung ist die Übersetzung ausgeschaltet.',
    'Selama ujian, fitur terjemahan dinonaktifkan.',
  ] as Pair,
  disclaimer: [
    'Diese Simulation ist keine offizielle Prüfung. Sie bekommen dafür kein Goethe-Zertifikat.',
    'Simulasi ini bukan ujian resmi. Menyelesaikan platform ini tidak otomatis memberikan Goethe-Zertifikat.',
  ] as Pair,
  tapToTranslate: ['Tipp: Klick auf ein Wort, um seine Bedeutung zu sehen.', 'Tips: klik kata mana saja untuk melihat artinya.'] as Pair,
};

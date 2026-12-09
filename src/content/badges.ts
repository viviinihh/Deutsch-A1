import type { Pair } from './types';

export interface BadgeStats {
  xp: number;
  streakBest: number;
  lessons: number;
  perfect: number;
  vocab: number;
  checkpoints: number;
  levels: number;
  listening: number;
  speaking: number;
  writing: number;
  reviews: number;
  exams: number;
  examPassed: boolean;
}

export interface Badge {
  id: string;
  icon: string;
  title: Pair;
  desc: Pair;
  test: (s: BadgeStats) => boolean;
}

export const BADGES: Badge[] = [
  { id: 'first-step', icon: '👣', title: ['Erster Schritt', 'Langkah Pertama'], desc: ['Schließe deine erste Lektion ab.', 'Selesaikan pelajaran pertamamu.'], test: (s) => s.lessons >= 1 },
  { id: 'perfect-1', icon: '💎', title: ['Fehlerfrei', 'Tanpa Cela'], desc: ['Schaffe eine Lektion ohne Fehler.', 'Selesaikan satu pelajaran tanpa salah.'], test: (s) => s.perfect >= 1 },
  { id: 'perfect-10', icon: '🎯', title: ['Präzise', 'Presisi'], desc: ['Schaffe zehn Lektionen ohne Fehler.', 'Selesaikan sepuluh pelajaran tanpa salah.'], test: (s) => s.perfect >= 10 },
  { id: 'streak-3', icon: '🔥', title: ['Am Ball', 'Konsisten'], desc: ['Lerne drei Tage hintereinander.', 'Belajar tiga hari berturut-turut.'], test: (s) => s.streakBest >= 3 },
  { id: 'streak-7', icon: '📅', title: ['Eine ganze Woche', 'Satu Minggu Penuh'], desc: ['Lerne sieben Tage hintereinander.', 'Belajar tujuh hari berturut-turut.'], test: (s) => s.streakBest >= 7 },
  { id: 'streak-30', icon: '🏔️', title: ['Unaufhaltsam', 'Tak Terbendung'], desc: ['Lerne dreißig Tage hintereinander.', 'Belajar tiga puluh hari berturut-turut.'], test: (s) => s.streakBest >= 30 },
  { id: 'xp-100', icon: '⚡', title: ['Hundert XP', 'Seratus XP'], desc: ['Sammle 100 XP.', 'Kumpulkan 100 XP.'], test: (s) => s.xp >= 100 },
  { id: 'xp-1000', icon: '🌟', title: ['Tausend XP', 'Seribu XP'], desc: ['Sammle 1000 XP.', 'Kumpulkan 1000 XP.'], test: (s) => s.xp >= 1000 },
  { id: 'xp-5000', icon: '👑', title: ['XP-König', 'Raja XP'], desc: ['Sammle 5000 XP.', 'Kumpulkan 5000 XP.'], test: (s) => s.xp >= 5000 },
  { id: 'vocab-50', icon: '📚', title: ['Wortsammler', 'Kolektor Kata'], desc: ['Lerne 50 Wörter.', 'Pelajari 50 kata.'], test: (s) => s.vocab >= 50 },
  { id: 'vocab-250', icon: '🗂️', title: ['Wortschatz-Profi', 'Ahli Kosakata'], desc: ['Lerne 250 Wörter.', 'Pelajari 250 kata.'], test: (s) => s.vocab >= 250 },
  { id: 'vocab-600', icon: '🧠', title: ['Wandelndes Wörterbuch', 'Kamus Berjalan'], desc: ['Lerne 600 Wörter.', 'Pelajari 600 kata.'], test: (s) => s.vocab >= 600 },
  { id: 'checkpoint-1', icon: '🛡️', title: ['Checkpoint!', 'Checkpoint!'], desc: ['Bestehe deinen ersten Checkpoint.', 'Lulus checkpoint pertamamu.'], test: (s) => s.checkpoints >= 1 },
  { id: 'level-1', icon: '🥉', title: ['Level geschafft', 'Level Selesai'], desc: ['Bestehe den Abschlusstest eines Levels.', 'Lulus ujian akhir satu level.'], test: (s) => s.levels >= 1 },
  { id: 'level-5', icon: '🥈', title: ['Halbzeit', 'Separuh Jalan'], desc: ['Schließe fünf Levels ab.', 'Selesaikan lima level.'], test: (s) => s.levels >= 5 },
  { id: 'level-10', icon: '🥇', title: ['A1-Absolvent', 'Lulusan A1'], desc: ['Schließe alle zehn Levels ab.', 'Selesaikan kesepuluh level.'], test: (s) => s.levels >= 10 },
  { id: 'listener', icon: '🎧', title: ['Gute Ohren', 'Telinga Tajam'], desc: ['Löse 50 Höraufgaben richtig.', 'Jawab benar 50 soal mendengar.'], test: (s) => s.listening >= 50 },
  { id: 'speaker', icon: '🎤', title: ['Mutig sprechen', 'Berani Bicara'], desc: ['Sprich 20 Sätze richtig nach.', 'Ucapkan 20 kalimat dengan benar.'], test: (s) => s.speaking >= 20 },
  { id: 'writer', icon: '✍️', title: ['Schreibtalent', 'Bakat Menulis'], desc: ['Schreib 10 gute Antworten.', 'Tulis 10 jawaban yang baik.'], test: (s) => s.writing >= 10 },
  { id: 'reviewer', icon: '🔁', title: ['Aus Fehlern lernen', 'Belajar dari Kesalahan'], desc: ['Schließe eine Übungsrunde ab.', 'Selesaikan satu sesi latihan.'], test: (s) => s.reviews >= 1 },
  { id: 'exam-taken', icon: '📝', title: ['Prüfungsprobe', 'Uji Coba Ujian'], desc: ['Mach die A1-Prüfungssimulation.', 'Ikuti simulasi ujian A1.'], test: (s) => s.exams >= 1 },
  { id: 'exam-passed', icon: '🎓', title: ['Prüfungsreif', 'Siap Ujian'], desc: ['Erreiche mindestens 60 Punkte in der Simulation.', 'Raih minimal 60 poin di simulasi ujian.'], test: (s) => s.examPassed },
];

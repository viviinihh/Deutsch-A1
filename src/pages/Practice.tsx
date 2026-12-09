import { learnedTopics, PRACTICE_TITLES, type PracticeMode } from '../engine/generate';
import { navigate } from '../router';
import { heartsNow, nextHeartMs, vocabLearned } from '../services/progress/progressService';
import { MAX_HEARTS } from '../services/storage/types';
import { useApp } from '../state/AppState';
import { ReviewItem } from './Lesson';
import { Tr } from '../components/Translate';
import { formatMs } from '../components/ui';

const CARDS: { mode: PracticeMode; icon: string; desc: string }[] = [
  { mode: 'mistakes', icon: '🔁', desc: 'Ulangi soal yang pernah kamu jawab salah. Jawaban benar akan menghapusnya dari daftar.' },
  { mode: 'vocab', icon: '📚', desc: 'Latih kosakata yang sudah dipelajari, mulai dari kata yang paling sering salah.' },
  { mode: 'listening', icon: '🎧', desc: 'Dengarkan kalimat dan kata dari topik yang sudah kamu buka.' },
  { mode: 'speaking', icon: '🎤', desc: 'Ucapkan kalimat Jerman dan cek pelafalanmu dengan pengenalan suara.' },
];

export function PracticeHubPage() {
  const { progress, user, now } = useApp();
  if (!progress || !user) return null;
  const topics = learnedTopics(new Set(Object.keys(progress.parts)));
  const hearts = heartsNow(progress, now);
  const available: Record<PracticeMode, boolean> = {
    mistakes: progress.mistakes.length > 0,
    vocab: vocabLearned(progress) >= 4,
    listening: topics.length > 0,
    speaking: topics.length > 0,
  };
  const counts: Record<PracticeMode, string> = {
    mistakes: `${progress.mistakes.length} soal`,
    vocab: `${vocabLearned(progress)} kata`,
    listening: `${topics.length} topik`,
    speaking: `${topics.length} topik`,
  };

  return (
    <div className="page practice-page">
      <h1>Latihan</h1>
      <p className="muted">Sesi latihan tidak memakai hati. Setiap sesi yang selesai mengembalikan ❤️ +1 hati.</p>

      <div className="card hearts-card">
        <div className="hearts-row">
          {Array.from({ length: MAX_HEARTS }, (_, i) => (
            <span key={i} className={i < hearts || user.settings.unlimitedHearts ? 'heart-on' : 'heart-off'}>
              {i < hearts || user.settings.unlimitedHearts ? '❤️' : '🤍'}
            </span>
          ))}
        </div>
        <div>
          {user.settings.unlimitedHearts ? (
            <b>Mode hati tak terbatas aktif.</b>
          ) : hearts >= MAX_HEARTS ? (
            <b>Hati penuh — siap belajar!</b>
          ) : (
            <>
              <b>
                {hearts}/{MAX_HEARTS} hati
              </b>
              <div className="muted small">+1 hati dalam {formatMs(nextHeartMs(progress, now))}, atau selesaikan satu sesi latihan.</div>
            </>
          )}
        </div>
      </div>

      <div className="practice-grid">
        {CARDS.map((c) => (
          <div key={c.mode} className={`practice-card card ${available[c.mode] ? '' : 'dim'}`}>
            <span className="practice-icon">{c.icon}</span>
            <h3>
              <Tr p={PRACTICE_TITLES[c.mode]} as="id" />
            </h3>
            <p className="muted small">{c.desc}</p>
            <div className="row between center-y">
              <span className="pill">{counts[c.mode]}</span>
              {available[c.mode] ? (
                <button className="btn btn-primary" onClick={() => navigate(`/practice/${c.mode}`)}>
                  Mulai
                </button>
              ) : (
                <button className="btn btn-secondary" onClick={() => navigate(c.mode === 'mistakes' ? '/path' : '/path')}>
                  {c.mode === 'mistakes' ? 'Belum ada kesalahan 👍' : 'Belajar dulu →'}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {progress.mistakes.length > 0 && (
        <section className="card">
          <h3>📋 Daftar kesalahan terakhir</h3>
          <ul className="review-list">
            {progress.mistakes.slice(0, 12).map((m) => (
              <ReviewItem key={m.sig} o={{ ex: m.ex, correct: false, score: 0, hint: false, given: m.given }} />
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

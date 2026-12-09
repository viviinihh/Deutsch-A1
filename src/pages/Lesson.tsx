import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { KIND_META, PARTS, getPart, getLevel, getTopic } from '../content/curriculum';
import type { Pair } from '../content/types';
import { MSG } from '../content/ui';
import { buildPartSession, buildPracticeSession, learnedTopics, type PracticeMode, type Session } from '../engine/generate';
import type { AnswerResult, Exercise, ExerciseOutcome } from '../engine/types';
import { navigate } from '../router';
import { playEffect, stopSpeaking } from '../services/audio/audio';
import { heartsNow, isUnlocked, nextHeartMs, weakVocab, type SessionReport } from '../services/progress/progressService';
import { MAX_HEARTS } from '../services/storage/types';
import { useApp } from '../state/AppState';
import { ExerciseRenderer, KIND_LABEL } from '../components/exercises/ExerciseRenderer';
import { TopicIntro } from '../components/TopicIntro';
import { HintScope, Tr } from '../components/Translate';
import { Confetti, formatMs, Mascot, Modal, ProgressBar } from '../components/ui';

function pickMsg(list: Pair[], seed: number): Pair {
  return list[seed % list.length];
}

export function LessonPage({ partId, jump }: { partId: string; jump: boolean }) {
  const { progress, user, now } = useApp();
  const part = getPart(partId);
  const [attempt, setAttempt] = useState(0);
  const unlocked = !!(part && progress && isUnlocked(progress, part, user?.settings));
  const canJump = !!part && (part.kind === 'checkpoint' || part.kind === 'final');
  const jumpTest = jump && canJump && !unlocked;
  // Sesi dibuat sekali per (bagian, percobaan). Perubahan status kunci setelah lulus
  // tidak boleh membuat ulang sesi (agar layar hasil tetap tampil).
  const session = useMemo(
    () => (part && (unlocked || jumpTest) ? buildPartSession(part, attempt, { jumpTest }) : null),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [partId, attempt, jump],
  );
  // Hati hanya diperiksa saat sesi dimulai — bukan di tengah pelajaran.
  const heartsAtStart = useMemo(
    () => (progress ? heartsNow(progress) : MAX_HEARTS),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [session?.id],
  );

  if (!part || !progress || !user) return <MissingScreen />;

  if (!session) {
    return (
      <div className="lesson-blocker">
        <Mascot mood="think" size={180} />
        <h2>Bagian ini masih terkunci 🔒</h2>
        <p className="muted">Selesaikan bagian sebelumnya terlebih dahulu untuk membukanya.</p>
        {canJump && (
          <div className="card soft">
            <b>Sudah menguasai materinya?</b>
            <p className="muted small">Ikuti tes lompat. Jika skormu minimal 80%, semua bagian sebelum ini akan terbuka.</p>
            <button className="btn btn-yellow" onClick={() => navigate(`/lesson/${part.id}?jump=1`)}>
              ⚡ Ikuti tes lompat
            </button>
          </div>
        )}
        <button className="btn btn-secondary" onClick={() => navigate(`/path/${part.level}`)}>
          Kembali ke peta
        </button>
      </div>
    );
  }

  const blocked = session.useHearts && !user.settings.unlimitedHearts && heartsAtStart <= 0 && heartsNow(progress, now) <= 0;
  if (blocked) {
    return <NoHeartsScreen wait={nextHeartMs(progress, now)} level={part.level} />;
  }

  const nextPartRef = PARTS[part.global];
  return (
    <LessonPlayer
      key={session.id}
      session={session}
      onRestart={() => setAttempt((a) => a + 1)}
      exitTo={`/path/${part.level}`}
      nextHref={nextPartRef ? `/lesson/${nextPartRef.id}` : undefined}
    />
  );
}

export function PracticePage({ mode }: { mode: PracticeMode }) {
  const { progress } = useApp();
  const [attempt, setAttempt] = useState(0);
  const session = useMemo(() => {
    if (!progress) return null;
    const topics = learnedTopics(new Set(Object.keys(progress.parts)));
    return buildPracticeSession(mode, { mistakes: progress.mistakes.map((m) => m.ex), weakVocab: weakVocab(progress), topics });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, attempt]);
  if (!session) return <MissingScreen />;
  if (!session.exercises.length) {
    return (
      <div className="lesson-blocker">
        <Mascot mood="think" size={180} />
        <h2>Belum ada bahan latihan</h2>
        <p className="muted">
          {mode === 'mistakes' ? 'Belum ada jawaban salah yang perlu diulang. Hebat!' : 'Selesaikan minimal satu bagian “Pelajari” di peta belajar untuk membuka latihan ini.'}
        </p>
        <button className="btn btn-primary" onClick={() => navigate('/path')}>
          Buka peta belajar
        </button>
        <button className="btn btn-secondary" onClick={() => navigate('/practice')}>
          Kembali
        </button>
      </div>
    );
  }
  return <LessonPlayer key={session.id} session={session} onRestart={() => setAttempt((a) => a + 1)} exitTo="/practice" />;
}

function MissingScreen() {
  return (
    <div className="lesson-blocker">
      <Mascot mood="sad" size={160} />
      <h2>Bagian tidak ditemukan</h2>
      <button className="btn btn-primary" onClick={() => navigate('/path')}>
        Ke peta belajar
      </button>
    </div>
  );
}

function NoHeartsScreen({ wait, level }: { wait: number; level?: number }) {
  return (
    <div className="lesson-blocker">
      <Mascot mood="sad" size={180} />
      <h2>
        <Tr p={MSG.noHearts} as="id" /> 💔
      </h2>
      <Tr p={MSG.noHeartsHelp} as="id" className="muted" block />
      <div className="card soft center">
        Hati berikutnya dalam <b>{formatMs(wait)}</b>
        <div className="muted small">
          <Tr p={MSG.heartsRegen} as="id" />
        </div>
      </div>
      <button className="btn btn-primary" onClick={() => navigate('/practice/mistakes')}>
        🎯 Latihan untuk isi hati
      </button>
      <button className="btn btn-secondary" onClick={() => navigate(level ? `/path/${level}` : '/path')}>
        Kembali ke peta
      </button>
    </div>
  );
}

type Phase = 'intro' | 'play' | 'done' | 'noHearts';

function LessonPlayer({ session, onRestart, exitTo, nextHref }: { session: Session; onRestart: () => void; exitTo: string; nextHref?: string }) {
  const app = useApp();
  const settings = app.user!.settings;
  const [phase, setPhase] = useState<Phase>(session.showIntro ? 'intro' : 'play');
  const [queue, setQueue] = useState<Exercise[]>(session.exercises);
  const [idx, setIdx] = useState(0);
  const [pending, setPending] = useState<AnswerResult | null>(null);
  const [result, setResult] = useState<AnswerResult | null>(null);
  const [hint, setHint] = useState(false);
  const [report, setReport] = useState<SessionReport | null>(null);
  const [showMaterial, setShowMaterial] = useState(false);
  const [confirmExit, setConfirmExit] = useState(false);
  const outcomes = useRef<Map<string, ExerciseOutcome>>(new Map());
  const retried = useRef<Set<string>>(new Set());
  const startedAt = useRef(Date.now());
  const heartsLeft = useRef(app.progress ? heartsNow(app.progress) : MAX_HEARTS);
  const [msgSeed] = useState(() => Math.floor(Math.random() * 100));

  const ex = queue[idx];
  const base = (uid: string) => uid.replace(/-r$/, '');
  const useHearts = session.useHearts && !settings.unlimitedHearts;
  const heartsShown = app.progress ? heartsNow(app.progress, app.now) : MAX_HEARTS;

  useEffect(() => () => stopSpeaking(), []);

  const finish = useCallback(() => {
    const list = [...outcomes.current.values()];
    const rep = app.commitSession(session, list, Math.round((Date.now() - startedAt.current) / 1000));
    if (settings.sound && rep.passed) playEffect('done');
    setReport(rep);
    setPhase('done');
  }, [app, session, settings.sound]);

  const commit = useCallback(
    (r: AnswerResult) => {
      if (result || !ex) return;
      setResult(r);
      if (settings.sound) playEffect(r.correct ? 'correct' : 'wrong');
      const key = base(ex.uid);
      if (!outcomes.current.has(key)) {
        outcomes.current.set(key, { ex, correct: r.correct, score: r.score, hint: hint && r.correct, given: r.given });
      }
      if (!r.correct && r.costsHeart) {
        if (useHearts) heartsLeft.current = app.loseHeart();
        if (!session.passThreshold && !retried.current.has(key)) {
          retried.current.add(key);
          setQueue((q) => [...q, { ...ex, uid: `${key}-r` } as Exercise]);
        }
      }
    },
    [result, ex, settings.sound, hint, useHearts, app, session.passThreshold],
  );

  const advance = useCallback(() => {
    if (useHearts && heartsLeft.current <= 0) {
      setPhase('noHearts');
      return;
    }
    if (idx + 1 >= queue.length) {
      finish();
      return;
    }
    stopSpeaking();
    setIdx(idx + 1);
    setResult(null);
    setPending(null);
    setHint(false);
  }, [useHearts, idx, queue.length, finish]);

  const skip = () => {
    // soal audio dilewati tanpa penalti dan tidak dihitung
    if (idx + 1 >= queue.length) {
      finish();
      return;
    }
    stopSpeaking();
    setIdx(idx + 1);
    setResult(null);
    setPending(null);
    setHint(false);
  };

  useEffect(() => {
    if (phase !== 'play') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Enter') return;
      const tag = (e.target as HTMLElement).tagName;
      if (tag === 'TEXTAREA' && !(e.ctrlKey || e.metaKey)) return;
      if (tag === 'BUTTON') return;
      e.preventDefault();
      if (result) advance();
      else if (pending) commit(pending);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [phase, result, pending, advance, commit]);

  const onReveal = useCallback(() => {
    if (!result) setHint(true);
  }, [result]);

  const hasTopic = session.level !== undefined && session.topic !== undefined && session.kind !== 'final' && session.kind !== 'practice';
  const progressPct = phase === 'done' ? 100 : ((idx + (result ? 1 : 0)) / Math.max(1, queue.length)) * 100;

  if (phase === 'noHearts') return <NoHeartsScreen wait={app.progress ? nextHeartMs(app.progress) : 0} level={session.level} />;

  if (phase === 'done' && report) {
    return <ResultScreen session={session} report={report} outcomes={[...outcomes.current.values()]} onRestart={onRestart} exitTo={exitTo} nextHref={nextHref} />;
  }

  const kindMeta = session.kind !== 'practice' ? KIND_META[session.kind] : null;
  const metaTitle: Pair =
    hasTopic && ['learn', 'practice', 'listen', 'read', 'review'].includes(session.kind) ? getTopic(session.level!, session.topic!).title : session.title;

  return (
    <div className="lesson">
      <header className="lesson-top">
        <button className="icon-btn" onClick={() => setConfirmExit(true)} aria-label="Keluar">
          ✕
        </button>
        <div className="lesson-progress">
          <ProgressBar value={progressPct} max={100} height={16} label="Kemajuan pelajaran" />
        </div>
        {useHearts ? (
          <div className="lesson-hearts" title="Hati">
            ❤️ <b>{heartsShown}</b>
          </div>
        ) : session.passThreshold ? (
          <div className="lesson-badge" title="Batas lulus">
            🎯 {Math.round(session.passThreshold * 100)}%
          </div>
        ) : (
          <div className="lesson-badge">∞</div>
        )}
      </header>

      <div className="lesson-meta">
        <span className="pill">
          {kindMeta ? `${kindMeta.icon} ${kindMeta.label[1]}` : '🎯 Latihan'}
          {session.jumpTest ? ' · Tes lompat' : ''}
        </span>
        <Tr p={metaTitle} as="id" className="lesson-title" />
        {hasTopic && phase === 'play' && (
          <button className="btn btn-ghost btn-sm" onClick={() => setShowMaterial(true)}>
            📘 Materi
          </button>
        )}
      </div>

      {phase === 'intro' ? (
        <div className="lesson-body">
          <TopicIntro level={session.level!} topic={session.topic!} />
          <div className="lesson-intro-cta">
            <button className="btn btn-primary btn-lg" onClick={() => setPhase('play')}>
              Mulai latihan →
            </button>
          </div>
        </div>
      ) : (
        ex && (
          <div className="lesson-body" key={ex.uid}>
            <div className="ex-head">
              <span className="ex-kind">
                {KIND_LABEL[ex.kind].icon} {KIND_LABEL[ex.kind].label}
                {ex.uid.endsWith('-r') && <span className="retry-tag">ulangi</span>}
              </span>
              <h2 className="ex-instr">
                <Tr p={ex.instr} as="id" />
              </h2>
            </div>
            <HintScope onReveal={onReveal}>
              <ExerciseRenderer ex={ex} locked={!!result} result={result} onPending={setPending} onSubmit={commit} />
            </HintScope>
            {hint && !result && <Tr p={MSG.hintUsed} as="id" className="hint-note" block />}
          </div>
        )
      )}

      {phase === 'play' && ex && (
        <footer className={`lesson-foot ${result ? (result.correct ? 'is-correct' : 'is-wrong') : ''}`}>
          {result ? (
            <Feedback ex={ex} result={result} hint={hint} seed={msgSeed + idx} onNext={advance} />
          ) : (
            <div className="foot-inner">
              {ex.kind === 'listen' || ex.kind === 'speak' ? (
                <button className="btn btn-ghost" onClick={skip}>
                  {ex.kind === 'listen' ? '🔇 Tidak bisa mendengar sekarang' : '🙊 Tidak bisa bicara sekarang'}
                </button>
              ) : (
                <span className="muted small foot-tip">{ex.kind === 'match' ? 'Pasangkan semua kata untuk lanjut.' : 'Tekan Enter untuk memeriksa.'}</span>
              )}
              <button className="btn btn-primary btn-lg" disabled={!pending} onClick={() => pending && commit(pending)}>
                Periksa
              </button>
            </div>
          )}
        </footer>
      )}

      <Modal open={showMaterial} onClose={() => setShowMaterial(false)} title="Materi topik" wide>
        {hasTopic && <TopicIntro level={session.level!} topic={session.topic!} />}
      </Modal>
      <Modal open={confirmExit} onClose={() => setConfirmExit(false)} title="Keluar dari pelajaran?">
        <p>Kemajuan di bagian ini belum tersimpan. Hati yang sudah berkurang tidak kembali.</p>
        <div className="row gap-s end">
          <button className="btn btn-secondary" onClick={() => setConfirmExit(false)}>
            Lanjut belajar
          </button>
          <button
            className="btn btn-danger"
            onClick={() => {
              stopSpeaking();
              navigate(exitTo);
            }}
          >
            Keluar
          </button>
        </div>
      </Modal>
    </div>
  );
}

function Feedback({ ex, result, hint, seed, onNext }: { ex: Exercise; result: AnswerResult; hint: boolean; seed: number; onNext: () => void }) {
  const title = result.correct ? pickMsg(MSG.correct, seed) : pickMsg(MSG.incorrect, seed);
  const explain: Pair | undefined = 'explain' in ex ? ex.explain : undefined;
  const showExpected = !result.correct && result.expected && ex.kind !== 'reading';
  return (
    <div className="feedback">
      <div className="feedback-main">
        <div className="feedback-title">
          <span className="feedback-icon">{result.correct ? '✅' : '❌'}</span>
          <Tr p={title} as="id" />
        </div>
        {showExpected && (
          <div className="feedback-answer">
            <span className="muted">Jawaban yang benar:</span>{' '}
            {result.expectedId ? <Tr p={[result.expected!, result.expectedId]} as="de" className="answer-de" /> : <b lang="de">{result.expected}</b>}
          </div>
        )}
        {ex.kind === 'write' && (
          <div className="feedback-answer">
            <span className="muted">Contoh jawaban:</span> <Tr p={ex.model} as="de" className="answer-de" />
          </div>
        )}
        {ex.kind === 'reading' && <div className="feedback-answer">{result.given}</div>}
        {ex.kind === 'match' && result.given && <div className="feedback-answer muted">{result.given}</div>}
        {result.note && (
          <div className="feedback-note">
            ℹ️ <Tr p={result.note} as="id" />
          </div>
        )}
        {explain && (!result.correct || ex.skill === 'vocab' || ex.kind === 'listen') && (
          <div className="feedback-explain">
            💡 <Tr p={explain} as="id" />
          </div>
        )}
        {hint && result.correct && (
          <div className="feedback-note">
            💡 <Tr p={MSG.hintUsed} as="id" />
          </div>
        )}
      </div>
      <button className={`btn btn-lg ${result.correct ? 'btn-primary' : 'btn-danger'}`} onClick={onNext} autoFocus>
        Lanjut
      </button>
    </div>
  );
}

function ResultScreen({
  session,
  report,
  outcomes,
  onRestart,
  exitTo,
  nextHref,
}: {
  session: Session;
  report: SessionReport;
  outcomes: ExerciseOutcome[];
  onRestart: () => void;
  exitTo: string;
  nextHref?: string;
}) {
  const { user } = useApp();
  const goal = user!.settings.dailyGoal;
  const wrong = outcomes.filter((o) => !o.correct);
  const goalJustReached = report.dailyBefore < goal && report.dailyAfter >= goal;
  const isTest = !!session.passThreshold;
  const title: Pair = !report.passed ? MSG.failed : isTest ? MSG.passed : report.perfect ? MSG.perfect : MSG.lessonDone;
  return (
    <div className="result">
      {report.passed && <Confetti />}
      <Mascot mood={report.passed ? 'cheer' : 'sad'} size={200} />
      <h1>
        <Tr p={title} as="id" />
      </h1>
      {report.levelCompleted && (
        <div className="level-up">
          🏆 Level {report.levelCompleted} selesai — <Tr p={getLevel(report.levelCompleted).title} as="id" />!
          {report.levelCompleted < 10 ? ' Level berikutnya sudah terbuka.' : ' Kamu menyelesaikan seluruh jalur A1!'}
        </div>
      )}
      {report.jumped > 0 && <div className="level-up">⚡ Tes lompat berhasil: {report.jumped} bagian terbuka.</div>}
      <div className="result-stats">
        <div className="rstat xp">
          <span>XP</span>
          <b>+{report.xp}</b>
        </div>
        <div className={`rstat acc ${report.scorePct >= 0.7 ? '' : 'low'}`}>
          <span>Skor</span>
          <b>{Math.round(report.scorePct * 100)}%</b>
        </div>
        <div className="rstat ok">
          <span>Benar</span>
          <b>
            {report.correct}/{report.total}
          </b>
        </div>
      </div>
      {isTest && !report.passed && <p className="muted">Butuh minimal {Math.round(session.passThreshold! * 100)}% untuk lulus. Ulangi materinya lalu coba lagi.</p>}
      {report.streakAfter > report.streakBefore && (
        <div className="streak-up">
          🔥 <b>{report.streakAfter} hari</b> berturut-turut! <Tr p={MSG.streakUp} as="id" />
        </div>
      )}
      <div className="card goal-card">
        <div className="row between">
          <span>🎯 Target harian</span>
          <b>
            {Math.min(report.dailyAfter, goal)}/{goal} XP
          </b>
        </div>
        <ProgressBar value={report.dailyAfter} max={goal} tone="yellow" />
        {goalJustReached && <Tr p={MSG.goalReached} as="id" className="ok-text" block />}
      </div>
      {report.heartGained && <div className="muted">❤️ +1 hati karena kamu berlatih.</div>}
      {report.newBadges.length > 0 && (
        <div className="new-badges">
          {report.newBadges.map((b) => (
            <div key={b.id} className="badge-pop">
              <span className="badge-icon">{b.icon}</span>
              <div>
                <b>Lencana baru!</b>
                <Tr p={b.title} as="id" block />
              </div>
            </div>
          ))}
        </div>
      )}
      {wrong.length > 0 && (
        <details className="card review-box" open={!report.passed}>
          <summary>🔎 Tinjau {wrong.length} jawaban yang salah</summary>
          <ul className="review-list">
            {wrong.map((o, i) => (
              <ReviewItem key={i} o={o} />
            ))}
          </ul>
        </details>
      )}
      <div className="result-actions">
        {report.passed && nextHref && session.partId ? (
          <button className="btn btn-primary btn-lg" onClick={() => navigate(nextHref)}>
            Lanjut ke bagian berikutnya →
          </button>
        ) : (
          <button className="btn btn-primary btn-lg" onClick={onRestart}>
            {report.passed ? 'Latihan lagi' : 'Coba lagi'}
          </button>
        )}
        {report.passed && nextHref && session.partId && (
          <button className="btn btn-secondary" onClick={onRestart}>
            Ulangi bagian ini
          </button>
        )}
        <button className="btn btn-ghost" onClick={() => navigate(exitTo)}>
          {exitTo.startsWith('/practice') ? 'Kembali ke latihan' : 'Kembali ke peta'}
        </button>
      </div>
    </div>
  );
}

export function ReviewItem({ o }: { o: ExerciseOutcome }) {
  const ex = o.ex;
  let q: Pair | null = null;
  let answer: string | null = null;
  switch (ex.kind) {
    case 'mc':
      q = ex.prompt;
      answer = ex.options[ex.answer];
      break;
    case 'complete':
      q = ex.sentence;
      answer = ex.options[ex.answer];
      break;
    case 'fill':
      q = ex.sentence;
      answer = ex.answers[0];
      break;
    case 'arrange':
      q = [ex.target, ex.targetId];
      answer = ex.target;
      break;
    case 'translate':
      q = ex.source;
      answer = ex.answers[0];
      break;
    case 'listen':
      q = [ex.audio, ex.audioId];
      answer = ex.mode === 'meaning' ? ex.audioId : ex.audio;
      break;
    case 'reading':
      q = ex.title;
      answer = ex.statements.map((s) => `${s[2] ? 'Richtig' : 'Falsch'}: ${s[0]}`).join(' · ');
      break;
    case 'speak':
      q = ex.text;
      answer = ex.text[0];
      break;
    case 'write':
      q = ex.prompt;
      answer = ex.model[0];
      break;
    case 'match':
      q = ['Wortpaare', 'Pasangan kata'];
      answer = ex.pairs.map((p) => `${p[0]} = ${p[1]}`).join(' · ');
      break;
  }
  const explain = 'explain' in ex ? ex.explain : null;
  return (
    <li className="review-item">
      <div className="review-q">
        <span className="ex-kind small">{KIND_LABEL[ex.kind].icon}</span> {q && <Tr p={q} as={ex.kind === 'translate' || ex.kind === 'write' ? 'id' : 'de'} />}
      </div>
      {o.given && (
        <div className="review-given">
          Jawabanmu: <s>{o.given}</s>
        </div>
      )}
      {answer && (
        <div className="review-answer">
          Benar: <b lang="de">{answer}</b>
        </div>
      )}
      {explain && (
        <div className="review-explain">
          <Tr p={explain} as="id" />
        </div>
      )}
    </li>
  );
}

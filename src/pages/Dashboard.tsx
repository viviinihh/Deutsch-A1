import { ALL_VOCAB, KIND_META, LEVELS, PARTS_PER_LEVEL, TOTAL_PARTS, getLevel, partTitle } from '../content/curriculum';
import { BADGES } from '../content/badges';
import type { Pair } from '../content/types';
import { navigate } from '../router';
import {
  completedCount,
  effectiveStreak,
  heartsNow,
  lastDays,
  levelDone,
  nextHeartMs,
  nextPart,
  overallPct,
  vocabLearned,
  xpToday,
} from '../services/progress/progressService';
import { MAX_HEARTS } from '../services/storage/types';
import { useApp } from '../state/AppState';
import { Tr } from '../components/Translate';
import { formatMs, Mascot, ProgressBar, Ring } from '../components/ui';

function greeting(name: string): Pair {
  const h = new Date().getHours();
  if (h < 11) return [`Guten Morgen, ${name}!`, `Selamat pagi, ${name}!`];
  if (h < 15) return [`Guten Tag, ${name}!`, `Selamat siang, ${name}!`];
  if (h < 18) return [`Guten Tag, ${name}!`, `Selamat sore, ${name}!`];
  return [`Guten Abend, ${name}!`, `Selamat malam, ${name}!`];
}

const DAY_LABEL = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

export function DashboardPage() {
  const { user, progress, now } = useApp();
  if (!user || !progress) return null;
  const goal = user.settings.dailyGoal;
  const today = xpToday(progress);
  const streak = effectiveStreak(progress);
  const next = nextPart(progress);
  const allDone = completedCount(progress) >= TOTAL_PARTS;
  const lvl = getLevel(next.level);
  const hearts = heartsNow(progress, now);
  const days = lastDays(7);
  const maxDay = Math.max(goal, ...days.map((d) => progress.xpByDay[d] ?? 0));
  const earned = BADGES.filter((b) => progress.badges[b.id]).sort((a, b) => progress.badges[b.id] - progress.badges[a.id]);
  const meta = KIND_META[next.kind];

  return (
    <div className="page dashboard">
      <section className="welcome">
        <span className="avatar xl">{user.avatar}</span>
        <div>
          <h1>
            <Tr p={greeting(user.name)} as="de" />
          </h1>
          <Tr p={['Bereit für die heutige Lektion?', 'Siap untuk pelajaran hari ini?']} as="id" className="muted" block />
        </div>
      </section>

      <section className="continue card hero-card">
        <div className="continue-text">
          <span className="eyebrow">
            {lvl.icon} CEFR A1 · Level {next.level}/10 · Bagian {next.index + 1}/{PARTS_PER_LEVEL}
          </span>
          {allDone ? (
            <>
              <h2>Semua 500 bagian selesai! 🎉</h2>
              <p>Saatnya menguji diri dengan simulasi ujian A1.</p>
              <button className="btn btn-yellow btn-lg" onClick={() => navigate('/exam')}>
                Ikuti simulasi ujian →
              </button>
            </>
          ) : (
            <>
              <h2>
                <Tr p={partTitle(next)} as="id" />
              </h2>
              <p className="muted-on-dark">
                {meta.icon} <Tr p={meta.desc} as="id" />
              </p>
              <button className="btn btn-yellow btn-lg" onClick={() => navigate(`/lesson/${next.id}`)}>
                ▶ Lanjutkan Belajar
              </button>
            </>
          )}
        </div>
        <Mascot mood="happy" size={170} className="continue-mascot" />
      </section>

      <section className="stat-grid">
        <div className="stat card">
          <span className="stat-icon">🎓</span>
          <div>
            <div className="stat-label">Level CEFR</div>
            <div className="stat-value">A1</div>
            <div className="muted small">
              <Tr p={lvl.title} as="id" />
            </div>
          </div>
        </div>
        <div className="stat card">
          <span className="stat-icon">⚡</span>
          <div>
            <div className="stat-label">Total XP</div>
            <div className="stat-value">{progress.xp}</div>
            <div className="muted small">hari ini +{today}</div>
          </div>
        </div>
        <div className="stat card">
          <span className="stat-icon">🔥</span>
          <div>
            <div className="stat-label">Rentetan</div>
            <div className="stat-value">{streak} hari</div>
            <div className="muted small">terbaik {progress.streak.best} hari</div>
          </div>
        </div>
        <div className="stat card">
          <span className="stat-icon">✅</span>
          <div>
            <div className="stat-label">Bagian selesai</div>
            <div className="stat-value">{completedCount(progress)}</div>
            <div className="muted small">dari {TOTAL_PARTS} bagian</div>
          </div>
        </div>
        <div className="stat card" role="button" tabIndex={0} onClick={() => navigate('/vocab')}>
          <span className="stat-icon">📚</span>
          <div>
            <div className="stat-label">Kosakata dipelajari</div>
            <div className="stat-value">{vocabLearned(progress)}</div>
            <div className="muted small">dari {ALL_VOCAB.length} kata</div>
          </div>
        </div>
        <div className="stat card" role="button" tabIndex={0} onClick={() => navigate('/practice')}>
          <span className="stat-icon">❤️</span>
          <div>
            <div className="stat-label">Hati</div>
            <div className="stat-value">{user.settings.unlimitedHearts ? '∞' : `${hearts}/${MAX_HEARTS}`}</div>
            <div className="muted small">{hearts < MAX_HEARTS && !user.settings.unlimitedHearts ? `+1 dalam ${formatMs(nextHeartMs(progress, now))}` : 'penuh'}</div>
          </div>
        </div>
      </section>

      <div className="two-col">
        <section className="card goal-panel">
          <h3>🎯 Target harian</h3>
          <div className="goal-body">
            <Ring value={today} max={goal} size={132} tone={today >= goal ? '#2f9e5b' : '#f2b01e'}>
              <b className="ring-big">{today}</b>
              <span className="muted small">/ {goal} XP</span>
            </Ring>
            <div>
              {today >= goal ? <p className="ok-text">Target hari ini tercapai! 🎉</p> : <p>Kurang {goal - today} XP lagi untuk mencapai target hari ini.</p>}
              <a href="#/profile" className="link small">
                Ubah target
              </a>
            </div>
          </div>
          <div className="week-chart" aria-label="XP 7 hari terakhir">
            {days.map((d) => {
              const v = progress.xpByDay[d] ?? 0;
              const dt = new Date(d + 'T12:00:00');
              return (
                <div key={d} className="week-bar">
                  <div className="week-fill-wrap">
                    <div className={`week-fill ${v >= goal ? 'met' : ''}`} style={{ height: `${Math.max(4, (v / maxDay) * 100)}%` }} title={`${v} XP`} />
                  </div>
                  <span className="week-val">{v}</span>
                  <span className="week-day">{DAY_LABEL[dt.getDay()]}</span>
                </div>
              );
            })}
          </div>
        </section>

        <section className="card">
          <div className="row between">
            <h3>📈 Kemajuan belajar</h3>
            <b className="pct">{overallPct(progress)}%</b>
          </div>
          <ProgressBar value={completedCount(progress)} max={TOTAL_PARTS} />
          <ul className="level-progress">
            {LEVELS.map((l) => {
              const done = levelDone(progress, l.n);
              return (
                <li key={l.n}>
                  <a href={`#/path/${l.n}`} className="lp-row">
                    <span className="lp-icon">{l.icon}</span>
                    <span className="lp-name">
                      {l.n}. <Tr p={l.title} as="id" />
                    </span>
                    <span className="lp-bar">
                      <ProgressBar value={done} max={PARTS_PER_LEVEL} height={8} />
                    </span>
                    <span className="lp-count">{done}/50</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </section>
      </div>

      <div className="two-col">
        <section className="card">
          <div className="row between">
            <h3>🏅 Lencana</h3>
            <a href="#/badges" className="link small">
              Lihat semua ({earned.length}/{BADGES.length})
            </a>
          </div>
          {earned.length ? (
            <div className="badge-row">
              {earned.slice(0, 6).map((b) => (
                <div key={b.id} className="badge-mini" title={b.title[1]}>
                  <span>{b.icon}</span>
                  <Tr p={b.title} as="id" className="small" />
                </div>
              ))}
            </div>
          ) : (
            <p className="muted">Selesaikan pelajaran pertamamu untuk mendapat lencana “Langkah Pertama”.</p>
          )}
        </section>
        <section className="card quick">
          <h3>⚡ Akses cepat</h3>
          <div className="quick-grid">
            <a className="quick-item" href="#/practice/mistakes">
              🔁 <span>Ulangi kesalahan</span>
              <b>{progress.mistakes.length}</b>
            </a>
            <a className="quick-item" href="#/vocab">
              📚 <span>Kosakata saya</span>
              <b>{vocabLearned(progress)}</b>
            </a>
            <a className="quick-item" href="#/leaderboard">
              🏆 <span>Peringkat</span>
              <b>›</b>
            </a>
            <a className="quick-item" href="#/exam">
              📝 <span>Simulasi ujian A1</span>
              <b>{progress.exams[0] ? progress.exams[0].total : '›'}</b>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}

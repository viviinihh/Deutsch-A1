import { useEffect, useState } from 'react';
import { KIND_META, LEVELS, PARTS_PER_LEVEL, getLevel, getTopic, partTitle, partsOfLevel } from '../content/curriculum';
import type { Part } from '../content/types';
import { navigate } from '../router';
import { isUnlocked, levelCompleted, levelDone, nextPart, overallPct } from '../services/progress/progressService';
import { useApp } from '../state/AppState';
import { Tr } from '../components/Translate';
import { Modal, ProgressBar } from '../components/ui';

const ZIGZAG = [0, 46, 74, 46, 0, -46, -74, -46];

export function LearningPathPage({ level: levelParam }: { level?: number }) {
  const { progress, user } = useApp();
  const [selected, setSelected] = useState<Part | null>(null);
  const current = progress ? nextPart(progress) : null;
  const level = levelParam && levelParam >= 1 && levelParam <= LEVELS.length ? levelParam : (current?.level ?? 1);

  useEffect(() => {
    // gulir ke bagian aktif saat membuka level yang sedang dipelajari
    const t = window.setTimeout(() => document.querySelector('.node.current')?.scrollIntoView({ block: 'center', behavior: 'smooth' }), 150);
    return () => window.clearTimeout(t);
  }, [level]);

  if (!progress || !user) return null;
  const lvl = getLevel(level);
  const parts = partsOfLevel(level);
  const done = levelDone(progress, level);
  const levelOpen = isUnlocked(progress, parts[0], user.settings);

  return (
    <div className="page path-page">
      <div className="row between wrap gap-s">
        <div>
          <h1>Peta Belajar</h1>
          <p className="muted">
            Kemajuan total {overallPct(progress)}% · bagian terbuka satu per satu. Checkpoint 🛡️ dan ujian akhir 🏆 butuh skor ≥ 70%.
          </p>
        </div>
      </div>

      <div className="level-tabs" role="tablist">
        {LEVELS.map((l) => {
          const complete = levelCompleted(progress, l.n);
          const open = isUnlocked(progress, partsOfLevel(l.n)[0], user.settings);
          return (
            <a key={l.n} role="tab" aria-selected={l.n === level} href={`#/path/${l.n}`} className={`level-tab ${l.n === level ? 'active' : ''} ${complete ? 'complete' : ''} ${open ? '' : 'locked'}`}>
              <span>{complete ? '✅' : open ? l.icon : '🔒'}</span>
              <b>{l.n}</b>
            </a>
          );
        })}
      </div>

      <section className={`level-banner lv-${level}`}>
        <div className="level-banner-icon">{lvl.icon}</div>
        <div className="level-banner-text">
          <span className="eyebrow">Level {level} dari 10</span>
          <h2>
            <Tr p={lvl.title} as="id" />
          </h2>
          <Tr p={lvl.title} as="de" className="small strong-muted" block />
          <p>
            <Tr p={lvl.goal} as="id" />
          </p>
          <div className="row gap-s center-y">
            <ProgressBar value={done} max={PARTS_PER_LEVEL} tone="yellow" />
            <b className="nowrap">
              {done}/{PARTS_PER_LEVEL}
            </b>
          </div>
          {!levelOpen && <p className="small">🔒 Selesaikan ujian akhir Level {level - 1} atau ikuti tes lompat pada checkpoint di bawah.</p>}
        </div>
      </section>

      <div className="path">
        {lvl.topics.map((topic, ti) => (
          <section key={ti} className="path-topic">
            <div className="path-topic-head">
              <span className="topic-num">{ti + 1}</span>
              <div>
                <b>
                  <Tr p={topic.title} as="de" />
                </b>
                <Tr p={topic.title} as="id" className="muted small" block />
              </div>
            </div>
            <div className="path-nodes">
              {parts.slice(ti * 5, ti * 5 + 5).map((pt) => {
                const completed = !!progress.parts[pt.id];
                const unlocked = isUnlocked(progress, pt, user.settings);
                const isCurrent = current?.id === pt.id;
                const special = pt.kind === 'checkpoint' || pt.kind === 'final';
                const offset = ZIGZAG[pt.index % ZIGZAG.length];
                const cls = ['node', `node-${pt.kind}`, completed ? 'done' : '', unlocked ? 'open' : 'locked', isCurrent ? 'current' : '', special ? 'special' : ''].join(' ');
                return (
                  <div key={pt.id} className="node-wrap" style={{ transform: `translateX(${offset}px)` }}>
                    {isCurrent && <span className="node-flag">MULAI</span>}
                    <button className={cls} onClick={() => setSelected(pt)} aria-label={`Bagian ${pt.index + 1}: ${partTitle(pt)[1]}`}>
                      <span className="node-icon">{unlocked || completed ? KIND_META[pt.kind].icon : '🔒'}</span>
                      {completed && <span className="node-check">✓</span>}
                    </button>
                    <span className="node-label">{pt.index + 1}</span>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      <div className="path-nav row between">
        {level > 1 ? (
          <a className="btn btn-secondary" href={`#/path/${level - 1}`}>
            ← Level {level - 1}
          </a>
        ) : (
          <span />
        )}
        {level < LEVELS.length && (
          <a className="btn btn-secondary" href={`#/path/${level + 1}`}>
            Level {level + 1} →
          </a>
        )}
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected ? `Bagian ${selected.index + 1} dari 50` : ''}>
        {selected && <PartSheet part={selected} onClose={() => setSelected(null)} />}
      </Modal>
    </div>
  );
}

function PartSheet({ part, onClose }: { part: Part; onClose: () => void }) {
  const { progress, user } = useApp();
  if (!progress || !user) return null;
  const meta = KIND_META[part.kind];
  const rec = progress.parts[part.id];
  const unlocked = isUnlocked(progress, part, user.settings);
  const canJump = !unlocked && (part.kind === 'checkpoint' || part.kind === 'final');
  const topic = getTopic(part.level, part.topic);
  return (
    <div className="part-sheet">
      <div className="part-sheet-head">
        <span className="part-sheet-icon">{meta.icon}</span>
        <div>
          <span className="pill">{meta.label[1]}</span>
          <h3>
            <Tr p={partTitle(part)} as="id" />
          </h3>
        </div>
      </div>
      <p>
        <Tr p={meta.desc} as="id" />
      </p>
      <p className="muted small">
        Topik: <Tr p={topic.title} as="de" /> — {topic.vocab.length} kosakata, {topic.examples.length} contoh kalimat.
      </p>
      {rec && (
        <div className="card soft small">
          ✅ Selesai · skor terbaik {Math.round(rec.best * 100)}% · {rec.attempts} percobaan · {rec.xp} XP
        </div>
      )}
      <div className="row gap-s end wrap">
        {unlocked ? (
          <button
            className="btn btn-primary btn-lg"
            onClick={() => {
              onClose();
              navigate(`/lesson/${part.id}`);
            }}
          >
            {rec ? 'Ulangi bagian ini' : 'Mulai'}
          </button>
        ) : (
          <>
            <span className="muted small">🔒 Selesaikan bagian sebelumnya untuk membuka bagian ini.</span>
            {canJump && (
              <button
                className="btn btn-yellow"
                onClick={() => {
                  onClose();
                  navigate(`/lesson/${part.id}?jump=1`);
                }}
              >
                ⚡ Tes lompat (≥ 80%)
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}

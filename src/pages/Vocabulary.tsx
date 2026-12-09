import { useMemo, useState } from 'react';
import { ALL_VOCAB, LEVELS, getTopic } from '../content/curriculum';
import { speak } from '../services/audio/audio';
import { vocabLearned } from '../services/progress/progressService';
import { useApp } from '../state/AppState';
import { Tr } from '../components/Translate';

type Filter = 'learned' | 'weak' | 'all';

export function VocabularyPage() {
  const { progress } = useApp();
  const [q, setQ] = useState('');
  const [filter, setFilter] = useState<Filter>('learned');
  const [level, setLevel] = useState(0);

  const list = useMemo(() => {
    if (!progress) return [];
    const needle = q.trim().toLowerCase();
    return ALL_VOCAB.filter((v) => {
      const st = progress.vocab[v.key];
      if (filter === 'learned' && !st?.learned) return false;
      if (filter === 'weak' && !(st?.learned && st.wrong > st.correct - 1 && st.wrong > 0)) return false;
      if (level && v.level !== level) return false;
      if (needle && !v.de.toLowerCase().includes(needle) && !v.id.toLowerCase().includes(needle)) return false;
      return true;
    });
  }, [progress, q, filter, level]);

  if (!progress) return null;
  const learned = vocabLearned(progress);

  const groups = new Map<string, typeof list>();
  list.forEach((v) => {
    const k = `${v.level}-${v.topic}`;
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k)!.push(v);
  });

  return (
    <div className="page vocab-page">
      <h1>Kosakata Saya</h1>
      <p className="muted">
        {learned} dari {ALL_VOCAB.length} kata A1 sudah dipelajari. Klik kata untuk terjemahan, 🔊 untuk mendengar.
      </p>
      <div className="vocab-tools card">
        <input className="text-input" placeholder="Cari kata Jerman atau Indonesia…" value={q} onChange={(e) => setQ(e.target.value)} />
        <div className="seg">
          {(
            [
              ['learned', 'Dipelajari'],
              ['weak', 'Perlu latihan'],
              ['all', 'Semua A1'],
            ] as [Filter, string][]
          ).map(([f, label]) => (
            <button key={f} className={`seg-btn ${filter === f ? 'on' : ''}`} onClick={() => setFilter(f)}>
              {label}
            </button>
          ))}
        </div>
        <select className="select" value={level} onChange={(e) => setLevel(Number(e.target.value))} aria-label="Filter level">
          <option value={0}>Semua level</option>
          {LEVELS.map((l) => (
            <option key={l.n} value={l.n}>
              Level {l.n}: {l.title[1]}
            </option>
          ))}
        </select>
      </div>

      {list.length === 0 ? (
        <div className="card center">
          <p className="muted">{filter === 'learned' ? 'Belum ada kata. Selesaikan bagian “Pelajari” di peta belajar untuk menambah kosakata.' : 'Tidak ada kata yang cocok.'}</p>
          {filter === 'learned' && (
            <a className="btn btn-primary" href="#/path">
              Buka peta belajar
            </a>
          )}
        </div>
      ) : (
        [...groups.entries()].map(([k, items]) => {
          const [lv, tp] = k.split('-').map(Number);
          const topic = getTopic(lv, tp);
          return (
            <section key={k} className="card vocab-group">
              <h3>
                <span className="muted small">
                  L{lv} · T{tp + 1}
                </span>{' '}
                <Tr p={topic.title} as="de" />
              </h3>
              <div className="vocab-table">
                {items.map((v) => {
                  const st = progress.vocab[v.key];
                  const strength = st ? Math.max(0, Math.min(1, (st.correct + 1) / (st.correct + st.wrong + 2))) : 0;
                  return (
                    <div key={v.key} className="vocab-row">
                      <button className="mini-audio" onClick={() => speak(v.de)} aria-label={`Dengar ${v.de}`}>
                        🔊
                      </button>
                      <Tr p={[v.de, v.id]} as="de" className="vocab-de" />
                      <span className="vocab-id">{v.id}</span>
                      {v.note && <span className="vocab-note">{v.note}</span>}
                      <span className="strength" title={st ? `benar ${st.correct} · salah ${st.wrong}` : 'belum dipelajari'}>
                        <i style={{ width: `${strength * 100}%` }} className={strength >= 0.66 ? 'hi' : strength >= 0.4 ? 'mid' : 'lo'} />
                      </span>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })
      )}
    </div>
  );
}

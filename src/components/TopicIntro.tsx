import { getLevel, getTopic } from '../content/curriculum';
import { MSG } from '../content/ui';
import { speak } from '../services/audio/audio';
import { Tr } from './Translate';

export function TopicIntro({ level, topic }: { level: number; topic: number }) {
  const t = getTopic(level, topic);
  const lvl = getLevel(level);
  return (
    <div className="topic-intro">
      <div className="intro-head">
        <span className="intro-icon">{lvl.icon}</span>
        <div>
          <div className="eyebrow">
            Level {level} · Topik {topic + 1}
          </div>
          <h2>
            <Tr p={t.title} as="de" />
          </h2>
          <Tr p={t.title} as="id" className="muted" block />
        </div>
      </div>

      <div className="tip-line">
        👆 <Tr p={MSG.tapToTranslate} as="id" />
      </div>

      <section className="intro-block">
        <h3>💡 Penjelasan</h3>
        <ul className="explain-list">
          {t.explain.map((p, i) => (
            <li key={i}>
              <Tr p={p} as="id" />
            </li>
          ))}
        </ul>
        {t.table && (
          <div className="table-wrap">
            <table className="grammar-table">
              <thead>
                <tr>
                  {t.table.head.map((h, i) => (
                    <th key={i}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {t.table.rows.map((row, r) => (
                  <tr key={r}>
                    {row.map((cell, c) => (
                      <td key={c}>
                        {cell && (t.table!.speak ? t.table!.speak.includes(c) : true) ? (
                          <button type="button" className="cell-speak" onClick={() => speak(cell.replace(/\(.*?\)/g, ''))} lang="de">
                            {cell}
                          </button>
                        ) : (
                          cell
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="intro-block">
        <h3>📚 Kosakata</h3>
        <div className="vocab-grid">
          {t.vocab.map(([de, id, note], i) => (
            <div key={i} className="vocab-card">
              <button type="button" className="mini-audio" onClick={() => speak(de)} aria-label={`Dengar ${de}`}>
                🔊
              </button>
              <div className="vocab-text">
                <Tr p={[de, id]} as="de" className="vocab-de" />
                <Tr p={[de, id]} as="id" className="vocab-id" />
                {note && <div className="vocab-note">{note}</div>}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="intro-block">
        <h3>💬 Contoh kalimat</h3>
        <div className="example-list">
          {t.examples.map(([de, id], i) => (
            <div key={i} className="example-row">
              <button type="button" className="mini-audio" onClick={() => speak(de)} aria-label="Dengar contoh">
                🔊
              </button>
              <div>
                <Tr p={[de, id]} as="de" className="ex-de" block />
                <Tr p={[de, id]} as="id" className="ex-id" block />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

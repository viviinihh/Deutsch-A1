import { useCallback, useEffect, useRef, useState } from 'react';
import { checkTyped, evaluateWriting, speechSimilarity } from '../../engine/check';
import type { ListenEx, ReadingEx, SpeakEx, WriteEx } from '../../engine/types';
import { MSG } from '../../content/ui';
import { listenGerman, recognitionSupported } from '../../services/audio/speech';
import { Tr } from '../Translate';
import { AccentKeys, AudioButton, OptionGrid, useAutoFocus, type ExProps } from './common';

/** 6. Mendengarkan — pilih yang didengar, pilih artinya, atau tulis yang didengar (dikte). */
export function Listening({ ex, locked, onPending }: ExProps<ListenEx>) {
  const [sel, setSel] = useState<number | null>(null);
  const [val, setVal] = useState('');
  const ref = useAutoFocus<HTMLInputElement>(ex.uid);

  const choose = useCallback(
    (i: number) => {
      setSel(i);
      const ans = ex.answer as number;
      onPending({ correct: i === ans, score: i === ans ? 1 : 0, costsHeart: true, given: ex.options![i], expected: ex.audio, expectedId: ex.audioId });
    },
    [ex, onPending],
  );

  const type = (v: string) => {
    setVal(v);
    if (!v.trim()) return onPending(null);
    const r = checkTyped(v, ex.answer as string[], true);
    onPending({ correct: r.ok, score: r.ok ? 1 : 0, costsHeart: true, given: v, expected: ex.audio, expectedId: ex.audioId, note: r.note });
  };

  return (
    <div className="ex ex-listen">
      <div className="prompt-card listen-card">
        <AudioButton text={ex.audio} auto big />
        {locked && <Tr p={[ex.audio, ex.audioId]} as="de" className="prompt-sub reveal" />}
      </div>
      {ex.mode === 'type' ? (
        <>
          <div className="answer-field">
            <span className="lang-tag">✍️</span>
            <input
              ref={ref}
              className="text-input"
              value={val}
              onChange={(e) => type(e.target.value)}
              disabled={locked}
              placeholder="Tulis yang kamu dengar…"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              lang="de"
            />
          </div>
          <AccentKeys inputRef={ref} onChange={type} disabled={locked} />
        </>
      ) : (
        <OptionGrid options={ex.options!} lang={ex.mode === 'meaning' ? 'id' : 'de'} selected={sel} onSelect={choose} locked={locked} answer={ex.answer as number} />
      )}
    </div>
  );
}

/** 7. Membaca — baca teks pendek, lalu tentukan benar/salah. */
export function Reading({ ex, locked, onPending }: ExProps<ReadingEx>) {
  const [answers, setAnswers] = useState<(boolean | null)[]>(() => ex.statements.map(() => null));
  const set = (i: number, v: boolean) => {
    if (locked) return;
    const next = answers.slice();
    next[i] = v;
    setAnswers(next);
    if (next.some((a) => a === null)) return onPending(null);
    const right = next.filter((a, j) => a === ex.statements[j][2]).length;
    onPending({
      correct: right === ex.statements.length,
      score: right / ex.statements.length,
      costsHeart: true,
      given: `${right}/${ex.statements.length} benar`,
    });
  };
  return (
    <div className="ex ex-reading">
      <article className="reading-card">
        <h3>
          <Tr p={ex.title} as="de" hint />
        </h3>
        {ex.lines.map((l, i) => (
          <p key={i}>
            <Tr p={l} as="de" hint />
          </p>
        ))}
      </article>
      <div className="statements">
        {ex.statements.map(([de, id, truth], i) => {
          const a = answers[i];
          const state = locked ? (a === truth ? 'ok' : 'bad') : '';
          return (
            <div key={i} className={`statement ${state}`}>
              <Tr p={[de, id]} as="de" hint className="statement-text" />
              <div className="rf-btns">
                <button type="button" className={`rf ${a === true ? 'on' : ''} ${locked && truth ? 'truth' : ''}`} onClick={() => set(i, true)} disabled={locked}>
                  Richtig <small>(benar)</small>
                </button>
                <button type="button" className={`rf ${a === false ? 'on' : ''} ${locked && !truth ? 'truth' : ''}`} onClick={() => set(i, false)} disabled={locked}>
                  Falsch <small>(salah)</small>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** 9. Berbicara — ucapkan kalimat; dinilai dengan pengenalan suara jika tersedia. */
export function Speaking({ ex, locked, onPending }: ExProps<SpeakEx>) {
  const supported = recognitionSupported();
  const [state, setState] = useState<'idle' | 'listening' | 'heard' | 'error'>('idle');
  const [heard, setHeard] = useState('');
  const [sim, setSim] = useState(0);
  const [tries, setTries] = useState(0);
  const stopRef = useRef<(() => void) | null>(null);

  useEffect(() => () => stopRef.current?.(), []);

  const start = () => {
    setState('listening');
    const h = listenGerman();
    stopRef.current = h.stop;
    h.promise
      .then((alts) => {
        const best = alts.reduce((acc, a) => {
          const s = speechSimilarity(ex.text[0], a);
          return s > acc.s ? { a, s } : acc;
        }, { a: alts[0] ?? '', s: 0 });
        setHeard(best.a);
        setSim(best.s);
        setTries((t) => t + 1);
        setState('heard');
        if (best.s >= 0.7) onPending({ correct: true, score: 1, costsHeart: false, given: best.a, expected: ex.text[0], expectedId: ex.text[1] });
        else onPending(null);
      })
      .catch((err: Error) => {
        setState('error');
        setHeard(err.message === 'not-allowed' ? 'Izin mikrofon ditolak.' : err.message === 'no-speech' ? 'Tidak ada suara terdengar.' : 'Mikrofon tidak tersedia.');
        setTries((t) => t + 1);
      });
  };

  const selfOk = () => onPending({ correct: true, score: 1, costsHeart: false, given: '(dinilai sendiri)', expected: ex.text[0], expectedId: ex.text[1] });
  const giveUp = () => onPending({ correct: false, score: 0, costsHeart: false, given: heard || '(dilewati)', expected: ex.text[0], expectedId: ex.text[1] });

  return (
    <div className="ex ex-speak">
      <div className="prompt-card">
        <AudioButton text={ex.text[0]} />
        <Tr p={ex.text} as="de" className="prompt-text" />
      </div>
      {supported ? (
        <div className="speak-zone">
          <button type="button" className={`mic-btn ${state === 'listening' ? 'live' : ''}`} onClick={state === 'listening' ? () => stopRef.current?.() : start} disabled={locked}>
            {state === 'listening' ? '⏹️' : '🎤'}
          </button>
          <div className="speak-status">
            {state === 'idle' && <span className="muted">Ketuk mikrofon, lalu ucapkan kalimat di atas.</span>}
            {state === 'listening' && <span className="pulse-text">Mendengarkan… silakan bicara</span>}
            {state === 'heard' && (
              <>
                <div>
                  Terdengar: <b lang="de">“{heard || '…'}”</b>
                </div>
                <div className={sim >= 0.7 ? 'ok-text' : 'bad-text'}>
                  Kecocokan {Math.round(sim * 100)}% {sim >= 0.7 ? '✓ Bagus!' : '— coba lagi'}
                </div>
              </>
            )}
            {state === 'error' && <span className="bad-text">{heard}</span>}
          </div>
          {!locked && (tries >= 2 || state === 'error') && (
            <div className="row gap-s wrap center">
              <button type="button" className="btn btn-ghost btn-sm" onClick={selfOk}>
                Saya sudah mengucapkannya dengan benar
              </button>
              <button type="button" className="btn btn-ghost btn-sm" onClick={giveUp}>
                Lewati
              </button>
            </div>
          )}
          <Tr p={MSG.speakTip} as="id" className="muted small" block />
        </div>
      ) : (
        <div className="speak-zone">
          <Tr p={MSG.speakUnsupported} as="id" className="muted" block />
          <div className="row gap-s wrap center">
            <button type="button" className="btn btn-secondary" onClick={selfOk} disabled={locked}>
              ✅ Sudah saya ucapkan
            </button>
            <button type="button" className="btn btn-ghost" onClick={giveUp} disabled={locked}>
              Lewati
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/** 10. Menulis — jawaban singkat, dinilai dengan kata kunci + contoh jawaban. */
export function Writing({ ex, locked, onPending }: ExProps<WriteEx>) {
  const [val, setVal] = useState('');
  const ref = useRef<HTMLTextAreaElement>(null);
  const update = (v: string) => {
    setVal(v);
    if (!v.trim()) return onPending(null);
    const ev = evaluateWriting(v, ex.keys, ex.min);
    const ok = ev.coverage >= 0.5 && ev.enoughWords;
    onPending({
      correct: ok,
      score: ev.enoughWords ? ev.coverage : ev.coverage * 0.5,
      costsHeart: false,
      given: v,
      expected: ex.model[0],
      expectedId: ex.model[1],
      note: ev.missing.length
        ? [`Benutze auch: ${ev.missing.join(', ')}`, `Coba gunakan juga: ${ev.missing.join(', ')}`]
        : ev.enoughWords
          ? undefined
          : [`Schreib mindestens ${ex.min} Wörter.`, `Tulis minimal ${ex.min} kata.`],
    });
  };
  const words = val.trim() ? val.trim().split(/\s+/).length : 0;
  return (
    <div className="ex ex-write">
      <div className="prompt-card">
        <span className="lang-tag">📝</span>
        <Tr p={ex.prompt} as="id" className="prompt-text" />
      </div>
      <textarea
        ref={ref}
        className="text-area"
        value={val}
        onChange={(e) => update(e.target.value)}
        disabled={locked}
        rows={4}
        placeholder="Schreib hier… (tulis di sini)"
        lang="de"
        spellCheck={false}
      />
      <div className="row between wrap gap-s">
        <AccentKeys inputRef={ref} onChange={update} disabled={locked} />
        <span className={`muted small ${words >= ex.min ? 'ok-text' : ''}`}>
          {words}/{ex.min}+ kata
        </span>
      </div>
      <Tr p={MSG.writingTip} as="id" className="muted small" block />
    </div>
  );
}

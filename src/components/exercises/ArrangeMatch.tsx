import { useEffect, useMemo, useState } from 'react';
import { fold, normalize, sentencePunct } from '../../engine/check';
import { shuffle, makeRng } from '../../engine/random';
import type { ArrangeEx, MatchEx } from '../../engine/types';
import { speak } from '../../services/audio/audio';
import { Tr } from '../Translate';
import { AudioButton, type ExProps } from './common';

/** 3. Menyusun kata — ketuk kata untuk membentuk kalimat Jerman. */
export function Arrange({ ex, locked, onPending }: ExProps<ArrangeEx>) {
  const [picked, setPicked] = useState<number[]>([]);
  const update = (next: number[]) => {
    setPicked(next);
    if (!next.length) return onPending(null);
    const given = next.map((i) => ex.tiles[i]).join(' ');
    const ok = fold(normalize(given)) === fold(normalize(ex.target));
    onPending({
      correct: ok,
      score: ok ? 1 : 0,
      costsHeart: true,
      given,
      expected: ex.target + sentencePunct(ex.audio ?? ex.source?.[0] ?? '.'),
      expectedId: ex.targetId,
    });
  };
  const add = (i: number) => {
    if (locked || picked.includes(i)) return;
    speak(ex.tiles[i]);
    update([...picked, i]);
  };
  const remove = (pos: number) => {
    if (locked) return;
    update(picked.filter((_, p) => p !== pos));
  };
  return (
    <div className="ex ex-arrange">
      <div className="prompt-card">
        {ex.audio ? (
          <AudioButton text={ex.audio} auto big />
        ) : (
          <>
            <span className="lang-tag">🇮🇩</span>
            {ex.source && <Tr p={ex.source} as="id" hint className="prompt-text" />}
          </>
        )}
      </div>
      <div className={`answer-line ${picked.length ? '' : 'empty'}`} aria-label="Jawaban">
        {picked.map((ti, pos) => (
          <button key={`${ti}-${pos}`} type="button" className="tile placed" onClick={() => remove(pos)} disabled={locked} lang="de">
            {ex.tiles[ti]}
          </button>
        ))}
        {!picked.length && <span className="muted small">Ketuk kata di bawah untuk menyusun kalimat</span>}
      </div>
      <div className="tile-bank">
        {ex.tiles.map((t, i) => (
          <button key={i} type="button" className={`tile ${picked.includes(i) ? 'used' : ''}`} onClick={() => add(i)} disabled={locked || picked.includes(i)} lang="de">
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}

/** 4. Mencocokkan kosakata — pasangkan kata Jerman dengan artinya. */
export function Matching({ ex, locked, onSubmit }: ExProps<MatchEx>) {
  const right = useMemo(() => shuffle(ex.pairs.map((p, i) => ({ id: p[1], i })), makeRng(ex.uid)), [ex]);
  const [selL, setSelL] = useState<number | null>(null);
  const [selR, setSelR] = useState<number | null>(null);
  const [done, setDone] = useState<Set<number>>(new Set());
  const [wrong, setWrong] = useState<{ l: number; r: number } | null>(null);
  const [mistakes, setMistakes] = useState(0);

  useEffect(() => {
    if (selL === null || selR === null) return;
    if (selL === selR) {
      const next = new Set(done);
      next.add(selL);
      setDone(next);
      setSelL(null);
      setSelR(null);
      if (next.size === ex.pairs.length) {
        const total = ex.pairs.length;
        window.setTimeout(
          () =>
            onSubmit({
              correct: mistakes === 0,
              score: total / (total + mistakes),
              costsHeart: false,
              given: mistakes ? `${mistakes} kali salah pasang` : undefined,
            }),
          300,
        );
      }
    } else {
      setWrong({ l: selL, r: selR });
      setMistakes((m) => m + 1);
      const t = window.setTimeout(() => {
        setWrong(null);
        setSelL(null);
        setSelR(null);
      }, 550);
      return () => window.clearTimeout(t);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selL, selR]);

  return (
    <div className="ex ex-match">
      <div className="match-grid">
        <div className="match-col">
          {ex.pairs.map(([de], i) => (
            <button
              key={i}
              type="button"
              lang="de"
              className={`match-item ${selL === i ? 'selected' : ''} ${done.has(i) ? 'done' : ''} ${wrong?.l === i ? 'wrong' : ''}`}
              disabled={locked || done.has(i)}
              onClick={() => {
                speak(de);
                setSelL(i);
              }}
            >
              {de}
            </button>
          ))}
        </div>
        <div className="match-col">
          {right.map(({ id, i }) => (
            <button
              key={i}
              type="button"
              lang="id"
              className={`match-item ${selR === i ? 'selected' : ''} ${done.has(i) ? 'done' : ''} ${wrong?.r === i ? 'wrong' : ''}`}
              disabled={locked || done.has(i)}
              onClick={() => setSelR(i)}
            >
              {id}
            </button>
          ))}
        </div>
      </div>
      <div className="muted small center">
        {done.size}/{ex.pairs.length} pasangan · salah pasang: {mistakes}
      </div>
    </div>
  );
}

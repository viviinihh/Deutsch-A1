import { useState } from 'react';
import { checkTyped } from '../../engine/check';
import type { FillEx, TranslateEx } from '../../engine/types';
import { Tr } from '../Translate';
import { AccentKeys, useAutoFocus, type ExProps } from './common';

/** 2. Isian — ketik kata yang hilang. */
export function FillBlank({ ex, locked, onPending }: ExProps<FillEx>) {
  const [val, setVal] = useState('');
  const ref = useAutoFocus<HTMLInputElement>(ex.uid);
  const update = (v: string) => {
    setVal(v);
    if (!v.trim()) return onPending(null);
    const r = checkTyped(v, ex.answers, false);
    onPending({
      correct: r.ok,
      score: r.ok ? 1 : 0,
      costsHeart: true,
      given: v,
      expected: ex.sentence[0].replace('___', ex.answers[0]),
      expectedId: ex.sentence[1],
      note: r.note,
    });
  };
  const [before, after] = ex.sentence[0].split('___');
  return (
    <div className="ex ex-fill">
      <div className="prompt-card">
        <div className="sentence-blank" lang="de">
          {before}
          <input
            ref={ref}
            className="blank-input"
            value={val}
            onChange={(e) => update(e.target.value)}
            disabled={locked}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            aria-label="Kata yang hilang"
            size={Math.max(6, ex.answers[0].length + 2)}
          />
          {after}
        </div>
        <Tr p={ex.sentence} as="id" className="prompt-sub" />
      </div>
      <AccentKeys inputRef={ref} onChange={update} disabled={locked} />
    </div>
  );
}

/** 5. Terjemahan — ketik terjemahan dalam bahasa Jerman. */
export function Translate({ ex, locked, onPending }: ExProps<TranslateEx>) {
  const [val, setVal] = useState('');
  const ref = useAutoFocus<HTMLInputElement>(ex.uid);
  const update = (v: string) => {
    setVal(v);
    if (!v.trim()) return onPending(null);
    const r = checkTyped(v, ex.answers, ex.allowTypo);
    onPending({
      correct: r.ok,
      score: r.ok ? 1 : 0,
      costsHeart: true,
      given: v,
      expected: ex.answers[0],
      expectedId: ex.source[1],
      note: r.note,
    });
  };
  return (
    <div className="ex ex-translate">
      <div className="prompt-card">
        <span className="lang-tag">🇮🇩</span>
        <Tr p={ex.source} as={ex.from} hint className="prompt-text" />
      </div>
      <div className="answer-field">
        <span className="lang-tag">🇩🇪</span>
        <input
          ref={ref}
          className="text-input"
          value={val}
          onChange={(e) => update(e.target.value)}
          disabled={locked}
          placeholder="Tulis dalam bahasa Jerman…"
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          lang="de"
        />
      </div>
      <AccentKeys inputRef={ref} onChange={update} disabled={locked} />
    </div>
  );
}

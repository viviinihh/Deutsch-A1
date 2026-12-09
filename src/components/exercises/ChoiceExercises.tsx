import { useCallback, useState } from 'react';
import type { CompleteEx, MCEx } from '../../engine/types';
import { Tr } from '../Translate';
import { AudioButton, OptionGrid, type ExProps } from './common';

/** 1. Pilihan ganda — arti kata, terjemahan kalimat, atau soal tata bahasa. */
export function MultipleChoice({ ex, locked, onPending }: ExProps<MCEx>) {
  const [sel, setSel] = useState<number | null>(null);
  const choose = useCallback(
    (i: number) => {
      setSel(i);
      onPending({
        correct: i === ex.answer,
        score: i === ex.answer ? 1 : 0,
        costsHeart: true,
        given: ex.options[i],
        expected: ex.options[ex.answer],
      });
    },
    [ex, onPending],
  );
  const isWord = ex.prompt[0].split(' ').length <= 4 && ex.skill === 'vocab';
  return (
    <div className="ex ex-mc">
      <div className={`prompt-card ${isWord ? 'prompt-word' : ''}`}>
        {ex.promptLang === 'de' && <AudioButton text={ex.prompt[0]} auto={isWord} />}
        <Tr p={ex.prompt} as={ex.promptLang} hint className="prompt-text" />
      </div>
      <OptionGrid options={ex.options} lang={ex.optionsLang} selected={sel} onSelect={choose} locked={locked} answer={ex.answer} speakOptions={ex.optionsLang === 'de'} />
    </div>
  );
}

/** 8. Melengkapi kalimat — pilih kata yang tepat untuk bagian kosong. */
export function SentenceCompletion({ ex, locked, onPending }: ExProps<CompleteEx>) {
  const [sel, setSel] = useState<number | null>(null);
  const choose = useCallback(
    (i: number) => {
      setSel(i);
      const full = ex.sentence[0].replace('___', ex.options[ex.answer]);
      onPending({
        correct: i === ex.answer,
        score: i === ex.answer ? 1 : 0,
        costsHeart: true,
        given: ex.options[i],
        expected: full,
        expectedId: ex.sentence[1],
      });
    },
    [ex, onPending],
  );
  const [before, after] = ex.sentence[0].split('___');
  const filled = sel !== null ? ex.options[sel] : null;
  return (
    <div className="ex ex-complete">
      <div className="prompt-card">
        <div className="sentence-blank" lang="de">
          {before}
          <span className={`blank-slot ${filled ? 'filled' : ''} ${locked ? (sel === ex.answer ? 'ok' : 'bad') : ''}`}>{filled ?? '     '}</span>
          {after}
        </div>
        <Tr p={ex.sentence} as="id" className="prompt-sub" />
      </div>
      <OptionGrid options={ex.options} lang="de" selected={sel} onSelect={choose} locked={locked} answer={ex.answer} />
    </div>
  );
}

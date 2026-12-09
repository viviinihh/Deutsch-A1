import { useEffect, useRef, useState, type RefObject } from 'react';
import type { Lang } from '../../content/types';
import type { AnswerResult } from '../../engine/types';
import { speak, ttsSupported } from '../../services/audio/audio';

export interface ExProps<E> {
  ex: E;
  locked: boolean;
  result: AnswerResult | null;
  /** jawaban kandidat (null = belum siap diperiksa) */
  onPending: (r: AnswerResult | null) => void;
  /** untuk soal yang selesai sendiri (mis. mencocokkan) */
  onSubmit: (r: AnswerResult) => void;
}

export function AudioButton({ text, auto = false, big = false }: { text: string; auto?: boolean; big?: boolean }) {
  const [playing, setPlaying] = useState(false);
  const play = (slow = false) => {
    setPlaying(true);
    const ok = speak(text, { slow, onEnd: () => setPlaying(false) });
    if (!ok) setPlaying(false);
    window.setTimeout(() => setPlaying(false), 8000);
  };
  useEffect(() => {
    if (!auto) return;
    const t = window.setTimeout(() => play(false), 250);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, auto]);
  return (
    <div className={`audio-btns ${big ? 'big' : ''}`}>
      <button type="button" className={`audio-btn ${playing ? 'playing' : ''}`} onClick={() => play(false)} aria-label="Putar audio">
        🔊
      </button>
      <button type="button" className="audio-btn slow" onClick={() => play(true)} aria-label="Putar pelan">
        🐢
      </button>
      {!ttsSupported() && <span className="muted small">Audio tidak didukung browser ini.</span>}
    </div>
  );
}

export function OptionGrid({
  options,
  lang,
  selected,
  onSelect,
  locked,
  answer,
  speakOptions = false,
}: {
  options: string[];
  lang: Lang;
  selected: number | null;
  onSelect: (i: number) => void;
  locked: boolean;
  answer: number;
  speakOptions?: boolean;
}) {
  useEffect(() => {
    if (locked) return;
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement).tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      const n = Number(e.key);
      if (n >= 1 && n <= options.length) {
        onSelect(n - 1);
        if (speakOptions && lang === 'de') speak(options[n - 1]);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [locked, options, onSelect, speakOptions, lang]);

  return (
    <div className={`options ${options.some((o) => o.length > 28) ? 'options-wide' : ''}`}>
      {options.map((o, i) => {
        let cls = 'option';
        if (selected === i) cls += ' selected';
        if (locked && i === answer) cls += ' correct';
        if (locked && selected === i && i !== answer) cls += ' wrong';
        return (
          <button
            key={i}
            type="button"
            className={cls}
            disabled={locked}
            lang={lang}
            onClick={() => {
              onSelect(i);
              if (speakOptions && lang === 'de') speak(o);
            }}
          >
            <span className="option-key">{i + 1}</span>
            <span className="option-text">{o}</span>
          </button>
        );
      })}
    </div>
  );
}

const ACCENTS = ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'];

export function AccentKeys({ inputRef, onChange, disabled }: { inputRef: RefObject<HTMLInputElement | HTMLTextAreaElement | null>; onChange: (v: string) => void; disabled?: boolean }) {
  const insert = (ch: string) => {
    const el = inputRef.current;
    if (!el) return;
    const start = el.selectionStart ?? el.value.length;
    const end = el.selectionEnd ?? el.value.length;
    const next = el.value.slice(0, start) + ch + el.value.slice(end);
    onChange(next);
    window.requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + ch.length, start + ch.length);
    });
  };
  return (
    <div className="accent-keys" aria-label="Huruf khusus Jerman">
      {ACCENTS.map((a) => (
        <button key={a} type="button" className="accent-key" onMouseDown={(e) => e.preventDefault()} onClick={() => insert(a)} disabled={disabled}>
          {a}
        </button>
      ))}
    </div>
  );
}

export function useAutoFocus<T extends HTMLElement>(dep: unknown) {
  const ref = useRef<T>(null);
  useEffect(() => {
    // Hindari keyboard muncul otomatis di HP
    if (window.matchMedia('(pointer: fine)').matches) ref.current?.focus();
  }, [dep]);
  return ref;
}

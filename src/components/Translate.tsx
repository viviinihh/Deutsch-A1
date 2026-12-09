/**
 * Klik-per-kata.
 * <Tr p={[de, id]} as="de" /> menampilkan kalimat Jerman; setiap kata bisa diklik → arti Indonesianya.
 * <Tr p={[de, id]} as="id" /> menampilkan kalimat Indonesia; setiap kata bisa diklik → padanan Jermannya.
 * Popover menampilkan arti kata, bentuk dasar, frasa / kata kerja terpisah, audio,
 * navigasi ke kata sebelum/berikutnya, dan (opsional) arti seluruh kalimat.
 * Di dalam soal, <HintScope> mencatat bila kata dibuka sebelum menjawab (XP setengah).
 * Saat ujian, <HintScope disabled> mematikan terjemahan.
 */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import type { Lang, Pair } from '../content/types';
import { explainWord, tokenize, type WordInfo } from '../engine/lexicon';
import { speak } from '../services/audio/audio';

interface PopState {
  pair: Pair;
  as: Lang;
  /** elemen kalimat (berisi span kata ber-data-i) */
  root: HTMLElement;
  index: number;
  count: number;
}

interface TranslateApi {
  open(pair: Pair, as: Lang, root: HTMLElement, index: number, count: number): void;
  close(): void;
}

const TranslateCtx = createContext<TranslateApi | null>(null);

interface HintScopeValue {
  disabled?: boolean;
  onReveal?: () => void;
}
const HintCtx = createContext<HintScopeValue>({});

export function HintScope({ children, disabled, onReveal }: HintScopeValue & { children: ReactNode }) {
  return <HintCtx.Provider value={{ disabled, onReveal }}>{children}</HintCtx.Provider>;
}

function wordEl(root: HTMLElement, i: number) {
  return root.querySelector<HTMLElement>(`[data-i="${i}"]`);
}

function clearMarks(root: HTMLElement | undefined) {
  root?.querySelectorAll('[data-on],[data-rel]').forEach((n) => {
    n.removeAttribute('data-on');
    n.removeAttribute('data-rel');
  });
}

/** kata-kata (indeks) yang termasuk frasa / kata kerja terpisah, untuk disorot */
function relatedIndexes(text: string, info: WordInfo, index: number): number[] {
  const out = new Set<number>();
  const words = tokenize(text).filter((t) => t.w).map((t) => t.t);
  if (info.phrase) {
    const ph = info.phrase.text.split(' ');
    for (let s = Math.max(0, index - ph.length + 1); s <= index; s++) {
      if (words.slice(s, s + ph.length).join(' ') === info.phrase.text) for (let k = s; k < s + ph.length; k++) out.add(k);
    }
  }
  if (info.sep) {
    const [a, b] = info.sep.text.split(' … ');
    const other = words[index] === a ? b : a;
    const dir = words[index] === a ? 1 : -1;
    for (let k = index + dir; k >= 0 && k < words.length; k += dir) {
      if (words[k] === other) {
        out.add(k);
        break;
      }
    }
  }
  out.delete(index);
  return [...out];
}

const firstGerman = (s: string) => s.replace(/\([^)]*\)/g, '').split(/[;,/]/)[0].trim();

export function TranslateProvider({ children }: { children: ReactNode }) {
  const [pop, setPop] = useState<PopState | null>(null);
  const [pos, setPos] = useState<{ top: number; left: number; above: boolean; arrow: number } | null>(null);
  const [showSentence, setShowSentence] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const popRef = useRef<PopState | null>(null);

  const text = pop ? (pop.as === 'de' ? pop.pair[0] : pop.pair[1]) : '';
  const info = useMemo(() => (pop ? explainWord(text, pop.as, pop.index) : null), [pop, text]);

  const close = useCallback(() => {
    clearMarks(popRef.current?.root);
    popRef.current = null;
    setPop(null);
  }, []);

  const open = useCallback((pair: Pair, as: Lang, root: HTMLElement, index: number, count: number) => {
    const cur = popRef.current;
    if (cur && cur.root === root && cur.index === index) {
      close();
      return;
    }
    if (cur && cur.root !== root) clearMarks(cur.root);
    if (!cur || cur.root !== root) setShowSentence(false);
    const next = { pair, as, root, index, count };
    popRef.current = next;
    setPop(next);
  }, [close]);

  const go = useCallback((delta: number) => {
    const cur = popRef.current;
    if (!cur) return;
    const index = Math.min(Math.max(cur.index + delta, 0), cur.count - 1);
    if (index === cur.index) return;
    const next = { ...cur, index };
    popRef.current = next;
    setPop(next);
  }, []);

  // sorot kata aktif + kata yang berkaitan (frasa / kata kerja terpisah)
  useEffect(() => {
    if (!pop || !info) return;
    clearMarks(pop.root);
    wordEl(pop.root, pop.index)?.setAttribute('data-on', 'true');
    relatedIndexes(text, info, pop.index).forEach((k) => wordEl(pop.root, k)?.setAttribute('data-rel', 'true'));
  }, [pop, info, text]);

  useLayoutEffect(() => {
    if (!pop) {
      setPos(null);
      return;
    }
    const update = () => {
      const el = wordEl(pop.root, pop.index);
      if (!pop.root.isConnected || !el) {
        close();
        return;
      }
      const rects = Array.from(el.getClientRects()).filter((r) => r.width > 0);
      const r = rects[0] ?? el.getBoundingClientRect();
      const bw = boxRef.current?.offsetWidth ?? 300;
      const bh = boxRef.current?.offsetHeight ?? 150;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const anchorX = r.left + r.width / 2;
      const left = Math.min(Math.max(8, anchorX - bw / 2), vw - bw - 8);
      let top = r.bottom + 10;
      let above = false;
      if (top + bh > vh - 8 && r.top - bh - 10 > 8) {
        top = r.top - bh - 10;
        above = true;
      }
      setPos({ top, left, above, arrow: Math.min(Math.max(16, anchorX - left), bw - 16) });
    };
    update();
    const raf = window.requestAnimationFrame(update);
    window.addEventListener('scroll', update, true);
    window.addEventListener('resize', update);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('scroll', update, true);
      window.removeEventListener('resize', update);
    };
  }, [pop, close, showSentence, info]);

  useEffect(() => {
    if (!pop) return;
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (boxRef.current?.contains(t) || pop.root.contains(t)) return;
      close();
    };
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') close();
      const tag = (e.target as HTMLElement).tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        go(1);
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        go(-1);
      }
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [pop, close, go]);

  const fromDe = info?.from === 'de';
  const speakText = info?.speak;
  const phraseSpeak = info && fromDe ? (info.sep ? info.sep.head : info.phrase?.text) : info?.phrase ? firstGerman(info.phrase.senses[0] ?? '') : undefined;
  const missing = info?.kind === 'missing';
  const other = pop ? (pop.as === 'de' ? pop.pair[1] : pop.pair[0]) : '';

  return (
    <TranslateCtx.Provider value={{ open, close }}>
      {children}
      {pop &&
        info &&
        createPortal(
          <div
            ref={boxRef}
            className={`tr-pop ${pos?.above ? 'above' : ''}`}
            role="dialog"
            aria-label="Arti kata"
            style={{ top: pos?.top ?? -9999, left: pos?.left ?? -9999, ['--arrow' as string]: `${pos?.arrow ?? 20}px` }}
          >
            <div className="tr-pop-head">
              <span className="tr-pop-lang">
                {info.from === 'id' ? '🇮🇩 Indonesia → 🇩🇪 Jerman' : info.from === 'de' ? '🇩🇪 Jerman → 🇮🇩 Indonesia' : 'Arti kata'}
              </span>
              <button className="tr-pop-x" onClick={close} aria-label="Tutup">
                ×
              </button>
            </div>

            <div className="tr-word" lang={fromDe ? 'de' : 'id'}>
              {info.word}
            </div>

            {missing ? (
              <p className="tr-missing">Kata ini belum ada di kamus.</p>
            ) : (
              <ul className="tr-senses">
                {info.entries.slice(0, 3).map((e, k) => (
                  <li key={k}>
                    {(e.head.toLowerCase() !== info.word.toLowerCase() || e.note) && (
                      <div className="tr-head">
                        <b lang={fromDe ? 'de' : 'id'}>{e.head}</b>
                        {e.note && <span className="tr-note"> · {e.note}</span>}
                      </div>
                    )}
                    <div className="tr-mean" lang={fromDe ? 'id' : 'de'}>
                      {e.senses.join('; ')}
                    </div>
                    {e.plural && (
                      <div className="tr-note" lang="de">
                        jamak: {e.plural}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            )}

            {(info.phrase || info.sep) && (
              <div className="tr-phrase">
                <div className="tr-phrase-label">{info.sep ? 'Kata kerja terpisah' : 'Frasa'}</div>
                <div>
                  <b lang={fromDe ? 'de' : 'id'}>{info.sep ? `${info.sep.text} → ${info.sep.head}` : info.phrase!.text}</b>
                </div>
                <div lang={fromDe ? 'id' : 'de'}>{(info.sep ?? info.phrase)!.senses.join('; ')}</div>
              </div>
            )}

            <div className="tr-pop-actions">
              {speakText && (
                <>
                  <button className="chip-btn" onClick={() => speak(speakText)} aria-label={`Dengar ${speakText}`}>
                    🔊 {fromDe ? 'Dengar' : speakText.length > 18 ? 'Jerman' : speakText}
                  </button>
                  <button className="chip-btn" onClick={() => speak(speakText, { slow: true })} aria-label="Dengar pelan">
                    🐢
                  </button>
                </>
              )}
              {phraseSpeak && phraseSpeak !== speakText && (
                <button className="chip-btn" onClick={() => speak(phraseSpeak)} aria-label={`Dengar ${phraseSpeak}`}>
                  🔊 {info.sep ? 'Kata kerja' : 'Frasa'}
                </button>
              )}
              <span className="tr-nav">
                <button className="chip-btn" onClick={() => go(-1)} disabled={pop.index === 0} aria-label="Kata sebelumnya">
                  ‹
                </button>
                <button className="chip-btn" onClick={() => go(1)} disabled={pop.index >= pop.count - 1} aria-label="Kata berikutnya">
                  ›
                </button>
              </span>
            </div>

            <button className="tr-sentence-toggle" onClick={() => setShowSentence((v) => !v)} aria-expanded={showSentence || missing}>
              {showSentence || missing ? '▾' : '▸'} Arti seluruh kalimat
            </button>
            {(showSentence || missing) && (
              <div className="tr-sentence" lang={pop.as === 'de' ? 'id' : 'de'}>
                {other}
              </div>
            )}
          </div>,
          document.body,
        )}
    </TranslateCtx.Provider>
  );
}

interface TrProps {
  p: Pair;
  /** bahasa yang ditampilkan */
  as?: Lang;
  /** true jika membuka arti kata ini membantu menjawab soal */
  hint?: boolean;
  className?: string;
  block?: boolean;
}

export function Tr({ p, as = 'id', hint = false, className = '', block = false }: TrProps) {
  const api = useContext(TranslateCtx);
  const scope = useContext(HintCtx);
  const text = as === 'de' ? p[0] : p[1];
  const plain = !api || scope.disabled || !p[0] || !p[1] || p[0].trim() === p[1].trim();
  const toks = useMemo(() => (plain ? [] : tokenize(text)), [plain, text]);
  const count = toks.filter((t) => t.w).length;

  if (plain || !count) {
    return block ? (
      <div className={className} lang={as}>
        {text}
      </div>
    ) : (
      <span className={className} lang={as}>
        {text}
      </span>
    );
  }

  const trigger = (root: HTMLElement, index: number) => {
    api!.open(p, as, root, index, count);
    if (hint) scope.onReveal?.();
  };
  const onClick = (e: MouseEvent<HTMLElement>) => {
    const w = (e.target as HTMLElement).closest<HTMLElement>('[data-i]');
    if (!w || !e.currentTarget.contains(w)) return;
    e.stopPropagation();
    e.preventDefault();
    trigger(e.currentTarget, Number(w.dataset.i));
  };
  const onKey = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      e.stopPropagation();
      trigger(e.currentTarget, 0);
    }
  };

  let wi = 0;
  const children = toks.map((t, k) =>
    t.w ? (
      <span key={k} className="w" data-i={wi++}>
        {t.t}
      </span>
    ) : (
      t.t
    ),
  );
  const props = {
    tabIndex: 0,
    lang: as,
    className: `tr ${className}`,
    title: as === 'de' ? 'Klik kata untuk melihat artinya' : 'Klik kata untuk melihat padanan Jermannya',
    onClick,
    onKeyDown: onKey,
  };
  return block ? <div {...props}>{children}</div> : <span {...props}>{children}</span>;
}

/** Render daftar kalimat (paragraf) — setiap kata bisa diklik. */
export function TrList({ items, as = 'id', className = '' }: { items: Pair[]; as?: Lang; className?: string }) {
  return (
    <p className={className}>
      {items.map((it, i) => (
        <span key={i}>
          <Tr p={it} as={as} />
          {i < items.length - 1 ? ' ' : ''}
        </span>
      ))}
    </p>
  );
}

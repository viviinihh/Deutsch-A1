/** Pengenalan ucapan bahasa Jerman (Web Speech API — Chrome, Edge, Safari). */

interface RecognitionResultLike {
  readonly length: number;
  [index: number]: { transcript: string };
}
interface RecognitionEventLike {
  results: { readonly length: number; [index: number]: RecognitionResultLike };
}
interface RecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  onresult: ((e: RecognitionEventLike) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
}
type RecognitionCtor = new () => RecognitionLike;

function getCtor(): RecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export function recognitionSupported(): boolean {
  return !!getCtor();
}

export interface RecognitionHandle {
  promise: Promise<string[]>;
  stop: () => void;
}

/** Mulai mendengarkan; hasil = daftar alternatif transkrip. */
export function listenGerman(timeoutMs = 9000): RecognitionHandle {
  const Ctor = getCtor();
  if (!Ctor) return { promise: Promise.reject(new Error('unsupported')), stop: () => undefined };
  const rec = new Ctor();
  rec.lang = 'de-DE';
  rec.interimResults = false;
  rec.maxAlternatives = 5;
  rec.continuous = false;
  let timer = 0;
  const promise = new Promise<string[]>((resolve, reject) => {
    let done = false;
    const finish = (fn: () => void) => {
      if (done) return;
      done = true;
      window.clearTimeout(timer);
      fn();
    };
    rec.onresult = (e) => {
      const out: string[] = [];
      for (let i = 0; i < e.results.length; i++) {
        const r = e.results[i];
        for (let j = 0; j < r.length; j++) out.push(r[j].transcript);
      }
      finish(() => resolve(out));
    };
    rec.onerror = (e) => finish(() => reject(new Error(e.error || 'error')));
    rec.onend = () => finish(() => resolve([]));
    timer = window.setTimeout(() => {
      try {
        rec.stop();
      } catch {
        /* abaikan */
      }
    }, timeoutMs);
    try {
      rec.start();
    } catch (err) {
      finish(() => reject(err instanceof Error ? err : new Error('start-failed')));
    }
  });
  return {
    promise,
    stop: () => {
      try {
        rec.stop();
      } catch {
        /* abaikan */
      }
    },
  };
}

/**
 * Sumber audio Jerman.
 * Bawaan: Web Speech API (speechSynthesis) dengan suara de-DE dari perangkat.
 * Untuk rekaman asli, tambahkan file ke /public/audio dan daftarkan di AUDIO_MANIFEST
 * (kalimat → URL). Rekaman selalu diutamakan dibanding suara sintetis.
 */
export const AUDIO_MANIFEST: Record<string, string> = {
  // 'Guten Morgen!': './audio/guten-morgen.mp3',
};

let voices: SpeechSynthesisVoice[] = [];
let globalRate = 0.95;
let currentAudio: HTMLAudioElement | null = null;

function synth(): SpeechSynthesis | null {
  return typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null;
}

function refreshVoices() {
  const s = synth();
  if (s) voices = s.getVoices();
}

if (synth()) {
  refreshVoices();
  synth()!.addEventListener?.('voiceschanged', refreshVoices);
}

export function ttsSupported(): boolean {
  return !!synth();
}

export function setSpeechRate(rate: number) {
  globalRate = Math.min(1.3, Math.max(0.5, rate));
}

const PREFERRED = ['google deutsch', 'anna', 'helena', 'katja', 'conrad', 'petra', 'markus', 'yannick', 'hedda', 'stefan', 'natural', 'online'];

export function germanVoices(): SpeechSynthesisVoice[] {
  if (!voices.length) refreshVoices();
  const de = voices.filter((v) => v.lang?.toLowerCase().replace('_', '-').startsWith('de'));
  return de.sort((a, b) => score(b) - score(a));
}

function score(v: SpeechSynthesisVoice) {
  const n = v.name.toLowerCase();
  let s = 0;
  PREFERRED.forEach((p, i) => {
    if (n.includes(p)) s += 20 - i;
  });
  if (v.lang.toLowerCase() === 'de-de') s += 5;
  if (v.localService) s += 1;
  return s;
}

export interface SpeakOptions {
  slow?: boolean;
  /** 0 = suara utama, 1 = suara kedua (untuk dialog) */
  voice?: number;
  pitch?: number;
  onEnd?: () => void;
}

export function stopSpeaking() {
  synth()?.cancel();
  if (currentAudio) {
    currentAudio.pause();
    currentAudio = null;
  }
}

/** Ucapkan teks Jerman. Mengembalikan false jika audio tidak tersedia. */
export function speak(text: string, opts: SpeakOptions = {}): boolean {
  const file = AUDIO_MANIFEST[text];
  stopSpeaking();
  if (file) {
    currentAudio = new Audio(file);
    currentAudio.playbackRate = opts.slow ? 0.75 : 1;
    currentAudio.onended = () => opts.onEnd?.();
    void currentAudio.play().catch(() => opts.onEnd?.());
    return true;
  }
  const s = synth();
  if (!s) {
    opts.onEnd?.();
    return false;
  }
  const u = new SpeechSynthesisUtterance(text.replace(/___/g, '…'));
  u.lang = 'de-DE';
  const list = germanVoices();
  const v = list.length ? list[Math.min(opts.voice ?? 0, list.length - 1)] : undefined;
  if (v) u.voice = v;
  u.rate = (opts.slow ? 0.62 : 1) * globalRate;
  u.pitch = opts.pitch ?? (opts.voice === 1 && list.length < 2 ? 0.8 : 1);
  u.onend = () => opts.onEnd?.();
  u.onerror = () => opts.onEnd?.();
  s.speak(u);
  return true;
}

/** Ucapkan beberapa baris berurutan (mis. dialog ujian). */
export function speakSequence(lines: { text: string; voice?: number }[], onDone?: () => void) {
  let i = 0;
  const next = () => {
    if (i >= lines.length) {
      onDone?.();
      return;
    }
    const line = lines[i++];
    speak(line.text, { voice: line.voice, onEnd: () => window.setTimeout(next, 350) });
  };
  stopSpeaking();
  next();
}

// ---------------------------------------------------------------- efek suara
let ctx: AudioContext | null = null;

export function playEffect(kind: 'correct' | 'wrong' | 'done') {
  try {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    ctx = ctx ?? new AC();
    const notes = kind === 'correct' ? [660, 880] : kind === 'wrong' ? [300, 220] : [523, 659, 784, 1046];
    notes.forEach((f, i) => {
      const o = ctx!.createOscillator();
      const g = ctx!.createGain();
      o.type = kind === 'wrong' ? 'triangle' : 'sine';
      o.frequency.value = f;
      const t = ctx!.currentTime + i * 0.11;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.12, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
      o.connect(g).connect(ctx!.destination);
      o.start(t);
      o.stop(t + 0.2);
    });
  } catch {
    /* efek suara opsional */
  }
}

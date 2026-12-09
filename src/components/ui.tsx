import { useEffect, useState, type ReactNode } from 'react';
import type { Pair } from '../content/types';
import { useApp } from '../state/AppState';
import { Tr } from './Translate';

export function ProgressBar({ value, max = 100, tone = 'green', height = 14, label }: { value: number; max?: number; tone?: 'green' | 'yellow' | 'blue'; height?: number; label?: string }) {
  const pct = max > 0 ? Math.min(100, Math.max(0, (value / max) * 100)) : 0;
  return (
    <div className={`pbar pbar-${tone}`} style={{ height }} role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
      <div className="pbar-fill" style={{ width: `${pct}%` }} />
    </div>
  );
}

export function Ring({ value, max, size = 120, stroke = 12, tone = '#2f9e5b', children }: { value: number; max: number; size?: number; stroke?: number; tone?: string; children?: ReactNode }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const pct = max > 0 ? Math.min(1, value / max) : 0;
  return (
    <div className="ring" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle cx={size / 2} cy={size / 2} r={r} stroke="#f1e6cf" strokeWidth={stroke} fill="none" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={tone}
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - pct)}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          style={{ transition: 'stroke-dashoffset .6s ease' }}
        />
      </svg>
      <div className="ring-center">{children}</div>
    </div>
  );
}

export type Mood = 'happy' | 'sad' | 'cheer' | 'think';

/** Maskot: Max, si anjing dachshund (Dackel) berkalung syal hijau. */
export function Mascot({ mood = 'happy', size = 160, className = '' }: { mood?: Mood; size?: number; className?: string }) {
  return (
    <svg className={`mascot mascot-${mood} ${className}`} width={size} height={size * 0.68} viewBox="0 0 230 156" role="img" aria-label="Max, maskot Deutsch Journey">
      <ellipse cx="110" cy="146" rx="84" ry="7" fill="rgba(60,40,10,.10)" />
      <path className="mascot-tail" d="M44 82 C 26 74, 20 56, 30 42" stroke="#9a5528" strokeWidth="9" strokeLinecap="round" fill="none" />
      <rect x="52" y="100" width="17" height="38" rx="8.5" fill="#9a5528" />
      <rect x="73" y="103" width="17" height="35" rx="8.5" fill="#b5683a" />
      <rect x="132" y="103" width="17" height="35" rx="8.5" fill="#9a5528" />
      <rect x="152" y="100" width="17" height="38" rx="8.5" fill="#b5683a" />
      <rect x="36" y="66" width="142" height="54" rx="27" fill="#c47a45" />
      <ellipse cx="104" cy="110" rx="46" ry="9" fill="#e3ae7e" />
      <path d="M152 70 Q164 92 186 87 L188 99 Q162 106 146 86Z" fill="#2f9e5b" />
      <path d="M162 92 L157 118 L170 113 L172 94Z" fill="#237a46" />
      <circle cx="166" cy="99" r="3" fill="#ffc845" />
      <circle cx="176" cy="58" r="29" fill="#c47a45" />
      <ellipse cx="201" cy="69" rx="21" ry="14.5" fill="#e3ae7e" />
      <ellipse cx="218" cy="63" rx="7.5" ry="6.5" fill="#2a2722" />
      <path d="M157 37 Q138 47 144 85 Q155 92 163 79 Q168 56 157 37Z" fill="#8a4a22" />
      {mood === 'cheer' ? (
        <path d="M177 52 Q182.5 45 188 52" stroke="#2a2722" strokeWidth="3.4" fill="none" strokeLinecap="round" />
      ) : (
        <>
          <circle cx={mood === 'think' ? 184 : 183} cy={mood === 'think' ? 47 : 51} r="5.2" fill="#2a2722" />
          <circle cx={mood === 'think' ? 185.6 : 184.8} cy={mood === 'think' ? 45.4 : 49.3} r="1.8" fill="#fff" />
        </>
      )}
      {mood === 'sad' && <path d="M175 41 L190 45" stroke="#6b3618" strokeWidth="3" strokeLinecap="round" />}
      <circle cx="191" cy="67" r="4.5" fill="#f29b86" opacity=".55" />
      {mood === 'happy' && <path d="M197 79 Q203 85 210 79" stroke="#2a2722" strokeWidth="2.6" fill="none" strokeLinecap="round" />}
      {mood === 'think' && <path d="M198 81 L209 79" stroke="#2a2722" strokeWidth="2.6" fill="none" strokeLinecap="round" />}
      {mood === 'sad' && <path d="M197 84 Q203 78 210 84" stroke="#2a2722" strokeWidth="2.6" fill="none" strokeLinecap="round" />}
      {mood === 'cheer' && (
        <>
          <path d="M195 77 Q203 93 212 77Z" fill="#7a2e2e" />
          <ellipse cx="203.5" cy="86" rx="4.5" ry="3.4" fill="#f27c86" />
        </>
      )}
    </svg>
  );
}

export function LogoMark({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <rect width="48" height="48" rx="14" fill="#2f9e5b" />
      <path d="M11 37 C 11 27, 31 31, 31 21 S 21 11, 33 11" stroke="#fff8ec" strokeWidth="5" strokeLinecap="round" fill="none" />
      <circle cx="36" cy="11" r="5.5" fill="#ffc845" />
    </svg>
  );
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <a href="#/" className="logo" aria-label="Deutsch Journey — beranda">
      <LogoMark />
      {!compact && (
        <span className="logo-text">
          Deutsch<span>Journey</span>
        </span>
      )}
    </a>
  );
}

/** Ilustrasi deretan rumah Fachwerk khas Jerman. */
export function TownIllustration({ className = '' }: { className?: string }) {
  const House = ({ x, w, h, roof, win }: { x: number; w: number; h: number; roof: string; win: number }) => {
    const top = 190 - h;
    const roofH = w * 0.55;
    const beam = '#7a4b2a';
    return (
      <g>
        <polygon points={`${x - 6},${top} ${x + w / 2},${top - roofH} ${x + w + 6},${top}`} fill={roof} />
        <rect x={x} y={top} width={w} height={h} fill="#fff3dc" stroke={beam} strokeWidth="4" />
        <path d={`M${x} ${top + h / 2} H${x + w} M${x + w / 2} ${top} V${top + h} M${x} ${top} L${x + w / 2} ${top + h / 2} M${x + w} ${top} L${x + w / 2} ${top + h / 2}`} stroke={beam} strokeWidth="4" />
        {Array.from({ length: win }, (_, i) => (
          <rect key={i} x={x + 10 + i * ((w - 20) / win)} y={top + h / 2 + 10} width={(w - 20) / win - 8} height={18} rx="3" fill="#ffc845" stroke={beam} strokeWidth="3" />
        ))}
        <rect x={x + w / 2 - 9} y={top + h - 26} width="18" height="26" rx="8" fill="#2f9e5b" stroke={beam} strokeWidth="3" />
      </g>
    );
  };
  return (
    <svg className={className} viewBox="0 0 360 210" role="img" aria-label="Ilustrasi kota kecil Jerman">
      <circle cx="300" cy="44" r="26" fill="#ffc845" />
      <circle cx="300" cy="44" r="36" fill="#ffc845" opacity=".18" />
      <path d="M30 40 q12 -14 26 0 q10 -8 18 2 h-44z" fill="#fff" opacity=".9" />
      <path d="M200 26 q10 -12 22 0 q8 -6 14 2 h-36z" fill="#fff" opacity=".9" />
      <rect x="0" y="186" width="360" height="24" rx="12" fill="#cfe8d6" />
      <House x={28} w={86} h={104} roof="#c8553d" win={2} />
      <House x={134} w={92} h={132} roof="#2f9e5b" win={3} />
      <House x={246} w={80} h={92} roof="#8a4a22" win={2} />
      <circle cx="122" cy="168" r="16" fill="#3faf6c" />
      <rect x="119" y="176" width="6" height="12" fill="#7a4b2a" />
      <circle cx="338" cy="164" r="14" fill="#3faf6c" />
      <rect x="335" y="172" width="6" height="14" fill="#7a4b2a" />
    </svg>
  );
}

export function Modal({ open, onClose, title, children, wide = false }: { open: boolean; onClose: () => void; title?: ReactNode; children: ReactNode; wide?: boolean }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.classList.add('no-scroll');
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.classList.remove('no-scroll');
    };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className={`modal ${wide ? 'modal-wide' : ''}`} role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div className="modal-title">{title}</div>
          <button className="icon-btn" onClick={onClose} aria-label="Tutup">
            ✕
          </button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}

export function Toasts() {
  const { toasts } = useApp();
  return (
    <div className="toasts" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className="toast">
          <span className="toast-icon">{t.icon}</span>
          <Tr p={t.text} as="id" />
        </div>
      ))}
    </div>
  );
}

const CONFETTI_COLORS = ['#2f9e5b', '#ffc845', '#c8553d', '#3a86ff', '#ff8fab', '#8ac926'];

export function Confetti({ count = 60 }: { count?: number }) {
  const [pieces] = useState(() =>
    Array.from({ length: count }, (_, i) => ({
      left: Math.random() * 100,
      delay: Math.random() * 0.6,
      dur: 1.8 + Math.random() * 1.6,
      rot: Math.random() * 360,
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      w: 6 + Math.random() * 6,
    })),
  );
  return (
    <div className="confetti" aria-hidden="true">
      {pieces.map((p, i) => (
        <i
          key={i}
          style={{
            left: `${p.left}%`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.dur}s`,
            background: p.color,
            width: p.w,
            height: p.w * 1.6,
            transform: `rotate(${p.rot}deg)`,
          }}
        />
      ))}
    </div>
  );
}

export function SectionTitle({ p, sub }: { p: Pair; sub?: Pair }) {
  return (
    <div className="section-title">
      <h2>
        <Tr p={p} as="id" />
      </h2>
      {sub && <Tr p={sub} as="id" className="muted" block />}
    </div>
  );
}

export function formatMs(ms: number): string {
  const s = Math.ceil(ms / 1000);
  const m = Math.floor(s / 60);
  return `${m}:${String(s % 60).padStart(2, '0')}`;
}

export function formatDate(ts: number): string {
  return new Date(ts).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function HeartIcon({ filled = true }: { filled?: boolean }) {
  return <span className={`heart ${filled ? '' : 'heart-empty'}`}>{filled ? '❤️' : '🤍'}</span>;
}

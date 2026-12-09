import type { ReactNode } from 'react';
import { navigate } from '../router';
import { effectiveStreak, heartsNow, nextHeartMs } from '../services/progress/progressService';
import { MAX_HEARTS } from '../services/storage/types';
import { useApp } from '../state/AppState';
import { formatMs, Logo } from './ui';

export const NAV = [
  { to: '/dashboard', icon: '🏠', label: 'Beranda', mobile: true },
  { to: '/path', icon: '🗺️', label: 'Peta Belajar', mobile: true },
  { to: '/practice', icon: '🎯', label: 'Latihan', mobile: true },
  { to: '/vocab', icon: '📚', label: 'Kosakata', mobile: false },
  { to: '/exam', icon: '📝', label: 'Ujian A1', mobile: true },
  { to: '/badges', icon: '🏅', label: 'Pencapaian', mobile: false },
  { to: '/leaderboard', icon: '🏆', label: 'Peringkat', mobile: false },
  { to: '/profile', icon: '👤', label: 'Profil', mobile: true },
];

export function StatsBar() {
  const { progress, user, now } = useApp();
  if (!progress || !user) return null;
  const hearts = heartsNow(progress, now);
  const streak = effectiveStreak(progress);
  const wait = nextHeartMs(progress, now);
  return (
    <div className="stats-bar">
      <button className="stat-chip streak" onClick={() => navigate('/dashboard')} title="Rentetan hari belajar">
        <span>🔥</span>
        <b>{streak}</b>
      </button>
      <button className="stat-chip xp" onClick={() => navigate('/leaderboard')} title="Total XP">
        <span>⚡</span>
        <b>{progress.xp}</b>
      </button>
      <button
        className="stat-chip hearts"
        onClick={() => navigate('/practice')}
        title={user.settings.unlimitedHearts ? 'Hati tak terbatas' : hearts < MAX_HEARTS ? `Hati berikutnya dalam ${formatMs(wait)}` : 'Hati penuh'}
      >
        <span>❤️</span>
        <b>{user.settings.unlimitedHearts ? '∞' : hearts}</b>
      </button>
    </div>
  );
}

export function AppShell({ path, children }: { path: string; children: ReactNode }) {
  const { user } = useApp();
  const active = (to: string) => path === to || path.startsWith(`${to}/`);
  return (
    <div className="shell">
      <aside className="sidebar">
        <Logo />
        <nav>
          {NAV.map((n) => (
            <a key={n.to} href={`#${n.to}`} className={`side-link ${active(n.to) ? 'active' : ''}`}>
              <span className="side-icon">{n.icon}</span>
              {n.label}
            </a>
          ))}
        </nav>
        {user && (
          <a href="#/profile" className="side-user">
            <span className="avatar sm">{user.avatar}</span>
            <span className="side-user-name">{user.name}</span>
          </a>
        )}
      </aside>
      <div className="main-col">
        <header className="topbar">
          <div className="topbar-logo">
            <Logo compact />
          </div>
          <StatsBar />
        </header>
        <main className="content">{children}</main>
      </div>
      <nav className="bottom-nav">
        {NAV.filter((n) => n.mobile).map((n) => (
          <a key={n.to} href={`#${n.to}`} className={`bottom-link ${active(n.to) ? 'active' : ''}`}>
            <span className="bottom-icon">{n.icon}</span>
            <span className="bottom-label">{n.label.split(' ')[0]}</span>
          </a>
        ))}
      </nav>
    </div>
  );
}

import { useEffect, useState } from 'react';
import { completedCount, effectiveStreak, xpLastDays } from '../services/progress/progressService';
import type { UserProfile, UserProgress } from '../services/storage/types';
import { useApp } from '../state/AppState';
import { Tr } from '../components/Translate';

type Mode = 'week' | 'total';

export function LeaderboardPage() {
  const { loadAll, user, progress } = useApp();
  const [rows, setRows] = useState<{ user: UserProfile; progress: UserProgress }[]>([]);
  const [mode, setMode] = useState<Mode>('week');

  useEffect(() => {
    void loadAll().then(setRows);
  }, [loadAll, progress]);

  const score = (p: UserProgress) => (mode === 'week' ? xpLastDays(p, 7) : p.xp);
  const sorted = [...rows].sort((a, b) => score(b.progress) - score(a.progress));

  return (
    <div className="page leaderboard-page">
      <h1>Peringkat</h1>
      <p className="muted">Peringkat antarprofil di perangkat ini. Ajak teman atau keluarga membuat profil sendiri untuk bersaing!</p>
      <div className="seg">
        <button className={`seg-btn ${mode === 'week' ? 'on' : ''}`} onClick={() => setMode('week')}>
          7 hari terakhir
        </button>
        <button className={`seg-btn ${mode === 'total' ? 'on' : ''}`} onClick={() => setMode('total')}>
          Sepanjang waktu
        </button>
      </div>
      <ol className="board card">
        {sorted.map((r, i) => (
          <li key={r.user.id} className={`board-row ${r.user.id === user?.id ? 'me' : ''}`}>
            <span className={`rank rank-${i + 1}`}>{i < 3 ? ['🥇', '🥈', '🥉'][i] : i + 1}</span>
            <span className="avatar">{r.user.avatar}</span>
            <div className="board-name">
              <b>
                {r.user.name}
                {r.user.id === user?.id ? ' (kamu)' : ''}
              </b>
              <span className="muted small">
                🔥 {effectiveStreak(r.progress)} hari · ✅ {completedCount(r.progress)} bagian
              </span>
            </div>
            <b className="board-xp">{score(r.progress)} XP</b>
          </li>
        ))}
      </ol>
      <div className="card soft small">
        <Tr
          p={[
            'Online-Ranglisten werden aktiv, sobald ein Backend mit Benutzerkonten verbunden ist.',
            'Peringkat online akan aktif setelah backend akun pengguna (mis. Supabase) dihubungkan — panduannya ada di docs/BACKEND.md.',
          ]}
          as="id"
        />{' '}
        <a href="#/profile" className="link">
          Tambah profil baru
        </a>
      </div>
    </div>
  );
}

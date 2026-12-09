import { BADGES } from '../content/badges';
import { useApp } from '../state/AppState';
import { Tr } from '../components/Translate';
import { formatDate } from '../components/ui';

export function BadgesPage() {
  const { progress } = useApp();
  if (!progress) return null;
  const earned = BADGES.filter((b) => progress.badges[b.id]).length;
  return (
    <div className="page badges-page">
      <h1>Pencapaian</h1>
      <p className="muted">
        {earned} dari {BADGES.length} lencana terkumpul.
      </p>
      <div className="badge-grid">
        {BADGES.map((b) => {
          const at = progress.badges[b.id];
          return (
            <div key={b.id} className={`badge-card card ${at ? 'earned' : 'locked'}`}>
              <span className="badge-big">{b.icon}</span>
              <b>
                <Tr p={b.title} as="id" />
              </b>
              <Tr p={b.desc} as="id" className="muted small" block />
              <span className="small">{at ? `✅ ${formatDate(at)}` : '🔒 Belum didapat'}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

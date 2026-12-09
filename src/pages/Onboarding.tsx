import { useState } from 'react';
import { navigate } from '../router';
import { AVATARS } from '../services/auth/authService';
import { useApp } from '../state/AppState';
import { Tr } from '../components/Translate';
import { Logo, Mascot } from '../components/ui';

export const GOALS = [
  { xp: 20, label: 'Santai', desc: '± 5 menit/hari' },
  { xp: 50, label: 'Normal', desc: '± 10–15 menit/hari' },
  { xp: 100, label: 'Serius', desc: '± 20–30 menit/hari' },
  { xp: 150, label: 'Intens', desc: '± 45 menit/hari' },
];

export function OnboardingPage() {
  const { users, createUser, switchUser } = useApp();
  const [name, setName] = useState('');
  const [avatar, setAvatar] = useState(AVATARS[0]);
  const [goal, setGoal] = useState(50);
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    if (!name.trim() || busy) return;
    setBusy(true);
    await createUser(name, avatar, goal);
    navigate('/dashboard');
  };

  return (
    <div className="onboard">
      <header className="home-nav">
        <Logo />
      </header>
      <div className="onboard-card card">
        <div className="onboard-head">
          <Mascot mood="cheer" size={140} />
          <div>
            <h1>Willkommen! 👋</h1>
            <Tr p={['Schön, dass du da bist. Erstellen wir dein Profil.', 'Senang kamu di sini. Ayo buat profilmu.']} as="id" className="muted" block />
          </div>
        </div>

        <label className="field">
          <span>1. Siapa namamu?</span>
          <input className="text-input" value={name} onChange={(e) => setName(e.target.value)} placeholder="mis. Aditya" maxLength={32} autoFocus onKeyDown={(e) => e.key === 'Enter' && submit()} />
        </label>

        <div className="field">
          <span>2. Pilih avatar</span>
          <div className="avatar-grid">
            {AVATARS.map((a) => (
              <button key={a} type="button" className={`avatar-pick ${a === avatar ? 'on' : ''}`} onClick={() => setAvatar(a)} aria-label={`Avatar ${a}`}>
                {a}
              </button>
            ))}
          </div>
        </div>

        <div className="field">
          <span>3. Target belajar harian</span>
          <div className="goal-grid">
            {GOALS.map((g) => (
              <button key={g.xp} type="button" className={`goal-pick ${g.xp === goal ? 'on' : ''}`} onClick={() => setGoal(g.xp)}>
                <b>{g.label}</b>
                <span>{g.xp} XP</span>
                <small>{g.desc}</small>
              </button>
            ))}
          </div>
        </div>

        <button className="btn btn-primary btn-lg block" disabled={!name.trim() || busy} onClick={submit}>
          {avatar} Mulai perjalanan
        </button>
        <p className="muted small center">Progres tersimpan di browser perangkat ini. Kamu bisa ekspor/impor data dari halaman Profil.</p>

        {users.length > 0 && (
          <div className="existing">
            <h3>Sudah punya profil di perangkat ini?</h3>
            <div className="profile-list">
              {users.map((u) => (
                <button
                  key={u.id}
                  className="profile-row"
                  onClick={async () => {
                    await switchUser(u.id);
                    navigate('/dashboard');
                  }}
                >
                  <span className="avatar">{u.avatar}</span>
                  <b>{u.name}</b>
                  <span className="muted small">Masuk →</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

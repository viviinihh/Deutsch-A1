import { useRef, useState } from 'react';
import { MSG } from '../content/ui';
import { navigate } from '../router';
import { AVATARS } from '../services/auth/authService';
import { germanVoices, speak, ttsSupported } from '../services/audio/audio';
import { recognitionSupported } from '../services/audio/speech';
import { completedCount, effectiveStreak, vocabLearned } from '../services/progress/progressService';
import { repository } from '../services/storage';
import { useApp } from '../state/AppState';
import { Tr } from '../components/Translate';
import { formatDate, Modal } from '../components/ui';
import { GOALS } from './Onboarding';

export function ProfilePage() {
  const app = useApp();
  const { user, progress, users } = app;
  const [name, setName] = useState(user?.name ?? '');
  const [confirm, setConfirm] = useState<null | 'reset' | 'delete'>(null);
  const [importMsg, setImportMsg] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);
  if (!user || !progress) return null;
  const s = user.settings;
  const voices = germanVoices();

  const exportFile = () => {
    const blob = new Blob([app.exportData()], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `deutsch-journey-${user.name.replace(/[^\w]+/g, '-').toLowerCase()}.json`;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  };

  const importFile = async (f: File) => {
    const ok = await app.importData(await f.text());
    setImportMsg(ok ? '✅ Data berhasil diimpor.' : '❌ File tidak valid. Gunakan file hasil ekspor Deutsch Journey.');
  };

  return (
    <div className="page profile-page">
      <h1>Profil & Pengaturan</h1>

      <section className="card profile-card">
        <span className="avatar xl">{user.avatar}</span>
        <div className="grow">
          <div className="row gap-s wrap">
            <input className="text-input" value={name} onChange={(e) => setName(e.target.value)} maxLength={32} aria-label="Nama" />
            <button className="btn btn-secondary" disabled={!name.trim() || name === user.name} onClick={() => app.updateUser({ name: name.trim() })}>
              Simpan nama
            </button>
          </div>
          <div className="muted small">
            Bergabung {formatDate(user.createdAt)} · ⚡ {progress.xp} XP · 🔥 {effectiveStreak(progress)} hari · ✅ {completedCount(progress)} bagian · 📚 {vocabLearned(progress)} kata
          </div>
          <div className="avatar-grid small-grid">
            {AVATARS.map((a) => (
              <button key={a} className={`avatar-pick ${a === user.avatar ? 'on' : ''}`} onClick={() => app.updateUser({ avatar: a })} aria-label={`Avatar ${a}`}>
                {a}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="card">
        <h3>🎯 Target harian</h3>
        <div className="goal-grid">
          {GOALS.map((g) => (
            <button key={g.xp} className={`goal-pick ${g.xp === s.dailyGoal ? 'on' : ''}`} onClick={() => app.updateUser({ settings: { dailyGoal: g.xp } })}>
              <b>{g.label}</b>
              <span>{g.xp} XP</span>
              <small>{g.desc}</small>
            </button>
          ))}
        </div>
      </section>

      <section className="card settings">
        <h3>⚙️ Pengaturan belajar</h3>
        <label className="toggle-row">
          <span>
            <b>Efek suara</b>
            <small className="muted">Bunyi saat jawaban benar/salah.</small>
          </span>
          <input type="checkbox" checked={s.sound} onChange={(e) => app.updateUser({ settings: { sound: e.target.checked } })} />
        </label>
        <label className="toggle-row">
          <span>
            <b>Kecepatan suara Jerman: {s.ttsRate.toFixed(2)}×</b>
            <small className="muted">
              {ttsSupported() ? (voices.length ? `Suara: ${voices[0].name}${voices.length > 1 ? ` (+${voices.length - 1} lainnya)` : ''}` : 'Suara Jerman khusus tidak ditemukan — browser memakai suara bawaan.') : 'Browser ini tidak mendukung audio TTS.'}
            </small>
          </span>
          <input type="range" min={0.6} max={1.2} step={0.05} value={s.ttsRate} onChange={(e) => app.updateUser({ settings: { ttsRate: Number(e.target.value) } })} />
        </label>
        <div className="row gap-s wrap">
          <button className="btn btn-secondary btn-sm" onClick={() => speak('Hallo! Ich heiße Max. Wie heißt du?')}>
            🔊 Tes suara Jerman
          </button>
          <span className="muted small">Pengenalan suara (latihan berbicara): {recognitionSupported() ? '✅ didukung' : '❌ tidak didukung di browser ini (pakai Chrome/Edge)'}</span>
        </div>
        <label className="toggle-row">
          <span>
            <b>Hati tak terbatas</b>
            <small className="muted">Jawaban salah tidak mengurangi hati.</small>
          </span>
          <input type="checkbox" checked={s.unlimitedHearts} onChange={(e) => app.updateUser({ settings: { unlimitedHearts: e.target.checked } })} />
        </label>
        <label className="toggle-row">
          <span>
            <b>Mode jelajah</b>
            <small className="muted">Buka semua 500 bagian tanpa harus berurutan (cocok untuk guru atau mengulang materi).</small>
          </span>
          <input type="checkbox" checked={s.exploreMode} onChange={(e) => app.updateUser({ settings: { exploreMode: e.target.checked } })} />
        </label>
      </section>

      <section className="card">
        <h3>👥 Profil di perangkat ini</h3>
        <div className="profile-list">
          {users.map((u) => (
            <div key={u.id} className={`profile-row static ${u.id === user.id ? 'me' : ''}`}>
              <span className="avatar">{u.avatar}</span>
              <b>{u.name}</b>
              {u.id === user.id ? (
                <span className="pill">aktif</span>
              ) : (
                <button className="btn btn-secondary btn-sm" onClick={() => app.switchUser(u.id)}>
                  Ganti ke profil ini
                </button>
              )}
            </div>
          ))}
        </div>
        <div className="row gap-s wrap">
          <button className="btn btn-secondary" onClick={() => navigate('/start')}>
            ➕ Tambah profil
          </button>
          <button
            className="btn btn-ghost"
            onClick={async () => {
              await app.logout();
              navigate('/');
            }}
          >
            Keluar
          </button>
        </div>
      </section>

      <section className="card">
        <h3>💾 Data & cadangan</h3>
        <p className="muted small">
          Progres disimpan oleh lapisan penyimpanan “{repository.name}” di browser ini. Ekspor secara berkala untuk cadangan atau untuk memindahkan progres ke perangkat lain.
        </p>
        <div className="row gap-s wrap">
          <button className="btn btn-secondary" onClick={exportFile}>
            ⬇️ Ekspor progres (.json)
          </button>
          <button className="btn btn-secondary" onClick={() => fileRef.current?.click()}>
            ⬆️ Impor progres
          </button>
          <input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={(e) => e.target.files?.[0] && importFile(e.target.files[0])} />
          <button className="btn btn-ghost" onClick={() => setConfirm('reset')}>
            Atur ulang progres
          </button>
          <button className="btn btn-ghost danger-text" onClick={() => setConfirm('delete')}>
            Hapus profil
          </button>
        </div>
        {importMsg && <p className="small">{importMsg}</p>}
      </section>

      <section className="card soft small">
        <b>Tentang Deutsch Journey</b>
        <p>
          Platform latihan bahasa Jerman A1 dengan 10 level × 50 bagian. Penjelasan dalam bahasa Indonesia; setiap kalimat bisa diklik untuk terjemahan.
        </p>
        <Tr p={MSG.disclaimer} as="id" block />
      </section>

      <Modal open={confirm !== null} onClose={() => setConfirm(null)} title={confirm === 'delete' ? 'Hapus profil ini?' : 'Atur ulang progres?'}>
        <p>{confirm === 'delete' ? `Profil “${user.name}” beserta seluruh progresnya akan dihapus dari perangkat ini.` : 'Semua XP, streak, bagian selesai, kosakata, dan lencana akan dihapus. Profil tetap ada.'}</p>
        <div className="row gap-s end">
          <button className="btn btn-secondary" onClick={() => setConfirm(null)}>
            Batal
          </button>
          <button
            className="btn btn-danger"
            onClick={async () => {
              if (confirm === 'delete') {
                await app.deleteUser(user.id);
                navigate('/');
              } else {
                await app.resetProgress();
              }
              setConfirm(null);
            }}
          >
            {confirm === 'delete' ? 'Hapus' : 'Atur ulang'}
          </button>
        </div>
      </Modal>
    </div>
  );
}

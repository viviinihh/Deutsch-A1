import { LEVELS, TOTAL_PARTS } from '../content/curriculum';
import { MSG } from '../content/ui';
import { navigate } from '../router';
import { useApp } from '../state/AppState';
import { Tr } from '../components/Translate';
import { Logo, Mascot, TownIllustration } from '../components/ui';

const FEATURES = [
  { icon: '🗺️', t: `10 level, ${TOTAL_PARTS} bagian`, d: 'Jalur belajar bertahap dari alfabet sampai persiapan ujian A1, dengan checkpoint dan ujian akhir di tiap level.' },
  { icon: '🧩', t: '10 jenis latihan', d: 'Pilihan ganda, isian, susun kata, cocokkan, terjemahan, mendengar, membaca, melengkapi kalimat, berbicara, dan menulis.' },
  { icon: '👆', t: 'Klik untuk terjemahan', d: 'Setiap kalimat — Jerman maupun Indonesia — bisa diklik untuk melihat terjemahannya, lengkap dengan audio.' },
  { icon: '🎧', t: 'Audio & pengucapan', d: 'Dengarkan pelafalan Jerman, putar pelan, dan latih ucapanmu dengan pengenalan suara.' },
  { icon: '🔥', t: 'XP, streak & lencana', d: 'Target harian, rentetan hari belajar, hati, 22 lencana, dan papan peringkat antarprofil.' },
  { icon: '📝', t: 'Simulasi ujian A1', d: 'Latihan Hören, Lesen, Schreiben, dan Sprechen dengan skor dan laporan kemampuan.' },
];

export function HomePage() {
  const { user, users } = useApp();
  const start = () => navigate(user ? '/dashboard' : '/start');
  return (
    <div className="home">
      <header className="home-nav">
        <Logo />
        <div className="row gap-s">
          {user ? (
            <button className="btn btn-primary btn-sm" onClick={() => navigate('/dashboard')}>
              {user.avatar} Lanjutkan
            </button>
          ) : (
            <>
              {users.length > 0 && (
                <button className="btn btn-ghost btn-sm" onClick={() => navigate('/start')}>
                  Masuk
                </button>
              )}
              <button className="btn btn-primary btn-sm" onClick={() => navigate('/start')}>
                Mulai gratis
              </button>
            </>
          )}
        </div>
      </header>

      <section className="hero">
        <div className="hero-text">
          <span className="eyebrow">🇩🇪 Bahasa Jerman · CEFR A1</span>
          <h1>
            Belajar bahasa Jerman dari nol sampai <span className="hl">siap ujian A1</span>.
          </h1>
          <p className="lead">Penjelasan dalam bahasa Indonesia, contoh kalimat Jerman yang praktis, dan latihan interaktif yang langsung memberi umpan balik.</p>
          <div className="row gap-s wrap">
            <button className="btn btn-primary btn-lg" onClick={start}>
              {user ? 'Lanjutkan belajar →' : 'Mulai belajar →'}
            </button>
            <button className="btn btn-secondary btn-lg" onClick={() => document.getElementById('levels')?.scrollIntoView({ behavior: 'smooth' })}>
              Lihat 10 level
            </button>
          </div>
          <div className="tip-line">
            👆 <Tr p={MSG.tapToTranslate} as="id" />
          </div>
        </div>
        <div className="hero-art">
          <TownIllustration className="town" />
          <div className="hero-mascot">
            <div className="bubble">
              <Tr p={['Hallo! Ich bin Max. Lernen wir zusammen Deutsch!', 'Halo! Aku Max. Ayo belajar bahasa Jerman bersama!']} as="de" />
            </div>
            <Mascot mood="happy" size={190} />
          </div>
        </div>
      </section>

      <section className="features">
        {FEATURES.map((f) => (
          <div key={f.t} className="feature card">
            <span className="feature-icon">{f.icon}</span>
            <h3>{f.t}</h3>
            <p className="muted">{f.d}</p>
          </div>
        ))}
      </section>

      <section className="home-levels" id="levels">
        <h2>Perjalanan 10 level</h2>
        <p className="muted">Setiap level berisi 10 topik × 5 bagian: Pelajari → Latihan → Dengar & Ucapkan → Baca & Tulis → Ulasan/Checkpoint.</p>
        <ol className="level-list">
          {LEVELS.map((l) => (
            <li key={l.n} className="level-item card">
              <span className="level-num">{l.n}</span>
              <span className="level-icon">{l.icon}</span>
              <div>
                <b>
                  <Tr p={l.title} as="id" />
                </b>
                <Tr p={l.title} as="de" className="muted small" block />
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="how card">
        <h2>Cara kerjanya</h2>
        <div className="how-steps">
          <div>
            <span className="step-num">1</span>
            <b>Buat profil</b>
            <p className="muted">Pilih nama, avatar, dan target harian. Tidak perlu email.</p>
          </div>
          <div>
            <span className="step-num">2</span>
            <b>Ikuti peta belajar</b>
            <p className="muted">Bagian terbuka satu per satu. Lulus checkpoint untuk lanjut.</p>
          </div>
          <div>
            <span className="step-num">3</span>
            <b>Uji kemampuanmu</b>
            <p className="muted">Simulasi ujian A1 memberi skor per keterampilan dan saran materi.</p>
          </div>
        </div>
        <button className="btn btn-primary btn-lg" onClick={start}>
          {user ? 'Lanjutkan belajar' : 'Buat profil & mulai'}
        </button>
      </section>

      <footer className="home-foot">
        <Tr p={MSG.disclaimer} as="id" className="muted small" block />
        <div className="muted small">Deutsch Journey · dibuat untuk pelajar Indonesia · progres tersimpan di perangkatmu.</div>
      </footer>
    </div>
  );
}

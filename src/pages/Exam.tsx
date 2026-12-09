import { useEffect, useMemo, useRef, useState, type Dispatch, type SetStateAction } from 'react';
import { getLevel } from '../content/curriculum';
import { EXAM, SECTION_INFO, type ListenItem, type ReadItem } from '../content/exam';
import type { Pair } from '../content/types';
import { MSG } from '../content/ui';
import { checkTyped, fold, normalize } from '../engine/check';
import { navigate } from '../router';
import { speakSequence, stopSpeaking } from '../services/audio/audio';
import { listenGerman, recognitionSupported } from '../services/audio/speech';
import type { ExamResult, ExamSectionScore } from '../services/storage/types';
import { useApp } from '../state/AppState';
import { HintScope, Tr } from '../components/Translate';
import { Confetti, formatDate, Mascot, Modal, ProgressBar } from '../components/ui';

type SectionKey = 'hoeren' | 'lesen' | 'schreiben' | 'sprechen';
const ORDER: SectionKey[] = ['hoeren', 'lesen', 'schreiben', 'sprechen'];

const READ_ITEMS: { item: ReadItem; text: number }[] = EXAM.lesen.texts.flatMap((t, ti) => t.items.map((item) => ({ item, text: ti })));

interface ExamState {
  hoeren: (number | boolean | null)[];
  lesen: (number | boolean | null)[];
  form: string[];
  letter: string;
  s1: string;
  s2: string[];
  s3: string[];
}

function initialState(): ExamState {
  return {
    hoeren: EXAM.hoeren.items.map(() => null),
    lesen: READ_ITEMS.map(() => null),
    form: EXAM.schreiben.form.map((f) => f.prefilled ?? ''),
    letter: '',
    s1: '',
    s2: EXAM.sprechen.teil2.cards.map(() => ''),
    s3: EXAM.sprechen.teil3.cards.map(() => ''),
  };
}

function hasAny(text: string, keys: string[]) {
  const t = ` ${fold(normalize(text))} `;
  return keys.some((k) => t.includes(fold(normalize(k))));
}

interface Scored {
  result: ExamResult;
  hoerenOk: boolean[];
  lesenOk: boolean[];
  formOk: boolean[];
  letter: { points: number; covered: boolean[]; greeting: boolean; closing: boolean; words: number };
  s1Ok: boolean[];
  s2Ok: boolean[];
  s3Ok: boolean[];
}

function scoreExam(st: ExamState): Scored {
  const hoerenOk = EXAM.hoeren.items.map((it, i) => st.hoeren[i] === it.answer);
  const lesenOk = READ_ITEMS.map(({ item }, i) => st.lesen[i] === item.answer);
  const formOk = EXAM.schreiben.form.map((f, i) => (f.answers ? checkTyped(st.form[i] ?? '', f.answers, true).ok : true));
  const L = EXAM.schreiben.letter;
  const words = st.letter.trim() ? st.letter.trim().split(/\s+/).length : 0;
  const covered = L.keys.map((k) => hasAny(st.letter, k));
  const greeting = hasAny(st.letter, L.greeting);
  const closing = hasAny(st.letter, L.closing);
  const letterPts = covered.filter(Boolean).length * 2 + (greeting ? 1 : 0) + (closing ? 1 : 0) + (words >= 30 ? 2 : words >= 20 ? 1 : 0);
  const s1Ok = EXAM.sprechen.teil1.prompts.map((p) => p.keys.every((k) => hasAny(st.s1, k)));
  const s2Ok = EXAM.sprechen.teil2.cards.map((c, i) => c.keys.every((k) => hasAny(st.s2[i], k)) && st.s2[i].trim().split(/\s+/).length >= 3);
  const s3Ok = EXAM.sprechen.teil3.cards.map((c, i) => c.keys.every((k) => hasAny(st.s3[i], k)));

  const formFields = EXAM.schreiben.form.filter((f) => f.answers).length;
  const formRight = EXAM.schreiben.form.filter((f, i) => f.answers && formOk[i]).length;
  const sec = (correct: number, total: number, points: number): ExamSectionScore => ({ points: Math.round(points * 10) / 10, max: 25, correct, total });
  const hRight = hoerenOk.filter(Boolean).length;
  const lRight = lesenOk.filter(Boolean).length;
  const schreibenPts = ((formRight + letterPts) / (formFields + 10)) * 25;
  const t1 = s1Ok.filter(Boolean).length / s1Ok.length;
  const t2 = s2Ok.filter(Boolean).length / s2Ok.length;
  const t3 = s3Ok.filter(Boolean).length / s3Ok.length;
  const sprechenPts = 25 * (0.4 * t1 + 0.3 * t2 + 0.3 * t3);

  const sections = {
    hoeren: sec(hRight, hoerenOk.length, (hRight / hoerenOk.length) * 25),
    lesen: sec(lRight, lesenOk.length, (lRight / lesenOk.length) * 25),
    schreiben: sec(formRight + covered.filter(Boolean).length, formFields + covered.length, schreibenPts),
    sprechen: sec(s1Ok.filter(Boolean).length + s2Ok.filter(Boolean).length + s3Ok.filter(Boolean).length, s1Ok.length + s2Ok.length + s3Ok.length, sprechenPts),
  };
  const total = Math.round(Object.values(sections).reduce((s, x) => s + x.points, 0));

  const weak = new Map<number, number>();
  EXAM.hoeren.items.forEach((it, i) => !hoerenOk[i] && weak.set(it.level, (weak.get(it.level) ?? 0) + 1));
  READ_ITEMS.forEach(({ item }, i) => !lesenOk[i] && weak.set(item.level, (weak.get(item.level) ?? 0) + 1));
  if (formRight < formFields) weak.set(2, (weak.get(2) ?? 0) + 1);
  if (t1 < 0.7) weak.set(2, (weak.get(2) ?? 0) + 2);
  if (t2 < 0.7) weak.set(7, (weak.get(7) ?? 0) + 2);
  if (t3 < 0.7) weak.set(6, (weak.get(6) ?? 0) + 1);
  const weakLevels = [...weak.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([l]) => l);

  return {
    result: { id: `exam-${Date.now()}`, at: Date.now(), sections, total, passed: total >= 60, weakLevels },
    hoerenOk,
    lesenOk,
    formOk,
    letter: { points: letterPts, covered, greeting, closing, words },
    s1Ok,
    s2Ok,
    s3Ok,
  };
}

export function ExamPage() {
  const { progress } = useApp();
  const [running, setRunning] = useState(false);
  if (!progress) return null;
  if (running) return <ExamRunner onExit={() => setRunning(false)} />;
  return (
    <div className="page exam-page">
      <h1>Simulasi Ujian A1</h1>
      <div className="card exam-intro">
        <Mascot mood="think" size={150} />
        <div>
          <p>
            Simulasi ini mengikuti empat keterampilan ujian A1. Setiap bagian bernilai <b>25 poin</b> (total 100). Batas lulus simulasi: <b>60 poin</b>.
          </p>
          <div className="disclaimer">
            ⚠️ <Tr p={MSG.disclaimer} as="id" />
          </div>
        </div>
      </div>
      <div className="exam-sections">
        {ORDER.map((k) => (
          <div key={k} className="card exam-sec">
            <span className="exam-sec-icon">{SECTION_INFO[k].icon}</span>
            <div>
              <b>
                {SECTION_INFO[k].de} <span className="muted">· {SECTION_INFO[k].id}</span>
              </b>
              <div className="muted small">
                ± {SECTION_INFO[k].minutes} menit ·{' '}
                {k === 'hoeren' ? `${EXAM.hoeren.items.length} soal (dialog, pengumuman, pesan)` : k === 'lesen' ? `${READ_ITEMS.length} soal (e-mail, iklan, papan)` : k === 'schreiben' ? 'formulir + e-mail ± 30 kata' : 'perkenalan, bertanya, meminta (mikrofon atau ketik)'}
              </div>
            </div>
          </div>
        ))}
      </div>
      <ul className="muted small exam-rules">
        <li>Audio Hören bisa diputar maksimal 2 kali per soal, seperti pada ujian sebenarnya.</li>
        <li>Fitur klik-terjemahan dinonaktifkan selama ujian dan aktif kembali di halaman hasil.</li>
        <li>Nilai Schreiben dan Sprechen dihitung otomatis dari isi dan kata kunci — anggap sebagai perkiraan.</li>
      </ul>
      <button className="btn btn-primary btn-lg" onClick={() => setRunning(true)}>
        📝 Mulai simulasi
      </button>

      {progress.exams.length > 0 && (
        <section className="card">
          <h3>Riwayat simulasi</h3>
          <ul className="exam-history">
            {progress.exams.map((e) => (
              <li key={e.id}>
                <span>{formatDate(e.at)}</span>
                <span className="muted small">
                  🎧 {e.sections.hoeren.points} · 📖 {e.sections.lesen.points} · ✍️ {e.sections.schreiben.points} · 🎤 {e.sections.sprechen.points}
                </span>
                <b className={e.passed ? 'ok-text' : 'bad-text'}>
                  {e.total}/100 {e.passed ? '✓' : ''}
                </b>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

function useElapsed(dep: unknown) {
  const [sec, setSec] = useState(0);
  useEffect(() => {
    setSec(0);
    const t = window.setInterval(() => setSec((s) => s + 1), 1000);
    return () => window.clearInterval(t);
  }, [dep]);
  return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
}

function ExamRunner({ onExit }: { onExit: () => void }) {
  const app = useApp();
  const [step, setStep] = useState(0);
  const [st, setSt] = useState<ExamState>(initialState);
  const [scored, setScored] = useState<Scored | null>(null);
  const [confirmExit, setConfirmExit] = useState(false);
  const [confirmNext, setConfirmNext] = useState(false);
  const elapsed = useElapsed(step);
  const key = ORDER[step];

  useEffect(() => {
    window.scrollTo({ top: 0 });
    return () => stopSpeaking();
  }, [step]);

  const unanswered = useMemo(() => {
    if (key === 'hoeren') return st.hoeren.filter((a) => a === null).length;
    if (key === 'lesen') return st.lesen.filter((a) => a === null).length;
    if (key === 'schreiben') return (st.letter.trim() ? 0 : 1) + EXAM.schreiben.form.filter((f, i) => f.answers && !st.form[i].trim()).length;
    return (st.s1.trim() ? 0 : 1) + st.s2.filter((x) => !x.trim()).length + st.s3.filter((x) => !x.trim()).length;
  }, [key, st]);

  const goNext = () => {
    setConfirmNext(false);
    stopSpeaking();
    if (step < ORDER.length - 1) setStep(step + 1);
    else {
      const s = scoreExam(st);
      app.commitExam(s.result);
      setScored(s);
    }
  };

  if (scored) return <ExamReport scored={scored} st={st} onDone={onExit} />;

  return (
    <div className="page exam-run">
      <div className="exam-top card">
        <div className="exam-steps">
          {ORDER.map((k, i) => (
            <span key={k} className={`exam-step ${i === step ? 'on' : ''} ${i < step ? 'done' : ''}`}>
              {SECTION_INFO[k].icon} {SECTION_INFO[k].de}
            </span>
          ))}
        </div>
        <div className="row between center-y">
          <span className="muted small">
            ⏱️ {elapsed} / ± {SECTION_INFO[key].minutes}:00
          </span>
          <button className="btn btn-ghost btn-sm" onClick={() => setConfirmExit(true)}>
            Keluar
          </button>
        </div>
        <div className="exam-banner small">🔒 {MSG.examNoTranslate[1]}</div>
      </div>

      <HintScope disabled>
        {key === 'hoeren' && <HoerenSection st={st} setSt={setSt} />}
        {key === 'lesen' && <LesenSection st={st} setSt={setSt} />}
        {key === 'schreiben' && <SchreibenSection st={st} setSt={setSt} />}
        {key === 'sprechen' && <SprechenSection st={st} setSt={setSt} />}
      </HintScope>

      <div className="exam-foot">
        <span className="muted small">{unanswered > 0 ? `${unanswered} soal belum dijawab` : 'Semua soal terjawab ✓'}</span>
        <button className="btn btn-primary btn-lg" onClick={() => (unanswered > 0 ? setConfirmNext(true) : goNext())}>
          {step < ORDER.length - 1 ? `Lanjut ke ${SECTION_INFO[ORDER[step + 1]].de} →` : 'Selesai & lihat hasil'}
        </button>
      </div>

      <Modal open={confirmNext} onClose={() => setConfirmNext(false)} title="Masih ada soal kosong">
        <p>{unanswered} soal belum dijawab dan akan dihitung salah. Tetap lanjut?</p>
        <div className="row gap-s end">
          <button className="btn btn-secondary" onClick={() => setConfirmNext(false)}>
            Kembali
          </button>
          <button className="btn btn-primary" onClick={goNext}>
            Lanjut
          </button>
        </div>
      </Modal>
      <Modal open={confirmExit} onClose={() => setConfirmExit(false)} title="Keluar dari simulasi?">
        <p>Jawabanmu tidak akan disimpan.</p>
        <div className="row gap-s end">
          <button className="btn btn-secondary" onClick={() => setConfirmExit(false)}>
            Lanjut ujian
          </button>
          <button
            className="btn btn-danger"
            onClick={() => {
              stopSpeaking();
              onExit();
            }}
          >
            Keluar
          </button>
        </div>
      </Modal>
    </div>
  );
}

type SectionProps = { st: ExamState; setSt: Dispatch<SetStateAction<ExamState>> };

function ListenPlayer({ item, idx }: { item: ListenItem; idx: number }) {
  const [plays, setPlays] = useState(0);
  const [playing, setPlaying] = useState(false);
  const play = () => {
    if (plays >= 2) return;
    setPlays((p) => p + 1);
    setPlaying(true);
    speakSequence(
      item.script.map((l) => ({ text: l.de, voice: l.voice })),
      () => setPlaying(false),
    );
  };
  return (
    <button className={`btn ${playing ? 'btn-yellow' : 'btn-secondary'} btn-sm`} onClick={play} disabled={plays >= 2 || playing} aria-label={`Putar audio soal ${idx + 1}`}>
      {playing ? '🔊 Memutar…' : plays >= 2 ? '✔ Sudah diputar 2×' : `▶ Putar (${2 - plays}× lagi)`}
    </button>
  );
}

function HoerenSection({ st, setSt }: SectionProps) {
  const set = (i: number, v: number | boolean) => setSt((s) => ({ ...s, hoeren: s.hoeren.map((x, j) => (j === i ? v : x)) }));
  let lastTeil = 0;
  return (
    <div className="exam-section">
      <h2>🎧 Hören</h2>
      <Tr p={EXAM.hoeren.intro} as="de" block className="muted" />
      {EXAM.hoeren.items.map((it, i) => {
        const head = it.teil !== lastTeil;
        lastTeil = it.teil;
        return (
          <div key={i}>
            {head && <h3 className="teil">Teil {it.teil} {it.teil === 1 ? '— Gespräche' : it.teil === 2 ? '— Durchsagen (Richtig/Falsch)' : '— Telefonnachrichten'}</h3>}
            <div className="card exam-item">
              <div className="row between center-y wrap gap-s">
                <b>
                  {i + 1}. <Tr p={it.q} as="de" />
                </b>
                <ListenPlayer item={it} idx={i} />
              </div>
              {it.options ? (
                <div className="exam-options">
                  {it.options.map((o, oi) => (
                    <label key={oi} className={`exam-opt ${st.hoeren[i] === oi ? 'on' : ''}`}>
                      <input type="radio" name={`h${i}`} checked={st.hoeren[i] === oi} onChange={() => set(i, oi)} />
                      <span>{String.fromCharCode(97 + oi)}) {o}</span>
                    </label>
                  ))}
                </div>
              ) : (
                <RichtigFalsch value={st.hoeren[i] as boolean | null} onChange={(v) => set(i, v)} />
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function RichtigFalsch({ value, onChange }: { value: boolean | null; onChange: (v: boolean) => void }) {
  return (
    <div className="rf-btns">
      <button type="button" className={`rf ${value === true ? 'on' : ''}`} onClick={() => onChange(true)}>
        Richtig
      </button>
      <button type="button" className={`rf ${value === false ? 'on' : ''}`} onClick={() => onChange(false)}>
        Falsch
      </button>
    </div>
  );
}

function LesenSection({ st, setSt }: SectionProps) {
  const set = (i: number, v: number | boolean) => setSt((s) => ({ ...s, lesen: s.lesen.map((x, j) => (j === i ? v : x)) }));
  let n = 0;
  return (
    <div className="exam-section">
      <h2>📖 Lesen</h2>
      <Tr p={EXAM.lesen.intro} as="de" block className="muted" />
      {EXAM.lesen.texts.map((t, ti) => (
        <div key={ti}>
          <h3 className="teil">
            Teil {t.teil} — <Tr p={t.kind} as="de" />
          </h3>
          {t.lines.length > 0 && (
            <article className="reading-card">
              {t.lines.map((l, li) => (
                <p key={li}>
                  <Tr p={l} as="de" />
                </p>
              ))}
            </article>
          )}
          {t.items.map((item) => {
            const i = n++;
            return (
              <div key={i} className="card exam-item">
                <b>
                  {i + 1}. <Tr p={item.q} as="de" />
                </b>
                {item.options ? (
                  <div className="exam-options">
                    {item.options.map((o, oi) => (
                      <label key={oi} className={`exam-opt ${st.lesen[i] === oi ? 'on' : ''}`}>
                        <input type="radio" name={`l${i}`} checked={st.lesen[i] === oi} onChange={() => set(i, oi)} />
                        <span>
                          {String.fromCharCode(97 + oi)}) <Tr p={o} as="de" />
                        </span>
                      </label>
                    ))}
                  </div>
                ) : (
                  <RichtigFalsch value={st.lesen[i] as boolean | null} onChange={(v) => set(i, v)} />
                )}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}

function SchreibenSection({ st, setSt }: SectionProps) {
  const S = EXAM.schreiben;
  const words = st.letter.trim() ? st.letter.trim().split(/\s+/).length : 0;
  return (
    <div className="exam-section">
      <h2>✍️ Schreiben</h2>
      <h3 className="teil">Teil 1 — Formular</h3>
      <div className="card">
        {S.formIntro.map((p, i) => (
          <p key={i}>
            <Tr p={p} as="de" />
          </p>
        ))}
        <div className="form-grid">
          {S.form.map((f, i) => (
            <label key={i} className="form-row">
              <span>
                <Tr p={f.label} as="de" />
              </span>
              {f.prefilled ? (
                <input className="text-input" value={f.prefilled} disabled />
              ) : f.choices ? (
                <select className="select" value={st.form[i]} onChange={(e) => setSt((s) => ({ ...s, form: s.form.map((x, j) => (j === i ? e.target.value : x)) }))}>
                  <option value="">— pilih —</option>
                  {f.choices.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  className="text-input"
                  value={st.form[i]}
                  onChange={(e) => setSt((s) => ({ ...s, form: s.form.map((x, j) => (j === i ? e.target.value : x)) }))}
                  autoComplete="off"
                  spellCheck={false}
                />
              )}
            </label>
          ))}
        </div>
      </div>
      <h3 className="teil">Teil 2 — E-Mail</h3>
      <div className="card">
        {S.letter.situation.map((p, i) => (
          <p key={i}>
            <Tr p={p} as="de" />
          </p>
        ))}
        <ul className="points">
          {S.letter.points.map((p, i) => (
            <li key={i}>
              <Tr p={p} as="de" />
            </li>
          ))}
        </ul>
        <textarea className="text-area" rows={7} value={st.letter} onChange={(e) => setSt((s) => ({ ...s, letter: e.target.value }))} placeholder="Liebe Sara, …" lang="de" spellCheck={false} />
        <div className={`small ${words >= 30 ? 'ok-text' : 'muted'}`}>{words} kata (target ± 30)</div>
      </div>
    </div>
  );
}

function SpeakOrType({ value, onChange, rows = 3, placeholder }: { value: string; onChange: (v: string) => void; rows?: number; placeholder?: string }) {
  const [live, setLive] = useState(false);
  const [err, setErr] = useState('');
  const stopRef = useRef<(() => void) | null>(null);
  const supported = recognitionSupported();
  const start = () => {
    setErr('');
    setLive(true);
    const h = listenGerman(15000);
    stopRef.current = h.stop;
    h.promise
      .then((alts) => {
        if (alts[0]) onChange((value ? `${value.trim()} ` : '') + alts[0]);
        else setErr('Tidak ada suara terdengar.');
      })
      .catch(() => setErr('Mikrofon tidak tersedia atau izin ditolak — silakan ketik jawabanmu.'))
      .finally(() => setLive(false));
  };
  useEffect(() => () => stopRef.current?.(), []);
  return (
    <div className="speak-type">
      <textarea className="text-area" rows={rows} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} lang="de" spellCheck={false} />
      <div className="row gap-s center-y wrap">
        {supported && (
          <button type="button" className={`btn btn-sm ${live ? 'btn-yellow' : 'btn-secondary'}`} onClick={live ? () => stopRef.current?.() : start}>
            {live ? '⏹️ Berhenti' : '🎤 Ucapkan'}
          </button>
        )}
        <span className="muted small">{supported ? 'Ucapkan dengan mikrofon atau ketik jawabanmu.' : 'Browser tidak mendukung pengenalan suara — ketik jawabanmu.'}</span>
        {err && <span className="bad-text small">{err}</span>}
      </div>
    </div>
  );
}

function SprechenSection({ st, setSt }: SectionProps) {
  const S = EXAM.sprechen;
  return (
    <div className="exam-section">
      <h2>🎤 Sprechen</h2>
      <h3 className="teil">
        <Tr p={S.teil1.intro} as="de" />
      </h3>
      <div className="card">
        <div className="prompt-chips">
          {S.teil1.prompts.map((p, i) => (
            <span key={i} className="pill">
              <Tr p={p.label} as="de" />
            </span>
          ))}
        </div>
        <SpeakOrType value={st.s1} onChange={(v) => setSt((s) => ({ ...s, s1: v }))} rows={5} placeholder="Ich heiße … Ich bin … Jahre alt …" />
      </div>
      <h3 className="teil">
        <Tr p={S.teil2.intro} as="de" />
      </h3>
      {S.teil2.cards.map((c, i) => (
        <div key={i} className="card exam-item">
          <b className="speak-card">
            🃏 <Tr p={c.label} as="de" />
          </b>
          <SpeakOrType value={st.s2[i]} onChange={(v) => setSt((s) => ({ ...s, s2: s.s2.map((x, j) => (j === i ? v : x)) }))} rows={2} placeholder="Frage …?" />
        </div>
      ))}
      <h3 className="teil">
        <Tr p={S.teil3.intro} as="de" />
      </h3>
      {S.teil3.cards.map((c, i) => (
        <div key={i} className="card exam-item">
          <b className="speak-card">
            <span className="card-emoji">{c.emoji}</span> <Tr p={c.label} as="de" />
          </b>
          <SpeakOrType value={st.s3[i]} onChange={(v) => setSt((s) => ({ ...s, s3: s.s3.map((x, j) => (j === i ? v : x)) }))} rows={2} placeholder="Können Sie bitte …?" />
        </div>
      ))}
    </div>
  );
}

function verdict(points: number): Pair {
  if (points >= 20) return ['Sehr gut!', 'Sangat baik!'];
  if (points >= 15) return ['Gut gemacht.', 'Cukup baik.'];
  return ['Hier musst du noch üben.', 'Bagian ini masih perlu dilatih.'];
}

function ExamReport({ scored, st, onDone }: { scored: Scored; st: ExamState; onDone: () => void }) {
  const r = scored.result;
  const L = EXAM.schreiben.letter;
  return (
    <div className="page exam-report">
      {r.passed && <Confetti />}
      <div className="card report-hero">
        <Mascot mood={r.passed ? 'cheer' : 'think'} size={160} />
        <div>
          <span className="eyebrow">Hasil simulasi A1</span>
          <h1>
            {r.total}
            <small>/100</small>
          </h1>
          <b className={r.passed ? 'ok-text' : 'bad-text'}>{r.passed ? '🎉 Lulus simulasi (≥ 60 poin)' : 'Belum mencapai 60 poin — terus berlatih!'}</b>
          <div className="disclaimer small">
            ⚠️ <Tr p={MSG.disclaimer} as="id" />
          </div>
        </div>
      </div>

      <div className="report-grid">
        {ORDER.map((k) => {
          const s = r.sections[k];
          return (
            <div key={k} className="card report-sec">
              <div className="row between">
                <b>
                  {SECTION_INFO[k].icon} {SECTION_INFO[k].de}
                </b>
                <b>{s.points}/25</b>
              </div>
              <ProgressBar value={s.points} max={25} tone={s.points >= 15 ? 'green' : 'yellow'} />
              <div className="muted small">
                {s.correct}/{s.total} poin isi · <Tr p={verdict(s.points)} as="id" />
              </div>
            </div>
          );
        })}
      </div>

      {r.weakLevels.length > 0 && (
        <div className="card">
          <h3>📌 Rekomendasi materi untuk diulang</h3>
          <div className="row gap-s wrap">
            {r.weakLevels.map((l) => (
              <button key={l} className="btn btn-secondary" onClick={() => navigate(`/path/${l}`)}>
                {getLevel(l).icon} Level {l}: {getLevel(l).title[1]}
              </button>
            ))}
          </div>
        </div>
      )}

      <details className="card" open>
        <summary>
          <b>🎧 Pembahasan Hören</b>
        </summary>
        <ol className="answer-review">
          {EXAM.hoeren.items.map((it, i) => (
            <li key={i} className={scored.hoerenOk[i] ? 'ok' : 'bad'}>
              <b>
                <Tr p={it.q} as="de" />
              </b>
              <div className="small">
                Jawabanmu: {fmtAnswer(st.hoeren[i], it.options)} · Benar: <b>{fmtAnswer(it.answer, it.options)}</b>
              </div>
              <div className="script">
                {it.script.map((l, li) => (
                  <div key={li}>
                    🗣️ <Tr p={[l.de, l.id]} as="de" />
                  </div>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </details>

      <details className="card">
        <summary>
          <b>📖 Pembahasan Lesen</b>
        </summary>
        <ol className="answer-review">
          {READ_ITEMS.map(({ item }, i) => (
            <li key={i} className={scored.lesenOk[i] ? 'ok' : 'bad'}>
              <Tr p={item.q} as="de" />
              <div className="small">
                Jawabanmu: {fmtAnswer(st.lesen[i], item.options?.map((o) => o[0]))} · Benar: <b>{fmtAnswer(item.answer, item.options?.map((o) => o[0]))}</b>
              </div>
            </li>
          ))}
        </ol>
      </details>

      <details className="card">
        <summary>
          <b>✍️ Pembahasan Schreiben</b>
        </summary>
        <ul className="answer-review">
          {EXAM.schreiben.form.map((f, i) =>
            f.answers ? (
              <li key={i} className={scored.formOk[i] ? 'ok' : 'bad'}>
                <Tr p={f.label} as="de" />: {st.form[i] || '—'} {scored.formOk[i] ? '✓' : `→ ${f.answers[0]}`}
              </li>
            ) : null,
          )}
        </ul>
        <p>
          E-mail: {scored.letter.words} kata · poin isi {scored.letter.points}/10 · salam pembuka {scored.letter.greeting ? '✓' : '✗'} · salam penutup {scored.letter.closing ? '✓' : '✗'}
        </p>
        <ul className="answer-review">
          {L.points.map((p, i) => (
            <li key={i} className={scored.letter.covered[i] ? 'ok' : 'bad'}>
              <Tr p={p} as="de" /> {scored.letter.covered[i] ? '✓' : '— belum terlihat di jawabanmu'}
            </li>
          ))}
        </ul>
        <div className="model">
          <b>Contoh jawaban:</b> <Tr p={L.model} as="de" />
        </div>
      </details>

      <details className="card">
        <summary>
          <b>🎤 Pembahasan Sprechen</b>
        </summary>
        <p className="small">Teil 1 — perkenalan: {scored.s1Ok.filter(Boolean).length}/{scored.s1Ok.length} poin terpenuhi</p>
        <div className="prompt-chips">
          {EXAM.sprechen.teil1.prompts.map((p, i) => (
            <span key={i} className={`pill ${scored.s1Ok[i] ? 'pill-ok' : 'pill-bad'}`}>
              {scored.s1Ok[i] ? '✓' : '✗'} {p.label[0]}
            </span>
          ))}
        </div>
        <div className="model">
          <b>Contoh:</b> <Tr p={EXAM.sprechen.teil1.model} as="de" />
        </div>
        <ul className="answer-review">
          {EXAM.sprechen.teil2.cards.map((c, i) => (
            <li key={i} className={scored.s2Ok[i] ? 'ok' : 'bad'}>
              {c.label[0]} — jawabanmu: “{st.s2[i] || '—'}” · contoh: <Tr p={c.sample} as="de" />
            </li>
          ))}
          {EXAM.sprechen.teil3.cards.map((c, i) => (
            <li key={`t3-${i}`} className={scored.s3Ok[i] ? 'ok' : 'bad'}>
              {c.emoji} {c.label[0]} — jawabanmu: “{st.s3[i] || '—'}” · contoh: <Tr p={c.sample} as="de" />
            </li>
          ))}
        </ul>
      </details>

      <div className="row gap-s wrap">
        <button className="btn btn-primary btn-lg" onClick={onDone}>
          Selesai
        </button>
        <button className="btn btn-secondary" onClick={() => navigate('/dashboard')}>
          Ke beranda
        </button>
      </div>
    </div>
  );

  function fmtAnswer(a: number | boolean | null, options?: string[]) {
    if (a === null || a === undefined) return '—';
    if (typeof a === 'boolean') return a ? 'Richtig' : 'Falsch';
    return options ? `${String.fromCharCode(97 + a)}) ${options[a]}` : String(a);
  }
}

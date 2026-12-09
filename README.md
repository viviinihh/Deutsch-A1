# Deutsch Journey 🇩🇪

Platform belajar bahasa Jerman **A1** yang interaktif, dengan penjelasan dalam **bahasa Indonesia**.
10 level × 50 bagian = **500 bagian**: 100 topik, 800 kosakata, sekitar 2.500 kalimat dua bahasa, kamus per kata (±3.400 entri), 10 jenis latihan, gamifikasi, dan simulasi ujian A1.

> ⚠️ Simulasi ujian di aplikasi ini **bukan ujian resmi**. Menyelesaikan platform ini tidak otomatis memberikan Goethe-Zertifikat.

---

## Fitur

- **Klik per kata.** Setiap kata di kalimat Jerman maupun Indonesia (penjelasan, kosakata, contoh, soal, umpan balik) bisa diklik untuk melihat artinya:
  - kata Jerman → arti Indonesia, kata Indonesia → padanan Jerman;
  - bentuk dasar kata (*bist* → *sein*, *Häuser* → jamak dari *das Haus*), jamak kata benda, akhiran *-nya/-ku/-mu*, kata ulang;
  - frasa (*Guten Morgen*, *Wie geht's?*) dan kata kerja terpisah (*stehe … auf* → *aufstehen*), lengkap dengan sorotan kata yang berkaitan;
  - angka, jam, harga, dan tanggal dibaca dalam bahasa Jerman (*18:30* → *achtzehn Uhr dreißig*);
  - tombol 🔊/🐢 untuk audio, ‹ › untuk pindah ke kata sebelum/berikutnya, dan *Arti seluruh kalimat* bila perlu.
  - Membuka arti kata di soal **sebelum** menjawab dihitung sebagai petunjuk: XP soal itu menjadi setengah. Saat simulasi ujian, fitur ini dimatikan.
- **Kurikulum A1 bertahap** (tiap level 10 topik × 5 bagian: Pelajari → Latihan → Dengar → Baca → Ulasan/Checkpoint/Ujian akhir):
  1. Alfabet & Pelafalan
  2. Salam & Perkenalan Diri
  3. Negara, Bahasa & Pekerjaan
  4. Artikel, Gender & Kata Benda
  5. Kata Ganti, *sein* & *haben*
  6. Kata Kerja & Struktur Kalimat
  7. Bertanya & Menjawab
  8. Keluarga, Makanan & Belanja
  9. Waktu, Tanggal & Petunjuk Arah
  10. Ulasan A1 & Persiapan Ujian
- **10 jenis latihan:** pilihan ganda, isi bagian kosong, susun kata, cocokkan kata, terjemahkan, mendengarkan (audio Jerman), membaca, lengkapi kalimat, berbicara (pengenalan suara), menulis. Setiap jawaban mendapat umpan balik langsung plus penjelasan bila salah. Ejaan *ae/oe/ue/ss* diterima dengan catatan, kesalahan artikel dan huruf kapital diberi tahu.
- **Gamifikasi:** XP, streak harian, 5 hati (+1 tiap 30 menit), 22 lencana, target harian, persentase progres, papan peringkat, dan latihan ulang dari jawaban yang salah.
- **Jalur belajar:** bagian terbuka berurutan. Checkpoint dan ujian akhir level butuh skor ≥ 70%. *Tes lompat* dengan skor ≥ 80% membuka semua bagian sebelumnya.
- **Simulasi ujian A1:** Hören, Lesen, Schreiben, Sprechen (masing-masing 25 poin), laporan per bagian, dan rekomendasi level yang perlu diulang.
- **Responsif:** nyaman di HP (navigasi bawah) dan di laptop (sidebar). Bisa ditambahkan ke layar utama HP (*Add to Home Screen*).

---

## Deploy ke Vercel

### Cara A — lewat GitHub (disarankan)

1. Buat repository baru (kosong) di GitHub, lalu unggah isi folder ini:

   ```bash
   cd deutsch-journey
   git init
   git add .
   git commit -m "Deutsch Journey"
   git branch -M main
   git remote add origin https://github.com/USERNAME/deutsch-journey.git
   git push -u origin main
   ```

2. Buka [vercel.com](https://vercel.com) → **Add New… → Project** → pilih repository tadi → **Import**.
3. Pengaturan sudah terbaca otomatis dari `vercel.json` (Framework **Vite**, Build Command `npm run build`, Output Directory `dist`). Klik **Deploy**.
4. Selesai. Setiap `git push` ke `main` akan men-deploy ulang secara otomatis.

### Cara B — Vercel CLI

```bash
npm install -g vercel
cd deutsch-journey
vercel          # login + deploy preview
vercel --prod   # deploy ke production
```

> Butuh Node.js **20.19 atau lebih baru** (Vercel memakai versi yang sesuai secara bawaan).
> Routing memakai hash (`/#/dashboard`), jadi semua halaman aman dibuka langsung atau di-refresh tanpa konfigurasi tambahan.

---

## Menjalankan di komputer

```bash
npm install
npm run dev            # http://localhost:5173
npm run build          # cek tipe TypeScript + build ke dist/
npm run preview        # coba hasil build
npm run check:content  # validasi seluruh konten kurikulum
npm run check:lexicon  # pastikan setiap kata yang tampil punya arti di kamus
npm run check          # keduanya sekaligus
```

---

## Struktur proyek

```
deutsch-journey/
├─ index.html, vite.config.ts, vercel.json, tsconfig.json
├─ public/                     favicon, manifest (PWA ringan), tempat file audio rekaman
├─ scripts/check-content.ts    validator konten (struktur, duplikat, drill, contoh menulis)
├─ scripts/check-lexicon.ts    validator kamus (setiap kata yang tampil harus punya arti)
├─ supabase/schema.sql         skema database untuk backend (opsional)
├─ docs/BACKEND.md             panduan menghubungkan ke Supabase
└─ src/
   ├─ content/                 LAPISAN KONTEN
   │  ├─ levels/level01…10.ts  10 topik per level: penjelasan, tabel, kosakata, contoh, teks, tugas menulis, drill
   │  ├─ curriculum.ts         500 bagian, urutan, jenis bagian, ambang lulus
   │  ├─ exam.ts               soal simulasi ujian A1 (orisinal)
   │  ├─ badges.ts, ui.ts      lencana dan teks antarmuka dua bahasa
   │  ├─ types.ts
   │  └─ lexicon/              KAMUS PER KATA: de-*.ts (Jerman → Indonesia), id-*.ts (Indonesia → Jerman)
   ├─ engine/                  MESIN KUIS: pembuat soal, pemeriksa jawaban, lexicon.ts (pencari arti kata)
   ├─ services/
   │  ├─ storage/              LAPISAN DATA: ProgressRepository + LocalRepository (localStorage)
   │  ├─ auth/                 akun (profil lokal; bisa diganti Supabase Auth)
   │  ├─ progress/             aturan XP, streak, hati, unlock, lencana (fungsi murni)
   │  └─ audio/                TTS Jerman, efek suara, pengenalan suara
   ├─ state/AppState.tsx       state global aplikasi
   ├─ components/              UI: Translate (klik per kata), latihan, layout, maskot
   ├─ pages/                   Beranda, Peta Belajar, Pelajaran, Latihan, Kosakata, Ujian, Pencapaian, Peringkat, Profil
   └─ styles/app.css           sistem desain (hijau, krem, kuning hangat)
```

---

## Cara kerja konten

Setiap kalimat disimpan sebagai pasangan `[jerman, indonesia]`:

```ts
examples: [
  ['Der Zug hat zehn Minuten Verspätung.', 'Kereta terlambat sepuluh menit.'],
],
```

Komponen `<Tr>` memecah kalimat menjadi kata yang bisa diklik. Arti tiap kata diambil dari kamus di `src/content/lexicon/` (ditambah seluruh kosakata kurikulum), sedangkan pasangan kalimatnya dipakai untuk tombol *Arti seluruh kalimat*.

**Format kamus** (satu baris satu entri):

```
das Haus = rumah | Häuser          # kata benda: bentuk pertama = jamak
wohnen* = tinggal                  # * = kata kerja beraturan, konjugasi dibuat otomatis
sprechen = berbicara | spreche sprichst spricht sprach gesprochen sprich
klein~ = kecil | kleiner           # ~ = kata sifat, akhiran -e/-en/-er/-es/-em otomatis
Guten Morgen = selamat pagi        # lebih dari satu kata = frasa
rumah = das Haus                   # (id-*.ts) Indonesia → Jerman
```

Kata kerja terpisah dikenali otomatis dari kata dasarnya (*aufstehen* + *stehen* → *stehe … auf*).

**Mengubah atau menambah materi:** edit `src/content/levels/levelXX.ts`, lalu jalankan `npm run check:content`. Validator memeriksa antara lain:

- tiap level tepat 10 topik, tiap topik ≥ 6 kosakata dan ≥ 4 contoh, tanpa duplikat;
- drill pilihan ganda: jawaban benar ditulis di urutan pertama (diacak saat tampil);
- drill isian: tepat satu `___`;
- contoh jawaban menulis harus lolos penilai otomatis sendiri.

Setelah menambah materi, jalankan juga `npm run check:lexicon`: daftar kata yang belum punya arti akan ditampilkan.

Soal latihan dibuat otomatis oleh `src/engine/generate.ts` dari kosakata, contoh, teks, dan drill tiap topik, sehingga setiap percobaan ulang menghasilkan variasi soal yang berbeda.

---

## Audio

- Audio Jerman memakai **suara bawaan perangkat** (Web Speech API, `de-DE`). Hasil terbaik di Chrome, Edge, dan Safari. Di Android, pastikan data suara Jerman terpasang (*Pengaturan → Text-to-speech*).
- **Rekaman asli (opsional):** taruh file di `public/audio/`, lalu daftarkan di `AUDIO_MANIFEST` (`src/services/audio/audio.ts`). Rekaman selalu diutamakan dibanding suara sintetis.
- **Latihan berbicara** memakai pengenalan suara browser (Chrome/Edge). Jika tidak tersedia, latihan beralih ke penilaian mandiri.

---

## Data & privasi

- Progres disimpan di **localStorage** browser, per perangkat dan per browser. Tidak ada data yang dikirim ke server.
- Untuk pindah perangkat (misalnya laptop ke HP): **Profil → Ekspor progres (.json)**, lalu **Impor progres** di perangkat lain.
- Untuk akun online, sinkronisasi antar-perangkat, dan peringkat global, ikuti `docs/BACKEND.md` (Supabase). Halaman lain tidak perlu diubah, cukup ganti repository di `src/services/storage/index.ts`.

---

## Catatan

- Penilaian otomatis untuk menulis dan berbicara bersifat **perkiraan**: memeriksa kata kunci, panjang jawaban, dan kemiripan ucapan, bukan pengganti penilaian guru.
- Pengaturan di Profil: target harian, efek suara, kecepatan suara Jerman, **Hati tak terbatas**, dan **Mode jelajah** (membuka semua level untuk melihat-lihat).

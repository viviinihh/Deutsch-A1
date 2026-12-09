import type { LevelContent } from '../types';

const level: LevelContent = {
  n: 10,
  title: ['A1-Wiederholung & Prüfungsvorbereitung', 'Ulasan A1 & Persiapan Ujian'],
  icon: '🎓',
  goal: [
    'Du trainierst alle vier Prüfungsteile – Hören, Lesen, Schreiben, Sprechen – und wiederholst die wichtigste A1-Grammatik.',
    'Kamu melatih keempat bagian ujian — mendengar, membaca, menulis, berbicara — dan mengulang tata bahasa A1 yang terpenting.',
  ],
  topics: [
    // 1 ─────────────────────────────────────────────────────────────
    {
      title: ['Hören: Durchsagen verstehen', 'Menyimak: memahami pengumuman'],
      explain: [
        ['In der Prüfung hört man kurze Durchsagen, zum Beispiel am Bahnhof oder im Kaufhaus.', 'Dalam ujian kamu akan mendengar pengumuman singkat, misalnya di stasiun atau pusat perbelanjaan.'],
        ['Lies zuerst die Aufgabe, dann weißt du, worauf du achten musst: Zeit, Ort oder Zahl?', 'Baca soalnya lebih dulu, supaya kamu tahu apa yang harus diperhatikan: waktu, tempat, atau angka?'],
        ['Du musst nicht jedes Wort verstehen – achte auf die wichtigen Informationen.', 'Kamu tidak perlu memahami setiap kata — fokus pada informasi penting.'],
        ['Typische Wörter sind: Achtung, Gleis, Verspätung, Abfahrt und Ausgang.', 'Kata-kata yang sering muncul: Achtung (perhatian), Gleis (jalur), Verspätung (keterlambatan), Abfahrt (keberangkatan), Ausgang (pintu keluar).'],
      ],
      vocab: [
        ['die Durchsage', 'pengumuman'],
        ['Achtung!', 'Perhatian!'],
        ['die Verspätung', 'keterlambatan'],
        ['ausfallen', 'dibatalkan (tidak beroperasi)'],
        ['der Ausgang', 'pintu keluar'],
        ['die Kundin', 'pelanggan (wanita)'],
        ['das Erdgeschoss', 'lantai dasar'],
        ['der Stock', 'lantai (tingkat)'],
      ],
      examples: [
        ['Achtung an Gleis vier!', 'Perhatian di jalur empat!'],
        ['Der Zug hat zehn Minuten Verspätung.', 'Kereta terlambat sepuluh menit.'],
        ['Der Bus fällt heute aus.', 'Bus hari ini dibatalkan.'],
        ['Die Kasse ist im Erdgeschoss.', 'Kasirnya ada di lantai dasar.'],
        ['Die Schuhe finden Sie im zweiten Stock.', 'Sepatu bisa Anda temukan di lantai dua.'],
        ['Bitte benutzen Sie den Ausgang links.', 'Silakan gunakan pintu keluar sebelah kiri.'],
      ],
      text: {
        title: ['Durchsage im Kaufhaus', 'Pengumuman di pusat perbelanjaan'],
        lines: [
          ['Liebe Kundinnen und Kunden, heute haben wir ein Sonderangebot.', 'Para pelanggan yang terhormat, hari ini kami punya penawaran khusus.'],
          ['Alle Jacken kosten nur die Hälfte – im dritten Stock.', 'Semua jaket hanya setengah harga — di lantai tiga.'],
          ['Das Angebot gilt nur bis 18 Uhr.', 'Penawaran ini hanya berlaku sampai pukul 18.'],
        ],
        checks: [
          ['Die Jacken sind im dritten Stock.', 'Jaket-jaketnya ada di lantai tiga.', true],
          ['Das Angebot gilt bis 20 Uhr.', 'Penawaran berlaku sampai pukul 20.', false],
        ],
      },
      writing: {
        prompt: ['Notiere die wichtigen Informationen: „Der Zug nach Bonn fährt heute von Gleis 5.“', 'Catat informasi pentingnya: “Der Zug nach Bonn fährt heute von Gleis 5.”'],
        model: ['Zug nach Bonn, Gleis 5', 'kereta ke Bonn, jalur 5'],
        keys: [['bonn'], ['gleis 5', 'gleis fünf']],
        min: 3,
      },
      drills: [
        { t: 'mc', q: ['Was bedeutet „Der Zug hat Verspätung“?', 'Apa arti “Der Zug hat Verspätung”?'], o: ['Keretanya terlambat.', 'Keretanya dibatalkan.', 'Keretanya tepat waktu.'], ol: 'id' },
        { t: 'mc', q: ['Was ist das „Erdgeschoss“?', 'Apa itu “Erdgeschoss”?'], o: ['lantai dasar', 'lantai paling atas', 'ruang bawah tanah'], ol: 'id' },
        { t: 'mc', q: ['___ an Gleis drei!', 'Perhatian di jalur tiga!'], o: ['Achtung', 'Ausgang', 'Abfahrt'] },
        { t: 'fill', q: ['Der Bus fällt heute ___. (dibatalkan)', 'Bus hari ini dibatalkan.'], a: ['aus'] },
        { t: 'mc', q: ['Was ist eine gute Strategie beim Hören?', 'Apa strategi yang baik saat menyimak?'], o: ['Zuerst die Aufgabe lesen.', 'Jedes Wort übersetzen.', 'Nichts lesen und nur hören.'] },
      ],
    },
    // 2 ─────────────────────────────────────────────────────────────
    {
      title: ['Hören: Nachrichten am Telefon', 'Menyimak: pesan telepon'],
      explain: [
        ['Auf dem Anrufbeantworter hört man oft: Wer ruft an? Was ist los? Was soll man tun?', 'Pada pesan telepon biasanya terdengar: siapa yang menelepon? ada apa? apa yang harus dilakukan?'],
        ['Typisch sind Sätze wie „Hier ist …“, „Ruf mich bitte zurück.“ oder „Meine Nummer ist …“.', 'Ungkapan khasnya: “Hier ist …” (ini …), “Ruf mich bitte zurück.” (tolong telepon balik), atau “Meine Nummer ist …”.'],
        ['Achte besonders auf Zahlen, Uhrzeiten und Tage.', 'Perhatikan terutama angka, jam, dan hari.'],
        ['Oft ändert sich etwas: „nicht am Montag, sondern am Dienstag“.', 'Sering ada perubahan: “nicht am Montag, sondern am Dienstag” (bukan Senin, melainkan Selasa).'],
      ],
      vocab: [
        ['die Nachricht', 'pesan'],
        ['der Anrufbeantworter', 'mesin penjawab telepon'],
        ['zurückrufen', 'menelepon balik'],
        ['Hier ist …', 'Ini … (saat menelepon)'],
        ['sondern', 'melainkan'],
        ['Bescheid sagen', 'memberi kabar'],
        ['erreichen', 'berhasil menghubungi'],
        ['die Mailbox', 'kotak suara'],
      ],
      examples: [
        ['Hallo, hier ist Jana.', 'Halo, ini Jana.'],
        ['Ruf mich bitte zurück.', 'Tolong telepon aku balik.'],
        ['Der Kurs ist nicht am Montag, sondern am Dienstag.', 'Kursusnya bukan hari Senin, melainkan hari Selasa.'],
        ['Sag mir bitte Bescheid.', 'Tolong kabari aku.'],
        ['Ich kann dich nicht erreichen.', 'Aku tidak bisa menghubungimu.'],
        ['Bitte sprechen Sie nach dem Ton.', 'Silakan berbicara setelah bunyi nada.'],
      ],
      text: {
        title: ['Eine Nachricht für Herrn Weber', 'Pesan untuk Pak Weber'],
        lines: [
          ['Guten Tag, Herr Weber, hier ist Frau Klein von der Autowerkstatt.', 'Selamat siang, Pak Weber, ini Bu Klein dari bengkel mobil.'],
          ['Ihr Auto ist leider nicht heute fertig, sondern erst morgen. Sie können es ab zehn Uhr abholen.', 'Sayangnya mobil Anda tidak selesai hari ini, melainkan baru besok. Anda bisa mengambilnya mulai pukul sepuluh.'],
          ['Bitte rufen Sie uns zurück.', 'Silakan telepon kami balik.'],
        ],
        checks: [
          ['Herr Weber kann das Auto heute abholen.', 'Pak Weber bisa mengambil mobilnya hari ini.', false],
          ['Herr Weber soll zurückrufen.', 'Pak Weber diminta menelepon balik.', true],
        ],
      },
      writing: {
        prompt: ['Du bist Tom. Hinterlass Lisa eine kurze Nachricht: Sie soll zurückrufen.', 'Kamu adalah Tom. Tinggalkan pesan singkat untuk Lisa: dia diminta menelepon balik.'],
        model: ['Hallo Lisa, hier ist Tom. Ruf mich bitte zurück. Danke!', 'Halo Lisa, ini Tom. Tolong telepon aku balik. Terima kasih!'],
        keys: [['hier ist'], ['zurück']],
        min: 6,
      },
      drills: [
        { t: 'mc', q: ['Hallo, ___ ist Jana.', 'Halo, ini Jana.'], o: ['hier', 'da', 'wer'] },
        { t: 'mc', q: ['Nicht am Montag, ___ am Dienstag.', 'Bukan hari Senin, melainkan hari Selasa.'], o: ['sondern', 'aber', 'oder'], e: ['Nach „nicht …“ korrigiert man mit „sondern“.', 'Setelah “nicht …”, koreksinya memakai “sondern”.'] },
        { t: 'fill', q: ['Ruf mich bitte ___.', 'Tolong telepon aku balik.'], a: ['zurück'] },
        { t: 'mc', q: ['Worauf achtet man bei Telefonnachrichten besonders?', 'Apa yang terutama diperhatikan pada pesan telepon?'], o: ['auf Zahlen und Uhrzeiten', 'auf die Musik im Hintergrund', 'auf die Farben'] },
        { t: 'mc', q: ['Sag mir bitte ___.', 'Tolong kabari aku.'], o: ['Bescheid', 'Nachricht', 'zurück'] },
      ],
    },
    // 3 ─────────────────────────────────────────────────────────────
    {
      title: ['Lesen: E-Mails und Briefe', 'Membaca: e-mail dan surat'],
      explain: [
        ['Informelle E-Mails beginnen mit „Liebe …“, „Lieber …“ oder „Hallo …“.', 'E-mail santai dimulai dengan “Liebe …” (untuk wanita), “Lieber …” (untuk pria), atau “Hallo …”.'],
        ['Formelle E-Mails beginnen mit „Sehr geehrte Frau …“ oder „Sehr geehrter Herr …“.', 'E-mail formal dimulai dengan “Sehr geehrte Frau …” atau “Sehr geehrter Herr …”.'],
        ['Am Ende steht informell „Viele Grüße“, formell „Mit freundlichen Grüßen“.', 'Penutupnya: santai “Viele Grüße”, formal “Mit freundlichen Grüßen”.'],
        ['Frag dich beim Lesen: Wer schreibt? Warum? Was soll man machen?', 'Saat membaca, tanyakan: siapa yang menulis? mengapa? apa yang harus dilakukan?'],
      ],
      vocab: [
        ['der Betreff', 'perihal (subjek e-mail)'],
        ['Sehr geehrte …', 'Yth. … (untuk wanita)'],
        ['Sehr geehrter …', 'Yth. … (untuk pria)'],
        ['Mit freundlichen Grüßen', 'Hormat saya'],
        ['Liebe Grüße', 'Salam akrab'],
        ['der Anhang', 'lampiran'],
        ['die Einladung', 'undangan'],
        ['schicken', 'mengirim'],
      ],
      examples: [
        ['Sehr geehrte Frau Schulz, vielen Dank für Ihre E-Mail.', 'Yth. Ibu Schulz, terima kasih banyak atas e-mail Anda.'],
        ['Im Anhang finden Sie das Formular.', 'Dalam lampiran Anda akan menemukan formulirnya.'],
        ['Lieber Tom, danke für die Einladung!', 'Tom yang baik, terima kasih atas undangannya!'],
        ['Ich schicke dir die Einladung.', 'Aku mengirimkan undangannya kepadamu.'],
        ['Ich habe eine Frage zum Kurs.', 'Saya punya pertanyaan tentang kursus.'],
      ],
      text: {
        title: ['E-Mail von der Sprachschule', 'E-mail dari sekolah bahasa'],
        lines: [
          ['Betreff: Ihr Deutschkurs', 'Perihal: Kursus bahasa Jerman Anda'],
          ['Sehr geehrter Herr Santoso, Ihr Kurs A1.2 beginnt am Montag, den 4. März, um 18 Uhr in Raum 12.', 'Yth. Bapak Santoso, kursus A1.2 Anda dimulai hari Senin, 4 Maret, pukul 18.00 di ruang 12.'],
          ['Bitte bringen Sie Ihr Kursbuch mit. Mit freundlichen Grüßen, Ihre Sprachschule Lingua', 'Mohon bawa buku kursus Anda. Hormat kami, Sekolah Bahasa Lingua'],
        ],
        checks: [
          ['Der Kurs beginnt um 18 Uhr.', 'Kursus dimulai pukul 18.00.', true],
          ['Herr Santoso braucht kein Buch.', 'Pak Santoso tidak perlu membawa buku.', false],
          ['Der Kurs ist in Raum 12.', 'Kursus diadakan di ruang 12.', true],
        ],
      },
      writing: {
        prompt: ['Schreib Anrede und Gruß für eine formelle E-Mail an Herrn Bauer.', 'Tulis salam pembuka dan penutup e-mail formal untuk Pak Bauer.'],
        model: ['Sehr geehrter Herr Bauer, … Mit freundlichen Grüßen', 'Yth. Bapak Bauer, … Hormat saya'],
        keys: [['sehr geehrter herr bauer'], ['mit freundlichen grüßen']],
        min: 6,
      },
      drills: [
        { t: 'mc', q: ['Wie beginnt eine formelle E-Mail an eine Frau?', 'Bagaimana awal e-mail formal untuk seorang wanita?'], o: ['Sehr geehrte Frau Weber,', 'Liebe Frau Weber,', 'Hallo Weber,'] },
        { t: 'mc', q: ['Wie endet eine formelle E-Mail?', 'Bagaimana akhir e-mail formal?'], o: ['Mit freundlichen Grüßen', 'Bis dann!', 'Tschüss!'] },
        { t: 'mc', q: ['___ Lukas, wie geht es dir?', 'Lukas yang baik, apa kabarmu?'], o: ['Lieber', 'Liebe', 'Lieben'], e: ['Für einen Mann: „Lieber …“.', 'Untuk pria: “Lieber …”.'] },
        { t: 'fill', q: ['Im ___ finden Sie das Formular. (lampiran)', 'Dalam lampiran Anda akan menemukan formulirnya.'], a: ['Anhang'] },
        { t: 'mc', q: ['Vielen Dank für Ihre ___.', 'Terima kasih banyak atas e-mail Anda.'], o: ['E-Mail', 'Gruß', 'Betreff'] },
      ],
    },
    // 4 ─────────────────────────────────────────────────────────────
    {
      title: ['Lesen: Schilder und Anzeigen', 'Membaca: papan dan iklan'],
      explain: [
        ['In der Prüfung liest man kurze Texte: Schilder, Aushänge und Anzeigen.', 'Dalam ujian kamu membaca teks pendek: papan petunjuk, pengumuman, dan iklan.'],
        ['Wichtige Wörter auf Schildern sind Eingang, Ausgang, geöffnet, geschlossen und verboten.', 'Kata penting pada papan: Eingang (masuk), Ausgang (keluar), geöffnet (buka), geschlossen (tutup), verboten (dilarang).'],
        ['Bei Anzeigen sucht man die passende Information für eine Situation.', 'Pada iklan, carilah informasi yang cocok untuk situasi tertentu.'],
        ['Achte auf Öffnungszeiten, Preise und Tage.', 'Perhatikan jam buka, harga, dan hari.'],
      ],
      vocab: [
        ['der Eingang', 'pintu masuk'],
        ['der Notausgang', 'pintu darurat'],
        ['geöffnet', 'buka'],
        ['verboten', 'dilarang'],
        ['die Öffnungszeiten', 'jam buka'],
        ['das Sonderangebot', 'penawaran khusus'],
        ['zu vermieten', 'disewakan'],
        ['der Aufzug', 'lift'],
      ],
      examples: [
        ['Der Eingang ist links.', 'Pintu masuk ada di sebelah kiri.'],
        ['Rauchen verboten!', 'Dilarang merokok!'],
        ['Montag bis Freitag von neun bis achtzehn Uhr geöffnet.', 'Buka Senin sampai Jumat pukul sembilan sampai delapan belas.'],
        ['Der Aufzug ist leider kaputt.', 'Sayangnya liftnya rusak.'],
        ['Zimmer zu vermieten.', 'Kamar disewakan.'],
        ['Heute Sonderangebot: Kaffee nur ein Euro!', 'Penawaran khusus hari ini: kopi hanya satu euro!'],
      ],
      text: {
        title: ['Schilder in der Stadt', 'Papan-papan di kota'],
        lines: [
          ['An der Bibliothek steht: „Öffnungszeiten: Dienstag bis Samstag, 10 bis 19 Uhr.“', 'Di perpustakaan tertulis: “Jam buka: Selasa sampai Sabtu, pukul 10–19.”'],
          ['An der Bäckerei steht: „Heute wegen Krankheit geschlossen.“', 'Di toko roti tertulis: “Hari ini tutup karena sakit.”'],
          ['Im Park steht: „Hunde bitte an die Leine!“', 'Di taman tertulis: “Anjing harap diikat dengan tali!”'],
        ],
        checks: [
          ['Die Bibliothek ist am Montag geschlossen.', 'Perpustakaan tutup pada hari Senin.', true],
          ['Die Bäckerei ist heute geöffnet.', 'Toko roti buka hari ini.', false],
        ],
      },
      writing: {
        prompt: ['Schreib ein Schild für dein Geschäft: geöffnet Montag bis Samstag, 8 bis 20 Uhr.', 'Buat papan untuk tokomu: buka Senin sampai Sabtu, pukul 8 sampai 20.'],
        model: ['Öffnungszeiten: Montag bis Samstag von 8 bis 20 Uhr geöffnet.', 'Jam buka: Senin sampai Sabtu pukul 8 sampai 20.'],
        keys: [['montag'], ['samstag'], ['uhr']],
        min: 5,
      },
      drills: [
        { t: 'mc', q: ['Was bedeutet „Rauchen verboten“?', 'Apa arti “Rauchen verboten”?'], o: ['Dilarang merokok', 'Boleh merokok', 'Area merokok'], ol: 'id' },
        { t: 'mc', q: ['Wo geht man in ein Gebäude hinein?', 'Lewat mana orang masuk ke sebuah gedung?'], o: ['durch den Eingang', 'durch den Ausgang', 'durch den Notausgang'] },
        { t: 'mc', q: ['Das Geschäft ist heute ___. Morgen sind wir wieder da.', 'Toko hari ini tutup. Besok kami buka lagi.'], o: ['geschlossen', 'geöffnet', 'verboten'] },
        { t: 'fill', q: ['Wohnung zu ___. (disewakan)', 'Apartemen disewakan.'], a: ['vermieten'] },
        { t: 'mc', q: ['Die Bibliothek ist von Dienstag bis Samstag geöffnet. Wann ist sie geschlossen?', 'Perpustakaan buka Selasa sampai Sabtu. Kapan tutupnya?'], o: ['am Sonntag und am Montag', 'am Dienstag', 'am Samstag'] },
      ],
    },
    // 5 ─────────────────────────────────────────────────────────────
    {
      title: ['Schreiben: Formulare ausfüllen', 'Menulis: mengisi formulir'],
      explain: [
        ['Im ersten Teil der Schreibprüfung füllt man ein Formular für eine Person aus.', 'Pada bagian pertama ujian menulis, kamu mengisi formulir untuk seseorang.'],
        ['Lies den Text genau und suche die Informationen: Name, Alter, Adresse, Beruf.', 'Baca teksnya dengan teliti dan cari informasinya: nama, umur, alamat, pekerjaan.'],
        ['Man schreibt nur kurze Antworten, keine ganzen Sätze.', 'Tulis jawaban singkat saja, bukan kalimat lengkap.'],
        ['Beim Ankreuzen markiert man ein Kästchen.', 'Saat mencentang (ankreuzen), tandai satu kotak.'],
      ],
      vocab: [
        ['die Postleitzahl', 'kode pos'],
        ['die Staatsangehörigkeit', 'kewarganegaraan'],
        ['das Geschlecht', 'jenis kelamin'],
        ['männlich', 'laki-laki'],
        ['weiblich', 'perempuan'],
        ['ankreuzen', 'mencentang'],
        ['Ort, Datum', 'tempat, tanggal'],
        ['die Anmeldung', 'pendaftaran'],
      ],
      examples: [
        ['Bitte kreuzen Sie an.', 'Silakan centang.'],
        ['Meine Postleitzahl ist 50667.', 'Kode pos saya 50667.'],
        ['Die Anmeldung ist bis Freitag möglich.', 'Pendaftaran bisa dilakukan sampai hari Jumat.'],
        ['Schreiben Sie bitte in Druckbuchstaben.', 'Silakan tulis dengan huruf cetak.'],
        ['Vergessen Sie die Unterschrift nicht.', 'Jangan lupa tanda tangannya.'],
        ['Meine Staatsangehörigkeit ist indonesisch.', 'Kewarganegaraan saya Indonesia.'],
      ],
      text: {
        title: ['Anmeldung zum Sportkurs', 'Pendaftaran kursus olahraga'],
        lines: [
          ['Maria López, 34 Jahre, kommt aus Mexiko und wohnt in der Lindenstraße 8 in 10115 Berlin.', 'Maria López, 34 tahun, berasal dari Meksiko dan tinggal di Lindenstraße 8, 10115 Berlin.'],
          ['Sie möchte einen Yogakurs am Abend machen.', 'Dia ingin mengikuti kursus yoga di malam hari.'],
          ['Sie bezahlt mit Karte.', 'Dia membayar dengan kartu.'],
        ],
        checks: [
          ['Maria wohnt in Berlin.', 'Maria tinggal di Berlin.', true],
          ['Maria möchte morgens Yoga machen.', 'Maria ingin yoga di pagi hari.', false],
          ['Maria bezahlt bar.', 'Maria membayar tunai.', false],
        ],
      },
      writing: {
        prompt: ['Fülle für Maria aus: Herkunftsland, Wohnort, Kurszeit.', 'Isilah untuk Maria: negara asal, tempat tinggal, waktu kursus.'],
        model: ['Mexiko, Berlin, abends', 'Meksiko, Berlin, malam hari'],
        keys: [['mexiko'], ['berlin'], ['abend']],
        min: 3,
      },
      drills: [
        { t: 'mc', q: ['Was schreibt man bei „Geschlecht“ für eine Frau?', 'Apa yang ditulis pada “Geschlecht” untuk wanita?'], o: ['weiblich', 'männlich', 'ledig'] },
        { t: 'mc', q: ['Was ist die Postleitzahl in „10115 Berlin“?', 'Manakah kode pos dalam “10115 Berlin”?'], o: ['10115', 'Berlin', '115'] },
        { t: 'mc', q: ['Bitte kreuzen Sie ___.', 'Silakan centang.'], o: ['an', 'aus', 'auf'] },
        { t: 'fill', q: ['Maria kommt aus Mexiko. Herkunftsland: ___', 'Maria berasal dari Meksiko. Negara asal: …'], a: ['Mexiko'] },
        { t: 'mc', q: ['Was schreibt man in ein Formular?', 'Apa yang ditulis di formulir?'], o: ['kurze Informationen', 'lange Geschichten', 'Fragen an den Leser'] },
      ],
    },
    // 6 ─────────────────────────────────────────────────────────────
    {
      title: ['Schreiben: Kurze Nachrichten', 'Menulis: pesan singkat'],
      explain: [
        ['Im zweiten Teil schreibt man eine kurze Nachricht mit etwa 30 Wörtern.', 'Pada bagian kedua kamu menulis pesan singkat sekitar 30 kata.'],
        ['Die Aufgabe hat drei Punkte. Schreib zu jedem Punkt ein bis zwei Sätze.', 'Tugasnya punya tiga poin. Tulis satu atau dua kalimat untuk setiap poin.'],
        ['Vergiss Anrede und Gruß nicht: „Liebe Sara, …“ und „Viele Grüße, …“.', 'Jangan lupa salam pembuka dan penutup: “Liebe Sara, …” dan “Viele Grüße, …”.'],
        ['Benutze einfache Sätze und Wörter, die du sicher kennst.', 'Pakai kalimat sederhana dan kata-kata yang sudah pasti kamu kuasai.'],
      ],
      vocab: [
        ['einladen', 'mengundang'],
        ['die Party', 'pesta'],
        ['mitbringen', 'membawa serta'],
        ['sich entschuldigen', 'meminta maaf'],
        ['feiern', 'merayakan'],
        ['krank sein', 'sedang sakit'],
        ['Viele Grüße', 'Salam hangat'],
        ['Ich freue mich.', 'Saya senang (menantikannya).'],
      ],
      examples: [
        ['Ich lade dich zu meiner Party ein.', 'Aku mengundangmu ke pestaku.'],
        ['Kannst du einen Salat mitbringen?', 'Bisakah kamu membawa salad?'],
        ['Leider kann ich nicht kommen.', 'Sayangnya aku tidak bisa datang.'],
        ['Entschuldigung, ich bin krank.', 'Maaf, aku sedang sakit.'],
        ['Wir feiern am Samstag.', 'Kami merayakannya pada hari Sabtu.'],
        ['Ich freue mich auf dich!', 'Aku menantikan kedatanganmu!'],
      ],
      text: {
        title: ['Eine Absage', 'Penolakan undangan'],
        lines: [
          ['Liebe Nina, vielen Dank für die Einladung!', 'Nina yang baik, terima kasih banyak atas undangannya!'],
          ['Leider kann ich am Samstag nicht kommen, denn meine Eltern besuchen mich.', 'Sayangnya aku tidak bisa datang hari Sabtu, karena orang tuaku mengunjungiku.'],
          ['Können wir uns nächste Woche treffen? Viele Grüße, Tim', 'Bisakah kita bertemu minggu depan? Salam hangat, Tim'],
        ],
        checks: [
          ['Tim kann am Samstag nicht kommen.', 'Tim tidak bisa datang hari Sabtu.', true],
          ['Tims Freunde besuchen ihn.', 'Teman-teman Tim mengunjunginya.', false],
        ],
      },
      writing: {
        prompt: ['Sag eine Einladung ab: Dank, Grund und neuer Vorschlag (etwa 20 Wörter).', 'Tolak sebuah undangan: terima kasih, alasan, dan usulan baru (sekitar 20 kata).'],
        model: [
          'Liebe Nina, danke für die Einladung. Leider kann ich nicht kommen, denn ich muss arbeiten. Treffen wir uns am Sonntag? Viele Grüße, Tim',
          'Nina yang baik, terima kasih atas undangannya. Sayangnya aku tidak bisa datang karena harus bekerja. Bagaimana kalau kita bertemu hari Minggu? Salam hangat, Tim',
        ],
        keys: [['danke'], ['leider', 'nicht kommen'], ['grüße', 'gruß', 'bis bald']],
        min: 15,
      },
      drills: [
        { t: 'mc', q: ['Was schreibt man am Ende einer Nachricht an eine Freundin?', 'Apa yang ditulis di akhir pesan untuk seorang teman?'], o: ['Viele Grüße', 'Sehr geehrte Damen und Herren', 'Betreff'] },
        { t: 'mc', q: ['Ich ___ dich zu meiner Party ein.', 'Aku mengundangmu ke pestaku.'], o: ['lade', 'lädst', 'laden'] },
        { t: 'mc', q: ['Kannst du Getränke ___?', 'Bisakah kamu membawa minuman?'], o: ['mitbringen', 'bringst mit', 'mitbringst'] },
        { t: 'fill', q: ['___ kann ich nicht kommen. (sayangnya)', 'Sayangnya aku tidak bisa datang.'], a: ['Leider'] },
        { t: 'mc', q: ['Wie viele Wörter schreibt man im zweiten Teil ungefähr?', 'Berapa kira-kira jumlah kata pada bagian kedua?'], o: ['etwa 30', 'etwa 300', 'etwa 3'] },
      ],
    },
    // 7 ─────────────────────────────────────────────────────────────
    {
      title: ['Sprechen Teil 1: Sich vorstellen', 'Berbicara bagian 1: memperkenalkan diri'],
      explain: [
        ['Im ersten Teil stellst du dich vor. Auf einem Blatt stehen Stichwörter.', 'Pada bagian pertama kamu memperkenalkan diri. Di lembar soal ada kata-kata kunci.'],
        ['Die Stichwörter sind Name, Alter, Land, Wohnort, Sprachen, Beruf und Hobby.', 'Kata kuncinya: nama, umur, negara, tempat tinggal, bahasa, pekerjaan, dan hobi.'],
        ['Danach musst du oft deinen Namen buchstabieren oder eine Zahl sagen.', 'Setelah itu kamu sering diminta mengeja nama atau menyebut angka, misalnya nomor telepon.'],
        ['Sprich in ganzen Sätzen, langsam und deutlich.', 'Bicaralah dengan kalimat lengkap, pelan, dan jelas.'],
      ],
      vocab: [
        ['das Stichwort', 'kata kunci'],
        ['der Wohnort', 'tempat tinggal'],
        ['deutlich', 'jelas'],
        ['die Prüfung', 'ujian'],
        ['die Prüferin', 'penguji (wanita)'],
        ['das Blatt', 'lembar kertas'],
        ['der Teilnehmer', 'peserta'],
        ['der Teil', 'bagian'],
      ],
      examples: [
        ['Ich heiße Budi Santoso.', 'Nama saya Budi Santoso.'],
        ['Ich bin dreißig Jahre alt.', 'Saya berumur tiga puluh tahun.'],
        ['Ich komme aus Indonesien und wohne in Bandung.', 'Saya berasal dari Indonesia dan tinggal di Bandung.'],
        ['Ich spreche Indonesisch, Englisch und ein bisschen Deutsch.', 'Saya berbicara bahasa Indonesia, Inggris, dan sedikit bahasa Jerman.'],
        ['Ich bin Ingenieur von Beruf.', 'Pekerjaan saya insinyur.'],
        ['Mein Hobby ist Fotografieren.', 'Hobi saya memotret.'],
      ],
      text: {
        title: ['In der Prüfung', 'Dalam ujian'],
        lines: [
          ['Prüferin: „Bitte stellen Sie sich vor.“', 'Penguji: “Silakan perkenalkan diri Anda.”'],
          ['Teilnehmer: „Mein Name ist Budi Santoso. Ich bin 30 Jahre alt und komme aus Indonesien. Ich wohne in Bandung und arbeite als Ingenieur.“', 'Peserta: “Nama saya Budi Santoso. Saya berumur 30 tahun dan berasal dari Indonesia. Saya tinggal di Bandung dan bekerja sebagai insinyur.”'],
          ['Prüferin: „Danke. Können Sie bitte Ihren Familiennamen buchstabieren?“', 'Penguji: “Terima kasih. Bisakah Anda mengeja nama keluarga Anda?”'],
        ],
        checks: [
          ['Budi arbeitet als Ingenieur.', 'Budi bekerja sebagai insinyur.', true],
          ['Budi wohnt in Jakarta.', 'Budi tinggal di Jakarta.', false],
        ],
      },
      writing: {
        prompt: ['Stell dich vor wie in der Prüfung: Name, Alter, Land, Wohnort, Sprachen, Beruf, Hobby.', 'Perkenalkan diri seperti dalam ujian: nama, umur, negara, tempat tinggal, bahasa, pekerjaan, hobi.'],
        model: [
          'Ich heiße Dewi. Ich bin 25 Jahre alt. Ich komme aus Indonesien und wohne in Surabaya. Ich spreche Indonesisch und Englisch. Ich bin Lehrerin. Mein Hobby ist Lesen.',
          'Nama saya Dewi. Saya berumur 25 tahun. Saya berasal dari Indonesia dan tinggal di Surabaya. Saya berbicara bahasa Indonesia dan Inggris. Saya guru. Hobi saya membaca.',
        ],
        keys: [['ich heiße', 'mein name ist'], ['jahre'], ['komme aus'], ['wohne'], ['spreche'], ['hobby']],
        min: 20,
      },
      drills: [
        { t: 'mc', q: ['Welches Stichwort gehört nicht zu Teil 1?', 'Kata kunci mana yang tidak termasuk bagian 1?'], o: ['Lieblingsfilm', 'Wohnort', 'Sprachen'] },
        { t: 'mc', q: ['Ich ___ dreißig Jahre alt.', 'Saya berumur tiga puluh tahun.'], o: ['bin', 'habe', 'heiße'] },
        { t: 'mc', q: ['Ich komme ___ Indonesien.', 'Saya berasal dari Indonesia.'], o: ['aus', 'in', 'nach'] },
        { t: 'fill', q: ['Ich ___ in Bandung. (tinggal)', 'Saya tinggal di Bandung.'], a: ['wohne'] },
        { t: 'mc', q: ['Mein ___ ist Fotografieren.', 'Hobi saya memotret.'], o: ['Hobby', 'Beruf', 'Wohnort'] },
      ],
    },
    // 8 ─────────────────────────────────────────────────────────────
    {
      title: ['Sprechen Teil 2: Fragen stellen', 'Berbicara bagian 2: mengajukan pertanyaan'],
      explain: [
        ['Im zweiten Teil bekommst du Karten mit einem Thema und einem Wort, zum Beispiel „Essen – Frühstück“.', 'Pada bagian kedua kamu mendapat kartu dengan tema dan satu kata, misalnya “Essen – Frühstück”.'],
        ['Du stellst eine Frage mit diesem Wort: „Was isst du zum Frühstück?“', 'Kamu membuat pertanyaan dengan kata itu: “Was isst du zum Frühstück?”'],
        ['Dann antwortet die andere Person und stellt dir eine Frage.', 'Lalu peserta lain menjawab dan balik mengajukan pertanyaan kepadamu.'],
        ['Benutze W-Fragen oder Ja/Nein-Fragen – beides ist richtig.', 'Gunakan pertanyaan W atau pertanyaan ya/tidak — keduanya benar.'],
      ],
      vocab: [
        ['das Thema', 'tema'],
        ['die Karte', 'kartu'],
        ['das Frühstück', 'sarapan'],
        ['der Sport', 'olahraga'],
        ['das Lieblingsessen', 'makanan favorit'],
        ['am liebsten', 'paling suka'],
        ['der Partner', 'mitra, pasangan latihan'],
        ['die Partnerin', 'mitra (wanita)'],
      ],
      examples: [
        ['Was isst du zum Frühstück?', 'Kamu sarapan apa?'],
        ['Machst du gern Sport?', 'Kamu suka berolahraga?'],
        ['Was ist dein Lieblingsessen?', 'Apa makanan favoritmu?'],
        ['Was trinkst du am liebsten?', 'Minuman apa yang paling kamu suka?'],
        ['Wo kaufst du ein?', 'Kamu berbelanja di mana?'],
        ['Wann stehst du am Wochenende auf?', 'Kapan kamu bangun pada akhir pekan?'],
      ],
      text: {
        title: ['Thema: Freizeit', 'Tema: waktu luang'],
        lines: [
          ['Karte: „Freizeit – Kino“. Ana fragt: „Gehst du gern ins Kino?“', 'Kartu: “Freizeit – Kino”. Ana bertanya: “Kamu suka pergi ke bioskop?”'],
          ['Ben antwortet: „Ja, sehr gern. Ich gehe jeden Freitag ins Kino.“', 'Ben menjawab: “Ya, suka sekali. Aku pergi ke bioskop setiap Jumat.”'],
          ['Dann fragt Ben mit seiner Karte „Freizeit – Sport“: „Machst du gern Sport?“', 'Lalu Ben bertanya dengan kartunya “Freizeit – Sport”: “Kamu suka berolahraga?”'],
        ],
        checks: [
          ['Ben geht jeden Freitag ins Kino.', 'Ben pergi ke bioskop setiap Jumat.', true],
          ['Bens Karte ist „Freizeit – Musik“.', 'Kartu Ben adalah “Freizeit – Musik”.', false],
        ],
      },
      writing: {
        prompt: ['Thema „Essen“: Schreib zwei Fragen mit den Wörtern „Frühstück“ und „Obst“.', 'Tema “Essen”: tulis dua pertanyaan dengan kata “Frühstück” dan “Obst”.'],
        model: ['Was isst du zum Frühstück? Isst du gern Obst?', 'Kamu sarapan apa? Kamu suka makan buah?'],
        keys: [['frühstück'], ['obst']],
        min: 6,
      },
      drills: [
        { t: 'mc', q: ['Karte: „Essen – Frühstück“. Welche Frage passt?', 'Kartu: “Essen – Frühstück”. Pertanyaan mana yang cocok?'], o: ['Was isst du zum Frühstück?', 'Wie heißt du?', 'Wo wohnst du?'] },
        { t: 'mc', q: ['Karte: „Freizeit – Sport“. Welche Frage passt?', 'Kartu: “Freizeit – Sport”. Pertanyaan mana yang cocok?'], o: ['Machst du gern Sport?', 'Hast du Hunger?', 'Wie spät ist es?'] },
        { t: 'mc', q: ['Was trinkst du am ___?', 'Minuman apa yang paling kamu suka?'], o: ['liebsten', 'gern', 'lieber'] },
        { t: 'fill', q: ['___ isst du zum Frühstück? – Brot mit Käse.', 'Kamu sarapan apa? – Roti dengan keju.'], a: ['Was'] },
        { t: 'mc', q: ['___ du gern ins Kino?', 'Apakah kamu suka pergi ke bioskop?'], o: ['Gehst', 'Geht', 'Gehen'] },
      ],
    },
    // 9 ─────────────────────────────────────────────────────────────
    {
      title: ['Sprechen Teil 3: Bitten formulieren', 'Berbicara bagian 3: membuat permintaan'],
      explain: [
        ['Im dritten Teil siehst du Bilder und formulierst eine Bitte.', 'Pada bagian ketiga kamu melihat gambar dan membuat sebuah permintaan.'],
        ['Höfliche Bitten sind zum Beispiel: „Können Sie bitte das Fenster öffnen?“ oder „Gib mir bitte das Salz.“', 'Contoh permintaan sopan: “Können Sie bitte das Fenster öffnen?” atau “Gib mir bitte das Salz.”'],
        ['Der Imperativ mit „du“ hat keine Endung: Komm! Gib! Hilf!', 'Bentuk perintah untuk “du” tanpa akhiran: Komm! (datang!) Gib! (beri!) Hilf! (bantu!)'],
        ['Mit „Sie“ steht das Verb vorne: Kommen Sie bitte! Helfen Sie mir bitte!', 'Untuk “Sie”, kata kerja di depan: Kommen Sie bitte! Helfen Sie mir bitte!'],
        ['Die andere Person reagiert: „Ja, gern.“, „Natürlich.“ oder „Hier, bitte.“', 'Peserta lain menanggapi: “Ja, gern.”, “Natürlich.”, atau “Hier, bitte.”'],
      ],
      table: {
        head: ['Infinitif', 'du', 'Sie'],
        rows: [
          ['kommen', 'Komm bitte!', 'Kommen Sie bitte!'],
          ['geben', 'Gib mir bitte das Salz!', 'Geben Sie mir bitte das Salz!'],
          ['helfen', 'Hilf mir bitte!', 'Helfen Sie mir bitte!'],
          ['öffnen', 'Öffne bitte das Fenster!', 'Öffnen Sie bitte das Fenster!'],
        ],
      },
      vocab: [
        ['der Imperativ', 'bentuk perintah'],
        ['das Salz', 'garam'],
        ['der Pfeffer', 'merica'],
        ['anmachen', 'menyalakan'],
        ['ausmachen', 'mematikan'],
        ['das Licht', 'lampu, cahaya'],
        ['leise', 'pelan (suara)'],
        ['Hier, bitte.', 'Ini, silakan.'],
      ],
      examples: [
        ['Gib mir bitte das Salz.', 'Tolong berikan garamnya kepadaku.'],
        ['Können Sie bitte das Fenster öffnen?', 'Bisakah Anda membuka jendela?'],
        ['Mach bitte das Licht an.', 'Tolong nyalakan lampunya.'],
        ['Sprechen Sie bitte leise.', 'Mohon berbicara dengan suara pelan.'],
        ['Hilf mir bitte!', 'Tolong bantu aku!'],
        ['Kommen Sie bitte herein.', 'Silakan masuk.'],
      ],
      text: {
        title: ['Bitten im Alltag', 'Permintaan sehari-hari'],
        lines: [
          ['Am Tisch: „Kannst du mir bitte den Pfeffer geben?“ – „Hier, bitte.“', 'Di meja makan: “Bisakah kamu memberiku mericanya?” – “Ini, silakan.”'],
          ['Im Büro: „Machen Sie bitte das Licht aus.“ – „Ja, natürlich.“', 'Di kantor: “Tolong matikan lampunya.” – “Ya, tentu.”'],
          ['Im Zug: „Können Sie bitte leiser sprechen?“ – „Oh, Entschuldigung!“', 'Di kereta: “Bisakah Anda berbicara lebih pelan?” – “Oh, maaf!”'],
        ],
        checks: [
          ['Im Büro soll man das Licht ausmachen.', 'Di kantor lampunya diminta dimatikan.', true],
          ['Am Tisch möchte die Person Salz.', 'Di meja orang itu ingin garam.', false],
        ],
      },
      writing: {
        prompt: ['Bild: ein Fenster. Formuliere eine höfliche Bitte mit „Können Sie …?“.', 'Gambar: sebuah jendela. Buat permintaan sopan dengan “Können Sie …?”.'],
        model: ['Können Sie bitte das Fenster öffnen?', 'Bisakah Anda membuka jendela?'],
        keys: [['können sie'], ['fenster']],
        min: 4,
      },
      drills: [
        { t: 'mc', q: ['Wie heißt der Imperativ von „geben“ mit „du“?', 'Apa bentuk perintah “geben” untuk “du”?'], o: ['Gib!', 'Gebe!', 'Gibst!'], e: ['geben → du gibst → Gib!', 'geben → du gibst → Gib!'] },
        { t: 'mc', q: ['___ Sie bitte herein!', 'Silakan masuk!'], o: ['Kommen', 'Komm', 'Kommt'] },
        { t: 'mc', q: ['Mach bitte das Licht ___. Es ist dunkel.', 'Tolong nyalakan lampunya. Gelap.'], o: ['an', 'aus', 'auf'] },
        { t: 'fill', q: ['___ mir bitte! (helfen, du)', 'Tolong bantu aku!'], a: ['Hilf'] },
        { t: 'mc', q: ['Jemand gibt dir etwas. Was sagt er dabei?', 'Seseorang memberimu sesuatu. Apa yang dia ucapkan?'], o: ['Hier, bitte.', 'Gute Nacht.', 'Wie bitte?'] },
      ],
    },
    // 10 ────────────────────────────────────────────────────────────
    {
      title: ['Grammatik-Wiederholung A1', 'Ulasan tata bahasa A1'],
      explain: [
        ['Das Verb steht im Aussagesatz auf Position 2, in Ja/Nein-Fragen auf Position 1.', 'Kata kerja berada di posisi 2 dalam kalimat pernyataan dan di posisi 1 dalam pertanyaan ya/tidak.'],
        ['„Sein“ und „haben“ sind unregelmäßig: ich bin, du bist, er ist – ich habe, du hast, er hat.', '“Sein” dan “haben” tidak beraturan: ich bin, du bist, er ist – ich habe, du hast, er hat.'],
        ['Im Akkusativ ändert sich nur der maskuline Artikel: den, einen, keinen.', 'Pada akusatif hanya artikel maskulin yang berubah: den, einen, keinen.'],
        ['Bei Modalverben und trennbaren Verben steht der zweite Teil am Ende.', 'Pada kata kerja modal dan kata kerja terpisah, bagian keduanya berada di akhir kalimat.'],
        ['Nomen schreibt man groß, und jedes Nomen hat einen Artikel: der, die oder das.', 'Kata benda ditulis dengan huruf besar, dan setiap kata benda punya artikel: der, die, atau das.'],
      ],
      vocab: [
        ['die Grammatik', 'tata bahasa'],
        ['die Wiederholung', 'pengulangan, ulasan'],
        ['der Fehler', 'kesalahan'],
        ['üben', 'berlatih'],
        ['wichtig', 'penting'],
        ['bestehen', 'lulus (ujian)'],
        ['das Zertifikat', 'sertifikat'],
        ['Viel Erfolg!', 'Semoga sukses!'],
      ],
      examples: [
        ['Ich übe jeden Tag Grammatik.', 'Saya berlatih tata bahasa setiap hari.'],
        ['Morgen habe ich eine Prüfung.', 'Besok saya ada ujian.'],
        ['Kannst du mir bei den Hausaufgaben helfen?', 'Bisakah kamu membantuku mengerjakan PR?'],
        ['Ich möchte die Prüfung bestehen.', 'Saya ingin lulus ujian.'],
        ['Aus Fehlern lernt man.', 'Kita belajar dari kesalahan.'],
        ['Viel Erfolg bei der Prüfung!', 'Semoga sukses dalam ujian!'],
      ],
      text: {
        title: ['Kurz vor der Prüfung', 'Menjelang ujian'],
        lines: [
          ['Lina lernt seit sechs Monaten Deutsch. Nächste Woche hat sie die A1-Prüfung.', 'Lina sudah enam bulan belajar bahasa Jerman. Minggu depan dia ujian A1.'],
          ['Jeden Abend übt sie Hören und Sprechen mit einer App.', 'Setiap malam dia berlatih mendengar dan berbicara dengan sebuah aplikasi.'],
          ['Ihre Lehrerin sagt: „Keine Angst! Du kannst schon viel. Viel Erfolg!“', 'Gurunya berkata: “Jangan takut! Kamu sudah bisa banyak. Semoga sukses!”'],
        ],
        checks: [
          ['Lina lernt seit einem Jahr Deutsch.', 'Lina sudah setahun belajar bahasa Jerman.', false],
          ['Lina übt jeden Abend.', 'Lina berlatih setiap malam.', true],
        ],
      },
      writing: {
        prompt: ['Korrigiere die Fehler: „Ich habe 25 Jahre. Heute ich lerne Deutsch.“', 'Perbaiki kesalahannya: “Ich habe 25 Jahre. Heute ich lerne Deutsch.”'],
        model: ['Ich bin 25 Jahre alt. Heute lerne ich Deutsch.', 'Saya berumur 25 tahun. Hari ini saya belajar bahasa Jerman.'],
        keys: [['ich bin 25'], ['heute lerne ich']],
        min: 6,
      },
      drills: [
        { t: 'mc', q: ['Welcher Satz ist richtig?', 'Kalimat mana yang benar?'], o: ['Heute lerne ich Deutsch.', 'Heute ich lerne Deutsch.', 'Ich heute lerne Deutsch.'] },
        { t: 'mc', q: ['Ich kaufe ___ Rock. (der Rock)', 'Saya membeli sebuah rok.'], o: ['einen', 'ein', 'eine'], e: ['der Rock → Akkusativ: einen Rock.', 'der Rock → akusatif: einen Rock.'] },
        { t: 'mc', q: ['Er ___ heute nicht kommen. (können)', 'Hari ini dia tidak bisa datang.'], o: ['kann', 'kannst', 'können'] },
        { t: 'mc', q: ['Wir stehen um sechs Uhr ___.', 'Kami bangun pukul enam.'], o: ['auf', 'an', 'ein'] },
        { t: 'fill', q: ['Du ___ sehr gut Deutsch! (sprechen)', 'Kamu berbicara bahasa Jerman dengan sangat baik!'], a: ['sprichst'] },
      ],
    },
  ],
};

export default level;

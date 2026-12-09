import type { LevelContent } from '../types';

const level: LevelContent = {
  n: 7,
  title: ['Fragen & Antworten', 'Bertanya & Menjawab'],
  icon: '❓',
  goal: [
    'Du stellst W-Fragen und Ja/Nein-Fragen, antwortest kurz, bittest höflich und fragst nach, wenn du etwas nicht verstehst.',
    'Kamu bisa mengajukan pertanyaan W dan ya/tidak, menjawab singkat, meminta dengan sopan, dan bertanya ulang saat tidak mengerti.',
  ],
  topics: [
    // 1 ─────────────────────────────────────────────────────────────
    {
      title: ['Wer? Was?', 'Siapa? Apa?'],
      explain: [
        ['W-Fragen beginnen mit einem Fragewort. Das Verb steht auf Position 2.', 'Pertanyaan W dimulai dengan kata tanya. Kata kerja berada di posisi 2.'],
        ['Mit „Wer?“ fragt man nach Personen: Wer ist das? – Das ist mein Bruder.', 'Dengan “Wer?” kita menanyakan orang: Wer ist das? – Itu saudara laki-lakiku.'],
        ['Mit „Was?“ fragt man nach Sachen oder Tätigkeiten: Was ist das? Was machst du?', 'Dengan “Was?” kita menanyakan benda atau kegiatan: Was ist das? Was machst du?'],
        ['Bei W-Fragen geht die Stimme am Ende meistens nach unten.', 'Pada pertanyaan W, intonasi di akhir biasanya turun.'],
      ],
      table: {
        head: ['Kata tanya', 'Arti', 'Contoh'],
        speak: [0, 2],
        rows: [
          ['Wer?', 'siapa', 'Wer ist das?'],
          ['Was?', 'apa', 'Was machst du?'],
        ],
      },
      vocab: [
        ['wer', 'siapa'],
        ['was', 'apa'],
        ['das Fragewort', 'kata tanya'],
        ['die Antwort', 'jawaban'],
        ['die Mitbewohnerin', 'teman serumah (wanita)'],
        ['gerade', 'sedang, baru saja'],
        ['das Geschenk', 'hadiah'],
        ['das Paket', 'paket'],
      ],
      examples: [
        ['Wer ist das?', 'Siapa itu?'],
        ['Das ist meine Mitbewohnerin.', 'Itu teman serumahku.'],
        ['Was machst du gerade?', 'Kamu sedang apa?'],
        ['Was ist das? Ein Geschenk?', 'Apa itu? Hadiah?'],
        ['Wer kommt heute Abend?', 'Siapa yang datang nanti malam?'],
        ['Was trinkst du?', 'Kamu minum apa?'],
      ],
      text: {
        title: ['Eine Überraschung', 'Sebuah kejutan'],
        lines: [
          ['„Wer ist an der Tür?“ – „Das ist der Postbote.“', '“Siapa di pintu?” – “Itu tukang pos.”'],
          ['„Was bringt er?“ – „Ein Paket für dich!“', '“Dia bawa apa?” – “Sebuah paket untukmu!”'],
          ['„Was ist im Paket?“ – „Ein Geschenk von Oma!“', '“Apa isi paketnya?” – “Hadiah dari nenek!”'],
        ],
        checks: [
          ['Der Postbote bringt ein Paket.', 'Tukang pos membawa paket.', true],
          ['Das Geschenk ist von Opa.', 'Hadiahnya dari kakek.', false],
        ],
      },
      writing: {
        prompt: ['Schreib zwei Fragen: eine mit „Wer“ und eine mit „Was“.', 'Tulis dua pertanyaan: satu dengan “Wer” dan satu dengan “Was”.'],
        model: ['Wer ist das? Was machst du?', 'Siapa itu? Kamu sedang apa?'],
        keys: [['wer'], ['was']],
        min: 4,
      },
      drills: [
        { t: 'mc', q: ['___ ist das? – Das ist Frau Lange.', 'Siapa itu? – Itu Bu Lange.'], o: ['Wer', 'Was', 'Wo'] },
        { t: 'mc', q: ['___ machst du? – Ich koche.', 'Kamu sedang apa? – Aku memasak.'], o: ['Was', 'Wer', 'Wie'] },
        { t: 'mc', q: ['___ trinkst du? – Kaffee.', 'Kamu minum apa? – Kopi.'], o: ['Was', 'Wer', 'Woher'] },
        { t: 'mc', q: ['Welche Frage passt zu: „Das ist mein Onkel.“?', 'Pertanyaan mana yang cocok untuk: “Itu pamanku.”?'], o: ['Wer ist das?', 'Was ist das?', 'Wo ist das?'] },
        { t: 'fill', q: ['___ kommt heute? – Anna und Tim.', 'Siapa yang datang hari ini? – Anna dan Tim.'], a: ['Wer'] },
      ],
    },
    // 2 ─────────────────────────────────────────────────────────────
    {
      title: ['Wo? Woher? Wohin?', 'Di mana? Dari mana? Ke mana?'],
      explain: [
        ['„Wo?“ fragt nach dem Ort: Wo bist du? – Ich bin im Park.', '“Wo?” menanyakan tempat: Wo bist du? – Saya di taman.'],
        ['„Woher?“ fragt nach der Herkunft: Woher kommst du? – Aus Bali.', '“Woher?” menanyakan asal: Woher kommst du? – Dari Bali.'],
        ['„Wohin?“ fragt nach der Richtung: Wohin fährst du? – Nach Köln.', '“Wohin?” menanyakan arah atau tujuan: Wohin fährst du? – Ke Köln.'],
        ['Tipp: Wo = di mana, Woher = dari mana, Wohin = ke mana.', 'Tips: Wo = di mana, Woher = dari mana, Wohin = ke mana.'],
      ],
      table: {
        head: ['Kata tanya', 'Arti', 'Contoh jawaban'],
        speak: [0, 2],
        rows: [
          ['Wo?', 'di mana', 'im Park, in Köln'],
          ['Woher?', 'dari mana', 'aus Bali'],
          ['Wohin?', 'ke mana', 'nach Köln, ins Kino'],
        ],
      },
      vocab: [
        ['wohin', 'ke mana'],
        ['der Park', 'taman'],
        ['das Kino', 'bioskop'],
        ['der Bahnhof', 'stasiun'],
        ['der Flughafen', 'bandara'],
        ['die Bibliothek', 'perpustakaan'],
        ['das Schwimmbad', 'kolam renang'],
        ['unterwegs', 'dalam perjalanan'],
      ],
      examples: [
        ['Wo bist du jetzt?', 'Kamu di mana sekarang?'],
        ['Ich bin am Bahnhof.', 'Saya di stasiun.'],
        ['Wohin fährst du?', 'Kamu mau ke mana?'],
        ['Ich fahre zum Flughafen.', 'Saya pergi ke bandara.'],
        ['Woher kommt der Zug?', 'Kereta itu datang dari mana?'],
        ['Wir gehen heute ins Kino.', 'Hari ini kami pergi ke bioskop.'],
      ],
      text: {
        title: ['Am Telefon', 'Di telepon'],
        lines: [
          ['„Hallo Mia, wo bist du?“ – „Ich bin noch in der Bibliothek.“', '“Halo Mia, kamu di mana?” – “Aku masih di perpustakaan.”'],
          ['„Und wohin gehst du dann?“ – „Ins Schwimmbad. Kommst du mit?“', '“Lalu kamu mau ke mana?” – “Ke kolam renang. Kamu ikut?”'],
          ['„Ja, gern! Bis gleich!“', '“Ya, mau! Sampai sebentar lagi!”'],
        ],
        checks: [
          ['Mia ist in der Bibliothek.', 'Mia ada di perpustakaan.', true],
          ['Mia geht dann ins Kino.', 'Lalu Mia pergi ke bioskop.', false],
        ],
      },
      writing: {
        prompt: ['Frag einen Freund, wo er wohnt und wohin er heute geht.', 'Tanyakan kepada temanmu di mana dia tinggal dan ke mana dia pergi hari ini.'],
        model: ['Wo wohnst du? Wohin gehst du heute?', 'Kamu tinggal di mana? Kamu pergi ke mana hari ini?'],
        keys: [['wo wohnst du'], ['wohin']],
        min: 5,
      },
      drills: [
        { t: 'mc', q: ['___ wohnst du? – In Bandung.', 'Kamu tinggal di mana? – Di Bandung.'], o: ['Wo', 'Woher', 'Wohin'] },
        { t: 'mc', q: ['___ kommst du? – Aus Medan.', 'Kamu berasal dari mana? – Dari Medan.'], o: ['Woher', 'Wo', 'Wohin'] },
        { t: 'mc', q: ['___ fährst du? – Nach Berlin.', 'Kamu mau ke mana? – Ke Berlin.'], o: ['Wohin', 'Wo', 'Woher'] },
        { t: 'mc', q: ['Welche Frage passt zu: „Ins Kino.“?', 'Pertanyaan mana yang cocok untuk: “Ke bioskop.”?'], o: ['Wohin gehst du?', 'Wo bist du?', 'Woher kommst du?'] },
        { t: 'fill', q: ['___ ist der Bahnhof? – Dort links.', 'Di mana stasiunnya? – Di sana sebelah kiri.'], a: ['Wo'] },
      ],
    },
    // 3 ─────────────────────────────────────────────────────────────
    {
      title: ['Wann? Wie? Wie viel?', 'Kapan? Bagaimana? Berapa?'],
      explain: [
        ['„Wann?“ fragt nach der Zeit: Wann kommst du? – Um sechs Uhr.', '“Wann?” menanyakan waktu: Wann kommst du? – Pukul enam.'],
        ['„Wie?“ fragt nach Art und Weise: Wie heißt du? Wie ist das Wetter?', '“Wie?” menanyakan cara atau keadaan: Wie heißt du? Wie ist das Wetter?'],
        ['„Wie viel?“ fragt nach Menge oder Preis: Wie viel kostet das?', '“Wie viel?” menanyakan jumlah atau harga: Wie viel kostet das?'],
        ['„Wie viele?“ benutzt man mit Plural: Wie viele Kinder hast du?', '“Wie viele?” dipakai dengan kata benda jamak: Wie viele Kinder hast du?'],
        ['Weitere Fragen mit „wie“: Wie alt? Wie lange? Wie oft?', 'Pertanyaan lain dengan “wie”: Wie alt? (berapa umur) Wie lange? (berapa lama) Wie oft? (seberapa sering)'],
      ],
      vocab: [
        ['wann', 'kapan'],
        ['wie', 'bagaimana'],
        ['wie viel', 'berapa (jumlah, harga)'],
        ['wie viele', 'berapa banyak (jamak)'],
        ['wie lange', 'berapa lama'],
        ['wie oft', 'seberapa sering'],
        ['das Wetter', 'cuaca'],
        ['der Preis', 'harga'],
      ],
      examples: [
        ['Wann kommst du nach Hause?', 'Kapan kamu pulang?'],
        ['Wie ist das Wetter heute?', 'Bagaimana cuaca hari ini?'],
        ['Wie viel kostet die Jacke?', 'Berapa harga jaket itu?'],
        ['Wie viele Geschwister hast du?', 'Berapa saudara kandungmu?'],
        ['Wie lange dauert der Kurs?', 'Berapa lama kursusnya?'],
        ['Wie oft trainierst du?', 'Seberapa sering kamu berlatih?'],
      ],
      text: {
        title: ['Ein Deutschkurs', 'Sebuah kursus bahasa Jerman'],
        lines: [
          ['„Wann beginnt der Kurs?“ – „Am 3. März.“', '“Kapan kursusnya mulai?” – “Tanggal 3 Maret.”'],
          ['„Wie lange dauert er?“ – „Acht Wochen.“', '“Berapa lama?” – “Delapan minggu.”'],
          ['„Und wie viel kostet er?“ – „Zweihundert Euro.“', '“Dan berapa biayanya?” – “Dua ratus euro.”'],
        ],
        checks: [
          ['Der Kurs dauert acht Wochen.', 'Kursusnya berlangsung delapan minggu.', true],
          ['Der Kurs kostet dreihundert Euro.', 'Kursusnya seharga tiga ratus euro.', false],
        ],
      },
      writing: {
        prompt: ['Frag im Geschäft nach dem Preis eines Buches.', 'Tanyakan harga sebuah buku di toko.'],
        model: ['Wie viel kostet das Buch?', 'Berapa harga buku ini?'],
        keys: [['wie viel', 'was kostet'], ['kostet']],
        min: 4,
      },
      drills: [
        { t: 'mc', q: ['___ kommst du? – Um acht Uhr.', 'Kapan kamu datang? – Pukul delapan.'], o: ['Wann', 'Wo', 'Wie'] },
        { t: 'mc', q: ['___ kostet das? – Zehn Euro.', 'Berapa harganya? – Sepuluh euro.'], o: ['Wie viel', 'Wie viele', 'Wann'] },
        { t: 'mc', q: ['___ Kinder hast du? – Zwei.', 'Berapa anakmu? – Dua.'], o: ['Wie viele', 'Wie viel', 'Wie oft'], e: ['Mit Plural (Kinder) fragt man „Wie viele“.', 'Dengan kata jamak (Kinder) dipakai “Wie viele”.'] },
        { t: 'mc', q: ['___ ist das Wetter? – Sonnig.', 'Bagaimana cuacanya? – Cerah.'], o: ['Wie', 'Was', 'Wann'] },
        { t: 'fill', q: ['Wie ___ dauert der Film? – Zwei Stunden.', 'Berapa lama filmnya? – Dua jam.'], a: ['lange'] },
      ],
    },
    // 4 ─────────────────────────────────────────────────────────────
    {
      title: ['Warum? Welcher?', 'Mengapa? Yang mana?'],
      explain: [
        ['„Warum?“ fragt nach dem Grund: Warum lernst du Deutsch?', '“Warum?” menanyakan alasan: Warum lernst du Deutsch?'],
        ['Eine einfache Antwort mit „denn“: Ich lerne Deutsch, denn ich möchte in Deutschland arbeiten.', 'Jawaban sederhana dengan “denn” (karena): Ich lerne Deutsch, denn ich möchte in Deutschland arbeiten.'],
        ['Nach „denn“ bleibt die normale Wortstellung.', 'Setelah “denn”, susunan kalimat tetap normal.'],
        ['„Welcher, welche, welches?“ fragt nach einer Auswahl: Welche Farbe magst du?', '“Welcher, welche, welches?” menanyakan pilihan: Welche Farbe magst du?'],
        ['Die Endung passt zum Artikel: der → welcher, die → welche, das → welches.', 'Akhirannya mengikuti artikel: der → welcher, die → welche, das → welches.'],
      ],
      vocab: [
        ['warum', 'mengapa'],
        ['denn', 'karena'],
        ['welcher', 'yang mana (untuk der)'],
        ['welche', 'yang mana (untuk die)'],
        ['welches', 'yang mana (untuk das)'],
        ['die Farbe', 'warna'],
        ['der Grund', 'alasan'],
        ['mögen', 'suka'],
      ],
      examples: [
        ['Warum lernst du Deutsch?', 'Mengapa kamu belajar bahasa Jerman?'],
        ['Ich lerne Deutsch, denn ich möchte in Berlin studieren.', 'Saya belajar bahasa Jerman karena ingin kuliah di Berlin.'],
        ['Welche Farbe magst du?', 'Warna apa yang kamu suka?'],
        ['Welcher Bus fährt zum Bahnhof?', 'Bus mana yang menuju stasiun?'],
        ['Welches Buch liest du?', 'Buku apa yang sedang kamu baca?'],
        ['Warum kommst du nicht?', 'Mengapa kamu tidak datang?'],
      ],
      text: {
        title: ['Warum Deutsch?', 'Mengapa bahasa Jerman?'],
        lines: [
          ['Die Lehrerin fragt: „Warum lernt ihr Deutsch?“', 'Guru bertanya: “Mengapa kalian belajar bahasa Jerman?”'],
          ['Ayu sagt: „Ich lerne Deutsch, denn ich möchte in München Medizin studieren.“', 'Ayu berkata: “Saya belajar bahasa Jerman karena ingin kuliah kedokteran di München.”'],
          ['Ken sagt: „Meine Freundin ist Deutsche, und ich möchte ihre Familie verstehen.“', 'Ken berkata: “Pacarku orang Jerman, dan aku ingin memahami keluarganya.”'],
        ],
        checks: [
          ['Ayu möchte in München studieren.', 'Ayu ingin kuliah di München.', true],
          ['Kens Freundin ist Indonesierin.', 'Pacar Ken orang Indonesia.', false],
        ],
      },
      writing: {
        prompt: ['Warum lernst du Deutsch? Antworte mit „denn“.', 'Mengapa kamu belajar bahasa Jerman? Jawab dengan “denn”.'],
        model: ['Ich lerne Deutsch, denn ich möchte in Deutschland arbeiten.', 'Saya belajar bahasa Jerman karena ingin bekerja di Jerman.'],
        keys: [['lerne deutsch'], ['denn']],
        min: 6,
      },
      drills: [
        { t: 'mc', q: ['___ lernst du Deutsch? – Für meine Arbeit.', 'Mengapa kamu belajar bahasa Jerman? – Untuk pekerjaanku.'], o: ['Warum', 'Wann', 'Wer'] },
        { t: 'mc', q: ['___ Farbe magst du? – Grün.', 'Warna apa yang kamu suka? – Hijau.'], o: ['Welche', 'Welcher', 'Welches'], e: ['die Farbe → welche', 'die Farbe → welche'] },
        { t: 'mc', q: ['___ Bus fährt zum Zentrum?', 'Bus mana yang menuju pusat kota?'], o: ['Welcher', 'Welche', 'Welches'] },
        { t: 'mc', q: ['Ich bleibe zu Hause, ___ ich bin krank.', 'Saya tinggal di rumah karena saya sakit.'], o: ['denn', 'aber', 'oder'] },
        { t: 'mc', q: ['___ Buch liest du?', 'Buku apa yang sedang kamu baca?'], o: ['Welches', 'Welcher', 'Welche'] },
      ],
    },
    // 5 ─────────────────────────────────────────────────────────────
    {
      title: ['Ja/Nein-Fragen', 'Pertanyaan ya/tidak'],
      explain: [
        ['Bei Ja/Nein-Fragen steht das Verb auf Position 1: Kommst du heute?', 'Pada pertanyaan ya/tidak, kata kerja berada di posisi 1: Kommst du heute?'],
        ['Das Subjekt kommt direkt nach dem Verb: Hast du Zeit? Ist das dein Auto?', 'Subjek langsung setelah kata kerja: Hast du Zeit? Ist das dein Auto?'],
        ['Die Stimme geht am Ende nach oben.', 'Intonasi di akhir kalimat naik.'],
        ['Mit Modalverb steht das zweite Verb am Ende: Kannst du mir helfen?', 'Dengan kata kerja modal, kata kerja kedua di akhir: Kannst du mir helfen?'],
      ],
      vocab: [
        ['die Hilfe', 'bantuan'],
        ['frei', 'kosong, bebas'],
        ['besetzt', 'terisi, ditempati'],
        ['offen', 'buka, terbuka'],
        ['geschlossen', 'tutup'],
        ['schon', 'sudah'],
        ['noch', 'masih'],
        ['der Platz', 'tempat, kursi'],
      ],
      examples: [
        ['Hast du heute Zeit?', 'Kamu ada waktu hari ini?'],
        ['Ist der Platz frei?', 'Apakah tempat ini kosong?'],
        ['Ist das Geschäft noch offen?', 'Apakah tokonya masih buka?'],
        ['Kannst du mir helfen?', 'Bisakah kamu membantuku?'],
        ['Bist du schon fertig?', 'Kamu sudah selesai?'],
        ['Kommt ihr morgen?', 'Kalian datang besok?'],
      ],
      text: {
        title: ['Im Zug', 'Di kereta'],
        lines: [
          ['„Entschuldigung, ist der Platz noch frei?“', '“Permisi, apakah kursi ini masih kosong?”'],
          ['„Nein, leider besetzt. Aber der Platz am Fenster ist frei.“', '“Tidak, sayangnya sudah terisi. Tapi kursi di dekat jendela kosong.”'],
          ['„Danke! Fährt der Zug direkt nach Leipzig?“ – „Ja, ohne Umsteigen.“', '“Terima kasih! Apakah kereta ini langsung ke Leipzig?” – “Ya, tanpa ganti kereta.”'],
        ],
        checks: [
          ['Der Platz am Fenster ist frei.', 'Kursi di dekat jendela kosong.', true],
          ['Man muss umsteigen.', 'Harus ganti kereta.', false],
        ],
      },
      writing: {
        prompt: ['Mach Ja/Nein-Fragen aus: „Du hast Zeit.“ und „Das Café ist offen.“', 'Ubah menjadi pertanyaan ya/tidak: “Du hast Zeit.” dan “Das Café ist offen.”'],
        model: ['Hast du Zeit? Ist das Café offen?', 'Kamu punya waktu? Apakah kafenya buka?'],
        keys: [['hast du zeit'], ['ist das café offen']],
        min: 6,
      },
      drills: [
        { t: 'mc', q: ['Welche Frage ist richtig gebildet?', 'Pertanyaan mana yang susunannya benar?'], o: ['Hast du Zeit?', 'Zeit du hast?', 'Du Zeit hast?'], e: ['Bei Ja/Nein-Fragen steht das Verb zuerst.', 'Pada pertanyaan ya/tidak, kata kerja diletakkan paling depan.'] },
        { t: 'mc', q: ['___ das Geschäft noch offen?', 'Apakah tokonya masih buka?'], o: ['Ist', 'Bist', 'Sind'] },
        { t: 'mc', q: ['___ du mir helfen?', 'Bisakah kamu membantuku?'], o: ['Kannst', 'Kann', 'Können'] },
        { t: 'fill', q: ['___ ihr morgen? (kommen)', 'Kalian datang besok?'], a: ['Kommt'] },
        { t: 'mc', q: ['Ist der Platz frei? – Nein, er ist ___.', 'Apakah kursi ini kosong? – Tidak, sudah terisi.'], o: ['besetzt', 'offen', 'geschlossen'] },
      ],
    },
    // 6 ─────────────────────────────────────────────────────────────
    {
      title: ['Kurze Antworten', 'Jawaban singkat'],
      explain: [
        ['Oft antwortet man kurz: „Ja, gern.“, „Nein, danke.“ oder „Leider nicht.“', 'Sering kita menjawab singkat: “Ja, gern.” (ya, mau), “Nein, danke.” (tidak, terima kasih), atau “Leider nicht.” (sayangnya tidak).'],
        ['Wenn man etwas nicht weiß: „Ich weiß es nicht.“ oder locker „Keine Ahnung.“', 'Jika tidak tahu: “Ich weiß es nicht.” atau secara santai “Keine Ahnung.”'],
        ['„Gern!“ ist eine freundliche Zusage, „Lieber nicht.“ eine höfliche Absage.', '“Gern!” adalah persetujuan yang ramah, “Lieber nicht.” penolakan yang sopan.'],
        ['Auf „Danke“ antwortet man mit „Gern geschehen!“ oder „Kein Problem!“', 'Untuk menjawab “Danke” bisa dengan “Gern geschehen!” atau “Kein Problem!”'],
      ],
      vocab: [
        ['Ja, gern.', 'Ya, mau.'],
        ['Nein, danke.', 'Tidak, terima kasih.'],
        ['Leider nicht.', 'Sayangnya tidak.'],
        ['Ich weiß es nicht.', 'Saya tidak tahu.'],
        ['Keine Ahnung.', 'Entahlah. (santai)'],
        ['Gern geschehen!', 'Sama-sama!'],
        ['Lieber nicht.', 'Sebaiknya tidak.'],
        ['Klar!', 'Tentu!'],
      ],
      examples: [
        ['Möchtest du einen Kaffee? Ja, gern.', 'Kamu mau kopi? Ya, mau.'],
        ['Noch ein Stück Kuchen? Nein, danke.', 'Sepotong kue lagi? Tidak, terima kasih.'],
        ['Kommst du morgen? Leider nicht.', 'Kamu datang besok? Sayangnya tidak.'],
        ['Wo ist Tom? Keine Ahnung.', 'Tom di mana? Entahlah.'],
        ['Danke für die Hilfe! Gern geschehen!', 'Terima kasih atas bantuannya! Sama-sama!'],
        ['Kannst du mir helfen? Klar!', 'Bisa bantu aku? Tentu!'],
      ],
      text: {
        title: ['Auf der Party', 'Di pesta'],
        lines: [
          ['„Möchtest du etwas trinken?“ – „Ja, gern. Ein Wasser, bitte.“', '“Kamu mau minum sesuatu?” – “Ya, mau. Air putih, tolong.”'],
          ['„Und etwas essen?“ – „Nein, danke. Ich habe keinen Hunger.“', '“Dan makan sesuatu?” – “Tidak, terima kasih. Aku tidak lapar.”'],
          ['„Weißt du, wann Paul kommt?“ – „Keine Ahnung!“', '“Kamu tahu kapan Paul datang?” – “Entahlah!”'],
        ],
        checks: [
          ['Die Person möchte ein Wasser.', 'Orang itu ingin air putih.', true],
          ['Die Person hat Hunger.', 'Orang itu lapar.', false],
        ],
      },
      writing: {
        prompt: ['Lehne höflich ab: „Möchtest du noch Kuchen?“', 'Tolak dengan sopan: “Möchtest du noch Kuchen?”'],
        model: ['Nein, danke. Ich bin satt.', 'Tidak, terima kasih. Saya sudah kenyang.'],
        keys: [['nein'], ['danke']],
        min: 3,
      },
      drills: [
        { t: 'mc', q: ['Jemand sagt „Danke!“. Was antwortest du?', 'Seseorang berkata “Danke!”. Apa jawabanmu?'], o: ['Gern geschehen!', 'Keine Ahnung!', 'Leider nicht.'] },
        { t: 'mc', q: ['Du möchtest einen Kaffee. Was sagst du?', 'Kamu mau kopi. Apa yang kamu katakan?'], o: ['Ja, gern!', 'Nein, danke.', 'Lieber nicht.'] },
        { t: 'mc', q: ['Du weißt die Antwort nicht. Was sagst du?', 'Kamu tidak tahu jawabannya. Apa yang kamu katakan?'], o: ['Ich weiß es nicht.', 'Gern geschehen.', 'Ja, gern.'] },
        { t: 'fill', q: ['Kommst du heute? ___ nicht, ich bin krank.', 'Kamu datang hari ini? Sayangnya tidak, aku sakit.'], a: ['Leider'] },
        { t: 'mc', q: ['Danke für die Hilfe! Kein ___!', 'Terima kasih atas bantuannya! Tidak masalah!'], o: ['Problem', 'Ahnung', 'Dank'] },
      ],
    },
    // 7 ─────────────────────────────────────────────────────────────
    {
      title: ['Höflich fragen und bitten', 'Bertanya dan meminta dengan sopan'],
      explain: [
        ['Höflich fragt man mit „Können Sie …?“ oder noch höflicher mit „Könnten Sie …?“', 'Untuk bertanya dengan sopan: “Können Sie …?” atau lebih sopan lagi “Könnten Sie …?”'],
        ['„Bitte“ macht jede Bitte freundlicher: Können Sie mir bitte helfen?', '“Bitte” membuat setiap permintaan lebih ramah: Können Sie mir bitte helfen?'],
        ['Im Geschäft sagt man oft: „Ich hätte gern …“ – das bedeutet „Ich möchte …“.', 'Di toko orang sering berkata: “Ich hätte gern …” — artinya sama dengan “Ich möchte …”.'],
        ['Um Erlaubnis bittet man mit „Darf ich …?“: Darf ich das Fenster öffnen?', 'Untuk meminta izin pakai “Darf ich …?”: Darf ich das Fenster öffnen?'],
      ],
      vocab: [
        ['bitte', 'tolong, silakan'],
        ['Könnten Sie …?', 'Bisakah Anda …? (sangat sopan)'],
        ['Ich hätte gern …', 'Saya ingin …'],
        ['Darf ich …?', 'Bolehkah saya …?'],
        ['Entschuldigung', 'permisi, maaf'],
        ['wiederholen', 'mengulangi'],
        ['zeigen', 'menunjukkan'],
        ['erklären', 'menjelaskan'],
      ],
      examples: [
        ['Können Sie mir bitte helfen?', 'Bisakah Anda membantu saya?'],
        ['Könnten Sie das bitte erklären?', 'Bisakah Anda menjelaskannya?'],
        ['Ich hätte gern zwei Brötchen.', 'Saya ingin dua roti kecil.'],
        ['Darf ich hier sitzen?', 'Bolehkah saya duduk di sini?'],
        ['Entschuldigung, können Sie mir den Weg zeigen?', 'Permisi, bisakah Anda menunjukkan jalannya kepada saya?'],
        ['Darf ich das Fenster öffnen?', 'Bolehkah saya membuka jendela?'],
      ],
      text: {
        title: ['In der Bäckerei', 'Di toko roti'],
        lines: [
          ['„Guten Morgen! Ich hätte gern vier Brötchen, bitte.“', '“Selamat pagi! Saya ingin empat roti kecil.”'],
          ['„Gern. Darf es noch etwas sein?“ – „Ja, ein Stück Apfelkuchen.“', '“Baik. Ada tambahan lagi?” – “Ya, sepotong kue apel.”'],
          ['„Können Sie den Kuchen bitte einpacken?“ – „Natürlich!“', '“Bisakah Anda membungkus kuenya?” – “Tentu!”'],
        ],
        checks: [
          ['Die Person kauft vier Brötchen.', 'Orang itu membeli empat roti kecil.', true],
          ['Die Person möchte Schokoladenkuchen.', 'Orang itu ingin kue cokelat.', false],
        ],
      },
      writing: {
        prompt: ['Bitte höflich darum, dass jemand das Fenster zumacht.', 'Mintalah dengan sopan agar seseorang menutup jendela.'],
        model: ['Können Sie bitte das Fenster zumachen?', 'Bisakah Anda menutup jendelanya?'],
        keys: [['können sie', 'könnten sie', 'kannst du'], ['fenster']],
        min: 4,
      },
      drills: [
        { t: 'mc', q: ['Was ist am höflichsten?', 'Mana yang paling sopan?'], o: ['Könnten Sie mir bitte helfen?', 'Hilf mir!', 'Du musst mir helfen.'] },
        { t: 'mc', q: ['___ ich hier sitzen? – Ja, natürlich.', 'Bolehkah saya duduk di sini? – Ya, tentu.'], o: ['Darf', 'Muss', 'Will'] },
        { t: 'mc', q: ['Ich ___ gern ein Wasser.', 'Saya ingin segelas air.'], o: ['hätte', 'habe', 'hat'] },
        { t: 'fill', q: ['Können Sie das bitte ___? Ich verstehe es nicht. (menjelaskan)', 'Bisakah Anda menjelaskannya? Saya tidak mengerti.'], a: ['erklären'] },
        { t: 'mc', q: ['___, wo ist der Bahnhof?', 'Permisi, di mana stasiunnya?'], o: ['Entschuldigung', 'Bitte schön', 'Gern geschehen'] },
      ],
    },
    // 8 ─────────────────────────────────────────────────────────────
    {
      title: ['Nachfragen', 'Bertanya ulang'],
      explain: [
        ['Wenn du etwas nicht verstehst, frag nach: „Wie bitte?“', 'Jika tidak mengerti, tanyakan kembali: “Wie bitte?” (Maaf, apa?)'],
        ['„Können Sie das bitte wiederholen?“ bittet um eine Wiederholung.', '“Können Sie das bitte wiederholen?” meminta agar diulang.'],
        ['„Sprechen Sie bitte langsamer.“ hilft, wenn jemand zu schnell spricht.', '“Sprechen Sie bitte langsamer.” membantu jika seseorang berbicara terlalu cepat.'],
        ['Nach einem Wort fragt man: „Was bedeutet …?“ oder „Wie schreibt man das?“', 'Untuk menanyakan sebuah kata: “Was bedeutet …?” (apa artinya …?) atau “Wie schreibt man das?”'],
      ],
      vocab: [
        ['bedeuten', 'berarti'],
        ['langsamer', 'lebih pelan'],
        ['lauter', 'lebih keras'],
        ['das Wort', 'kata'],
        ['nochmal', 'sekali lagi (santai)'],
        ['Ich verstehe.', 'Saya mengerti.'],
        ['Ich habe eine Frage.', 'Saya punya pertanyaan.'],
        ['auf Englisch', 'dalam bahasa Inggris'],
      ],
      examples: [
        ['Können Sie das bitte wiederholen?', 'Bisakah Anda mengulanginya?'],
        ['Sprechen Sie bitte langsamer.', 'Tolong bicara lebih pelan.'],
        ['Was bedeutet das Wort?', 'Apa arti kata itu?'],
        ['Ich verstehe das nicht ganz.', 'Saya tidak sepenuhnya mengerti.'],
        ['Können Sie bitte lauter sprechen?', 'Bisakah Anda berbicara lebih keras?'],
        ['Wie sagt man das auf Englisch?', 'Bagaimana mengatakannya dalam bahasa Inggris?'],
      ],
      text: {
        title: ['Im Unterricht', 'Di kelas'],
        lines: [
          ['Die Lehrerin spricht sehr schnell.', 'Guru berbicara sangat cepat.'],
          ['Ali sagt: „Entschuldigung, können Sie bitte langsamer sprechen?“', 'Ali berkata: “Maaf, bisakah Anda berbicara lebih pelan?”'],
          ['Dann fragt er: „Was bedeutet ‚Hausaufgabe‘?“', 'Lalu dia bertanya: “Apa arti ‘Hausaufgabe’?”'],
        ],
        checks: [
          ['Die Lehrerin spricht langsam.', 'Guru berbicara pelan.', false],
          ['Ali fragt nach der Bedeutung eines Wortes.', 'Ali menanyakan arti sebuah kata.', true],
        ],
      },
      writing: {
        prompt: ['Du verstehst ein Wort nicht. Frag nach der Bedeutung von „Fahrkarte“.', 'Kamu tidak mengerti sebuah kata. Tanyakan arti kata “Fahrkarte”.'],
        model: ['Entschuldigung, was bedeutet „Fahrkarte“?', 'Maaf, apa arti “Fahrkarte”?'],
        keys: [['was bedeutet', 'was heißt'], ['fahrkarte']],
        min: 3,
      },
      drills: [
        { t: 'mc', q: ['Jemand spricht zu schnell. Was sagst du?', 'Seseorang berbicara terlalu cepat. Apa yang kamu katakan?'], o: ['Sprechen Sie bitte langsamer.', 'Sprechen Sie bitte schneller.', 'Ich spreche Deutsch.'] },
        { t: 'mc', q: ['Du hast etwas nicht gehört. Was sagst du?', 'Kamu tidak mendengar sesuatu. Apa yang kamu katakan?'], o: ['Können Sie das bitte wiederholen?', 'Gern geschehen!', 'Auf Wiedersehen!'] },
        { t: 'mc', q: ['Was ___ „Wohnung“?', 'Apa arti “Wohnung”?'], o: ['bedeutet', 'bedeuten', 'bedeutest'] },
        { t: 'fill', q: ['Ich habe eine ___. (pertanyaan)', 'Saya punya pertanyaan.'], a: ['Frage'] },
        { t: 'mc', q: ['Können Sie bitte ___ sprechen? Ich höre Sie nicht.', 'Bisakah Anda berbicara lebih keras? Saya tidak mendengar Anda.'], o: ['lauter', 'langsamer', 'leiser'] },
      ],
    },
    // 9 ─────────────────────────────────────────────────────────────
    {
      title: ['An der Rezeption und auf dem Amt', 'Di resepsionis dan di kantor layanan'],
      explain: [
        ['Bei Ämtern und an der Rezeption füllt man oft ein Formular aus.', 'Di kantor pemerintahan dan resepsionis, kita sering mengisi formulir.'],
        ['Typische Fragen: Wie ist Ihr Name? Wie ist Ihre Adresse? Wann sind Sie geboren?', 'Pertanyaan umum: Siapa nama Anda? Apa alamat Anda? Kapan Anda lahir?'],
        ['Am Ende unterschreibt man: „Unterschreiben Sie bitte hier.“', 'Di akhir kita menandatangani: “Silakan tanda tangan di sini.”'],
        ['Oft braucht man einen Ausweis oder einen Reisepass.', 'Sering dibutuhkan kartu identitas atau paspor.'],
      ],
      vocab: [
        ['das Geburtsdatum', 'tanggal lahir'],
        ['der Geburtsort', 'tempat lahir'],
        ['die Unterschrift', 'tanda tangan'],
        ['unterschreiben', 'menandatangani'],
        ['der Reisepass', 'paspor'],
        ['der Ausweis', 'kartu identitas'],
        ['ausfüllen', 'mengisi (formulir)'],
        ['der Familienstand', 'status pernikahan'],
      ],
      examples: [
        ['Wie ist Ihr Geburtsdatum?', 'Apa tanggal lahir Anda?'],
        ['Füllen Sie bitte dieses Formular aus.', 'Silakan isi formulir ini.'],
        ['Unterschreiben Sie bitte hier.', 'Silakan tanda tangan di sini.'],
        ['Haben Sie Ihren Reisepass dabei?', 'Apakah Anda membawa paspor?'],
        ['Wo sind Sie geboren?', 'Di mana Anda lahir?'],
        ['Ich bin in Surabaya geboren.', 'Saya lahir di Surabaya.'],
      ],
      text: {
        title: ['Im Hotel', 'Di hotel'],
        lines: [
          ['„Guten Abend! Ich habe ein Zimmer reserviert. Mein Name ist Putra.“', '“Selamat malam! Saya sudah memesan kamar. Nama saya Putra.”'],
          ['„Willkommen! Darf ich Ihren Reisepass sehen? Bitte füllen Sie das Formular aus.“', '“Selamat datang! Boleh saya lihat paspor Anda? Silakan isi formulirnya.”'],
          ['„Und hier bitte unterschreiben. Ihr Zimmer ist Nummer 214.“', '“Dan silakan tanda tangan di sini. Kamar Anda nomor 214.”'],
        ],
        checks: [
          ['Herr Putra hat ein Zimmer reserviert.', 'Pak Putra sudah memesan kamar.', true],
          ['Sein Zimmer hat die Nummer 241.', 'Kamarnya bernomor 241.', false],
        ],
      },
      writing: {
        prompt: ['Beantworte: „Wie ist Ihr Name und wo sind Sie geboren?“', 'Jawablah: “Wie ist Ihr Name und wo sind Sie geboren?”'],
        model: ['Mein Name ist Dewi Lestari. Ich bin in Malang geboren.', 'Nama saya Dewi Lestari. Saya lahir di Malang.'],
        keys: [['mein name ist', 'ich heiße'], ['geboren']],
        min: 6,
      },
      drills: [
        { t: 'mc', q: ['Wann sind Sie ___? – Am 5. Mai 1998.', 'Kapan Anda lahir? – Tanggal 5 Mei 1998.'], o: ['geboren', 'gebären', 'Geburt'] },
        { t: 'mc', q: ['___ Sie bitte hier.', 'Silakan tanda tangan di sini.'], o: ['Unterschreiben', 'Unterschrift', 'Unterschreibt'] },
        { t: 'fill', q: ['Bitte füllen Sie das Formular ___.', 'Silakan isi formulirnya.'], a: ['aus'] },
        { t: 'mc', q: ['Was zeigt man an der Grenze?', 'Apa yang ditunjukkan di perbatasan?'], o: ['den Reisepass', 'die Unterschrift', 'das Formular'] },
        { t: 'mc', q: ['Wie ist ___ Adresse, Frau Kim?', 'Apa alamat Anda, Bu Kim?'], o: ['Ihre', 'deine', 'Sie'] },
      ],
    },
    // 10 ────────────────────────────────────────────────────────────
    {
      title: ['Ein Gespräch führen', 'Bercakap-cakap'],
      explain: [
        ['Ein kurzes Gespräch hat oft drei Teile: Begrüßung, Fragen und Abschied.', 'Percakapan singkat biasanya punya tiga bagian: sapaan, pertanyaan, dan perpisahan.'],
        ['Stell Gegenfragen, dann bleibt das Gespräch lebendig: „Und du?“', 'Ajukan pertanyaan balik agar percakapan tetap hidup: “Und du?”'],
        ['Typische Smalltalk-Themen sind Wetter, Wochenende, Arbeit und Hobbys.', 'Topik obrolan ringan yang umum: cuaca, akhir pekan, pekerjaan, dan hobi.'],
        ['Das ist eine gute Übung für die Prüfung, Teil Sprechen.', 'Ini latihan yang baik untuk ujian bagian Sprechen (berbicara).'],
      ],
      vocab: [
        ['das Gespräch', 'percakapan'],
        ['Und du?', 'Kalau kamu?'],
        ['Wirklich?', 'Sungguh?'],
        ['Toll!', 'Hebat!'],
        ['Schade!', 'Sayang sekali!'],
        ['interessant', 'menarik'],
        ['übrigens', 'ngomong-ngomong'],
        ['Viel Spaß!', 'Selamat bersenang-senang!'],
      ],
      examples: [
        ['Was machst du am Wochenende?', 'Apa yang kamu lakukan di akhir pekan?'],
        ['Ich gehe wandern. Und du?', 'Aku mau mendaki. Kalau kamu?'],
        ['Wirklich? Das ist interessant!', 'Sungguh? Itu menarik!'],
        ['Schade, ich habe keine Zeit.', 'Sayang sekali, aku tidak punya waktu.'],
        ['Toll, viel Spaß!', 'Hebat, selamat bersenang-senang!'],
        ['Übrigens, wie ist dein neuer Job?', 'Ngomong-ngomong, bagaimana pekerjaan barumu?'],
      ],
      text: {
        title: ['In der Kaffeepause', 'Saat rehat kopi'],
        lines: [
          ['„Hallo Ben! Wie war dein Wochenende?“ – „Super! Ich war am See. Und deins?“', '“Halo Ben! Bagaimana akhir pekanmu?” – “Seru! Aku ke danau. Kalau kamu?”'],
          ['„Ich war leider krank.“ – „Oh, schade! Geht es dir jetzt besser?“', '“Sayangnya aku sakit.” – “Oh, sayang sekali! Sekarang sudah lebih baik?”'],
          ['„Ja, danke. Übrigens, kommst du heute zum Teamessen?“ – „Klar!“', '“Ya, terima kasih. Ngomong-ngomong, kamu datang ke makan bersama tim hari ini?” – “Tentu!”'],
        ],
        checks: [
          ['Ben war am Wochenende am See.', 'Ben pergi ke danau pada akhir pekan.', true],
          ['Ben kommt nicht zum Teamessen.', 'Ben tidak datang ke makan bersama tim.', false],
        ],
      },
      writing: {
        prompt: ['Schreib einen kurzen Dialog: Frag nach dem Wochenende und antworte.', 'Tulis dialog singkat: tanyakan tentang akhir pekan, lalu jawablah.'],
        model: ['Was machst du am Wochenende? Ich besuche meine Eltern. Und du?', 'Apa yang kamu lakukan di akhir pekan? Aku mengunjungi orang tuaku. Kalau kamu?'],
        keys: [['wochenende'], ['und du']],
        min: 8,
      },
      drills: [
        { t: 'mc', q: ['Dein Freund hat keine Zeit für das Kino. Was sagst du?', 'Temanmu tidak punya waktu untuk ke bioskop. Apa yang kamu katakan?'], o: ['Schade!', 'Toll!', 'Viel Spaß!'] },
        { t: 'mc', q: ['Deine Freundin fährt in den Urlaub. Was sagst du?', 'Temanmu akan berlibur. Apa yang kamu katakan?'], o: ['Viel Spaß!', 'Schade!', 'Gute Besserung!'] },
        { t: 'mc', q: ['Ich spiele Tennis. ___ du?', 'Aku bermain tenis. Kalau kamu?'], o: ['Und', 'Aber', 'Oder'] },
        { t: 'fill', q: ['___? Das glaube ich nicht! (Sungguh?)', 'Sungguh? Aku tidak percaya!'], a: ['Wirklich'] },
        { t: 'mc', q: ['Was machst du am ___? – Ich schlafe lange.', 'Apa yang kamu lakukan di akhir pekan? – Aku tidur lama.'], o: ['Wochenende', 'Woche', 'Wetter'] },
      ],
    },
  ],
};

export default level;

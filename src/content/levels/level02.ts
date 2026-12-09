import type { LevelContent } from '../types';

const level: LevelContent = {
  n: 2,
  title: ['Begrüßung & sich vorstellen', 'Salam & Perkenalan Diri'],
  icon: '👋',
  goal: [
    'Du begrüßt Menschen, verabschiedest dich und stellst dich mit Name, Herkunft, Wohnort und Alter vor.',
    'Kamu bisa menyapa, berpamitan, dan memperkenalkan diri: nama, asal, tempat tinggal, dan umur.',
  ],
  topics: [
    // 1 ─────────────────────────────────────────────────────────────
    {
      title: ['Hallo! Begrüßen', 'Halo! Menyapa'],
      explain: [
        ['„Hallo“ sagt man zu Freunden und zur Familie.', '“Hallo” dipakai untuk teman dan keluarga.'],
        ['„Guten Morgen“ sagt man am Morgen, „Guten Tag“ am Tag und „Guten Abend“ am Abend.', '“Guten Morgen” diucapkan pagi hari, “Guten Tag” siang hari, dan “Guten Abend” malam hari.'],
        ['„Gute Nacht“ sagt man nur vor dem Schlafen.', '“Gute Nacht” hanya diucapkan menjelang tidur.'],
        ['In Süddeutschland und Österreich hört man auch „Grüß Gott“, in Norddeutschland „Moin“.', 'Di Jerman selatan dan Austria juga terdengar “Grüß Gott”, di Jerman utara “Moin”.'],
      ],
      vocab: [
        ['Hallo!', 'Halo!'],
        ['Guten Morgen!', 'Selamat pagi!'],
        ['Guten Tag!', 'Selamat siang!'],
        ['Guten Abend!', 'Selamat malam!'],
        ['Gute Nacht!', 'Selamat tidur!'],
        ['der Morgen', 'pagi hari'],
        ['der Abend', 'malam hari, petang'],
        ['Herzlich willkommen!', 'Selamat datang!'],
      ],
      examples: [
        ['Guten Morgen, Frau Müller!', 'Selamat pagi, Bu Müller!'],
        ['Guten Abend, Herr Schmidt!', 'Selamat malam, Pak Schmidt!'],
        ['Gute Nacht, Mama!', 'Selamat tidur, Mama!'],
        ['Herzlich willkommen in Berlin!', 'Selamat datang di Berlin!'],
        ['Guten Tag, ich bin der neue Lehrer.', 'Selamat siang, saya guru yang baru.'],
      ],
      text: {
        title: ['Ein Tag mit vielen Grüßen', 'Sehari penuh sapaan'],
        lines: [
          ['Am Morgen sagt Lina zu ihrer Mutter: „Guten Morgen, Mama!“', 'Pagi hari Lina berkata kepada ibunya: “Selamat pagi, Ma!”'],
          ['Im Büro sagt sie: „Guten Tag, Herr Weber!“', 'Di kantor dia berkata: “Selamat siang, Pak Weber!”'],
          ['Am Abend trifft sie Freunde und sagt: „Hallo, Leute!“', 'Malam hari dia bertemu teman-teman dan berkata: “Halo, semuanya!”'],
        ],
        checks: [
          ['Lina sagt am Morgen „Guten Abend“.', 'Pagi hari Lina berkata “Guten Abend”.', false],
          ['Im Büro sagt Lina „Guten Tag“.', 'Di kantor Lina berkata “Guten Tag”.', true],
        ],
      },
      writing: {
        prompt: ['Es ist 8 Uhr morgens. Begrüße deine Lehrerin, Frau Klein.', 'Sekarang pukul 8 pagi. Sapa gurumu, Ibu Klein.'],
        model: ['Guten Morgen, Frau Klein!', 'Selamat pagi, Ibu Klein!'],
        keys: [['guten morgen'], ['frau klein']],
        min: 3,
      },
      drills: [
        { t: 'mc', q: ['Es ist 20 Uhr. Du triffst deinen Nachbarn. Was sagst du?', 'Pukul 20.00. Kamu bertemu tetanggamu. Apa yang kamu ucapkan?'], o: ['Guten Abend!', 'Guten Morgen!', 'Gute Nacht!'], e: ['Am Abend sagt man „Guten Abend“. „Gute Nacht“ sagt man vor dem Schlafen.', 'Malam hari diucapkan “Guten Abend”. “Gute Nacht” hanya sebelum tidur.'] },
        { t: 'mc', q: ['Du triffst einen Freund. Wie begrüßt du ihn?', 'Kamu bertemu teman. Bagaimana kamu menyapanya?'], o: ['Hallo!', 'Gute Nacht!', 'Tschüss!'] },
        { t: 'fill', q: ['Guten ___, Frau Müller! Es ist acht Uhr morgens.', 'Selamat pagi, Bu Müller! Sekarang pukul delapan pagi.'], a: ['Morgen'] },
        { t: 'fill', q: ['Gute ___, Mama! Ich gehe ins Bett.', 'Selamat tidur, Ma! Aku mau tidur.'], a: ['Nacht'] },
        { t: 'mc', q: ['Wo sagt man oft „Moin“?', 'Di mana orang sering mengucapkan “Moin”?'], o: ['in Norddeutschland', 'in Österreich', 'in Bayern'] },
      ],
    },
    // 2 ─────────────────────────────────────────────────────────────
    {
      title: ['Tschüss! Sich verabschieden', 'Dadah! Berpamitan'],
      explain: [
        ['„Tschüss“ ist informell, „Auf Wiedersehen“ ist formell.', '“Tschüss” bersifat santai, “Auf Wiedersehen” bersifat formal.'],
        ['Mit „Bis …“ sagt man, wann man sich wiedersieht: Bis morgen! Bis später!', 'Dengan “Bis …” kita menyebut kapan bertemu lagi: Bis morgen! (sampai besok) Bis später! (sampai nanti)'],
        ['Am Telefon sagt man „Auf Wiederhören“.', 'Di telepon, orang mengucapkan “Auf Wiederhören”.'],
        ['„Schönen Tag noch!“ ist ein freundlicher Wunsch zum Abschied.', '“Schönen Tag noch!” adalah ucapan ramah saat berpisah: semoga harimu menyenangkan.'],
      ],
      vocab: [
        ['Auf Wiedersehen!', 'Sampai jumpa! (formal)'],
        ['Tschüss!', 'Dadah! (santai)'],
        ['Bis morgen!', 'Sampai besok!'],
        ['Bis bald!', 'Sampai jumpa lagi!'],
        ['Bis später!', 'Sampai nanti!'],
        ['Auf Wiederhören!', 'Sampai jumpa! (di telepon)'],
        ['Schönen Tag noch!', 'Semoga harimu menyenangkan!'],
        ['gehen', 'pergi'],
      ],
      examples: [
        ['Tschüss, bis morgen!', 'Dadah, sampai besok!'],
        ['Auf Wiedersehen, Herr Doktor!', 'Sampai jumpa, Pak Dokter!'],
        ['Ich gehe jetzt. Bis später!', 'Aku pergi sekarang. Sampai nanti!'],
        ['Danke für den Anruf. Auf Wiederhören!', 'Terima kasih atas teleponnya. Sampai jumpa!'],
        ['Bis bald, Anna!', 'Sampai jumpa lagi, Anna!'],
      ],
      text: {
        title: ['Nach dem Kurs', 'Setelah kursus'],
        lines: [
          ['Der Kurs ist zu Ende.', 'Kursus sudah selesai.'],
          ['Die Lehrerin sagt: „Auf Wiedersehen! Bis Donnerstag!“', 'Guru berkata: “Sampai jumpa! Sampai hari Kamis!”'],
          ['Tom sagt zu Sara: „Tschüss, Sara! Bis morgen!“', 'Tom berkata kepada Sara: “Dadah, Sara! Sampai besok!”'],
        ],
        checks: [
          ['Der nächste Kurs ist am Donnerstag.', 'Kursus berikutnya hari Kamis.', true],
          ['Tom sagt „Auf Wiederhören“ zu Sara.', 'Tom berkata “Auf Wiederhören” kepada Sara.', false],
        ],
      },
      writing: {
        prompt: ['Verabschiede dich von einer Freundin. Ihr seht euch morgen wieder.', 'Berpamitanlah kepada temanmu. Kalian akan bertemu lagi besok.'],
        model: ['Tschüss, Lisa! Bis morgen!', 'Dadah, Lisa! Sampai besok!'],
        keys: [['tschüss', 'tschüs', 'ciao'], ['bis morgen']],
        min: 3,
      },
      drills: [
        { t: 'mc', q: ['Du beendest ein Telefongespräch mit einer Firma. Was sagst du?', 'Kamu mengakhiri telepon dengan sebuah perusahaan. Apa yang kamu ucapkan?'], o: ['Auf Wiederhören!', 'Gute Nacht!', 'Guten Morgen!'], e: ['Am Telefon sagt man „Auf Wiederhören“.', 'Di telepon diucapkan “Auf Wiederhören” (dari hören = mendengar).'] },
        { t: 'mc', q: ['Welcher Abschied ist formell?', 'Ucapan perpisahan mana yang formal?'], o: ['Auf Wiedersehen!', 'Tschüss!', 'Bis dann!'] },
        { t: 'fill', q: ['Tschüss, bis ___! Wir sehen uns morgen.', 'Dadah, sampai besok! Kita bertemu besok.'], a: ['morgen'] },
        { t: 'fill', q: ['Auf ___, Frau Bauer!', 'Sampai jumpa, Bu Bauer!'], a: ['Wiedersehen'] },
        { t: 'mc', q: ['Ich gehe jetzt. ___!', 'Aku pergi sekarang. Sampai nanti!'], o: ['Bis später', 'Guten Morgen', 'Herzlich willkommen'] },
      ],
    },
    // 3 ─────────────────────────────────────────────────────────────
    {
      title: ["Wie geht's?", 'Apa kabar?'],
      explain: [
        ["Informell fragt man: „Wie geht's?“ oder „Wie geht es dir?“", "Secara santai orang bertanya: “Wie geht's?” atau “Wie geht es dir?”"],
        ['Formell fragt man: „Wie geht es Ihnen?“', 'Secara formal: “Wie geht es Ihnen?”'],
        ['Mögliche Antworten: Sehr gut! – Gut, danke. – Es geht. – Nicht so gut.', 'Jawaban yang mungkin: Sangat baik! – Baik, terima kasih. – Lumayan. – Kurang baik.'],
        ['Dann fragt man zurück: „Und dir?“ oder „Und Ihnen?“', 'Lalu bertanya balik: “Und dir?” (kalau kamu?) atau “Und Ihnen?” (kalau Anda?)'],
      ],
      table: {
        head: ['Pertanyaan', 'Jawaban', 'Balik bertanya'],
        rows: [
          ["Wie geht's?", 'Gut, danke.', 'Und dir?'],
          ['Wie geht es Ihnen?', 'Sehr gut, danke.', 'Und Ihnen?'],
        ],
      },
      vocab: [
        ["Wie geht's?", 'Apa kabar? (santai)'],
        ['Wie geht es Ihnen?', 'Apa kabar Anda? (formal)'],
        ['sehr gut', 'sangat baik'],
        ['Es geht.', 'Lumayan.'],
        ['nicht so gut', 'kurang baik'],
        ['Und dir?', 'Kalau kamu?'],
        ['Und Ihnen?', 'Kalau Anda?'],
        ['krank', 'sakit'],
      ],
      examples: [
        ["Hallo Mia, wie geht's?", 'Halo Mia, apa kabar?'],
        ['Danke, sehr gut. Und dir?', 'Terima kasih, sangat baik. Kalau kamu?'],
        ['Guten Tag, Frau Lang. Wie geht es Ihnen?', 'Selamat siang, Bu Lang. Apa kabar Anda?'],
        ['Es geht. Ich bin müde.', 'Lumayan. Saya lelah.'],
        ['Mir geht es nicht so gut. Ich bin krank.', 'Saya kurang baik. Saya sakit.'],
      ],
      text: {
        title: ['Im Treppenhaus', 'Di tangga gedung'],
        lines: [
          ['„Guten Morgen, Herr Fischer! Wie geht es Ihnen?“', '“Selamat pagi, Pak Fischer! Apa kabar Anda?”'],
          ['„Danke, gut. Und Ihnen, Frau Sommer?“', '“Terima kasih, baik. Dan Anda, Bu Sommer?”'],
          ['„Nicht so gut. Ich bin erkältet.“', '“Kurang baik. Saya sedang pilek.”'],
        ],
        checks: [
          ['Herr Fischer sagt: „Danke, gut.“', 'Pak Fischer berkata: “Terima kasih, baik.”', true],
          ['Frau Sommer geht es sehr gut.', 'Bu Sommer dalam keadaan sangat baik.', false],
        ],
      },
      writing: {
        prompt: ["Ein Freund fragt: „Wie geht's?“ Antworte und frag zurück.", "Seorang teman bertanya: “Wie geht's?” Jawablah, lalu tanya balik."],
        model: ['Gut, danke. Und dir?', 'Baik, terima kasih. Kalau kamu?'],
        keys: [['gut', 'super', 'prima', 'es geht', 'nicht so gut'], ['und dir']],
        min: 3,
      },
      drills: [
        { t: 'mc', q: ['Du sprichst mit deinem Chef. Wie fragst du nach seinem Befinden?', 'Kamu berbicara dengan atasanmu. Bagaimana kamu menanyakan kabarnya?'], o: ['Wie geht es Ihnen?', 'Wie geht es dir?', 'Wie geht es euch?'], e: ['Zum Chef sagt man „Sie“, also „Ihnen“.', 'Kepada atasan kita memakai “Sie”, jadi “Wie geht es Ihnen?”.'] },
        { t: 'fill', q: ['Wie geht es ___, Herr Braun?', 'Apa kabar Anda, Pak Braun?'], a: ['Ihnen'] },
        { t: 'fill', q: ['Danke, gut. Und ___, Mia?', 'Baik, terima kasih. Kalau kamu, Mia?'], a: ['dir'] },
        { t: 'mc', q: ['Dir geht es nicht gut. Was sagst du?', 'Kabarmu tidak baik. Apa yang kamu katakan?'], o: ['Nicht so gut.', 'Sehr gut!', 'Super, danke!'] },
        { t: 'mc', q: ["„Wie geht's?“ – „Gut, danke. Und ___?“", '“Apa kabar?” – “Baik, terima kasih. Kalau kamu?”'], o: ['dir', 'Ihnen', 'du'] },
      ],
    },
    // 4 ─────────────────────────────────────────────────────────────
    {
      title: ['Wie heißt du?', 'Siapa namamu?'],
      explain: [
        ['Nach dem Namen fragt man: „Wie heißt du?“ oder formell: „Wie heißen Sie?“', 'Untuk menanyakan nama: “Wie heißt du?” atau secara formal: “Wie heißen Sie?”'],
        ['Man antwortet: „Ich heiße …“ oder „Mein Name ist …“', 'Jawabannya: “Ich heiße …” (nama saya …) atau “Mein Name ist …”'],
        ['Nach dem Kennenlernen sagt man: „Freut mich!“', 'Setelah berkenalan, orang berkata: “Freut mich!” (senang berkenalan).'],
        ['Der Vorname ist zum Beispiel „Anna“, der Familienname zum Beispiel „Schmidt“.', 'Vorname adalah nama depan (mis. Anna), Familienname adalah nama keluarga (mis. Schmidt).'],
      ],
      table: {
        head: ['Pronomen', 'heißen'],
        rows: [
          ['ich', 'heiße'],
          ['du', 'heißt'],
          ['er / sie', 'heißt'],
          ['Sie', 'heißen'],
        ],
      },
      vocab: [
        ['heißen', 'bernama'],
        ['der Vorname', 'nama depan'],
        ['der Familienname', 'nama keluarga'],
        ['Freut mich!', 'Senang berkenalan!'],
        ['Wie heißt du?', 'Siapa namamu?'],
        ['Wie heißen Sie?', 'Siapa nama Anda?'],
        ['Ich heiße …', 'Nama saya …'],
        ['kennenlernen', 'berkenalan'],
      ],
      examples: [
        ['Ich heiße Budi.', 'Nama saya Budi.'],
        ['Wie heißen Sie?', 'Siapa nama Anda?'],
        ['Mein Name ist Sari Putri.', 'Nama lengkap saya Sari Putri.'],
        ['Freut mich, Budi!', 'Senang berkenalan, Budi!'],
        ['Mein Vorname ist Sari.', 'Nama depan saya Sari.'],
        ['Wie heißt deine Freundin?', 'Siapa nama temanmu itu?'],
      ],
      text: {
        title: ['Der erste Kurstag', 'Hari pertama kursus'],
        lines: [
          ['„Hallo, ich heiße Dewi. Und wie heißt du?“', '“Halo, namaku Dewi. Kalau kamu, siapa namamu?”'],
          ['„Ich heiße Marco. Freut mich!“', '“Namaku Marco. Senang berkenalan!”'],
          ['„Freut mich auch, Marco!“', '“Aku juga senang berkenalan, Marco!”'],
        ],
        checks: [
          ['Der Mann heißt Marco.', 'Pria itu bernama Marco.', true],
          ['Die Frau heißt Maria.', 'Wanita itu bernama Maria.', false],
        ],
      },
      writing: {
        prompt: ['Sag deinen Namen und frag nach dem Namen der anderen Person.', 'Sebutkan namamu dan tanyakan nama lawan bicaramu.'],
        model: ['Hallo, ich heiße Rina. Wie heißt du?', 'Halo, nama saya Rina. Siapa namamu?'],
        keys: [['ich heiße', 'mein name ist'], ['wie heißt du', 'wie heißen sie']],
        min: 5,
      },
      drills: [
        { t: 'fill', q: ['Ich ___ Budi.', 'Nama saya Budi.'], a: ['heiße'], e: ['ich heiße – du heißt – Sie heißen', 'ich heiße – du heißt – Sie heißen'] },
        { t: 'fill', q: ['Wie ___ du?', 'Siapa namamu?'], a: ['heißt'] },
        { t: 'fill', q: ['Wie ___ Sie?', 'Siapa nama Anda?'], a: ['heißen'] },
        { t: 'mc', q: ['Mein ___ ist Anna.', 'Nama saya Anna.'], o: ['Name', 'heiße', 'heißt'] },
        { t: 'mc', q: ['Ihr habt euch gerade kennengelernt. Was sagst du?', 'Kalian baru saja berkenalan. Apa yang kamu ucapkan?'], o: ['Freut mich!', 'Gute Nacht!', 'Wie bitte?'] },
      ],
    },
    // 5 ─────────────────────────────────────────────────────────────
    {
      title: ['Du oder Sie?', 'Du atau Sie? (santai atau formal)'],
      explain: [
        ['„Du“ sagt man zu Familie, Freunden, Kindern und oft unter jungen Leuten.', '“Du” dipakai untuk keluarga, teman, anak-anak, dan sering di antara anak muda.'],
        ['„Sie“ sagt man zu Fremden, im Büro und bei Behörden.', '“Sie” dipakai untuk orang yang belum dikenal, di kantor, dan di instansi pemerintah.'],
        ['Das formelle „Sie“ schreibt man immer groß.', '“Sie” yang formal selalu ditulis dengan huruf kapital.'],
        ['Mit „Sie“ benutzt man „Herr“ oder „Frau“ und den Familiennamen: Frau Becker.', 'Dengan “Sie”, kita memakai “Herr” (Pak) atau “Frau” (Bu) dan nama keluarga: Frau Becker.'],
        ['Wenn du unsicher bist, nimm „Sie“.', 'Jika ragu, pakai “Sie”.'],
      ],
      table: {
        head: ['Topik', 'santai (du)', 'formal (Sie)'],
        speak: [1, 2],
        rows: [
          ['Nama', 'Wie heißt du?', 'Wie heißen Sie?'],
          ['Asal', 'Woher kommst du?', 'Woher kommen Sie?'],
          ['Kabar', 'Wie geht es dir?', 'Wie geht es Ihnen?'],
        ],
      },
      vocab: [
        ['du', 'kamu (santai)'],
        ['Sie', 'Anda (formal)'],
        ['Herr', 'Bapak, Tuan'],
        ['Frau', 'Ibu, Nyonya'],
        ['der Chef', 'atasan, bos'],
        ['die Kollegin', 'rekan kerja perempuan'],
        ['der Kunde', 'pelanggan'],
        ['höflich', 'sopan'],
      ],
      examples: [
        ['Guten Tag, Herr Becker!', 'Selamat siang, Pak Becker!'],
        ['Woher kommen Sie, Frau Kim?', 'Anda berasal dari mana, Bu Kim?'],
        ['Lisa, woher kommst du?', 'Lisa, kamu berasal dari mana?'],
        ['Mein Chef heißt Herr Wagner.', 'Atasan saya bernama Pak Wagner.'],
        ['Meine Kollegin ist sehr höflich.', 'Rekan kerjaku sangat sopan.'],
      ],
      text: {
        title: ['Im Büro', 'Di kantor'],
        lines: [
          ['Herr Wagner ist der Chef. Alle sagen „Sie“ zu ihm.', 'Pak Wagner adalah atasan. Semua orang memakai “Sie” kepadanya.'],
          ['Anna und Ben sind Kollegen. Sie sagen „du“.', 'Anna dan Ben adalah rekan kerja. Mereka memakai “du”.'],
          ['Zu Kunden sagt Anna immer „Sie“.', 'Kepada pelanggan, Anna selalu memakai “Sie”.'],
        ],
        checks: [
          ['Anna sagt „du“ zu Ben.', 'Anna memakai “du” kepada Ben.', true],
          ['Anna sagt „du“ zu Kunden.', 'Anna memakai “du” kepada pelanggan.', false],
        ],
      },
      writing: {
        prompt: ['Frag eine fremde Frau höflich nach ihrem Namen.', 'Tanyakan nama seorang wanita yang belum kamu kenal dengan sopan.'],
        model: ['Entschuldigung, wie heißen Sie?', 'Permisi, siapa nama Anda?'],
        keys: [['wie heißen sie', 'wie ist ihr name']],
        min: 3,
      },
      drills: [
        { t: 'mc', q: ['Du sprichst mit einem Kind. Was sagst du?', 'Kamu berbicara dengan seorang anak. Apa yang kamu ucapkan?'], o: ['Wie heißt du?', 'Wie heißen Sie?', 'Wie heißt Sie?'] },
        { t: 'mc', q: ['Du sprichst mit einem Polizisten. Was sagst du?', 'Kamu berbicara dengan seorang polisi. Apa yang kamu ucapkan?'], o: ['Woher kommen Sie?', 'Woher kommst du?', 'Woher kommt du?'], e: ['Zu Fremden und Beamten sagt man „Sie“.', 'Kepada orang asing dan petugas kita memakai “Sie”.'] },
        { t: 'fill', q: ['Guten Tag, ___ Becker! Wie geht es Ihnen?', 'Selamat siang, Pak Becker! Apa kabar Anda?'], a: ['Herr'] },
        { t: 'fill', q: ['Woher kommen ___, Frau Kim?', 'Anda berasal dari mana, Bu Kim?'], a: ['Sie'] },
        { t: 'mc', q: ['Wie schreibt man das formelle „Sie“?', 'Bagaimana menulis “Sie” yang formal?'], o: ['immer groß: Sie', 'immer klein: sie', 'wie man will'] },
      ],
    },
    // 6 ─────────────────────────────────────────────────────────────
    {
      title: ['Woher kommst du?', 'Kamu berasal dari mana?'],
      explain: [
        ['Nach der Herkunft fragt man: „Woher kommst du?“ oder „Woher kommen Sie?“', 'Untuk menanyakan asal: “Woher kommst du?” atau “Woher kommen Sie?”'],
        ['Man antwortet mit „aus“: „Ich komme aus Indonesien.“', 'Jawabannya memakai “aus” (dari): “Ich komme aus Indonesien.”'],
        ['Das Verb „kommen“ ändert die Endung: ich komme, du kommst, er kommt.', 'Kata kerja “kommen” berubah akhirannya: ich komme, du kommst, er kommt.'],
        ['Man kann auch die Stadt sagen: „Ich komme aus Bandung.“', 'Bisa juga menyebut kota: “Ich komme aus Bandung.”'],
      ],
      table: {
        head: ['Pronomen', 'kommen'],
        rows: [
          ['ich', 'komme'],
          ['du', 'kommst'],
          ['er / sie', 'kommt'],
          ['wir', 'kommen'],
          ['Sie', 'kommen'],
        ],
      },
      vocab: [
        ['kommen', 'datang, berasal'],
        ['woher', 'dari mana'],
        ['aus', 'dari'],
        ['Indonesien', 'Indonesia'],
        ['Deutschland', 'Jerman'],
        ['Österreich', 'Austria'],
        ['das Land', 'negara'],
        ['die Heimat', 'kampung halaman, tanah air'],
      ],
      examples: [
        ['Woher kommst du?', 'Kamu berasal dari mana?'],
        ['Ich komme aus Indonesien.', 'Saya berasal dari Indonesia.'],
        ['Woher kommen Sie?', 'Anda berasal dari mana?'],
        ['Er kommt aus Deutschland.', 'Dia (laki-laki) berasal dari Jerman.'],
        ['Maria kommt aus Österreich.', 'Maria berasal dari Austria.'],
        ['Ich komme aus Surabaya.', 'Saya berasal dari Surabaya.'],
      ],
      text: {
        title: ['Eine internationale Klasse', 'Kelas internasional'],
        lines: [
          ['In meinem Kurs sind Leute aus vielen Ländern.', 'Di kursusku ada orang dari banyak negara.'],
          ['Ali kommt aus der Türkei, Ana kommt aus Brasilien.', 'Ali berasal dari Turki, Ana berasal dari Brasil.'],
          ['Ich komme aus Indonesien, aus Medan.', 'Aku berasal dari Indonesia, dari Medan.'],
        ],
        checks: [
          ['Ana kommt aus Brasilien.', 'Ana berasal dari Brasil.', true],
          ['Ali kommt aus Indonesien.', 'Ali berasal dari Indonesia.', false],
        ],
      },
      writing: {
        prompt: ['Schreib, woher du kommst: Land und Stadt.', 'Tulis dari mana kamu berasal: negara dan kota.'],
        model: ['Ich komme aus Indonesien, aus Semarang.', 'Saya berasal dari Indonesia, dari Semarang.'],
        keys: [['komme aus']],
        min: 4,
      },
      drills: [
        { t: 'fill', q: ['Ich ___ aus Indonesien.', 'Saya berasal dari Indonesia.'], a: ['komme'] },
        { t: 'fill', q: ['Woher ___ du?', 'Kamu berasal dari mana?'], a: ['kommst'], e: ['Mit „du“ endet das Verb auf „-st“: du kommst.', 'Dengan “du”, kata kerja berakhiran “-st”: du kommst.'] },
        { t: 'fill', q: ['Er ___ aus Deutschland.', 'Dia berasal dari Jerman.'], a: ['kommt'] },
        { t: 'mc', q: ['Ich komme ___ Bandung.', 'Saya berasal dari Bandung.'], o: ['aus', 'in', 'nach'], e: ['Für die Herkunft benutzt man „aus“.', 'Untuk asal, pakai “aus”.'] },
        { t: 'mc', q: ['___ kommen Sie?', 'Anda berasal dari mana?'], o: ['Woher', 'Wo', 'Wie'] },
      ],
    },
    // 7 ─────────────────────────────────────────────────────────────
    {
      title: ['Wo wohnst du?', 'Kamu tinggal di mana?'],
      explain: [
        ['Nach dem Wohnort fragt man: „Wo wohnst du?“ oder „Wo wohnen Sie?“', 'Untuk menanyakan tempat tinggal: “Wo wohnst du?” atau “Wo wohnen Sie?”'],
        ['Man antwortet mit „in“: „Ich wohne in Jakarta.“', 'Jawabannya memakai “in” (di): “Ich wohne in Jakarta.”'],
        ['Achtung: „Woher?“ fragt nach der Herkunft, „Wo?“ nach dem Ort jetzt.', 'Perhatikan: “Woher?” menanyakan asal, “Wo?” menanyakan tempat sekarang.'],
        ['Mit Straße sagt man: „Ich wohne in der Bahnhofstraße 5.“', 'Dengan nama jalan: “Ich wohne in der Bahnhofstraße 5.”'],
      ],
      table: {
        head: ['Pronomen', 'wohnen'],
        rows: [
          ['ich', 'wohne'],
          ['du', 'wohnst'],
          ['er / sie', 'wohnt'],
          ['wir', 'wohnen'],
          ['Sie', 'wohnen'],
        ],
      },
      vocab: [
        ['wohnen', 'tinggal'],
        ['wo', 'di mana'],
        ['in', 'di (dalam)'],
        ['die Adresse', 'alamat'],
        ['die Hausnummer', 'nomor rumah'],
        ['die Wohnung', 'apartemen, tempat tinggal'],
        ['jetzt', 'sekarang'],
        ['seit', 'sejak'],
      ],
      examples: [
        ['Wo wohnst du?', 'Kamu tinggal di mana?'],
        ['Ich wohne in Jakarta.', 'Saya tinggal di Jakarta.'],
        ['Wo wohnen Sie, Herr Lee?', 'Anda tinggal di mana, Pak Lee?'],
        ['Jetzt wohne ich in Berlin.', 'Sekarang saya tinggal di Berlin.'],
        ['Wir wohnen in der Goethestraße.', 'Kami tinggal di Jalan Goethe.'],
        ['Meine Adresse ist Hauptstraße drei.', 'Alamat saya Hauptstraße nomor tiga.'],
      ],
      text: {
        title: ['Von Bandung nach Hamburg', 'Dari Bandung ke Hamburg'],
        lines: [
          ['Rizky kommt aus Indonesien.', 'Rizky berasal dari Indonesia.'],
          ['Er wohnt seit zwei Jahren in Hamburg.', 'Dia tinggal di Hamburg sejak dua tahun yang lalu.'],
          ['Seine Wohnung ist klein, aber gemütlich.', 'Apartemennya kecil, tetapi nyaman.'],
        ],
        checks: [
          ['Rizky wohnt in Hamburg.', 'Rizky tinggal di Hamburg.', true],
          ['Rizky wohnt seit fünf Jahren in Hamburg.', 'Rizky tinggal di Hamburg sejak lima tahun lalu.', false],
        ],
      },
      writing: {
        prompt: ['Schreib, woher du kommst und wo du jetzt wohnst.', 'Tulis dari mana kamu berasal dan di mana kamu tinggal sekarang.'],
        model: ['Ich komme aus Indonesien. Ich wohne jetzt in Yogyakarta.', 'Saya berasal dari Indonesia. Sekarang saya tinggal di Yogyakarta.'],
        keys: [['komme aus'], ['wohne in', 'wohne jetzt in']],
        min: 6,
      },
      drills: [
        { t: 'fill', q: ['Ich ___ in Jakarta.', 'Saya tinggal di Jakarta.'], a: ['wohne'] },
        { t: 'fill', q: ['Wo ___ du?', 'Kamu tinggal di mana?'], a: ['wohnst'] },
        { t: 'mc', q: ['Ich wohne ___ Berlin.', 'Saya tinggal di Berlin.'], o: ['in', 'aus', 'nach'], e: ['Für den Wohnort benutzt man „in“.', 'Untuk tempat tinggal, pakai “in”.'] },
        { t: 'mc', q: ['___ wohnen Sie?', 'Anda tinggal di mana?'], o: ['Wo', 'Woher', 'Wer'] },
        { t: 'fill', q: ['Anna ___ in Köln.', 'Anna tinggal di Köln.'], a: ['wohnt'] },
      ],
    },
    // 8 ─────────────────────────────────────────────────────────────
    {
      title: ['Wie alt bist du?', 'Berapa umurmu?'],
      explain: [
        ['Nach dem Alter fragt man: „Wie alt bist du?“ oder „Wie alt sind Sie?“', 'Untuk menanyakan umur: “Wie alt bist du?” atau “Wie alt sind Sie?”'],
        ['Man antwortet: „Ich bin 25 Jahre alt.“ oder kurz: „Ich bin 25.“', 'Jawabannya: “Ich bin 25 Jahre alt.” atau singkat: “Ich bin 25.”'],
        ['Für das Alter benutzt man das Verb „sein“, nicht „haben“.', 'Untuk umur dipakai kata kerja “sein” (adalah), bukan “haben” (punya).'],
        ['Erwachsene fragt man nicht oft nach dem Alter – das ist eher privat.', 'Orang dewasa jarang ditanya umurnya — itu cukup pribadi.'],
      ],
      table: {
        head: ['Pronomen', 'sein', 'Contoh'],
        rows: [
          ['ich', 'bin', 'Ich bin 30.'],
          ['du', 'bist', 'Du bist 18.'],
          ['er / sie', 'ist', 'Sie ist 7.'],
          ['Sie', 'sind', 'Sie sind 45.'],
        ],
      },
      vocab: [
        ['alt', 'tua; berumur'],
        ['jung', 'muda'],
        ['das Alter', 'umur, usia'],
        ['das Kind', 'anak'],
        ['das Baby', 'bayi'],
        ['der Geburtstag', 'ulang tahun'],
        ['der Monat', 'bulan'],
        ['erst', 'baru (saja)'],
      ],
      examples: [
        ['Wie alt bist du?', 'Berapa umurmu?'],
        ['Ich bin dreiundzwanzig Jahre alt.', 'Saya berumur dua puluh tiga tahun.'],
        ['Wie alt sind Sie?', 'Berapa umur Anda?'],
        ['Mein Sohn ist erst drei.', 'Anak laki-lakiku baru berumur tiga tahun.'],
        ['Heute ist mein Geburtstag.', 'Hari ini ulang tahunku.'],
        ['Das Baby ist sechs Monate alt.', 'Bayi itu berumur enam bulan.'],
      ],
      text: {
        title: ['Familie Hartono', 'Keluarga Hartono'],
        lines: [
          ['Herr Hartono ist vierzig Jahre alt.', 'Pak Hartono berumur empat puluh tahun.'],
          ['Seine Tochter Nia ist zwölf und sein Sohn Adi ist acht.', 'Putrinya, Nia, berumur dua belas dan putranya, Adi, berumur delapan.'],
          ['Heute hat Adi Geburtstag. Jetzt ist er neun!', 'Hari ini Adi berulang tahun. Sekarang dia berumur sembilan!'],
        ],
        checks: [
          ['Nia ist zwölf Jahre alt.', 'Nia berumur dua belas tahun.', true],
          ['Adi ist jetzt acht Jahre alt.', 'Sekarang Adi berumur delapan tahun.', false],
        ],
      },
      writing: {
        prompt: ['Wie alt bist du? Schreib einen ganzen Satz.', 'Berapa umurmu? Tulis satu kalimat lengkap.'],
        model: ['Ich bin 25 Jahre alt.', 'Saya berumur 25 tahun.'],
        keys: [['ich bin'], ['jahre', 'alt']],
        min: 3,
      },
      drills: [
        { t: 'mc', q: ['Ich ___ 20 Jahre alt.', 'Saya berumur 20 tahun.'], o: ['bin', 'habe', 'heiße'], e: ['Für das Alter benutzt man „sein“: Ich bin 20.', 'Untuk umur dipakai “sein”: Ich bin 20 (bukan “Ich habe 20”).'] },
        { t: 'fill', q: ['Wie alt ___ du?', 'Berapa umurmu?'], a: ['bist'] },
        { t: 'fill', q: ['Wie alt ___ Sie, Frau Weber?', 'Berapa umur Anda, Bu Weber?'], a: ['sind'] },
        { t: 'mc', q: ['Meine Tochter ___ sieben.', 'Putriku berumur tujuh tahun.'], o: ['ist', 'bist', 'bin'] },
        { t: 'mc', q: ['Welcher Satz ist richtig?', 'Kalimat mana yang benar?'], o: ['Ich bin 30 Jahre alt.', 'Ich habe 30 Jahre.', 'Ich habe 30 Jahre alt.'] },
      ],
    },
    // 9 ─────────────────────────────────────────────────────────────
    {
      title: ['Telefonnummer und E-Mail', 'Nomor telepon dan e-mail'],
      explain: [
        ['Telefonnummern sagt man meistens Ziffer für Ziffer: null – eins – sieben …', 'Nomor telepon biasanya diucapkan angka per angka: null – eins – sieben …'],
        ['Man fragt: „Wie ist deine Telefonnummer?“ oder „Wie ist Ihre Telefonnummer?“', 'Pertanyaannya: “Wie ist deine Telefonnummer?” atau “Wie ist Ihre Telefonnummer?”'],
        ['Bei E-Mail-Adressen sagt man „ät“ für @ und „Punkt“ für den Punkt.', 'Pada alamat e-mail, @ dibaca “ät” dan tanda titik dibaca “Punkt”.'],
        ['Viele sagen am Telefon „zwo“ statt „zwei“, damit man es nicht mit „drei“ verwechselt.', 'Di telepon banyak orang bilang “zwo” untuk angka 2 agar tidak tertukar dengan “drei”.'],
      ],
      vocab: [
        ['die Telefonnummer', 'nomor telepon'],
        ['die Handynummer', 'nomor HP'],
        ['die E-Mail-Adresse', 'alamat e-mail'],
        ['der Punkt', 'titik'],
        ['anrufen', 'menelepon'],
        ['das Handy', 'ponsel, HP'],
        ['Wie ist deine Nummer?', 'Berapa nomormu?'],
        ['Wie ist Ihre Nummer?', 'Berapa nomor Anda?'],
      ],
      examples: [
        ['Wie ist deine Telefonnummer?', 'Berapa nomor teleponmu?'],
        ['Wie ist Ihre E-Mail-Adresse?', 'Apa alamat e-mail Anda?'],
        ['Ruf mich bitte an!', 'Tolong telepon aku!'],
        ['Ich habe ein neues Handy.', 'Aku punya HP baru.'],
        ['Hast du eine Handynummer?', 'Kamu punya nomor HP?'],
      ],
      text: {
        title: ['Neue Kontakte', 'Kontak baru'],
        lines: [
          ['Jana: „Wie ist deine Handynummer, Paul?“', 'Jana: “Berapa nomor HP-mu, Paul?”'],
          ['Paul: „Null eins sieben sechs, drei vier fünf, acht neun.“', 'Paul: “Nol satu tujuh enam, tiga empat lima, delapan sembilan.”'],
          ['Jana: „Danke! Ich rufe dich morgen an.“', 'Jana: “Terima kasih! Aku akan meneleponmu besok.”'],
        ],
        checks: [
          ['Jana ruft Paul morgen an.', 'Jana akan menelepon Paul besok.', true],
          ['Paul fragt nach Janas Nummer.', 'Paul menanyakan nomor Jana.', false],
        ],
      },
      writing: {
        prompt: ['Frag eine Freundin nach ihrer Telefonnummer.', 'Tanyakan nomor telepon kepada temanmu.'],
        model: ['Wie ist deine Telefonnummer?', 'Berapa nomor teleponmu?'],
        keys: [['wie ist deine'], ['nummer']],
        min: 3,
      },
      drills: [
        { t: 'mc', q: ['Wie sagt man „@“ in einer E-Mail-Adresse?', 'Bagaimana “@” diucapkan dalam alamat e-mail?'], o: ['ät', 'Punkt', 'Strich'] },
        { t: 'mc', q: ['Wie sagt man den Punkt in einer E-Mail-Adresse?', 'Bagaimana tanda titik diucapkan dalam alamat e-mail?'], o: ['Punkt', 'ät', 'Komma'] },
        { t: 'fill', q: ['Wie ist deine ___? – Null eins fünf eins …', 'Berapa nomor teleponmu? – Nol satu lima satu …'], a: ['Telefonnummer', 'Handynummer', 'Nummer'] },
        { t: 'mc', q: ['Wie ist ___ Nummer, Frau Berg?', 'Berapa nomor Anda, Bu Berg?'], o: ['Ihre', 'deine', 'du'], e: ['Zu Frau Berg sagt man „Sie“, also „Ihre Nummer“.', 'Kepada Bu Berg kita memakai “Sie”, jadi “Ihre Nummer”.'] },
        { t: 'mc', q: ['Was sagen viele Deutsche am Telefon für „2“?', 'Apa yang sering diucapkan orang Jerman untuk angka 2 di telepon?'], o: ['zwo', 'zwanzig', 'zweite'] },
      ],
    },
    // 10 ────────────────────────────────────────────────────────────
    {
      title: ['Ich stelle mich vor', 'Memperkenalkan diri'],
      explain: [
        ['Bei einer Vorstellung sagt man Name, Herkunft, Wohnort, Alter, Sprachen und Beruf.', 'Saat memperkenalkan diri, sebutkan nama, asal, tempat tinggal, umur, bahasa, dan pekerjaan.'],
        ['Man verbindet Sätze mit „und“: „Ich komme aus Indonesien und wohne in Bogor.“', 'Kalimat bisa disambung dengan “und” (dan).'],
        ['Im Formular steht oft: Vorname, Familienname, Geburtsdatum, Adresse.', 'Di formulir biasanya ada: nama depan, nama keluarga, tanggal lahir, alamat.'],
        ['Das ist wichtig für die A1-Prüfung, Teil Sprechen.', 'Ini penting untuk ujian A1 bagian Sprechen (berbicara).'],
      ],
      vocab: [
        ['sich vorstellen', 'memperkenalkan diri'],
        ['die Sprache', 'bahasa'],
        ['ein bisschen', 'sedikit'],
        ['der Beruf', 'pekerjaan, profesi'],
        ['das Hobby', 'hobi'],
        ['das Formular', 'formulir'],
        ['verheiratet', 'menikah'],
        ['ledig', 'lajang'],
      ],
      examples: [
        ['Ich heiße Arif und komme aus Indonesien.', 'Nama saya Arif dan saya berasal dari Indonesia.'],
        ['Ich wohne in Bogor.', 'Saya tinggal di Bogor.'],
        ['Ich spreche Indonesisch und ein bisschen Deutsch.', 'Saya berbicara bahasa Indonesia dan sedikit bahasa Jerman.'],
        ['Mein Hobby ist Fußball.', 'Hobi saya sepak bola.'],
        ['Ich bin ledig.', 'Saya masih lajang.'],
        ['Bitte füllen Sie das Formular aus.', 'Silakan isi formulir ini.'],
      ],
      text: {
        title: ['Steckbrief', 'Profil singkat'],
        lines: [
          ['Name: Lestari Wulandari', 'Nama: Lestari Wulandari'],
          ['Alter: 27 Jahre. Herkunft: Indonesien. Wohnort: Leipzig.', 'Umur: 27 tahun. Asal: Indonesia. Tempat tinggal: Leipzig.'],
          ['Sprachen: Indonesisch, Englisch und ein bisschen Deutsch.', 'Bahasa: Indonesia, Inggris, dan sedikit Jerman.'],
          ['Hobbys: Kochen und Reisen.', 'Hobi: memasak dan bepergian.'],
        ],
        checks: [
          ['Lestari wohnt in Leipzig.', 'Lestari tinggal di Leipzig.', true],
          ['Lestari spricht sehr gut Deutsch.', 'Lestari berbicara bahasa Jerman dengan sangat baik.', false],
          ['Lestari reist gern.', 'Lestari suka bepergian.', true],
        ],
      },
      writing: {
        prompt: ['Stell dich vor: Name, Herkunft, Wohnort und Sprachen (3–4 Sätze).', 'Perkenalkan dirimu: nama, asal, tempat tinggal, dan bahasa (3–4 kalimat).'],
        model: [
          'Ich heiße Arif. Ich komme aus Indonesien und wohne in Bogor. Ich spreche Indonesisch, Englisch und ein bisschen Deutsch.',
          'Nama saya Arif. Saya berasal dari Indonesia dan tinggal di Bogor. Saya berbicara bahasa Indonesia, Inggris, dan sedikit bahasa Jerman.',
        ],
        keys: [['ich heiße', 'mein name ist'], ['komme aus'], ['wohne in'], ['spreche']],
        min: 12,
      },
      drills: [
        { t: 'mc', q: ['Was passt nicht in eine Vorstellung?', 'Apa yang tidak cocok dalam perkenalan diri?'], o: ['Gute Nacht!', 'Ich heiße Arif.', 'Ich wohne in Bogor.'] },
        { t: 'fill', q: ['Ich ___ Indonesisch und Englisch.', 'Saya berbicara bahasa Indonesia dan Inggris.'], a: ['spreche'] },
        { t: 'mc', q: ['Ich heiße Arif ___ komme aus Indonesien.', 'Nama saya Arif dan saya berasal dari Indonesia.'], o: ['und', 'aber', 'oder'] },
        { t: 'mc', q: ['Mein ___ ist Fußball.', 'Hobi saya sepak bola.'], o: ['Hobby', 'Beruf', 'Name'] },
        { t: 'fill', q: ['Ich spreche ein ___ Deutsch.', 'Saya berbicara sedikit bahasa Jerman.'], a: ['bisschen'] },
      ],
    },
  ],
};

export default level;

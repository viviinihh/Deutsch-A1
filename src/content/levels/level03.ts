import type { LevelContent } from '../types';

const level: LevelContent = {
  n: 3,
  title: ['Länder, Sprachen & Berufe', 'Negara, Bahasa & Profesi'],
  icon: '🌍',
  goal: [
    'Du sprichst über Länder, Sprachen, Nationalitäten, Berufe und Arbeitsorte.',
    'Kamu bisa membicarakan negara, bahasa, kebangsaan, profesi, dan tempat kerja.',
  ],
  topics: [
    // 1 ─────────────────────────────────────────────────────────────
    {
      title: ['Länder', 'Negara'],
      explain: [
        ['Die meisten Länder haben keinen Artikel: Deutschland, Indonesien, Japan.', 'Kebanyakan nama negara tidak memakai artikel: Deutschland, Indonesien, Japan.'],
        ['Man sagt: „Ich komme aus Japan.“ und „Ich wohne in Japan.“', 'Kita bilang: “Ich komme aus Japan.” (dari Jepang) dan “Ich wohne in Japan.” (di Jepang)'],
        ['Für eine Reise sagt man „nach“: „Ich fliege nach Deutschland.“', 'Untuk tujuan perjalanan dipakai “nach” (ke): “Ich fliege nach Deutschland.”'],
        ['Viele Ländernamen sind ähnlich wie im Indonesischen, aber die Aussprache ist anders.', 'Banyak nama negara mirip bahasa Indonesia, tetapi pelafalannya berbeda.'],
      ],
      table: {
        head: ['Pertanyaan', 'Preposisi', 'Contoh'],
        speak: [0, 2],
        rows: [
          ['Woher?', 'aus (dari)', 'aus Japan'],
          ['Wo?', 'in (di)', 'in Japan'],
          ['Wohin?', 'nach (ke)', 'nach Japan'],
        ],
      },
      vocab: [
        ['Japan', 'Jepang'],
        ['China', 'Tiongkok'],
        ['Frankreich', 'Prancis'],
        ['Spanien', 'Spanyol'],
        ['Italien', 'Italia'],
        ['England', 'Inggris'],
        ['Australien', 'Australia'],
        ['fliegen', 'terbang (naik pesawat)'],
      ],
      examples: [
        ['Kenji kommt aus Japan.', 'Kenji berasal dari Jepang.'],
        ['Ich fliege nach Frankreich.', 'Saya terbang ke Prancis.'],
        ['Wir wohnen in Spanien.', 'Kami tinggal di Spanyol.'],
        ['Paris liegt in Frankreich.', 'Paris terletak di Prancis.'],
        ['Im Sommer reise ich nach Italien.', 'Pada musim panas saya bepergian ke Italia.'],
      ],
      text: {
        title: ['Eine Weltreise', 'Keliling dunia'],
        lines: [
          ['Familie Schulz macht eine große Reise.', 'Keluarga Schulz melakukan perjalanan besar.'],
          ['Zuerst fliegen sie nach China, dann nach Australien.', 'Pertama mereka terbang ke Tiongkok, lalu ke Australia.'],
          ['Am Ende besuchen sie Freunde in Indonesien.', 'Pada akhirnya mereka mengunjungi teman di Indonesia.'],
        ],
        checks: [
          ['Familie Schulz fliegt zuerst nach China.', 'Keluarga Schulz pertama terbang ke Tiongkok.', true],
          ['Sie besuchen Freunde in Japan.', 'Mereka mengunjungi teman di Jepang.', false],
        ],
      },
      writing: {
        prompt: ['Schreib: Woher kommst du und wohin möchtest du reisen?', 'Tulis: dari mana kamu berasal dan ke negara mana kamu ingin bepergian?'],
        model: ['Ich komme aus Indonesien. Ich möchte nach Deutschland reisen.', 'Saya berasal dari Indonesia. Saya ingin bepergian ke Jerman.'],
        keys: [['komme aus'], ['nach']],
        min: 6,
      },
      drills: [
        { t: 'mc', q: ['Ich fliege ___ Japan.', 'Saya terbang ke Jepang.'], o: ['nach', 'aus', 'in'], e: ['Für das Ziel einer Reise benutzt man „nach“.', 'Untuk tujuan perjalanan dipakai “nach” (ke).'] },
        { t: 'mc', q: ['Kenji kommt ___ Japan.', 'Kenji berasal dari Jepang.'], o: ['aus', 'nach', 'in'] },
        { t: 'mc', q: ['Wir wohnen ___ Spanien.', 'Kami tinggal di Spanyol.'], o: ['in', 'nach', 'aus'] },
        { t: 'mc', q: ['Wie heißt „Prancis“ auf Deutsch?', 'Apa bahasa Jermannya “Prancis”?'], o: ['Frankreich', 'Frankland', 'Franzien'] },
        { t: 'fill', q: ['Rom liegt in ___.', 'Roma terletak di Italia.'], a: ['Italien'] },
      ],
    },
    // 2 ─────────────────────────────────────────────────────────────
    {
      title: ['Länder mit Artikel', 'Negara yang memakai artikel'],
      explain: [
        ['Einige Länder haben einen Artikel: die Schweiz, die Türkei, der Iran.', 'Beberapa negara memakai artikel: die Schweiz (Swiss), die Türkei (Turki), der Iran.'],
        ['Manche Länder sind Plural: die USA, die Niederlande, die Philippinen.', 'Beberapa negara berbentuk jamak: die USA, die Niederlande (Belanda), die Philippinen (Filipina).'],
        ['Nach „aus“ und „in“ ändert sich der Artikel: aus der Schweiz, in den USA.', 'Setelah “aus” dan “in”, artikelnya berubah: aus der Schweiz, in den USA.'],
        ['Für das Reiseziel sagt man hier „in“ statt „nach“: Ich fliege in die USA.', 'Untuk negara berartikel, tujuan perjalanan memakai “in”, bukan “nach”: Ich fliege in die USA.'],
      ],
      table: {
        head: ['Negara', 'aus … (dari)', 'in … (di)'],
        rows: [
          ['die Schweiz', 'aus der Schweiz', 'in der Schweiz'],
          ['die Türkei', 'aus der Türkei', 'in der Türkei'],
          ['die USA', 'aus den USA', 'in den USA'],
          ['die Niederlande', 'aus den Niederlanden', 'in den Niederlanden'],
          ['der Iran', 'aus dem Iran', 'im Iran'],
        ],
      },
      vocab: [
        ['die Schweiz', 'Swiss'],
        ['die Türkei', 'Turki'],
        ['die USA', 'Amerika Serikat'],
        ['die Niederlande', 'Belanda'],
        ['die Philippinen', 'Filipina'],
        ['der Iran', 'Iran'],
        ['die Ukraine', 'Ukraina'],
        ['der Artikel', 'artikel, kata sandang'],
      ],
      examples: [
        ['Lukas kommt aus der Schweiz.', 'Lukas berasal dari Swiss.'],
        ['Ayşe wohnt in der Türkei.', 'Ayşe tinggal di Turki.'],
        ['Mein Onkel lebt in den USA.', 'Pamanku tinggal di Amerika Serikat.'],
        ['Wir fliegen in die Niederlande.', 'Kami terbang ke Belanda.'],
        ['Maria kommt aus den Philippinen.', 'Maria berasal dari Filipina.'],
      ],
      text: {
        title: ['Kollegen aus aller Welt', 'Rekan kerja dari seluruh dunia'],
        lines: [
          ['In unserer Firma arbeiten Menschen aus vielen Ländern.', 'Di perusahaan kami bekerja orang-orang dari banyak negara.'],
          ['Herr Meier kommt aus der Schweiz und Frau Yilmaz aus der Türkei.', 'Pak Meier berasal dari Swiss dan Bu Yilmaz dari Turki.'],
          ['Unser Chef kommt aus den USA.', 'Atasan kami berasal dari Amerika Serikat.'],
        ],
        checks: [
          ['Frau Yilmaz kommt aus der Türkei.', 'Bu Yilmaz berasal dari Turki.', true],
          ['Der Chef kommt aus der Schweiz.', 'Atasannya berasal dari Swiss.', false],
        ],
      },
      writing: {
        prompt: ['Übersetze: „Lukas berasal dari Swiss.“', 'Terjemahkan ke bahasa Jerman: “Lukas berasal dari Swiss.”'],
        model: ['Lukas kommt aus der Schweiz.', 'Lukas berasal dari Swiss.'],
        keys: [['aus der schweiz']],
        min: 4,
      },
      drills: [
        { t: 'mc', q: ['Ich komme aus ___ Schweiz.', 'Saya berasal dari Swiss.'], o: ['der', 'die', 'den'], e: ['„die Schweiz“ wird nach „aus“ zu „aus der Schweiz“.', '“die Schweiz” setelah “aus” menjadi “aus der Schweiz”.'] },
        { t: 'mc', q: ['Er wohnt in ___ USA.', 'Dia tinggal di Amerika Serikat.'], o: ['den', 'der', 'die'], e: ['Die USA sind Plural: in den USA.', 'USA berbentuk jamak: in den USA.'] },
        { t: 'mc', q: ['Wir fliegen ___ die Türkei.', 'Kami terbang ke Turki.'], o: ['in', 'nach', 'aus'] },
        { t: 'mc', q: ['Welches Land hat einen Artikel?', 'Negara mana yang memakai artikel?'], o: ['die Schweiz', 'Japan', 'Deutschland'] },
        { t: 'fill', q: ['Maria kommt aus den ___. (Filipina)', 'Maria berasal dari Filipina.'], a: ['Philippinen'] },
      ],
    },
    // 3 ─────────────────────────────────────────────────────────────
    {
      title: ['Sprachen', 'Bahasa'],
      explain: [
        ['Viele Sprachen enden auf „-isch“: Englisch, Japanisch, Indonesisch.', 'Banyak nama bahasa berakhiran “-isch”: Englisch, Japanisch, Indonesisch.'],
        ['Eine Ausnahme ist Deutsch.', 'Pengecualiannya adalah Deutsch (bahasa Jerman).'],
        ['Sprachen haben keinen Artikel: „Ich lerne Deutsch.“', 'Nama bahasa tidak memakai artikel: “Ich lerne Deutsch.”'],
        ['Die Muttersprache ist die erste Sprache, die man als Kind lernt.', 'Muttersprache adalah bahasa ibu, bahasa pertama yang dipelajari sejak kecil.'],
      ],
      vocab: [
        ['Deutsch', 'bahasa Jerman'],
        ['Englisch', 'bahasa Inggris'],
        ['Indonesisch', 'bahasa Indonesia'],
        ['Japanisch', 'bahasa Jepang'],
        ['Chinesisch', 'bahasa Mandarin'],
        ['Arabisch', 'bahasa Arab'],
        ['Französisch', 'bahasa Prancis'],
        ['die Muttersprache', 'bahasa ibu'],
      ],
      examples: [
        ['Ich lerne Deutsch.', 'Saya belajar bahasa Jerman.'],
        ['Meine Muttersprache ist Indonesisch.', 'Bahasa ibu saya bahasa Indonesia.'],
        ['In Österreich spricht man Deutsch.', 'Di Austria orang berbahasa Jerman.'],
        ['Kenji spricht Japanisch und Englisch.', 'Kenji berbicara bahasa Jepang dan Inggris.'],
        ['Englisch ist nicht schwer.', 'Bahasa Inggris tidak sulit.'],
      ],
      text: {
        title: ['Sprachen in der Familie', 'Bahasa dalam keluarga'],
        lines: [
          ['Meine Mutter kommt aus Java und spricht Javanisch.', 'Ibuku berasal dari Jawa dan berbicara bahasa Jawa.'],
          ['Mein Vater spricht Indonesisch und Arabisch.', 'Ayahku berbicara bahasa Indonesia dan bahasa Arab.'],
          ['Ich lerne jetzt Deutsch, denn ich möchte in Deutschland studieren.', 'Sekarang aku belajar bahasa Jerman karena ingin kuliah di Jerman.'],
        ],
        checks: [
          ['Die Mutter spricht Javanisch.', 'Ibunya berbicara bahasa Jawa.', true],
          ['Die Person lernt Japanisch.', 'Orang itu belajar bahasa Jepang.', false],
        ],
      },
      writing: {
        prompt: ['Was ist deine Muttersprache? Welche Sprache lernst du?', 'Apa bahasa ibumu? Bahasa apa yang sedang kamu pelajari?'],
        model: ['Meine Muttersprache ist Indonesisch. Ich lerne Deutsch.', 'Bahasa ibu saya bahasa Indonesia. Saya belajar bahasa Jerman.'],
        keys: [['muttersprache'], ['lerne']],
        min: 6,
      },
      drills: [
        { t: 'mc', q: ['Welche Sprache spricht man in Österreich?', 'Bahasa apa yang dipakai di Austria?'], o: ['Deutsch', 'Österreichisch', 'Englisch'], e: ['In Österreich spricht man Deutsch.', 'Di Austria orang berbahasa Jerman.'] },
        { t: 'mc', q: ['Welche Sprache spricht man in Japan?', 'Bahasa apa yang dipakai di Jepang?'], o: ['Japanisch', 'Japanesisch', 'Japan'] },
        { t: 'fill', q: ['Ich lerne ___. (bahasa Jerman)', 'Saya belajar bahasa Jerman.'], a: ['Deutsch'] },
        { t: 'mc', q: ['Meine ___ ist Indonesisch.', 'Bahasa ibu saya bahasa Indonesia.'], o: ['Muttersprache', 'Mutter', 'Sprachen'] },
        { t: 'mc', q: ['Welche Sprache spricht man in Frankreich?', 'Bahasa apa yang dipakai di Prancis?'], o: ['Französisch', 'Frankisch', 'Frankreichisch'] },
      ],
    },
    // 4 ─────────────────────────────────────────────────────────────
    {
      title: ['Welche Sprachen sprichst du?', 'Bahasa apa saja yang kamu kuasai?'],
      explain: [
        ['„Sprechen“ ist unregelmäßig: ich spreche, aber du sprichst und er spricht.', 'Kata kerja “sprechen” tidak beraturan: ich spreche, tetapi du sprichst dan er spricht.'],
        ['Man fragt: „Welche Sprachen sprichst du?“', 'Pertanyaannya: “Welche Sprachen sprichst du?”'],
        ['So sagt man, wie gut: sehr gut – gut – ein bisschen – nicht so gut.', 'Untuk menyebut seberapa baik: sehr gut – gut – ein bisschen – nicht so gut.'],
        ['„Sprichst du Deutsch?“ – „Ja, ein bisschen.“', '“Kamu bisa bahasa Jerman?” – “Ya, sedikit.”'],
      ],
      table: {
        head: ['Pronomen', 'sprechen'],
        rows: [
          ['ich', 'spreche'],
          ['du', 'sprichst'],
          ['er / sie / es', 'spricht'],
          ['wir', 'sprechen'],
          ['ihr', 'sprecht'],
          ['sie / Sie', 'sprechen'],
        ],
      },
      vocab: [
        ['welche', 'yang mana, apa saja'],
        ['fließend', 'lancar'],
        ['verstehen', 'mengerti'],
        ['lernen', 'belajar'],
        ['schwer', 'sulit'],
        ['leicht', 'mudah'],
        ['die Fremdsprache', 'bahasa asing'],
        ['übersetzen', 'menerjemahkan'],
      ],
      examples: [
        ['Welche Sprachen sprichst du?', 'Bahasa apa saja yang kamu kuasai?'],
        ['Ich spreche fließend Englisch.', 'Saya berbicara bahasa Inggris dengan lancar.'],
        ['Sprechen Sie Deutsch?', 'Apakah Anda bisa berbahasa Jerman?'],
        ['Er spricht ein bisschen Spanisch.', 'Dia bisa sedikit bahasa Spanyol.'],
        ['Ich verstehe das nicht.', 'Saya tidak mengerti itu.'],
        ['Deutsch ist nicht so schwer.', 'Bahasa Jerman tidak terlalu sulit.'],
      ],
      text: {
        title: ['Im Sprachcafé', 'Di kafe bahasa'],
        lines: [
          ['Jeden Freitag treffen sich Leute im Sprachcafé.', 'Setiap Jumat orang-orang berkumpul di kafe bahasa.'],
          ['Lena spricht Deutsch und lernt Indonesisch.', 'Lena berbicara bahasa Jerman dan sedang belajar bahasa Indonesia.'],
          ['Dimas spricht Indonesisch und lernt Deutsch. Sie helfen sich gegenseitig.', 'Dimas berbicara bahasa Indonesia dan belajar bahasa Jerman. Mereka saling membantu.'],
        ],
        checks: [
          ['Lena lernt Indonesisch.', 'Lena belajar bahasa Indonesia.', true],
          ['Das Sprachcafé ist jeden Montag.', 'Kafe bahasa diadakan setiap Senin.', false],
        ],
      },
      writing: {
        prompt: ['Welche Sprachen sprichst du und wie gut? Schreib zwei Sätze.', 'Bahasa apa saja yang kamu kuasai dan seberapa baik? Tulis dua kalimat.'],
        model: ['Ich spreche sehr gut Indonesisch. Ich spreche auch ein bisschen Deutsch.', 'Saya berbicara bahasa Indonesia dengan sangat baik. Saya juga bisa sedikit bahasa Jerman.'],
        keys: [['spreche'], ['gut', 'bisschen', 'fließend']],
        min: 6,
      },
      drills: [
        { t: 'fill', q: ['Du ___ sehr gut Deutsch!', 'Bahasa Jermanmu sangat bagus!'], a: ['sprichst'], e: ['Bei „du“ wird „e“ zu „i“: du sprichst.', 'Dengan “du”, huruf “e” berubah menjadi “i”: du sprichst.'] },
        { t: 'fill', q: ['Er ___ Englisch und Französisch.', 'Dia berbicara bahasa Inggris dan Prancis.'], a: ['spricht'] },
        { t: 'fill', q: ['Ich ___ ein bisschen Deutsch.', 'Saya bisa sedikit bahasa Jerman.'], a: ['spreche'] },
        { t: 'mc', q: ['___ Sie Deutsch?', 'Apakah Anda bisa berbahasa Jerman?'], o: ['Sprechen', 'Sprichst', 'Spricht'] },
        { t: 'mc', q: ['Wir ___ zu Hause Indonesisch.', 'Di rumah kami berbicara bahasa Indonesia.'], o: ['sprechen', 'spricht', 'sprecht'] },
      ],
    },
    // 5 ─────────────────────────────────────────────────────────────
    {
      title: ['Nationalitäten', 'Kebangsaan'],
      explain: [
        ['Für Männer endet die Nationalität oft auf „-er“: der Indonesier, der Japaner.', 'Untuk pria, kebangsaan sering berakhiran “-er”: der Indonesier, der Japaner.'],
        ['Für Frauen kommt „-in“ dazu: die Indonesierin, die Japanerin.', 'Untuk wanita ditambah “-in”: die Indonesierin, die Japanerin.'],
        ['Ausnahme: der Deutsche und die Deutsche.', 'Pengecualian: der Deutsche (pria Jerman) dan die Deutsche (wanita Jerman).'],
        ['Man sagt ohne Artikel: „Ich bin Indonesier.“ oder „Ich bin Indonesierin.“', 'Kalimatnya tanpa artikel: “Ich bin Indonesier.” atau “Ich bin Indonesierin.”'],
      ],
      table: {
        head: ['Negara', 'Pria', 'Wanita'],
        rows: [
          ['Indonesien', 'Indonesier', 'Indonesierin'],
          ['Japan', 'Japaner', 'Japanerin'],
          ['Deutschland', 'Deutscher', 'Deutsche'],
          ['Frankreich', 'Franzose', 'Französin'],
          ['China', 'Chinese', 'Chinesin'],
        ],
      },
      vocab: [
        ['der Indonesier', 'orang Indonesia (pria)'],
        ['die Indonesierin', 'orang Indonesia (wanita)'],
        ['der Deutsche', 'orang Jerman (pria)'],
        ['die Deutsche', 'orang Jerman (wanita)'],
        ['der Japaner', 'orang Jepang (pria)'],
        ['die Japanerin', 'orang Jepang (wanita)'],
        ['die Nationalität', 'kebangsaan'],
        ['der Ausländer', 'orang asing'],
      ],
      examples: [
        ['Ich bin Indonesierin.', 'Saya orang Indonesia (wanita).'],
        ['Thomas ist Deutscher.', 'Thomas orang Jerman.'],
        ['Yuki ist Japanerin.', 'Yuki orang Jepang.'],
        ['Pierre ist Franzose.', 'Pierre orang Prancis.'],
        ['Was ist deine Nationalität?', 'Apa kebangsaanmu?'],
      ],
      text: {
        title: ['Neue Nachbarn', 'Tetangga baru'],
        lines: [
          ['Im Haus wohnen jetzt Menschen aus vielen Ländern.', 'Di gedung itu sekarang tinggal orang-orang dari banyak negara.'],
          ['Herr Tanaka ist Japaner, Frau Dubois ist Französin.', 'Pak Tanaka orang Jepang, Bu Dubois orang Prancis.'],
          ['Und ich? Ich bin Indonesier und wohne im dritten Stock.', 'Dan aku? Aku orang Indonesia dan tinggal di lantai tiga.'],
        ],
        checks: [
          ['Frau Dubois ist Französin.', 'Bu Dubois orang Prancis.', true],
          ['Herr Tanaka ist Chinese.', 'Pak Tanaka orang Tiongkok.', false],
        ],
      },
      writing: {
        prompt: ['Schreib deine Nationalität in einem Satz (Ich bin …).', 'Tulis kebangsaanmu dalam satu kalimat (Ich bin …).'],
        model: ['Ich bin Indonesier.', 'Saya orang Indonesia.'],
        keys: [['ich bin'], ['indonesier', 'deutsche', 'malaysier', 'japaner', 'chinese', 'chinesin']],
        min: 3,
      },
      drills: [
        { t: 'mc', q: ['Yuki ist ___. (Jepang, wanita)', 'Yuki orang Jepang.'], o: ['Japanerin', 'Japaner', 'Japanisch'] },
        { t: 'mc', q: ['Thomas ist ___. (Jerman, pria)', 'Thomas orang Jerman.'], o: ['Deutscher', 'Deutsch', 'Deutschin'], e: ['Für Männer: „Er ist Deutscher.“', 'Untuk pria: “Er ist Deutscher.”'] },
        { t: 'fill', q: ['Ich bin ___. (Indonesia, pria)', 'Saya orang Indonesia.'], a: ['Indonesier'] },
        { t: 'fill', q: ['Sie ist ___. (Indonesia, wanita)', 'Dia orang Indonesia.'], a: ['Indonesierin'] },
        { t: 'mc', q: ['Welche Sprache spricht ein Franzose?', 'Bahasa apa yang dipakai orang Prancis?'], o: ['Französisch', 'Franzose', 'Frankreich'] },
      ],
    },
    // 6 ─────────────────────────────────────────────────────────────
    {
      title: ['Berufe', 'Profesi'],
      explain: [
        ['Viele Berufe haben eine männliche und eine weibliche Form.', 'Banyak profesi punya bentuk pria dan bentuk wanita.'],
        ['Die weibliche Form endet meistens auf „-in“: der Lehrer, die Lehrerin.', 'Bentuk wanita biasanya berakhiran “-in”: der Lehrer, die Lehrerin.'],
        ['Manchmal kommt ein Umlaut dazu: der Arzt, die Ärztin.', 'Kadang ditambah umlaut: der Arzt, die Ärztin.'],
        ['Der Plural der weiblichen Form endet auf „-innen“: die Lehrerinnen.', 'Bentuk jamak wanita berakhiran “-innen”: die Lehrerinnen.'],
      ],
      vocab: [
        ['der Lehrer', 'guru (pria)'],
        ['die Lehrerin', 'guru (wanita)'],
        ['der Arzt', 'dokter (pria)'],
        ['die Ärztin', 'dokter (wanita)'],
        ['der Student', 'mahasiswa'],
        ['die Studentin', 'mahasiswi'],
        ['der Ingenieur', 'insinyur'],
        ['der Koch', 'juru masak, koki'],
      ],
      examples: [
        ['Meine Mutter ist Ärztin.', 'Ibuku seorang dokter.'],
        ['Herr Kurz ist Lehrer.', 'Pak Kurz seorang guru.'],
        ['Ich bin Student.', 'Saya mahasiswa.'],
        ['Sie ist Studentin in Berlin.', 'Dia mahasiswi di Berlin.'],
        ['Mein Bruder ist Koch.', 'Saudara laki-lakiku seorang koki.'],
      ],
      text: {
        title: ['Was machen sie?', 'Apa pekerjaan mereka?'],
        lines: [
          ['Familie Weber ist eine Familie mit vielen Berufen.', 'Keluarga Weber adalah keluarga dengan banyak profesi.'],
          ['Der Vater ist Ingenieur und die Mutter ist Ärztin.', 'Ayahnya insinyur dan ibunya dokter.'],
          ['Die Tochter ist Studentin und der Sohn ist Koch.', 'Putrinya mahasiswi dan putranya koki.'],
        ],
        checks: [
          ['Die Mutter ist Ärztin.', 'Ibunya dokter.', true],
          ['Der Sohn ist Lehrer.', 'Putranya guru.', false],
        ],
      },
      writing: {
        prompt: ['Schreib die weibliche Form: der Lehrer, der Arzt, der Student.', 'Tulis bentuk wanitanya: der Lehrer, der Arzt, der Student.'],
        model: ['die Lehrerin, die Ärztin, die Studentin', 'guru (wanita), dokter (wanita), mahasiswi'],
        keys: [['lehrerin'], ['ärztin'], ['studentin']],
        min: 3,
      },
      drills: [
        { t: 'mc', q: ['Was ist die weibliche Form von „der Arzt“?', 'Apa bentuk wanita dari “der Arzt”?'], o: ['die Ärztin', 'die Arztin', 'die Ärzte'], e: ['der Arzt → die Ärztin (mit Umlaut).', 'der Arzt → die Ärztin (dengan umlaut).'] },
        { t: 'fill', q: ['Meine Mutter ist ___. (guru)', 'Ibuku seorang guru.'], a: ['Lehrerin'] },
        { t: 'mc', q: ['Mein Vater ist ___.', 'Ayahku seorang insinyur.'], o: ['Ingenieur', 'Ingenieurin', 'Ingenieure'] },
        { t: 'fill', q: ['Lisa ist ___ an der Uni. (mahasiswi)', 'Lisa mahasiswi di universitas.'], a: ['Studentin'] },
        { t: 'mc', q: ['Was ist der Plural von „die Lehrerin“?', 'Apa bentuk jamak dari “die Lehrerin”?'], o: ['die Lehrerinnen', 'die Lehrerins', 'die Lehrer'] },
      ],
    },
    // 7 ─────────────────────────────────────────────────────────────
    {
      title: ['Noch mehr Berufe', 'Profesi lainnya'],
      explain: [
        ['Hier sind weitere wichtige Berufe für den Alltag.', 'Berikut profesi penting lainnya dalam kehidupan sehari-hari.'],
        ['Auch hier endet die weibliche Form auf „-in“: der Kellner, die Kellnerin.', 'Di sini juga, bentuk wanita berakhiran “-in”: der Kellner, die Kellnerin.'],
        ['Einige Berufe enden auf „-mann“ und „-frau“: der Kaufmann, die Kauffrau.', 'Beberapa profesi berakhiran “-mann” dan “-frau”: der Kaufmann, die Kauffrau (staf niaga).'],
        ['„Hausmann“ oder „Hausfrau“ ist man, wenn man zu Hause arbeitet.', 'Hausmann atau Hausfrau adalah sebutan bagi orang yang mengurus rumah tangga.'],
      ],
      vocab: [
        ['der Kellner', 'pelayan restoran'],
        ['die Verkäuferin', 'pramuniaga (wanita)'],
        ['der Polizist', 'polisi'],
        ['die Krankenpflegerin', 'perawat (wanita)'],
        ['der Programmierer', 'programmer'],
        ['der Friseur', 'penata rambut'],
        ['der Bäcker', 'tukang roti'],
        ['die Hausfrau', 'ibu rumah tangga'],
      ],
      examples: [
        ['Der Kellner bringt den Kaffee.', 'Pelayan membawakan kopinya.'],
        ['Meine Schwester ist Verkäuferin.', 'Saudara perempuanku seorang pramuniaga.'],
        ['Der Polizist hilft uns.', 'Polisi itu membantu kami.'],
        ['Tante Rosa ist Krankenpflegerin.', 'Bibi Rosa seorang perawat.'],
        ['Ich arbeite als Programmierer.', 'Saya bekerja sebagai programmer.'],
        ['Der Bäcker beginnt um vier Uhr.', 'Tukang roti mulai bekerja pukul empat.'],
      ],
      text: {
        title: ['Ein Morgen in der Stadt', 'Pagi hari di kota'],
        lines: [
          ['Um fünf Uhr backt der Bäcker frisches Brot.', 'Pukul lima tukang roti memanggang roti segar.'],
          ['Um acht Uhr öffnet die Verkäuferin das Geschäft.', 'Pukul delapan pramuniaga membuka toko.'],
          ['Im Café arbeitet ein Kellner. Er ist sehr freundlich.', 'Di kafe bekerja seorang pelayan. Dia sangat ramah.'],
        ],
        checks: [
          ['Der Bäcker backt um fünf Uhr Brot.', 'Tukang roti memanggang roti pukul lima.', true],
          ['Die Verkäuferin öffnet das Geschäft um neun Uhr.', 'Pramuniaga membuka toko pukul sembilan.', false],
        ],
      },
      writing: {
        prompt: ['Schreib über zwei Personen und ihre Berufe (z. B. Mein Vater ist …).', 'Tulis tentang dua orang dan profesi mereka (mis. Mein Vater ist …).'],
        model: ['Mein Vater ist Polizist. Meine Tante ist Krankenpflegerin.', 'Ayahku polisi. Bibiku perawat.'],
        keys: [['ist'], ['polizist', 'lehrer', 'arzt', 'ärztin', 'kellner', 'verkäufer', 'bäcker', 'koch', 'köchin', 'ingenieur', 'programmierer', 'friseur', 'krankenpfleger', 'student', 'hausfrau', 'hausmann']],
        min: 6,
      },
      drills: [
        { t: 'mc', q: ['Wer arbeitet im Restaurant und bringt das Essen?', 'Siapa yang bekerja di restoran dan membawakan makanan?'], o: ['der Kellner', 'der Bäcker', 'der Polizist'] },
        { t: 'mc', q: ['Wer schneidet Haare?', 'Siapa yang memotong rambut?'], o: ['der Friseur', 'der Programmierer', 'die Verkäuferin'] },
        { t: 'fill', q: ['Sie arbeitet im Krankenhaus. Sie ist ___. (perawat)', 'Dia bekerja di rumah sakit. Dia seorang perawat.'], a: ['Krankenpflegerin', 'Krankenschwester'] },
        { t: 'mc', q: ['Was ist die weibliche Form von „der Kellner“?', 'Apa bentuk wanita dari “der Kellner”?'], o: ['die Kellnerin', 'die Kellnerfrau', 'die Kellnerine'] },
        { t: 'mc', q: ['Ich arbeite ___ Programmierer.', 'Saya bekerja sebagai programmer.'], o: ['als', 'wie', 'für'] },
      ],
    },
    // 8 ─────────────────────────────────────────────────────────────
    {
      title: ['Was sind Sie von Beruf?', 'Apa pekerjaan Anda?'],
      explain: [
        ['Man fragt: „Was sind Sie von Beruf?“ oder „Was machst du beruflich?“', 'Pertanyaannya: “Was sind Sie von Beruf?” atau “Was machst du beruflich?”'],
        ['Achtung: Vor dem Beruf steht kein Artikel: „Ich bin Lehrer.“', 'Perhatikan: sebelum nama profesi tidak ada artikel: “Ich bin Lehrer.” (bukan “ein Lehrer”).'],
        ['Man kann auch sagen: „Ich arbeite als Krankenpfleger.“', 'Bisa juga: “Ich arbeite als Krankenpfleger.” (saya bekerja sebagai perawat).'],
        ['Ohne Arbeit sagt man: „Ich bin arbeitslos.“ Ältere Menschen sind oft „in Rente“.', 'Jika tidak bekerja: “Ich bin arbeitslos.” Orang yang sudah pensiun: “in Rente”.'],
      ],
      vocab: [
        ['von Beruf', 'berprofesi, pekerjaannya'],
        ['beruflich', 'dalam hal pekerjaan'],
        ['arbeiten', 'bekerja'],
        ['als', 'sebagai'],
        ['arbeitslos', 'menganggur'],
        ['in Rente', 'pensiun'],
        ['die Arbeit', 'pekerjaan, kerja'],
        ['der Schüler', 'pelajar, murid sekolah'],
      ],
      examples: [
        ['Was sind Sie von Beruf?', 'Apa pekerjaan Anda?'],
        ['Ich bin Lehrerin von Beruf.', 'Pekerjaan saya guru.'],
        ['Was machst du beruflich?', 'Kamu kerja apa?'],
        ['Ich arbeite als Kellner.', 'Saya bekerja sebagai pelayan.'],
        ['Mein Opa ist in Rente.', 'Kakekku sudah pensiun.'],
        ['Er ist im Moment arbeitslos.', 'Saat ini dia sedang menganggur.'],
      ],
      text: {
        title: ['Kurze Gespräche', 'Percakapan singkat'],
        lines: [
          ['„Was sind Sie von Beruf, Herr Klein?“ – „Ich bin Ingenieur.“', '“Apa pekerjaan Anda, Pak Klein?” – “Saya insinyur.”'],
          ['„Und Sie, Frau Lim?“ – „Ich arbeite als Krankenpflegerin.“', '“Dan Anda, Bu Lim?” – “Saya bekerja sebagai perawat.”'],
          ['„Und du, Tim?“ – „Ich bin noch Schüler.“', '“Dan kamu, Tim?” – “Aku masih pelajar.”'],
        ],
        checks: [
          ['Frau Lim ist Krankenpflegerin.', 'Bu Lim seorang perawat.', true],
          ['Tim arbeitet als Ingenieur.', 'Tim bekerja sebagai insinyur.', false],
        ],
      },
      writing: {
        prompt: ['Was sind Sie von Beruf? Antworte in einem Satz.', 'Apa pekerjaan Anda? Jawab dalam satu kalimat.'],
        model: ['Ich bin Ingenieurin von Beruf.', 'Pekerjaan saya insinyur.'],
        keys: [['ich bin', 'arbeite als']],
        min: 3,
      },
      drills: [
        { t: 'mc', q: ['Welcher Satz ist richtig?', 'Kalimat mana yang benar?'], o: ['Ich bin Lehrer.', 'Ich bin ein Lehrer von Beruf.', 'Ich bin die Lehrer.'], e: ['Vor dem Beruf steht kein Artikel.', 'Sebelum profesi tidak memakai artikel.'] },
        { t: 'mc', q: ['Was sind Sie ___ Beruf?', 'Apa pekerjaan Anda?'], o: ['von', 'als', 'aus'] },
        { t: 'mc', q: ['Ich arbeite ___ Kellnerin.', 'Saya bekerja sebagai pelayan.'], o: ['als', 'von', 'bei'] },
        { t: 'fill', q: ['Was ___ du beruflich?', 'Kamu kerja apa?'], a: ['machst'] },
        { t: 'fill', q: ['Mein Opa ist in ___.', 'Kakekku sudah pensiun.'], a: ['Rente'] },
      ],
    },
    // 9 ─────────────────────────────────────────────────────────────
    {
      title: ['Wo arbeitest du?', 'Kamu bekerja di mana?'],
      explain: [
        ['Mit einer Firma benutzt man „bei“: „Ich arbeite bei Siemens.“', 'Dengan nama perusahaan dipakai “bei”: “Ich arbeite bei Siemens.”'],
        ['Mit einem Ort benutzt man „in“: „Ich arbeite in einem Krankenhaus.“', 'Dengan tempat dipakai “in”: “Ich arbeite in einem Krankenhaus.”'],
        ['„In dem“ wird zu „im“: im Büro, im Krankenhaus.', '“In dem” disingkat menjadi “im”: im Büro (di kantor), im Krankenhaus (di rumah sakit).'],
        ['Bei femininen Orten sagt man „in der“: in der Schule, in der Bank.', 'Untuk tempat berartikel die: in der Schule, in der Bank.'],
      ],
      vocab: [
        ['das Krankenhaus', 'rumah sakit'],
        ['das Büro', 'kantor'],
        ['die Firma', 'perusahaan'],
        ['die Bank', 'bank'],
        ['die Fabrik', 'pabrik'],
        ['das Geschäft', 'toko'],
        ['bei', 'di (perusahaan)'],
        ['im', 'di dalam (in dem)'],
      ],
      examples: [
        ['Ich arbeite bei Siemens.', 'Saya bekerja di Siemens.'],
        ['Sie arbeitet im Krankenhaus.', 'Dia bekerja di rumah sakit.'],
        ['Mein Vater arbeitet in einer Bank.', 'Ayahku bekerja di sebuah bank.'],
        ['Wir arbeiten im Büro.', 'Kami bekerja di kantor.'],
        ['Wo arbeitest du?', 'Kamu bekerja di mana?'],
        ['Die Firma ist sehr groß.', 'Perusahaan itu sangat besar.'],
      ],
      text: {
        title: ['Arbeitsorte', 'Tempat kerja'],
        lines: [
          ['Sandra ist Ärztin und arbeitet im Krankenhaus.', 'Sandra seorang dokter dan bekerja di rumah sakit.'],
          ['Ihr Mann Paul arbeitet bei einer Autofirma in der Fabrik.', 'Suaminya, Paul, bekerja di sebuah perusahaan mobil, di bagian pabrik.'],
          ['Am Wochenende arbeiten beide nicht.', 'Pada akhir pekan keduanya tidak bekerja.'],
        ],
        checks: [
          ['Sandra arbeitet im Krankenhaus.', 'Sandra bekerja di rumah sakit.', true],
          ['Paul arbeitet in einer Bank.', 'Paul bekerja di bank.', false],
        ],
      },
      writing: {
        prompt: ['Wo arbeitest oder lernst du? Schreib einen Satz (im / in der / bei …).', 'Di mana kamu bekerja atau belajar? Tulis satu kalimat (im / in der / bei …).'],
        model: ['Ich arbeite bei einer IT-Firma in Semarang.', 'Saya bekerja di sebuah perusahaan IT di Semarang.'],
        keys: [['arbeite', 'lerne', 'studiere'], ['bei', 'im', 'in der', 'in einer', 'in einem', 'an der']],
        min: 4,
      },
      drills: [
        { t: 'mc', q: ['Ich arbeite ___ Siemens.', 'Saya bekerja di Siemens.'], o: ['bei', 'in', 'aus'], e: ['Bei Firmennamen benutzt man „bei“.', 'Untuk nama perusahaan dipakai “bei”.'] },
        { t: 'mc', q: ['Sie arbeitet ___ Krankenhaus.', 'Dia bekerja di rumah sakit.'], o: ['im', 'bei', 'in der'] },
        { t: 'mc', q: ['Er arbeitet in ___ Schule.', 'Dia bekerja di sekolah.'], o: ['der', 'dem', 'das'] },
        { t: 'fill', q: ['Wo ___ du? – Im Büro.', 'Kamu bekerja di mana? – Di kantor.'], a: ['arbeitest'] },
        { t: 'mc', q: ['Wo arbeitet ein Arzt meistens?', 'Di mana seorang dokter biasanya bekerja?'], o: ['im Krankenhaus', 'in der Fabrik', 'in der Bank'] },
      ],
    },
    // 10 ────────────────────────────────────────────────────────────
    {
      title: ['Menschen aus aller Welt', 'Orang-orang dari seluruh dunia'],
      explain: [
        ['Jetzt kannst du über eine Person sprechen: Name, Land, Sprachen, Beruf und Arbeitsort.', 'Sekarang kamu bisa bercerita tentang seseorang: nama, negara, bahasa, profesi, dan tempat kerja.'],
        ['Für andere Personen benutzt man „er“ oder „sie“.', 'Untuk orang lain dipakai “er” (dia laki-laki) atau “sie” (dia perempuan).'],
        ['Das Verb endet dann meistens auf „-t“: er wohnt, sie arbeitet.', 'Kata kerjanya biasanya berakhiran “-t”: er wohnt, sie arbeitet.'],
        ['Achtung bei „sprechen“: er spricht.', 'Hati-hati dengan “sprechen”: er spricht.'],
      ],
      vocab: [
        ['er', 'dia (laki-laki)'],
        ['sie', 'dia (perempuan)'],
        ['das Team', 'tim'],
        ['international', 'internasional'],
        ['zusammen', 'bersama'],
        ['auch', 'juga'],
        ['aber', 'tetapi'],
        ['die Kollegen', 'rekan-rekan kerja'],
      ],
      examples: [
        ['Er kommt aus Brasilien und wohnt in Wien.', 'Dia berasal dari Brasil dan tinggal di Wina.'],
        ['Sie spricht Englisch und Deutsch.', 'Dia berbicara bahasa Inggris dan Jerman.'],
        ['Er ist Programmierer bei einer Firma.', 'Dia programmer di sebuah perusahaan.'],
        ['Sie arbeitet als Lehrerin in Graz.', 'Dia bekerja sebagai guru di Graz.'],
        ['Wir arbeiten zusammen.', 'Kami bekerja bersama.'],
        ['Er spricht auch ein bisschen Japanisch.', 'Dia juga bisa sedikit bahasa Jepang.'],
      ],
      text: {
        title: ['Das Team von „NetSolutions“', 'Tim “NetSolutions”'],
        lines: [
          ['Ahmad kommt aus Malaysia und arbeitet als Programmierer in München.', 'Ahmad berasal dari Malaysia dan bekerja sebagai programmer di München.'],
          ['Er spricht Malaiisch, Englisch und ein bisschen Deutsch.', 'Dia berbicara bahasa Melayu, Inggris, dan sedikit bahasa Jerman.'],
          ['Seine Kollegin Julia ist Deutsche. Sie ist Designerin und spricht auch Spanisch.', 'Rekan kerjanya, Julia, orang Jerman. Dia desainer dan juga bisa bahasa Spanyol.'],
        ],
        checks: [
          ['Ahmad arbeitet in München.', 'Ahmad bekerja di München.', true],
          ['Julia kommt aus Spanien.', 'Julia berasal dari Spanyol.', false],
          ['Ahmad spricht ein bisschen Deutsch.', 'Ahmad bisa sedikit bahasa Jerman.', true],
        ],
      },
      writing: {
        prompt: ['Schreib über eine Person (Freund oder Kollegin): Land, Sprachen, Beruf.', 'Tulis tentang seseorang (teman atau rekan kerja): negara, bahasa, profesi.'],
        model: [
          'Das ist Dina. Sie kommt aus Indonesien. Sie spricht Indonesisch und Englisch. Sie ist Ärztin.',
          'Ini Dina. Dia berasal dari Indonesia. Dia berbicara bahasa Indonesia dan Inggris. Dia seorang dokter.',
        ],
        keys: [['kommt aus'], ['spricht'], ['ist', 'arbeitet']],
        min: 10,
      },
      drills: [
        { t: 'fill', q: ['Er ___ aus Brasilien.', 'Dia berasal dari Brasil.'], a: ['kommt'] },
        { t: 'fill', q: ['Sie ___ Englisch und Deutsch.', 'Dia berbicara bahasa Inggris dan Jerman.'], a: ['spricht'] },
        { t: 'fill', q: ['Julia ___ als Designerin.', 'Julia bekerja sebagai desainer.'], a: ['arbeitet'], e: ['Verben auf „-t“ bekommen ein „e“: sie arbeitet.', 'Kata kerja yang akarnya berakhiran -t mendapat tambahan “e”: sie arbeitet.'] },
        { t: 'mc', q: ['Er spricht Englisch, ___ nicht Deutsch.', 'Dia bisa bahasa Inggris, tetapi tidak bisa bahasa Jerman.'], o: ['aber', 'und', 'auch'] },
        { t: 'mc', q: ['Sie spricht ___ Spanisch.', 'Dia juga bisa bahasa Spanyol.'], o: ['auch', 'aber', 'oder'] },
      ],
    },
  ],
};

export default level;

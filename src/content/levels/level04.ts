import type { LevelContent } from '../types';

const level: LevelContent = {
  n: 4,
  title: ['Artikel, Genus & Nomen', 'Artikel, Gender & Kata Benda'],
  icon: '📦',
  goal: [
    'Du lernst der, die, das, ein, eine, kein, den Plural und Pronomen für Sachen.',
    'Kamu mempelajari der, die, das, ein, eine, kein, bentuk jamak, dan kata ganti untuk benda.',
  ],
  topics: [
    // 1 ─────────────────────────────────────────────────────────────
    {
      title: ['der, die, das', 'der, die, das — gender kata benda'],
      explain: [
        ['Im Deutschen hat jedes Nomen ein Genus: maskulin, feminin oder neutral.', 'Dalam bahasa Jerman, setiap kata benda punya gender: maskulin, feminin, atau netral.'],
        ['Der Artikel zeigt das Genus: der (maskulin), die (feminin), das (neutral).', 'Artikel menunjukkan gendernya: der (maskulin), die (feminin), das (netral).'],
        ['Das Genus ist grammatisch, nicht biologisch: „das Mädchen“ ist neutral.', 'Gender ini gramatikal, bukan biologis: “das Mädchen” (anak perempuan) justru netral.'],
        ['Lerne jedes Nomen immer mit Artikel: der Tisch, die Tür, das Fenster.', 'Pelajari setiap kata benda selalu bersama artikelnya: der Tisch, die Tür, das Fenster.'],
        ['Alle Nomen schreibt man mit großem Anfangsbuchstaben.', 'Semua kata benda ditulis dengan huruf kapital di awal.'],
      ],
      table: {
        head: ['maskulin', 'feminin', 'neutral'],
        rows: [
          ['der Tisch', 'die Tür', 'das Fenster'],
          ['der Mann', 'die Frau', 'das Kind'],
          ['der Stuhl', 'die Lampe', 'das Buch'],
        ],
      },
      vocab: [
        ['die Tür', 'pintu'],
        ['das Fenster', 'jendela'],
        ['der Boden', 'lantai'],
        ['die Wand', 'dinding'],
        ['das Zimmer', 'kamar, ruangan'],
        ['der Schlüssel', 'kunci'],
        ['die Tasche', 'tas'],
        ['das Genus', 'gender (tata bahasa)'],
      ],
      examples: [
        ['Die Tür ist offen.', 'Pintunya terbuka.'],
        ['Das Fenster ist groß.', 'Jendela itu besar.'],
        ['Der Schlüssel ist hier.', 'Kuncinya di sini.'],
        ['Die Tasche ist schwer.', 'Tas itu berat.'],
        ['Das Zimmer ist hell.', 'Kamar itu terang.'],
        ['Die Wand ist weiß.', 'Dindingnya putih.'],
      ],
      text: {
        title: ['Mein Zimmer', 'Kamarku'],
        lines: [
          ['Mein Zimmer ist klein, aber hell.', 'Kamarku kecil, tetapi terang.'],
          ['Das Fenster ist groß und die Wand ist gelb.', 'Jendelanya besar dan dindingnya kuning.'],
          ['Die Tür ist alt, aber der Boden ist neu.', 'Pintunya tua, tetapi lantainya baru.'],
        ],
        checks: [
          ['Das Zimmer ist dunkel.', 'Kamar itu gelap.', false],
          ['Der Boden ist neu.', 'Lantainya baru.', true],
        ],
      },
      writing: {
        prompt: ['Schreib die Wörter mit Artikel: pintu, jendela, kunci.', 'Tulis kata-kata ini dalam bahasa Jerman dengan artikel: pintu, jendela, kunci.'],
        model: ['die Tür, das Fenster, der Schlüssel', 'pintu, jendela, kunci'],
        keys: [['die tür'], ['das fenster'], ['der schlüssel']],
        min: 3,
      },
      drills: [
        { t: 'mc', q: ['___ Tür ist offen.', 'Pintunya terbuka.'], o: ['Die', 'Der', 'Das'] },
        { t: 'mc', q: ['___ Fenster ist groß.', 'Jendela itu besar.'], o: ['Das', 'Der', 'Die'] },
        { t: 'mc', q: ['___ Schlüssel ist hier.', 'Kuncinya di sini.'], o: ['Der', 'Die', 'Das'] },
        { t: 'mc', q: ['___ Mädchen ist sieben Jahre alt.', 'Anak perempuan itu berumur tujuh tahun.'], o: ['Das', 'Die', 'Der'], e: ['„Mädchen“ ist neutral: das Mädchen.', 'Kata “Mädchen” bergender netral: das Mädchen.'] },
        { t: 'mc', q: ['Wie schreibt man Nomen im Deutschen?', 'Bagaimana kata benda ditulis dalam bahasa Jerman?'], o: ['immer mit großem Anfangsbuchstaben', 'immer klein', 'nur am Satzanfang groß'] },
      ],
    },
    // 2 ─────────────────────────────────────────────────────────────
    {
      title: ['Tipps für das Genus', 'Pola untuk menebak gender'],
      explain: [
        ['Einige Endungen helfen beim Genus.', 'Beberapa akhiran membantu menebak gender.'],
        ['Nomen auf -ung, -heit, -keit, -schaft und -ion sind feminin: die Zeitung, die Information.', 'Kata benda berakhiran -ung, -heit, -keit, -schaft, dan -ion bergender feminin: die Zeitung, die Information.'],
        ['Nomen auf -chen und -lein sind neutral: das Mädchen, das Brötchen.', 'Kata benda berakhiran -chen dan -lein bergender netral: das Mädchen, das Brötchen.'],
        ['Tage, Monate und Jahreszeiten sind maskulin: der Montag, der Mai, der Sommer.', 'Nama hari, bulan, dan musim bergender maskulin: der Montag, der Mai, der Sommer.'],
        ['Viele Nomen auf -e sind feminin: die Lampe, die Tasche – aber nicht alle!', 'Banyak kata benda berakhiran -e bergender feminin: die Lampe, die Tasche — tetapi tidak semua!'],
      ],
      table: {
        head: ['Akhiran', 'Gender', 'Contoh'],
        speak: [2],
        rows: [
          ['-ung', 'die', 'die Zeitung'],
          ['-heit / -keit', 'die', 'die Freiheit'],
          ['-ion', 'die', 'die Information'],
          ['-chen / -lein', 'das', 'das Brötchen'],
          ['hari, bulan, musim', 'der', 'der Montag'],
        ],
      },
      vocab: [
        ['die Zeitung', 'koran'],
        ['die Freiheit', 'kebebasan'],
        ['die Information', 'informasi'],
        ['das Brötchen', 'roti kecil'],
        ['der Montag', 'hari Senin'],
        ['der Sommer', 'musim panas'],
        ['die Übung', 'latihan'],
        ['die Möglichkeit', 'kemungkinan, kesempatan'],
      ],
      examples: [
        ['Ich lese die Zeitung.', 'Saya membaca koran.'],
        ['Das Brötchen ist frisch.', 'Roti kecil itu masih segar.'],
        ['Der Sommer ist warm.', 'Musim panas itu hangat.'],
        ['Die Information ist wichtig.', 'Informasi itu penting.'],
        ['Die Übung ist leicht.', 'Latihannya mudah.'],
        ['Am Montag habe ich Deutschkurs.', 'Pada hari Senin saya ada kursus bahasa Jerman.'],
      ],
      text: {
        title: ['Am Kiosk', 'Di kios'],
        lines: [
          ['Herr Becker kauft jeden Morgen die Zeitung.', 'Pak Becker membeli koran setiap pagi.'],
          ['Er kauft auch zwei Brötchen beim Bäcker.', 'Dia juga membeli dua roti kecil di tukang roti.'],
          ['Am Montag ist der Kiosk geschlossen.', 'Pada hari Senin kios itu tutup.'],
        ],
        checks: [
          ['Herr Becker kauft jeden Morgen die Zeitung.', 'Pak Becker membeli koran setiap pagi.', true],
          ['Der Kiosk ist am Montag offen.', 'Kios itu buka pada hari Senin.', false],
        ],
      },
      writing: {
        prompt: ['Schreib mit dem richtigen Artikel: Zeitung, Brötchen, Sommer.', 'Tulis dengan artikel yang benar: Zeitung, Brötchen, Sommer.'],
        model: ['die Zeitung, das Brötchen, der Sommer', 'koran, roti kecil, musim panas'],
        keys: [['die zeitung'], ['das brötchen'], ['der sommer']],
        min: 3,
      },
      drills: [
        { t: 'mc', q: ['___ Wohnung ist schön.', 'Apartemen itu bagus.'], o: ['Die', 'Der', 'Das'], e: ['Nomen auf -ung sind feminin.', 'Kata berakhiran -ung bergender feminin.'] },
        { t: 'mc', q: ['___ Häuschen ist klein.', 'Rumah mungil itu kecil.'], o: ['Das', 'Der', 'Die'], e: ['Nomen auf -chen sind neutral.', 'Kata berakhiran -chen bergender netral.'] },
        { t: 'mc', q: ['___ Dezember ist kalt.', 'Bulan Desember dingin.'], o: ['Der', 'Die', 'Das'], e: ['Monate sind maskulin.', 'Nama bulan bergender maskulin.'] },
        { t: 'mc', q: ['___ Möglichkeit ist gut.', 'Kesempatan itu bagus.'], o: ['Die', 'Der', 'Das'] },
        { t: 'mc', q: ['Welches Nomen ist neutral?', 'Kata benda mana yang bergender netral?'], o: ['Brötchen', 'Zeitung', 'Montag'] },
      ],
    },
    // 3 ─────────────────────────────────────────────────────────────
    {
      title: ['ein, eine', 'Artikel tak tentu: ein, eine'],
      explain: [
        ['Der unbestimmte Artikel ist „ein“ für maskulin und neutral, „eine“ für feminin.', 'Artikel tak tentu adalah “ein” untuk maskulin dan netral, “eine” untuk feminin.'],
        ['Man benutzt „ein/eine“, wenn etwas neu oder unbekannt ist: „Das ist ein Hund.“', '“ein/eine” dipakai untuk sesuatu yang baru disebut: “Das ist ein Hund.” (Itu seekor anjing.)'],
        ['Danach benutzt man den bestimmten Artikel: „Der Hund heißt Bello.“', 'Setelah itu dipakai artikel tentu: “Der Hund heißt Bello.” (Anjing itu bernama Bello.)'],
        ['Im Plural gibt es keinen unbestimmten Artikel: „Das sind Hunde.“', 'Dalam bentuk jamak tidak ada artikel tak tentu: “Das sind Hunde.”'],
      ],
      table: {
        head: ['', 'maskulin', 'feminin', 'neutral'],
        speak: [1, 2, 3],
        rows: [
          ['tentu', 'der Hund', 'die Katze', 'das Pferd'],
          ['tak tentu', 'ein Hund', 'eine Katze', 'ein Pferd'],
        ],
      },
      vocab: [
        ['der Hund', 'anjing'],
        ['das Pferd', 'kuda'],
        ['der Vogel', 'burung'],
        ['das Auto', 'mobil'],
        ['das Fahrrad', 'sepeda'],
        ['die Blume', 'bunga'],
        ['der Baum', 'pohon'],
        ['das Foto', 'foto'],
      ],
      examples: [
        ['Das ist ein Hund.', 'Itu seekor anjing.'],
        ['Der Hund heißt Bello.', 'Anjing itu bernama Bello.'],
        ['Ich habe ein Fahrrad.', 'Saya punya sepeda.'],
        ['Das ist eine Blume.', 'Itu sebuah bunga.'],
        ['Dort ist ein Baum.', 'Di sana ada sebatang pohon.'],
        ['Das sind Fotos von meiner Familie.', 'Itu foto-foto keluargaku.'],
      ],
      text: {
        title: ['Ein Foto', 'Sebuah foto'],
        lines: [
          ['Das ist ein Foto von meinem Garten.', 'Ini foto kebunku.'],
          ['Hier ist ein Baum und da ist eine Katze.', 'Di sini ada sebatang pohon dan di sana ada seekor kucing.'],
          ['Die Katze heißt Mimi. Sie schläft unter dem Baum.', 'Kucing itu bernama Mimi. Dia tidur di bawah pohon.'],
        ],
        checks: [
          ['Auf dem Foto ist ein Hund.', 'Di foto ada seekor anjing.', false],
          ['Die Katze heißt Mimi.', 'Kucing itu bernama Mimi.', true],
        ],
      },
      writing: {
        prompt: ['Schreib zwei Sätze mit „Das ist ein/eine …“: Hund, Blume.', 'Tulis dua kalimat dengan “Das ist ein/eine …”: Hund, Blume.'],
        model: ['Das ist ein Hund. Das ist eine Blume.', 'Itu seekor anjing. Itu sebuah bunga.'],
        keys: [['ein hund'], ['eine blume']],
        min: 6,
      },
      drills: [
        { t: 'mc', q: ['Das ist ___ Katze.', 'Itu seekor kucing.'], o: ['eine', 'ein', 'einen'], e: ['„Katze“ ist feminin: eine Katze.', '“Katze” feminin, jadi “eine Katze”.'] },
        { t: 'mc', q: ['Das ist ___ Pferd.', 'Itu seekor kuda.'], o: ['ein', 'eine', 'der'] },
        { t: 'mc', q: ['Da ist ein Vogel. ___ Vogel ist blau.', 'Di sana ada seekor burung. Burung itu biru.'], o: ['Der', 'Ein', 'Die'], e: ['Jetzt ist der Vogel bekannt: der Vogel.', 'Burungnya sudah disebut sebelumnya, jadi pakai artikel tentu: der Vogel.'] },
        { t: 'fill', q: ['Das ist ___ Auto.', 'Itu sebuah mobil.'], a: ['ein'] },
        { t: 'mc', q: ['Was ist im Plural richtig?', 'Mana yang benar untuk bentuk jamak?'], o: ['Das sind Hunde.', 'Das sind eine Hunde.', 'Das sind ein Hunde.'] },
      ],
    },
    // 4 ─────────────────────────────────────────────────────────────
    {
      title: ['kein, keine', 'Negasi kata benda: kein, keine'],
      explain: [
        ['Nomen verneint man mit „kein“ und „keine“.', 'Kata benda dinegasikan dengan “kein” dan “keine”.'],
        ['„Kein“ steht für „ein“, „keine“ für „eine“: Das ist kein Hund. Das ist keine Katze.', '“Kein” menggantikan “ein”, “keine” menggantikan “eine”: Itu bukan anjing. Itu bukan kucing.'],
        ['Im Plural sagt man „keine“: Das sind keine Äpfel.', 'Untuk jamak dipakai “keine”: Itu bukan apel.'],
        ['„Kein“ bedeutet „bukan“ oder „tidak ada“.', '“Kein” berarti “bukan” atau “tidak ada / tidak punya”.'],
      ],
      table: {
        head: ['', 'maskulin', 'feminin', 'neutral', 'jamak'],
        speak: [1, 2, 3, 4],
        rows: [
          ['positif', 'ein Stuhl', 'eine Lampe', 'ein Bett', 'Stühle'],
          ['negatif', 'kein Stuhl', 'keine Lampe', 'kein Bett', 'keine Stühle'],
        ],
      },
      vocab: [
        ['kein', 'bukan, tidak ada (m/n)'],
        ['keine', 'bukan, tidak ada (f/jamak)'],
        ['der Fernseher', 'televisi'],
        ['das Problem', 'masalah'],
        ['das Geld', 'uang'],
        ['die Idee', 'ide'],
        ['leider', 'sayangnya'],
        ['der Garten', 'kebun, taman'],
      ],
      examples: [
        ['Das ist kein Stuhl, das ist ein Tisch.', 'Itu bukan kursi, itu meja.'],
        ['Das ist keine Katze.', 'Itu bukan kucing.'],
        ['Kein Problem!', 'Tidak masalah!'],
        ['Wir haben leider keine Zeit.', 'Sayangnya kami tidak punya waktu.'],
        ['Ich habe kein Geld.', 'Saya tidak punya uang.'],
        ['Das ist keine gute Idee.', 'Itu bukan ide yang bagus.'],
      ],
      text: {
        title: ['Die neue Wohnung', 'Apartemen baru'],
        lines: [
          ['Die Wohnung ist schön, aber sie ist noch leer.', 'Apartemennya bagus, tetapi masih kosong.'],
          ['Hier ist kein Sofa und keine Lampe.', 'Di sini belum ada sofa dan lampu.'],
          ['Es gibt auch kein Bett. Ich schlafe heute auf dem Boden!', 'Juga belum ada ranjang. Malam ini aku tidur di lantai!'],
        ],
        checks: [
          ['In der Wohnung ist ein Sofa.', 'Di apartemen ada sofa.', false],
          ['Die Person schläft heute auf dem Boden.', 'Orang itu tidur di lantai malam ini.', true],
        ],
      },
      writing: {
        prompt: ['Verneine die Sätze: „Das ist ein Hund.“ und „Das ist eine Lampe.“', 'Ubah menjadi kalimat negatif: “Das ist ein Hund.” dan “Das ist eine Lampe.”'],
        model: ['Das ist kein Hund. Das ist keine Lampe.', 'Itu bukan anjing. Itu bukan lampu.'],
        keys: [['kein hund'], ['keine lampe']],
        min: 6,
      },
      drills: [
        { t: 'mc', q: ['Das ist ___ Stuhl.', 'Itu bukan kursi.'], o: ['kein', 'keine', 'nicht'] },
        { t: 'mc', q: ['Das ist ___ Lampe.', 'Itu bukan lampu.'], o: ['keine', 'kein', 'nicht'], e: ['„Lampe“ ist feminin: keine Lampe.', '“Lampe” feminin, jadi “keine Lampe”.'] },
        { t: 'mc', q: ['Das sind ___ Äpfel.', 'Itu bukan apel.'], o: ['keine', 'kein', 'nicht ein'] },
        { t: 'fill', q: ['___ Problem!', 'Tidak masalah!'], a: ['Kein'] },
        { t: 'mc', q: ['Ich habe ___ Geld.', 'Saya tidak punya uang.'], o: ['kein', 'keine', 'nicht'] },
      ],
    },
    // 5 ─────────────────────────────────────────────────────────────
    {
      title: ['Im Klassenzimmer', 'Di ruang kelas'],
      explain: [
        ['Mit „Was ist das?“ fragt man nach einer Sache.', 'Dengan “Was ist das?” kita menanyakan sebuah benda (Apa itu?).'],
        ['Die Antwort ist zum Beispiel: „Das ist ein Kuli.“ oder „Das ist eine Tasche.“', 'Jawabannya misalnya: “Das ist ein Kuli.” atau “Das ist eine Tasche.”'],
        ['„Kuli“ ist die kurze Form von „Kugelschreiber“.', '“Kuli” adalah bentuk singkat dari “Kugelschreiber” (pulpen).'],
        ['Wenn du ein Wort nicht kennst, frag: „Wie heißt das auf Deutsch?“', 'Jika tidak tahu sebuah kata, tanyakan: “Wie heißt das auf Deutsch?”'],
      ],
      vocab: [
        ['der Kuli', 'pulpen'],
        ['der Bleistift', 'pensil'],
        ['das Heft', 'buku tulis'],
        ['die Tafel', 'papan tulis'],
        ['der Radiergummi', 'penghapus'],
        ['das Wörterbuch', 'kamus'],
        ['das Papier', 'kertas'],
        ['der Laptop', 'laptop'],
      ],
      examples: [
        ['Was ist das?', 'Apa itu?'],
        ['Das ist ein Bleistift.', 'Itu pensil.'],
        ['Wie heißt das auf Deutsch?', 'Apa namanya dalam bahasa Jerman?'],
        ['Das Heft ist blau.', 'Buku tulis itu biru.'],
        ['Die Tafel ist sauber.', 'Papan tulisnya bersih.'],
        ['Das Wörterbuch ist sehr dick.', 'Kamus itu sangat tebal.'],
      ],
      text: {
        title: ['Meine Schultasche', 'Tas sekolahku'],
        lines: [
          ['In meiner Tasche sind ein Heft, ein Buch und ein Wörterbuch.', 'Di dalam tasku ada buku tulis, buku, dan kamus.'],
          ['Ich habe auch zwei Bleistifte und einen Kuli.', 'Aku juga punya dua pensil dan sebuah pulpen.'],
          ['Aber wo ist mein Radiergummi?', 'Tetapi di mana penghapusku?'],
        ],
        checks: [
          ['In der Tasche ist ein Wörterbuch.', 'Di dalam tas ada kamus.', true],
          ['Die Person hat drei Bleistifte.', 'Orang itu punya tiga pensil.', false],
        ],
      },
      writing: {
        prompt: ['Antworte auf „Was ist das?“ für: pensil und buku tulis.', 'Jawab pertanyaan “Was ist das?” untuk: pensil dan buku tulis.'],
        model: ['Das ist ein Bleistift. Das ist ein Heft.', 'Itu pensil. Itu buku tulis.'],
        keys: [['ein bleistift'], ['ein heft']],
        min: 6,
      },
      drills: [
        { t: 'mc', q: ['Das ist ___ Tafel.', 'Itu papan tulis.'], o: ['eine', 'ein', 'kein'] },
        { t: 'mc', q: ['Das ist ___ Heft.', 'Itu buku tulis.'], o: ['ein', 'eine', 'einer'] },
        { t: 'fill', q: ['Was ist ___? – Das ist ein Kuli.', 'Apa itu? – Itu pulpen.'], a: ['das'] },
        { t: 'mc', q: ['Was ist die kurze Form von „Kugelschreiber“?', 'Apa bentuk singkat dari “Kugelschreiber”?'], o: ['Kuli', 'Kugel', 'Schreiber'] },
        { t: 'mc', q: ['Du kennst ein Wort nicht. Was fragst du?', 'Kamu tidak tahu sebuah kata. Apa yang kamu tanyakan?'], o: ['Wie heißt das auf Deutsch?', 'Wie alt bist du?', 'Woher kommst du?'] },
      ],
    },
    // 6 ─────────────────────────────────────────────────────────────
    {
      title: ['In der Wohnung', 'Di dalam apartemen'],
      explain: [
        ['Eine Wohnung hat Zimmer: das Wohnzimmer, das Schlafzimmer, die Küche und das Bad.', 'Sebuah apartemen punya ruangan: ruang tamu, kamar tidur, dapur, dan kamar mandi.'],
        ['In jedem Zimmer gibt es Möbel: der Schrank, das Sofa, das Regal.', 'Di setiap ruangan ada perabot: lemari, sofa, rak.'],
        ['Mit „Wie ist …?“ fragt man nach der Beschreibung: „Wie ist das Sofa?“', 'Dengan “Wie ist …?” kita menanyakan keadaan sesuatu: “Bagaimana sofanya?”'],
        ['Die Antwort ist ein Adjektiv: „Es ist bequem.“', 'Jawabannya berupa kata sifat: “Es ist bequem.” (nyaman).'],
      ],
      vocab: [
        ['das Sofa', 'sofa'],
        ['der Schrank', 'lemari'],
        ['das Regal', 'rak'],
        ['die Lampe', 'lampu'],
        ['der Kühlschrank', 'kulkas'],
        ['die Küche', 'dapur'],
        ['das Bad', 'kamar mandi'],
        ['bequem', 'nyaman'],
      ],
      examples: [
        ['Das Sofa ist sehr bequem.', 'Sofa itu sangat nyaman.'],
        ['Der Schrank ist im Schlafzimmer.', 'Lemarinya ada di kamar tidur.'],
        ['Die Küche ist klein.', 'Dapurnya kecil.'],
        ['Der Kühlschrank ist leer.', 'Kulkasnya kosong.'],
        ['Das Bad ist neu.', 'Kamar mandinya baru.'],
        ['Die Lampe ist kaputt.', 'Lampunya rusak.'],
      ],
      text: {
        title: ['Wohnung zu vermieten', 'Apartemen disewakan'],
        lines: [
          ['Schöne Zweizimmerwohnung im Zentrum!', 'Apartemen dua kamar yang bagus di pusat kota!'],
          ['Die Küche ist neu und hat einen großen Kühlschrank.', 'Dapurnya baru dan punya kulkas besar.'],
          ['Das Bad ist klein. Das Wohnzimmer ist hell und hat ein Sofa.', 'Kamar mandinya kecil. Ruang tamunya terang dan ada sofanya.'],
        ],
        checks: [
          ['Die Küche ist alt.', 'Dapurnya tua.', false],
          ['Im Wohnzimmer gibt es ein Sofa.', 'Di ruang tamu ada sofa.', true],
        ],
      },
      writing: {
        prompt: ['Schreib zwei Sätze über deine Wohnung (Die Küche ist … Das Sofa ist …).', 'Tulis dua kalimat tentang tempat tinggalmu (Die Küche ist … Das Sofa ist …).'],
        model: ['Die Küche ist klein. Das Sofa ist bequem.', 'Dapurnya kecil. Sofanya nyaman.'],
        keys: [['ist'], ['sofa', 'küche', 'bad', 'schrank', 'zimmer', 'lampe', 'regal', 'kühlschrank', 'bett']],
        min: 6,
      },
      drills: [
        { t: 'mc', q: ['___ Kühlschrank ist leer.', 'Kulkasnya kosong.'], o: ['Der', 'Die', 'Das'], e: ['„Kühlschrank“ kommt von „der Schrank“.', 'Kühlschrank berasal dari “der Schrank”, jadi “der Kühlschrank”.'] },
        { t: 'mc', q: ['___ Küche ist klein.', 'Dapurnya kecil.'], o: ['Die', 'Der', 'Das'] },
        { t: 'mc', q: ['___ Sofa ist bequem.', 'Sofanya nyaman.'], o: ['Das', 'Der', 'Die'] },
        { t: 'mc', q: ['Wo kocht man?', 'Di mana orang memasak?'], o: ['in der Küche', 'im Bad', 'im Schlafzimmer'] },
        { t: 'fill', q: ['Die Lampe ist ___. Sie funktioniert nicht.', 'Lampunya rusak. Tidak berfungsi.'], a: ['kaputt'] },
      ],
    },
    // 7 ─────────────────────────────────────────────────────────────
    {
      title: ['Plural (1): -e, -n, -en, -er', 'Bentuk jamak (1): -e, -n, -en, -er'],
      explain: [
        ['Im Plural ist der Artikel immer „die“.', 'Dalam bentuk jamak, artikelnya selalu “die”.'],
        ['Es gibt verschiedene Pluralendungen. Lerne den Plural immer mit dem Wort!', 'Ada berbagai akhiran jamak. Selalu pelajari bentuk jamak bersama katanya!'],
        ['Viele maskuline Nomen bekommen „-e“: der Tisch – die Tische.', 'Banyak kata maskulin mendapat “-e”: der Tisch – die Tische.'],
        ['Viele feminine Nomen bekommen „-n“ oder „-en“: die Lampe – die Lampen, die Frau – die Frauen.', 'Banyak kata feminin mendapat “-n” atau “-en”: die Lampe – die Lampen, die Frau – die Frauen.'],
        ['Einige neutrale Nomen bekommen „-er“: das Kind – die Kinder.', 'Beberapa kata netral mendapat “-er”: das Kind – die Kinder.'],
      ],
      table: {
        head: ['Akhiran', 'Tunggal', 'Jamak'],
        speak: [1, 2],
        rows: [
          ['-e', 'der Tisch', 'die Tische'],
          ['-n', 'die Lampe', 'die Lampen'],
          ['-en', 'die Frau', 'die Frauen'],
          ['-er', 'das Kind', 'die Kinder'],
          ['-e', 'der Tag', 'die Tage'],
        ],
      },
      vocab: [
        ['die Tische', 'meja-meja'],
        ['die Lampen', 'lampu-lampu'],
        ['die Kinder', 'anak-anak'],
        ['die Frauen', 'wanita-wanita'],
        ['die Tage', 'hari-hari'],
        ['die Bilder', 'gambar-gambar'],
        ['die Blumen', 'bunga-bunga'],
        ['der Plural', 'bentuk jamak'],
      ],
      examples: [
        ['Die Kinder spielen im Garten.', 'Anak-anak bermain di kebun.'],
        ['Die Tische sind neu.', 'Meja-meja itu baru.'],
        ['Die Lampen sind modern.', 'Lampu-lampu itu modern.'],
        ['Die Frauen arbeiten zusammen.', 'Para wanita itu bekerja bersama.'],
        ['Die Bilder sind schön.', 'Gambar-gambar itu indah.'],
        ['Ich habe zwei Kinder.', 'Saya punya dua anak.'],
      ],
      text: {
        title: ['Im Kindergarten', 'Di taman kanak-kanak'],
        lines: [
          ['Im Kindergarten sind zwanzig Kinder und drei Erzieherinnen.', 'Di TK ada dua puluh anak dan tiga pengasuh.'],
          ['Die Tische und Stühle sind klein.', 'Meja dan kursinya kecil-kecil.'],
          ['An den Wänden hängen viele Bilder.', 'Di dinding tergantung banyak gambar.'],
        ],
        checks: [
          ['Im Kindergarten sind zwanzig Kinder.', 'Di TK ada dua puluh anak.', true],
          ['Die Tische sind groß.', 'Meja-mejanya besar.', false],
        ],
      },
      writing: {
        prompt: ['Schreib den Plural: der Tisch, die Lampe, das Kind.', 'Tulis bentuk jamaknya: der Tisch, die Lampe, das Kind.'],
        model: ['die Tische, die Lampen, die Kinder', 'meja-meja, lampu-lampu, anak-anak'],
        keys: [['tische'], ['lampen'], ['kinder']],
        min: 3,
      },
      drills: [
        { t: 'mc', q: ['Was ist der Plural von „das Kind“?', 'Apa bentuk jamak dari “das Kind”?'], o: ['die Kinder', 'die Kinde', 'die Kinds'] },
        { t: 'mc', q: ['Was ist der Plural von „die Frau“?', 'Apa bentuk jamak dari “die Frau”?'], o: ['die Frauen', 'die Fraue', 'die Fräuer'] },
        { t: 'fill', q: ['der Tisch – die ___', 'meja – meja-meja'], a: ['Tische'] },
        { t: 'mc', q: ['___ Kinder spielen.', 'Anak-anak bermain.'], o: ['Die', 'Das', 'Der'], e: ['Im Plural ist der Artikel immer „die“.', 'Dalam bentuk jamak, artikelnya selalu “die”.'] },
        { t: 'fill', q: ['die Lampe – die ___', 'lampu – lampu-lampu'], a: ['Lampen'] },
      ],
    },
    // 8 ─────────────────────────────────────────────────────────────
    {
      title: ['Plural (2): -s, Umlaut, ohne Endung', 'Bentuk jamak (2): -s, umlaut, tanpa akhiran'],
      explain: [
        ['Viele Wörter aus anderen Sprachen bekommen „-s“: das Auto – die Autos, das Handy – die Handys.', 'Banyak kata serapan mendapat “-s”: das Auto – die Autos, das Handy – die Handys.'],
        ['Manchmal kommt ein Umlaut dazu: der Apfel – die Äpfel, die Mutter – die Mütter.', 'Kadang ditambah umlaut: der Apfel – die Äpfel, die Mutter – die Mütter.'],
        ['Nomen auf -er, -el und -en bleiben oft gleich: das Zimmer – die Zimmer, der Lehrer – die Lehrer.', 'Kata berakhiran -er, -el, dan -en sering tidak berubah: das Zimmer – die Zimmer, der Lehrer – die Lehrer.'],
        ['Einige Nomen bekommen Umlaut und „-er“: das Haus – die Häuser, das Buch – die Bücher.', 'Beberapa kata mendapat umlaut dan “-er”: das Haus – die Häuser, das Buch – die Bücher.'],
      ],
      table: {
        head: ['Pola', 'Tunggal', 'Jamak'],
        speak: [1, 2],
        rows: [
          ['-s', 'das Auto', 'die Autos'],
          ['umlaut', 'der Apfel', 'die Äpfel'],
          ['tidak berubah', 'das Zimmer', 'die Zimmer'],
          ['umlaut + -er', 'das Haus', 'die Häuser'],
          ['umlaut + -er', 'das Buch', 'die Bücher'],
        ],
      },
      vocab: [
        ['die Autos', 'mobil-mobil'],
        ['die Handys', 'ponsel-ponsel'],
        ['die Äpfel', 'apel-apel'],
        ['die Mütter', 'ibu-ibu'],
        ['die Zimmer', 'kamar-kamar'],
        ['die Lehrer', 'guru-guru'],
        ['die Häuser', 'rumah-rumah'],
        ['die Bücher', 'buku-buku'],
      ],
      examples: [
        ['Die Äpfel sind rot.', 'Apel-apel itu merah.'],
        ['Die Autos sind teuer.', 'Mobil-mobil itu mahal.'],
        ['Das Hotel hat fünfzig Zimmer.', 'Hotel itu punya lima puluh kamar.'],
        ['Die Häuser sind alt.', 'Rumah-rumah itu tua.'],
        ['Ich lese gern Bücher.', 'Saya suka membaca buku.'],
        ['Die Lehrer sind nett.', 'Guru-gurunya ramah.'],
      ],
      text: {
        title: ['Auf dem Markt', 'Di pasar'],
        lines: [
          ['Am Samstag gehe ich auf den Markt.', 'Hari Sabtu aku pergi ke pasar.'],
          ['Ich kaufe Äpfel, Bananen und zwei Kilo Tomaten.', 'Aku membeli apel, pisang, dan dua kilo tomat.'],
          ['Die Äpfel kommen aus Italien und sind sehr süß.', 'Apel-apelnya berasal dari Italia dan sangat manis.'],
        ],
        checks: [
          ['Die Person geht am Samstag auf den Markt.', 'Orang itu pergi ke pasar hari Sabtu.', true],
          ['Die Äpfel kommen aus Spanien.', 'Apel-apelnya berasal dari Spanyol.', false],
        ],
      },
      writing: {
        prompt: ['Schreib den Plural: das Auto, der Apfel, das Buch.', 'Tulis bentuk jamaknya: das Auto, der Apfel, das Buch.'],
        model: ['die Autos, die Äpfel, die Bücher', 'mobil-mobil, apel-apel, buku-buku'],
        keys: [['autos'], ['äpfel'], ['bücher']],
        min: 3,
      },
      drills: [
        { t: 'mc', q: ['Was ist der Plural von „der Apfel“?', 'Apa bentuk jamak dari “der Apfel”?'], o: ['die Äpfel', 'die Apfels', 'die Apfeln'] },
        { t: 'mc', q: ['Was ist der Plural von „das Zimmer“?', 'Apa bentuk jamak dari “das Zimmer”?'], o: ['die Zimmer', 'die Zimmers', 'die Zimmern'], e: ['Nomen auf -er bleiben im Plural oft gleich.', 'Kata berakhiran -er sering tidak berubah dalam bentuk jamak.'] },
        { t: 'fill', q: ['das Buch – die ___', 'buku – buku-buku'], a: ['Bücher'] },
        { t: 'fill', q: ['das Auto – die ___', 'mobil – mobil-mobil'], a: ['Autos'] },
        { t: 'mc', q: ['Was ist der Plural von „das Haus“?', 'Apa bentuk jamak dari “das Haus”?'], o: ['die Häuser', 'die Hause', 'die Hausen'] },
      ],
    },
    // 9 ─────────────────────────────────────────────────────────────
    {
      title: ['Zusammengesetzte Nomen', 'Kata benda majemuk'],
      explain: [
        ['Im Deutschen kann man Nomen kombinieren: das Haus + die Tür = die Haustür.', 'Dalam bahasa Jerman, kata benda bisa digabung: das Haus + die Tür = die Haustür (pintu rumah).'],
        ['Das letzte Wort bestimmt den Artikel: die Tür → die Haustür.', 'Kata terakhir menentukan artikelnya: die Tür → die Haustür.'],
        ['Das erste Wort beschreibt das zweite genauer: Eine Tischlampe ist eine Lampe für den Tisch.', 'Kata pertama menjelaskan kata kedua: Tischlampe adalah lampu untuk meja.'],
        ['So kann man lange Wörter verstehen: das Wörterbuch = Wörter + das Buch.', 'Dengan cara ini kata panjang bisa dipahami: das Wörterbuch = Wörter (kata-kata) + das Buch.'],
      ],
      table: {
        head: ['Kata 1', 'Kata 2', 'Gabungan'],
        rows: [
          ['das Haus', 'die Tür', 'die Haustür'],
          ['der Tisch', 'die Lampe', 'die Tischlampe'],
          ['die Hand', 'das Tuch', 'das Handtuch'],
          ['der Apfel', 'der Saft', 'der Apfelsaft'],
          ['die Kinder', 'der Garten', 'der Kindergarten'],
        ],
      },
      vocab: [
        ['die Haustür', 'pintu rumah'],
        ['die Tischlampe', 'lampu meja'],
        ['das Handtuch', 'handuk'],
        ['der Apfelsaft', 'jus apel'],
        ['der Kindergarten', 'taman kanak-kanak'],
        ['das Schlafzimmer', 'kamar tidur'],
        ['das Wohnzimmer', 'ruang tamu, ruang keluarga'],
        ['der Hausschlüssel', 'kunci rumah'],
      ],
      examples: [
        ['Die Haustür ist zu.', 'Pintu rumah tertutup.'],
        ['Der Apfelsaft ist kalt.', 'Jus apelnya dingin.'],
        ['Wo ist mein Hausschlüssel?', 'Di mana kunci rumahku?'],
        ['Das Handtuch ist im Bad.', 'Handuknya ada di kamar mandi.'],
        ['Das Wohnzimmer ist groß.', 'Ruang tamunya besar.'],
        ['Meine Tochter geht in den Kindergarten.', 'Putriku bersekolah di TK.'],
      ],
      text: {
        title: ['Wo ist der Schlüssel?', 'Di mana kuncinya?'],
        lines: [
          ['Anna sucht ihren Hausschlüssel.', 'Anna mencari kunci rumahnya.'],
          ['Er ist nicht im Wohnzimmer und nicht im Schlafzimmer.', 'Kuncinya tidak ada di ruang tamu dan tidak di kamar tidur.'],
          ['Endlich! Der Schlüssel liegt neben der Tischlampe.', 'Akhirnya! Kuncinya ada di samping lampu meja.'],
        ],
        checks: [
          ['Der Schlüssel liegt im Schlafzimmer.', 'Kuncinya ada di kamar tidur.', false],
          ['Der Schlüssel liegt neben der Tischlampe.', 'Kuncinya ada di samping lampu meja.', true],
        ],
      },
      writing: {
        prompt: ['Bilde zwei Komposita mit Artikel: Haus + Tür, Tisch + Lampe.', 'Buat dua kata majemuk dengan artikel: Haus + Tür, Tisch + Lampe.'],
        model: ['die Haustür, die Tischlampe', 'pintu rumah, lampu meja'],
        keys: [['die haustür'], ['die tischlampe']],
        min: 2,
      },
      drills: [
        { t: 'mc', q: ['___ Haustür ist offen.', 'Pintu rumah terbuka.'], o: ['Die', 'Das', 'Der'], e: ['Das letzte Wort bestimmt den Artikel: die Tür → die Haustür.', 'Kata terakhir menentukan artikel: die Tür → die Haustür.'] },
        { t: 'mc', q: ['___ Apfelsaft ist kalt.', 'Jus apel itu dingin.'], o: ['Der', 'Die', 'Das'] },
        { t: 'mc', q: ['___ Handtuch ist nass.', 'Handuk itu basah.'], o: ['Das', 'Die', 'Der'] },
        { t: 'mc', q: ['Was ist ein „Kinderzimmer“?', 'Apa itu “Kinderzimmer”?'], o: ['ein Zimmer für Kinder', 'ein Kind im Zimmer', 'ein Garten für Kinder'] },
        { t: 'fill', q: ['der Apfel + der Saft = der ___', 'apel + jus = jus apel'], a: ['Apfelsaft'] },
      ],
    },
    // 10 ────────────────────────────────────────────────────────────
    {
      title: ['er, sie, es für Sachen', 'Kata ganti untuk benda: er, sie, es'],
      explain: [
        ['Auch Sachen kann man mit Pronomen ersetzen.', 'Benda juga bisa diganti dengan kata ganti.'],
        ['der → er, die → sie, das → es: „Der Tisch ist neu. Er ist neu.“', 'der → er, die → sie, das → es: “Der Tisch ist neu. Er ist neu.”'],
        ['Im Plural sagt man „sie“: „Die Bücher sind alt. Sie sind alt.“', 'Untuk jamak dipakai “sie”: “Die Bücher sind alt. Sie sind alt.”'],
        ['Im Indonesischen sagt man oft einfach „itu“, im Deutschen braucht man das passende Pronomen.', 'Dalam bahasa Indonesia kita cukup bilang “itu”, tetapi dalam bahasa Jerman perlu kata ganti yang sesuai gendernya.'],
      ],
      table: {
        head: ['Artikel', 'Kata ganti', 'Contoh'],
        rows: [
          ['der Tisch', 'er', 'Er ist neu.'],
          ['die Lampe', 'sie', 'Sie ist hell.'],
          ['das Buch', 'es', 'Es ist gut.'],
          ['die Bücher', 'sie', 'Sie sind alt.'],
        ],
      },
      vocab: [
        ['teuer', 'mahal'],
        ['billig', 'murah'],
        ['praktisch', 'praktis'],
        ['hell', 'terang'],
        ['dunkel', 'gelap'],
        ['kaputt', 'rusak'],
        ['sauber', 'bersih'],
        ['schmutzig', 'kotor'],
      ],
      examples: [
        ['Der Tisch ist teuer. Er kostet 300 Euro.', 'Meja itu mahal. Harganya 300 euro.'],
        ['Die Lampe ist kaputt. Sie ist alt.', 'Lampu itu rusak. Lampunya sudah tua.'],
        ['Das Handy ist praktisch. Es ist neu.', 'HP itu praktis. HP-nya baru.'],
        ['Die Schuhe sind billig. Sie kosten zwanzig Euro.', 'Sepatu itu murah. Harganya dua puluh euro.'],
        ['Wo ist das Buch? Es ist hier.', 'Di mana bukunya? Bukunya di sini.'],
        ['Das Zimmer ist dunkel.', 'Kamar itu gelap.'],
      ],
      text: {
        title: ['Im Möbelgeschäft', 'Di toko mebel'],
        lines: [
          ['„Wie finden Sie das Sofa?“ – „Es ist schön, aber teuer.“', '“Bagaimana menurut Anda sofa ini?” – “Bagus, tetapi mahal.”'],
          ['„Und der Tisch?“ – „Er ist praktisch und billig.“', '“Kalau mejanya?” – “Praktis dan murah.”'],
          ['„Die Lampe ist auch schön. Sie kostet nur 15 Euro.“', '“Lampunya juga bagus. Harganya hanya 15 euro.”'],
        ],
        checks: [
          ['Das Sofa ist billig.', 'Sofa itu murah.', false],
          ['Die Lampe kostet 15 Euro.', 'Lampu itu harganya 15 euro.', true],
        ],
      },
      writing: {
        prompt: ['Ersetze das Nomen: „Das Buch ist gut. ___ ist neu.“ und „Die Lampe ist hell. ___ ist modern.“', 'Isi dengan kata ganti yang tepat: “Das Buch ist gut. ___ ist neu.” dan “Die Lampe ist hell. ___ ist modern.”'],
        model: ['Es ist neu. Sie ist modern.', 'Buku itu baru. Lampu itu modern.'],
        keys: [['es ist neu'], ['sie ist modern']],
        min: 4,
      },
      drills: [
        { t: 'mc', q: ['Der Tisch ist alt. ___ ist aus Holz.', 'Meja itu tua. Meja itu terbuat dari kayu.'], o: ['Er', 'Sie', 'Es'], e: ['der Tisch → er', 'der Tisch → er'] },
        { t: 'mc', q: ['Die Tasche ist schwer. ___ ist voll.', 'Tas itu berat. Tas itu penuh.'], o: ['Sie', 'Er', 'Es'] },
        { t: 'mc', q: ['Das Auto ist schnell. ___ ist neu.', 'Mobil itu cepat. Mobil itu baru.'], o: ['Es', 'Er', 'Sie'] },
        { t: 'mc', q: ['Die Bücher sind teuer. ___ kosten 50 Euro.', 'Buku-buku itu mahal. Harganya 50 euro.'], o: ['Sie', 'Er', 'Es'], e: ['Plural → sie', 'Jamak → sie'] },
        { t: 'fill', q: ['Das Zimmer ist nicht hell, es ist ___.', 'Kamar itu tidak terang, kamar itu gelap.'], a: ['dunkel'] },
      ],
    },
  ],
};

export default level;

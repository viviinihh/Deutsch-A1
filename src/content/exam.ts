/**
 * Simulasi ujian A1 (Modellsatz orisinal, mengikuti format 4 keterampilan:
 * Hören, Lesen, Schreiben, Sprechen). Setiap soal diberi tag `level` untuk
 * rekomendasi materi yang perlu diulang.
 */
import type { Pair } from './types';

export interface ScriptLine {
  de: string;
  id: string;
  voice?: number;
}

export interface ListenItem {
  teil: 1 | 2 | 3;
  script: ScriptLine[];
  q: Pair;
  /** opsi pilihan ganda (Jerman); kosong → soal richtig/falsch */
  options?: string[];
  answer: number | boolean;
  level: number;
}

export interface ReadItem {
  q: Pair;
  options?: Pair[];
  answer: number | boolean;
  level: number;
}

export interface ReadText {
  teil: 1 | 2 | 3;
  kind: Pair;
  lines: Pair[];
  items: ReadItem[];
}

export interface FormField {
  label: Pair;
  prefilled?: string;
  answers?: string[];
  choices?: string[];
}

export interface SpeakCard {
  label: Pair;
  emoji?: string;
  keys: string[][];
  sample: Pair;
}

export const EXAM = {
  hoeren: {
    intro: [
      'Sie hören Gespräche, Durchsagen und Nachrichten. Sie hören jeden Text zweimal.',
      'Kamu akan mendengar percakapan, pengumuman, dan pesan. Setiap teks boleh diputar dua kali.',
    ] as Pair,
    items: [
      {
        teil: 1,
        script: [
          { de: 'Guten Tag, ich möchte drei Brötchen, bitte.', id: 'Selamat siang, saya mau tiga roti kecil.', voice: 0 },
          { de: 'Gern. Sonst noch etwas?', id: 'Baik. Ada lagi?', voice: 1 },
          { de: 'Ja, ein Stück Kuchen.', id: 'Ya, sepotong kue.', voice: 0 },
          { de: 'Das macht drei Euro fünfzig.', id: 'Semuanya tiga euro lima puluh sen.', voice: 1 },
        ],
        q: ['Wie viel kostet alles?', 'Berapa harga semuanya?'],
        options: ['3,15 €', '3,50 €', '5,30 €'],
        answer: 1,
        level: 8,
      },
      {
        teil: 1,
        script: [
          { de: 'Entschuldigung, wann fährt der Bus nach Hamburg?', id: 'Permisi, kapan bus ke Hamburg berangkat?', voice: 0 },
          { de: 'Der nächste Bus fährt um halb elf.', id: 'Bus berikutnya berangkat pukul setengah sebelas (10.30).', voice: 1 },
          { de: 'Vielen Dank!', id: 'Terima kasih banyak!', voice: 0 },
        ],
        q: ['Wann fährt der Bus?', 'Kapan bus berangkat?'],
        options: ['10:30 Uhr', '11:30 Uhr', '10:15 Uhr'],
        answer: 0,
        level: 9,
      },
      {
        teil: 1,
        script: [
          { de: 'Hallo Lena, treffen wir uns heute im Café?', id: 'Halo Lena, kita bertemu hari ini di kafe?', voice: 0 },
          { de: 'Heute habe ich leider keine Zeit. Morgen um drei am Bahnhof?', id: 'Sayangnya hari ini aku tidak punya waktu. Besok jam tiga di stasiun?', voice: 1 },
          { de: 'Gut, dann bis morgen am Bahnhof.', id: 'Oke, sampai besok di stasiun.', voice: 0 },
        ],
        q: ['Wo treffen sie sich?', 'Di mana mereka bertemu?'],
        options: ['im Café', 'am Bahnhof', 'im Park'],
        answer: 1,
        level: 9,
      },
      {
        teil: 1,
        script: [
          { de: 'Paul, hast du Geschwister?', id: 'Paul, kamu punya saudara kandung?', voice: 0 },
          { de: 'Ja, ich habe einen Bruder und zwei Schwestern.', id: 'Ya, aku punya satu saudara laki-laki dan dua saudara perempuan.', voice: 1 },
        ],
        q: ['Wie viele Geschwister hat Paul?', 'Berapa saudara kandung yang dimiliki Paul?'],
        options: ['zwei', 'drei', 'vier'],
        answer: 1,
        level: 8,
      },
      {
        teil: 2,
        script: [
          {
            de: 'Achtung an Gleis fünf: Der Zug nach München hat heute zehn Minuten Verspätung.',
            id: 'Perhatian di jalur lima: kereta ke München hari ini terlambat sepuluh menit.',
          },
        ],
        q: ['Der Zug nach München ist pünktlich.', 'Kereta ke München tepat waktu.'],
        answer: false,
        level: 9,
      },
      {
        teil: 2,
        script: [
          {
            de: 'Liebe Kundinnen und Kunden, heute sind alle Äpfel im Angebot. Ein Kilo kostet nur einen Euro neunundneunzig.',
            id: 'Para pelanggan yang terhormat, hari ini semua apel sedang promo. Satu kilo hanya satu euro sembilan puluh sembilan sen.',
          },
        ],
        q: ['Ein Kilo Äpfel kostet heute 1,99 €.', 'Hari ini satu kilo apel harganya 1,99 €.'],
        answer: true,
        level: 8,
      },
      {
        teil: 2,
        script: [
          {
            de: 'Liebe Kunden, unser Geschäft schließt in fünfzehn Minuten. Bitte kommen Sie zur Kasse.',
            id: 'Pelanggan yang terhormat, toko kami tutup dalam lima belas menit. Silakan menuju kasir.',
          },
        ],
        q: ['Das Geschäft schließt in fünfzig Minuten.', 'Toko tutup dalam lima puluh menit.'],
        answer: false,
        level: 1,
      },
      {
        teil: 3,
        script: [
          {
            de: 'Hallo Tom, hier ist Anna. Ich bin krank und kann heute nicht zum Deutschkurs kommen. Bitte sag das der Lehrerin. Danke!',
            id: 'Halo Tom, ini Anna. Aku sakit dan hari ini tidak bisa datang ke kursus bahasa Jerman. Tolong sampaikan ke guru. Terima kasih!',
          },
        ],
        q: ['Warum kommt Anna nicht zum Kurs?', 'Mengapa Anna tidak datang ke kursus?'],
        options: ['Sie ist krank.', 'Sie muss arbeiten.', 'Sie hat Besuch.'],
        answer: 0,
        level: 5,
      },
      {
        teil: 3,
        script: [
          {
            de: 'Guten Tag, Frau Weber, hier ist die Praxis Doktor Schmidt. Ihr Termin ist nicht am Montag, sondern am Dienstag um neun Uhr.',
            id: 'Selamat siang, Bu Weber, ini dari praktik Dokter Schmidt. Janji temu Anda bukan hari Senin, melainkan hari Selasa pukul sembilan.',
          },
        ],
        q: ['Wann ist der Termin?', 'Kapan janji temunya?'],
        options: ['am Montag um 9 Uhr', 'am Dienstag um 9 Uhr', 'am Dienstag um 10 Uhr'],
        answer: 1,
        level: 9,
      },
      {
        teil: 3,
        script: [
          {
            de: 'Hallo Papa, ich bin im Supermarkt. Brauchen wir noch Milch und Eier? Ruf mich bitte zurück!',
            id: 'Halo Papa, aku di supermarket. Kita masih perlu susu dan telur? Tolong telepon aku balik!',
          },
        ],
        q: ['Was soll Papa machen?', 'Apa yang harus dilakukan Papa?'],
        options: ['zurückrufen', 'Milch kaufen', 'zum Supermarkt fahren'],
        answer: 0,
        level: 7,
      },
    ] as ListenItem[],
  },

  lesen: {
    intro: ['Lesen Sie die Texte und lösen Sie die Aufgaben.', 'Bacalah teks-teks berikut dan kerjakan soalnya.'] as Pair,
    texts: [
      {
        teil: 1,
        kind: ['E-Mail', 'E-mail'],
        lines: [
          ['Liebe Maria,', 'Maria yang baik,'],
          ['wie geht es dir? Ich wohne jetzt in Köln.', 'apa kabar? Sekarang aku tinggal di Köln.'],
          ['Die Wohnung ist klein, aber schön.', 'Apartemennya kecil, tetapi bagus.'],
          ['Ich arbeite in einem Hotel an der Rezeption.', 'Aku bekerja di sebuah hotel di bagian resepsionis.'],
          ['Am Samstag habe ich frei. Möchtest du mich besuchen?', 'Hari Sabtu aku libur. Kamu mau mengunjungiku?'],
          ['Wir können zusammen ins Museum gehen.', 'Kita bisa pergi ke museum bersama.'],
          ['Viele Grüße, Julia', 'Salam hangat, Julia'],
        ],
        items: [
          { q: ['Julia wohnt jetzt in Köln.', 'Julia sekarang tinggal di Köln.'], answer: true, level: 2 },
          { q: ['Julias Wohnung ist groß.', 'Apartemen Julia besar.'], answer: false, level: 5 },
          { q: ['Julia arbeitet in einem Restaurant.', 'Julia bekerja di sebuah restoran.'], answer: false, level: 3 },
        ],
      },
      {
        teil: 1,
        kind: ['SMS', 'SMS'],
        lines: [
          ['Hallo Ben, ich komme heute später nach Hause, so um 19 Uhr.', 'Halo Ben, hari ini aku pulang lebih telat, sekitar jam 19.'],
          ['Kannst du bitte einkaufen? Wir brauchen Brot, Käse und Tomaten.', 'Bisakah kamu berbelanja? Kita perlu roti, keju, dan tomat.'],
          ['Danke! Mama', 'Terima kasih! Mama'],
        ],
        items: [
          { q: ['Mama kommt um 19 Uhr nach Hause.', 'Mama pulang pukul 19.'], answer: true, level: 9 },
          { q: ['Ben soll Brot, Käse und Bananen kaufen.', 'Ben harus membeli roti, keju, dan pisang.'], answer: false, level: 8 },
        ],
      },
      {
        teil: 2,
        kind: ['Anzeigen: Wo finden Sie die Information? a oder b?', 'Iklan: di mana kamu menemukan informasinya? a atau b?'],
        lines: [],
        items: [
          {
            q: ['Sie möchten am Sonntag schwimmen gehen.', 'Kamu ingin berenang pada hari Minggu.'],
            options: [
              ['Hallenbad Mitte – Mo bis Sa 7–21 Uhr, sonntags geschlossen', 'Kolam renang Mitte – Senin–Sabtu 07.00–21.00, hari Minggu tutup'],
              ['Freizeitbad Aqua – täglich 9–20 Uhr, auch am Wochenende', 'Taman air Aqua – setiap hari 09.00–20.00, juga akhir pekan'],
            ],
            answer: 1,
            level: 9,
          },
          {
            q: ['Sie suchen einen Deutschkurs am Abend.', 'Kamu mencari kursus bahasa Jerman di malam hari.'],
            options: [
              ['Sprachschule Lingua: Deutsch A1, Mo + Mi, 18:30–20:00 Uhr', 'Sekolah bahasa Lingua: Jerman A1, Senin + Rabu, 18.30–20.00'],
              ['Volkshochschule: Deutsch A1 intensiv, Mo–Fr, 9:00–12:00 Uhr', 'Volkshochschule: Jerman A1 intensif, Senin–Jumat, 09.00–12.00'],
            ],
            answer: 0,
            level: 9,
          },
          {
            q: ['Sie möchten ein Fahrrad kaufen.', 'Kamu ingin membeli sepeda.'],
            options: [
              ['Fahrradverleih: Räder ab 10 € pro Tag mieten', 'Penyewaan sepeda: sewa sepeda mulai 10 € per hari'],
              ['Gebrauchte Fahrräder günstig zu verkaufen, Tel. 0151 778899', 'Dijual sepeda bekas murah, telp. 0151 778899'],
            ],
            answer: 1,
            level: 8,
          },
          {
            q: ['Ihr Kind ist krank. Sie brauchen am Samstag einen Arzt.', 'Anakmu sakit. Kamu butuh dokter pada hari Sabtu.'],
            options: [
              ['Kinderarztpraxis Dr. Kaya – Sprechzeiten Mo–Fr 8–13 Uhr', 'Praktik dokter anak Dr. Kaya – jam praktik Senin–Jumat 08.00–13.00'],
              ['Ärztlicher Notdienst am Wochenende – Tel. 116 117', 'Layanan dokter darurat di akhir pekan – telp. 116 117'],
            ],
            answer: 1,
            level: 9,
          },
          {
            q: ['Sie möchten günstig zu Mittag essen.', 'Kamu ingin makan siang dengan murah.'],
            options: [
              ['Restaurant Goldener Hirsch – Menü ab 45 €', 'Restoran Goldener Hirsch – menu mulai 45 €'],
              ['Kantine im Rathaus – Mittagessen für 4,50 €, für alle offen', 'Kantin di balai kota – makan siang 4,50 €, terbuka untuk umum'],
            ],
            answer: 1,
            level: 8,
          },
        ],
      },
      {
        teil: 3,
        kind: ['Schilder und Aushänge', 'Papan dan pengumuman'],
        lines: [],
        items: [
          {
            q: [
              'An der Tür: „Praxis Dr. Berg – Urlaub vom 1. bis 14. August. Ab 15. August sind wir wieder da.“ → Die Praxis ist am 10. August geschlossen.',
              'Di pintu: “Praktik Dr. Berg – libur 1–14 Agustus. Mulai 15 Agustus kami buka lagi.” → Praktik tutup pada tanggal 10 Agustus.',
            ],
            answer: true,
            level: 9,
          },
          {
            q: [
              'Im Supermarkt: „Kasse 3 – nur Kartenzahlung“ → An Kasse 3 kann man bar bezahlen.',
              'Di supermarket: “Kasir 3 – hanya pembayaran kartu” → Di kasir 3 bisa membayar tunai.',
            ],
            answer: false,
            level: 8,
          },
          {
            q: [
              'Am Kino: „Heute alle Filme nur 6 Euro! Kinder bis 12 Jahre: 4 Euro.“ → Ein Kind mit 10 Jahren bezahlt heute 4 Euro.',
              'Di bioskop: “Hari ini semua film hanya 6 euro! Anak sampai 12 tahun: 4 euro.” → Anak berumur 10 tahun membayar 4 euro hari ini.',
            ],
            answer: true,
            level: 2,
          },
          {
            q: [
              'In der Sprachschule: „Kurs B ist heute in Raum 204, nicht in Raum 112.“ → Kurs B ist heute in Raum 112.',
              'Di sekolah bahasa: “Kursus B hari ini di ruang 204, bukan di ruang 112.” → Kursus B hari ini di ruang 112.',
            ],
            answer: false,
            level: 1,
          },
          {
            q: [
              'Am Bahnhof: „Fahrkarten bitte am Automaten kaufen. Im Bus kein Fahrkartenverkauf!“ → Man kann im Bus eine Fahrkarte kaufen.',
              'Di stasiun: “Silakan beli tiket di mesin. Tidak ada penjualan tiket di bus!” → Orang bisa membeli tiket di dalam bus.',
            ],
            answer: false,
            level: 9,
          },
        ],
      },
    ] as ReadText[],
  },

  schreiben: {
    formIntro: [
      [
        'Ihr Freund Daniel Novak (28 Jahre) möchte einen Deutschkurs machen.',
        'Temanmu Daniel Novak (28 tahun) ingin mengikuti kursus bahasa Jerman.',
      ],
      ['Er kommt aus Tschechien und wohnt in München.', 'Dia berasal dari Ceko dan tinggal di München.'],
      ['Er ist Koch von Beruf und hat nur am Abend Zeit.', 'Pekerjaannya juru masak dan dia hanya punya waktu di malam hari.'],
      ['Füllen Sie das Formular für Daniel aus.', 'Isilah formulir untuk Daniel.'],
    ] as Pair[],
    form: [
      { label: ['Vorname', 'Nama depan'], prefilled: 'Daniel' },
      { label: ['Familienname', 'Nama keluarga'], answers: ['Novak'] },
      { label: ['Alter', 'Umur'], answers: ['28', 'achtundzwanzig', '28 Jahre'] },
      { label: ['Herkunftsland', 'Negara asal'], answers: ['Tschechien', 'Tschechische Republik'] },
      { label: ['Wohnort', 'Tempat tinggal'], prefilled: 'München' },
      { label: ['Beruf', 'Pekerjaan'], answers: ['Koch'] },
      { label: ['Kurszeit', 'Waktu kursus'], choices: ['morgens', 'nachmittags', 'abends'], answers: ['abends'] },
    ] as FormField[],
    letter: {
      situation: [
        ['Sie haben am Samstag Geburtstag und machen eine Party.', 'Hari Sabtu kamu berulang tahun dan mengadakan pesta.'],
        ['Schreiben Sie Ihrer Freundin Sara eine E-Mail (circa 30 Wörter).', 'Tulislah e-mail kepada temanmu Sara (sekitar 30 kata).'],
      ] as Pair[],
      points: [
        ['Warum schreiben Sie?', 'Mengapa kamu menulis?'],
        ['Wann und wo ist die Party?', 'Kapan dan di mana pestanya?'],
        ['Was soll Sara mitbringen?', 'Apa yang sebaiknya dibawa Sara?'],
      ] as Pair[],
      keys: [
        ['geburtstag', 'party', 'feier', 'einladen', 'einladung', 'lade dich'],
        ['samstag', ' uhr', 'bei mir', 'zu hause', 'wohnung', 'im garten', 'in der'],
        ['mitbringen', 'bring', 'salat', 'kuchen', 'getränke', 'musik', 'chips', 'saft'],
      ],
      greeting: ['liebe', 'lieber', 'hallo', 'hi ', 'guten tag'],
      closing: ['grüße', 'gruß', 'bis bald', 'bis samstag', 'tschüss', 'deine', 'dein '],
      model: [
        'Liebe Sara, am Samstag habe ich Geburtstag und ich mache eine Party. Ich lade dich herzlich ein! Die Party beginnt um 19 Uhr bei mir zu Hause. Kannst du bitte einen Salat mitbringen? Viele Grüße, Anna',
        'Sara yang baik, hari Sabtu aku ulang tahun dan aku mengadakan pesta. Aku mengundangmu dengan senang hati! Pestanya mulai pukul 19.00 di rumahku. Bisakah kamu membawa salad? Salam hangat, Anna',
      ] as Pair,
    },
  },

  sprechen: {
    teil1: {
      intro: ['Teil 1: Stellen Sie sich vor.', 'Bagian 1: Perkenalkan dirimu.'] as Pair,
      prompts: [
        { label: ['Name', 'Nama'], keys: [['ich heiße', 'mein name ist', 'ich bin']] },
        { label: ['Alter', 'Umur'], keys: [['jahre alt', 'jahre']] },
        { label: ['Land', 'Negara'], keys: [['komme aus', 'bin aus', 'aus indonesien']] },
        { label: ['Wohnort', 'Tempat tinggal'], keys: [['wohne in', 'wohne', 'lebe in']] },
        { label: ['Sprachen', 'Bahasa'], keys: [['spreche', 'sprachen', 'sprache']] },
        { label: ['Beruf', 'Pekerjaan'], keys: [['von beruf', 'arbeite', 'student', 'studiere', 'schüler', 'lehrer', 'ingenieur', 'arzt', 'ärztin', 'beruf']] },
        { label: ['Hobby', 'Hobi'], keys: [['hobby', 'hobbys', 'gern', 'spiele', 'lese', 'koche']] },
      ] as { label: Pair; keys: string[][] }[],
      model: [
        'Ich heiße Dewi. Ich bin 25 Jahre alt. Ich komme aus Indonesien und wohne in Semarang. Ich spreche Indonesisch, Englisch und ein bisschen Deutsch. Ich bin Ingenieurin von Beruf. Mein Hobby ist Lesen.',
        'Nama saya Dewi. Saya berumur 25 tahun. Saya berasal dari Indonesia dan tinggal di Semarang. Saya berbicara bahasa Indonesia, Inggris, dan sedikit bahasa Jerman. Pekerjaan saya insinyur. Hobi saya membaca.',
      ] as Pair,
    },
    teil2: {
      intro: [
        'Teil 2: Fragen stellen. Stellen Sie zu jeder Karte eine Frage.',
        'Bagian 2: Mengajukan pertanyaan. Buat satu pertanyaan untuk setiap kartu.',
      ] as Pair,
      cards: [
        { label: ['Thema Essen & Trinken: Frühstück', 'Tema makan & minum: sarapan'], keys: [['frühstück']], sample: ['Was isst du zum Frühstück?', 'Kamu sarapan apa?'] },
        { label: ['Thema Essen & Trinken: Kaffee', 'Tema makan & minum: kopi'], keys: [['kaffee']], sample: ['Trinkst du gern Kaffee?', 'Kamu suka minum kopi?'] },
        { label: ['Thema Freizeit: Wochenende', 'Tema waktu luang: akhir pekan'], keys: [['wochenende']], sample: ['Was machst du am Wochenende?', 'Apa yang kamu lakukan di akhir pekan?'] },
        { label: ['Thema Freizeit: Sport', 'Tema waktu luang: olahraga'], keys: [['sport']], sample: ['Machst du gern Sport?', 'Kamu suka berolahraga?'] },
      ] as SpeakCard[],
    },
    teil3: {
      intro: [
        'Teil 3: Bitten formulieren. Bitten Sie höflich um etwas.',
        'Bagian 3: Membuat permintaan. Mintalah sesuatu dengan sopan.',
      ] as Pair,
      cards: [
        { emoji: '🪟', label: ['das Fenster (öffnen)', 'jendela (membuka)'], keys: [['fenster'], ['bitte', 'können', 'kannst', 'könnten']], sample: ['Können Sie bitte das Fenster öffnen?', 'Bisakah Anda membuka jendela?'] },
        { emoji: '🧂', label: ['das Salz', 'garam'], keys: [['salz'], ['bitte', 'können', 'kannst', 'könnten']], sample: ['Kannst du mir bitte das Salz geben?', 'Bisakah kamu memberiku garam?'] },
        { emoji: '🖊️', label: ['der Kuli', 'pulpen'], keys: [['kuli', 'kugelschreiber', 'stift'], ['bitte', 'können', 'kannst', 'könnten']], sample: ['Kannst du mir bitte einen Kuli geben?', 'Bisakah kamu memberiku pulpen?'] },
      ] as SpeakCard[],
    },
  },
};

export const SECTION_INFO: Record<'hoeren' | 'lesen' | 'schreiben' | 'sprechen', { de: string; id: string; icon: string; minutes: number }> = {
  hoeren: { de: 'Hören', id: 'Mendengar', icon: '🎧', minutes: 20 },
  lesen: { de: 'Lesen', id: 'Membaca', icon: '📖', minutes: 25 },
  schreiben: { de: 'Schreiben', id: 'Menulis', icon: '✍️', minutes: 20 },
  sprechen: { de: 'Sprechen', id: 'Berbicara', icon: '🎤', minutes: 15 },
};

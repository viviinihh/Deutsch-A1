/**
 * Kamus Jerman → Indonesia: kata tugas (artikel, kata ganti, preposisi,
 * kata sambung, kata keterangan), kata kerja bantu, dan ungkapan.
 *
 * Format baris:  kepala = arti; arti lain | bentuk lain
 *   - kata benda:  "das Haus = rumah | Häuser"   (bentuk pertama = jamak, – jika tidak ada)
 *   - kata kerja beraturan diberi tanda *, kata sifat diberi tanda ~ (bentuknya dibuat otomatis)
 *   - kata kerja terpisah:  "einladen = mengundang | lade+ein lädst+ein"
 *   - kepala lebih dari satu kata = frasa
 */
export default `
# ── Artikel ───────────────────────────────────────────────
der = artikel tertentu maskulin (Nominativ); artikel feminin (Dativ/Genitiv)
die = artikel tertentu feminin (Nominativ/Akkusativ); artikel jamak
das = artikel tertentu neutral; itu, ini (Das ist …)
den = artikel tertentu maskulin (Akkusativ); artikel jamak (Dativ)
dem = artikel tertentu maskulin/neutral (Dativ)
des = artikel tertentu maskulin/neutral (Genitiv)
ein = sebuah, seorang, seekor (artikel tak tentu maskulin/neutral); satu
eine = sebuah, seorang (artikel tak tentu feminin); satu
einen = sebuah, seorang (maskulin, Akkusativ)
einem = sebuah, seorang (maskulin/neutral, Dativ)
einer = sebuah, seorang (feminin, Dativ); salah satu
eines = sebuah (Genitiv); salah satu (neutral)
kein = tidak ada, bukan (menyangkal kata benda) | keine keinen keinem keiner keines

# ── Kata ganti orang ──────────────────────────────────────
ich = saya, aku
mich = saya, aku (Akkusativ)
mir = (kepada) saya, aku (Dativ)
du = kamu (akrab)
dich = kamu (Akkusativ)
dir = (kepada) kamu (Dativ)
er = dia (laki-laki); ia (benda maskulin)
ihn = dia, -nya (laki-laki/benda maskulin, Akkusativ)
ihm = (kepada) dia (laki-laki/neutral, Dativ)
sie = dia (perempuan); mereka; ia (benda feminin)
Sie = Anda (sopan)
es = ia, itu (neutral); subjek semu (es gibt, es regnet)
wir = kami, kita
uns = kami, kita (Akkusativ/Dativ)
ihr = kalian
euch = kalian (Akkusativ/Dativ)
ihnen = (kepada) mereka (Dativ)
Ihnen = (kepada) Anda (Dativ, sopan)
man = orang (secara umum); kita
sich = diri (kata ganti refleksif)
jemand = seseorang
niemand = tidak seorang pun
etwas = sesuatu; sedikit
nichts = tidak ada apa-apa
selbst = sendiri

# ── Kata ganti milik ──────────────────────────────────────
mein = -ku, milik saya | meine meinen meinem meiner meines meins
dein = -mu, milik kamu | deine deinen deinem deiner deines deins
sein = -nya (milik dia laki-laki/neutral) | seine seinen seinem seiner seines
ihr = -nya (milik dia perempuan); milik mereka | ihre ihren ihrem ihrer ihres
Ihr = milik Anda (sopan) | Ihre Ihren Ihrem Ihrer Ihres
unser = milik kami, milik kita | unsere unseren unserem unserer unseres
euer = milik kalian | eure euren eurem eurer eures

# ── Penunjuk & jumlah ─────────────────────────────────────
dieser = ini, yang ini | diese diesen diesem dieses dies
jeder = setiap | jede jeden jedem jedes
welcher = yang mana | welche welchen welchem welches
alle = semua | all aller allen
alles = semuanya, segala sesuatu
viel = banyak | viele vielen vieles vieler
mehr = lebih banyak; lagi (nicht mehr = tidak lagi)
meisten = kebanyakan, paling banyak (die meisten)
wenig = sedikit | wenige wenigen weniger
beide = keduanya | beiden beides
manche = beberapa, sebagian | mancher manchen manches
einige = beberapa | einigen einiger
mehrere = beberapa (lebih dari dua)
andere = (yang) lain | anderen anderer anderes anderem
sonst = selain itu; kalau tidak (Sonst noch etwas? = ada lagi?)

# ── Kata tanya ────────────────────────────────────────────
wer = siapa
wen = siapa (Akkusativ)
wem = kepada siapa (Dativ)
wessen = milik siapa
was = apa
wo = di mana
woher = dari mana
wohin = ke mana
wann = kapan
wie = bagaimana; seperti
warum = mengapa
wieso = mengapa
worauf = pada apa; untuk apa
womit = dengan apa
wofür = untuk apa
wie viel = berapa (banyak)
wie viele = berapa banyak
wie alt = berapa umur
wie spät = jam berapa
wie lange = berapa lama
wie oft = seberapa sering

# ── Preposisi ─────────────────────────────────────────────
in = di (dalam); ke (dalam)
an = di (pada, dekat); ke
auf = di atas; pada; dalam bahasa (auf Deutsch)
aus = dari (asal); keluar dari
mit = dengan; bersama; naik (kendaraan)
von = dari; milik; oleh
nach = ke (kota/negara); setelah; menurut; tentang (fragen nach = menanyakan)
zu = ke; terlalu; penanda infinitif
bei = di (tempat/rumah seseorang); pada
für = untuk
ohne = tanpa
um = pada pukul; di sekitar; um … zu = untuk (tujuan)
durch = melalui
gegen = melawan; sekitar (waktu)
über = di atas; tentang; lewat; lebih dari
unter = di bawah; di antara
vor = di depan; sebelum; … yang lalu
hinter = di belakang
neben = di samping
zwischen = di antara
seit = sejak; selama (sampai sekarang)
ab = mulai (dari)
bis = sampai
außer = kecuali
wegen = karena
während = selama; sementara
statt = sebagai ganti, alih-alih
pro = per
gegenüber = di seberang
entlang = sepanjang
am = pada, di (an dem): am Montag, am Bahnhof
im = di dalam (in dem): im Haus, im Mai
ins = ke dalam (in das): ins Kino
zum = ke (zu dem)
zur = ke (zu der)
vom = dari (von dem)
beim = di, saat (bei dem): beim Arzt
ans = ke (an das)
aufs = ke atas (auf das)

# ── Kata sambung ──────────────────────────────────────────
und = dan
oder = atau
aber = tetapi
denn = karena; partikel dalam pertanyaan (Was ist denn los?)
sondern = melainkan
dass = bahwa
weil = karena
wenn = jika; ketika; setiap kali
ob = apakah
als = sebagai; daripada; ketika (lampau)
damit = supaya; dengan itu
also = jadi
deshalb = karena itu
darum = karena itu
dann = lalu, kemudian
danach = setelah itu
sowie = serta

# ── Kata keterangan & partikel ───────────────────────────
nicht = tidak; bukan
auch = juga
noch = masih; lagi
schon = sudah
nur = hanya, cuma
sehr = sangat, sekali
gern = suka (melakukan); dengan senang hati | gerne
ja = ya
nein = tidak, bukan
doch = tentu (membantah pertanyaan negatif); kok; tetapi
bitte = tolong; silakan; kembali (jawaban untuk „danke“)
danke = terima kasih
hier = di sini
da = di situ; ada (hadir); karena
dort = di sana
drüben = di seberang sana
heute = hari ini
morgen = besok
gestern = kemarin
jetzt = sekarang
immer = selalu
oft = sering
manchmal = kadang-kadang
nie = tidak pernah
selten = jarang
meistens = biasanya; sebagian besar
sofort = segera, langsung
bald = segera, sebentar lagi
gleich = sebentar lagi; sama | gleiche gleichen gleicher gleiches
zusammen = bersama
allein = sendiri, sendirian
wieder = lagi; kembali
zurück = kembali
links = (di/ke) kiri
rechts = (di/ke) kanan
geradeaus = lurus
oben = di atas
unten = di bawah
vorne = di depan | vorn
hinten = di belakang
innen = di dalam
außen = di luar
draußen = di luar (rumah)
drinnen = di dalam (ruangan)
so = begitu, seperti itu; sangat
ganz = sangat; seluruh | ganze ganzen ganzer ganzes
fast = hampir
etwa = kira-kira
ungefähr = kira-kira
circa = kira-kira
mal = partikel pelembut (Komm mal!); kali
eigentlich = sebenarnya
vielleicht = mungkin
natürlich = tentu saja; alami
leider = sayangnya
zuerst = pertama-tama
endlich = akhirnya
genau = tepat, persis | genauer genaue genauen genauso
genauso = sama persis, sama saja
sogar = bahkan
besonders = terutama, khususnya
mindestens = paling sedikit, setidaknya
einmal = sekali; suatu kali
zweimal = dua kali
dreimal = tiga kali
täglich = setiap hari
morgens = pada pagi hari
vormittags = pada pagi menjelang siang
mittags = pada siang hari
nachmittags = pada sore hari
abends = pada malam hari
nachts = pada malam hari (larut)
montags = setiap hari Senin
dienstags = setiap hari Selasa
mittwochs = setiap hari Rabu
donnerstags = setiap hari Kamis
freitags = setiap hari Jumat
samstags = setiap hari Sabtu
sonntags = setiap hari Minggu
hinein = ke dalam
herein = masuk (ke sini)
heraus = keluar (ke sini)
hinzu = (di)tambahkan
los = ayo, mulai; lepas (Was ist los? = ada apa?)
weiter = terus, lanjut; lebih jauh | weitere weiteren weiterer weiteres
überall = di mana-mana
bisschen = sedikit (ein bisschen)
eher = lebih cenderung; lebih awal
wohl = mungkin; baik
plus = tambah, plus
dabei = di situ; sambil; dalam hal itu
dafür = untuk itu
dazu = untuk itu; selain itu
dran = giliran (Du bist dran = giliranmu)
drauf = di atasnya
gegenseitig = saling
hintereinander = berturut-turut
auswendig = di luar kepala (hafal)
pünktlich = tepat waktu
zuletzt = terakhir
spät = terlambat; larut

# ── Kata kerja bantu & modal ──────────────────────────────
sein = adalah; berada; ada | bin bist ist sind seid war warst waren wart gewesen sei
haben = punya, memiliki | habe hast hat habt hatte hattest hatten hattet gehabt hab hätte hätten
werden = menjadi; akan | werde wirst wird werdet wurde wurden geworden würde würden
können = bisa, dapat | kann kannst könnt konnte konnten gekonnt könnte könnten
müssen = harus | muss musst müsst musste mussten gemusst
dürfen = boleh | darf darfst dürft durfte durften
sollen = seharusnya; disuruh | soll sollst sollt sollte sollten
wollen = ingin, mau | will willst wollt wollte wollten
mögen = suka | mag magst mögt mochte mochten
möchten = ingin, mau (sopan) | möchte möchtest möchtet
wissen = tahu | weiß weißt wisst wusste wussten gewusst

# ── Ungkapan ──────────────────────────────────────────────
hallo = halo
tschüss = dah, sampai jumpa | tschüs
Guten Morgen = selamat pagi
Guten Tag = selamat siang; halo (formal)
Guten Abend = selamat malam (sapaan)
Gute Nacht = selamat tidur
Auf Wiedersehen = sampai jumpa lagi
Wiedersehen = (Auf Wiedersehen) sampai jumpa
Bis bald = sampai nanti
Bis später = sampai nanti
Bis morgen = sampai besok
Wie geht's = apa kabar
Wie geht es Ihnen = apa kabar (sopan)
geht's = (es geht) — Wie geht's? = apa kabar?
Mir geht es gut = kabar saya baik
gibt es = ada (dalam pertanyaan)
zu Hause = di rumah
nach Hause = pulang (ke rumah)
Herzlich willkommen = selamat datang
willkommen = selamat datang
Entschuldigung = maaf; permisi
Wie bitte = maaf, apa? (minta diulang)
Vielen Dank = terima kasih banyak
Danke schön = terima kasih banyak
Bitte schön = sama-sama; silakan
Gern geschehen = sama-sama
Keine Ahnung = tidak tahu sama sekali
Alles klar = baiklah, oke
Zum Beispiel = misalnya
es gibt = ada, terdapat
Wie viel kostet = berapa harganya
Wie spät ist es = jam berapa sekarang
Wie viel Uhr ist es = jam berapa sekarang
Viel Spaß = selamat bersenang-senang
Viel Glück = semoga beruntung
Gute Besserung = semoga lekas sembuh
Herzlichen Glückwunsch = selamat (ucapan)
Alles Gute = semua yang terbaik, semoga sukses
Mit freundlichen Grüßen = hormat saya
Viele Grüße = salam hangat
Liebe Grüße = salam akrab
Grüß Gott = salam (di Jerman selatan dan Austria)
Moin = halo (di Jerman utara)
Prima = bagus sekali
Super = hebat, keren
Okay = oke
Oh = oh
Hä = hah? (tidak paham)
ein bisschen = sedikit
von Beruf = berprofesi (pekerjaannya)
Was ist los = ada apa
Wie heißt du = siapa namamu
Woher kommst du = kamu berasal dari mana
Kein Problem = tidak masalah
Macht nichts = tidak apa-apa
Schönes Wochenende = selamat berakhir pekan
noch einmal = sekali lagi
am liebsten = paling suka
Sonst noch etwas = ada lagi
nicht mehr = tidak lagi
gar nicht = sama sekali tidak
`;

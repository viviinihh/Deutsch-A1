/**
 * Kamus Indonesia → Jerman: kata tugas, kata ganti, angka, dan ungkapan.
 * Format baris:  kata = arti Jerman; arti lain | bentuk lain
 * Akhiran -nya/-ku/-mu/-lah/-kah/-pun dan kata ulang (buku-buku) dikenali otomatis.
 */
export default `
# ── Kata ganti ───────────────────────────────────────────
saya = ich; mich; mir
aku = ich (akrab)
kamu = du; dich; dir | kau engkau
anda = Sie (sopan)
dia = er; sie (orang ketiga tunggal)
ia = er; sie (orang ketiga tunggal)
kami = wir (tanpa lawan bicara)
kita = wir (termasuk lawan bicara)
kalian = ihr
mereka = sie (jamak)
beliau = er; sie (sopan)
diri = selbst; sich
sendiri = selbst; allein
seseorang = jemand
sesuatu = etwas
semua = alle; alles
setiap = jede(r), jedes
beberapa = einige, mehrere
banyak = viel, viele
sedikit = wenig; ein bisschen
para = (penanda jamak untuk orang: para guru = die Lehrer)
milik = gehören; der Besitz (milik saya = mein)

# ── Penunjuk & kata tanya ────────────────────────────────
ini = dies, das (hier); dieser, diese, dieses
itu = das (dort); jener; der/die/das
sini = hier (di sini)
situ = da (di situ)
sana = dort (di sana)
apa = was
siapa = wer
mana = wo; welche(r) (di mana = wo)
berapa = wie viel; wie viele
kapan = wann
mengapa = warum
kenapa = warum
bagaimana = wie
yang = der/die/das (kata penghubung relatif); welche(r)
di mana = wo
dari mana = woher
ke mana = wohin
jam berapa = wie spät; um wie viel Uhr

# ── Preposisi & kata sambung ─────────────────────────────
di = in; an; auf; bei (tempat)
ke = nach; zu; in (arah)
dari = von; aus
pada = an; in; um (waktu)
kepada = an; zu (orang)
untuk = für; um … zu
dengan = mit
tanpa = ohne
dalam = in; innerhalb
antara = zwischen
sampai = bis; ankommen
sejak = seit
selama = während; lang (zeitlich)
sebelum = vor (waktu); bevor
setelah = nach; nachdem
sesudah = nach; nachdem
tentang = über (topik)
menurut = laut; nach (Meinung)
menuju = in Richtung, nach
oleh = von (oleh siapa = von wem)
seperti = wie
per = pro
dan = und
atau = oder
tetapi = aber | tapi
namun = jedoch
melainkan = sondern
karena = weil; denn
sebab = weil; denn
jika = wenn, falls
kalau = wenn, falls; und (… kalau kamu? = und du?)
agar = damit
supaya = damit
sehingga = sodass
bahwa = dass
apakah = ob; (penanda pertanyaan ya/tidak)
sambil = während, dabei
sedangkan = während, wohingegen
serta = sowie, und
beserta = samt, mit
lalu = dann
kemudian = dann, danach
jadi = also; werden
juga = auch
pun = auch; sogar
saja = nur; einfach
hanya = nur
lagi = wieder; noch
sudah = schon
belum = noch nicht
masih = noch
sedang = gerade (sedang makan = isst gerade)
akan = werden (masa depan); wollen
telah = schon (sudah)
pernah = schon einmal
tidak = nicht; nein | tak
bukan = nicht (untuk kata benda); kein
jangan = nicht! (larangan)
ya = ja
tolong = bitte (permintaan bantuan)
mohon = bitte (formal)
silakan = bitte (Angebot)
kan = nicht wahr?; ja doch
kok = doch; (partikel penegas)
dong = doch (partikel)
sih = denn (partikel)
deh = (partikel penegas)
ayo = los!, komm!
oke = okay
halo = hallo
hai = hi, hallo

# ── Kata keterangan ──────────────────────────────────────
sangat = sehr
sekali = sehr; einmal
amat = sehr
terlalu = zu (terlalu mahal = zu teuer)
cukup = genug; ziemlich
agak = etwas, ziemlich
lebih = mehr; -er (lebih besar = größer)
kurang = weniger; zu wenig
paling = am …-sten (paling besar = am größten)
hampir = fast
sekitar = ungefähr; in der Umgebung
kira-kira = ungefähr
selalu = immer
sering = oft
kadang = manchmal
kadang-kadang = manchmal
jarang = selten
biasanya = normalerweise, meistens
segera = sofort, gleich
langsung = direkt, sofort
sebentar = kurz, einen Moment
dulu = früher; zuerst
nanti = später
sekarang = jetzt
tadi = vorhin
kemarin = gestern
besok = morgen
lusa = übermorgen
hari ini = heute
bersama = zusammen
saling = gegenseitig, einander
pelan-pelan = langsam
cepat = schnell
lambat = langsam
dekat = nah
jauh = weit
atas = oben; über (di atas = auf, über)
bawah = unten; unter (di bawah = unter)
depan = vorne (di depan = vor)
belakang = hinten (di belakang = hinter)
samping = neben; Seite (di samping = neben)
sebelah = neben (di sebelah = neben)
kiri = links
kanan = rechts
lurus = geradeaus
luar = draußen (di luar = außerhalb)
tengah = die Mitte (di tengah = in der Mitte)
mungkin = vielleicht; möglich
tentu = natürlich, sicher
pasti = sicher, bestimmt
sayangnya = leider
akhirnya = endlich, schließlich
misalnya = zum Beispiel
terutama = besonders, vor allem
sebaiknya = am besten, lieber
secara = auf … Weise (secara harfiah = wörtlich)

# ── Angka ────────────────────────────────────────────────
nol = null
satu = eins
dua = zwei
tiga = drei
empat = vier
lima = fünf
enam = sechs
tujuh = sieben
delapan = acht
sembilan = neun
sepuluh = zehn
sebelas = elf
belas = -zehn (dua belas = zwölf, tiga belas = dreizehn)
puluh = -zig (dua puluh = zwanzig)
ratus = -hundert (dua ratus = zweihundert)
ribu = -tausend (dua ribu = zweitausend)
seratus = hundert
seribu = tausend
setengah = halb
separuh = die Hälfte; halb
pertama = erste(r)
kedua = zweite(r)
ketiga = dritte(r)
keempat = vierte(r)
kelima = fünfte(r)
kesepuluh = zehnte(r)
kali = mal (dua kali = zweimal); der Fluss
puluhan = die Zehner

# ── Kata satuan ──────────────────────────────────────────
sebuah = ein(e) (untuk benda)
seorang = ein(e) (untuk orang)
seekor = ein(e) (untuk hewan)
sebutir = ein (Stück) (untuk telur, buah kecil)
butir = Stück (kata satuan: enam butir telur = sechs Eier)
sepotong = ein Stück
segelas = ein Glas
secangkir = eine Tasse
sebotol = eine Flasche
sekaleng = eine Dose
sebungkus = eine Packung
sebatang = ein (Zählwort für lange Dinge: Baum, Stift, Tafel Schokolade)
sekilo = ein Kilo

# ── Ungkapan ─────────────────────────────────────────────
terima kasih = danke
terima kasih banyak = vielen Dank
sama-sama = gern geschehen; bitte
selamat pagi = guten Morgen
selamat siang = guten Tag
selamat sore = guten Tag (sore hari)
selamat malam = guten Abend; gute Nacht
selamat tidur = gute Nacht
selamat datang = herzlich willkommen
selamat jalan = gute Reise
selamat makan = guten Appetit
selamat ulang tahun = alles Gute zum Geburtstag
sampai jumpa = auf Wiedersehen; tschüss
sampai jumpa lagi = auf Wiedersehen
apa kabar = wie geht's?
kabar baik = gut (mir geht's gut)
tidak apa-apa = macht nichts; kein Problem
maaf = Entschuldigung; Verzeihung
permisi = Entschuldigung (bitte durchlassen)
semoga sukses = viel Erfolg
semoga lekas sembuh = gute Besserung
hati-hati = Vorsicht!; pass auf dich auf
`;

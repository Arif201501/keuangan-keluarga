# RISET — Aplikasi Keuangan Keluarga (ATM: Amati, Tiru, Modifikasi)

**Tanggal riset:** 7 Desember 2026
**Tujuan:** riset sedalam mungkin sebagai dasar membangun aplikasi keuangan keluarga yang SIMPEL, smooth, terbaik di kelasnya, mengalahkan aplikasi berbayar, tanpa cacat, tanpa bug.
**Metode:** 4 tim riset paralel. Halaman resmi tiap aplikasi dibuka, listing Play Store/App Store dibaca, review bintang 1 DAN bintang 5 dibaca, artikel perbandingan 2026 dibaca. Angka dicek silang di 2 sumber bila bertentangan. Tidak ada aplikasi yang dibangun, tidak ada kode yang ditulis, tidak ada akun/berlangganan yang dibuat.
**Router:** `superagent-v10/SKILL.md` dibaca. `superagent-v10/AGENTS.md` TIDAK dibaca (perintah eksplisit — file itu memicu security notice).

## Konteks bos (pengguna aplikasi ini)

- Keluarga Indonesia: suami + istri + 1 anak.
- HP Android kelas menengah.
- Tidak punya kartu kredit.
- Butuh yang GRATIS, simpel, Bahasa Indonesia penuh, catat manual, offline-first lebih baik.
- Uang yang diatur di sini MURNI uang rumah tangga: belanja, tagihan, tabungan, uang masuk keluarga, uang keluar keluarga. Bukan urusan lain.
- Contoh dompet yang benar: **Belanja, Tagihan, Tabungan**.

## Prinsip utama (perintah bos)

1. **SIMPEL** — catat transaksi maksimal 2–3 ketukan, angka besar dan gampang dibaca, tidak ada istilah akuntansi, tidak ada fitur yang membingungkan, istri dan bos langsung paham tanpa belajar.
2. **SMOOTH + BAGUS** — buka aplikasi cepat, catat transaksi dalam hitungan detik, animasi/transisi halus, tidak lag di HP Android kelas menengah, tampilan bersih dan gampang dibaca.
3. **TERBAIK DI KELASNYA** — bukan sekadar bagus, tapi yang terbaik.
4. **KALAHKAN APLIKASI BERBAYAR** — di hal yang penting buat keluarga bos, aplikasi ini harus lebih baik daripada YNAB, Monarch, dan kawan-kawan yang berbayar.
5. **JANGAN ADA CACAT SEDIKITPUN** — lebih baik fitur sedikit tapi semuanya jalan sempurna, daripada banyak fitur tapi ada yang cacat.
6. **JANGAN SAMPAI ADA BUG** — fitur sedikit tapi semuanya jalan tanpa bug, lebih baik daripada banyak fitur tapi ada bugnya.

## Standar Terbaik di Dunia (kriteria terukur)

Gabungan semua syarat bos, dijadikan kriteria yang bisa diukur saat aplikasi dites:

| # | Kriteria | Target terukur |
|---|---|---|
| 1 | Catat transaksi | ≤ 3 ketukan (target: 2 ketukan) |
| 2 | Angka utama | Buka aplikasi → langsung angka **sisa uang** hari ini/bulan ini, besar dan jelas |
| 3 | Harga | Gratis penuh — tanpa langganan, tanpa beli sekali bayar untuk fitur inti |
| 4 | Iklan | Tidak ada iklan sama sekali, termasuk pop-up tawaran berbayar |
| 5 | Bahasa | Bahasa Indonesia penuh — semua label, kategori, pesan |
| 6 | Berdua | Bisa dipakai berdua suami-istri, berbagi gratis, sinkron |
| 7 | Offline | Offline-first — bisa dipakai tanpa internet; data tersimpan di HP sendiri |
| 8 | Angka benar | Pemasukan − pengeluaran = sisa uang, persis sampai rupiah |
| 9 | Kecepatan | Buka < 2 detik ke layar utama; tanpa lag di HP Android kelas menengah; ukuran aplikasi ringan |
| 10 | Bahasa sehari-hari | Tanpa istilah akuntansi — kata yang dipakai: Uang Masuk, Uang Keluar, Sisa Uang, Belanja, Tagihan, Tabungan |
| 11 | Tanpa cacat | Tidak ada tombol mati, tidak ada data hilang, tidak ada transaksi dobel |

**Aturan penilaian:** tiap aplikasi yang diteliti di bawah ini dinilai terhadap standar ini — di mana mereka KALAH, di situlah celah yang harus dimenangkan aplikasi kita.

## Perbandingan singkat 12 aplikasi

| Aplikasi | Harga | Rating Play Store | Bahasa Indonesia | Berbagi suami-istri | Offline | Kesederhanaan | Cocok buat bos? |
|---|---|---|---|---|---|---|---|
| Goodbudget | Gratis / Premium $80/thn | 3,2★ (19,2rb; 100 terakhir 2,86★) | ❌ Inggris saja | ⚠️ 1 login bersama | ⚠️ Parsial | Simpel (metode), setup membingungkan | ⚠️ Paling dekat, tapi saldo sedang tidak bisa dipercaya |
| YNAB | $109/thn, tanpa free plan | 4,6★ (25,5rb) | ❌ Inggris saja | ✅ 6 orang, login sendiri | ⚠️ Parsial | ❌ Rumit (2–3 bln belajar) | ❌ Harga + rumit + Inggris |
| Monarch Money | $99,99/thn, tanpa free plan | 4,8★ (26,7rb; 100 terakhir 3,27★) | ❌ Inggris saja | ✅ Partner gratis | ❌ Cloud-first | Setup rumit, harian mudah | ❌ Trial wajib kartu; bos tidak punya kartu |
| Honeydue | Gratis + tip sukarela | 4,2★ (2.852) | ❌ Inggris saja, tanpa IDR | ✅ 2 orang, privasi per akun | ❌ Butuh internet | Simpel | ❌ Inggris, tanpa IDR, seperti ditinggalkan |
| Money Lover | Gratis (1 dompet) / Premium Rp399rb sekali bayar | 4,2★ (202rb) | ✅ | ⚠️ Dompet bisa dibagi, anggaran tidak | ⚠️ Sebagian | Cukup simpel catat harian | ⚠️ Paling dekat kedua, tapi anggaran tidak bisa dibagi |
| Finansialku | Premium Rp350rb/thn | ❌ **Aplikasi ditarik Agt 2023** | ✅ | ❌ Tidak ada | ❌ Web saja | ❌ Rumit | ❌ Tidak bisa dipakai (tidak ada aplikasinya) |
| FamilyJar | Gratis (sempit) / Pro $89,99/thn | Tidak ada data (0 rating) | ✅ (70+ bahasa) | ✅ Gratis, shared+personal | ⚠️ Entri offline tersimpan saat online | Simpel | ❌ Terlalu baru, belum terbukti |
| Spendee | Gratis (1 wallet) / Premium $35,99–44,99/thn | 3,92★ (63rb; 100 terakhir 2,66★) | ✅ | ❌ Bayar (Plus) | ❌ Menggantung tanpa internet | Dulu simpel, kini rumit (v6) | ❌ Sedang rusak (v6), berbagi berbayar |
| Wallet by BudgetBakers | Gratis (3 akun, tanpa iklan) / Lifetime $29,99 | 4,6★ (390rb; 100 terakhir 4,09★) | ✅ (+ Jawa) | ❌ Bayar (Premium) | ⚠️ Entri offline ditahan lokal | Sedang | ⚠️ Gratisnya luas, tapi berbagi berbayar + data di cloud |
| Monefy | Gratis / Premium $59,99/thn | 3,97★ (191rb; 3 bln terakhir 3,6★) | ❌ Tidak ada | ⚠️ File sync Premium, rawan konflik | ✅ Penuh | Sangat simpel (2 ketukan) | ❌ Tanpa Bahasa Indonesia |
| BukuWarung | Gratis (biaya per transaksi transfer) | 4,4★ (93,6rb) | ✅ | ❌ Tanpa multi-user resmi | ⚠️ Sumber bertentangan | Simpel dasar, makin ramai | ❌ Aplikasi pembukuan dagang, bukan keuangan rumah tangga |
| Catatan Keuangan (Chad) | Gratis penuh (IAP $0,49–2,99) | 4,80★ (22,2rb) | ✅ | ❌ Tidak bisa | ✅ | Sangat simpel | ⚠️ Paling simpel, tapi istri tidak bisa ikut mencatat |

**Catatan harga:** kurs ilustratif Rp16.000–17.000/USD. $80 ≈ Rp1,3–1,4 jt/thn; $99,99 ≈ Rp1,6–1,7 jt/thn; $109 ≈ Rp1,7–1,9 jt/thn.

---

## Detail per aplikasi

### 1. Goodbudget — https://goodbudget.com

**Pemilik:** Dayspring Technologies, San Francisco; produk sejak 2009 (dulu bernama EEBA), aplikasi iPhone sejak 2011.

**Angka kunci:** Gratis $0 selamanya (10 amplop regular + 10 amplop annual/goal, 1 akun, 2 perangkat, riwayat 1 tahun). Premium $10/bln atau $80/thn (App Store $9,99/bln atau $79,99/thn). Google Play **3,2★ dari ~19.200 rating** (AppBrain 3,17★ dari 18.466; **100 review terakhir hanya 2,86★**). App Store 4,6★ dari ~13.500–14.000 rating (100 terakhir 2,8★). Unduhan 1 juta+ Play (AppBrain 3,4 juta install). Skor ProdApps **6,2/10** (Fitur 7,0; Desain 5,5; Kemudahan 6,0; Privasi 7,5; Value 6,5; **Performa 4,5 — terendah**). Tanpa iklan di semua paket.

**Fitur inti:**
- Amplop digital: uang dibagi ke amplop per kategori (Belanja, Tagihan, dll.); belanja mengurangi saldo amplop; sisa amplop yang tak terpakai otomatis rollover.
- Tiga jenis amplop: Regular (isi ulang tiap periode), Annual (cicil biaya tahunan — mis. premi Rp600rb/thn → Rp50rb/bln), Goal (tabungan bertarget + tanggal jatuh tempo).
- Catat manual + saran penerima dari riwayat; iPhone menyarankan amplop yang biasa dipakai.
- Split transaction (satu struk dari 2 amplop), transfer antar-amplop, transaksi terjadwal (tagihan rutin + isi amplop otomatis), pelacak utang (sebagian hanya di web).
- Laporan pie chart belanja per amplop + pemasukan vs pengeluaran (laporan lengkap hanya di web).
- Impor file QFX/OFX/CSV hanya lewat web; ekspor CSV lewat web.
- Widget Android; Face ID Lock (iPhone, sejak Okt 2026). Tidak ada: kunci PIN di Android (diminta sejak 2019, belum ada), lampiran foto struk, multi-mata uang, widget iPhone.

**Berbagi keluarga:** satu login rumah tangga dipakai bersama — suami-istri login dengan username + password yang sama di HP masing-masing; bukan akun terpisah per orang. Semua orang punya akses penuh yang sama. Sinkron cloud. Gratis: 2 perangkat; Premium: 5 perangkat.

**Harga:** gratis selamanya tanpa kartu; Premium $10/bln atau $80/thn (amplop & akun tak terbatas, 5 perangkat, riwayat 7 tahun, sinkron bank AS via Plaid, dukungan email). Tidak ada free trial Premium; refund penuh 30 hari pertama; tidak ada opsi beli sekali bayar. Bank sync Premium hanya bank AS.

**Kesederhanaan:** metode SIMPEL — konsep amplop langsung paham tanpa belajar metode (metafora amplop uang tunai yang sudah dikenal); lebih mudah dipelajari daripada YNAB. Tapi setup awal membingungkan: cara mengisi amplop dari gaji, gampang terjadi isi-ganda (duplicate fills), mengubah jumlah amplop di tengah bulan tidak jelas, gaji mingguan/2-mingguan vs tagihan bulanan butuh workaround, banyak tugas dilempar ke website. **Catat 1 transaksi: ~3–4 ketukan** (tombol tambah → nominal → pilih amplop → simpan; penerima disarankan otomatis). Review bintang 5: *"It is also very easy to add transactions, and it only takes me a couple of clicks."* (Maurilio Mota, 31 Okt 2024).

**Smooth:** TIDAK SMOOTH saat ini. Desain kuno: header hijau + list abu-abu-putih polos, huruf kecil kontras rendah, di sebagian HP Android teks menumpuk/menimpa elemen lain; screenshot Play Store masih menampilkan budget dari Oktober 2019. Android tertinggal dari iPhone. Daftar transaksi kadang melompat kembali ke atas saat di-scroll. Sinkron bisa memakan waktu bermenit-menit.

**Cacat & bug (review bintang 1, 2026):** update awal Agustus 2026 merusak backup & sinkron selama berhari-hari (perbaikan 6 Agt iPhone, 7 Agt Android). Sejak itu keluhan berulang:
- **Saldo salah / angka tidak cocok — PALING SERING:** *"Suddenly the displayed budget for each envelope got out of sync and there's no way to fix it."* (Stefano Cruz, 7 Agt 2026, ★1). *"Now it randomly says the wrong totals. The math is completely off, invisible transactions post to envelopes and can't be deleted."* (17 Agt 2026, ★1, pengguna 10 tahun). Selisih kadang ratusan dolar.
- **Transaksi hantu/duplikat:** transaksi muncul di tanggal lampau, tidak bisa dihapus; tagihan terjadwal ter-posting 2x.
- **Data hilang:** amplop hilang setelah update; entri yang belum tersinkron hilang setelah crash + reinstall.
- Transaksi tidak tersimpan; crash/force-close; gagal login / "cannot connect to server" sampai Okt 2026.
- Status Nov 2026: satu reviewer bilang saldo salah "seems fixed now", reviewer lain masih menemukan sinkron Android lambat — belum bisa dinyatakan beres.

**Kelemahan berbayar buat bos:** kepercayaan angka sedang rusak (Agt–Okt 2026) — untuk aplikasi uang, saldo yang salah = cacat fatal. Bahasa Inggris saja. Tidak ada multi-mata uang. Data di server AS (AWS), akun wajib; data dihapus 30 hari setelah permintaan, dari log/backup sampai 12 bulan. Offline hanya parsial. Gratis cuma 1 akun.

**Di mana KALAH dari standar terbaik buat bos:** catat ~3–4 ketukan (hampir lolos) ✅; buka → saldo amplop di home ✅; tanpa iklan ✅; tanpa langganan ✅ (gratis selamanya); Bahasa Indonesia ❌ (Inggris saja); dipakai berdua ⚠️ (1 login bersama, tanpa akun terpisah); data di tangan sendiri ❌ (server AS, akun wajib); angka selalu benar ❌ (**GAGAL sejak Agt 2026**).

**Cocok buat bos?** Paling dekat dari tiga aplikasi global — gratis, manual, tanpa bank sync, konsep amplop intuitif. Tapi saldo sedang tidak bisa dipercaya + Inggris saja + data di server AS + Android tertinggal + setup awal membingungkan.

**Sumber:** goodbudget.com · wealthypot.com/budgeting-apps/goodbudget/ · productivity-apps.com/apps/goodbudget · appbrain.com/app/com.dayspringtech.envelopes · budgetingapps.org/apps/goodbudget · fourmio.com/en/blog/best-budget-apps-comparison-2026/ · aicashbook.app/en/compare/cash-book-vs-goodbudget/review/

---

### 2. YNAB (You Need A Budget) — https://www.ynab.com

**Angka kunci:** TIDAK ADA paket gratis. Trial 34 hari tanpa kartu kredit (daftar lewat web; via App Store 30 hari, via Google Play 34 hari — keduanya memasang langganan di toko, harus batalkan manual). Mahasiswa: 365 hari gratis. Langganan **$14,99/bln atau $109/thn** (≈ $9,08/bln efektif tahunan; bayar bulanan setahun = $179,88). Kalau langganan habis, akses ke budget hilang sampai berlangganan lagi. Google Play **4,6★ dari 25.530 rating**; App Store 4,8★ dari 62.000 rating; 1 juta+ install. Skor ScoredApps 7,3/10 (Fungsi inti 8,5; Kemudahan 6,0; Monetisasi 7,0; Performa 6,5; Privasi 7,5). Ukuran Android 58,51 MB, butuh Android 11+, versi 26.44.0, update 18 Nov 2026.

**Fitur inti:**
- Zero-based budgeting + 4 aturan (metode adalah produknya): (1) Beri setiap rupiah tugas — semua uang yang sudah ada dibagi ke kategori sampai "Ready to Assign" = 0; (2) Hadapi pengeluaran sejati — biaya besar tak rutin dicicil bulanan; (3) Roll with the punches — kalau over-budget, pindahkan uang dari kategori lain; (4) Age your money — target belanja dengan uang yang sudah berumur ≥30 hari.
- Ready to Assign sebagai angka sentral; tiap kategori menampilkan sisa "Available"; target per kategori; Auto-Assign / Add Half / Undo.
- Loan planner (simulator pelunasan utang); laporan belanja + net worth; Card Mode (geser untuk review transaksi baru, Sep 2026); Plan Reset (Sep 2026).
- Impor bank via Plaid + MX (bank tertentu di AS, Kanada, Inggris, dan negara UE tertentu saja), refresh 1–2x/hari, transaksi bisa muncul sampai 3 hari setelah belanja. Impor file CSV/OFX/QFX/QIF hanya di web/iPad — TIDAK BISA di HP Android/iPhone.
- App Lock (sidik jari/Face ID/PIN, grace 5 menit; Android juga memblokir screenshot). Tanpa iklan. Satu mata uang per budget.

**Berbagi keluarga:** YNAB Together — 1 langganan untuk sampai 6 orang, masing-masing login sendiri, bisa berbagi budget yang sama atau punya budget terpisah. Model berbagi paling rapi dari semua aplikasi yang diteliti.

**Kesederhanaan:** RUMIT — paling curam dari semua yang diteliti. *"Most users report it takes two to three months before YNAB clicks"* (OverEngineeredFi); *"The first month is hard… did not fully click until their second or third month"* (GetFinny); komunitas punya istilah khusus untuk momen paham: *"getting it"*. Setup awal 30–60 menit + cek harian beberapa menit di minggu-minggu pertama. Sumber kebingungan utama: logika kartu kredit (uang belanja kartu otomatis dipindah ke kategori "Credit Card Payment"), penanganan overspending, dan refund. Butuh workshop gratis + komunitas Reddit r/ynab 300rb+ anggota karena memang diperlukan. **Catat 1 transaksi:** secara desain cepat, TAPI 18 dari 61 review rendah Play terbaru mengeluh redesign membuat tugas butuh lebih banyak ketukan. File import & ekspor & ubah billing tidak bisa dari HP (harus web).

**Smooth:** aplikasi umumnya halus dan modern, tapi redesign berulang adalah keluhan top 2026: *"They dumbed it down… continually making changes to the way the app interacts with us"* (★3); *"new mobile UI is a disaster… developers keep breaking things that weren't broken"* (★2). Tidak ada laporan lag berat di HP kelas menengah secara spesifik — masalahnya perubahan UI, bukan kecepatan. Sinkron bank lambat by design (refresh 1–2x/hari).

**Cacat & bug (review bintang 1–2 + analisis Reddit):**
- **Koneksi bank putus berulang — keluhan teknis #1:** 10 dari 61 review rendah terbaru soal gagal sinkron/reconnect berulang.
- **Transaksi duplikat — kronis:** 22 pengguna melapor; *"I've been dealing with duplicate transactions in YNAB for months (actually, years)… Cleaning duplicates manually is becoming a full-time job."* (r/ynab, 18 Nov 2025).
- **Saldo kategori rusak oleh refund/kredit:** 21 pengguna — refund mengacaukan saldo kategori tanpa penjelasan; saldo hantu kartu kredit, status warna hijau/kuning menyesatkan.
- **Bug impor otomatis:** transaksi impor diubah otomatis jadi "Transfer" (nama penerima asli hilang, tidak bisa diklik, harus ketik manual).
- **Paywall = kritik #1 keseluruhan:** 108 dari 157 review rendah soal paywall (*"Requires you to [pay] before the spending totals even vaguely resemble…"*, *"undisclosed monthly paid app. scummy"*, *"this app is so expensive and the bank synching is terrible"*).
- Batalkan langganan tidak jalan (beberapa review Nov 2026); onboarding disebut "toxic dark patterns"; tidak ada opsi 2-mingguan untuk yang gajian 2x sebulan. Model kalender bulanan kaku untuk penghasilan tak tetap.

**Kelemahan berbayar buat bos:** harga paling mahal ($109/thn ≈ Rp1,7–1,9 jt/thn), TANPA paket gratis. Bahasa Inggris saja (seluruh metode + workshop + komunitas berbahasa Inggris). Bank sync tidak jalan di Indonesia (hanya AS/Kanada/UK/UE) — fitur utama yang dibayar jadi tidak berguna; impor file pun tidak bisa dari HP Android (harus web/iPad). Terlalu rumit: butuh 2–3 bulan belajar; logika kartu kredit tidak relevan sama sekali buat bos (tidak punya kartu kredit); mengharuskan cek beberapa kali seminggu. Data di cloud AS (Heroku/AWS), akun wajib; ekspor CSV hanya via web dan tidak menyertakan target + catatan kategori. Kalau berhenti bayar, data terkunci.

**Di mana KALAH dari standar terbaik buat bos:** catat ⚠️ (desainnya cepat, tapi redesign 2026 menambah ketukan); buka → angka sisa uang ✅ (Ready to Assign + sisa kategori); tanpa iklan ✅; tanpa langganan ❌ (**GAGAL — $109/thn, tanpa free plan, akses hilang kalau berhenti bayar**); Bahasa Indonesia ❌ (Inggris saja); dipakai berdua ✅ (terbaik, 6 orang, login masing-masing); data di tangan sendiri ❌ (cloud AS, terkunci langganan); simpel, langsung paham ❌ (**GAGAL — 2–3 bulan belajar**).

**Cocok buat bos?** Tidak. Hampir semuanya tidak cocok: harga tahunan tanpa paket gratis, Inggris saja, kurva belajar 2–3 bulan, bank sync mati di Indonesia, logika kartu kredit yang tidak relevan, model bulanan yang kaku untuk penghasilan tak tetap.

**Yang bisa ditiru:** angka Ready to Assign, target cicilan bulanan, dan alur "kategori minus → pindah dari kategori lain".

**Sumber:** ynab.com · wealthypot.com/budgeting-apps/ynab/ · scoredapps.com/apps/ynab/ · overengineeredfi.com/ynab-review/ · getfinny.app/blog/ynab-review-2026 · moneymindedme.com/blog/ynab-learning-curve · usernebula.com/report/ynab-case-study · personalfinanceapps.guide/apps/ynab/reviews/

---

### 3. Monarch Money — https://www.monarchmoney.com

**Pemilik:** Monarch Money, Inc., didirikan 2018 oleh Val Agostino (eks tim produk Mint) dkk. Penerus Mint yang paling populer setelah Mint ditutup Intuit.

**Angka kunci:** TIDAK ADA paket gratis. Trial 7 hari, WAJIB isi metode pembayaran di muka, otomatis berubah jadi berbayar kalau tidak dibatalkan. Harus mulai trial dulu sebelum bisa melihat dashboard. Core **$14,99/bln atau $99,99/thn** (≈ $8,33/bln). Diskon tahun pertama 30–50% via kode (WELCOME 30%; SMARTMONEY/MONARCHVIP ~$49,99 thn pertama). Plus (baru 20–21 Apr 2026) **$199,99/thn, hanya tahunan** — perkiraan pensiun + what-if, tracking dagang (P&L, sewa), ekspor pajak, analisis investasi lanjutan, pembuatan surat wasiat. Google Play **4,8★ dari ~26.100–26.700 rating** (AppBrain 4,75★ dari 26.704); App Store 4,9★ dari ~115.000–116.000 rating; Trustpilot **2,0/5 dari 33 review** (18 bintang 1). **PERINGATAN: 100 review terakhir anjlok — Play 3,27★ (re-test Nov 2026: 3,14★), App Store 3,61★.** Rating lifetime menutupi penurunan kualitas terbaru. Unduhan 1 juta+ Play. Skor ProdApps **7,6/10** (Fitur 9,0 — tertinggi; Desain 8,0; Kemudahan 7,5; Privasi 8,0; Value 7,0; Performa 6,0). Ukuran Android 86,3 MB (terbesar dari ketiganya), update terakhir 2 Des 2026.

**Fitur inti:**
- Agregator total: semua akun dalam satu dashboard — hubungkan rekening, kartu kredit, pinjaman, broker/investasi, pensiun; 13.000+ institusi via Plaid, MX, Finicity; plus Coinbase, Apple Card, nilai rumah dari Zillow. Net worth + grafik investasi + diversifikasi.
- Dua gaya budget: Category (tiap kategori punya batas) atau Flex (belanja dibagi fixed / non-monthly / flexible; cukup awasi SATU angka flexible yang rollover). Monarch bisa menyusun draf budget dari histori belanja.
- Kategorisasi otomatis + Rules (ganti nama merchant, ubah kategori, tambah tag, split otomatis) + antrean review untuk transaksi baru.
- Tagihan berulang & langganan: deteksi otomatis, kalender/list, saldo statement + minimum payment kartu kredit, pengingat jatuh tempo.
- Goals (tabungan + pelunasan utang, dengan angsuran bulanan yang disarankan), laporan kustom (termasuk Sankey flow), AI Assistant, scan struk (itemize + cocokkan ke transaksi).
- Manual accounts untuk yang tidak bisa sinkron. Tanpa iklan, tanpa upsell produk keuangan.

**Berbagi keluarga:** partner bergabung GRATIS (tanpa biaya tambahan), login masing-masing, satu tampilan rumah tangga bersama; Shared Views (Okt 2025): tandai akun/transaksi sebagai milikku/milikmu/milik kita. Penasihat keuangan bisa diberi akses read-only. TAPI ada bug undangan partner di review terbaru: undangan ke partner yang belum punya akun tidak sampai / partner mentok di layar trial; partner yang sudah terlanjur punya langganan sendiri tidak bisa begitu saja bergabung ke household.

**Kesederhanaan:** setup RUMIT, pemakaian harian MUDAH. Sebelum melihat dashboard: mulai trial → hubungkan akun satu per satu (bank dengan 2FA bisa makan beberapa menit tiap akun) → periksa kategori → tulis rules → pilih gaya budget. *"Plan on a few weeks of fine-tuning before Monarch runs mostly on its own."* Interaksi budget–rollover–goal tidak intuitif; rules berjalan atas-ke-bawah tanpa urutan prioritas yang terlihat dan tidak bisa diurutkan ulang. Tidak ada metode yang harus dipelajari (tidak seperti YNAB) — nilai plus: Monarch "tracks first". **Catat 1 transaksi manual:** bukan alur utama — aplikasi dirancang agar transaksi masuk otomatis; entri manual ada tapi bukan yang diutamakan, dan sebagian tugas (batal langganan, hapus akun) hanya bisa lewat browser.

**Smooth:** musim panas 2026: LAMBAT. *"On iPhone and Android alike, a tap could take seconds to register, and tapping again opened the same screen several times over."* Oktober 2026 membaik: update yang merusak tombol refresh Android diperbaiki 3 hari kemudian; freeze Rapid Review diperbaiki. Kelambatan sudah hilang dari review Android terbaru, tapi satu reviewer November 2026: scan struk + pencocokan berhenti bekerja setelah update terakhir. Detail Android: navigation bar sistem bisa menutupi tombol di bawah sebagian layar. Aplikasi 86,3 MB — paling berat untuk HP kelas menengah.

**Cacat & bug (review bintang 1–2 + Trustpilot + BBB):**
- **Koneksi bank putus — keluhan #1, PALING SERING:** *"Mine would lose connection multiple times per day… it wasn't worth the effort."* Bank besar ikut kena: Chase, Citi, Capital One, bank Kanada, Fidelity, Schwab, Wealthsimple. Bisa rusak berminggu-minggu sampai berbulan-bulan; perbaikan kadang berarti hapus + tambah ulang akun dari nol.
- **Transaksi duplikat & hilang:** ganti kartu / bank ganti sistem / pending charge → transaksi masuk 2x; transaksi datang terlambat berhari-hari atau tidak datang sama sekali; Monarch tidak selalu memperingatkan kalau akun berhenti sinkron.
- **Histori hilang:** saat satu-satunya perbaikan adalah hapus + tambah ulang akun, riwayat saldo + edit manual ikut hilang.
- **Kategorisasi salah:** gaji dikategorikan sebagai pembelian, es krim dikategorikan sebagai kedai kopi; deteksi tagihan yang jumlahnya berubah tiap bulan lemah.
- **Paywall = kritik terbanyak di review terbaru:** 106 dari 142 sebutan soal paywall bernada negatif (*"It's crazy that I pay for this, and it can't sync with Toyota or Fidelity credit cards, yet Mint handled those and it was free."* — Joshua Reed, 30 Nov 2026, ★1).
- **Trial & tagihan:** keluhan BBB terbaru (10 Sep 2026): trial tidak bisa dibatalkan dari aplikasi sebelum ketagih. Trustpilot: 15 dari 16 review yang menyebut koneksi/data salah berbintang rendah; 15 keluhan soal dukungan.
- **Dukungan lambat:** chatbot AI dulu, tiket soal koneksi rusak bisa makan waktu berhari-hari dan berakhir dengan saran "catat manual saja".
- Fitur dicabut: Bill Split beta dihentikan; konektor MCP dimatikan akhir Agt 2026.

**Kelemahan berbayar buat bos:** TIDAK ADA paket gratis; trial 7 hari WAJIB kartu pembayaran — bos tidak punya kartu kredit, jadi kemungkinan besar tidak bisa melewati gerbang trial sama sekali. Ini penghalang paling keras dari semua aplikasi yang diteliti. Dibangun di atas bank sync yang tidak jalan di Indonesia (13.000+ institusi AS/Kanada; bank Indonesia tidak ada). Seluruh nilai $99,99/thn = otomasi yang tidak berfungsi buat bos; yang tersisa hanyalah entri manual di aplikasi termahal. Bahasa Inggris saja. Tidak ada mode offline — arsitektur cloud-first, butuh koneksi terus. Fitur tidak kepakai: pelacak investasi, net worth, nilai rumah Zillow, equity compensation, perkiraan pensiun (Plus $199,99), P&L dagang (Plus) — semuanya untuk profil keuangan AS kelas menengah-atas. Data finansial lengkap (termasuk tanggal lahir — dikeluhkan reviewer) disimpan di server AS; SOC 2 + enkripsi + 2FA memang ada, tapi data tetap bukan di tangan sendiri. Trial 7 hari terlalu pendek untuk menilai satu bulan budget penuh.

**Di mana KALAH dari standar terbaik buat bos:** catat ⚠️ (bukan alur utama — otomatis dulu, manual sekunder); buka → angka sisa uang ✅ (Flex budget = satu angka; dashboard lengkap); tanpa iklan ✅; tanpa langganan ❌ (**GAGAL TOTAL — tanpa free plan, trial butuh kartu**); Bahasa Indonesia ❌ (Inggris saja); dipakai berdua ✅ (partner gratis, login sendiri); data di tangan sendiri ❌ (cloud AS, butuh koneksi terus); offline-first ❌ (**GAGAL — cloud-first**); simpel ⚠️ (setup berminggu-minggu fine-tuning).

**Cocok buat bos?** Tidak. Hampir semuanya tidak cocok: tanpa paket gratis + trial butuh kartu, bank sync mati di Indonesia, tanpa offline, Inggris saja, dan harga membayar fitur investasi/AS yang tidak terpakai.

**Yang bisa ditiru:** Flex budget (satu angka), review queue harian, widget home screen, scan struk, dan household flags (tandai transaksi untuk ditinjau pasangan).

**Sumber:** monarchmoney.com · productivity-apps.com/apps/monarch-money · wonderful.money/monarch-money-review · checkthat.ai/brands/monarch/reviews · appbrain.com/app/monarch-budget-and-track-money/com.monarchmoney.mobile · conversiongems.com/tools/monarch-money · usetweed.com/blog/monarch-money-review/ · freebudget.org/blog/is-monarch-money-free/

---

### 4. Honeydue — https://www.honeydue.com

**Angka kunci:** GRATIS — semua fitur, tanpa paywall, tanpa tier berbayar. Satu-satunya pembayaran adalah tip sukarela US$1–$10/bulan (di App Store: US$0,99–$9,99; ada 10 in-app purchase tip mulai $0,99/bln). Google Play **4,2★ dari 2.852 rating** (tepatnya 4,2395). App Store 4,5★ dari ~10.330 rating. Unduhan Android 100.000+. Ukuran iOS 116,2 MB, v2.84 (1 Okt 2026). Update Android terakhir 18 Juni 2026 ("bug fixes for bank account linking"). Update iOS terakhir 1 Okt 2026, v2.84 ("stability fixes, fewer crashes"). Bahasa: Inggris, Prancis, Hindi, Spanyol — TIDAK ada Bahasa Indonesia. Mata uang tampil hanya USD, CAD, GBP, EUR (konversi otomatis) — tidak ada IDR.

**Fitur inti:**
- Link rekening bank/kartu/pinjaman/investasi lewat Plaid (klaim situs: 20.000+ institusi di 5 negara; listing Play Store bilang 5.000+ bank — angka bertentangan, keduanya dicatat sebagai klaim marketing).
- Akun manual untuk uang tunai / rekening yang tidak mau di-link.
- Batas belanja bulanan per kategori + notifikasi di 75% dan saat lewat batas; kategori custom; kategorisasi otomatis.
- Pengingat tagihan untuk kedua pasangan.
- Chat di dalam aplikasi + komentar & emoji pada transaksi/tagihan tertentu.
- Bagi-bagi pengeluaran + "square up" saldo — tapi menurut NerdWallet, ini lebih berupa pengingat bayar, bukan buku penyelesaian utang penuh.
- Keamanan: enkripsi 256-bit, MFA, passcode/TouchID. Login bank disimpan di Plaid, bukan di Honeydue.
- Tidak ada: versi web/desktop (HP saja), pelacakan investasi, dashboard net worth (pinjaman sengaja TIDAK dikurangi dari net worth — saldo terlihat lebih besar dari aslinya), rollover/sinking fund, metode zero-based budgeting.
- **Tapi ada iklan:** Google Play mencantumkan "contains ads"; privacy policy menyebut iklan berbasis minat + berbagi data ter-agregasi/de-identifikasi dengan pengiklan. App Store justru mencatat "no ads" — bertentangan antar toko; yang pasti: modelnya iklan + tip. Kebijakan privasi terakhir diperbarui 20 Maret 2020 (sudah 6+ tahun tidak diperbarui).

**Berbagi keluarga:** tepat 2 orang (pasangan) saja, bukan keluarga besar. Satu undang pasangan via email/SMS. Per akun, pemilik memilih 3 level: (a) saldo + transaksi, (b) saldo saja, (c) tidak dibagikan sama sekali. Satu transaksi tunggal juga bisa disembunyikan. Sinkronisasi: data bank di-refresh "beberapa kali sehari"; transaksi bisa telat 1–2 hari. Tidak ada klaim real-time instan untuk catat manual.

**Kesederhanaan:** SIMPEL. Metode: batas belanja bulanan per kategori — langsung paham, tidak perlu belajar metode (beda dengan YNAB zero-based). Setup singkat: daftar → undang pasangan → link akun / tambah akun manual. **Ketukan catat 1 transaksi manual: TIDAK ada angka resmi dari sumber mana pun.** Catat manual adalah jalur kedua di aplikasi ini (jalur utama = bank sync otomatis). Perkiraan dari alurnya (Balance → akun manual → tambah transaksi → jumlah + kategori): ~4–6 ketukan — ditandai sebagai perkiraan, bukan fakta terverifikasi. Kelemahan: tidak ada widget home-screen yang terdokumentasi; tidak ada "sisa uang hari ini" di layar utama — yang ditampilkan adalah saldo akun + batas kategori.

**Smooth:** iOS v2.84 (Okt 2026) mencatat "fewer crashes" — mengindikasikan crash sempat jadi masalah. Android terakhir update Juni 2026, hanya perbaikan link bank. Tidak ada review yang memuji kecepatan di HP menengah; yang ada justru keluhan sinkronisasi lambat/gagal dan data basi. Aplikasi 116 MB (iOS) — cukup besar. Butuh internet: tidak ada mode offline penuh; tanpa koneksi, sinkron bank dan tampilan bersama terganggu.

**Cacat & bug (review):**
1. **Sinkronisasi bank rusak (paling sering, berulang di review 2026):** transaksi muncul satu hari lalu hilang hari berikutnya; akun tertentu tidak pernah sinkron; sinkron manual tidak jalan; bank minta login ulang tiap beberapa minggu; re-link menghapus hasil kategorisasi. Review bintang 1 (Play Store, 2 Okt 2026, Sarah Alli-Sahadeo): *"The syncing is incorrect (transactions will appear one day and disappear another day)… When you try to manually sync it doesn't work."*
2. **Support tidak menjawab:** email support berkali-kali selama berminggu-minggu tanpa balasan, termasuk untuk hapus akun. Review 12 Nov 2026 (Abraham Asfaw): *"App No Longer Receiving Support… they do not tend to the support email anymore… haven't been able to update my account in months."* Satu review bintang 1 berjudul "Abandoned."
3. **Aplikasi seperti ditinggalkan:** kartu debit bersama (Joint Banking) dihentikan 2023; diakuisisi Mission Lane 2021, dilepas ke Moneydue, Inc. 2024; sempat hilang dari Google Play 2024; update kini ~2x setahun, hanya perbaikan, bukan fitur baru. Review bintang 5 (20 Okt 2026) juga mencatat kekurangan: kategori anggaran tidak bisa diurutkan/dirapikan setelah dibuat.

**Kelemahan buat bos:** Bahasa Inggris saja (tanpa Bahasa Indonesia) — istri/suami harus paham Inggris. Tanpa IDR — semua angka tampil dalam USD/CAD/GBP/EUR. Bank sync Plaid praktis tidak jalan untuk bank Indonesia (Plaid melayani institusi AS + 5 negara; BCA/BRI/DANA/GoPay tidak didukung) — fitur intinya mati di Indonesia; yang tersisa hanya catat manual, yang justru bukan kekuatan aplikasi ini. Ada iklan + data dipakai untuk iklan bertarget. Aplikasi ini seperti ditinggalkan pembuatnya (update jarang, support mati) — risiko data/aplikasi mati mendadak.

**Di mana KALAH dari standar terbaik buat bos:** catat ≤3 ketukan ❌ (tidak terdokumentasi; manual bukan jalur utama, ~4–6 ketukan perkiraan); buka langsung ke angka sisa uang ❌ (buka ke saldo akun + batas kategori, bukan "sisa uang hari ini"); tanpa iklan ❌ (ada iklan + iklan bertarget); tanpa langganan ✅ (gratis penuh, tip sukarela saja); Bahasa Indonesia ❌ (Inggris saja, tanpa IDR); bisa dipakai berdua ✅ (terbaik di kelasnya — 2 orang, privasi per akun); data di tangan sendiri ❌ (data di server AS + Plaid; privacy policy 2020, data agregat dibagikan ke pengiklan).

**Cocok buat bos?** Tidak. Hampir semuanya tidak cocok: bahasa Inggris tanpa IDR, bank sync tidak jalan di bank Indonesia, butuh internet, ada iklan, aplikasi ini seperti ditinggalkan pembuatnya.

**Yang bisa ditiru:** pola privasi per akun + chat menempel di transaksi + alert 75% batas kategori + layar Balances (semua saldo dalam satu tempat).

**Sumber:** honeydue.com · play.google.com/store/apps/details?id=com.honeydue.honeydue · appbrain.com/appstore/honeydue-couples-finance/ios-1157633945 · fincomparelab.com/reviews/honeydue-review/ · wealthypot.com/budgeting-apps/honeydue/ · moneycrashers.com/honeydue-review/ · apps.apple.com/us/app/honeydue-couples-finance/id1157633945 · vocash.app/compare/vocash-vs-honeydue/

---

### 5. Money Lover — https://moneylover.me

**Pemilik:** Finsify, sejak Feb 2011; Best Android App 2017; Editor's Choice sejak 2016.

**Angka kunci:** Google Play **4,2★ dari 202.284 rating** (AppBrain 22 Nov 2026; Play Store langsung 4,217 dari 208.369 rating). App Store AS 4,6★; Vietnam 4,7★. Unduhan 5 juta+ (Play Store); 8,9 juta install terlacak AppBrain; klaim resmi "10 juta+ pengguna". Ukuran APK 77,9 MB; Android 8.1+. Versi terakhir **8.96.0.199, 22 Nov 2026** (update ~tiap 1–2 minggu: 8.95 tgl 16 Nov, 8.94 tgl 9 Nov, 8.93 tgl 27 Okt). Bahasa: 29 bahasa termasuk Bahasa Indonesia. Peringkat #102 Top Free Finance Indonesia. Distribusi bintang (AppBrain): 130rb★5, 36rb★4, 3rb★3, 3,7rb★2, 27rb★1 — artinya ~13% memberi bintang 1, tinggi untuk aplikasi sebesar ini.

**Fitur inti:**
- Model dompet: uang dipisah per dompet — tunai, bank, tabungan, kartu kredit, keluarga, kerja, tabungan tujuan. 4 jenis dompet: basic, goal (target tabungan), linked (bank), credit card.
- Catat pemasukan/pengeluaran per kategori (grid ikon), anggaran per kategori + notifikasi saat mendekati/lewat batas, laporan (saldo awal/akhir, pemasukan bersih, tren vs rata-rata 3 bulan), grafik pie/bar.
- Tagihan & transaksi berulang + pengingat jatuh tempo; utang & pinjaman; rencana menabung; mode travel multi-mata uang.
- Widget home-screen untuk catat langsung dari beranda; kalkulator built-in; PIN/sidik jari; export CSV/Google Sheets (Premium); foto/nota, lokasi, kontak, pengingat per transaksi.
- Entri cepat baru: ketik kalimat ("buy textbooks $45") → AI isi transaksi; foto struk → AI isi; v8.93.0 (Okt 2026) tambah catat dari notifikasi pembayaran; "Add from Screen" via Shortcuts.
- Bank sync (Linked Wallet): refresh tiap 6–8 jam, read-only, enkripsi RSA-2048; bank didukung termasuk Indonesia, Vietnam, Thailand, Malaysia, Filipina, Singapura, Hong Kong (menurut App Store).
- Platform: Android, iOS, web, Windows, Apple Watch.

**Berbagi keluarga:** shared wallet — pemilik undang anggota via email akun Money Lover → anggota terima di tab Account → "Awaiting shared wallet" → terima. Bisa 2 orang atau lebih. Hanya pemilik yang bisa tambah/edit/hapus grup, hapus dompet, keluarkan anggota; anggota bisa keluar kapan saja. **Batasan penting (resmi): (1) dompet bersama TIDAK masuk ke total saldo anggota** (tidak bisa diubah); **(2) anggaran TIDAK bisa dibagikan** — tiap anggota punya anggaran sendiri. Artinya suami-istri lihat transaksi bersama, tapi "sisa uang bersama" dan "anggaran bersama" tidak menyatu. Sinkronisasi antar perangkat via cloud; tidak ada klaim real-time detik-detik.

**Harga — paling berlapis, angka berbeda antar sumber (dicatat semua + diverifikasi silang):**
- Gratis: download gratis, ada iklan, hanya 1 dompet (tunai). Anggaran dasar + laporan dasar tetap bisa.
- Premium (sekali bayar, seumur hidup): US$19,99 di App Store AS (ada diskon upgrade $9,99); di App Store Indonesia: Rp399.000 lifetime, Rp199.000 (Premium Upgrade Discount #3). Membuka: dompet tanpa batas, anggaran per kategori detail, transaksi/tagihan/utang berulang, export CSV/Google Sheets, laporan total dompet, tanpa iklan. Linked Wallet TIDAK termasuk.
- Linked Wallet (langganan terpisah, bulanan): US$2,49/bulan (ada varian $2,99/bulan di App Store AS); di Indonesia: Rp39.000–Rp45.000/bulan. Trial gratis 7 hari.
- Biaya tersembunyi yang dilaporkan pengguna: paket ikon bank (mis. "Icon Pack: Banks in Indonesia Rp39.000") dijual terpisah — pengguna protes "bayar Premium tapi ikon saja masih bayar".
- Peringatan harga: review 2026 melaporkan aplikasi bergerak ke arah langganan dan sebagian pembeli lifetime diminta bayar lagi — harga wajib cek ulang di toko saat beli. Sumber lain menyebut Premium $4,99/bln atau $34,99/thn — bertentangan dengan harga lifetime $19,99; kemungkinan perbedaan wilayah/varian langganan baru. Angka paling terverifikasi (App Store AS + ID, Nov 2026): lifetime $19,99 / Rp399rb.

**Kesederhanaan:** cukup simpel untuk catat harian, rumit kalau semua fitur dipakai. Metode: tidak perlu belajar metode apa pun (bukan zero-based, bukan envelope) — buka, pilih dompet, jumlah, kategori, simpan. Langsung paham. **Ketukan catat 1 transaksi: ~3–4 ketukan** (buka → + → jumlah → kategori → simpan; widget memangkas 1 langkah). Angka "2 langkah" dari JikeFan (jumlah + kategori) + pengukuran ~8–10 detik/entri dari AIMoneyVault — konsisten. Yang bikin rumit: banyak dompet, banyak kategori/subkategori, anggaran per dompet (tidak bisa 1 anggaran untuk semua dompet — keluhan Slant), transfer antar dompet, dan fitur AI/scan/notifikasi yang menumpuk. Pengguna baru: *"really hard to use at first with category"* (review Play Store).

**Smooth:** update sangat aktif (~tiap 1–2 minggu sepanjang Nov 2026) — kebalikan Honeydue; bug diperbaiki cepat (satu review: *"That glitch fixed"*). Ukuran 77,9 MB, butuh Android 8.1+ — masih ringan untuk HP menengah. Tidak ada keluhan lag massal; keluhan performa spesifik: memilih kategori lambat, sinkronisasi macet, crash berulang pada sebagian perangkat. Offline: sebagian (partial). Catat manual bisa offline, tapi sinkronisasi cloud + dompet bersama butuh internet; tidak ada klaim offline-first penuh.

**Cacat & bug (review):**
1. Saldo beda antar perangkat / sinkron gagal / tombol sync mati.
2. Tagihan berulang tercatat ganda (sampai 5x).
3. Crash / tidak bisa dibuka; data hilang setelah update/reinstall (karena tidak tersinkron). *"After this update I lost about 4 years of data"*; *"keeps crashing and won't open… uninstalled and reinstalled (lost all my finance info as it didn't sync)… worked for about a week and is crashing again."*
4. Transfer antar dompet tidak tersimpan. *"transfer of money from one wallet to another does not happen after adding the details and clicking on save!"* (Nov 2026, Noor Peerzada).
5. Premium dibayar tapi tidak aktif. *"purchased Money Lover Plus… payment completed… subscription was not activated, account continues to display Free plan."*
6. Kurs live diterapkan ke transaksi lama sehingga total berubah tiap hari.
7. Iklan di versi gratis (banner bawah).
- Pujian bintang 5: *"BEST expense tracking app I've tried… 7 years, still the best"* (Denis Nikolov, Agu 2026); *"using it for the last 6 years… cannot think of a better app"* (Jul 2026). Testimoni resmi: *"My husband and I use it to track all our expenses and income"* (moneylover.me).
- **Insiden keamanan (terverifikasi, sudah diperbaiki):** 7 Feb 2023, Trustwave SpiderLabs (TWSL2023-003): pengguna login mana pun bisa melihat email, nama dompet, dan transaksi dompet bersama orang lain lewat WebSocket di antarmuka web. Diperbaiki per 27 Jan 2023. Finsify tidak mengeluarkan pernyataan publik.

**Kelemahan buat bos:** gratis = 1 dompet saja. Bos butuh minimal 3 dompet (Belanja, Tagihan, Tabungan) → wajib Premium Rp399.000 sekali bayar. Itu bukan langganan bulanan — ini nilai plus — tapi tetap biaya di muka yang besar untuk keluarga tanpa kartu kredit (bayar via Play Store dengan GoPay/DANA/pulsa memang memungkinkan, tapi tetap Rp399rb). **Anggaran tidak bisa dibagikan di dompet bersama** — suami-istri tidak bisa punya 1 anggaran keluarga yang sama; ini cacat fatal untuk standar bos. **Dompet bersama tidak masuk total saldo anggota** — angka "sisa uang keluarga" tidak pernah menyatu. Linked Wallet (bank sync) langganan terpisah Rp39–45rb/bulan — mahal dan belum tentu stabil untuk bank Indonesia (refresh 6–8 jam, keluhan re-auth). Data di server Finsify (Vietnam) + Google/Amazon; riwayat insiden kebocoran dompet bersama 2023. Iklan di versi gratis, di aplikasi yang menampilkan data keuangan keluarga.

**Di mana KALAH dari standar terbaik buat bos:** catat ≤3 ketukan ✅/⚠️ (hampir lolos: 2 langkah inti jumlah + kategori, ~8–10 detik; tapi buka dompet + simpan = 3–4 ketukan); buka langsung ke angka sisa uang ⚠️ (ada Daily Balance + saldo dompet di beranda, tapi bukan "sisa uang hari ini yang boleh dibelanjakan"); tanpa iklan ❌ (gratis ada iklan; hilang hanya di Premium Rp399rb); tanpa langganan ⚠️ (Premium sekali bayar ✅, tapi Linked Wallet langganan bulanan terpisah); Bahasa Indonesia ✅ (29 bahasa termasuk Indonesia); bisa dipakai berdua ⚠️ (bisa shared wallet, tapi anggaran tidak ikut berbagi + total saldo tidak menyatu); data di tangan sendiri ❌ (cloud Finsify; riwayat bocor 2023; tanpa mode lokal-penuh).

**Cocok buat bos?** Paling dekat kedua setelah Goodbudget — tapi gratisnya terlalu sempit (1 dompet), anggaran keluarga tidak bisa dibagi, dan tidak ada fitur untuk memisah dompet Belanja/Tagihan/Tabungan secara gratis.

**Yang bisa ditiru:** catat 2 langkah + widget + Daily Balance + model dompet terpisah + Bahasa Indonesia penuh.

**Sumber:** moneylover.me · appbrain.com/app/money-lover-spending-manager/com.bookmark.money · play.google.com/store/apps/details/Money_Lover_Spending_Manager?id=com.bookmark.money · app-duo.com/en/apps/money-lover · apps.apple.com/id/app/money-lover-money-manager/id486312413 · moneylover.zendesk.com/hc/en-us/articles/35187764576793-Share-a-wallet-with-another-user · medium.com/@liucm71/penvo-vs-money-lover-which-expense-tracker-is-right-for-you-in-2026-8bf755a0887d · mwm.ai/apps/money-lover-money-manager/486312413 · jikefan.com/en/app/moneylover/8.90

---

### 6. Finansialku — https://www.finansialku.com

**⚠️ TEMUAN PALING PENTING — APLIKASI SUDAH TIDAK ADA. Aplikasi Finansialku di Google Play Store dan App Store sudah dihentikan pada Agustus 2023.** Verifikasi dari 2 sumber independen:
- Rankia.id: *"Namun pada Agustus 2023 lalu, layanan aplikasi Finansialku di Google Play Store dan App Store diberhentikan… Platform: Website Finansialku.com"*
- Wikipedia (Finansialku.com): aplikasi dirilis Play Store 2017, App Store 2020; produk "Aplikasi Finansialku" diarsipkan 25 Mar 2023 di Wayback Machine.

**Konsekuensi:** artikel-artikel 2026 yang masih menulis "download di Play Store/App Store" (ProductNation, Ekrut, dll.) adalah informasi kedaluwarsa — jangan dipakai sebagai dasar. Yang tersisa hari ini: website finansialku.com saja (perencana keuangan + artikel/edukasi + analisis investasi). Tidak ada rating Play Store yang masih berlaku, tidak ada review Play Store baru.

**Angka kunci:** Pengguna 6.000+ (klaim Rankia). Harga Premium (terakhir terdokumentasi): Rp35.000/bulan atau Rp350.000/tahun; trial premium gratis 30 hari. Didirikan 2013 oleh Melvin Mumpuni, ST., CFP; PT Solusi Finansialku Indonesia, Bandung. Legalitas: terdaftar OJK (POJK 13/POJK.02/2018, Inovasi Keuangan Digital, klaster Financial Planner); terdaftar Kominfo (PSE); ISO 27001:2013 (TÜV Rheinland). Platform kini: website finansialku.com saja. APK terakhir yang terlacak: v5.0.30, 17 Des 2022 (Aptoide).

**Fitur inti (saat masih jadi aplikasi + yang tersisa di web):** pencatatan pemasukan/pengeluaran harian (bisa tambah foto & lokasi per transaksi); anggaran + rencana keuangan: simulasi dana pendidikan, dana beli rumah/kendaraan, dana pensiun, dana darurat — aplikasi menghitung berapa yang harus ditabung per bulan + notifikasi progres; Financial Health Check Up (masukkan penghasilan, pengeluaran, kewajiban, investasi → dinilai sehat/tidak); kalkulator finansial; laporan standar akuntansi; manajemen aset; estimasi pengeluaran bulanan; konsultasi live chat dengan Certified Financial Planner (CFP) — fitur andalan Premium; artikel, podcast (FinTalks Spotify), video YouTube, online course edukasi keuangan; produk keuangan dari partner. Batas gratis: jumlah transaksi terbatas untuk akun non-premium.

**Berbagi keluarga:** tidak ada fitur berbagi/undang anggota yang terdokumentasi di sumber mana pun. Aplikasi ini dirancang untuk perencana keuangan individu & keluarga (satu akun merencanakan keuangan keluarga), bukan 2 akun yang sinkron. Tidak ada shared wallet, tidak ada undang istri, tidak ada sinkron real-time antar HP. Satu akun = satu pengguna (daftar email + nomor HP).

**Kesederhanaan:** RUMIT — paling rumit dari semua yang diteliti. Bukan aplikasi catat harian; ini aplikasi perencana keuangan. Butuh mengisi penghasilan, kewajiban, investasi, harga target, periode — baru keluar rencana. Kurva belajar curam; *"Karena fiturnya banyak, kurva belajarnya lebih curam… Untuk sekadar mencatat pengeluaran harian, terasa terlalu besar."* (Bukuin.id, 2026). Jalantikus (mengutip Gizmologi): *"lebih berorientasi pada investasi, sehingga terasa agak rumit bagi ibu rumah tangga."* Ketukan catat 1 transaksi: tidak terdokumentasi (dan kini tidak bisa diuji karena aplikasi tidak ada). Dari deskripsinya (catat + foto + lokasi + kategori), jelas lebih dari 3 ketukan. Butuh belajar metodenya dulu — kebalikan dari "langsung paham".

**Smooth:** tidak bisa dinilai — tidak ada aplikasi Android yang bisa diunduh/diuji. Versi web butuh internet terus (bukan offline-first; bukan aplikasi HP). Tidak ada data performa HP menengah.

**Cacat & bug:** tidak ada data bug Play Store yang berlaku. Cacat terbesarnya adalah produknya sendiri sudah dihentikan — mengandalkan aplikasi yang ditarik dari toko adalah risiko terbesar (tidak ada update keamanan, tidak ada support aplikasi, tautan download lama sudah mati). Catatan: banyak artikel 2026 masih merekomendasikannya tanpa menyebut penarikan Agustus 2023 — ini jebakan riset.

**Kelemahan buat bos:** tidak ada aplikasi Android — bos tidak bisa pakai di HP; harus buka website di browser (tidak praktis di pasar/dapur saat belanja). Premium Rp350.000/tahun untuk fitur lengkap; gratis terbatas (jumlah transaksi dibatasi). Terlalu rumit & berorientasi investasi/pensiun/beli rumah — bos butuh catat belanja dan tagihan harian, bukan simulasi pensiun. Wajib daftar email + nomor HP; data di server mereka (meski OJK + ISO 27001 — ini nilai plus keamanan). Tidak ada fitur berbagi suami-istri; tidak ada mode offline.

**Di mana KALAH dari standar terbaik buat bos:** catat ≤3 ketukan ❌ (rumit, >3 ketukan, tidak terdokumentasi); buka langsung ke angka sisa uang ❌ (buka ke dashboard perencanaan / web); tanpa iklan ⚠️ (tidak ada data iklan; tapi Premium Rp350rb/thn); tanpa langganan ❌ (Premium Rp35rb/bln atau Rp350rb/thn); Bahasa Indonesia ✅ (satu-satunya yang penuh Bahasa Indonesia + konten lokal); bisa dipakai berdua ❌ (tidak ada fitur berbagi); data di tangan sendiri ⚠️ (server mereka — OJK + ISO 27001, paling legal, tapi bukan di tangan sendiri).

**Cocok buat bos?** Tidak. Hampir semuanya tidak cocok: aplikasinya sudah tidak ada, rumit, berbayar, tidak bisa berdua, tidak offline, bukan untuk catat harian.

**Yang bisa ditiru:** Financial Health Check Up (satu skor kesehatan) + simulasi tujuan dengan tabungan/bulan + edukasi Bahasa Indonesia + legalitas OJK/ISO sebagai standar kepercayaan.

**Sumber:** rankia.id/aplikasi-pengatur-keuangan-terbaik-ojk/ · id.wikipedia.org/wiki/Finansialku.com · finansialku.pl.aptoide.com/app · ekrut.com/media/agar-gaji-aman-ini-5-aplikasi-pengatur-keuangan-terbaik · getbudgeta.com/blog/aplikasi-keuangan-pribadi-pengertian-manfaat-harga-2026/ · finansialku.com/legal-finansialku/ · bukuin.id/blog/aplikasi-pencatat-keuangan-terbaik-2026

---

### 7. FamilyJar — https://familyjar.app

**Gambaran:** aplikasi envelope budgeting (metode amplop: tiap pos dapat jatah di awal bulan, belanja sampai amplop habis) yang dibangun khusus untuk pasangan/keluarga. Developer solo: Rafał Gawlik. **Aplikasi SANGAT BARU** — ditambahkan ke AlternativeTo 22 Nov 2026, versi saat ini 1.5.1 (13 Nov 2026).

**Angka kunci:** Gratis: 5 kategori personal + 3 kategori bersama + 2 savings goals (catatan: listing lama menyebut 3 personal + 1 shared + 1 goal — limit gratis DITAMBAH seiring update). FamilyJar Pro — data toko AS (AppsHunter): **$9,99/bulan atau $89,99/tahun**. Satu langganan Pro mencakup seluruh keluarga. Listing App Store Selandia Baru menampilkan harga NZD: Pro Monthly $19,99, Pro Annual $149,99 (NZD ≈ setara ~$11,50 / ~$86 USD — konsisten dengan harga AS, beda mata uang saja). Tanpa iklan, tanpa kartu kredit untuk download. Pro membuka: kategori & goals tanpa batas + analytics. Play Store: TIDAK DITEMUKAN listing terverifikasi. Pencarian "FamilyJar" di Play Store/AppBrain hanya mengembalikan aplikasi lain. AlternativeTo mencantumkan platform Android + iPhone, dan blog resmi menyebut "Install FamilyJar from the App Store or Google Play" — tapi tidak ada angka rating/unduhan Android yang bisa diverifikasi dari sumber mana pun. App Store: 0 rating — *"This app hasn't received enough ratings or reviews to display an overview."* (AppsHunter: 0 ratings.) Update relatif rajin: ~tiap 5 hari (terakhir 19 Nov 2026); ukuran 49–64,9 MB; butuh iOS 15.0+. Bahasa: 70+ bahasa termasuk Bahasa Indonesia. Semua mata uang.

**Fitur inti:**
- Envelope budgeting 3 jenis: Monthly (reset tiap bulan), Yearly (masukkan angka setahun, aplikasi membagi ke 12 bulan + menunjukkan yang sudah terkumpul), Rolling (tidak pernah reset, menabung jangka panjang).
- Kategori Shared + Personal berdampingan: kategori bersama (belanja, sewa, mobil) terlihat semua anggota; kategori pribadi (kopi, hobi, hadiah) hanya terlihat pemiliknya.
- Savings goals (target + tanggal opsional, atau tanpa target sama sekali) + pelunasan utang dengan bunga asli + overpayment.
- AI assistant gratis: ketik "45 on groceries" → aplikasi menyiapkan transaksi (kategori + tanggal hari ini) → pengguna cek → tap Confirm. *"Nothing is saved until you tap Confirm."* Menjawab dalam bahasa pengguna, tanpa login bank. Bisa juga konek ke Claude/ChatGPT/Cursor via MCP (read-only default).
- Real-time insights: ringkasan bulanan, sisa budget, progres goal. Smart notifications saat mendekati batas. Pengingat jam 18:00 kalau hari itu belum ada pengeluaran dicatat (bisa dimatikan).
- Tanpa login bank sama sekali — tidak ada opsi konek bank. Pembayaran kartu offline disimpan saat kembali online. Beta: deteksi pembayaran dari notifikasi bank di Android; Apple Pay via Shortcuts automation.
- Tidak ada web app — mobile only (iOS, Android).

**Berbagi keluarga:** satu family budget; undang pasangan via kode atau email; begitu bergabung, keduanya melihat budget bersama, limit, dan progres yang sama — masing-masing di HP sendiri, masing-masing dengan kategori pribadi. Klaim situs: *"Budget together in under a minute"*, *"Built for two. One budget both partners update in real time, on both phone platforms."* Jumlah orang: tidak ada angka maksimum yang dipublikasikan ("one family", "covers everyone in the family" untuk Pro). Tidak ada pembedaan peran (admin/anak) yang terdokumentasi — anak tidak punya peran khusus.

**Kesederhanaan:** SIMPEL. Metode amplop langsung paham tanpa kursus (beda dengan YNAB yang butuh belajar). Setup 3 langkah: buat family → buat kategori → catat. Catat 1 transaksi: ketik kalimat + Confirm (**~2 langkah**) atau "add an expense in a few taps" (tombol + → kategori → angka → simpan, ~4 ketukan, per klaim App Store — belum terverifikasi hands-on).

**Smooth:** tidak ada data performa independen (tidak ada review yang membahas lag/crash — karena belum ada review). Ukuran 49–65 MB tergolong ringan. Update tiap ~5 hari menandakan maintenance aktif. Risiko: developer solo + aplikasi baru = daya tahan belum terbukti.

**Cacat & bug:** tidak ada yang tercatat (0 review). Cacat yang DOKUMENTASIKAN sebagai trade-off oleh pembuatnya sendiri: tidak ada import otomatis, tidak ada web app, laporan lebih sedikit dari YNAB.

**Kelemahan berbayar buat bos:** Pro $9,99/bulan ≈ Rp160rb/bulan (kurs ~16rb) atau $89,99/tahun ≈ Rp1,44 juta/tahun — MAHAL untuk keluarga yang targetnya gratis. Dan yang dibuka Pro (kategori tanpa batas + analytics) adalah hal yang bos tidak butuhkan di awal. Gratisnya sempit: hanya 3 kategori bersama — keluarga bos butuh minimal: Belanja, Tagihan, Tabungan, Anak, dan beberapa lagi → 3 kategori bersama TIDAK CUKUP; jadi gratis praktis memaksa upgrade.

**Di mana KALAH dari standar terbaik buat bos:** catat ≤3 ketukan ✅ (ketik + Confirm = 2 langkah); buka langsung ke angka sisa uang ⚠️ (hampir — home menampilkan ringkasan bulanan + sisa budget, tapi bukan satu angka besar "sisa uang hari ini"); tanpa iklan ✅; tanpa langganan ❌ (Pro $9,99/bln; gratis dibatasi 3 kategori bersama); Bahasa Indonesia ✅ (70+ bahasa, termasuk Indonesia); dipakai berdua ✅ (terbaik dari ketiganya — shared + personal); data di tangan sendiri ⚠️ (data di server developer, akun wajib; tanpa login bank = tidak ada pihak bank, tapi bukan local-only).

**Cocok buat bos?** Tidak. Terlalu baru & belum terbukti — 0 rating, developer solo, tidak ada bukti ketahanan data. Uang keluarga bos tidak boleh jadi kelinci percobaan. Gratisnya terlalu sempit (3 kategori bersama) untuk rumah tangga. Metode amplop = anggaran di depan — bos butuh pencatatan cepat belanja dan tagihan harian, bukan "jatah amplop bulanan" yang harus ditetapkan dulu. Tidak ada peran anak.

**Yang bisa ditiru:** ketik bebas "45 belanja" → Confirm (2 langkah); amplop bulanan/tahunan/rolling; kategori shared + personal; pengingat 18:00; tanpa bank login; tanpa iklan.

**Sumber:** familyjar.app · apps.apple.com/nz/app/familyjar-envelope-budget/id6759341986 · alternativeto.net/software/familyjar/about/ · appshunter.io/ios/app/familyjar-envelope-budget/id6759341986 · familyjar.app/blog/set-up-family-budget-app-step-by-step/ · familyjar.app/blog/monarch-money-alternative-without-bank-sync/ · familyjar.app/blog/goodbudget-vs-ynab-vs-familyjar/

---

### 8. Spendee — https://www.spendee.com

**Gambaran:** expense tracker Ceko (SPENDEE a.s., Praha, sejak 2013). Konsep inti = wallet (dompet): tiap dompet = kas, rekening bank, trip, proyek — masing-masing punya saldo, mata uang, dan budget sendiri. Diklaim situs resmi: 4,5 juta+ pengguna, 9.000+ bank, 53 negara, 4,6★ (160rb+ rating App Store), Editors' Choice.

**Angka kunci:** Gratis (Basic): 1 cash wallet + 1 budget (total budget), entri manual, backup+sync, ekspor CSV. Plus & Premium — ⚠️ ADA 3 VERSI HARGA YANG BERBEDA (wajib dicatat): situs resmi spendee.com (dibuka 6 Des 2026, ada label sale −6%/−50%): Plus $2,49/bln atau $27,99/thn; Premium $5,99/bln atau $35,99/thn. WealthyPot (cek 25 Nov 2026): "Harga NAIK 25 Nov 2026" — Plus $3,99/bln atau $27,99/thn; Premium $7,99/bln atau $44,99/thn. ProdApps (Nov 2026, harga App Store AS): Plus $3,99/bln; Premium $5,99/bln atau $35,99/thn; Lifetime $119,99 (Black Friday ~$50). Harga "bervariasi per negara" + sering sale — angka di atas harus dicek ulang di aplikasi saat eksekusi. Perkiraan rupiah (kurs ~16rb): Premium $35,99/thn ≈ Rp576rb/thn; $5,99/bln ≈ Rp96rb/bln. Google Play **3,92–4,0★ dari ~63–64 ribu rating**; 2,9 juta install (AppBrain); 1 juta+ (Play listing); ~670 install/hari; peringkat #36 Top Grossing Finance Indonesia. App Store 4,6★ dari 6.261 rating. **⚠️ ANGKA KRUSIAL — 100 review terakhir: Play 2,66★, App Store 2,7★** (dari 4,6★ keseluruhan). Rating runtuh setelah redesign. Skor review independen ProdApps **5,9/10** (Features 7,5 · Design 6,0 · Ease of Use 5,5 · Security 7,0 · Value 5,5 · Performance 4,0). Ukuran 98,8 MB, Android 9.0+, v6.0.14 (23 Nov 2026).

**Fitur inti:**
- Wallet terpisah (kas, bank, e-wallet, crypto, trip) + multi-mata uang.
- Budget per kategori/wallet/goal + peringatan mendekati limit + angka "sisa yang boleh dibelanjakan hari ini" (daily allowance).
- Bank sync (Premium): transaksi masuk otomatis + auto-kategorisasi; PayPal, Coinbase; Google Wallet payments log otomatis; baru di v6.0.14: log pembayaran dari SMS bank — relevan untuk Indonesia.
- AI Receipt Scanner / Magic AI Scan (Premium): foto struk → transaksi terisi otomatis.
- Bill tracker + kalender tagihan, scheduled payments, cash-flow forecast (grafik garis putus-putus untuk pemasukan/pengeluaran yang akan datang).
- Labels (pengganti subkategori), foto lampiran, laporan/chart, web app (app.spendee.com), widget home screen (Android sempat hilang sejak 2020, iPhone baru dapat Okt 2026).
- Keamanan: akun wajib (email/Google/Facebook/Apple); koneksi bank read-only via Salt Edge + Plaid; server di EU (Belgia) + AS; GDPR; kunci PIN/sidik jari/Face ID; data terenkripsi.

**Berbagi keluarga:** shared wallets (Plus & Premium): satu wallet untuk rumah/trip, semua anggota melihat angka yang sama, terlihat siapa membayar apa. Sinkron real-time (*"synced in real time"*, *"on your tablet and in your browser a second later"*). Jumlah orang: tidak ada batas angka yang dipublikasikan. Catatan penting: wallet yang terhubung ke bank TIDAK bisa di-share — berbagi hanya untuk wallet manual. Tidak ada split bill (membagi satu bon ke beberapa orang) dan tidak ada subkategori — kelemahan yang berulang di semua review.

**Kesederhanaan:** dulu SIMPEL, sekarang SEDANG-RUMIT (menurun setelah v6). Sebelum redesign: *"regulars could log a coffee in a few seconds"* — Plus → kategori → angka → save (~4 ketukan). Setelah v6, alur yang sama jadi lebih lambat dan berliku. Tidak perlu belajar metode (bukan envelope/zero-based) — langsung paham, tapi friksi kecil menumpuk: mata uang reset ke USD/GBP tiap entri baru, tanggal lompat balik ke hari ini, shortcut "kemarin" dihapus. Bahasa: App Store mencantumkan Bahasa Indonesia di antara 27 bahasa.

**Smooth — ❌ TIDAK SMOOTH (temuan terbesar):** redesign Spendee 6 (Agustus 2026) merusak performa, di semua HP — flagship maupun HP lama, Android maupun iPhone:
- Number pad bawaan aplikasi butuh 1+ detik per digit, sering menghilangkan digit yang diketik dengan kecepatan normal; tap tombol + bisa freeze aplikasi; 1 transaksi bisa makan waktu bermenit-menit.
- Pencarian transaksi lama lambat/menggantung; aplikasi menggantung di airplane mode (sangat tergantung online).
- Patch sejak Oktober memperbaiki sebagian lag number pad, tapi slow search + kategori yang hilang masih memenuhi review terbaru (Nov 2026).
- Riwayat: rewrite v5 akhir 2020 menimbulkan gelombang lag + transaksi hilang yang sama selama berbulan-bulan. Pola berulang.

**Cacat & bug (review bintang 1, dikutip):**
- **Kehilangan data:** *"Spendee deleted years of data, and offers no compensation except 3 months free subscription. I'm livid!"* (Trustpilot, Indra). *"I purchased the premium… all of a sudden my data was gone."* (Cathy Brown). *"Some long-time users opened the app to find their transactions gone; a later update stripped categories, labels and currency settings."*
- **Kategori hilang / jadi null:** *"All of my categories have completely disappeared, forcing me to create every single one again… after typing in an expense amount, there is no way to save the transaction!"* (Sherry Lee, 6 Okt 2026, ★1). *"All my previous transaction categories become null."* (lim pq, 27 Okt 2026).
- **Transaksi dobel:** *"Now my records have duplicate records because of the recurring transaction bug when you edit it."* (Aira Torres, 29 Okt 2026, ★1).
- **Tanggal salah:** date picker default ke 5 tahun ke belakang (review akhir Okt 2026); tanggal lompat ke hari ini setiap selesai entri.
- **Freeze/crash:** *"It freezes all the times."* (Roberto Arsiè, 14 Okt 2026, ★1). *"DON'T BUY! … unusable following the latest updates."* (24 Sep 2026). Patch September membuat sebagian iPhone crash saat launch sampai akhir bulan.
- **Angka tidak cocok / mata uang salah:** digit hilang saat ketik (*"I entered 6 digits, but only 3 appeared"* — Eddie Yip, 8 tahun pengguna); mata uang default salah (USD/pound) tiap entri baru.
- **Iklan/popup mengganggu:** BUKAN iklan pihak ketiga (Play: "No ads"), tapi pop-up Premium setiap kali buka aplikasi — bahkan untuk pengguna Lifetime yang sudah bayar; paywall muncul tepat setelah sign-up; beberapa pembeli dikenakan tagihan setahun penuh di hari pertama padahal mengharapkan trial 7 hari.
- Review bintang 5 (penyeimbang): *"Still using it after 10 years… history of ten years data gives me useful insights."* (AS, 2026). *"Using for almost a year now. Great App to Track the monthly expenses… charts are extremely useful."* (Vishnu, 18 Okt 2026). Polanya: pengguna lama memuji konsep + chart, tapi mengutuk v6.

**Kelemahan berbayar buat bos:** berbagi (fitur yang bos butuhkan) BERBAYAR — shared wallet baru ada di Plus ($27,99/thn); pasangan tidak bisa berbagi di gratis. Bank sync (alasan utama Premium) TIDAK JALAN di Indonesia: negara yang didukung ±50 negara — AS, Kanada, Meksiko, UK, sebagian besar Eropa, India, Brasil, Australia, NZ. Indonesia tidak ada di daftar. Salt Edge (5.000+ bank, 50+ negara) fokus Eropa/UK. Bos tidak punya kartu kredit pula. Jadi Premium = bayar untuk fitur yang tidak bisa dipakai. Tambahan: pengguna bank sync wajib menyerahkan kewarganegaraan, ID pribadi, dan alamat tinggal (aturan AML PSD2) — friksi yang tidak masuk akal buat bos. Tidak bisa split transaksi / tidak ada subkategori — satu belanja tidak bisa dipecah ke beberapa kategori. Harga naik 25 Nov 2026 (Plus $1,99→$3,99/bln; Premium $5,99→$7,99/bln menurut WealthyPot) — tren harga naik, bukan turun.

**Di mana KALAH dari standar terbaik buat bos:** catat ≤3 ketukan ❌ (dulu ~4 ketukan cepat; kini number pad lag 1 dtk/digit, 1 transaksi bisa bermenit-menit); buka langsung ke angka sisa uang ⚠️ (ada daily allowance + widget, tapi home v6 dipenuhi chart + badge bundar, transaksi hanya muat sedikit sebelum scroll; daily allowance tidak lagi menyesuaikan saat belanja); tanpa iklan ⚠️ (tanpa iklan pihak ketiga, TAPI pop-up Premium tiap buka aplikasi, bahkan untuk yang sudah bayar); tanpa langganan ❌ (berbagi + bank sync berbayar); Bahasa Indonesia ✅ (27 bahasa, termasuk Indonesia); dipakai berdua ⚠️ (bisa, tapi bayar dulu — Plus; wallet bank tidak bisa di-share); data di tangan sendiri ❌ (akun wajib, data di cloud EU/AS; riwayat kehilangan data pasca-update; data finansial dipakai untuk iklan/marketing dengan consent; prosesor termasuk Facebook).

**Cocok buat bos?** Tidak. Aplikasi sedang rusak (v6) — rating 100 review terakhir 2,66★; lag saat ketik angka adalah cacat fatal untuk pencatatan harian di HP menengah. Risiko kehilangan data — pengguna kehilangan data bertahun-tahun. Berbagi suami-istri berbayar. Bank sync tidak mencakup Indonesia. Tidak ada split/subkategori. Sangat tergantung online — menggantung di airplane mode; padahal bos butuh offline-first.

**Yang bisa ditiru:** satu angka "sisa boleh belanja hari ini"; wallet terpisah (kas/DANA/bank); widget 1 ketukan; log otomatis dari SMS bank (bukan login bank); chart warna-warni yang mudah dibaca.

**Sumber:** spendee.com · wealthypot.com/budgeting-apps/spendee/ · productivity-apps.com/apps/spendee · appbrain.com/app/spendee-money-manager-budget/com.cleevio.spendee · lipi.com.np/articles/spendee-vs-lipi · tavala.io/compare/tavala-vs-spendee · apps.apple.com/nz/app/money-tracker-spendee/id635861140 · spendee.com/help/change-language/

---

### 9. Wallet by BudgetBakers — https://budgetbakers.com

**Gambaran:** personal finance suite dari Praha (BudgetBakers s.r.o.). Paling besar & paling tua dari ketiganya: Android pertama 2014 (Play listing sejak 21 Apr 2011), 14 juta+ download (klaim situs) / 10 juta+ install (Play), 4,6★ dari ~390 ribu rating Play, 4,7 rating (klaim situs), 50 bahasa, 15.000+ koneksi bank (klaim situs). ISO 27001, lisensi Czech National Bank sebagai penyedia informasi finansial (PSD2). Produk saudara: Board (arus kas untuk pedagang kecil) & ShareCost (bagi tagihan).

**Angka kunci:** Gratis: manual tracking sampai 3 akun, records, kategori, basic budgets, planned payments. TANPA IKLAN. (Gratis terluas dari ketiganya untuk pemakaian manual.) Premium — harga toko AS (cek 27 Nov 2026, WealthyPot + ProdApps): $5,99 / $14,99 / $29,99 (durasi paket tidak ditulis di listing — WAJIB cek di aplikasi sebelum trial habis), 3-Year $49,99, Lifetime $29,99. Catatan: AppCandid (cek 23 Okt 2026) menyebut Lifetime ~$59,99 — harga berubah/turun menurut promo; Lifetime $29,99 ≈ Rp480rb sekali bayar adalah penawaran sekali-bayar paling murah di kategori ini (YNAB/Copilot tidak punya). Trial 14 hari. BudgetBakers tidak mempublikasikan harga di websitenya — harga hanya muncul di aplikasi/toko. Premium membuka: bank sync, Google Pay import, akun tanpa batas, Group Sharing, laporan lengkap, stock tracking, ekspor data. Google Play **4,6★ dari 389.976 rating**; 10 juta+ install; #4 dari 356 aplikasi di niche budget & expense tracker; #11 Top Grossing Finance Indonesia; v9.4.1 (30 Nov 2026); ukuran ~132–153 MB; Android 8.1+. App Store 4,6★ dari 5.921 rating (butuh iOS 17+). **100 review terakhir: Play 4,09★; App Store 3,56★** — menurun dari rata-rata keseluruhan, tapi jauh lebih sehat dari Spendee (2,66★). 3 bulan terakhir: 4,1★ dari 476 review (AppStanding). Distribusi: 5★ 84%, 4★ 7%, 3★ 2%, 2★ 2%, 1★ 5%. 18% review tertulis adalah 1–2★. **Keluhan uang (harga/tagihan/paywall/refund): 117 per 1.000 review vs rata-rata niche 33 — 3,5x lipat.** Keluhan bug & crash juga di atas rata-rata niche. Developer membalas 96% review 1–2★ (rata-rata niche 47%), 99% dalam 7 hari. Skor review independen ProdApps **7,5/10** (Features 8,5 · Design 7,5 · Ease of Use 7,5 · Security 7,0 · Value 8,0 · Performance 6,5) — tertinggi dari ketiganya.

**Fitur inti:**
- Akun (accounts) + records + kategori: kas, bank, kartu, investasi (saham/ETF/crypto), multi-mata uang dengan kurs otomatis.
- Bank sync (Premium): import otomatis; Google Pay import di Android; Apple Pay via Shortcuts di iPhone.
- Flexible budgets: sekali atau berulang, gabungan kategori apa pun, peringatan overspending, prakiraan akhir bulan. Kelemahan: sisa budget bulan berjalan TIDAK digulung ke bulan depan.
- Planned payments: tagihan/langganan/gaji terjadwal + dampaknya ke cash flow; cash-flow forecast sampai 1 tahun.
- Debts & Goals (hanya Android), laporan detail (cash flow, tren saldo, per kategori, perbandingan bulanan), impor CSV/XLS/OFX (hanya via web app), ekspor data (Premium), template transaksi berulang, MCP ke Claude/ChatGPT + REST API ke Excel/Power BI, receipt scanning (dijalankan model OpenAI).
- Web app + sinkron cloud antar HP/tablet/web. Satu pembelian berlaku di Android, iPhone, web.

**Berbagi keluarga:** Group Sharing (Premium) — berbagi akun tertentu dengan pasangan/keluarga/teman serumah, sisanya tetap privat. Bukan "satu budget keluarga" seperti FamilyJar — melainkan akun-akun yang dipilih untuk di-share. Jumlah orang: tidak ada angka maksimum yang dipublikasikan. Tidak ada peran anak.

**Kesederhanaan:** SEDANG — simpel untuk dasar, rumit saat uangnya kompleks. Entri dasar: pilih mata uang dasar → tambah akun → catat (jumlah, kategori, catatan opsional) — *"little to learn"*. Template bikin pencatatan harian cepat (ProdApps: *"Adding a record takes seconds"*). **~3–4 ketukan per transaksi** (tombol + → jumlah → kategori → simpan; dengan template lebih sedikit). Yang bikin rumit: bayar kartu kredit / transfer ke tabungan bisa terhitung sebagai pemasukan/pengeluaran (tidak ada cara sederhana melunasi kartu); impor CSV/XLS hanya via web dan pemetaan kolom yang berantakan harus diperbaiki satu per satu; mata uang dasar tidak bisa diganti tanpa reset data; tidak ada tutorial in-app; support diawali bot. Kategori utama TIDAK bisa dibuat/dihapus (hanya rename, hide, tambah subkategori) — keluhan fitur yang paling sering diminta. Bahasa: 48–50 bahasa termasuk Bahasa Indonesia dan Jawa. Bahasa mengikuti bahasa HP.

**Smooth:** untuk pencatatan manual: SMOOTH. *"Adding a record takes seconds, the app stays smooth with years of history in it, and nothing interrupts you with ads."* (ProdApps, Performance 6,5). Yang tidak smooth adalah semua yang tergantung server/bank: koneksi bank putus dan minta re-autentikasi (sebagian pengguna tiap hari); Erste Bank sync rusak Juni–Okt 2026; transaksi telat berhari-hari atau hilang; perbaikan standar (hapus + konek ulang) bisa menghapus histori kategorisasi berbulan-bulan. Ukuran besar (~132–153 MB) — paling berat dari ketiganya; di HP menengah dengan storage sempit ini beban nyata. Redesain layar budget musim panas 2026 membuat sisa budget lebih sulit dilihat + planned payments hilang dari grafik budget.

**Cacat & bug (review bintang 1, dikutip):**
- **Saldo tidak update / saldo muncul tanpa transaksi:** *"Its been months now that i have an issue with balances showing up with no transaction nothing, just a balance popping up there"* (Trustpilot, 2026).
- **Crash saat startup + support lambat:** *"July 1st I faced an error with the app where it would crash at start up… I tried the troubleshooting, and it didn't work… since then no replies… I've also been asking for compensation since I've paid for this app, and wasn't able to use it for over 2 weeks."* (Trustpilot, 1 Jul 2026).
- **Forced logout = data hilang:** *"Being logged out and asked to sign in again has cost some people years of records."* (ProdApps). *"After last actualization app is not working at all... I Lost all my datas."* (App Store review).
- **Update mereset data / crash di fingerprint unlock** (ProdApps).
- **Saldo tidak cocok / sinkronisasi dobel & hilang:** transaksi bank telat berhari-hari, ada hari yang hilang total; reconnect menghapus histori.
- **Paywall/refund:** *"I was ready to download it but they wouldn't even let me see the app without subscribing… a setup for them to grab at least one subscription from someone that forgot to turn it off."* (Trustpilot, 12 Okt 2026). *"No budget feature in web app and no way to request refund… the system refused to even log the request because it said I must verify my email address. However I never received a verification email."* (Trustpilot, 14 Jun 2026).
- **Iklan mengganggu:** TIDAK ADA iklan di aplikasi (gratis maupun bayar). Yang ada: pop-up berulang mempromosikan aplikasi ShareCost (musim panas 2026), bahkan untuk pengguna berbayar.
- Review bintang 5 (penyeimbang): *"I've been using this for 5 years now. So far it's good, although I don't use bank sync as I do all the records manually. The best feature for me is it can sync record with multiple device."* (AppStanding, review paling disukai). *"the best expense&income tracker app ever seen. everything is awesome — graphs, templates, shortcuts etc."* (App Store).

**Kelemahan berbayar buat bos:**
- ⚠️ BUKTI LANGSUNG UNTUK INDONESIA (ProdApps, Value for Money): *"People in India, Indonesia, Nigeria and Peru bought Premium or Lifetime and only then found that sync didn't cover their bank or country, and refund requests were often turned down."* — Bank sync Wallet TIDAK mencakup bank Indonesia (pola sama: bank-bank besar India HDFC/ICICI/SBI tidak bisa di-sync; bank Swiss & Nigeria juga tidak ada; Wallet tidak membaca SMS bank sebagai fallback). Bos yang bayar Lifetime $29,99 demi bank sync akan kecewa + refund ditolak.
- Yang dibayar justru yang paling tidak bisa diandalkan — *"the part of Wallet you pay for stays its least dependable"* (koneksi bank putus, transaksi hilang).
- Akun wajib bahkan untuk catat manual — *"Wallet now asks for that account even if you only log cash by hand, and the sudden sign-in prompt has annoyed some long-time manual users."* Data tinggal di server BudgetBakers (EU/AS); akun tidak login >6 bulan bisa dinonaktifkan + data dihapus; lupa PIN harus via support (ada yang terkunci berminggu-minggu).
- Privasi: Play Store menyatakan info finansial dibagikan ke pihak ketiga (untuk fungsi aplikasi); aplikasi dapat mengumpulkan lokasi, kontak, aplikasi terinstal, device ID; sebagian dipakai untuk iklan/marketing. Analytics: Google Analytics, Mixpanel, Sentry; piksel Facebook & Reddit.
- iPhone lebih tipis dari Android (tidak ada debt/goal, layout lebih lemah) — tidak relevan buat bos (Android), tapi menunjukkan prioritas platform.
- Tidak ada fitur untuk memisah dompet Belanja/Tagihan/Tabungan secara rapi (hanya via akun) — dan tidak ada pengingat tagihan rumah tangga yang menyatu dengan dompet.

**Di mana KALAH dari standar terbaik buat bos:** catat ≤3 ketukan ⚠️ (~3–4 ketukan; template membantu; tapi tidak ada "ketik bebas" seperti FamilyJar); buka langsung ke angka sisa uang ⚠️ (dashboard bisa diatur, tapi setelah redesign musim panas 2026 sisa budget lebih sulit dilihat; bukan satu angka besar); tanpa iklan ✅ (tanpa iklan — hanya pop-up ShareCost); tanpa langganan ⚠️ (gratisnya bagus — 3 akun, tanpa iklan — tapi berbagi + ekspor + bank sync berbayar; Lifetime sekali bayar tersedia $29,99); Bahasa Indonesia ✅ (50 bahasa, termasuk Indonesia + Jawa); dipakai berdua ⚠️ (bisa Group Sharing, tapi Premium; bukan "satu budget keluarga"); data di tangan sendiri ❌ (akun wajib, data di cloud; risiko forced logout menghapus data bertahun-tahun; hapus data setelah 6 bulan tidak aktif).

**Cocok buat bos?** Tidak. Bank sync tidak mencakup Indonesia (bukti langsung) — fitur termahal Premium tidak berguna; refund sering ditolak. Terlalu besar & terlalu kompleks — 130+ MB, saham/crypto/net worth/API/MCP: 80% fitur tidak terpakai bos; makin banyak fitur makin banyak yang bisa rusak (bug & crash di atas rata-rata niche). Data di cloud + akun wajib + hapus setelah 6 bulan tidak aktif — berlawanan dengan "data aman di tangan sendiri"; forced logout pernah menghapus data pengguna bertahun-tahun. Kategori utama tidak bisa dibuat/dihapus — bos tidak bisa membuat kategori "Belanja" sebagai kategori utama sendiri. Tetap ada biaya untuk berbagi (Group Sharing = Premium).

**Yang bisa ditiru:** gratis tanpa iklan yang tetap penuh; template transaksi berulang; dashboard bisa diatur; cash-flow forecast; Lifetime sekali bayar (bukan langganan bulanan).

**Sumber:** budgetbakers.com · productivity-apps.com/apps/wallet-by-budgetbakers · wealthypot.com/budgeting-apps/wallet-budgetbakers/ · appstanding.in/app/com.droid4you.application.wallet/ · trustpilot.com/review/budgetbakers.com · appbrain.com/stats/google-play-rankings/top_grossing/finance/id · appcand.com/apps/wallet-by-budgetbakers/ · apps.apple.com/id/app/wallet-budget-money-manager/id1032467659 · support.budgetbakers.com/hc/en-us/articles/12212009575442-How-to-change-the-app-language

---

### 10. Monefy — Money & Budget App (Reflective Technologies, Denmark, 2014)

**Angka kunci:** Rating Play Store **3,97–4,0★ dari ~191–195 ribu rating** (terendah di antara 7 aplikasi populer versi Softovator); **3 bulan terakhir cuma 3,6★** (AppStanding) — tren memburuk. App Store 4,7★/6.785 rating. Distribusi: 5★ 60%, 1★ 16%. Unduhan 10–11 juta. Ukuran 11,0 MB, Android 12.1+, update terakhir 1–3 Des 2026 (v1.23.5). Developer hanya membalas 7% review bintang 1–2 (median niche 47%).

**Fitur inti:** catat manual tanpa login bank (tidak ada bank sync). Pie chart pengeluaran per kategori di layar utama; periode harian/mingguan/bulanan/tahunan/custom; mode anggaran (satu batas belanja per periode + carry-over); multi-akun (tunai/kartu/tabungan), transfer antar-akun, 150+ mata uang (kurs isi manual, tanpa kurs = konversi 1:1); kalkulator bawaan; widget quick-add; ekspor CSV/Excel; PIN + biometrik; transaksi berulang (Premium). TIDAK ADA: anggaran per kategori, subkategori, foto struk, saldo berjalan per transaksi, versi web.

**Berbagi keluarga:** BISA berdua tapi BUKAN real-time native — sinkronisasi file database terenkripsi via Google Drive/Dropbox sendiri, dan ini Premium (berbayar). Rawan konflik: perangkat kedua "tidak lagi cocok jumlahnya" setelah reset; pop-up "Synchronization failed" berulang; Dropbox sync dilaporkan mati Nov 2026. Tanpa peran/izin.

**Harga:** Gratis (dasar + pie chart + akun terbatas). Premium langganan auto-renew: App Store AS $59,99/tahun (periode tagihan tidak dicantumkan toko); Google Play Indonesia Rp39.000–Rp590.000/item (Softovator, 19 Nov 2026); in-app purchase $2,49–$59,99. Premium mengunci: kategori custom, transaksi berulang, akun tanpa batas, sync Drive/Dropbox, dark mode. Dulu ada Pro sekali bayar $2,49 (aplikasi terpisah, dihapus Play Store 9 Nov 2023).

**Kesederhanaan:** SANGAT SIMPEL, langsung paham, tanpa akun. Satu-satunya setup: ubah mata uang default (USD/EUR) → IDR. Catat 2 ketukan (ketuk kategori → ketik angka → simpan) — tercepat di kelasnya; note autocomplete; widget quick-add; buka aplikasi langsung ke pie chart + saldo.

**Smooth:** ringan (11 MB), buka cepat, offline penuh (data lokal). Catatan: versi gratis iPhone pernah ≥1 menit buka tanpa internet (loading iklan/penawaran).

**Cacat & bug (review):**
1. Harga/paywall — 118 keluhan uang per 1.000 review vs 33 rata-rata niche; harga promo pop-up ≠ harga ditagih; pembeli Pro lama dipaksa langganan.
2. Bug lama: edit transfer me-reset akun sumber/tujuan sejak 2023, masih ada 2026.
3. Data hilang/berubah: jumlah berubah sendiri, catatan hilang setelah update, backup gagal restore; hapus 1 akun "cash" menghapus entri sebulan.
4. Sync gagal berulang; crash recurring *"never end"*; passcode macet Juni 2026.
5. Pop-up upgrade di hampir tiap buka aplikasi (gratis); di iPhone gratis muncul iklan.
- ★5: *"Have been using this for 7 years! Simple yet effective"* (sya sya, Okt 2026); *"using daily since 2019; very simple"* (Zohair Alghamdi, Okt 2026).
- ★1: Dr. Ali (12 Nov 2026) — beli Pro 2021 sekali bayar, setelah reinstall Pro hilang, Restore Purchase gagal, support tanpa solusi. Turgut Uyar (17 Sep 2026) — *"untrustable vendor... deny customers the right to continue using what they paid for."*

**Kelemahan berbayar buat bos:** Premium ~Rp590.000/tahun (mahal; tanpa kartu kredit sulit bayar); TIDAK ADA Bahasa Indonesia (App Store AS: 16 bahasa, Indonesia tidak termasuk); sync keluarga — alasan utama bayar — justru paling sering error. Tidak ada pencatatan utang-piutang keluarga, tidak ada pemisah dompet Belanja/Tagihan/Tabungan yang rapi, tidak ada pengingat tagihan.

**Di mana KALAH dari standar terbaik buat bos:** catat ≤3 ketukan ✅ (2 ketukan — tercepat); buka langsung ke angka sisa uang ⚠️ (pie chart + saldo, tapi bukan satu angka "sisa uang hari ini"); tanpa iklan ❌ (label "No ads" tapi pop-up upgrade tiap buka; iPhone gratis muncul iklan); tanpa langganan ❌ (sync berdua + kategori custom dikunci Premium ~Rp590rb/thn); Bahasa Indonesia ❌ (tidak ada); dipakai berdua ⚠️ (via file sync, rawan konflik); data di tangan sendiri ✅ (lokal + Drive sendiri).

**Cocok buat bos?** Tidak. Bahasa Inggris — bos & istri harus menebak menu. Rp590rb/tahun untuk sync + kategori custom. Reputasi memburuk (3,6★/3 bulan; vendor tidak mengembalikan hak pembeli Pro lama; support hampir tidak membalas).

**Yang bisa ditiru:** catat 2 ketukan + pie chart + widget quick-add + offline penuh + data lokal + ukuran ringan (11 MB).

**Sumber:** monefy.me · play.google.com/store/apps/details?id=com.monefy.app.lite · appbrain.com/app/monefy-money-budget-app/com.monefy.app.lite

---

### 11. BukuWarung — Aplikasi Pembukuan Pedagang (2019)

**Gambaran:** aplikasi pembukuan untuk pedagang kecil. BUKAN aplikasi keuangan rumah tangga — dicatat di sini karena pola pembukuannya (utang, laporan harian, Bahasa Indonesia penuh) relevan untuk ditiru, dan karena namanya sering muncul di daftar aplikasi keuangan Indonesia.

**Angka kunci:** Rating **4,4★ dari 93,6 ribu ulasan** (AppBrain 4,38★/93.613); histogram ~76 ribu 5★, ~12 ribu 1★. Unduhan 5 juta+ (7,8 juta total AppBrain). Klaim pembuat: 8 juta+ pengguna ("Juragan"), 34 provinsi. Ukuran 37,31 MB; Android 5.0+; update terakhir Nov 2026 (v3.91.4). Studi ISO/IEC 25010 (jurnal REMIK, Agu 2025, 85 pedagang kecil): functional suitability 82,0%, usability 81,6%, reliability 80,0%.

**Fitur inti:** pembukuan dagang (pemasukan, pembelian, pengeluaran, laba/rugi, arus kas; laporan harian–tahunan PDF/Excel); Catat Utang (utang-piutang per nama + pengingat otomatis via SMS/WhatsApp gratis); stok barang (berkurang otomatis tiap transaksi); kasir + struk WA/printer Bluetooth; Tagih & Bayar (DOKU + BI Fast); QRIS (MDR 0% merchant mikro); PPOB (pulsa, token listrik, paket data — komisi agen s.d. Rp1.500/transaksi); multi-buku (dagang vs pribadi); fitur pinjaman sampai Rp50 jt tanpa agunan (utang — hati-hati); BukuPoin.

**Berbagi keluarga:** TIDAK ADA fitur multi-user/karyawan resmi. Satu akun bisa login di 2 HP, tapi tanpa peran/izin dan tanpa dokumentasi sinkron real-time — rawan tabrakan kalau dua-duanya input bersamaan.

**Harga:** gratis, tanpa langganan bulanan — semua fitur dasar pembukuan gratis. Biaya transaksi: admin Rp1.500–Rp2.500/transaksi Bayar/Tagih via transfer bank; QRIS MDR 0% (merchant mikro). Plus (pengguna terpilih saja): Rp90.000/14 hari.

**Offline — SUMBER BERTENTANGAN (dicatat jujur):** bee.id, dealls.com, dan kantorkita.co.id bilang pencatatan bisa offline lalu sinkron saat online; total-erp.com (2026) menulis *"Online (butuh internet, data tersinkron)"*. Fakta: data di server + login akun wajib (daftar + verifikasi KTP + selfie dengan KTP) → pembayaran jelas butuh internet. Perlu uji instal langsung untuk memastikan.

**Kesederhanaan:** simpel untuk pembukuan dasar, tapi aplikasi makin RAMAI (PPOB, QRIS, pinjaman, EDC, poin, promo) — banyak menu tak terpakai. Daftar + verifikasi KTP = gesekan awal terbesar. Catat 1 transaksi ~3–4 ketukan.

**Smooth:** umumnya *"cepat dan lancar"*; tapi ada force-close + loading lambat (terutama data utang banyak / setelah update); kecepatan tergantung internet.

**Cacat & bug (review):**
1. **Pembukuan hilang setelah uninstall/ganti HP** — Suriani Hanifia (22 Agu 2026): *"catatan pembukuannya hilang gak ada riwayat sama sekali 😭"* — pemulihan harus lewat CS, tidak otomatis, padahal klaim resmi *"data tersimpan aman di sistem kami"*.
2. **Force-close + data lemot dimuat** — Achmad Rony (30 Agu 2026): *"tiba-tiba keluar sendiri... datanya lemot diambil kembali... banyak catatan hutang orang-orang"* (15 orang merasa terbantu).
3. Laporan PDF tidak jalan (29 Des 2025); tombol simpan tertutup tombol navigasi (diperbaiki Nov 2026).
4. *"Makin banyak fitur yang tidak dipakai, makin tidak nyaman"* (Kazeon, 2022).
5. Maintenance berkala mematikan fitur: Bayar via Saldo + penarikan komisi sempat mati; PPOB dalam pemeliharaan; transaksi diproses keesokan hari; limit diturunkan sementara.
6. Transaksi gagal/saldo hilang/penipuan QRIS, komplain berbelit (tesis UIR 2026).
7. Tidak ada versi PC/web.
- ★5: *"transaksinya selalu cepat dan lancar... CS responsif... simpel"* (Alpian Sof, 24 Nov 2025); *"pencatatan jadi lebih rapi, transaksi bisa pakai QRIS"* (Nazihah Aulia, 30 Nov 2025).

**Kelemahan buat bos:** praktis tidak ada langganan wajib — ini keunggulan. Kelemahan sebaliknya: monetisasi lewat layanan finansial → godaan pinjaman & fitur isi pulsa tak relevan; admin transfer Rp1.500–2.500/transaksi.

**Di mana KALAH dari standar terbaik buat bos:** catat ≤3 ketukan ⚠️ (~3–4 ketukan); buka langsung ke angka sisa uang ❌ (layar utama = menu fitur, bukan angka sisa uang); tanpa iklan ✅; tanpa langganan ✅; Bahasa Indonesia ✅ (penuh, "Juragan"); dipakai berdua ⚠️ (tanpa multi-user resmi); data di tangan sendiri ❌ (server pembuat; ada bukti data hilang; pemulihan via CS); offline-first ❌ (klaim bertentangan).

**Cocok buat bos?** Tidak — bukan aplikasi keuangan rumah tangga. (1) Uang rumah tangga & uang dagang tercampur kecuali rajin pisah buku. (2) Data di server + wajib KTP/selfie; catatan utang (nyawa warung) terancam kalau server/akun bermasalah — ada bukti nyata data hilang. (3) Tanpa pengingat tagihan rumah tangga yang menyatu dengan dompet. (4) Terlalu banyak fitur tak relevan (PPOB, pinjaman, EDC, poin) — berat & menggoda utang. (5) Tanpa berbagi suami-istri yang rapi.

**Yang bisa ditiru:** catat utang per nama + pengingat WA/SMS otomatis (pola warung Indonesia); laporan laba/rugi otomatis harian; struk siap kirim WA; multi-buku; Bahasa Indonesia penuh.

**Sumber:** bukuwarung.com · play.google.com/store/apps/details?id=com.bukuwarung · appbrain.com/app/bukuwarung-apps-for-msmes/com.bukuwarung

---

### 12. Catatan Keuangan Harian — ⚠️ nama ini dipakai BANYAK aplikasi

#### 12A. "Catatan Keuangan" — Chad Verbruggen (wakil utama saat ini)

**Angka kunci:** Rating **4,80★ dari 22.178 rating** (TERTINGGI di antara semua aplikasi yang diteliti di tim ini; Play Store 4,745–4,803/~22,4 ribu). Histogram: ~20 ribu 5★. Unduhan 1 juta+ (2,3 juta total AppBrain), ~15 ribu/bulan. Ukuran **8,76 MB (paling ringan)**; Android 7.0+; rilis Mar 2019; update terakhir 4 Sep 2026 (v1.1.27). ADA iklan (Contains ads); in-app purchase $0,49–$2,99. Data safety Play Store: **"Data tidak dienkripsi"**; kumpulkan ID perangkat; tidak ada data dibagikan ke pihak ketiga.

**Fitur inti (15 fitur resmi):** catat pemasukan/pengeluaran harian; hitung selisih/balance otomatis; laporan harian/mingguan/bulanan/tahunan; ekspor PDF/Excel/CSV; ubah/tambah kategori; backup/restore/reset (Google Drive/lokal); Bahasa Indonesia & Inggris; pie chart; PIN (+ lupa PIN); widget; ganti mata uang & warna; pencarian transaksi; kalkulator mini; pengingat harian. TIDAK ADA: anggaran per kategori, utang-piutang, stok, pemisah dompet (tunai vs rekening vs e-wallet), sinkronisasi antar-perangkat.

**Berbagi keluarga: TIDAK BISA.** Single-user, single-device. Satu-satunya jalan: backup file → kirim ke HP pasangan → restore manual — tidak real-time, rawan menimpa data.

**Harga:** gratis penuh (semua 15 fitur gratis); IAP $0,49–$2,99 (kemungkinan hapus iklan).

**Kesederhanaan:** SANGAT SIMPEL — tanpa akun, tanpa setup, tanpa belajar metode. Paling ringan → paling cocok untuk HP menengah. Catat ~3 ketukan. Daftar harian + selisih langsung terlihat; widget; kalkulator mini di form input.

**Smooth:** ringan & cepat; ada perbaikan "quick open" (Sep 2026). Kelemahan: crash tiap update besar (Juni–Juli 2026) + bug input saat data aktif.

**Cacat & bug (review):**
1. **Crash setelah update** — Setetes Mutiara Ilmu (2 Jul 2026): *"app auto crash when I opened"*; IGusti (27 Jun 2026): update semalam → crash terus (kemudian diperbaiki).
2. **Gagal input saat data seluler aktif** — Hendri Putra Jaya (4 Sep 2026): *"when you want to input, an error occurs... when cellular data is turned off, you can input it immediately"* — dugaan kuat iklan gagal load memblokir input.
3. Tidak ada anggaran per kategori — permintaan fitur #1.
4. Tidak ada pemisah saldo tunai/rekening/e-wallet; tidak ada selisih di tabel harian (Euodia, 2 Des 2026); tidak ada peringatan overspend.
5. Iklan: label "Contains ads" meski beberapa review lama bilang "no ads".
- ★5: *"THIS IS THE BEST APP I've ever tried!"* (Arz Qonita, 2021, 38 orang terbantu); *"I love that it backs up to Drive"* (Diana Portman, 25 Okt 2026); *"sangat simpel dan sangat mudah dimengerti"* (Lukky Hendriansyah, 31 Agu 2026).

**Kelemahan buat bos:** praktis tidak ada biaya (gratis penuh, IAP termurah). Kelemahan justru di versi gratis: ada iklan yang kadang diduga mengganggu input. Tidak ada pencatatan utang-piutang keluarga, tidak ada pengingat tagihan, tidak ada pemisah dompet Belanja/Tagihan/Tabungan.

**Di mana KALAH dari standar terbaik buat bos:** catat ≤3 ketukan ✅ (~3 ketukan); buka langsung ke angka sisa uang ⚠️ (daftar + selisih saja, tanpa peringatan overspend); tanpa iklan ❌ (ADA iklan); tanpa langganan ✅; Bahasa Indonesia ✅ (penuh); dipakai berdua ❌ (tidak bisa); data di tangan sendiri ✅ (lokal + Drive) tapi ⚠️ tidak dienkripsi.

**Cocok buat bos?** Tidak — istri tidak bisa lihat/catat di HP sendiri, bos jadi satu-satunya pencatat. Iklan + bug input saat data aktif — di pasar dengan sinyal jelek bisa gagal mencatat. Data tidak dienkripsi.

**Yang bisa ditiru:** daftar harian + selisih langsung terlihat; widget; kalkulator mini di form input; backup ke Drive; ukuran ringan (8,76 MB).

**Sumber:** play.google.com/store/apps/details?id=com.chad.financialrecord · appbrain.com/app/catatan-keuangan/com.chad.financialrecord

#### 12B. "Catatan Keuangan Harian" (Digitalera Development) — varian nama persis

Play listing id.digitalera.catatankeuangan. Harga 0 IDR (gratis); rating/jumlah unduhan tidak ditemukan data publik (aplikasi baru/niche). Fitur: buku kas per hari dua lajur ala buku kas asli; saldo hari itu terlihat di kaki halaman; dua tombol besar + Uang Masuk / − Uang Keluar (hitungan detik); Tutup Kas (rekap harian/mingguan/bulanan otomatis); grafik batang 7 hari; ekspor CSV. Kategori siap pakai untuk pengeluaran harian. Privasi: semua data hanya di perangkat; tanpa akun, tanpa internet, tanpa kirim data ke server. Developer jujur: *"bukan aplikasi akuntansi... bukan pengganti pembukuan resmi/pajak."* Kekurangan: tanpa utang-piutang, stok, sync keluarga, backup cloud (hanya CSV manual), belum terbukti di lapangan.

**Yang bisa ditiru:** dua tombol besar +/−, saldo harian di kaki halaman, Tutup Kas otomatis, semua data hanya di perangkat.

#### 12C. Asli Asyncbyte (konteks sejarah)

"Catatan Keuangan Harian" asli oleh Asyncbyte (Surabaya), rilis 3 Juni 2017, 1 juta+ pengguna, 4,7★/17.123 vote, 3,5 MB, Android saja. **Diakuisisi BukuKas September 2020** — listing aslinya tidak lagi berdiri sendiri. Fitur: pemasukan/pengeluaran, laporan bulanan, hitung selisih, ekspor XLS/PDF/teks, PIN, kategori custom. Gratis.

#### Tabel perbandingan (tim 4)

| Kriteria | Monefy | BukuWarung | Catatan Keuangan (Chad) | CKH (Digitalera) |
|---|---|---|---|---|
| Rating | 3,97–4,0★ (~191–195 rb) | 4,4★ (93,6 rb) | 4,80★ (22,2 rb) | belum ada data |
| Unduhan | 10–11 jt | 5 jt+ (7,8 jt) | 1 jt+ (2,3 jt) | belum ada data |
| Harga | Gratis; Premium $59,99/thn (~Rp590 rb) | Gratis; admin transfer Rp1.500–2.500 | Gratis; IAP $0,49–2,99 | Gratis |
| Bahasa Indonesia | ❌ TIDAK ADA | ✅ | ✅ | ✅ |
| Iklan | Label: tidak ada; pop-up upgrade tiap buka | Tidak ada | ADA | tidak disebut |
| Catat 1 transaksi | 2 ketukan ✅ | ~3–4 ketukan | ~3 ketukan | ~3 ketukan (2 tombol besar) |
| Offline | ✅ penuh | ⚠️ klaim bertentangan | ✅ | ✅ penuh |
| Ukuran APK | 11,0 MB | 37,31 MB | 8,76 MB | — |
| Berbagi suami-istri | Drive/Dropbox Premium, rawan konflik | Akun sama 2 HP, tanpa peran | ❌ | ❌ |
| Utang/piutang | ❌ | ✅ + pengingat WA/SMS | ❌ | ❌ |
| Stok | ❌ | ✅ otomatis | ❌ | ❌ |
| Data di tangan sendiri | ✅ | ❌ (server pembuat) | ✅ (tapi tak terenkripsi) | ✅ hanya di HP |
| Bug utama | Pro hilang, sync gagal, edit transfer reset | Data hilang, force-close, PDF rusak | Crash pasca-update, input gagal saat data aktif | belum ada data |
| Tren rating | Memburuk (3,6★/3 bln) | Stabil | Stabil | — |

**Sumber tim 4:** monefy.me · play.google.com/store/apps/details?id=com.monefy.app.lite · appbrain.com/app/monefy-money-budget-app/com.monefy.app.lite · bukuwarung.com · play.google.com/store/apps/details?id=com.bukuwarung · appbrain.com/app/bukuwarung-apps-for-msmes/com.bukuwarung · play.google.com/store/apps/details?id=com.chad.financialrecord · appbrain.com/app/catatan-keuangan/com.chad.financialrecord · play.google.com/store/apps/details?id=id.digitalera.catatankeuangan

---

## ATM — Amati, Tiru, Modifikasi

### AMATI — pola terbaik dari tiap aplikasi

| Pola | Dari aplikasi | Bukti |
|---|---|---|
| Amplop: jatah per pos di awal bulan | Goodbudget, FamilyJar | Metode amplop — bos tidak perlu belajar akuntansi, cukup "uang belanja bulan ini segini" |
| Satu angka "uang yang bisa dipakai" | YNAB (Ready to Assign), Monarch (Flex) | Satu angka besar, tanpa distraksi — bos langsung tahu sisa uang |
| Catat 2 ketukan | Monefy | Ketuk kategori → ketik angka → simpan — tercepat di kelasnya |
| Ketik bebas "45 belanja" → Confirm | FamilyJar | 2 langkah, tanpa membuka form panjang |
| Widget quick-add | Monefy, Money Lover, Spendee | Catat dari layar utama tanpa buka aplikasi |
| Saldo harian terlihat | Money Lover (Daily Balance) | Sisa uang per hari, bukan cuma per bulan |
| "Sisa boleh belanja hari ini" | Spendee | Satu angka harian — bos tahu batas belanja hari ini |
| Pengingat catat jam 18:00 | FamilyJar | Kalau hari itu belum ada catatan, aplikasi mengingatkan |
| Pengingat tagihan + kalender tagihan | Spendee, Wallet (planned payments) | Tagihan terjadwal + dampaknya ke arus kas |
| Dompet terpisah (kas/rekening/e-wallet) | Spendee, Money Lover, Goodbudget | Tiap dompet punya saldo sendiri |
| Kategori shared + personal | FamilyJar | Belanja bersama terlihat berdua; kategori pribadi hanya pemiliknya |
| Laporan harian otomatis | BukuWarung, Catatan Keuangan (Chad) | Laba/rugi harian + selisih langsung terlihat tanpa dihitung manual |
| Gratis tanpa iklan yang tetap penuh | Wallet by BudgetBakers | Gratis 3 akun, tanpa iklan — bukti gratis bisa tetap bagus |
| Sekali bayar, bukan langganan | Wallet Lifetime $29,99; Money Lover Rp399rb sekali bayar | Model harga yang tidak membebani tiap bulan |
| Data lokal + backup Drive sendiri | Monefy, Catatan Keuangan (Chad), Digitalera | Tanpa server pihak ketiga, tanpa akun wajib |
| Dua tombol besar +/− + Tutup Kas | Catatan Keuangan Harian (Digitalera) | Buku kas ala kertas — paling gampang dipahami |
| Kalkulator mini di form input | Catatan Keuangan (Chad) | Hitung langsung di tempat, tanpa pindah aplikasi |
| Skor kesehatan keuangan (satu angka) | Finansialku | Satu angka skor — bos langsung tahu kondisi keuangan keluarga |

### TIRU — 10 fitur yang wajib ditiru

1. **Catat ≤ 2–3 ketukan** (Monefy) + **ketik bebas "45 belanja" → Confirm** (FamilyJar) — dua jalan masuk, keduanya cepat.
2. **Satu angka besar "Sisa Uang" di beranda** (YNAB Ready to Assign / Monarch Flex / Spendee daily allowance) — buka aplikasi, langsung tahu sisa uang hari ini/bulan ini.
3. **Dompet Belanja / Tagihan / Tabungan** (pola Spendee wallets + Goodbudget envelopes, diisi dompet rumah tangga) — tiap dompet punya saldo sendiri.
4. **Widget quick-add** (Monefy, Money Lover) — catat dari layar utama tanpa buka aplikasi.
5. **Pengingat tagihan + pengingat catat 18:00** (Spendee/Wallet/FamilyJar) — tagihan tidak kelewat, catatan harian tidak bolong.
6. **Berbagi suami-istri gratis, sinkron** (pola FamilyJar: shared + personal) — istri mencatat di HP sendiri, bos melihat angka yang sama.
7. **Offline-first + data lokal + backup ke Drive sendiri** (Monefy, Catatan Keuangan) — jalan tanpa internet, data di tangan sendiri.
8. **Laporan harian otomatis + selisih langsung terlihat** (BukuWarung, Catatan Keuangan Chad) — masuk − keluar = sisa, tanpa dihitung manual.
9. **Gratis tanpa iklan** (Wallet) — tanpa iklan, tanpa pop-up tawaran berbayar.
10. **Kalkulator mini di form input** (Catatan Keuangan Chad) — hitung langsung di tempat.

### MODIFIKASI — yang diubah/ditambah khusus buat keluarga bos

1. **Dompet rumah tangga, bukan dompet dagang** — Belanja, Tagihan, Tabungan. Tiga dompet ini yang dibuka pertama kali; tidak ada dompet lain yang membingungkan.
2. **Bahasa Indonesia penuh + tanpa istilah akuntansi** — kata yang dipakai: Uang Masuk, Uang Keluar, Sisa Uang, Belanja, Tagihan, Tabungan. Tidak ada "reconcile", "net worth", "cash flow", "envelope" di layar.
3. **Gratis penuh — berbagi suami-istri gratis.** Lawan: Spendee, Wallet, dan Monarch mengunci berbagi di paywall. Di sini berbagi adalah fitur inti, bukan fitur berbayar.
4. **Catat manual super cepat — tanpa bank sync.** Lawan: YNAB, Monarch, dan Wallet menjual bank sync yang tidak jalan di bank Indonesia. Kita tidak menjual janji itu sama sekali — catat manual yang cepat adalah fiturnya.
5. **Tanpa kartu kredit untuk apa pun.** Lawan: Monarch mewajibkan kartu untuk trial. Di sini tidak ada trial, tidak ada kartu, tidak ada tagihan kejutan.
6. **Offline-first — jalan tanpa internet.** Lawan: Monarch cloud-first, Spendee menggantung tanpa internet. Di sini pencatatan jalan penuh tanpa internet; sinkron hanya saat ada internet.
7. **Data di tangan sendiri — lokal + backup Drive sendiri, tanpa akun wajib.** Lawan: Wallet dan Monarch mewajibkan akun, data di cloud, dan Wallet bisa menghapus data setelah akun tidak aktif 6 bulan. Di sini tidak ada akun yang bisa dihapus sepihak.
8. **Pengingat tagihan rumah tangga menyatu dengan dompet Tagihan** — listrik, air, internet, sekolah anak: tanggal + jumlah + pengingat, langsung dari dompet Tagihan.
9. **Peran anak: anak bisa lihat, tidak bisa ubah** — sederhana, tanpa sistem peran yang rumit.
10. **Dipotong demi simpel** — lihat daftar CUT di bawah. Lebih sedikit fitur, semuanya gampang dipakai.
11. **Desain premium** — lihat bagian desain di bawah. Terasa seperti aplikasi berbayar mahal, padahal gratis.

### Di mana tiap aplikasi KALAH dari standar terbaik (rekap)

| Aplikasi | Kalah terbesar vs standar |
|---|---|
| Goodbudget | Saldo tidak bisa dipercaya sejak update Agt 2026 (angka salah, transaksi hantu, data hilang); Inggris saja; gratis cuma 1 akun |
| YNAB | $109/thn tanpa free plan; 2–3 bulan belajar metode; bank sync tidak mencakup Indonesia; transaksi dobel kronis |
| Monarch | Trial wajib kartu (bos tidak punya kartu); $99,99/thn; cloud-first (tanpa offline); bank sering putus koneksi |
| Honeydue | Inggris saja, tanpa IDR; bank sync mati di Indonesia; seperti ditinggalkan pembuatnya; ada iklan |
| Money Lover | Anggaran dompet bersama TIDAK bisa dibagi; gratis cuma 1 dompet; Premium Rp399rb; insiden kebocoran data dompet bersama 2023 |
| Finansialku | Aplikasi sudah ditarik (Agt 2023) — tidak bisa dipakai sama sekali |
| FamilyJar | 0 rating, developer solo, belum terbukti; gratis cuma 3 kategori bersama; Pro $89,99/thn |
| Spendee | Redesign v6 rusak: number pad lag 1+ detik/digit, data hilang, kategori hilang; berbagi berbayar; bank sync tidak mencakup Indonesia |
| Wallet | Bank sync tidak mencakup Indonesia (bukti langsung); berbagi berbayar; akun wajib; forced logout pernah menghapus data bertahun-tahun; hapus data setelah 6 bulan tidak aktif |
| Monefy | Tanpa Bahasa Indonesia; Premium ~Rp590rb/thn; sync keluarga rawan konflik; pembeli Pro lama kehilangan haknya |
| BukuWarung | Bukan aplikasi keuangan rumah tangga; data di server + wajib KTP/selfie; ada bukti data hilang; tanpa berbagi suami-istri yang rapi |
| Catatan Keuangan (Chad) | Istri tidak bisa ikut mencatat (single-user); ada iklan; data tidak dienkripsi; bug input saat data aktif |

---

## Desain: Simpel, Elegant, Premium (arahan bos)

Aplikasi harus **SIMPEL tapi ELEGANT dan kelihatan PREMIUM** — terasa seperti aplikasi berbayar mahal, padahal gratis.

### SIMPEL — sedikit layar, sedikit tombol

- **Lima layar saja:** Beranda, Catat, Dompet, Tagihan, Laporan. Tidak ada layar keenam.
- **Satu aksi utama per layar.** Beranda = lihat sisa uang. Catat = catat transaksi. Tidak ada layar yang memaksa bos memilih 5 hal sekaligus.
- **Tombol besar, sedikit jumlahnya.** Satu tombol utama yang besar (tombol "+" catat) + tombol sekunder yang jelas. Tidak ada deretan ikon kecil yang harus ditebak.
- **Tidak ada menu tersembunyi yang penting.** Semua yang dipakai tiap hari terlihat di layar utama. Pengaturan boleh tersembunyi — fitur harian tidak boleh.
- **Tidak ada yang membingungkan.** Kalau istri dan bos harus bertanya "ini tombol apa", tombol itu salah.

### ELEGANT — tipografi bersih, jarak lega, warna tenang

- **Tipografi bersih dan rapi:** satu keluarga huruf untuk seluruh aplikasi. Hierarki jelas: angka sisa uang paling besar dan paling tebal; label kecil dan tipis di bawahnya; keterangan abu-abu. Tidak ada 4 jenis huruf dalam satu layar.
- **Jarak antar elemen lega:** ruang kosong (whitespace) yang cukup antar kartu dan antar baris. Elemen tidak menempel satu sama lain. Layar boleh terlihat "kosong" — itu elegan, bukan kurang isi.
- **Warna tenang dan tidak norak:** palet netral (putih/abu-abu gelap) + SATU warna aksen. Tidak ada pelangi, tidak ada warna neon, tidak ada latar bergradasi ramai.
- **Angka besar mudah dibaca:** angka sisa uang adalah elemen terbesar di layar — terbaca dari jarak lengan tanpa kacamata. Pemisah ribuan jelas (Rp1.250.000, bukan 1250000). Uang Masuk hijau tenang, Uang Keluar merah tenang — bukan hijau/merah menyala.

### PREMIUM — terasa seperti aplikasi berbayar mahal

- **Tanpa iklan, tanpa pop-up, tanpa elemen murahan.** Tidak ada banner, tidak ada pop-up "Upgrade ke Premium", tidak ada tombol berbayar yang menyamar. Aplikasi gratis yang menampilkan tawaran berbayar di tiap buka terasa murahan — itu yang dilakukan Spendee, Monefy, dan Wallet, dan itu yang dikeluhkan pengguna mereka.
- **Mode gelap yang dirancang serius.** Bukan sekadar membalik warna terang: palet gelap yang tenang, kontras terjaga, angka tetap terbaca, grafik tetap jelas di mode gelap. Mode gelap adalah mode utama kedua, bukan mode darurat.
- **Animasi halus dan cepat, tidak berlebihan.** Transisi antar layar di bawah 300ms, tanpa bounce berlebihan, tanpa efek yang memperlambat. Animasi hanya untuk memberi tahu "ini berhasil disimpan" — bukan untuk pamer.
- **Sentuhan kecil yang terasa mahal:** angka sisa uang berubah dengan animasi hitung saat transaksi disimpan; getar halus saat simpan berhasil; kartu dompet yang rapi dengan bayangan lembut (bukan garis tebal).

### Pola desain PREMIUM yang ditiru (dari aplikasi yang diteliti)

| Pola premium | Dari aplikasi | Kenapa terasa premium |
|---|---|---|
| Dashboard bisa diatur + satu angka "Flex" besar | Monarch | Satu angka, tampilan bersih, tidak ada distraksi — bos langsung tahu sisa uang |
| Satu angka "Ready to Assign" | YNAB | Fokus total pada satu angka; tidak ada chart yang berebut perhatian |
| Dashboard bisa diatur + grafik cash-flow yang tenang | Wallet by BudgetBakers | Grafik rapi, warna tenang, informasi lengkap tanpa berisik |
| Pie chart sederhana + angka besar di layar utama | Monefy | Satu chart, satu angka — langsung paham dalam 1 detik |
| Tanpa iklan, tampilan tenang | FamilyJar | Tidak ada yang mengganggu mata — bersih dari atas sampai bawah |
| Satu angka "sisa boleh belanja hari ini" | Spendee (sebelum v6) | Satu angka harian yang langsung menjawab pertanyaan bos |
| Daftar harian + selisih langsung terlihat | Catatan Keuangan (Chad) | Rapi seperti buku kas — tidak ada hiasan yang tidak perlu |

### Pola desain MURAHAN yang dihindari (dari aplikasi yang diteliti)

| Pola murahan | Dari aplikasi | Kenapa terasa murahan |
|---|---|---|
| Pop-up tawaran berbayar di tiap buka aplikasi — bahkan untuk yang sudah bayar | Spendee v6, Monefy, Wallet | Aplikasi yang sudah dibayar masih meminta uang = tidak menghargai pengguna |
| Home dipenuhi chart + badge bundar, transaksi cuma muat sedikit sebelum scroll | Spendee v6 | Terlalu ramai — mata tidak tahu harus melihat apa dulu |
| Iklan di aplikasi keuangan | Catatan Keuangan (Chad), Honeydue | Iklan di layar uang keluarga terasa tidak aman dan tidak serius; iklan bahkan diduga memblokir input (Chad) |
| Number pad lag 1+ detik per digit, digit hilang saat ketik cepat | Spendee v6 | Aplikasi yang lambat saat ketik angka terasa rusak, bukan premium |
| Mata uang reset ke USD/GBP tiap entri baru | Spendee v6 | Ceroboh — aplikasi tidak ingat pilihan pengguna |
| Menu makin ramai (PPOB, QRIS, pinjaman, EDC, poin, promo) | BukuWarung | Terlalu banyak hal yang tidak dipakai — layar terasa seperti pasar, bukan aplikasi keuangan |
| Huruf kecil, angka kecil, informasi berdesakan | Spendee v6 (transaksi sedikit, scroll panjang) | Angka uang yang kecil dan berdesakan sulit dibaca dan terasa murahan |
| Data dipakai untuk iklan bertarget | Honeydue, Spendee, Wallet (analytics) | Aplikasi yang menjual data pengguna terasa tidak bisa dipercaya |

**Aturan desain yang mengikat:** setiap layar baru dicek dengan 3 pertanyaan — (1) Apakah istri dan bos langsung paham tanpa penjelasan? (2) Apakah layar ini terlihat tenang dan rapi? (3) Apakah ada elemen yang terasa murahan (iklan, pop-up, warna ramai, huruf kecil)? Kalau satu saja jawabannya tidak, layar itu diperbaiki dulu sebelum lanjut.

---

## Standar Tanpa Cacat + rencana pengujian

### Daftar cacat & bug yang WAJIB dihindari (dikumpulkan dari review semua aplikasi)

| Cacat / bug | Aplikasi yang mengalaminya | Dampak buat bos |
|---|---|---|
| Saldo salah / tidak cocok dengan transaksi | Goodbudget (Agt 2026), Wallet, Spendee | Angka sisa uang tidak bisa dipercaya — cacat paling fatal |
| Transaksi dobel | Spendee (bug transaksi berulang), YNAB (duplikat bank sync) | Uang keluar tercatat 2x — saldo jadi salah |
| Data hilang setelah update / reinstall / logout | Spendee, Wallet, BukuWarung, Monefy | Catatan bertahun-tahun hilang — tidak bisa diterima |
| Sinkron diam-diam berhenti tanpa peringatan | Money Lover (dompet bersama), Wallet (bank putus) | Bos kira data sudah sinkron, ternyata tidak |
| Sinkron beda antar HP | Monefy (file sync konflik) | Angka di HP bos beda dengan HP istri |
| Crash saat buka / setelah update | Spendee v6, Catatan Keuangan (Chad), Wallet | Tidak bisa mencatat saat dibutuhkan |
| Number pad lag / digit hilang saat ketik | Spendee v6 (1+ detik/digit) | Mencatat 1 transaksi bisa makan waktu bermenit-menit |
| Tanggal salah | Spendee (date picker 5 tahun ke belakang) | Transaksi tercatat di tanggal yang salah |
| Tagihan berulang tercatat berkali-kali | Spendee | Tagihan yang sama muncul berkali-kali |
| Premium dibayar tapi tidak aktif | Monefy (Pro hilang), Wallet (paywall) | Sudah bayar, fitur tetap terkunci |
| Iklan memblokir input | Catatan Keuangan (Chad) | Gagal mencatat saat data seluler aktif |
| Pop-up berbayar di tiap buka aplikasi | Spendee, Monefy, Wallet | Mengganggu tiap hari, bahkan untuk yang sudah bayar |
| Kategori hilang / jadi null setelah update | Spendee v6 | Kategori yang sudah dibuat lenyap |
| Transfer antar dompet tidak tersimpan / edit transfer me-reset akun | Monefy (bug sejak 2023) | Pindah uang antar dompet jadi salah catat |
| Forced logout menghapus data | Wallet | Dipaksa login ulang, data bertahun-tahun hilang |
| Akun tidak aktif 6 bulan → data dihapus | Wallet | Lupa buka 6 bulan, data hilang |
| Harga promo ≠ harga yang ditagih | Monefy | Harga yang ditampilkan beda dengan yang dibayar |

### QC independen sebelum serah terima (Standar Tanpa Cacat)

Sebelum aplikasi diserahkan ke bos, harus lolos QC independen — diperiksa oleh pihak yang tidak ikut membangun:

1. **Angka harus cocok persis.** Pemasukan − pengeluaran = sisa uang, sampai rupiah. Diuji dengan transaksi acak (angka aneh seperti Rp137.500, Rp2.000.000, Rp99.999) — tidak boleh selisih Rp1 pun.
2. **Tidak ada tombol mati.** Setiap tombol di setiap layar ditekan dan harus melakukan sesuatu. Tombol yang tidak berfungsi = gagal QC.
3. **Tidak ada data hilang.** Update aplikasi, hapus-instal-ulang, logout-login — data harus tetap utuh. Kalau satu transaksi hilang, gagal QC.
4. **Tidak ada transaksi dobel.** Transaksi berulang, sinkron dua HP, dan edit transaksi tidak boleh melahirkan duplikat.
5. **Tanggal benar.** Transaksi tercatat di tanggal yang dipilih, bukan tanggal hari ini atau 5 tahun lalu.
6. **Dites di HP Android kelas menengah.** Bukan di HP flagship. Buka < 2 detik, tanpa lag saat ketik angka.
7. **Dites offline.** Matikan internet — semua pencatatan harus tetap jalan; sinkron hanya saat internet kembali.
8. **Tes dua HP (suami-istri).** Istri mencatat di HP-nya, bos melihat angka yang sama di HP-nya — tanpa selisih, tanpa duplikat.

### Rencana pengujian (tiap fitur dites, tidak diserahkan sebelum semua tes lolos)

- **Angka dihitung ulang manual:** tiap fitur yang menampilkan angka (sisa uang, total harian, total bulanan, sisa dompet) dihitung ulang dengan kalkulator di luar aplikasi, lalu dibandingkan. Harus cocok persis.
- **Tambah–ubah–hapus transaksi dicoba:** tambah 10 transaksi, ubah 3, hapus 3 — saldo akhir harus cocok dengan hitungan manual.
- **Dicoba di HP Android:** di HP Android kelas menengah (bukan emulator saja), dengan data seluler aktif dan mati, dengan sinyal lemah.
- **Dicoba berdua:** dua HP mencatat bergantian — tidak boleh ada duplikat, tidak boleh ada angka yang beda.
- **Dicoba update & reinstall:** update ke versi baru, hapus lalu instal ulang + restore backup — data harus utuh.
- **Dicoba mode gelap & terang:** semua layar dibaca di kedua mode — angka tetap terbaca, kontras terjaga.
- **Prinsip:** fitur sedikit tapi semuanya jalan tanpa bug, lebih baik daripada banyak fitur tapi ada bugnya. Tidak ada serah terima sebelum semua tes lolos.

---

## Rekomendasi fitur prioritas

### MUST-HAVE (wajib ada di versi pertama)

1. Catat transaksi ≤ 3 ketukan (target 2 ketukan) + ketik bebas.
2. Angka "Sisa Uang" besar di beranda — buka aplikasi langsung terlihat.
3. Dompet Belanja / Tagihan / Tabungan — tiap dompet punya saldo sendiri.
4. Kategori datar Bahasa Indonesia (bisa ubah nama) — tanpa subkategori.
5. Total harian / mingguan / bulanan + selisih langsung terlihat.
6. Cari + ubah + hapus transaksi.
7. Pengingat tagihan (listrik, air, internet, sekolah anak) menyatu dengan dompet Tagihan.
8. Berbagi suami-istri gratis — sinkron, tanpa paywall.
9. Offline-first + data lokal + backup/restore ke Drive sendiri.
10. Kunci PIN / sidik jari.
11. Tanpa iklan, tanpa langganan, tanpa pop-up tawaran berbayar.
12. Bahasa Indonesia penuh.
13. Widget quick-add.
14. Ekspor CSV / PDF.
15. Saldo harian terlihat (Daily Balance).
16. Kalkulator mini di form input.
17. Mode gelap yang dirancang serius.

### NICE-TO-HAVE (boleh menyusul setelah versi pertama stabil)

1. Target tabungan + progres (misal: tabungan anak, tabungan darurat).
2. Peringatan saat anggaran 75% terpakai.
3. "Sisa boleh belanja hari ini" (daily allowance).
4. Skor kesehatan keuangan (satu angka, pola Finansialku).
5. Lampiran foto struk (opsional, tidak wajib).
6. Transaksi berulang otomatis (misal: gaji masuk tiap tanggal 1).
7. Amplop tahunan untuk tagihan tahunan (misal: pajak, asuransi).
8. Pengingat catat jam 18:00.
9. Komentar di transaksi (suami-istri saling memberi catatan).
10. Peran anak: lihat saja, tidak bisa ubah.

### CUT — dipotong demi simpel (jangan dibangun)

- Bank sync (tidak jalan di bank Indonesia; sumber segala bug duplikat).
- Investasi / saham / crypto / net worth.
- Multi-mata uang (cukup Rupiah).
- Scan struk AI.
- MCP / API / integrasi AI eksternal.
- Perencanaan pensiun.
- Produk pinjaman.
- PPOB (isi pulsa, token listrik — bukan urusan aplikasi ini).
- QRIS / kasir.
- Logika kartu kredit.
- Laporan kompleks (cukup harian/mingguan/bulanan yang rapi).
- Subkategori.
- Iklan / paywall / akun wajib.
- Simulator pelunasan utang.
- Nilai rumah / kompensasi saham (fitur Monarch yang tidak relevan).

---

## Privasi & data — data keluarga disimpan di mana yang aman

### Pola terbaik (ditiru)

- **Lokal dulu.** Data tinggal di HP bos (pola Monefy, Catatan Keuangan, Digitalera). Aplikasi jalan penuh tanpa server.
- **Backup opsional ke Drive sendiri.** File backup milik bos, di akun Drive bos — bukan di server pembuat aplikasi.
- **Tanpa akun wajib.** Buka aplikasi langsung pakai, tanpa daftar, tanpa email, tanpa nomor HP.
- **Tanpa login bank.** Tidak ada kredensial bank yang disentuh sama sekali.
- **Tanpa data dijual, tanpa SDK iklan.** Tidak ada pihak ketiga yang menerima data keuangan keluarga.
- **Kunci PIN / biometrik + enkripsi saat disimpan.** Kalau HP hilang, data tidak bisa dibaca orang lain.
- **Ekspor kapan saja.** Data bisa dikeluarkan (CSV/PDF) kapan pun — bos tidak terkunci di aplikasi ini.

### Pola terburuk (dihindari)

- **Akun wajib + data di cloud** (Wallet, Monarch) — akun bisa dinonaktifkan sepihak; data di server orang lain.
- **Data dihapus setelah akun tidak aktif 6 bulan** (Wallet) — lupa buka setengah tahun, data hilang.
- **Forced logout menghapus data** (Wallet) — dipaksa login ulang, data bertahun-tahun hilang.
- **Verifikasi KTP + selfie** (BukuWarung) — data identitas keluarga tidak boleh diminta aplikasi pencatat uang.
- **Data dibagikan ke pengiklan / analytics** (Honeydue, Spendee, Wallet) — info finansial dibagikan ke pihak ketiga.
- **Insiden kebocoran data dompet bersama** (Money Lover 2023, sudah diperbaiki) — bukti nyata bahwa data di server bisa bocor.
- **Data tidak dienkripsi** (Catatan Keuangan Chad) — Play Store mencatat data tidak dienkripsi.
- **Kebijakan privasi tidak diperbarui sejak 2020** (Honeydue) — pembuatnya tidak lagi peduli privasi.

### Rekomendasi

Data tinggal di HP bos. Backup file milik bos (Drive sendiri / file lokal). Tidak ada server kita yang mengumpulkan data uang keluarga. Tidak ada analytics pihak ketiga pada data keuangan. Kalau suatu hari ada fitur cloud, itu harus opt-in (bos yang memilih), bukan default — dan bos bisa hapus semua data kapan saja.

---

## Kesimpulan

Tidak ada satu pun dari 12 aplikasi yang cocok buat bos. Yang paling dekat:

- **Goodbudget** — gratis, manual, metode amplop. Tapi saldo sedang tidak bisa dipercaya (angka salah sejak update Agt 2026) dan Inggris saja.
- **Money Lover** — paling dekat kedua (Bahasa Indonesia, widget, Daily Balance). Tapi anggaran dompet bersama tidak bisa dibagi — istri dan bos tidak bisa mengatur anggaran yang sama.
- **Wallet by BudgetBakers** — gratis terluas, tanpa iklan. Tapi berbagi berbayar, data di cloud, dan bank sync tidak mencakup Indonesia.

Aplikasi yang dibangun dari riset ini mengambil yang terbaik dari semuanya:

- **Catat 2 ketukan** (Monefy, FamilyJar) + **ketik bebas** (FamilyJar).
- **Satu angka "Sisa Uang"** (YNAB, Monarch, Spendee).
- **Gratis tanpa iklan** (Wallet, Goodbudget).
- **Berbagi suami-istri gratis** (FamilyJar, Honeydue).
- **Offline-first, data lokal** (Monefy, Catatan Keuangan).
- **Dompet Belanja / Tagihan / Tabungan** + **pengingat tagihan** + **Bahasa Indonesia penuh**.
- **Desain premium** — simpel, elegan, mode gelap serius, tanpa satu pun elemen murahan.

Dan aplikasi ini mengalahkan aplikasi berbayar tepat di titik mereka gagal buat bos: **gratis** (YNAB $109/thn, Monarch $99,99/thn), **Bahasa Indonesia** (semuanya Inggris kecuali yang lokal), **catat manual super cepat** (bukan bank sync yang tidak jalan di Indonesia), **offline-first** (bukan cloud-first), **tanpa kartu kredit** (bukan trial yang minta kartu), **tanpa jargon** (bukan metode yang butuh 2–3 bulan belajar), **data di tangan sendiri** (bukan di cloud yang bisa menghapus data sepihak).

---

## Sumber

**Perbandingan 2026 (dibaca penuh):**
- MoneyUnder30 — Best Budgeting Apps 2026 (YNAB, Monarch, Goodbudget, dkk.)
- Investopedia — Best Budgeting Apps 2026
- WalletHub — Best Budgeting Apps 2026
- The Ascent (Motley Fool) — Best Budgeting Apps for 2026
- Financer — Best Budgeting Apps of 2026
- WallStreetZen — Monarch vs YNAB vs Goodbudget 2026
- DoughRoller — Best Budgeting Apps 2026

**Perbandingan spesifik:**
- WealthyPot — Spendee review (cek 25 Nov 2026), Wallet by BudgetBakers review (cek 27 Nov 2026)
- ProdApps — Wallet by BudgetBakers review (skor 7,5/10), Spendee review (skor 5,9/10)
- Productivity-Apps — Spendee vs Money Lover, Wallet by BudgetBakers
- Softovator — Monefy review (19 Nov 2026)
- AppStanding — Wallet, Monefy, Spendee (rating 3 bulan terakhir)
- AppBrain — rating, unduhan, peringkat Play Store (semua aplikasi)
- Trustpilot — review Wallet, Spendee
- Rankia.id — Finansialku (penarikan aplikasi Agt 2023)
- Jurnal REMIK — studi ISO/IEC 25010 BukuWarung (Agu 2025, 85 pedagang kecil)
- Tesis UIR 2026 — komplain BukuWarung

**Halaman resmi:** goodbudget.com · ynab.com · monarchmoney.com · honeydue.com · moneylover.me · finansialku.com · familyjar.app · spendee.com · budgetbakers.com · monefy.me · bukuwarung.com · play.google.com (listing tiap aplikasi) · apps.apple.com (listing tiap aplikasi)

**Catatan harga:** kurs ilustratif Rp16.000–17.000/USD. Harga aplikasi berubah menurut wilayah, promo, dan tanggal cek — angka di riset ini dicatat dengan tanggal ceknya. Sebelum membangun, cek ulang harga di Play Store Indonesia.

## Catatan kejujuran (batas riset ini)

- Jumlah ketukan per transaksi adalah perkiraan dari klaim vendor dan review pengguna, bukan pengukuran langsung di HP — riset ini tidak mengoperasikan HP secara langsung. Angka ketukan harus diukur ulang saat aplikasi dibangun.
- Beberapa harga berbeda antar sumber (Spendee: 3 versi harga; Money Lover: beda per wilayah; Wallet: Lifetime $29,99 vs $59,99 menurut sumber). Semua dicatat apa adanya dengan sumbernya.
- FamilyJar tidak ditemukan listing Play Store-nya; angka rating/unduhan Android tidak bisa diverifikasi.
- Finansialku sudah ditarik dari toko aplikasi (Agt 2023) — hanya situs web yang tersisa.
- Status offline BukuWarung bertentangan antar sumber — perlu uji instal langsung.
- Tidak ada aplikasi yang dibangun, tidak ada kode yang ditulis, tidak ada akun/berlangganan yang dibuat selama riset ini.

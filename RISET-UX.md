# RISET UX — Aplikasi Keuangan Keluarga
**Tanggal:** 7 Desember 2026 • **Peneliti:** Thumbnail (UX) • **Status:** riset saja, aplikasi BELUM dibangun

**Standar bos yang dipakai sebagai pengukur:** SIMPEL + smooth + terbaik di kelasnya + kalahkan aplikasi berbayar + tanpa cacat + tanpa bug + TERBAIK DI DUNIA.
**Pengguna:** keluarga Indonesia — suami + istri + 1 anak, HP Android kelas menengah, Bahasa Indonesia, catat manual, gratis, tanpa kartu.

---

## 1. Perbandingan alur & tampilan aplikasi top

### 1.1 Berapa ketukan untuk catat 1 pengeluaran?

| Aplikasi | Ketukan | Alur | Catatan |
|---|---|---|---|
| **Monefy** | **2** | Tap ikon kategori di pie chart → ketik jumlah di keypad kalkulator → simpan | Tercepat yang diteliti. "Tap a category icon, type the amount, and you're done, quick enough to do at the register." |
| **Spendee** | 3–4 | Tap + → jumlah → kategori → simpan | Desain modern, tapi redesign 2026 bikin aplikasi laggy dan buggy. |
| **Money Lover** | 4 | Tap + di bawah → pilih jenis (masuk/keluar) → jumlah + kategori → Simpan | Sekali catat ±10 detik. Widget Android: 4 ketukan (mulai, jumlah, akun, kategori). |
| **Goodbudget** | 4–5 | Tap + → jumlah → pilih amplop → simpan | Ada saran penerima & amplop otomatis dari kebiasaan; ada widget Android untuk belanja yang sering diulang. |
| **FamilyJar** | "beberapa ketukan" | Ketik "45 ribu belanja" ke asisten → tap Konfirmasi (atau cara manual biasa) | Kurva belajar rendah; kategori bersama + pribadi berdampingan. |
| **Finansialku** | 6–7 | Menu Transaksi → + → Uang Keluar → isi tanggal, jumlah, kategori, dari rekening, keterangan → centang | Paling banyak ketukan. Wajib buat "rekening bayangan" dulu sebelum bisa mencatat apa pun. |
| **YNAB** | hitungan detik, tapi makin banyak ketukan | Buka aplikasi → (sekarang mendarat di tab Home berisi tugas & tips, BUKAN rencana anggaran) → tambah transaksi | Redesign berulang sejak Sep 2025 terus menambah ketukan: kontrol disembunyikan di balik "Show more", jumlah hanya muncul kalau kategori diketuk. |
| **Monarch** | tidak dipublikasikan | Dashboard → Transactions → tambah | Fokusnya bukan catat manual cepat, melainkan sinkronisasi bank otomatis (tidak relevan buat bos — bank Indonesia tidak tersambung). |

**Pelajaran utama:** aplikasi yang dipakai tiap hari dimenangkan atau dikalahkan oleh jumlah ketukan. Tiga alasan orang berhenti pakai aplikasi anggaran: setup rumit, terlalu banyak ketukan untuk catat 1 pengeluaran, dan tampilan yang bikin merasa bersalah. Target aplikasi kita: **2 ketukan seperti Monefy, maksimal 3**.

### 1.2 Isi layar utama (home screen)

| Aplikasi | Yang tampil di layar utama | Penilaian |
|---|---|---|
| **Monefy** | Pie chart pengeluaran + ikon kategori warna-warni di sekelilingnya + tombol besar Masuk/Keluar. Persentase tiap kategori langsung kelihatan. | Paling cepat dibaca secara visual. Kekurangan: **nama kategori TIDAK tampil di layar utama** — pengguna baru harus hafal gambarnya. |
| **Goodbudget** | Daftar amplop (Belanja, Sewa, dll.) + bar warna: hijau = masih ada uang, merah = habis. | Jelas, tapi tampilan ketinggalan zaman: header hijau di atas daftar abu-abu-putih polos, **huruf kecil dan kontras rendah, di beberapa HP Android teksnya tumpah keluar**. |
| **YNAB** | Dulu: rencana anggaran. Sekarang (sejak redesign): tab Home berisi tugas, tips, dan kategori yang di-pin — rencana anggarannya tidak langsung tampil dan tidak bisa diubah. | Contoh TERBURUK: layar utama tidak menjawab "sisa uangku berapa". Angka diganti ikon lingkaran kecil; jumlah hanya muncul setelah ketuk kategori. |
| **Monarch** | Total kekayaan bersih di atas + grafik tren, ringkasan masuk/keluar bulan ini, status kategori anggaran, transaksi terakhir, tagihan mendatang — dalam satu scroll. 5 bagian: Dashboard, Transactions, Budget, Recurring, Investments. | Dashboard tercantik di kategori ini: tipografi bersih, ruang kosong lega, kode warna halus, animasi mulus. Tapi: terlalu banyak untuk keluarga yang hanya butuh "sisa uang berapa". |
| **Money Lover** | Ringkasan pengeluaran di Home + tab Transaksi, Anggaran, Tagihan. Multi-dompet (satu dompet untuk belanja rumah, satu untuk tabungan, dst). | Seimbang: lengkap tapi tidak mengintimidasi. Kekurangan: desain Android belum Material You (iPhone sudah Liquid Glass), dan versi gratis ada iklan banner. |
| **FamilyJar** | Amplop bersama + amplop pribadi berdampingan; kategori berikon; grafik pengeluaran per kategori + tren bulanan. | Paling dekat dengan kebutuhan bos: yang bersama kelihatan berdua, yang pribadi hanya pemiliknya yang lihat. |
| **Finansialku** | Menu utama: Rekeningku, Transaksi, Anggaran, dll. Widget HP menampilkan saldo rekening + tombol +. | Fungsional, tapi pencatatan tersebar di banyak menu; pengguna baru harus paham dulu konsep "rekening bayangan". |

### 1.3 Cara tambah kategori / dompet

| Aplikasi | Caranya | Penilaian |
|---|---|---|
| Monefy | Tambah kategori dari pengaturan; set ikon + warna. Set kategori default kecil — donasi, tagihan air, biaya visa akhirnya berbagi ikon yang "paling dekat". | Cepat, tapi kategori mudah kehabisan ikon yang pas. |
| Money Lover | Menu kiri → Categories → tambah + pilih ikon. Subkategori 1 level. | Mudah; ada ikon custom (sebagian berbayar). |
| Goodbudget | Tambah amplop: pilih jenis (Bulanan/Tahunan/Target), beri nama, isi target jumlah. | Jelas; jenis amplop tahunan & target adalah ide bagus untuk ditiru (mis. THR, biaya sekolah). |
| YNAB | Tambah kategori di dalam grup kategori; harus paham dulu metode zero-based ("beri setiap rupiah tugas"). | Paling berat dipelajari; butuh video & panduan. |
| FamilyJar | Kategori bersama vs pribadi; amplop Bulanan, Tahunan, atau Rolling (tidak pernah reset — menumpuk untuk liburan/mobil). | Model amplop 3 jenis ini paling cocok buat keluarga. |
| Finansialku | Buat rekening dulu (kas, bank, dll.), baru bisa pilih "dari rekening mana" saat mencatat. | Hambatan setup terbesar; jangan ditiru. |

---

## 2. Desain visual: warna, angka, keterbacaan

### 2.1 Aturan keras dari audit UI aplikasi keuangan (dpopstudio, 2026)

1. **Satu angka menguasai puncak layar.** Angka utama (sisa uang) ukuran 34–40 pt, semua yang lain ≤15 pt. "If two numbers compete at the same size, one of them is wrong." Angka Rp 1.284.903,55 yang panjang **tidak boleh terpotong atau disingkat dengan "..."** — uang yang terpotong lebih buruk daripada uang yang kecil. Tipografi fluid mencegah angka Rupiah terpotong di layar kecil.
2. **Angka tabular, rata kanan.** Digit proporsional membuat kolom jumlah terlihat berantakan (angka 1 lebih sempit dari 8) sehingga sulit membandingkan. Semua jumlah memakai angka tabular dan kolom jumlah rata kanan.
3. **Warna membawa arah, bukan makna sendirian.** Hijau = masuk, merah = keluar saja tidak cukup: gagal untuk ~1 dari 12 pria buta warna merah-hijau, dan gagal di bawah sinar matahari. Setiap jumlah bertanda WAJIB punya tanda +/− atau panah, selain warna. Teks di atas putih harus kontras minimal 4,5:1 — hijau terang #22C55E (2,3:1) TIDAK boleh untuk teks, gelapkan ke sekitar #15803D (~5:1).
4. **Progress anggaran butuh 3 status, bukan 2:** aman, mendekati (mulai 80%), terlampaui — masing-masing dengan LABEL yang berbeda, bukan hanya perubahan warna. Sediakan juga status kosong untuk kategori yang belum diberi batas.
5. **Grafik butuh cadangan tabel + target sentuh.** Donat 7 irisan dengan label 10 pt tidak terbaca; irisan 4% tidak bisa diketuk jari. Setiap grafik wajib ada versi daftar angkanya.
6. **Target sentuh minimal 44×44 pt (WCAG).** Tombol dan baris yang lebih kecil dari itu bikin salah ketuk — fatal di aplikasi uang.
7. **Mode gelap bukan sekadar warna dibalik.** Latar hitam OLED pekat bikin silau dan capek saat mencatat malam hari. Pakai abu gelap berlapis (kartu ~12% terang, lembar aksi ~18% terang). Token warna semantik (masuk/keluar/peringatan) harus konsisten di semua layar.
8. **Tiga status data wajib dirancang:** data normal, gagal sebagian (mis. sinkronisasi gagal), dan kosong (belum ada transaksi) — jangan biarkan layar kosong tanpa penjelasan.

### 2.2 Mode gelap & terang di aplikasi yang diteliti

| Aplikasi | Mode gelap | Penilaian |
|---|---|---|
| Monarch | Ada di semua platform, "beautifully implemented — not an afterthought", hierarki visual tetap terjaga. | Standar yang harus ditiru. |
| Monefy | Ada, tapi **mode gelap hanya untuk Premium (berbayar)** — padahal banyak orang membukanya malam hari atau di mobil. | Pola TERBURUK: fitur kenyamanan dasar dikunci di balik bayaran. Aplikasi kita: mode gelap GRATIS. |
| Goodbudget | Tampilan lama, kontras rendah; tidak ada catatan mode gelap yang menonjol. | Jangan ditiru. |
| Money Lover | iPhone: Liquid Glass cantik. Android: belum Material You — ketinggalan. | Android harus dapat perhatian yang sama dengan iPhone. |

### 2.3 Warna & suasana

- **Monarch:** tenang dan dewasa, warna halus, emoji kategori bisa diganti. Paling enak dipandang.
- **Monefy:** ikon warna-warni di sekeliling pie chart — ceria dan cepat dikenali, tapi terlihat kuno dibanding aplikasi baru.
- **Goodbudget:** hijau + abu-abu-putih polos, datar, membosankan.
- **Finansialku:** fungsional, banyak menu, tidak ada ciri visual yang kuat.
- **Keputusan buat aplikasi kita:** tenang seperti Monarch + ikon berwarna seperti Monefy (ikon membantu istri & bos yang membaca cepat), latar bersih, ruang kosong lega, animasi halus tapi singkat (jangan animasi pembuka yang tidak bisa di-skip seperti YNAB).

---

## 3. Keluhan tampilan terbanyak di review Play Store

### 3.1 Iklan — keluhan nomor 1 di semua aplikasi gratis
- **Money Flow (rating 4,1):** "It was just non-stop ads. I still don't know what the app actually does... every time you clicked on anything, it's just an ad."
- **Budget Note (rating 3,81):** "So many ads. I couldn't even set it up within 10 minutes because 8 minutes were ads." / "I can't even get into the app because of the amount of adverts."
- **Spend Wise:** "Ads everywhere. Just installed, and there were like 5 ads before I can even reach the money manager, the moment I clicked add expense another video ads was shown."
- **Fortune City (2 juta install):** iklan makin banyak di tier gratis; bahkan **"ADs are available even with premium subscription"** — pengguna membayar untuk menghilangkan iklan tapi iklan tetap muncul.
- **Money Lover gratis:** iklan banner di bawah aplikasi.
- **Honeydue:** gratis tapi ada iklan, tanpa tier berbayar untuk menghilangkan iklan.
- **Keputusan buat aplikasi kita: TANPA IKLAN SAMA SEKALI.** Ini satu-satunya cara mengalahkan aplikasi gratis lain — dan bos sudah menetapkan gratis. Iklan di aplikasi uang bukan cuma mengganggu, tapi menutupi angka dan bikin salah ketuk.

### 3.2 Redesign yang merusak (bukan memperbaiki)
- **YNAB (2025–2026):** redesign berulang menyembunyikan hal yang biasa dipakai — tab Home berisi tugas bukan angka, kontrol di balik "Show more", angka diganti ikon lingkaran, teks mengecil, intro animasi tidak bisa di-skip, bahkan pop-up jualan buku ke pelanggan berbayar. Rating desain turun ke 6,5. Tombol "Ready to Assign" kadang tidak merespons; aplikasi Android terasa lambat sejak redesign Home.
- **Spendee (redesign 2026):** "left it laggy and buggy" — widget Android hilang bertahun-tahun, fitur "uang saku harian" tidak lagi menyesuaikan dengan pengeluaran.
- **Goodbudget (update awal Agustus 2026):** update merusak backup & sinkronisasi berhari-hari, transaksi hilang, dan sejak itu total amplop tidak lagi cocok dengan jumlahnya. Angka yang tidak bisa dipercaya = aplikasi keuangan yang mati.
- **Monarch (musim panas 2026):** aplikasi melambat; satu ketukan butuh detik untuk merespons, ketuk dua kali membuka layar yang sama berkali-kali. Perbaikan datang, tapi kepercayaan sempat turun.
- **Keputusan: JANGAN PERNAH redesign tampilan yang sudah dipakai tiap hari tanpa alasan kuat. Kalau ada update, angka & alur lama tidak boleh berubah. Setiap rilis dites dulu: angka tetap cocok, tombol tetap merespons, tidak ada layar yang mendadak lambat.**

### 3.3 Keluhan tampilan lain yang berulang
- **Teks kecil / kontras rendah:** Goodbudget (huruf kecil, kontras rendah, teks tumpah di HP Android).
- **Fitur penting tersembunyi:** YNAB (di balik "Show more"), Budge (fungsi utang tersembunyi, "doesn't show on front page"), Goodbudget (tugas penting hanya bisa di website, bukan di aplikasi Android).
- **Aplikasi berat & lambat:** Money Lover 279 MB (berat untuk HP dengan memori kecil); Monefy ringan 54 MB dan terasa cepat — patokan ukuran kita: **ringan seperti Monefy, maksimal puluhan MB, bukan ratusan MB**.
- **Bug tampilan/data yang bertahun-tahun tidak diperbaiki:** Monefy — edit transfer mereset akun sumber & tujuan (sejak 2023, masih ada musim semi 2026); layar passcode berhenti merespons (Juni 2026); sinkronisasi Dropbox berhenti (Nov 2026).
- **Fitur dijanjikan tapi tidak ada:** Budge — situs bilang pengguna premium bisa sambung bank, di aplikasi tidak ada opsinya sama sekali; refund ditolak.
- **Notifikasi tidak jalan:** Fortune City — notifikasi diaktifkan tapi tidak pernah muncul, pengguna lupa mencatat.

---

## 4. Pola UX TERBAIK yang wajib ditiru

1. **Entri 2 ketukan ala Monefy.** Tap ikon kategori → ketik jumlah di keypad kalkulator bawaan → selesai. Catatan melengkapi otomatis dari entri sebelumnya, jadi belanja yang berulang tinggal 2 ketukan. Keypad kalkulator di dalam aplikasi (bukan keyboard HP) mempercepat entri dan mengurangi salah ketik. Ini pola tercepat yang diteliti (10 juta+ unduhan, rating Play Store 4,0 dari ~195 ribu review; App Store 4,7).
2. **Satu angka besar di puncak layar ala Monarch + aturan audit UI.** Sisa uang bulan ini ukuran 34–40 pt di puncak layar utama; masuk vs keluar bulan ini di bawahnya dengan huruf kecil. Angka tabular, rata kanan, tanda +/− selalu ada selain warna, kontras ≥4,5:1. Mode gelap dirancang serius dan GRATIS (Monarch), bukan dikunci di balik bayaran (Monefy).
3. **Amplop bersama + pribadi ala FamilyJar & Goodbudget.** Dompet bersama (belanja, tagihan) kelihatan berdua; dompet pribadi hanya pemiliknya yang lihat. Amplop 3 jenis: Bulanan (belanja), Tahunan (biaya sekolah, asuransi — disisihkan per bulan), Rolling/menumpuk (tabungan, tidak pernah reset). Bar 3 status (aman / mendekati 80% / terlampaui) dengan label kata, bukan hanya warna.
4. **Widget layar utama ala Money Lover & Goodbudget.** Catat pengeluaran dari layar utama HP tanpa membuka aplikasi penuh — menghilangkan satu langkah yang diam-diam membunuh kebiasaan mencatat. Saldo juga bisa dilihat dari widget.
5. **Saldo berjalan yang langsung kelihatan ala Fudget.** Setiap entri langsung menunjukkan sisa uang — tidak perlu pindah layar untuk tahu "tinggal berapa".
6. **Multi-dompet ala Money Lover.** Satu dompet untuk belanja rumah, satu untuk tagihan, satu untuk tabungan — masing-masing dengan saldo sendiri, bisa dipindah antar dompet.
7. **Setup di bawah 2 menit.** Aplikasi tersimpel (Finny, 1Money) selesai setup dalam <2 menit. Jangan meniru Finansialku yang mewajibkan buat rekening bayangan dulu sebelum mencatat apa pun.

## 5. Pola UX TERBURUK yang wajib dihindari

1. **Layar utama berisi tugas/tips, bukan angka (YNAB 2026).** Pengguna membuka aplikasi keuangan untuk tahu sisa uang — bukan membaca tips. Layar utama WAJIB angka, bukan konten.
2. **Menyembunyikan angka di balik ketukan (YNAB 2026).** Jumlah hanya muncul kalau kategori diketuk; progress bar diganti ikon lingkaran kecil. Jangan pernah mengurangi jumlah angka yang kelihatan demi "tampilan bersih".
3. **Iklan apa pun, di mana pun (Money Flow, Budget Note, Spend Wise, Fortune City).** Iklan menutupi angka, muncul di tiap ketukan, bahkan tetap ada setelah membayar. Aplikasi kita: nol iklan.
4. **Mode gelap berbayar (Monefy).** Kenyamanan dasar bukan fitur premium.
5. **Teks kecil, kontras rendah, teks tumpah (Goodbudget).** Di HP Android kecil, teks harus besar, kontras ≥4,5:1, dan angka panjang (Rupiah) tidak boleh terpotong.
6. **Redesign yang mengubah alur harian (YNAB, Spendee 2026).** Sekali pengguna hafal alurnya, jangan diubah. Update tidak boleh menambah ketukan, menyembunyikan kontrol, atau memperlambat aplikasi.
7. **Tombol kecil & target sentuh di bawah 44×44 pt.** Salah ketuk di aplikasi uang = salah catat = angka tidak cocok.
8. **Fitur penting hanya di website / tersembunyi (Goodbudget, Budge).** Semua yang dibutuhkan keluarga harus ada di aplikasi Android, maksimal 2 ketukan dari layar utama.
9. **Aplikasi berat & lambat (Money Lover 279 MB; Monarch & YNAB yang melambat setelah update).** Ringan seperti Monefy (54 MB), buka langsung ke angka, catat tanpa loading.
10. **Update yang merusak angka (Goodbudget Agustus 2026: total amplop tidak cocok; YNAB: penyesuaian rekonsiliasi otomatis yang tidak bisa dimatikan, selisih >$2.000).** Angka adalah kepercayaan. Satu angka salah = aplikasi tidak dipakai lagi.

---

## 6. Usulan struktur layar aplikasi kita — MAKSIMAL 3 LAYAR UTAMA

Prinsip: **buka aplikasi → langsung tahu sisa uang → catat dalam 2 ketukan → selesai.** Tidak ada menu tersembunyi, tidak ada iklan, tidak ada login bank, tidak ada istilah akuntansi.

### Layar 1 — BERANDA (yang pertama & paling sering dibuka)
- **Puncak layar: SISA UANG BULAN INI — angka raksasa (34–40 pt), tabular, rata tengah, dengan tanda Rp yang jelas. Tidak terpotong, tidak disingkat.**
- Di bawahnya, huruf kecil (≤15 pt): Uang masuk bulan ini (+Rp …) • Uang keluar bulan ini (−Rp …).
- **3 kartu dompet** (ketuk untuk pindah dompet aktif): 🧺 Belanja Keluarga • 🧾 Tagihan • 💰 Tabungan. Tiap kartu: nama + sisa uang + bar 3 status (aman / mendekati 80% / habis) dengan label kata.
- Daftar transaksi hari ini (terbaru di atas): ikon kategori + nama + jumlah rata kanan (tabular, +/− dan warna).
- **Tombol + BESAR di tengah bawah (≥56×56 pt)** — satu ketukan ke Layar Catat.
- Mode gelap/terang gratis, bisa ganti otomatis mengikuti HP.
- Kosongkan layar dari: grafik besar, tips, promo, berita, iklan.

### Layar 2 — CATAT (satu-satunya alur yang harus sempurna)
- **Keypad angka besar bawaan aplikasi** (seperti kalkulator Monefy) — bukan keyboard HP yang kecil.
- **Ikon kategori besar di atas keypad** (Belanja, Makan, Transport, Tagihan, Lainnya, dll.) — tap 1 kategori, ketik jumlah, tap Simpan. Total 2–3 ketukan. Nama kategori SELALU tampil di bawah ikon (jangan meniru Monefy yang menyembunyikan nama).
- Dompet sudah terpilih otomatis (dompet aktif dari Beranda); bisa diganti dengan 1 ketukan.
- Keterangan/catatannya OPSIONAL — boleh kosong, jangan paksa isi.
- Setelah simpan: langsung kembali ke Beranda dengan **saldo baru langsung kelihatan** + animasi singkat (bukan pop-up iklan, bukan layar "berhasil" yang harus ditutup manual).
- Tombol "Kurangi/Ubah" untuk salah catat: edit 1 ketukan, hapus 2 ketukan, angka langsung cocok kembali.

### Layar 3 — DOMPET & LAPORAN (untuk melihat, bukan untuk tiap hari)
- Daftar semua dompet + saldo masing-masing.
- Per kategori bulan ini: bar sederhana + angka (berapa terpakai dari batasnya, status 3 warna + label).
- Riwayat lengkap per bulan (bisa geser bulan), dengan total masuk/keluar per bulan.
- Tagihan yang jatuh tempo minggu ini (pengingat sederhana, tanpa notifikasi yang tidak jalan).
- Pengaturan di bagian bawah layar ini (bukan menu terpisah): tambah/ubah kategori & dompet, mode gelap, backup data, bahasa Indonesia.

### Yang TIDAK ada di aplikasi kita (sengaja dibuang demi simpel)
- Sambung bank / kartu (tidak jalan di Indonesia; menambah risiko & bug).
- Grafik rumit (donat 7 irisan, Sankey) — cukup bar + angka; grafik hanya sebagai pelengkap di Layar 3.
- Investasi, saham, kripto, pinjaman, utang-piutang rumit.
- Chat, sosial, komunitas, konten edukasi.
- Iklan, langganan, pembelian dalam aplikasi.

---

## 7. Daftar cacat/bug tampilan dari review yang WAJIB dihindari

| # | Cacat / bug | Sumber | Dampak kalau terjadi di aplikasi kita |
|---|---|---|---|
| 1 | Iklan muncul di tiap ketukan, menutupi angka & tombol | Money Flow, Budget Note, Spend Wise (Play Store) | Pengguna tidak bisa mencatat; rating jatuh ke ~3,8 |
| 2 | Iklan tetap muncul walau sudah bayar premium | Fortune City | Kepercayaan hilang total |
| 3 | Total amplop/saldo tidak cocok setelah update | Goodbudget (Agu 2026) | Angka tidak dipercaya → aplikasi ditinggalkan |
| 4 | Penyesuaian saldo otomatis yang tidak bisa dimatikan, selisih besar | YNAB (2026) | Saldo berubah sendiri tanpa sepengetahuan pengguna |
| 5 | Tombol tidak merespons setelah update | YNAB (Sep–Okt 2026) | Tidak bisa mencatat sama sekali |
| 6 | Aplikasi melambat / freeze berdetik setelah redesign | YNAB, Monarch, Spendee (2026) | Catat 2 ketukan jadi menunggu lama |
| 7 | Edit transfer mereset akun sumber & tujuan (bug sejak 2023) | Monefy | Data rusak diam-diam |
| 8 | Layar passcode berhenti merespons | Monefy (Jun 2026) | Pengguna terkunci dari uangnya sendiri |
| 9 | Sinkronisasi (Dropbox) berhenti tanpa pemberitahuan | Monefy (Nov 2026) | Data di HP suami & istri berbeda |
| 10 | Teks kecil, kontras rendah, teks tumpah di layar Android kecil | Goodbudget | Tidak terbaca, salah baca angka |
| 11 | Angka terpotong / disingkat "..." | Aturan audit UI (kegagalan umum) | Jumlah uang tidak bisa dibaca utuh |
| 12 | Notifikasi pengingat tidak pernah muncul walau diaktifkan | Fortune City | Pengguna lupa mencatat |
| 13 | Fitur yang dijanjikan di situs tidak ada di aplikasi | Budge (sambung bank) | Merasa ditipu; refund ditolak |
| 14 | Ukuran aplikasi 279 MB | Money Lover | Berat di HP kelas menengah, lambat dibuka |
| 15 | Mode gelap dikunci di balik bayaran | Monefy | Pengguna malam hari silau / tidak nyaman |
| 16 | Intro animasi tidak bisa di-skip di tiap install baru | YNAB (2026) | Mengganggu sebelum bisa memakai aplikasi |
| 17 | Pop-up jualan ke pelanggan yang sudah bayar | YNAB (Jun 2026) | Pengguna merasa diperas |

---

## 8. Checklist "tanpa cacat, tanpa bug" untuk nanti saat aplikasi dibangun

- [ ] Buka aplikasi → angka sisa uang tampil <1 detik, tanpa loading.
- [ ] Catat 1 pengeluaran = 2–3 ketukan, selesai <5 detik.
- [ ] Angka Rupiah panjang tidak terpotong di layar kecil (uji Rp 1.250.000, Rp 12.500.000, Rp 125.000.000).
- [ ] Masuk − keluar = sisa, persis di semua dompet, di semua layar, setiap saat.
- [ ] Semua tombol ≥44×44 pt; tombol + utama ≥56×56 pt.
- [ ] Kontras teks ≥4,5:1 di mode terang & gelap; tanda +/− selalu ada selain warna.
- [ ] Mode gelap gratis; teks tidak silau di malam hari.
- [ ] Nol iklan, nol pop-up jualan, nol layar yang harus ditutup manual setelah simpan.
- [ ] Edit/hapus transaksi langsung memperbaiki semua total (tidak ada bug "reset akun" ala Monefy).
- [ ] Aplikasi ringan (target puluhan MB, bukan ratusan MB), jalan mulus di HP Android kelas menengah.
- [ ] Semua fitur ada di aplikasi Android — tidak ada yang "hanya bisa di website".
- [ ] Update tidak boleh mengubah alur harian atau menyembunyikan angka.
- [ ] Diuji di HP Android sungguhan: tambah, ubah, hapus transaksi; ganti dompet; ganti bulan; mode gelap; layar kecil.
- [ ] QC independen sebelum diserahkan ke bos (nol cacat = syarat lolos).

---

## Sumber
- ProdApps (productivity-apps.com) — review & perbandingan Goodbudget, YNAB, Monefy, Monarch, Spendee (Nov–Des 2026)
- PCWorld — Goodbudget review
- Android Police — Money Lover (2026)
- Apptidal — Monefy & Money Lover
- Slant — Money Lover vs Home Budget
- Strihi & 360-reader — Monarch Money review 2026
- dpopstudio — Personal Finance App UI Checklist: 7 Budget Rules; Fintech Mobile UX Teardown
- Shakuro — Finance App Design: Best Practices for Fintech
- FamilyJar (familyjar.app) & AppsHunter — FamilyJar vs Envelope Budgeting; perbandingan aplikasi pasangan 2026
- Finansialku.com — panduan menu Transaksi & Rekeningku
- GetFinny — Best Simple Budget Apps in 2026 (tabel ketukan per aplikasi)
- Lumi/Herman Apps — Best Expense Trackers With No Bank Login in 2026
- Google Play & AppBrain — review pengguna Money Flow, Budget Note, Spend Wise, Fortune City, Budge (2026)

---

## Arahan desain dari bos (7 Des 01:50 WIB): SIMPEL tapi ELEGANT dan kelihatan PREMIUM

- **Simpel:** sedikit layar, sedikit tombol, tidak ada yang membingungkan.
- **Elegant:** tipografi bersih dan rapi, jarak antar elemen lega, warna tenang dan tidak norak, angka besar mudah dibaca.
- **Premium:** terasa seperti aplikasi berbayar mahal — tanpa iklan, tanpa pop-up, tanpa elemen murahan; mode gelap yang dirancang serius; animasi halus dan cepat, tidak berlebihan.
- **Yang ditiru:** pola desain yang terasa premium (contoh: dashboard Monarch — angka besar, bagian tertata, mode gelap serius).
- **Yang dihindari:** yang terasa murahan (iklan di tiap ketukan, warna ramai, huruf kecil, elemen menumpuk).

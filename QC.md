# QC INDEPENDEN — Aplikasi Keuangan Keluarga v1.0.0

**Tanggal:** 7 Desember 2026 • **QC:** independen, dari nol, tidak percaya laporan builder
**Aplikasi:** https://arif201501.github.io/keuangan-keluarga/ (repo https://github.com/Arif201501/keuangan-keluarga)
**File lokal:** `~/workspace/apps/keuangan-keluarga/app/` (index.html, app.js, styles.css, manifest.webmanifest, favicon.svg)
**Standar bos:** SIMPEL, elegant, premium, terbaik di kelasnya dan di dunia, tanpa cacat sedikitpun, tanpa bug. Murni uang rumah tangga.

## PUTUSAN: LOLOS DENGAN CATATAN

Satu cacat kecil ditemukan (lihat §1). Semua inti aplikasi terverifikasi jalan: hitungan rupiah persis, 3 layar, simpan/ubah/hapus, localStorage, ekspor/impor, mode gelap, tanpa overflow, tanpa console error.

## Cara memeriksa (bukan baca laporan builder)

1. **Live vs lokal:** semua 5 file live diunduh dan dibandingkan sha256 — SAMA persis dengan file lokal. Live mengembalikan HTTP 200.
2. **Fungsi murni (Node):** 50+ cek — tambah/ubah/hapus, hitung bulan, saldo dompet, status dompet (Aman/Mendekati/Terlampaui/Target tercapai), format Rp, parse, ketik cepat, geser bulan, per kategori, riwayat, validasi data, escape HTML.
3. **DOM end-to-end (jsdom):** 108 cek — klik sungguhan: keypad, simpan, ubah, hapus (dua ketuk), navigasi bulan, laporan, tagihan, tema, ekspor/impor, sapu 52 tombol (tidak ada yang throw).
4. **Browser Chrome asli (headless shell via CDP):** klik sungguhan di file yang identik dengan live + screenshot HP 390×844 yang dibaca visual — beranda kosong/terisi, catat, laporan, mode gelap, angka 12 digit.
5. **Angka aneh:** Rp137.500, Rp99.999, Rp999.999.999.999, Rp1.000.004.762.500 — semua tampil benar, tidak overflow.

## Hasil hitung (semua PERSIS sampai rupiah)

- Masuk 5.000.000 − keluar 137.500 − keluar 99.999 = **sisa Rp4.762.501** ✓
- Ubah 137.500 → 100.000 → sisa **Rp4.800.001** ✓
- Hapus 99.999 → sisa **Rp4.900.000** ✓
- Ketik cepat "45 ribu belanja" → Rp45.000 → sisa **Rp4.855.000** ✓
- Bulan November terpisah (sisa Rp0), kembali ke Desember utuh ✓
- Saldo dompet Belanja, per kategori, riwayat bulanan — semua cocok ✓

## §1 — Cacat (1, minor)

### C1. Ketik cepat: angka tanpa satuan tidak jadi ribuan
- **Lokasi:** `app.js`, fungsi `parseCepat` (baris komentar di atasnya).
- **Bukti:** `parseCepat("25 makan")` mengembalikan `{ jumlah: 25 }`, padahal komentar kode di atas fungsi itu mendokumentasikan `"25 makan" -> { jumlah: 25000 }`. Dua contoh lain di komentar yang sama cocok dengan kode ("45 ribu belanja" → 45.000 ✓, "100 jt gaji" → 100.000.000 ✓).
- **Dampak:** kecil — jumlah tampil di layar (Rp25) sebelum disimpan, jadi pengguna teliti bisa melihat dan memperbaiki. Tapi jalan pintasnya jadi menipu untuk yang tidak memperhatikan.
- **Perbaikan:** di `parseCepat`, kalau tidak ada satuan (rb/ribu/jt/juta/k), kalikan angka dengan 1000 — sesuai dokumentasi kode. Lalu tes ulang `"25 makan"` → 25.000.

## Catatan kosmetik (bukan cacat)

1. Tombol tema berputar auto → terang → gelap. Di HP yang sistemnya sudah terang, ketukan pertama tidak mengubah tampilan (hanya toast "Tema terang"). Wajar, tapi terasa seperti tombol tidak merespons.
2. Tombol "Ubah Batas" di Laporan teksnya melipat dua baris ("Ubah" / "Batas") di lebar 390px — terbaca, hanya kurang rapi.
3. Kolom batas menampilkan angka mentah (3000000) tanpa pemisah ribuan.
4. Toast "Tersimpan." menutupi konten di bawahnya selama 2,2 detik — standar, hilang sendiri.
5. Angka raksasa ≥ 1 triliun melipat ke dua baris di tengah angka — tetap terbaca lengkap, tidak overflow.

## Yang terverifikasi LOLOS

- **3 layar jalan:** Beranda (angka raksasa Sisa Uang 40px, Masuk vs Keluar, 3 kartu dompet Belanja/Tagihan/Tabungan, Transaksi Hari Ini, tombol +), Catat (keypad + kategori bernama, 2–3 ketukan), Dompet & Laporan (saldo, per kategori, riwayat bulanan, tagihan jatuh tempo).
- **Semua tombol berfungsi:** sapu 52 tombol — tidak ada yang throw/error. Hapus transaksi, hapus tagihan, hapus semua data — semua dua ketuk konfirmasi, ketuk pertama tidak menghapus.
- **Bahasa Indonesia penuh:** tidak ada kata Inggris di UI (hanya "CSV" sebagai nama format file). Tidak ada kata terlarang di mana pun: 0 kecocokan "kembang tahu / usaha / jualan / modal / batch / jualanku / bisnis" di file aplikasi maupun tampilan live (grep + cek teks render).
- **Desain:** simpel, bersih, premium — satu keluarga huruf, palet netral + satu aksen hijau, angka tabular rata kanan, kontras ≥ 4,5:1, animasi ≤ 250ms, mode gelap dirancang serius (dilihat di screenshot, kontras bagus). Tidak ada teks terpotong/tumpah di 390px; tidak ada overflow horizontal di ketiga layar (scrollWidth = innerWidth = 390).
- **Data tersimpan:** localStorage `kk-data-v1`; bertahan setelah reload (sisa + transaksi + tagihan + tema utuh). Data rusak ditolak impor, data lama tetap utuh.
- **Ekspor/impor:** JSON diekspor (isi cocok dengan localStorage), CSV diekspor (header + baris benar), impor JSON valid memulihkan data, impor file rusak ditolak dengan pesan.
- **Tanpa console error / exception** di Chrome asli. Tanpa iklan, tanpa akun, tanpa sambung bank (tertulis di footer).

## Batasan QC ini

- Uji visual memakai Chrome headless dari cache Playwright pada salinan lokal yang sha256-nya identik dengan live (headless shell tidak memakai proxy egress VM sehingga URL live langsung tidak termuat di shell itu; live sendiri terverifikasi serve + isi via curl dan browser.open).
- Screenshot bukti: `/tmp/qc-kk/shot-1-beranda-kosong.png`, `shot-2-catat.png`, `shot-3-beranda-terisi.png`, `shot-4-laporan.png`, `shot-5-beranda-gelap.png`, `shot-6-angka-raksasa.png`. Harness tes: `/tmp/qc-kk/test.js`, `test2.js`, `cdp.js`.

# Keuangan Keluarga

Aplikasi web statis untuk mencatat uang masuk dan uang keluar rumah tangga.
Simpel, gratis, tanpa iklan. Data hanya tersimpan di HP (localStorage) — tanpa akun,
tanpa sambung bank, tanpa kartu.

Buka langsung: https://arif201501.github.io/keuangan-keluarga/

## Cara pakai

1. Buka tautan di atas dari HP.
2. Ketuk tombol **+** di tengah bawah untuk mencatat.
3. Pilih kategori, ketik jumlah di keypad, ketuk **Simpan**.
4. Sisa uang bulan ini langsung terlihat di Beranda.

## Fitur

- **Beranda** — angka raksasa Sisa Uang bulan ini, Uang Masuk vs Uang Keluar,
  3 kartu dompet (Belanja Keluarga, Tagihan, Tabungan) dengan bar status
  Aman / Mendekati batas / Terlampaui, transaksi hari ini.
- **Catat** — keypad angka besar, ikon kategori dengan nama selalu tampil,
  dompet terpilih otomatis, keterangan boleh kosong, ketik cepat
  (contoh: `45 ribu belanja`). Target: 1 transaksi dalam 2–3 ketukan.
- **Dompet & Laporan** — saldo tiap dompet, ubah batas/target bulanan,
  per kategori bulan ini, riwayat bulanan, tagihan jatuh tempo
  (nama, jumlah, tanggal, tandai sudah dibayar), pengaturan.
- Tambah, ubah, hapus transaksi — semua total langsung cocok kembali.
- Ekspor cadangan (JSON), impor cadangan, ekspor CSV.
- Tema terang / gelap (gratis, bisa ikuti HP). Offline-first.
- Bahasa Indonesia penuh. Hanya kata: Uang Masuk, Uang Keluar, Sisa Uang.

## Privasi

Data tinggal di HP pemilik. Tidak ada server yang mengumpulkan data.
Cadangan berupa file milik pemilik sendiri. Tidak ada pelacak pihak ketiga.

## Teknologi

HTML + CSS + JavaScript biasa, tanpa framework. Ringan (puluhan KB),
jalan di HP Android kelas menengah.

## Deploy

GitHub Pages, branch `gh-pages` (pola yang sama seperti repo aplikasi web statis sebelumnya):
isi branch adalah folder `app/` — `index.html`, `styles.css`, `app.js`,
`favicon.svg`, `manifest.webmanifest`.

## Tes

```sh
node tests/test-logika.js
```

Tes mencakup: format Rupiah, ketik cepat, tambah–ubah–hapus transaksi,
hitung bulan (Masuk − Keluar = Sisa, persis sampai rupiah),
status dompet di batas 80% dan 100%, tagihan, dan validasi data cadangan.

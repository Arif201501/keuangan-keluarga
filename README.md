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
5. Supaya terasa seperti aplikasi: dari browser HP pilih **Tambah ke layar utama**.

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

## Baru di v2.0.0

- **Sinkron HP pasangan** — dua HP bisa berbagi data yang sama tanpa server,
  tanpa akun. Caranya: satu HP tampilkan kode QR (di Pengaturan → Sinkron),
  HP pasangan memindainya dengan kamera. Kalau kamera tidak bisa dipakai,
  ada jalan tempel teks. Data digabung tanpa dobel: transaksi yang sama
  (ID sama) tidak masuk dua kali, yang diubah paling akhir yang menang.
  PIN dan tema tidak ikut terkirim.
- **Kunci PIN** — buka aplikasi minta PIN 4–6 digit (dibuat di Pengaturan →
  Kunci PIN, bisa diubah atau dimatikan). PIN hanya kunci layar di HP ini;
  lupa PIN berarti semua data harus dihapus (tidak ada jalan lain — memang
  begitu supaya tidak ada yang bisa membobol).
- **Jalan pintas dari layar utama** — setelah "Tambah ke layar utama",
  tekan lama ikon aplikasi → langsung "Catat Uang Keluar" atau
  "Catat Uang Masuk" tanpa buka beranda dulu.
- Perbaikan kosmetik: tombol tema langsung berubah di ketukan pertama,
  kolom batas tampil berformat Rupiah, toast bisa ditutup dengan ketukan
  dan hilang lebih cepat, angka sangat besar tetap terbaca lengkap.

## Privasi

Data tinggal di HP pemilik. Tidak ada server yang mengumpulkan data.
Cadangan berupa file milik pemilik sendiri. Sinkron antar HP pindah langsung
lewat kamera (kode QR) — tidak lewat server mana pun. Tidak ada pelacak
pihak ketiga.

## Teknologi

HTML + CSS + JavaScript biasa, tanpa framework. Ringan (aplikasi inti puluhan KB;
library QR lokal ~300 KB, sekali unduh lalu tersimpan di HP). Jalan di HP
Android kelas menengah. Library QR (`qrcode.js`, `jsqr.js`) ikut tersimpan
di folder aplikasi supaya tetap jalan tanpa internet.

## Deploy

GitHub Pages, branch `gh-pages` (pola yang sama seperti repo aplikasi web statis sebelumnya):
isi branch adalah folder `app/` — `index.html`, `styles.css`, `app.js`,
`qrcode.js`, `jsqr.js`, `favicon.svg`, `manifest.webmanifest`.

## Tes

```sh
node tests/test-logika.js   # 75 tes: hitung, format, ketik cepat, status dompet
node tests/test-sinkron.js  # 64 tes: PIN, paket sinkron, bingkai QR, gabung data, manifest
node tests/test-dom.js      # 61 tes: klik end-to-end di jsdom (v1 + tema baru)
node tests/test-dom-v2.js   # 38 tes: PIN, tema, batas, toast, sinkron, jalan pintas
```

Semua tes harus lolos (0 gagal) sebelum deploy.

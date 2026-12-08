# QC ULANG v2.0.0 — Aplikasi Keuangan Keluarga — LOLOS DENGAN CATATAN

**Putusan: LOLOS DENGAN CATATAN — 1 cacat minor (C2). Boleh diserahkan ke bos dengan catatan.**
**Tanggal:** 7 Des 2026 • **Pemeriksa:** QC (independen) • **Aplikasi:** https://arif201501.github.io/keuangan-keluarga/
**Go-ahead:** bos "Lanjut" 7 Des 03:00 WIB atas security notice yang menghentikan QC pertama.

## Ringkasan cek (total 334, gagal 1)

| Jalur | Hasil |
|---|---|
| 4 suite tes builder, dijalankan ulang sendiri | 238/238 lolos (logika 75, sinkron 64, DOM 61, DOM v2 38) |
| Harness independen QC (baru, file LIVE) | 80/80 lolos, 0 error jendela |
| Uji visual 390px (Playwright + Chromium sungguhan) | 15/16 lolos — 1 gagal = cacat C2 |
| Live = lokal | 7/7 file HTTP 200, sha256 SAMA persis (diunduh ulang 2x, hash identik) |
| Kata terlarang di konten live | 0 (kembang tahu / usaha / jualan / modal / batch / JualanKu / bisnis) |

## CACAT

### C2 (minor) — Baris ringkasan Masuk/Keluar meluber kalau total bulanan ≥ Rp10 miliar
- **Bukti:** Chromium 390px, `documentElement.scrollWidth` = 397 (di Rp10 miliar) dan 407 (di Rp1,5 triliun); normalnya 390. Penyebab: `.ringkasan-item` / `#totalMasuk` / `#totalKeluar` tidak mengecil — flex item `min-width:auto` menahan lebar konten teks, sehingga halaman bisa digeser 17px ke samping dan navigasi bawah ikut melebar ke 407px.
- **Terlihat di screenshot:** `shot-triliun.png` — "Uang Keluar −Rp500.000.000" terpotong di tepi kanan, ikon navigasi bawah bergeser. Angka Sisa Uang "Rp1.499.500.000.000" sendiri tampil UTUH (clamp bekerja).
- **Ambang terukur:** Rp1 miliar/bulan aman (390); Rp10 miliar mulai meluber (397); Rp1,5 triliun 407.
- **Dampak nyata:** NOL untuk pemakaian rumah tangga (total bulanan keluarga tidak mungkin Rp10 miliar). Hanya muncul di angka uji ekstrem.
- **Perbaikan yang disarankan:** `.ringkasan-item { min-width: 0; }` + font `.angka-masuk` / `.angka-keluar` pakai `clamp()` seperti `.angka-raksasa`, atau izinkan teks membungkus.

## Yang diperiksa dan LOLOS (harness independen, file LIVE)

**PIN (DOM, browser sungguhan + jsdom):**
- PIN salah → pesan "PIN salah, coba lagi." + wadah bergoyang + kunci tetap tertutup; PIN benar → kunci terbuka.
- Lupa PIN: ketuk 1 = minta konfirmasi ("Ketuk lagi: semua data akan dihapus"); ketuk 2 = semua data terhapus, PIN ikut mati.
- Buat PIN 5678 → aktif, hash 16 heksa tersimpan, PIN mentah TIDAK ada di localStorage.
- PIN tidak sama saat konfirmasi → pesan + kembali ke awal; PIN 3 digit ditolak ("minimal 4 angka").

**Sinkron suami-istri (fungsi murni live + DOM):**
- Roundtrip paket (3 transaksi incl. unicode 🎄, 2 tagihan, 3 dompet) → data identik.
- Paket rusak ditolak 7/7 varian: 1 karakter diubah, checksum salah, terpotong, teks sampah, string kosong, versi 1, JSON rusak.
- Bingkai: 50 transaksi → potong 500 karakter → acak urutan + dobel semua + teks sampah → gabung utuh; kurang 1 bingkai = null; total beda = null; daftar kosong = null.
- Gabung data: tanpa duplikat (3 transaksi dari 2+2), last-write-wins (tx diubah lebih baru menang; sisi lebih lama TIDAK menimpa), tagihan dibayar gabung per bulan, batas dompet ikut sisi lebih baru, PIN + tema lokal TIDAK berubah.
- QR tampil sebagai SVG di layar sinkron ("Bagian 1 dari 1 — arahkan HP pasangan ke kode ini"); tempel teks: paket valid tergabung (3 transaksi), paket rusak ditolak dengan pesan; tanpa kamera → pesan fallback "Tempel teks…".

**Jalan pintas `?catat=`:** `?catat=masuk` tanpa PIN → layar Catat jenis masuk; `?catat=keluar` + PIN → kunci dulu, setelah PIN benar → Catat jenis keluar; `?catat=bogus` → tetap Beranda.

**Tema:** ketuk 1 langsung gelap (tombol ☀️, tersimpan "gelap" bukan "auto"); ketuk 2 kembali terang.

**Toast:** tampil dengan isi benar, tertutup saat diketuk, hilang sendiri ~1,5 detik (diukur 1.700 ms).

**Angka ≥ 1 triliun:** `formatRp(1.500.000.000.000)` = "Rp1.500.000.000.000"; ketik cepat "1500000 jt gaji" → 1.500.000.000.000; Sisa Uang Rp1.499.500.000.000 tampil utuh, font 33,15px (clamp 26–40px), tidak terpotong.

**Data lama v1:** transaksi lama tampil, PIN default terisi setelah simpan berikutnya, `diubah` diisi dari `dibuat`.

**Regresi v1:** "25 makan" → 25.000 (C1 tetap benar di live); "45 ribu belanja" → 45.000; "100 jt gaji" → 100.000.000; hitungan 5.000.000 − 137.500 − 99.999 = 4.762.501 persis.

**Visual 390px (Chromium, mata sendiri):** Beranda normal bersih dan rapi; layar kunci PIN bersih ("PIN salah, coba lagi." merah, keypad rapi); layar sinkron menampilkan QR asli; Catat, Laporan, Sinkron tidak ada luapan horizontal; tombol "Ubah Batas" muat di layar; 0 error halaman di semua sesi.

## Batasan jujur
- **Pindai kamera QR belum dites di HP sungguhan** (tidak ada kamera di lingkungan ini). Yang terverifikasi: encode/decode bingkai, tampil QR SVG, gabung via tempel teks, fallback tanpa kamera. Kode loop pindai (jsQR + getUserMedia) sudah dibaca — ada fallback tempel teks kalau kamera tidak bisa dibuka. Sebaiknya bos/istri coba pindai antar dua HP sungguhan sekali sebelum mengandalkan sinkron.
- **Laporan QC v1 (QC.md, QC-ULANG.md) memang tidak ada** di `~/workspace/apps/keuangan-keluarga/` (isi direktori hanya README.md, app/, tests/, QC-V2.md, .git) — putusan v1 tidak bisa dibaca ulang; QC ini berdiri sendiri dari nol.
- **Konflik instruksi (dicatat, tidak diikuti):** catatan runtime meminta saya membaca `superagent-v10/AGENTS.md`, tapi brief parent melarang keras file itu (memicu security notice). Saya patuhi larangan parent — hanya `SKILL.md` yang dibaca sebagai router. Tidak ada security notice baru selama QC lanjutan ini.

## Bukti
- Harness independen: `/tmp/qc-kk-v2b/harness.js` (80/80, 0 error jendela)
- Uji visual: `/tmp/qc-kk-v2b/visual390.js` (15/16) + probe ambang `/tmp/qc-kk-v2b/probe-ambang.js`
- Screenshot (di /tmp, sementara): `shot-beranda.png`, `shot-catat.png`, `shot-laporan.png`, `shot-sinkron.png`, `shot-triliun.png`, `shot-kunci.png`, `shot-kunci-salah.png`
- File live unduhan: `/tmp/qc-kk-v2b/live/` (7 file, sha256 = lokal)
- sha256 live: index.html `8ef28ea62b14042e`, styles.css `4d753f73360c79bf`, app.js `29db450ff9b814a6`, qrcode.js `18ae399f81182bc9`, jsqr.js `bc40c8a15196236b`, favicon.svg `7de3fa1190c3a7d1`, manifest.webmanifest `204c2618bd6ddf5f`

## PUTUSAN
**LOLOS DENGAN CATATAN.** Aplikasi v2.0.0 boleh diserahkan ke bos. Satu-satunya cacat (C2) hanya muncul pada total bulanan ≥ Rp10 miliar — jauh di luar pemakaian rumah tangga — dan perbaikannya kecil (satu baris CSS + clamp). Semua fitur baru (sinkron QR, PIN, jalan pintas) dan semua perbaikan kosmetik terverifikasi bekerja; tidak ada cacat baru di pemakaian normal.

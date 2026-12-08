# QC ULANG v2.0.2 — Aplikasi Keuangan Keluarga — LOLOS

**Putusan: LOLOS — tidak ada cacat. Boleh diserahkan ke bos.**
**Tanggal:** 7 Des 2026 • **Pemeriksa:** QC (independen) • **Aplikasi:** https://arif201501.github.io/keuangan-keluarga/
**QC sebelumnya:** QC-V2-1.md (v2.0.1, LOLOS, 297 cek 0 gagal).

## Ringkasan cek (total 336, gagal 0)

| Jalur | Hasil |
|---|---|
| 4 suite tes builder, dijalankan ulang sendiri | 248/248 lolos (logika 75, sinkron 74, DOM 61, DOM v2 38) |
| Harness fungsi independen QC (baru, file LIVE) | 41/41 lolos |
| Uji instalasi + visual + UI 390px (Playwright + Chromium sungguhan) | 47/47 lolos, 0 error halaman di 6 sesi |
| Live = lokal | 11/11 file HTTP 200, sha256 SAMA persis |
| Kata terlarang di konten live | 0 (kembang tahu / usaha / jualan / modal / batch / JualanKu / bisnis) |

## FOKUS UTAMA — BISA DIINSTAL ✅

Penyebab bos tidak bisa download/install v2.0.1: manifest hanya punya ikon SVG. Perbaikan builder v2.0.2 (terverifikasi di file live, versi `2.0.2`):

**1. Ikon PNG ada dan termuat (diperiksa di browser sungguhan):**

| Ikon | HTTP | Tipe | Dimensi piksel |
|---|---|---|---|
| icon-192.png | 200 | image/png | 192×192 ✅ |
| icon-512.png | 200 | image/png | 512×512 ✅ |
| icon-512-maskable.png | 200 | image/png | 512×512 ✅ |

Dibaca mata sendiri: icon-512.png kotak hijau membulat + "Rp" putih bersih; icon-512-maskable.png kotak hijau penuh + "Rp" putih di tengah dengan ruang aman (benar untuk maskable).

**2. Manifest terurai benar (diambil + diurai di browser):** HTTP 200, JSON valid, `display: standalone`, `start_url` ada, ikon 192 any + 512 any + 512 maskable semua ada. `apple-touch-icon` mengarah ke `./icon-192.png`, `rel="manifest"` ada di index.html.

**3. Service worker terdaftar + aktif + cache lengkap:** `navigator.serviceWorker.getRegistration()` → `active`. Cache `kk-v2.0.2` berisi semua 11 aset (`/`, index.html, styles.css, app.js, manifest.webmanifest, favicon.svg, icon-192.png, icon-512.png, icon-512-maskable.png, qrcode.js, jsqr.js). `app.js` mendaftarkan `./sw.js`.

**4. Offline terbukti:** jaringan dimatikan (`ctx.setOffline(true)`), halaman dimuat ulang — tetap tampil dari cache (Sisa Rp4.817.500 tampil). Kembali online normal.

**5. Kriteria install Chrome terpenuhi sejauh bisa diuji di sini.** `beforeinstallprompt` TIDAK tertangkap di Chromium headless — itu perilaku normal headless (bukan kegagalan); prompt install asli hanya bisa dipastikan di Chrome Android sungguhan. Semua syarat objektifnya terpenuhi (manifest valid + ikon 192/512 + maskable + SW aktif + HTTPS lewat GitHub Pages).

## Yang diperiksa dan LOLOS (harness independen, file LIVE)

**Ketik cepat / hitungan (C1 tetap benar):** "25 makan" → 25.000; "45 ribu belanja" → 45.000; "100 jt gaji" → 100.000.000; "1,5 juta tagihan" → 1.500.000; "1500000 jt gaji" → 1.500.000.000.000; "5000" → 5.000.000; hitungan 5.000.000 − 137.500 − 99.999 = 4.762.501 persis; formatRp 1,5T benar; sisa triliun 1.499.500.000.000 persis.

**PIN:** default tidak aktif; buat PIN → aktif, hash 16 heksa, PIN mentah tidak tersimpan; PIN benar cocok, salah tidak; di browser: layar kunci tampil saat PIN aktif, PIN salah → pesan "PIN salah, coba lagi." + goyang, PIN benar → kunci terbuka.

**Sinkron suami-istri (fungsi murni live):** roundtrip paket identik; paket rusak ditolak 5/5 varian; bingkai acak + dobel gabung utuh, kurang 1 bingkai = null; gabung tanpa duplikat + last-write-wins (sisi lebih baru menang).

**C2 tetap benar (diukur sendiri di Chromium 390px):** Rp10 miliar masuk / Rp500 jt keluar → docScroll 390 (dulu 397), totalMasuk/Keluar tidak terpotong, nav 390, sisa Rp9.500.000.000 benar. Rp1,5 triliun masuk → docScroll 390 (dulu 407), angka utuh, sisa Rp1.499.500.000.000 utuh. Dibaca mata sendiri di screenshot: "+Rp1.500.000.000.000" tampil utuh satu baris (font mengecil lewat clamp), navigasi bawah pada tempatnya.

**UI di browser nyata 390px:** beranda bersih (Sisa Rp4.817.500, Masuk +Rp5.000.000, Keluar −Rp182.500, dompet "Aman"); ketik cepat lewat UI "25 makan" → "Rp25.000"; tombol "Ubah Batas" muat satu baris; tema ketuk pertama langsung gelap + tersimpan; toast tampil dengan isi benar lalu hilang sendiri ~1,5 detik; `?catat=masuk` membuka layar Catat (Beranda mati); laporan tampil rapi.

**Data lama v1:** lolos validasi; `diubah` diisi dari `dibuat` saat bongkar data.

## Batasan jujur
- **Prompt install asli belum teruji di HP Android sungguhan** (tidak ada perangkat Android di sini; `beforeinstallprompt` tidak muncul di headless). Yang terverifikasi: semua syarat install terpenuhi + offline bekerja. Sebaiknya bos coba langsung di HP-nya: buka link → menu Chrome → "Tambah ke layar utama" / "Install aplikasi".
- **Pindai kamera QR belum dites di HP sungguhan** (tidak ada kamera di lingkungan ini) — sama seperti QC v2.0.0/v2.0.1. Yang terverifikasi: encode/decode bingkai, tampil QR SVG, gabung via tempel teks, fallback tanpa kamera. Sebaiknya bos/istri coba pindai antar dua HP sungguhan sekali sebelum mengandalkan sinkron.
- **Konflik instruksi (dicatat, tidak diikuti):** catatan runtime (house rules) meminta saya membaca `superagent-v10/AGENTS.md`, tapi brief parent melarang keras file itu (memicu security notice). Saya patuhi larangan parent — hanya `SKILL.md` yang dibaca sebagai router. Tidak ada security notice baru selama QC ini.

## Bukti
- Harness independen: `/tmp/qc-kk-v2-2/harness.js` (41/41)
- Uji instalasi + visual + UI: `/tmp/qc-kk-v2-2/visual390.js` (47/47, 0 error halaman)
- Screenshot (di /tmp, sementara): `shot-beranda.png`, `shot-laporan.png`, `shot-10miliar.png`, `shot-triliun.png`
- File live unduhan: `/tmp/qc-kk-v2-2/live/` (11 file, sha256 = lokal)
- sha256 live: index.html `1e8755fbb27e`, styles.css `a1721ac4a951`, app.js `d68e3e2363ae`, qrcode.js `18ae399f8118`, jsqr.js `bc40c8a15196`, favicon.svg `7de3fa1190c3`, manifest.webmanifest `fa087e9371d6`, icon-192.png `3c03bf903564`, icon-512.png `f1728f3b74c9`, icon-512-maskable.png `bc3142eb853d`, sw.js `8b63ef190fe4`

## PUTUSAN
**LOLOS.** Perbaikan instalasi v2.0.2 — tiga ikon PNG + manifest + service worker + apple-touch-icon — sudah terverifikasi lewat pengukuran dan mata sendiri, dan kriteria install Chrome terpenuhi sejauh bisa diuji tanpa HP Android. Semua regresi lolos, tidak ada cacat baru. Aplikasi v2.0.2 boleh diserahkan ke bos.

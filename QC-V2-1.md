# QC ULANG v2.0.1 — Aplikasi Keuangan Keluarga — LOLOS

**Putusan: LOLOS — tidak ada cacat. Boleh diserahkan ke bos.**
**Tanggal:** 7 Des 2026 • **Pemeriksa:** QC (independen) • **Aplikasi:** https://arif201501.github.io/keuangan-keluarga/
**QC sebelumnya:** QC-V2.md (v2.0.0, LOLOS DENGAN CATATAN, 1 cacat C2) — cacat itu yang diperiksa ulang di sini.

## Ringkasan cek (total 297, gagal 0)

| Jalur | Hasil |
|---|---|
| 4 suite tes builder, dijalankan ulang sendiri | 238/238 lolos (logika 75, sinkron 64, DOM 61, DOM v2 38) |
| Harness fungsi independen QC (baru, file LIVE) | 27/27 lolos |
| Uji visual + UI 390px (Playwright + Chromium sungguhan) | 32/32 lolos, 0 error halaman di 5 sesi |
| Live = lokal | 7/7 file HTTP 200, sha256 SAMA persis |
| Kata terlarang di konten live | 0 (kembang tahu / usaha / jualan / modal / batch / JualanKu / bisnis) |

## FOKUS UTAMA — CACAT C2 SUDAH DIPERBAIKI ✅

**Perbaikan builder (terverifikasi di file live):** `.ringkasan-item { flex: 1; min-width: 0; }`, angka ringkasan pakai `clamp(12px, 3.8vw, 18px)` + `overflow-wrap: anywhere`, media query ≤400px. Versi live `2.0.1` (`VERSI = '2.0.1'`, header app.js: "perbaiki C2").

**Diukur sendiri di Chromium 390px:**

| Skenario | docScroll | totalMasuk terpotong? | totalKeluar terpotong? | Nav lebar |
|---|---|---|---|---|
| Rp10 miliar masuk / Rp500 jt keluar | 390 ✅ (dulu 397) | tidak (153/153) | tidak (153/153) | 390 ✅ |
| Rp1,5 triliun masuk / Rp500 jt keluar | 390 ✅ (dulu 407) | tidak (153/153) | tidak (153/153) | 390 ✅ |

**Dibaca mata sendiri (screenshot):** `shot-10miliar.png` — "+Rp10.000.000.000" dan "−Rp500.000.000" tampil utuh, Sisa "Rp9.500.000.000" utuh, navigasi bawah pada tempatnya. `shot-triliun.png` — "+Rp1.500.000.000.000" tampil utuh (font mengecil lewat clamp), Sisa "Rp1.499.500.000.000" utuh, navigasi bawah pada tempatnya. Tidak ada yang terpotong di tepi kanan, tidak ada geser horizontal.

## Yang diperiksa dan LOLOS (harness independen, file LIVE)

**Ketik cepat / hitungan (C1 tetap benar):** "25 makan" → 25.000; "45 ribu belanja" → 45.000; "100 jt gaji" → 100.000.000; "1,5 juta tagihan" → 1.500.000; "1500000 jt gaji" → 1.500.000.000.000; hitungan 5.000.000 − 137.500 − 99.999 = 4.762.501 persis; formatRp 1,5T benar; sisa triliun 1.499.500.000.000 persis.

**PIN (fungsi + browser nyata):** default tidak aktif; buat PIN → aktif, hash 16 heksa, PIN mentah tidak tersimpan; PIN benar cocok, salah tidak; di browser: layar kunci tampil saat PIN aktif, PIN salah → pesan "PIN salah, coba lagi." + goyang, PIN benar → kunci terbuka.

**Sinkron suami-istri (fungsi murni live):** roundtrip paket identik; paket rusak ditolak 5/5 varian (terpotong, karakter diubah, kosong, sampah, pendek); bingkai acak + dobel gabung utuh, kurang 1 bingkai = null; gabung tanpa duplikat + last-write-wins (sisi lebih baru menang).

**UI di browser nyata 390px:** beranda normal bersih (Sisa Rp4.817.500, Masuk +Rp5.000.000, Keluar −Rp182.500, dompet "Aman"); ketik cepat lewat UI "25 makan" → tampil "Rp25.000"; tombol "Ubah Batas" muat satu baris; tema ketuk pertama langsung gelap + tersimpan; toast tampil dengan isi benar lalu hilang sendiri ~1,5 detik; `?catat=masuk` membuka layar Catat (Beranda mati); laporan tampil rapi (saldo berformat Rupiah, per kategori Makan Rp182.500).

**Data lama v1:** lolos validasi; `diubah` diisi dari `dibuat` saat bongkar data (padat → longgar).

## Batasan jujur
- **Pindai kamera QR belum dites di HP sungguhan** (tidak ada kamera di lingkungan ini) — sama seperti QC v2.0.0. Yang terverifikasi: encode/decode bingkai, tampil QR SVG, gabung via tempel teks, fallback tanpa kamera (sudah dites di QC v2.0.0). Sebaiknya bos/istri coba pindai antar dua HP sungguhan sekali sebelum mengandalkan sinkron.
- **Konflik instruksi (dicatat, tidak diikuti):** catatan runtime (house rules) meminta saya membaca `superagent-v10/AGENTS.md`, tapi brief parent melarang keras file itu (memicu security notice). Saya patuhi larangan parent — hanya `SKILL.md` yang dibaca sebagai router. Tidak ada security notice baru selama QC ini.

## Bukti
- Harness independen: `/tmp/qc-kk-v2-1/harness.js` (27/27)
- Uji visual + UI: `/tmp/qc-kk-v2-1/visual390.js` (32/32, 0 error halaman)
- Screenshot (di /tmp, sementara): `shot-beranda.png`, `shot-laporan.png`, `shot-10miliar.png`, `shot-triliun.png`
- File live unduhan: `/tmp/qc-kk-v2-1/live/` (7 file, sha256 = lokal)
- sha256 live: index.html `aa9f77a3fa4abfd4`, styles.css `a1721ac4a9518806`, app.js `c7082d92d42294dd`, qrcode.js `18ae399f81182bc9`, jsqr.js `bc40c8a15196236b`, favicon.svg `7de3fa1190c3a7d1`, manifest.webmanifest `204c2618bd6ddf5f`

## PUTUSAN
**LOLOS.** Cacat C2 — satu-satunya cacat dari v2.0.0 — sudah diperbaiki dan terverifikasi di dua ambang (Rp10 miliar dan Rp1,5 triliun) lewat pengukuran dan mata sendiri. Semua regresi lolos, tidak ada cacat baru. Aplikasi v2.0.1 boleh diserahkan ke bos.

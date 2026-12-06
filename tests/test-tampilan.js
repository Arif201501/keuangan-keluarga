/* Tes tampilan Keuangan Keluarga v2.1.1 — jalan di Node, tanpa browser.
   Memeriksa aturan polish yang ditemukan audit visual: toast, kontras gelap,
   kartu tagihan, riwayat bulanan, target sentuh, warna bilah atas.
   Syarat lolos: SEMUA assert benar. */
'use strict';

const fs = require('fs');
const path = require('path');

const css = fs.readFileSync(path.join(__dirname, '..', 'app', 'styles.css'), 'utf8');
const html = fs.readFileSync(path.join(__dirname, '..', 'app', 'index.html'), 'utf8');
const js = fs.readFileSync(path.join(__dirname, '..', 'app', 'app.js'), 'utf8');

let lolos = 0;
let gagal = 0;

function benar(nama, kondisi) {
  if (kondisi) { lolos++; }
  else { gagal++; console.log('GAGAL: ' + nama); }
}

function blokCss(pemilih) {
  /* Ambil isi blok CSS pertama untuk pemilih yang diberikan. */
  const i = css.indexOf(pemilih);
  if (i === -1) return '';
  const buka = css.indexOf('{', i);
  const tutup = css.indexOf('}', buka);
  if (buka === -1 || tutup === -1) return '';
  return css.slice(buka + 1, tutup);
}

/* --- Kontras tombol utama di mode gelap --- */
benar('--aksen-isi didefinisikan', css.indexOf('--aksen-isi: #0e7a5f') !== -1);
benar('tombol utama pakai --aksen-isi', blokCss('.tombol-utama').indexOf('var(--aksen-isi)') !== -1);
benar('tombol + bawah pakai --aksen-isi', blokCss('.nav-tambah').indexOf('var(--aksen-isi)') !== -1);

/* --- Toast panjang tidak terpotong --- */
const toast = blokCss('.toast');
benar('toast punya max-width', toast.indexOf('max-width: calc(100vw - 32px)') !== -1);
benar('toast tidak lagi nowrap', toast.indexOf('white-space: nowrap') === -1);
benar('toast teks rata tengah', toast.indexOf('text-align: center') !== -1);

/* --- Target sentuh --- */
benar('tautan kecil min-height 44px', blokCss('.tautan-kecil').indexOf('min-height: 44px') !== -1);

/* --- Kartu tagihan tidak lagi terjepit --- */
benar('baris tagihan boleh membungkus', blokCss('.baris-tagihan').indexOf('flex-wrap: wrap') !== -1);
benar('kelas aksi tagihan ada', css.indexOf('.baris-tagihan-aksi') !== -1);
benar('render tagihan pakai wadah aksi', js.indexOf('baris-tagihan-aksi') !== -1);
benar('nama tagihan boleh patah kata', blokCss('.baris-tagihan .nama').indexOf('overflow-wrap: break-word') !== -1);

/* --- Riwayat bulanan: nama bulan satu baris --- */
benar('nama bulan riwayat tidak membungkus', blokCss('.baris-bulan .nama').indexOf('white-space: nowrap') !== -1);

/* --- Pengaturan: label tidak membungkus --- */
benar('label pengaturan tidak menyusut', blokCss('.pengaturan-baris label, .pengaturan-baris span').indexOf('flex-shrink: 0') !== -1);

/* --- Warna bilah atas mengikuti tema --- */
benar('meta theme-color punya id', html.indexOf('id="metaTema"') !== -1);
benar('meta theme-color awal hijau merek', html.indexOf('content="#0e7a5f"') !== -1);
benar('terapkanTema ubah meta theme-color', js.indexOf("getElementById('metaTema')") !== -1);

/* --- Teks kosong membantu --- */
benar('teks kosong beri petunjuk ketuk +', html.indexOf('Ketuk + untuk mencatat') !== -1);

/* --- C3 (v2.1.1): atribut hidden selalu menyembunyikan elemen --- */
benar('aturan [hidden] ada di CSS', css.indexOf('[hidden]') !== -1);
benar('[hidden] pakai display none !important', blokCss('[hidden]').indexOf('display: none !important') !== -1);
benar('btnBulanIni punya atribut hidden di HTML', html.indexOf('id="btnBulanIni"') !== -1 && html.indexOf('id="btnBulanIni" class="tautan-kecil" type="button" hidden') !== -1);
benar('app.js sembunyikan btnBulanIni saat di bulan ini', js.indexOf("$('btnBulanIni').hidden = bulanAktif === kunciBulanIni()") !== -1);

/* --- Versi konsisten 2.1.1 --- */
benar('app.js versi 2.1.1', js.indexOf("const VERSI = '2.1.1'") !== -1);
benar('footer versi 2.1.1', html.indexOf('v2.1.1') !== -1);

/* --- Bahasa: murni uang rumah tangga --- */
const terlarang = ['kembang tahu', 'Kembang Tahu', 'jualan', 'JualanKu', 'modal', 'batch', 'bisnis'];
['app.js', 'index.html', 'styles.css', 'manifest.webmanifest', 'sw.js'].forEach(function (nama) {
  const isi = fs.readFileSync(path.join(__dirname, '..', 'app', nama), 'utf8');
  terlarang.forEach(function (kata) {
    benar(nama + ' bebas kata "' + kata + '"', isi.indexOf(kata) === -1);
  });
});
benar('app.js bebas kata "usaha"', js.indexOf('usaha') === -1);

console.log('\nTes tampilan: ' + lolos + ' lolos, ' + gagal + ' gagal.');
process.exit(gagal === 0 ? 0 : 1);

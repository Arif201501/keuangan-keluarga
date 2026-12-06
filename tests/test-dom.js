/* Tes DOM Keuangan Keluarga — memuat index.html + app.js asli di jsdom,
   lalu mengklik seperti pengguna: catat, ubah, hapus, pindah bulan, ganti tema.
   Syarat lolos: SEMUA assert benar, NOL error jendela selama tes. */
'use strict';

const path = require('path');
const { JSDOM } = require('/tmp/kk-domtest/node_modules/jsdom');

const APP_DIR = path.join(__dirname, '..', 'app');

let lolos = 0;
let gagal = 0;
const galatJendela = [];

function sama(nama, dapat, harap) {
  if (dapat === harap) { lolos++; }
  else { gagal++; console.log('GAGAL: ' + nama + '\n  dapat: ' + JSON.stringify(dapat) + '\n  harap: ' + JSON.stringify(harap)); }
}

function benar(nama, kondisi) {
  if (kondisi) { lolos++; }
  else { gagal++; console.log('GAGAL: ' + nama); }
}

function tidur(ms) {
  return new Promise(function (res) { setTimeout(res, ms); });
}

function klikTeks(doc, pemilih, teks) {
  const daftar = Array.from(doc.querySelectorAll(pemilih));
  const el = daftar.find(function (x) { return x.textContent.includes(teks); });
  if (!el) throw new Error('Tombol tidak ditemukan: ' + pemilih + ' ~ ' + teks);
  el.click();
  return el;
}

function klikKeypad(doc, angka) {
  for (const digit of String(angka)) {
    const tombol = doc.querySelector('.keypad button[data-angka="' + digit + '"]');
    if (!tombol) throw new Error('Tombol keypad tidak ada: ' + digit);
    tombol.click();
  }
}

(async function utama() {
  const fs = require('fs');
  const html = fs.readFileSync(path.join(APP_DIR, 'index.html'), 'utf8');
  const js = fs.readFileSync(path.join(APP_DIR, 'app.js'), 'utf8');
  const dom = new JSDOM(html, {
    url: 'http://localhost/',
    runScripts: 'dangerously',
    pretendToBeVisual: true,
  });
  const { window } = dom;
  const { document } = window;
  window.scrollTo = function () {};
  /* jsdom tidak punya URL.createObjectURL — stub supaya ekspor bisa dites,
     sekaligus menangkap isi file yang diekspor untuk diperiksa. */
  window.__blobTangkap = [];
  window.URL.createObjectURL = function (blob) { window.__blobTangkap.push(blob); return 'blob:tes'; };
  window.URL.revokeObjectURL = function () {};
  const script = document.createElement('script');
  script.textContent = js;
  document.body.appendChild(script);
  window.addEventListener('error', function (e) { galatJendela.push(String(e.message || e.error)); });

  await tidur(100);

  /* --- Beranda awal --- */
  sama('judul halaman', document.title, 'Keuangan Keluarga');
  sama('sisa awal', document.getElementById('sisaUang').textContent, 'Rp0');
  sama('3 kartu dompet', document.querySelectorAll('#daftarDompet .kartu-dompet').length, 3);
  benar('kartu Belanja Keluarga ada', document.getElementById('daftarDompet').textContent.includes('Belanja Keluarga'));
  benar('kartu Tagihan ada', document.getElementById('daftarDompet').textContent.includes('Tagihan'));
  benar('kartu Tabungan ada', document.getElementById('daftarDompet').textContent.includes('Tabungan'));
  sama('label bulan', document.getElementById('labelBulan').textContent, 'Desember 2026');

  /* --- Catat keluar 50.000 Makan --- */
  document.getElementById('navCatat').click();
  benar('layar catat aktif', document.getElementById('layar-catat').classList.contains('aktif'));
  klikTeks(document, '#gridKategori .tombol-kategori', 'Makan');
  klikKeypad(document, '50000');
  sama('tampil jumlah 50.000', document.getElementById('tampilJumlah').textContent, 'Rp50.000');
  document.getElementById('btnSimpan').click();
  await tidur(400);
  benar('kembali ke beranda', document.getElementById('layar-beranda').classList.contains('aktif'));
  sama('sisa setelah keluar 50.000', document.getElementById('sisaUang').textContent, '−Rp50.000');
  sama('total keluar', document.getElementById('totalKeluar').textContent, '−Rp50.000');
  sama('transaksi hari ini 1', document.querySelectorAll('#daftarHariIni .item-transaksi').length, 1);
  sama('toast tersimpan', document.getElementById('toast').textContent, 'Tersimpan.');

  /* --- Catat masuk 5.000.000 Gaji --- */
  document.getElementById('navCatat').click();
  document.getElementById('jenisMasuk').click();
  klikTeks(document, '#gridKategori .tombol-kategori', 'Gaji');
  klikKeypad(document, '5000000');
  sama('tampil jumlah 5.000.000', document.getElementById('tampilJumlah').textContent, 'Rp5.000.000');
  document.getElementById('btnSimpan').click();
  await tidur(400);
  sama('sisa setelah gaji', document.getElementById('sisaUang').textContent, 'Rp4.950.000');
  sama('total masuk', document.getElementById('totalMasuk').textContent, '+Rp5.000.000');
  sama('transaksi hari ini 2', document.querySelectorAll('#daftarHariIni .item-transaksi').length, 2);

  /* --- Ubah Gaji 5.000.000 -> 4.000.000 --- */
  const itemGaji = document.querySelector('#daftarHariIni .item-transaksi');
  itemGaji.click();
  sama('judul ubah', document.getElementById('judulCatat').textContent, 'Ubah Transaksi');
  sama('jumlah terisi 5.000.000', document.getElementById('tampilJumlah').textContent, 'Rp5.000.000');
  for (let i = 0; i < 7; i++) document.querySelector('.keypad button[data-angka="hapus"]').click();
  sama('jumlah setelah hapus semua', document.getElementById('tampilJumlah').textContent, 'Rp0');
  klikKeypad(document, '4000000');
  document.getElementById('btnSimpan').click();
  await tidur(400);
  sama('sisa setelah ubah gaji', document.getElementById('sisaUang').textContent, 'Rp3.950.000');

  /* --- Hapus transaksi Makan (butuh 2 ketukan) --- */
  const item = Array.from(document.querySelectorAll('#daftarHariIni .item-transaksi'))
    .find(function (x) { return x.textContent.includes('Makan'); });
  benar('item Makan ditemukan', !!item);
  item.click();
  const btnHapus = document.getElementById('btnHapus');
  btnHapus.click();
  sama('hapus minta konfirmasi dulu', btnHapus.textContent, 'Ketuk lagi untuk hapus');
  sama('transaksi belum hilang setelah 1 ketukan', document.querySelectorAll('#daftarHariIni .item-transaksi').length, 2);
  btnHapus.click();
  await tidur(400);
  sama('sisa setelah hapus makan', document.getElementById('sisaUang').textContent, 'Rp4.000.000');
  sama('transaksi hari ini tinggal 1', document.querySelectorAll('#daftarHariIni .item-transaksi').length, 1);

  /* --- Ketik cepat: 45 ribu belanja --- */
  document.getElementById('navCatat').click();
  const inputCepat = document.getElementById('ketikCepat');
  inputCepat.value = '45 ribu belanja';
  document.getElementById('btnKetikCepat').click();
  sama('ketik cepat jumlah', document.getElementById('tampilJumlah').textContent, 'Rp45.000');
  document.getElementById('btnSimpan').click();
  await tidur(400);
  sama('sisa setelah belanja 45.000', document.getElementById('sisaUang').textContent, 'Rp3.955.000');

  /* --- Pindah bulan --- */
  document.getElementById('blnSebelumnya').click();
  await tidur(400);
  sama('label bulan mundur', document.getElementById('labelBulan').textContent, 'November 2026');
  sama('sisa bulan lalu 0', document.getElementById('sisaUang').textContent, 'Rp0');
  document.getElementById('btnBulanIni').click();
  await tidur(400);
  sama('kembali ke Desember 2026', document.getElementById('labelBulan').textContent, 'Desember 2026');
  sama('sisa Desember kembali', document.getElementById('sisaUang').textContent, 'Rp3.955.000');

  /* --- Laporan: dompet, kategori, riwayat --- */
  document.getElementById('navLaporan').click();
  benar('layar laporan aktif', document.getElementById('layar-laporan').classList.contains('aktif'));
  sama('laporan 3 dompet', document.querySelectorAll('#daftarDompetLaporan .kartu-laporan').length, 3);
  benar('per kategori ada Belanja', document.getElementById('perKategori').textContent.includes('Belanja'));
  sama('riwayat 1 bulan', document.querySelectorAll('#riwayatBulan .baris-bulan').length, 1);

  /* --- Tagihan: tambah + tandai dibayar --- */
  document.getElementById('tagihanNama').value = 'Listrik';
  document.getElementById('tagihanJumlah').value = '250000';
  document.getElementById('tagihanTanggal').value = '20';
  document.querySelector('#formTagihan button[type="submit"]').click();
  sama('tagihan 1', document.querySelectorAll('#daftarTagihan .kartu-laporan').length, 1);
  const tombolBayar = document.querySelector('#daftarTagihan .tombol-bayar');
  sama('tagihan awal belum dibayar', tombolBayar.textContent, 'Belum dibayar');
  tombolBayar.click();
  sama('tagihan sudah dibayar', document.querySelector('#daftarTagihan .tombol-bayar').textContent, 'Sudah dibayar ✓');

  /* --- Tema: tombol membalik tema yang terlihat di ketukan pertama --- */
  const temaAwal = document.documentElement.getAttribute('data-tema');
  document.getElementById('btnTema').click();
  benar('tema berubah di ketukan pertama', document.documentElement.getAttribute('data-tema') !== temaAwal);
  sama('tema gelap setelah 1 klik', document.documentElement.getAttribute('data-tema'), 'gelap');
  document.getElementById('btnTema').click();
  sama('tema kembali seperti awal', document.documentElement.getAttribute('data-tema'), temaAwal);

  /* --- Data tersimpan cocok dengan layar --- */
  const tersimpan = JSON.parse(window.localStorage.getItem('kk-data-v1'));
  benar('data tersimpan ada', !!tersimpan);
  const totalMasuk = tersimpan.transaksi.filter(function (t) { return t.jenis === 'masuk'; })
    .reduce(function (a, t) { return a + t.jumlah; }, 0);
  const totalKeluar = tersimpan.transaksi.filter(function (t) { return t.jenis === 'keluar'; })
    .reduce(function (a, t) { return a + t.jumlah; }, 0);
  sama('simpanan masuk', totalMasuk, 4000000);
  sama('simpanan keluar', totalKeluar, 45000);
  sama('simpanan sisa = masuk - keluar', totalMasuk - totalKeluar, 3955000);
  sama('simpanan tagihan 1', tersimpan.tagihan.length, 1);

  /* --- Ekspor: dites SEBELUM sapu tombol (data masih dalam keadaan diketahui) --- */
  document.getElementById('btnEkspor').click();
  document.getElementById('btnEksporCsv').click();
  await tidur(200);
  sama('ekspor menangkap 2 file', window.__blobTangkap.length, 2);
  const teksJson = await window.__blobTangkap[0].text();
  const objJson = JSON.parse(teksJson);
  sama('ekspor JSON transaksi', objJson.transaksi.length, 2);
  benar('ekspor JSON ada Gaji', teksJson.includes('"gaji"'));
  benar('ekspor JSON ada jumlah 4000000', teksJson.includes('4000000'));
  const teksCsv = await window.__blobTangkap[1].text();
  benar('ekspor CSV ada baris Gaji', teksCsv.includes('Gaji'));
  benar('ekspor CSV ada jumlah 4000000', teksCsv.includes('4000000'));
  benar('ekspor CSV ada baris Belanja', teksCsv.includes('Belanja'));
  benar('ekspor CSV ada kepala kolom', teksCsv.includes('Tanggal,Jenis,Kategori,Dompet,Keterangan,Jumlah'));

  /* --- Sapu semua tombol: tidak boleh ada yang melempar error --- */
  const semuaTombol = Array.from(document.querySelectorAll('button'));
  benar('jumlah tombol di halaman > 20', semuaTombol.length > 20);
  for (const tombol of semuaTombol) {
    try { tombol.click(); } catch (e) { galatJendela.push('klik ' + (tombol.id || tombol.textContent) + ': ' + e.message); }
  }
  await tidur(300);

  /* Setelah sapu tombol, data harus tetap valid dan angka tetap cocok. */
  const setelahSapu = JSON.parse(window.localStorage.getItem('kk-data-v1'));
  benar('data setelah sapu valid', window.validasiData(setelahSapu) === true);
  const masukSapu = setelahSapu.transaksi.filter(function (t) { return t.jenis === 'masuk'; })
    .reduce(function (a, t) { return a + t.jumlah; }, 0);
  const keluarSapu = setelahSapu.transaksi.filter(function (t) { return t.jenis === 'keluar'; })
    .reduce(function (a, t) { return a + t.jumlah; }, 0);
  const hitungSapu = window.hitungBulan(setelahSapu, '2026-12');
  sama('sisa Desember setelah sapu = masuk - keluar', hitungSapu.sisa, masukSapu - keluarSapu);
  benar('tidak ada transaksi dobel setelah sapu', (function () {
    const id = setelahSapu.transaksi.map(function (t) { return t.id; });
    return new Set(id).size === id.length;
  })());

  sama('NOL error jendela selama tes', galatJendela.length, 0);
  if (galatJendela.length) console.log('Galat jendela:', galatJendela);

  console.log('\nTes DOM: ' + lolos + ' lolos, ' + gagal + ' gagal.');
  process.exit(gagal === 0 ? 0 : 1);
})().catch(function (e) {
  console.log('Tes DOM CRASH: ' + (e && e.stack || e));
  process.exit(1);
});

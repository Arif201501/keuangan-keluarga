/* Tes sinkron + PIN Keuangan Keluarga v2 — jalan di Node, tanpa browser.
   Syarat lolos: SEMUA assert benar. */
'use strict';

const fs = require('fs');
const path = require('path');

global.qrcode = require('../app/qrcode.js');
const A = require('../app/app.js');

let lolos = 0;
let gagal = 0;

function sama(nama, dapat, harap) {
  const ok = JSON.stringify(dapat) === JSON.stringify(harap);
  if (ok) { lolos++; }
  else {
    gagal++;
    console.log('GAGAL: ' + nama + '\n  dapat: ' + JSON.stringify(dapat) + '\n  harap: ' + JSON.stringify(harap));
  }
}

function benar(nama, kondisi) {
  if (kondisi) { lolos++; }
  else { gagal++; console.log('GAGAL: ' + nama); }
}

/* --- Hash --- */
sama('hash deterministik', A.hashTeks('abc'), A.hashTeks('abc'));
benar('hash beda untuk teks beda', A.hashTeks('abc') !== A.hashTeks('abd'));
sama('hash panjang 16 hex', A.hashTeks('x').length, 16);

/* --- PIN --- */
const dataPin = A.buatDataAwal();
benar('PIN awal tidak aktif', A.pinAktif(dataPin.pengaturan) === false);
benar('PIN cocok tanpa PIN = false', A.pinCocok(dataPin.pengaturan, '1234') === false);
benar('setPin 3 digit ditolak', A.setPin(dataPin.pengaturan, '123') === false);
benar('setPin huruf ditolak', A.setPin(dataPin.pengaturan, 'abcd') === false);
benar('setPin 7 digit ditolak', A.setPin(dataPin.pengaturan, '1234567') === false);
benar('setPin 4 digit lolos', A.setPin(dataPin.pengaturan, '1234') === true);
benar('PIN aktif setelah dibuat', A.pinAktif(dataPin.pengaturan) === true);
sama('PIN panjang tersimpan', dataPin.pengaturan.pin.panjang, 4);
benar('PIN benar cocok', A.pinCocok(dataPin.pengaturan, '1234') === true);
benar('PIN salah tidak cocok', A.pinCocok(dataPin.pengaturan, '9999') === false);
benar('hanya hash yang tersimpan, bukan PIN', JSON.stringify(dataPin.pengaturan).indexOf('1234') === -1);
benar('hapusPin salah ditolak', A.hapusPin(dataPin.pengaturan, '0000') === false);
benar('PIN masih aktif setelah hapus gagal', A.pinAktif(dataPin.pengaturan) === true);
benar('hapusPin benar lolos', A.hapusPin(dataPin.pengaturan, '1234') === true);
benar('PIN tidak aktif setelah dihapus', A.pinAktif(dataPin.pengaturan) === false);
benar('setPin 6 digit lolos', A.setPin(dataPin.pengaturan, '123456') === true);
sama('PIN 6 digit panjang tersimpan', dataPin.pengaturan.pin.panjang, 6);
benar('PIN 6 digit cocok', A.pinCocok(dataPin.pengaturan, '123456') === true);

/* --- Paket sinkron: round-trip --- */
function dataContoh() {
  const d = A.buatDataAwal();
  A.tambahTransaksi(d, { jenis: 'masuk', jumlah: 5000000, kategori: 'gaji', dompet: 'belanja', ket: 'Gaji', tanggal: '2026-12-01' });
  A.tambahTransaksi(d, { jenis: 'keluar', jumlah: 137500, kategori: 'belanja', dompet: 'belanja', ket: '', tanggal: '2026-12-02' });
  A.tambahTransaksi(d, { jenis: 'keluar', jumlah: 99999, kategori: 'makan', dompet: 'belanja', ket: 'Makan siang', tanggal: '2026-12-02' });
  d.tagihan.push({ id: 'tg1', nama: 'Listrik', jumlah: 250000, tanggal: 20, dibayar: { '2026-12': true } });
  return d;
}

const d1 = dataContoh();
const paket = A.buatPaketSinkron(d1);
benar('paket berupa teks', typeof paket === 'string' && paket.length > 0);
const urai = A.uraiPaketSinkron(paket);
benar('urai paket ok', urai.ok === true);
sama('urai transaksi sama', urai.data.transaksi.length, 3);
sama('urai jumlah pertama sama', urai.data.transaksi[0].jumlah, 5000000);
sama('urai ket sama', urai.data.transaksi[2].ket, 'Makan siang');
sama('urai tagihan sama', urai.data.tagihan.length, 1);
sama('urai tagihan dibayar sama', urai.data.tagihan[0].dibayar['2026-12'], true);
sama('urai batas dompet sama', urai.data.dompet[0].batas, 3000000);
benar('urai PIN tidak ikut (pengaturan default)', urai.data.pengaturan.pin.aktif === false);

/* Paket rusak ditolak */
benar('paket kosong ditolak', A.uraiPaketSinkron('').ok === false);
benar('paket sampah ditolak', A.uraiPaketSinkron('bukan-paket').ok === false);
const rusak = paket.slice(0, -4) + 'XXXX';
benar('paket checksum salah ditolak', A.uraiPaketSinkron(rusak).ok === false);
const rusak2 = paket.slice(0, 10) + 'Z' + paket.slice(11);
benar('paket isi berubah ditolak', A.uraiPaketSinkron(rusak2).ok === false);

/* --- Bingkai QR --- */
const bingkai = A.potongPaket(paket, 200);
benar('bingkai lebih dari 1 untuk paket besar', bingkai.length > 1);
benar('bingkai diawali KK2|', bingkai.every(function (b) { return b.indexOf('KK2|') === 0; }));
sama('gabung bingkai utuh', A.gabungFrame(bingkai.slice()), paket);
const acak = bingkai.slice().reverse();
acak.push(bingkai[0]);
sama('gabung bingkai acak + dobel', A.gabungFrame(acak), paket);
benar('bingkai kurang satu = null', A.gabungFrame(bingkai.slice(1)) === null);
benar('bingkai kosong = null', A.gabungFrame([]) === null);
benar('bingkai sampah = null', A.gabungFrame(['bukan-qr']) === null);
const bedaTotal = bingkai.slice();
bedaTotal[0] = 'KK2|99|0|xx';
benar('bingkai total beda = null', A.gabungFrame(bedaTotal) === null);

/* --- buatQr --- */
const svg = A.buatQr(bingkai[0]);
benar('buatQr menghasilkan SVG', typeof svg === 'string' && svg.indexOf('<svg') === 0);
const simpanQr = global.qrcode;
delete global.qrcode;
benar('buatQr tanpa library = null', A.buatQr(bingkai[0]) === null);
global.qrcode = simpanQr;

/* --- Gabung data --- */
const lokal = dataContoh();
/* Masuk = klon lokal (ID sama), lalu: ubah transaksi ke-2 (lebih baru),
   tambah transaksi baru, tambah tagihan baru, tambah status dibayar. */
const masuk = JSON.parse(JSON.stringify(lokal));
masuk.transaksi[1].jumlah = 100000;
masuk.transaksi[1].diubah = (lokal.transaksi[1].diubah || 0) + 1000;
masuk.transaksi.push({
  id: 'tx-baru-1', jenis: 'keluar', jumlah: 50000, kategori: 'transport',
  dompet: 'belanja', ket: '', tanggal: '2026-12-03', dibuat: Date.now(), diubah: Date.now(),
});
masuk.tagihan.push({ id: 'tg2', nama: 'Air', jumlah: 100000, tanggal: 10, dibayar: {} });
masuk.tagihan[0].dibayar['2026-11'] = true;
masuk.diperbarui = (lokal.diperbarui || 0) + 5000;
masuk.dompet[0].batas = 4000000;
masuk.pengaturan.tema = 'gelap';
A.setPin(masuk.pengaturan, '9999');

const hasil = A.gabungData(lokal, masuk);
benar('gabung ok', hasil !== null);
sama('gabung transaksi baru 1', hasil.baru, 1);
sama('gabung tagihan baru 1', hasil.baruTagihan, 1);
sama('total transaksi setelah gabung', lokal.transaksi.length, 4);
sama('transaksi diubah menang (lebih baru)', lokal.transaksi[1].jumlah, 100000);
sama('transaksi baru ada', lokal.transaksi.some(function (t) { return t.id === 'tx-baru-1'; }), true);
benar('tidak ada id dobel', (function () {
  const id = lokal.transaksi.map(function (t) { return t.id; });
  return new Set(id).size === id.length;
})());
sama('tagihan dibayar digabung Des', lokal.tagihan[0].dibayar['2026-12'], true);
sama('tagihan dibayar digabung Nov', lokal.tagihan[0].dibayar['2026-11'], true);
sama('batas dompet ikut sisi lebih baru', lokal.dompet[0].batas, 4000000);
benar('tema lokal TIDAK berubah', lokal.pengaturan.tema === 'auto');
benar('PIN lokal TIDAK berubah (tetap tidak aktif)', A.pinAktif(lokal.pengaturan) === false);

/* Gabung lagi (idempotent): tidak ada yang baru. */
const hasil2 = A.gabungData(lokal, masuk);
sama('gabung kedua: 0 baru', hasil2.baru, 0);
sama('gabung kedua: 0 tagihan baru', hasil2.baruTagihan, 0);
sama('gabung kedua: 0 diperbarui', hasil2.diperbarui, 0);

/* Gabung dengan data tidak valid ditolak. */
benar('gabung data rusak = null', A.gabungData(lokal, { dompet: [], transaksi: [], tagihan: [] }) === null);

/* --- Manifest: jalan pintas --- */
const manifest = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'app', 'manifest.webmanifest'), 'utf8'));
benar('manifest punya shortcuts', Array.isArray(manifest.shortcuts) && manifest.shortcuts.length === 2);
sama('shortcut keluar', manifest.shortcuts[0].url, './index.html?catat=keluar');
sama('shortcut masuk', manifest.shortcuts[1].url, './index.html?catat=masuk');
benar('manifest start_url ada', typeof manifest.start_url === 'string');

/* --- Manifest: ikon install Android + service worker (v2.0.2) --- */
function adaIkon(ukuran, tujuan) {
  return manifest.icons.some(function (i) { return i.sizes === ukuran && i.purpose === tujuan && typeof i.src === 'string' && i.src.indexOf('.png') !== -1; });
}
benar('manifest punya ikon 192 any', adaIkon('192x192', 'any'));
benar('manifest punya ikon 512 any', adaIkon('512x512', 'any'));
benar('manifest punya ikon 512 maskable', adaIkon('512x512', 'maskable'));
['icon-192.png', 'icon-512.png', 'icon-512-maskable.png'].forEach(function (nama) {
  benar('file ikon ada: ' + nama, fs.existsSync(path.join(__dirname, '..', 'app', nama)));
});
benar('manifest display standalone', manifest.display === 'standalone');
const sw = fs.readFileSync(path.join(__dirname, '..', 'app', 'sw.js'), 'utf8');
benar('sw.js cache sebut versi', sw.indexOf('kk-v2.1.0') !== -1);
benar('sw.js cache index + app.js', sw.indexOf('./index.html') !== -1 && sw.indexOf('./app.js') !== -1);
benar('app.js daftar sw.js', fs.readFileSync(path.join(__dirname, '..', 'app', 'app.js'), 'utf8').indexOf("register('./sw.js')") !== -1);

/* --- Manifest: bisa diinstal seperti JualanKu (v2.1.0) --- */
benar('manifest punya id', manifest.id === './');
benar('manifest punya scope', manifest.scope === './');
benar('manifest orientasi portrait', manifest.orientation === 'portrait');
benar('manifest theme_color hijau merek', manifest.theme_color === '#0e7a5f');
benar('manifest punya screenshots', Array.isArray(manifest.screenshots) && manifest.screenshots.length >= 2);
benar('manifest screenshot narrow ada', manifest.screenshots.some(function (s) { return s.form_factor === 'narrow'; }));
benar('manifest screenshot wide ada', manifest.screenshots.some(function (s) { return s.form_factor === 'wide'; }));
function ukuranPng(namaFile) {
  /* Baca lebar x tinggi dari IHDR PNG (byte 16-23, big-endian). */
  const b = fs.readFileSync(path.join(__dirname, '..', 'app', namaFile));
  if (b.length < 24 || b[0] !== 0x89 || b[1] !== 0x50) return null;
  return { lebar: b.readUInt32BE(16), tinggi: b.readUInt32BE(20) };
}
manifest.screenshots.forEach(function (s) {
  const file = s.src.replace(/^\.\//, '');
  benar('file screenshot ada: ' + file, fs.existsSync(path.join(__dirname, '..', 'app', file)));
  const ukuran = ukuranPng(file);
  benar('screenshot PNG valid: ' + file, ukuran !== null);
  if (ukuran) {
    sama('ukuran screenshot cocok manifest: ' + file, ukuran.lebar + 'x' + ukuran.tinggi, s.sizes);
  }
  benar('screenshot ada label Indonesia: ' + file, typeof s.label === 'string' && s.label.length > 0);
  benar('screenshot termuat di cache sw.js: ' + file, sw.indexOf('./' + file) !== -1);
});

console.log('\nTes sinkron: ' + lolos + ' lolos, ' + gagal + ' gagal.');
process.exit(gagal === 0 ? 0 : 1);

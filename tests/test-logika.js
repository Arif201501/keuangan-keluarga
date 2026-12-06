/* Tes logika Keuangan Keluarga — jalan di Node, tanpa browser.
   Syarat lolos: SEMUA assert benar, termasuk hitungan rupiah persis. */
'use strict';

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

/* --- Format Rupiah --- */
sama('formatRp 0', A.formatRp(0), 'Rp0');
sama('formatRp 1250000', A.formatRp(1250000), 'Rp1.250.000');
sama('formatRp 125000000', A.formatRp(125000000), 'Rp125.000.000');
sama('formatRp negatif', A.formatRp(-50000), '−Rp50.000');
sama('formatTanda masuk', A.formatTanda(250000), '+Rp250.000');
sama('formatTanda keluar', A.formatTanda(-250000), '−Rp250.000');
sama('formatTanda nol biasa bertanda plus', A.formatTanda(0), '+Rp0');
sama('formatTanda -0 (uang keluar 0) bertanda minus', A.formatTanda(-0), '−Rp0');
sama('parseJumlah', A.parseJumlah('1.250.000'), 1250000);
sama('parseJumlah kosong', A.parseJumlah(''), 0);
sama('parseJumlah 12 digit', A.parseJumlah('1234567890123'), 123456789012);

/* --- Nama bulan & geser bulan --- */
sama('namaBulan', A.namaBulan('2026-12'), 'Desember 2026');
sama('namaBulan Januari', A.namaBulan('2027-01'), 'Januari 2027');
sama('geserBulan maju', A.geserBulan('2026-12', 1), '2027-01');
sama('geserBulan mundur', A.geserBulan('2027-01', -1), '2026-12');

/* --- Ketik cepat --- */
sama('ketik cepat 45 ribu belanja', A.parseCepat('45 ribu belanja'), { jumlah: 45000, kategori: 'belanja', jenis: 'keluar' });
sama('ketik cepat 100 jt gaji', A.parseCepat('100 jt gaji'), { jumlah: 100000000, kategori: 'gaji', jenis: 'masuk' });
sama('ketik cepat 25 makan', A.parseCepat('25 makan'), { jumlah: 25000, kategori: 'makan', jenis: 'keluar' });
sama('ketik cepat 25 ribu makan', A.parseCepat('25 ribu makan'), { jumlah: 25000, kategori: 'makan', jenis: 'keluar' });
sama('ketik cepat 1,5 juta tagihan', A.parseCepat('1,5 juta tagihan'), { jumlah: 1500000, kategori: 'tagihan', jenis: 'keluar' });
sama('ketik cepat tanpa kategori', A.parseCepat('50 ribu'), { jumlah: 50000, kategori: null, jenis: 'keluar' });
sama('ketik cepat tanpa angka', A.parseCepat('belanja saja'), null);
sama('ketik cepat kosong', A.parseCepat(''), null);
sama('ketik cepat 5000', A.parseCepat('5000'), { jumlah: 5000000, kategori: null, jenis: 'keluar' });

/* --- Skenario hitung bulan (angka aneh, harus persis) --- */
const data = A.buatDataAwal();
const BLN = '2026-12';
let r;
r = A.tambahTransaksi(data, { jenis: 'masuk', jumlah: 5000000, kategori: 'gaji', dompet: 'belanja', ket: 'Gaji', tanggal: BLN + '-01' });
benar('tambah gaji ok', r.ok === true);
r = A.tambahTransaksi(data, { jenis: 'keluar', jumlah: 137500, kategori: 'belanja', dompet: 'belanja', ket: '', tanggal: BLN + '-02' });
benar('tambah belanja ok', r.ok === true);
const idBelanja = r.transaksi.id;
r = A.tambahTransaksi(data, { jenis: 'keluar', jumlah: 99999, kategori: 'makan', dompet: 'belanja', ket: '', tanggal: BLN + '-02' });
benar('tambah makan ok', r.ok === true);
const idMakan = r.transaksi.id;
r = A.tambahTransaksi(data, { jenis: 'keluar', jumlah: 250000, kategori: 'tagihan', dompet: 'tagihan', ket: 'Listrik', tanggal: BLN + '-05' });
benar('tambah tagihan ok', r.ok === true);
r = A.tambahTransaksi(data, { jenis: 'masuk', jumlah: 2000000, kategori: 'lainnya', dompet: 'tabungan', ket: '', tanggal: BLN + '-01' });
benar('tambah tabungan ok', r.ok === true);

let hitung = A.hitungBulan(data, BLN);
sama('bulan masuk', hitung.masuk, 7000000);
sama('bulan keluar', hitung.keluar, 487499);
sama('bulan sisa = masuk - keluar persis', hitung.sisa, 6512501);

/* Saldo dompet kumulatif */
sama('saldo dompet belanja', A.saldoDompet(data, 'belanja'), 5000000 - 137500 - 99999);
sama('saldo dompet tagihan', A.saldoDompet(data, 'tagihan'), -250000);
sama('saldo dompet tabungan', A.saldoDompet(data, 'tabungan'), 2000000);

/* Pakai dompet bulan ini */
let pakai = A.pakaiDompetBulan(data, 'belanja', BLN);
sama('pakai belanja bulan', pakai, { masuk: 5000000, keluar: 237499 });
pakai = A.pakaiDompetBulan(data, 'tabungan', BLN);
sama('pakai tabungan bulan', pakai, { masuk: 2000000, keluar: 0 });

/* --- Ubah transaksi: 137500 -> 100000 --- */
r = A.ubahTransaksi(data, idBelanja, { jenis: 'keluar', jumlah: 100000, kategori: 'belanja', dompet: 'belanja', ket: '', tanggal: BLN + '-02' });
benar('ubah ok', r.ok === true);
hitung = A.hitungBulan(data, BLN);
sama('keluar setelah ubah', hitung.keluar, 449999);
sama('sisa setelah ubah', hitung.sisa, 6550001);

/* --- Hapus transaksi makan --- */
benar('hapus ok', A.hapusTransaksi(data, idMakan) === true);
hitung = A.hitungBulan(data, BLN);
sama('keluar setelah hapus', hitung.keluar, 350000);
sama('sisa setelah hapus', hitung.sisa, 6650000);
benar('hapus id tidak ada = false', A.hapusTransaksi(data, 'tidak-ada') === false);

/* Transaksi bulan lain tidak masuk hitungan */
A.tambahTransaksi(data, { jenis: 'keluar', jumlah: 999999, kategori: 'makan', dompet: 'belanja', ket: '', tanggal: '2026-11-15' });
hitung = A.hitungBulan(data, BLN);
sama('bulan lain tidak ikut', hitung.keluar, 350000);
hitung = A.hitungBulan(data, '2026-11');
sama('bulan lalu keluar', hitung.keluar, 999999);

/* Jumlah 0 / negatif ditolak */
r = A.tambahTransaksi(data, { jenis: 'keluar', jumlah: 0, kategori: 'makan', dompet: 'belanja', ket: '', tanggal: BLN + '-03' });
benar('jumlah 0 ditolak', r.ok === false);
r = A.tambahTransaksi(data, { jenis: 'keluar', jumlah: -5000, kategori: 'makan', dompet: 'belanja', ket: '', tanggal: BLN + '-03' });
benar('jumlah negatif ditolak', r.ok === false);

/* --- Status dompet di batas --- */
const dompetBelanja = data.dompet.find(function (d) { return d.id === 'belanja'; });
sama('status 79 persen Aman', A.statusDompet(dompetBelanja, { masuk: 0, keluar: 2370000 }).label, 'Aman');
sama('status 80 persen Mendekati batas', A.statusDompet(dompetBelanja, { masuk: 0, keluar: 2400000 }).label, 'Mendekati batas');
sama('status 100 persen Mendekati batas', A.statusDompet(dompetBelanja, { masuk: 0, keluar: 3000000 }).label, 'Mendekati batas');
sama('status 101 persen Terlampaui', A.statusDompet(dompetBelanja, { masuk: 0, keluar: 3030000 }).label, 'Terlampaui');
sama('sisa batas 79 persen', A.statusDompet(dompetBelanja, { masuk: 0, keluar: 2370000 }).sisa, 630000);
const dompetTabungan = data.dompet.find(function (d) { return d.id === 'tabungan'; });
sama('tabungan 50 persen Belum tercapai', A.statusDompet(dompetTabungan, { masuk: 250000, keluar: 0 }).label, 'Belum tercapai');
sama('tabungan 80 persen Mendekati target', A.statusDompet(dompetTabungan, { masuk: 400000, keluar: 0 }).label, 'Mendekati target');
sama('tabungan 100 persen Target tercapai', A.statusDompet(dompetTabungan, { masuk: 500000, keluar: 0 }).label, 'Target tercapai');
sama('tabungan 400 persen Target tercapai', A.statusDompet(dompetTabungan, { masuk: 2000000, keluar: 0 }).label, 'Target tercapai');
sama('persen dibatasi tampil 100', Math.min(100, A.statusDompet(dompetTabungan, { masuk: 2000000, keluar: 0 }).persen), 100);

/* --- Per kategori & riwayat --- */
const perKat = A.perKategoriBulan(data, BLN);
sama('per kategori urut besar dulu', perKat.map(function (k) { return k.id; }), ['tagihan', 'belanja']);
sama('per kategori tagihan', perKat[0].jumlah, 250000);
const riwayat = A.riwayatBulanan(data);
sama('riwayat bulan terbaru dulu', riwayat.map(function (x) { return x.kunci; }), ['2026-12', '2026-11']);
sama('riwayat sisa Des', riwayat[0].sisa, 6650000);
sama('riwayat sisa Nov', riwayat[1].sisa, -999999);

/* --- Urutan transaksi --- */
const urut = A.urutTransaksi(data);
benar('urut: tanggal terbaru dulu', urut[0].tanggal === BLN + '-05');
benar('urut: jumlah cocok', urut.length === 5);

/* --- Validasi data cadangan --- */
benar('validasi data benar', A.validasiData(data) === true);
benar('validasi null salah', A.validasiData(null) === false);
benar('validasi dompet kosong salah', A.validasiData({ dompet: [], transaksi: [], tagihan: [] }) === false);
const rusak = JSON.parse(JSON.stringify(data));
rusak.transaksi[0].jumlah = -5;
benar('validasi jumlah negatif salah', A.validasiData(rusak) === false);
const rusak2 = JSON.parse(JSON.stringify(data));
rusak2.transaksi[0].tanggal = 'kemarin';
benar('validasi tanggal salah', A.validasiData(rusak2) === false);

/* JSON round-trip: angka tetap sama */
const pulih = JSON.parse(JSON.stringify(data));
benar('round-trip valid', A.validasiData(pulih) === true);
sama('round-trip sisa sama', A.hitungBulan(pulih, BLN).sisa, 6650000);

/* --- escapeHtml --- */
sama('escapeHtml', A.escapeHtml('<b>"x"</b> & \'y\''), '&lt;b&gt;&quot;x&quot;&lt;/b&gt; &amp; &#39;y&#39;');

/* --- Kategori per jenis --- */
sama('kategori keluar ada 7', A.kategoriUntukJenis('keluar').length, 7);
sama('kategori masuk ada 2', A.kategoriUntukJenis('masuk').length, 2);
benar('kategori keluar tanpa gaji', A.kategoriUntukJenis('keluar').every(function (k) { return k.id !== 'gaji'; }));
benar('kategori masuk tanpa belanja', A.kategoriUntukJenis('masuk').every(function (k) { return k.id !== 'belanja'; }));

console.log('\nTes logika: ' + lolos + ' lolos, ' + gagal + ' gagal.');
process.exit(gagal === 0 ? 0 : 1);

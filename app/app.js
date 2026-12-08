/* Keuangan Keluarga v2.1.4
   Data hanya di HP ini (localStorage). Tanpa akun, tanpa iklan, tanpa sambung bank.
   Kata yang dipakai: Uang Masuk, Uang Keluar, Sisa Uang, Belanja, Tagihan, Tabungan.
   v2: kunci PIN (lokal), sinkron HP pasangan lewat kode QR (langsung antar HP,
   tanpa server, tanpa akun), jalan pintas Catat dari layar utama.
   v2.0.1: perbaiki C2 — ringkasan Masuk/Keluar tidak lagi meluber di angka besar.
   v2.0.2: bisa diinstal di HP Android — ikon PNG 192/512 + service worker.
   v2.1.0: syarat install lengkap (id/scope/orientasi + tangkapan layar di
   manifest); toast panjang tidak lagi terpotong; tombol utama tetap kontras di
   mode gelap; kartu tagihan dan riwayat bulanan rapi; "Uang Keluar Rp0" tidak
   lagi bertanda +; warna bilah atas mengikuti tema.
   v2.1.1: perbaiki C3 — atribut hidden kini selalu menyembunyikan elemen
   ([hidden] { display: none !important; }), tombol "Kembali ke bulan ini"
   tidak lagi tampil saat sudah di bulan ini.
   v2.1.2: install diperbaiki — SW install non-atomik (satu aset gagal tidak
   menggagalkan SW, pelajaran JualanKu v2), pendaftaran SW pindah ke
   index.html (lepas dari init aplikasi), tombol "Pasang di Layar Utama"
   di beranda (pakai beforeinstallprompt Chrome).
   v2.1.4: perbaiki temuan QC v2.1.3 (M1) — baris "tentang" di layar Laporan
   kini dirender dari konstanta VERSI saat init, bukan ditulis manual di HTML
   (HTML pernah tulis v2.1.1 padahal VERSI 2.1.3). Plus: acara.prompt() kini
   punya .catch supaya tidak ada unhandled rejection.
   v2.1.3: tombol "Pasang di Layar Utama" selalu tampil — sebelumnya cuma muncul
   kalau Chrome sempat menembakkan beforeinstallprompt, jadi di HP bos tombolnya
   tidak ada sama sekali. Kalau Chrome belum menawarkan, ketuk tombol tetap
   mengarahkan ke cara manual lewat menu (toast mintaPasang). */

'use strict';

const KUNCI = 'kk-data-v1';
const VERSI = '2.1.4';

const DOMPET_AWAL = [
  { id: 'belanja', nama: 'Belanja Keluarga', ikon: '🧺', jenis: 'keluar', batas: 3000000 },
  { id: 'tagihan', nama: 'Tagihan', ikon: '🧾', jenis: 'keluar', batas: 1500000 },
  { id: 'tabungan', nama: 'Tabungan', ikon: '💰', jenis: 'tabung', batas: 500000 },
];

const KATEGORI = [
  { id: 'belanja', nama: 'Belanja', ikon: '🧺', jenis: 'keluar' },
  { id: 'makan', nama: 'Makan', ikon: '🍽️', jenis: 'keluar' },
  { id: 'transport', nama: 'Transport', ikon: '🚗', jenis: 'keluar' },
  { id: 'tagihan', nama: 'Tagihan', ikon: '🧾', jenis: 'keluar' },
  { id: 'kesehatan', nama: 'Kesehatan', ikon: '❤️', jenis: 'keluar' },
  { id: 'sekolah', nama: 'Sekolah Anak', ikon: '🎒', jenis: 'keluar' },
  { id: 'lainnya', nama: 'Lainnya', ikon: '➕', jenis: 'dua' },
  { id: 'gaji', nama: 'Gaji', ikon: '💼', jenis: 'masuk' },
];

const NAMA_BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];

/* ---------------- Fungsi murni (bisa dites di Node) ---------------- */

function buatId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

function buatDataAwal() {
  return {
    versi: VERSI,
    diperbarui: Date.now(),
    dompet: DOMPET_AWAL.map(function (d) { return { id: d.id, nama: d.nama, ikon: d.ikon, jenis: d.jenis, batas: d.batas }; }),
    transaksi: [],
    tagihan: [],
    pengaturan: { tema: 'auto', pin: { aktif: false, hash: '', panjang: 4 } },
  };
}

function formatRp(n) {
  const nilai = Math.trunc(Number(n) || 0);
  const angka = Math.abs(nilai).toLocaleString('id-ID');
  return (nilai < 0 ? '−Rp' : 'Rp') + angka;
}

function formatTanda(n) {
  let nilai = Number(n);
  if (isNaN(nilai)) nilai = 0;
  nilai = Math.trunc(nilai);
  const angka = Math.abs(nilai).toLocaleString('id-ID');
  /* -0 (uang keluar 0) tetap bertanda minus, 0 biasa bertanda plus. */
  const negatif = nilai < 0 || Object.is(nilai, -0);
  return (negatif ? '−' : '+') + 'Rp' + angka;
}

function parseJumlah(teks) {
  const angka = String(teks || '').replace(/[^0-9]/g, '');
  if (!angka) return 0;
  return parseInt(angka.slice(0, 12), 10);
}

function kunciBulanDariTanggal(tanggal) {
  return String(tanggal || '').slice(0, 7);
}

function namaBulan(kunciBulan) {
  const bagian = String(kunciBulan || '').split('-');
  const tahun = bagian[0] || '';
  const bulan = parseInt(bagian[1] || '1', 10);
  return NAMA_BULAN[bulan - 1] + ' ' + tahun;
}

function tanggalHariIni() {
  const kini = new Date();
  const tgl = String(kini.getDate()).padStart(2, '0');
  const bln = String(kini.getMonth() + 1).padStart(2, '0');
  return kini.getFullYear() + '-' + bln + '-' + tgl;
}

function kunciBulanIni() {
  return kunciBulanDariTanggal(tanggalHariIni());
}

function geserBulan(kunciBulan, langkah) {
  const bagian = String(kunciBulan).split('-');
  let tahun = parseInt(bagian[0], 10);
  let bulan = parseInt(bagian[1], 10) + langkah;
  while (bulan < 1) { bulan += 12; tahun -= 1; }
  while (bulan > 12) { bulan -= 12; tahun += 1; }
  return tahun + '-' + String(bulan).padStart(2, '0');
}

function hitungBulan(data, kunciBulan) {
  let masuk = 0;
  let keluar = 0;
  for (const t of data.transaksi) {
    if (kunciBulanDariTanggal(t.tanggal) !== kunciBulan) continue;
    if (t.jenis === 'masuk') masuk += t.jumlah;
    else keluar += t.jumlah;
  }
  return { masuk: masuk, keluar: keluar, sisa: masuk - keluar };
}

function saldoDompet(data, dompetId) {
  let saldo = 0;
  for (const t of data.transaksi) {
    if (t.dompet !== dompetId) continue;
    saldo += t.jenis === 'masuk' ? t.jumlah : -t.jumlah;
  }
  return saldo;
}

function pakaiDompetBulan(data, dompetId, kunciBulan) {
  let masuk = 0;
  let keluar = 0;
  for (const t of data.transaksi) {
    if (t.dompet !== dompetId) continue;
    if (kunciBulanDariTanggal(t.tanggal) !== kunciBulan) continue;
    if (t.jenis === 'masuk') masuk += t.jumlah;
    else keluar += t.jumlah;
  }
  return { masuk: masuk, keluar: keluar };
}

/* Status dompet: 3 label dengan kata, bukan hanya warna.
   Dompet keluar: persen = keluar / batas. Dompet tabung: persen = masuk / batas. */
function statusDompet(dompet, pakai) {
  const batas = Number(dompet.batas) || 0;
  if (batas <= 0) return { persen: 0, label: 'Tanpa batas', kelas: 'aman', sisa: null };
  if (dompet.jenis === 'tabung') {
    const persen = (pakai.masuk / batas) * 100;
    if (persen >= 100) return { persen: persen, label: 'Target tercapai', kelas: 'aman', sisa: 0 };
    if (persen >= 80) return { persen: persen, label: 'Mendekati target', kelas: 'dekat', sisa: batas - pakai.masuk };
    return { persen: persen, label: 'Belum tercapai', kelas: 'aman', sisa: batas - pakai.masuk };
  }
  const persen = (pakai.keluar / batas) * 100;
  if (persen > 100) return { persen: persen, label: 'Terlampaui', kelas: 'lewat', sisa: batas - pakai.keluar };
  if (persen >= 80) return { persen: persen, label: 'Mendekati batas', kelas: 'dekat', sisa: batas - pakai.keluar };
  return { persen: persen, label: 'Aman', kelas: 'aman', sisa: batas - pakai.keluar };
}

function perKategoriBulan(data, kunciBulan) {
  const peta = {};
  for (const t of data.transaksi) {
    if (t.jenis !== 'keluar') continue;
    if (kunciBulanDariTanggal(t.tanggal) !== kunciBulan) continue;
    peta[t.kategori] = (peta[t.kategori] || 0) + t.jumlah;
  }
  const hasil = Object.keys(peta).map(function (id) {
    const kat = KATEGORI.find(function (k) { return k.id === id; }) || { nama: 'Lainnya', ikon: '➕' };
    return { id: id, nama: kat.nama, ikon: kat.ikon, jumlah: peta[id] };
  });
  hasil.sort(function (a, b) { return b.jumlah - a.jumlah; });
  return hasil;
}

function riwayatBulanan(data) {
  const peta = {};
  for (const t of data.transaksi) {
    const kunci = kunciBulanDariTanggal(t.tanggal);
    if (!peta[kunci]) peta[kunci] = { masuk: 0, keluar: 0 };
    if (t.jenis === 'masuk') peta[kunci].masuk += t.jumlah;
    else peta[kunci].keluar += t.jumlah;
  }
  const hasil = Object.keys(peta).map(function (kunci) {
    return { kunci: kunci, masuk: peta[kunci].masuk, keluar: peta[kunci].keluar, sisa: peta[kunci].masuk - peta[kunci].keluar };
  });
  hasil.sort(function (a, b) { return b.kunci.localeCompare(a.kunci); });
  return hasil;
}

function kategoriUntukJenis(jenis) {
  return KATEGORI.filter(function (k) { return k.jenis === jenis || k.jenis === 'dua'; });
}

function cariKategori(id) {
  return KATEGORI.find(function (k) { return k.id === id; }) || null;
}

function cariDompet(data, id) {
  return data.dompet.find(function (d) { return d.id === id; }) || null;
}

/* Ketik cepat: "45 ribu belanja" -> { jumlah: 45000, kategori: 'belanja', jenis: 'keluar' }
   "100 jt gaji" -> { jumlah: 100000000, kategori: 'gaji', jenis: 'masuk' }
   "25 makan" -> { jumlah: 25000, kategori: 'makan', jenis: 'keluar' } */
function parseCepat(teks) {
  const bersih = String(teks || '').toLowerCase().trim();
  if (!bersih) return null;
  const cocok = bersih.match(/(\d+(?:[.,]\d+)?)\s*(rb|ribu|jt|juta|k)?/);
  if (!cocok) return null;
  let angka = parseFloat(cocok[1].replace(',', '.'));
  const satuan = cocok[2] || '';
  if (satuan === 'rb' || satuan === 'ribu' || satuan === 'k') angka *= 1000;
  else if (satuan === 'jt' || satuan === 'juta') angka *= 1000000;
  else angka *= 1000; /* tanpa satuan = ribuan, sesuai dokumentasi ("25 makan" -> 25000) */
  const jumlah = Math.trunc(angka);
  if (jumlah <= 0) return null;
  let kategori = null;
  for (const k of KATEGORI) {
    if (k.id === 'lainnya') continue;
    if (bersih.includes(k.nama.toLowerCase())) { kategori = k.id; break; }
  }
  if (!kategori && bersih.includes('anak')) kategori = 'sekolah';
  const kat = kategori ? cariKategori(kategori) : null;
  const jenis = kat && kat.jenis === 'masuk' ? 'masuk' : 'keluar';
  return { jumlah: jumlah, kategori: kategori, jenis: jenis };
}

function tambahTransaksi(data, tx) {
  const baru = {
    id: buatId(),
    jenis: tx.jenis === 'masuk' ? 'masuk' : 'keluar',
    jumlah: Math.trunc(Number(tx.jumlah) || 0),
    kategori: tx.kategori || 'lainnya',
    dompet: tx.dompet || 'belanja',
    ket: String(tx.ket || '').slice(0, 80),
    tanggal: tx.tanggal || tanggalHariIni(),
    dibuat: Date.now(),
    diubah: Date.now(),
  };
  if (baru.jumlah <= 0) return { ok: false, alasan: 'Jumlah harus lebih dari 0.' };
  if (!cariKategori(baru.kategori)) baru.kategori = 'lainnya';
  if (!cariDompet(data, baru.dompet)) baru.dompet = 'belanja';
  data.transaksi.push(baru);
  return { ok: true, transaksi: baru };
}

function ubahTransaksi(data, id, tx) {
  const lama = data.transaksi.find(function (t) { return t.id === id; });
  if (!lama) return { ok: false, alasan: 'Transaksi tidak ditemukan.' };
  const jumlah = Math.trunc(Number(tx.jumlah) || 0);
  if (jumlah <= 0) return { ok: false, alasan: 'Jumlah harus lebih dari 0.' };
  lama.jenis = tx.jenis === 'masuk' ? 'masuk' : 'keluar';
  lama.jumlah = jumlah;
  lama.kategori = cariKategori(tx.kategori) ? tx.kategori : 'lainnya';
  lama.dompet = cariDompet(data, tx.dompet) ? tx.dompet : 'belanja';
  lama.ket = String(tx.ket || '').slice(0, 80);
  lama.tanggal = tx.tanggal || lama.tanggal;
  lama.diubah = Date.now();
  return { ok: true, transaksi: lama };
}

function hapusTransaksi(data, id) {
  const awal = data.transaksi.length;
  data.transaksi = data.transaksi.filter(function (t) { return t.id !== id; });
  return data.transaksi.length < awal;
}

function urutTransaksi(data) {
  return data.transaksi.slice().sort(function (a, b) {
    if (a.tanggal !== b.tanggal) return b.tanggal.localeCompare(a.tanggal);
    return b.dibuat - a.dibuat;
  });
}

function validasiData(obj) {
  if (!obj || typeof obj !== 'object') return false;
  if (!Array.isArray(obj.dompet) || obj.dompet.length === 0) return false;
  if (!Array.isArray(obj.transaksi)) return false;
  if (!Array.isArray(obj.tagihan)) return false;
  for (const d of obj.dompet) {
    if (!d.id || !d.nama || (d.jenis !== 'keluar' && d.jenis !== 'tabung')) return false;
    if (typeof d.batas !== 'number' || d.batas < 0) return false;
  }
  for (const t of obj.transaksi) {
    if (!t.id || (t.jenis !== 'masuk' && t.jenis !== 'keluar')) return false;
    if (typeof t.jumlah !== 'number' || t.jumlah <= 0) return false;
    if (typeof t.tanggal !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(t.tanggal)) return false;
  }
  return true;
}

function escapeHtml(teks) {
  return String(teks || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* ---------------- Hash kecil (checksum paket + kunci PIN) ----------------
   cyrb53: cepat, deterministik, cukup untuk cek utuh paket dan kunci lokal.
   Ini BUKAN enkripsi — PIN hanya kunci layar, data tetap di HP ini. */
function hashTeks(teks) {
  const s = String(teks || '');
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let i = 0; i < s.length; i++) {
    const ch = s.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (h2 >>> 0).toString(16).padStart(8, '0') + (h1 >>> 0).toString(16).padStart(8, '0');
}

/* ---------------- Kunci PIN (lokal saja) ---------------- */
function pinAktif(pengaturan) {
  return !!(pengaturan && pengaturan.pin && pengaturan.pin.aktif && pengaturan.pin.hash);
}

function pinCocok(pengaturan, pin) {
  if (!pinAktif(pengaturan)) return false;
  return pengaturan.pin.hash === hashTeks('kk-pin-v2:' + String(pin));
}

function setPin(pengaturan, pin) {
  const p = String(pin || '');
  if (!/^\d{4,6}$/.test(p)) return false;
  pengaturan.pin = { aktif: true, hash: hashTeks('kk-pin-v2:' + p), panjang: p.length };
  return true;
}

function hapusPin(pengaturan, pin) {
  if (!pinCocok(pengaturan, pin)) return false;
  pengaturan.pin = { aktif: false, hash: '', panjang: 4 };
  return true;
}

/* ---------------- Sinkron HP pasangan (langsung antar HP, tanpa server) ----------------
   Paket = checksum + base64url(JSON ringkas). Pengaturan (termasuk PIN dan tema)
   TIDAK ikut terkirim — PIN tidak pernah keluar dari HP ini. */
function keBase64(teks) {
  if (typeof Buffer !== 'undefined') return Buffer.from(teks, 'utf8').toString('base64');
  return btoa(unescape(encodeURIComponent(teks)));
}

function dariBase64(b64) {
  if (typeof Buffer !== 'undefined') return Buffer.from(b64, 'base64').toString('utf8');
  return decodeURIComponent(escape(atob(b64)));
}

function keBase64Url(teks) {
  return keBase64(teks).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function dariBase64Url(b64u) {
  let b = String(b64u || '').replace(/-/g, '+').replace(/_/g, '/');
  while (b.length % 4) b += '=';
  return dariBase64(b);
}

/* Bentuk ringkas: transaksi/tagihan/dompet jadi larik (tanpa nama kunci),
   supaya paket QR lebih pendek. */
function padatkanData(data) {
  return {
    v: 2,
    u: data.diperbarui || 0,
    d: data.dompet.map(function (x) { return [x.id, x.nama, x.ikon, x.jenis, x.batas]; }),
    t: data.transaksi.map(function (x) {
      return [x.id, x.jenis, x.jumlah, x.kategori, x.dompet, x.ket || '', x.tanggal, x.dibuat, x.diubah || x.dibuat];
    }),
    g: data.tagihan.map(function (x) { return [x.id, x.nama, x.jumlah, x.tanggal, x.dibayar || {}]; }),
  };
}

function longgarkanData(p) {
  if (!p || p.v !== 2 || !Array.isArray(p.d) || !Array.isArray(p.t) || !Array.isArray(p.g)) return null;
  const data = buatDataAwal();
  data.diperbarui = typeof p.u === 'number' ? p.u : 0;
  data.dompet = p.d.map(function (x) {
    return { id: String(x[0]), nama: String(x[1]), ikon: String(x[2]), jenis: x[3] === 'tabung' ? 'tabung' : 'keluar', batas: Number(x[4]) || 0 };
  });
  data.transaksi = p.t.map(function (x) {
    return {
      id: String(x[0]), jenis: x[1] === 'masuk' ? 'masuk' : 'keluar',
      jumlah: Number(x[2]) || 0, kategori: String(x[3]), dompet: String(x[4]),
      ket: String(x[5] || ''), tanggal: String(x[6]),
      dibuat: Number(x[7]) || 0, diubah: Number(x[8]) || Number(x[7]) || 0,
    };
  });
  data.tagihan = p.g.map(function (x) {
    return { id: String(x[0]), nama: String(x[1]), jumlah: Number(x[2]) || 0, tanggal: Number(x[3]) || 1, dibayar: x[4] || {} };
  });
  if (!validasiData(data)) return null;
  return data;
}

function buatPaketSinkron(data) {
  const isi = JSON.stringify(padatkanData(data));
  return hashTeks(isi) + '.' + keBase64Url(isi);
}

function uraiPaketSinkron(paket) {
  const teks = String(paket || '').trim();
  const titik = teks.indexOf('.');
  if (titik <= 0) return { ok: false, alasan: 'format paket salah' };
  const jumlah = teks.slice(0, titik);
  const b64 = teks.slice(titik + 1);
  let isi = '';
  try { isi = dariBase64Url(b64); } catch (e) { return { ok: false, alasan: 'kode tidak bisa dibaca' }; }
  if (hashTeks(isi) !== jumlah) return { ok: false, alasan: 'kode rusak (checksum tidak cocok)' };
  let p = null;
  try { p = JSON.parse(isi); } catch (e) { return { ok: false, alasan: 'kode tidak bisa dibaca' }; }
  const data = longgarkanData(p);
  if (!data) return { ok: false, alasan: 'isi kode tidak valid' };
  return { ok: true, data: data };
}

/* Potong paket jadi bingkai QR: "KK2|total|indeks|potongan". */
function potongPaket(paket, ukuran) {
  const n = ukuran || 1000;
  const teks = String(paket || '');
  const total = Math.max(1, Math.ceil(teks.length / n));
  const bingkai = [];
  for (let i = 0; i < total; i++) {
    bingkai.push('KK2|' + total + '|' + i + '|' + teks.slice(i * n, (i + 1) * n));
  }
  return bingkai;
}

/* Gabung bingkai (boleh acak urutannya, boleh ada dobel). Kurang satu saja -> null. */
function gabungFrame(daftar) {
  const kumpul = {};
  let total = 0;
  for (const teks of daftar || []) {
    if (typeof teks !== 'string' || teks.indexOf('KK2|') !== 0) continue;
    const bagian = teks.split('|');
    if (bagian.length < 4) continue;
    const t = parseInt(bagian[1], 10);
    const i = parseInt(bagian[2], 10);
    if (!(t > 0) || isNaN(i) || i < 0 || i >= t) continue;
    if (total !== 0 && total !== t) return null;
    total = t;
    if (kumpul[i] === undefined) kumpul[i] = bagian.slice(3).join('|');
  }
  if (total === 0) return null;
  const kunci = Object.keys(kumpul);
  if (kunci.length !== total) return null;
  let hasil = '';
  for (let i = 0; i < total; i++) hasil += kumpul[i];
  return hasil;
}

/* Gabung data pasangan ke data lokal, tanpa dobel.
   Transaksi sama id -> yang diubah paling akhir yang menang.
   Tagihan sama id -> status dibayar digabung per bulan; nama/jumlah/tanggal ikut
   sisi yang datanya lebih baru. Batas dompet ikut sisi yang datanya lebih baru.
   Pengaturan lokal (tema, PIN) TIDAK berubah. */
function gabungData(lokal, masuk) {
  if (!validasiData(lokal) || !validasiData(masuk)) return null;
  let baru = 0;
  let baruTagihan = 0;
  let diperbarui = 0;

  const petaTx = {};
  lokal.transaksi.forEach(function (t) { petaTx[t.id] = t; });
  for (const t of masuk.transaksi) {
    const lama = petaTx[t.id];
    if (!lama) {
      lokal.transaksi.push(JSON.parse(JSON.stringify(t)));
      petaTx[t.id] = lokal.transaksi[lokal.transaksi.length - 1];
      baru++;
    } else {
      const wLama = lama.diubah || lama.dibuat || 0;
      const wBaru = t.diubah || t.dibuat || 0;
      if (wBaru > wLama) {
        const salin = JSON.parse(JSON.stringify(t));
        Object.keys(lama).forEach(function (k) { delete lama[k]; });
        Object.assign(lama, salin);
        diperbarui++;
      }
    }
  }

  const petaTagihan = {};
  lokal.tagihan.forEach(function (g) { petaTagihan[g.id] = g; });
  for (const g of masuk.tagihan) {
    const lama = petaTagihan[g.id];
    if (!lama) {
      lokal.tagihan.push(JSON.parse(JSON.stringify(g)));
      petaTagihan[g.id] = lokal.tagihan[lokal.tagihan.length - 1];
      baruTagihan++;
    } else {
      const gabungBayar = Object.assign({}, lama.dibayar || {}, g.dibayar || {});
      let beda = JSON.stringify(gabungBayar) !== JSON.stringify(lama.dibayar || {});
      lama.dibayar = gabungBayar;
      if (lama.nama !== g.nama || lama.jumlah !== g.jumlah || lama.tanggal !== g.tanggal) {
        if ((masuk.diperbarui || 0) > (lokal.diperbarui || 0)) {
          lama.nama = g.nama;
          lama.jumlah = g.jumlah;
          lama.tanggal = g.tanggal;
        }
        beda = true;
      }
      if (beda) diperbarui++;
    }
  }

  for (const d of masuk.dompet) {
    const lama = cariDompet(lokal, d.id);
    if (!lama) {
      lokal.dompet.push(JSON.parse(JSON.stringify(d)));
    } else if ((masuk.diperbarui || 0) > (lokal.diperbarui || 0)) {
      lama.nama = d.nama;
      lama.ikon = d.ikon;
      lama.jenis = d.jenis;
      lama.batas = d.batas;
    }
  }

  lokal.diperbarui = Math.max(lokal.diperbarui || 0, masuk.diperbarui || 0, Date.now());
  return { data: lokal, baru: baru, baruTagihan: baruTagihan, diperbarui: diperbarui };
}

/* Buat gambar QR (SVG) dari satu bingkai. Butuh library qrcode.js.
   Mengembalikan null kalau library belum termuat. */
function buatQr(teks) {
  try {
    if (typeof qrcode === 'undefined') return null;
    const qr = qrcode(0, 'M');
    qr.addData(teks);
    qr.make();
    return qr.createSvgTag({ cellSize: 4, margin: 2 });
  } catch (e) {
    return null;
  }
}

/* ---------------- Lapisan tampilan (hanya jalan di browser) ---------------- */

if (typeof document !== 'undefined' && typeof window !== 'undefined') {
  let data = null;
  let bulanAktif = kunciBulanIni();
  let dompetAktif = 'belanja';
  let layarAktif = 'beranda';
  let draf = null;
  let timerToast = null;
  let acaraPasang = null; /* event beforeinstallprompt Chrome, kalau ada */

  /* --- Kunci PIN --- */
  let pinMode = 'buka'; /* buka | atur | aturUlang | ubahLama | matikan */
  let pinMasuk = '';
  let pinBaru = '';
  let pinLanjut = null; /* 'keluar' | 'masuk' dari jalan pintas, dibuka setelah kunci terbuka */

  /* --- Sinkron QR --- */
  let sinkronBingkai = [];
  let sinkronIndeks = 0;
  let sinkronTimer = null;
  let sinkronKamera = null;
  let sinkronRaf = null;
  let sinkronTerkumpul = {};
  let sinkronTotal = 0;

  const $ = function (id) { return document.getElementById(id); };

  function muat() {
    try {
      const mentah = window.localStorage.getItem(KUNCI);
      if (!mentah) return buatDataAwal();
      const obj = JSON.parse(mentah);
      if (!validasiData(obj)) return buatDataAwal();
      if (!obj.pengaturan) obj.pengaturan = { tema: 'auto', pin: { aktif: false, hash: '', panjang: 4 } };
      if (!obj.pengaturan.pin) obj.pengaturan.pin = { aktif: false, hash: '', panjang: 4 };
      if (typeof obj.diperbarui !== 'number') obj.diperbarui = 0;
      for (const t of obj.transaksi) {
        if (typeof t.diubah !== 'number') t.diubah = t.dibuat || 0;
      }
      return obj;
    } catch (e) {
      return buatDataAwal();
    }
  }

  function simpan() {
    try {
      data.diperbarui = Date.now();
      window.localStorage.setItem(KUNCI, JSON.stringify(data));
    } catch (e) { /* penyimpanan penuh: tetap jalan di layar */ }
  }

  function tampilToast(pesan) {
    const el = $('toast');
    el.textContent = pesan;
    el.hidden = false;
    if (timerToast) clearTimeout(timerToast);
    timerToast = setTimeout(function () { el.hidden = true; }, 1500);
  }

  function sembunyikanToast() {
    const el = $('toast');
    el.hidden = true;
    if (timerToast) { clearTimeout(timerToast); timerToast = null; }
  }

  function terapkanTema() {
    const pilihan = (data.pengaturan && data.pengaturan.tema) || 'auto';
    let gelap = false;
    if (pilihan === 'gelap') gelap = true;
    else if (pilihan === 'terang') gelap = false;
    else if (window.matchMedia) gelap = window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.setAttribute('data-tema', gelap ? 'gelap' : 'terang');
    const metaTema = document.getElementById('metaTema');
    if (metaTema) metaTema.setAttribute('content', gelap ? '#101112' : '#0e7a5f');
    const tombol = $('btnTema');
    if (tombol) tombol.textContent = gelap ? '☀️' : '🌙';
    const pilih = $('pilihTema');
    if (pilih) pilih.value = pilihan;
  }

  /* Tombol tema membalik tema yang sedang terlihat — ketukan pertama
     SELALU mengubah tampilan (tidak lagi berputar lewat "auto" dulu). */
  function gantiTema() {
    const gelapSekarang = document.documentElement.getAttribute('data-tema') === 'gelap';
    data.pengaturan.tema = gelapSekarang ? 'terang' : 'gelap';
    simpan();
    terapkanTema();
    tampilToast(gelapSekarang ? 'Tema terang' : 'Tema gelap');
  }

  function tampilkanLayar(nama) {
    layarAktif = nama;
    document.querySelectorAll('.layar').forEach(function (el) { el.classList.remove('aktif'); });
    const target = $('layar-' + nama);
    if (target) target.classList.add('aktif');
    document.querySelectorAll('.nav-item').forEach(function (el) { el.classList.remove('aktif'); });
    if (nama === 'beranda') $('navBeranda').classList.add('aktif');
    if (nama === 'laporan') $('navLaporan').classList.add('aktif');
    window.scrollTo(0, 0);
    if (nama === 'beranda') renderBeranda();
    if (nama === 'laporan') renderLaporan();
  }

  /* Animasi angka sisa uang (<= 250ms, dilewati kalau pengguna mematikan animasi). */
  function animasiAngka(el, dari, ke) {
    const kurangiGerak = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (kurangiGerak || dari === ke) { el.textContent = formatRp(ke); return; }
    const awal = performance.now();
    const durasi = 250;
    function langkah(waktu) {
      const jalan = Math.min(1, (waktu - awal) / durasi);
      const nilai = Math.round(dari + (ke - dari) * jalan);
      el.textContent = formatRp(nilai);
      if (jalan < 1) requestAnimationFrame(langkah);
    }
    requestAnimationFrame(langkah);
  }

  let sisaTerakhir = null;

  function renderBeranda() {
    const hitung = hitungBulan(data, bulanAktif);
    const elSisa = $('sisaUang');
    if (sisaTerakhir === null) elSisa.textContent = formatRp(hitung.sisa);
    else animasiAngka(elSisa, sisaTerakhir, hitung.sisa);
    sisaTerakhir = hitung.sisa;
    $('totalMasuk').textContent = formatTanda(hitung.masuk);
    $('totalKeluar').textContent = formatTanda(-hitung.keluar);
    $('labelBulan').textContent = namaBulan(bulanAktif);
    $('sisaSub').textContent = bulanAktif === kunciBulanIni() ? 'Bulan ini' : namaBulan(bulanAktif);
    $('btnBulanIni').hidden = bulanAktif === kunciBulanIni();

    const wadah = $('daftarDompet');
    wadah.innerHTML = '';
    for (const dompet of data.dompet) {
      const pakai = pakaiDompetBulan(data, dompet.id, bulanAktif);
      const status = statusDompet(dompet, pakai);
      const persen = Math.max(0, Math.min(100, status.persen));
      const sisaTeks = dompet.jenis === 'tabung'
        ? 'Terkumpul bulan ini: ' + formatRp(pakai.masuk)
        : 'Sisa bulan ini: ' + formatRp(status.sisa === null ? 0 : status.sisa);
      const batasTeks = dompet.jenis === 'tabung'
        ? 'Target bulan ini ' + formatRp(dompet.batas)
        : 'Batas bulan ini ' + formatRp(dompet.batas);
      const tombol = document.createElement('button');
      tombol.type = 'button';
      tombol.className = 'kartu-dompet';
      tombol.setAttribute('aria-label', dompet.nama + ', ' + status.label);
      tombol.innerHTML =
        '<span class="kartu-dompet-bar">' +
          '<span class="kartu-dompet-ikon" aria-hidden="true">' + escapeHtml(dompet.ikon || '💰') + '</span>' +
          '<span class="kartu-dompet-teks">' +
            '<span class="kartu-dompet-nama">' + escapeHtml(dompet.nama) + '</span>' +
            '<span class="kartu-dompet-sisa">' + escapeHtml(sisaTeks) + '</span>' +
            '<span class="kartu-dompet-sub">' + escapeHtml(batasTeks) + '</span>' +
          '</span>' +
        '</span>' +
        '<span class="bar" aria-hidden="true"><span class="bar-isi ' + status.kelas + '" style="width:' + persen + '%"></span></span>' +
        '<span class="bar-status ' + status.kelas + '">' + escapeHtml(status.label) + '</span>';
      tombol.addEventListener('click', function () {
        dompetAktif = dompet.id;
        bukaCatat(null);
      });
      wadah.appendChild(tombol);
    }

    const hariIni = tanggalHariIni();
    const daftar = urutTransaksi(data).filter(function (t) { return t.tanggal === hariIni; });
    const ul = $('daftarHariIni');
    ul.innerHTML = '';
    $('kosongHariIni').hidden = daftar.length > 0;
    for (const t of daftar) {
      ul.appendChild(barisTransaksi(t));
    }
  }

  function barisTransaksi(t) {
    const kat = cariKategori(t.kategori) || { nama: 'Lainnya', ikon: '➕' };
    const dompet = cariDompet(data, t.dompet);
    const li = document.createElement('li');
    const tombol = document.createElement('button');
    tombol.type = 'button';
    tombol.className = 'item-transaksi';
    tombol.setAttribute('aria-label', kat.nama + ' ' + formatRp(t.jumlah) + ', ketuk untuk ubah');
    const sub = (dompet ? dompet.nama : '') + (t.ket ? ' • ' + t.ket : '');
    tombol.innerHTML =
      '<span class="item-transaksi-ikon" aria-hidden="true">' + escapeHtml(kat.ikon) + '</span>' +
      '<span class="item-transaksi-teks">' +
        '<span class="item-transaksi-nama">' + escapeHtml(kat.nama) + '</span>' +
        '<span class="item-transaksi-sub">' + escapeHtml(sub) + '</span>' +
      '</span>' +
      '<span class="item-transaksi-jumlah ' + t.jenis + '">' + escapeHtml(formatTanda(t.jenis === 'masuk' ? t.jumlah : -t.jumlah)) + '</span>';
    tombol.addEventListener('click', function () { bukaCatat(t.id); });
    li.appendChild(tombol);
    return li;
  }

  function drafBaru(editId, jenisAwal) {
    if (editId) {
      const t = data.transaksi.find(function (x) { return x.id === editId; });
      if (t) {
        return {
          editId: t.id, jenis: t.jenis, kategori: t.kategori, dompet: t.dompet,
          jumlahStr: String(t.jumlah), ket: t.ket || '', tanggal: t.tanggal,
        };
      }
    }
    const jenis = jenisAwal === 'masuk' ? 'masuk' : 'keluar';
    return {
      editId: null, jenis: jenis,
      kategori: jenis === 'masuk' ? 'gaji' : 'belanja', dompet: dompetAktif,
      jumlahStr: '', ket: '', tanggal: tanggalHariIni(),
    };
  }

  function bukaCatat(editId, jenisAwal) {
    draf = drafBaru(editId, jenisAwal);
    $('judulCatat').textContent = editId ? 'Ubah Transaksi' : 'Catat Transaksi';
    $('btnHapus').hidden = !editId;
    $('btnHapus').textContent = 'Hapus Transaksi';
    $('btnHapus').dataset.konfirmasi = '';
    $('btnSimpan').textContent = editId ? 'Ubah' : 'Simpan';
    $('ketikCepat').value = '';
    $('ketikCepatPesan').hidden = true;
    $('catatPesan').hidden = true;
    renderCatat();
    tampilkanLayar('catat');
  }

  function renderCatat() {
    $('jenisKeluar').classList.toggle('aktif-keluar', draf.jenis === 'keluar');
    $('jenisMasuk').classList.toggle('aktif-masuk', draf.jenis === 'masuk');
    $('tampilJumlah').textContent = formatRp(parseJumlah(draf.jumlahStr));

    const grid = $('gridKategori');
    grid.innerHTML = '';
    for (const kat of kategoriUntukJenis(draf.jenis)) {
      const tombol = document.createElement('button');
      tombol.type = 'button';
      tombol.className = 'tombol-kategori' + (draf.kategori === kat.id ? ' terpilih' : '');
      tombol.innerHTML = '<span class="ikon" aria-hidden="true">' + escapeHtml(kat.ikon) + '</span>' +
        '<span class="nama">' + escapeHtml(kat.nama) + '</span>';
      tombol.addEventListener('click', function () {
        draf.kategori = kat.id;
        renderCatat();
      });
      grid.appendChild(tombol);
    }

    const wadahDompet = $('pilihDompet');
    wadahDompet.innerHTML = '';
    for (const dompet of data.dompet) {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'chip-dompet' + (draf.dompet === dompet.id ? ' terpilih' : '');
      chip.textContent = dompet.ikon + ' ' + dompet.nama;
      chip.addEventListener('click', function () {
        draf.dompet = dompet.id;
        renderCatat();
      });
      wadahDompet.appendChild(chip);
    }

    $('catatan').value = draf.ket;
    $('tanggal').value = draf.tanggal;
    $('btnSimpan').disabled = parseJumlah(draf.jumlahStr) <= 0;
  }

  function simpanCatat() {
    const jumlah = parseJumlah(draf.jumlahStr);
    if (jumlah <= 0) {
      const pesan = $('catatPesan');
      pesan.textContent = 'Isi jumlah dulu.';
      pesan.hidden = false;
      return;
    }
    const isi = {
      jenis: draf.jenis,
      jumlah: jumlah,
      kategori: draf.kategori,
      dompet: draf.dompet,
      ket: $('catatan').value.trim(),
      tanggal: $('tanggal').value || tanggalHariIni(),
    };
    let hasil;
    if (draf.editId) hasil = ubahTransaksi(data, draf.editId, isi);
    else hasil = tambahTransaksi(data, isi);
    if (!hasil.ok) {
      const pesan = $('catatPesan');
      pesan.textContent = hasil.alasan || 'Tidak bisa disimpan.';
      pesan.hidden = false;
      return;
    }
    simpan();
    bulanAktif = kunciBulanDariTanggal(isi.tanggal);
    tampilToast(draf.editId ? 'Transaksi diubah.' : 'Tersimpan.');
    tampilkanLayar('beranda');
  }

  function hapusCatat() {
    const tombol = $('btnHapus');
    if (tombol.dataset.konfirmasi !== 'ya') {
      tombol.dataset.konfirmasi = 'ya';
      tombol.textContent = 'Ketuk lagi untuk hapus';
      return;
    }
    if (draf.editId) hapusTransaksi(data, draf.editId);
    simpan();
    tampilToast('Transaksi dihapus.');
    tampilkanLayar('beranda');
  }

  function perbaruiTombolPin() {
    const ubah = $('btnPinUbah');
    const mati = $('btnPinMati');
    if (!ubah || !mati) return;
    const aktif = pinAktif(data.pengaturan);
    ubah.textContent = aktif ? 'Ubah PIN' : 'Buat PIN';
    mati.hidden = !aktif;
  }

  function renderLaporan() {
    const wadah = $('daftarDompetLaporan');
    wadah.innerHTML = '';
    for (const dompet of data.dompet) {
      const saldo = saldoDompet(data, dompet.id);
      const pakai = pakaiDompetBulan(data, dompet.id, bulanAktif);
      const kartu = document.createElement('div');
      kartu.className = 'kartu-laporan';
      const batasLabel = dompet.jenis === 'tabung' ? 'Target bulan ini' : 'Batas bulan ini';
      kartu.innerHTML =
        '<div class="kartu-laporan-baris"><p class="kartu-laporan-nama">' + escapeHtml(dompet.ikon + ' ' + dompet.nama) + '</p>' +
        '<span class="kartu-laporan-angka">' + escapeHtml(formatRp(saldo)) + '</span></div>' +
        '<p class="kartu-laporan-sub">' + escapeHtml(batasLabel) + ' ' + escapeHtml(formatRp(dompet.batas)) +
        '<br>Bulan ini: masuk ' + escapeHtml(formatRp(pakai.masuk)) + ', keluar ' + escapeHtml(formatRp(pakai.keluar)) + '</p>' +
        '<div class="batas-editor">' +
          '<input type="text" inputmode="numeric" value="' + escapeHtml(formatRp(dompet.batas)) + '" aria-label="' + escapeHtml(batasLabel + ' ' + dompet.nama) + '" />' +
          '<button class="tombol-sekunder" type="button">Ubah ' + escapeHtml(dompet.jenis === 'tabung' ? 'Target' : 'Batas') + '</button>' +
        '</div>';
      const input = kartu.querySelector('input');
      const tombol = kartu.querySelector('button');
      input.addEventListener('focus', function () { input.value = String(dompet.batas); });
      input.addEventListener('blur', function () { input.value = formatRp(parseJumlah(input.value)); });
      tombol.addEventListener('click', function () {
        const nilai = parseJumlah(input.value);
        dompet.batas = nilai;
        simpan();
        renderLaporan();
        tampilToast('Batas diperbarui.');
      });
      wadah.appendChild(kartu);
    }

    const perKat = perKategoriBulan(data, bulanAktif);
    const wadahKat = $('perKategori');
    wadahKat.innerHTML = '';
    $('kosongKategori').hidden = perKat.length > 0;
    const maks = perKat.length ? perKat[0].jumlah : 1;
    for (const k of perKat) {
      const baris = document.createElement('div');
      baris.innerHTML =
        '<div class="baris-kategori"><span class="ikon" aria-hidden="true">' + escapeHtml(k.ikon) + '</span>' +
        '<span class="nama">' + escapeHtml(k.nama) + '</span>' +
        '<span class="jumlah">' + escapeHtml(formatRp(k.jumlah)) + '</span></div>' +
        '<div class="bar-mini" aria-hidden="true"><span class="bar-isi" style="width:' + Math.round((k.jumlah / maks) * 100) + '%"></span></div>';
      wadahKat.appendChild(baris);
    }

    const riwayat = riwayatBulanan(data);
    const wadahRiwayat = $('riwayatBulan');
    wadahRiwayat.innerHTML = '';
    $('kosongRiwayat').hidden = riwayat.length > 0;
    for (const r of riwayat) {
      const tombol = document.createElement('button');
      tombol.type = 'button';
      tombol.className = 'baris-bulan';
      tombol.innerHTML =
        '<span class="nama">' + escapeHtml(namaBulan(r.kunci)) + '</span>' +
        '<span class="angka">' + escapeHtml(formatRp(r.sisa)) +
        '<small>Masuk ' + escapeHtml(formatRp(r.masuk)) + ' • Keluar ' + escapeHtml(formatRp(r.keluar)) + '</small></span>';
      tombol.addEventListener('click', function () {
        bulanAktif = r.kunci;
        tampilkanLayar('beranda');
      });
      wadahRiwayat.appendChild(tombol);
    }

    renderTagihan();
    perbaruiTombolPin();
  }

  function renderTagihan() {
    const wadah = $('daftarTagihan');
    wadah.innerHTML = '';
    $('kosongTagihan').hidden = data.tagihan.length > 0;
    const kunci = kunciBulanIni();
    for (const tagihan of data.tagihan) {
      const dibayar = tagihan.dibayar && tagihan.dibayar[kunci] === true;
      const kartu = document.createElement('div');
      kartu.className = 'kartu-laporan';
      kartu.innerHTML =
        '<div class="baris-tagihan">' +
          '<div class="teks"><p class="nama">' + escapeHtml(tagihan.nama) + '</p>' +
          '<p class="sub">Jatuh tempo tgl ' + escapeHtml(String(tagihan.tanggal)) + ' tiap bulan</p></div>' +
          '<span class="jumlah">' + escapeHtml(formatRp(tagihan.jumlah)) + '</span>' +
          '<div class="baris-tagihan-aksi">' +
          '<button class="tombol-bayar' + (dibayar ? ' dibayar' : '') + '" type="button">' + (dibayar ? 'Sudah dibayar ✓' : 'Belum dibayar') + '</button>' +
          '<button class="tombol-hapus-kecil" type="button" aria-label="Hapus tagihan ' + escapeHtml(tagihan.nama) + '">✕</button>' +
          '</div>' +
        '</div>';
      const tombolBayar = kartu.querySelector('.tombol-bayar');
      tombolBayar.addEventListener('click', function () {
        if (!tagihan.dibayar) tagihan.dibayar = {};
        tagihan.dibayar[kunci] = !tagihan.dibayar[kunci];
        simpan();
        renderTagihan();
      });
      const tombolHapus = kartu.querySelector('.tombol-hapus-kecil');
      tombolHapus.addEventListener('click', function () {
        if (tombolHapus.dataset.konfirmasi !== 'ya') {
          tombolHapus.dataset.konfirmasi = 'ya';
          tombolHapus.textContent = 'Yakin?';
          return;
        }
        data.tagihan = data.tagihan.filter(function (t) { return t.id !== tagihan.id; });
        simpan();
        renderTagihan();
        tampilToast('Tagihan dihapus.');
      });
      wadah.appendChild(kartu);
    }
  }

  /* ---------------- Kunci PIN (layar) ---------------- */

  function pinJudul() {
    const judul = $('kunciJudul');
    const pesan = $('kunciPesan');
    const lupa = $('kunciLupa');
    const batal = $('kunciBatal');
    if (pinMode === 'buka') {
      judul.textContent = 'Keuangan Keluarga';
      pesan.textContent = 'Masukkan PIN untuk membuka.';
      lupa.hidden = false;
      batal.hidden = true;
    } else if (pinMode === 'atur') {
      judul.textContent = 'Buat PIN';
      pesan.textContent = 'Masukkan 4 sampai 6 angka, lalu ketuk ✓.';
      lupa.hidden = true;
      batal.hidden = false;
    } else if (pinMode === 'aturUlang') {
      judul.textContent = 'Ulangi PIN';
      pesan.textContent = 'Masukkan PIN yang sama sekali lagi.';
      lupa.hidden = true;
      batal.hidden = false;
    } else if (pinMode === 'ubahLama') {
      judul.textContent = 'Ubah PIN';
      pesan.textContent = 'Masukkan PIN lama dulu.';
      lupa.hidden = true;
      batal.hidden = false;
    } else if (pinMode === 'matikan') {
      judul.textContent = 'Matikan PIN';
      pesan.textContent = 'Masukkan PIN untuk mematikan kunci.';
      lupa.hidden = true;
      batal.hidden = false;
    }
    const kunciPesan = $('kunciGalat');
    if (kunciPesan) kunciPesan.hidden = true;
  }

  function gambarTitik() {
    const wadah = $('kunciTitik');
    if (!wadah) return;
    const total = pinMode === 'buka' || pinMode === 'ubahLama' || pinMode === 'matikan'
      ? ((data.pengaturan.pin && data.pengaturan.pin.panjang) || 4)
      : 6;
    wadah.innerHTML = '';
    for (let i = 0; i < total; i++) {
      const titik = document.createElement('span');
      titik.className = 'titik' + (i < pinMasuk.length ? ' terisi' : '');
      wadah.appendChild(titik);
    }
  }

  function pinPesan(teks) {
    const el = $('kunciGalat');
    if (!el) return;
    if (teks) { el.textContent = teks; el.hidden = false; }
    else { el.hidden = true; }
  }

  function pinGoyang() {
    const wadah = $('kunciTitik');
    if (!wadah) return;
    wadah.classList.remove('goyang');
    void wadah.offsetWidth;
    wadah.classList.add('goyang');
  }

  function bukaKunci(mode, lanjut) {
    pinMode = mode || 'buka';
    pinMasuk = '';
    pinBaru = '';
    pinLanjut = lanjut || null;
    const lupa = $('kunciLupa');
    if (lupa) { lupa.textContent = 'Lupa PIN'; lupa.dataset.konfirmasi = ''; }
    $('kunciLayar').hidden = false;
    pinJudul();
    gambarTitik();
  }

  function tutupKunci() {
    $('kunciLayar').hidden = true;
    const lanjut = pinLanjut;
    pinLanjut = null;
    pinMasuk = '';
    if (lanjut === 'keluar' || lanjut === 'masuk') bukaCatat(null, lanjut);
  }

  function cekPinOtomatis() {
    const panjang = (data.pengaturan.pin && data.pengaturan.pin.panjang) || 4;
    if (pinMasuk.length !== panjang) return;
    if (pinMode === 'buka') {
      if (pinCocok(data.pengaturan, pinMasuk)) { tutupKunci(); }
      else { pinMasuk = ''; gambarTitik(); pinPesan('PIN salah, coba lagi.'); pinGoyang(); }
    } else if (pinMode === 'ubahLama') {
      if (pinCocok(data.pengaturan, pinMasuk)) {
        pinMasuk = '';
        pinMode = 'atur';
        pinJudul();
        gambarTitik();
      } else { pinMasuk = ''; gambarTitik(); pinPesan('PIN lama salah.'); pinGoyang(); }
    } else if (pinMode === 'matikan') {
      if (hapusPin(data.pengaturan, pinMasuk)) {
        simpan();
        perbaruiTombolPin();
        tutupKunci();
        tampilToast('PIN dimatikan.');
      } else { pinMasuk = ''; gambarTitik(); pinPesan('PIN salah.'); pinGoyang(); }
    }
  }

  function tekanPinDigit(d) {
    if (pinMasuk.length >= 6) return;
    pinMasuk += d;
    gambarTitik();
    cekPinOtomatis();
  }

  function tekanPinLanjut() {
    if (pinMode !== 'atur' && pinMode !== 'aturUlang') return;
    if (pinMasuk.length < 4) { pinPesan('PIN minimal 4 angka.'); return; }
    if (pinMode === 'atur') {
      pinBaru = pinMasuk;
      pinMasuk = '';
      pinMode = 'aturUlang';
      pinJudul();
      gambarTitik();
      return;
    }
    if (pinMode === 'aturUlang') {
      if (pinMasuk === pinBaru) {
        if (setPin(data.pengaturan, pinMasuk)) {
          simpan();
          perbaruiTombolPin();
          tutupKunci();
          tampilToast('PIN dibuat.');
        } else { pinPesan('PIN tidak valid.'); }
      } else {
        pinMasuk = '';
        pinBaru = '';
        pinMode = 'atur';
        pinJudul();
        gambarTitik();
        pinPesan('PIN tidak sama, buat lagi dari awal.');
      }
    }
  }

  function lupaPin() {
    if (pinMode !== 'buka') return;
    const tombol = $('kunciLupa');
    if (tombol.dataset.konfirmasi !== 'ya') {
      tombol.dataset.konfirmasi = 'ya';
      tombol.textContent = 'Ketuk lagi: semua data akan dihapus';
      return;
    }
    data = buatDataAwal();
    simpan();
    tutupKunci();
    bulanAktif = kunciBulanIni();
    renderBeranda();
    renderLaporan();
    tampilToast('Semua data dihapus. PIN ikut terhapus.');
  }

  function pasangKeypadPin() {
    const wadah = $('kunciKeypad');
    if (!wadah || wadah.children.length) return;
    const tombol = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'hapus', '0', 'lanjut'];
    for (const nilai of tombol) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'tombol-pin';
      if (nilai === 'hapus') {
        b.textContent = '⌫';
        b.setAttribute('aria-label', 'Hapus satu angka');
        b.addEventListener('click', function () { pinMasuk = pinMasuk.slice(0, -1); gambarTitik(); });
      } else if (nilai === 'lanjut') {
        b.textContent = '✓';
        b.setAttribute('aria-label', 'Lanjut');
        b.classList.add('tombol-pin-utama');
        b.addEventListener('click', tekanPinLanjut);
      } else {
        b.textContent = nilai;
        b.addEventListener('click', function () { tekanPinDigit(nilai); });
      }
      wadah.appendChild(b);
    }
  }

  /* ---------------- Sinkron HP pasangan (layar) ---------------- */

  function resetSinkron() {
    hentikanQr();
    hentikanPindai();
    const areaQr = $('areaQr');
    const areaPindai = $('areaPindai');
    if (areaQr) areaQr.hidden = true;
    if (areaPindai) areaPindai.hidden = true;
    if ($('qrPesan')) $('qrPesan').hidden = true;
    if ($('pindaiPesan')) $('pindaiPesan').hidden = true;
  }

  function tampilkanSinkron() {
    resetSinkron();
    tampilkanLayar('sinkron');
  }

  function hentikanQr() {
    if (sinkronTimer) { clearInterval(sinkronTimer); sinkronTimer = null; }
  }

  function mulaiQr() {
    const paket = buatPaketSinkron(data);
    sinkronBingkai = potongPaket(paket, 1000);
    sinkronIndeks = 0;
    $('areaQr').hidden = false;
    $('areaPindai').hidden = true;
    hentikanPindai();
    if (typeof qrcode === 'undefined') {
      $('qrTampil').innerHTML = '';
      $('qrKemajuan').textContent = '';
      $('qrPesan').textContent = 'Kode QR tidak tersedia di tampilan ini. Pakai tombol "Salin teks" di bawah, lalu tempel di HP pasangan.';
      $('qrPesan').hidden = false;
      return;
    }
    $('qrPesan').hidden = true;
    hentikanQr();
    const gambar = function () {
      const svg = buatQr(sinkronBingkai[sinkronIndeks]);
      if (svg) $('qrTampil').innerHTML = svg;
      $('qrKemajuan').textContent = 'Bagian ' + (sinkronIndeks + 1) + ' dari ' + sinkronBingkai.length + ' — arahkan HP pasangan ke kode ini';
      sinkronIndeks = (sinkronIndeks + 1) % sinkronBingkai.length;
    };
    gambar();
    sinkronTimer = setInterval(gambar, 400);
  }

  function salinTeksSinkron() {
    const paket = buatPaketSinkron(data);
    const area = $('tempelKode');
    const taruhDiKotak = function () {
      if (area) area.value = paket;
      tampilToast('Teks ada di kotak bawah, salin manual.');
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(paket).then(
        function () { tampilToast('Teks disalin.'); },
        function () { taruhDiKotak(); }
      );
    } else {
      try {
        if (area) { area.value = paket; area.select(); }
        document.execCommand('copy');
        tampilToast('Teks disalin.');
      } catch (e) {
        taruhDiKotak();
      }
    }
  }

  function hentikanPindai() {
    if (sinkronRaf) {
      if (typeof cancelAnimationFrame !== 'undefined') cancelAnimationFrame(sinkronRaf);
      sinkronRaf = null;
    }
    if (sinkronKamera) {
      sinkronKamera.getTracks().forEach(function (t) { try { t.stop(); } catch (e) { /* abaikan */ } });
      sinkronKamera = null;
    }
    const video = $('videoPindai');
    if (video) video.srcObject = null;
  }

  function terimaBingkai(teks) {
    if (typeof teks !== 'string' || teks.indexOf('KK2|') !== 0) return;
    const bagian = teks.split('|');
    if (bagian.length < 4) return;
    const total = parseInt(bagian[1], 10);
    const indeks = parseInt(bagian[2], 10);
    if (!(total > 0) || isNaN(indeks) || indeks < 0 || indeks >= total) return;
    if (sinkronTotal !== total) { sinkronTotal = total; sinkronTerkumpul = {}; }
    if (sinkronTerkumpul[indeks] !== undefined) return;
    sinkronTerkumpul[indeks] = bagian.slice(3).join('|');
    const dapat = Object.keys(sinkronTerkumpul).length;
    $('pindaiKemajuan').textContent = 'Bagian ' + dapat + ' dari ' + total + ' sudah terbaca';
    if (dapat === total) {
      const daftar = [];
      for (let i = 0; i < total; i++) daftar.push('KK2|' + total + '|' + i + '|' + sinkronTerkumpul[i]);
      const paket = gabungFrame(daftar);
      hentikanPindai();
      prosesPaket(paket);
    }
  }

  function pindaiLoop() {
    if (!sinkronKamera) return;
    const video = $('videoPindai');
    if (video && video.readyState === video.HAVE_ENOUGH_DATA) {
      try {
        const kanvas = document.createElement('canvas');
        kanvas.width = video.videoWidth || 480;
        kanvas.height = video.videoHeight || 360;
        const ctx = kanvas.getContext('2d');
        ctx.drawImage(video, 0, 0, kanvas.width, kanvas.height);
        const gambar = ctx.getImageData(0, 0, kanvas.width, kanvas.height);
        const hasil = jsQR(gambar.data, gambar.width, gambar.height, { inversionAttempts: 'attemptBoth' });
        if (hasil && hasil.data) terimaBingkai(hasil.data);
      } catch (e) { /* bingkai gagal dibaca: coba lagi di putaran berikut */ }
    }
    if (sinkronKamera && typeof requestAnimationFrame !== 'undefined') {
      sinkronRaf = requestAnimationFrame(pindaiLoop);
    }
  }

  function mulaiPindai() {
    $('areaPindai').hidden = false;
    $('areaQr').hidden = true;
    hentikanQr();
    sinkronTerkumpul = {};
    sinkronTotal = 0;
    $('pindaiKemajuan').textContent = 'Menunggu kode…';
    $('pindaiPesan').hidden = true;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof jsQR === 'undefined') {
      $('pindaiPesan').textContent = 'Kamera tidak tersedia di perangkat ini. Tempel teks dari HP pasangan di kotak bawah, lalu ketuk Gabungkan.';
      $('pindaiPesan').hidden = false;
      return;
    }
    navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false }).then(
      function (aliran) {
        sinkronKamera = aliran;
        const video = $('videoPindai');
        video.srcObject = aliran;
        const janji = video.play();
        if (janji && janji.catch) janji.catch(function () { /* abaikan */ });
        pindaiLoop();
      },
      function () {
        $('pindaiPesan').textContent = 'Kamera tidak bisa dibuka. Tempel teks dari HP pasangan di kotak bawah, lalu ketuk Gabungkan.';
        $('pindaiPesan').hidden = false;
      }
    );
  }

  function prosesPaket(paket) {
    const pesan = $('pindaiPesan');
    const hasil = uraiPaketSinkron(String(paket || '').trim());
    if (!hasil.ok) {
      pesan.textContent = 'Kode tidak bisa dibaca: ' + (hasil.alasan || 'format salah') + '. Coba lagi.';
      pesan.hidden = false;
      return;
    }
    const gabung = gabungData(data, hasil.data);
    if (!gabung) {
      pesan.textContent = 'Data pasangan tidak valid.';
      pesan.hidden = false;
      return;
    }
    data = gabung.data;
    simpan();
    renderBeranda();
    tampilToast('Sinkron selesai: ' + gabung.baru + ' transaksi baru, ' + gabung.baruTagihan + ' tagihan baru, ' + gabung.diperbarui + ' diperbarui.');
    tampilkanLayar('beranda');
  }

  function unduhFile(nama, isi, tipe) {
    const blob = new Blob([isi], { type: tipe || 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = nama;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function eksporCadangan() {
    const nama = 'keuangan-keluarga-cadangan-' + tanggalHariIni() + '.json';
    unduhFile(nama, JSON.stringify(data, null, 2));
    tampilToast('Cadangan diekspor.');
  }

  function eksporCsv() {
    const baris = ['Tanggal,Jenis,Kategori,Dompet,Keterangan,Jumlah'];
    for (const t of urutTransaksi(data)) {
      const kat = cariKategori(t.kategori);
      const dompet = cariDompet(data, t.dompet);
      const sel = function (s) { return '"' + String(s || '').replace(/"/g, '""') + '"'; };
      baris.push([
        t.tanggal,
        t.jenis === 'masuk' ? 'Uang Masuk' : 'Uang Keluar',
        sel(kat ? kat.nama : 'Lainnya'),
        sel(dompet ? dompet.nama : ''),
        sel(t.ket),
        t.jumlah,
      ].join(','));
    }
    unduhFile('keuangan-keluarga-' + tanggalHariIni() + '.csv', '\uFEFF' + baris.join('\n'), 'text/csv');
    tampilToast('CSV diekspor.');
  }

  function imporCadangan(file) {
    const pembaca = new FileReader();
    pembaca.onload = function () {
      try {
        const obj = JSON.parse(String(pembaca.result || ''));
        if (!validasiData(obj)) { tampilToast('File cadangan tidak valid.'); return; }
        data = obj;
        if (!data.pengaturan) data.pengaturan = { tema: 'auto', pin: { aktif: false, hash: '', panjang: 4 } };
        if (!data.pengaturan.pin) data.pengaturan.pin = { aktif: false, hash: '', panjang: 4 };
        simpan();
        bulanAktif = kunciBulanIni();
        terapkanTema();
        renderBeranda();
        renderLaporan();
        tampilToast('Cadangan dipulihkan.');
      } catch (e) {
        tampilToast('File cadangan tidak bisa dibaca.');
      }
    };
    pembaca.readAsText(file);
  }

  function hapusSemua() {
    const tombol = $('btnHapusSemua');
    if (tombol.dataset.konfirmasi !== 'ya') {
      tombol.dataset.konfirmasi = 'ya';
      tombol.textContent = 'Ketuk lagi untuk hapus';
      return;
    }
    data = buatDataAwal();
    simpan();
    bulanAktif = kunciBulanIni();
    tombol.dataset.konfirmasi = '';
    tombol.textContent = 'Hapus';
    renderBeranda();
    renderLaporan();
    tampilToast('Semua data dihapus.');
  }

  function isiKetikCepat() {
    const teks = $('ketikCepat').value;
    const hasil = parseCepat(teks);
    const pesan = $('ketikCepatPesan');
    if (!hasil) {
      pesan.textContent = 'Tidak paham. Contoh: 45 ribu belanja';
      pesan.hidden = false;
      return;
    }
    draf.jumlahStr = String(hasil.jumlah);
    draf.jenis = hasil.jenis;
    if (hasil.kategori) draf.kategori = hasil.kategori;
    else if (draf.jenis === 'masuk') draf.kategori = 'gaji';
    else draf.kategori = 'belanja';
    pesan.hidden = true;
    renderCatat();
  }

  /* Baris "tentang" di layar Laporan: versi selalu dari konstanta VERSI,
     jangan ditulis manual di HTML (pernah kedaluwarsa: HTML tulis v2.1.1
     padahal VERSI sudah 2.1.3 — temuan QC v2.1.3). */
  function tampilkanVersi() {
    const el = $('teksTentang');
    if (el) el.textContent = 'Keuangan Keluarga v' + VERSI + ' — data hanya tersimpan di HP ini. Tanpa akun, tanpa iklan, tanpa sambung bank.';
  }

  /* Tombol "Pasang di Layar Utama": pakai tawaran install Chrome kalau ada.
     Kalau Chrome belum menawarkan, arahkan ke cara manual lewat menu. */
  function mintaPasang() {
    if (acaraPasang) {
      const acara = acaraPasang;
      acaraPasang = null;
      var janjiPasang = acara.prompt();
      if (janjiPasang && janjiPasang.catch) janjiPasang.catch(function () { /* abaikan */ });
      if (acara.userChoice) {
        acara.userChoice.then(function () {
          const tombol = $('btnPasang');
          if (tombol) tombol.hidden = true;
        }).catch(function () { /* abaikan */ });
      }
      return;
    }
    tampilToast('Buka menu titik tiga Chrome, pilih "Tambah ke layar utama".');
  }

  function pasangEvent() {
    $('navBeranda').addEventListener('click', function () { tampilkanLayar('beranda'); });
    $('navLaporan').addEventListener('click', function () { tampilkanLayar('laporan'); });
    $('navCatat').addEventListener('click', function () { bukaCatat(null); });
    $('btnTema').addEventListener('click', gantiTema);
    $('btnPasang').addEventListener('click', mintaPasang);
    $('blnSebelumnya').addEventListener('click', function () { bulanAktif = geserBulan(bulanAktif, -1); renderBeranda(); });
    $('blnBerikutnya').addEventListener('click', function () { bulanAktif = geserBulan(bulanAktif, 1); renderBeranda(); });
    $('btnBulanIni').addEventListener('click', function () { bulanAktif = kunciBulanIni(); renderBeranda(); });

    $('jenisKeluar').addEventListener('click', function () {
      draf.jenis = 'keluar';
      const daftar = kategoriUntukJenis('keluar');
      if (!daftar.find(function (k) { return k.id === draf.kategori; })) draf.kategori = 'belanja';
      renderCatat();
    });
    $('jenisMasuk').addEventListener('click', function () {
      draf.jenis = 'masuk';
      const daftar = kategoriUntukJenis('masuk');
      if (!daftar.find(function (k) { return k.id === draf.kategori; })) draf.kategori = 'gaji';
      renderCatat();
    });
    $('btnKetikCepat').addEventListener('click', isiKetikCepat);
    $('ketikCepat').addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); isiKetikCepat(); }
    });

    document.querySelectorAll('.keypad button').forEach(function (tombol) {
      tombol.addEventListener('click', function () {
        const nilai = tombol.getAttribute('data-angka');
        if (nilai === 'hapus') {
          draf.jumlahStr = draf.jumlahStr.slice(0, -1);
        } else if (draf.jumlahStr.length < 12) {
          if (draf.jumlahStr === '' && (nilai === '0' || nilai === '00')) return;
          if (draf.jumlahStr === '0') draf.jumlahStr = nilai === '00' ? '0' : nilai;
          else draf.jumlahStr += nilai;
        }
        renderCatat();
      });
    });

    $('catatan').addEventListener('input', function (e) { draf.ket = e.target.value; });
    $('tanggal').addEventListener('change', function (e) { draf.tanggal = e.target.value || tanggalHariIni(); });
    $('btnSimpan').addEventListener('click', simpanCatat);
    $('btnBatalCatat').addEventListener('click', function () { tampilkanLayar('beranda'); });
    $('btnHapus').addEventListener('click', hapusCatat);

    $('formTagihan').addEventListener('submit', function (e) {
      e.preventDefault();
      const nama = $('tagihanNama').value.trim();
      const jumlah = parseJumlah($('tagihanJumlah').value);
      const tanggal = parseInt($('tagihanTanggal').value, 10);
      if (!nama || jumlah <= 0 || !(tanggal >= 1 && tanggal <= 31)) {
        tampilToast('Isi nama, jumlah, dan tanggal 1–31.');
        return;
      }
      data.tagihan.push({ id: buatId(), nama: nama.slice(0, 40), jumlah: jumlah, tanggal: tanggal, dibayar: {} });
      simpan();
      $('tagihanNama').value = '';
      $('tagihanJumlah').value = '';
      $('tagihanTanggal').value = '';
      renderTagihan();
      tampilToast('Tagihan ditambahkan.');
    });

    $('pilihTema').addEventListener('change', function (e) {
      data.pengaturan.tema = e.target.value;
      simpan();
      terapkanTema();
    });
    $('btnEkspor').addEventListener('click', eksporCadangan);
    $('btnImpor').addEventListener('click', function () { $('fileImpor').click(); });
    $('fileImpor').addEventListener('change', function (e) {
      if (e.target.files && e.target.files[0]) imporCadangan(e.target.files[0]);
      e.target.value = '';
    });
    $('btnEksporCsv').addEventListener('click', eksporCsv);
    $('btnHapusSemua').addEventListener('click', hapusSemua);

    /* Kunci PIN */
    $('btnPinUbah').addEventListener('click', function () {
      bukaKunci(pinAktif(data.pengaturan) ? 'ubahLama' : 'atur');
    });
    $('btnPinMati').addEventListener('click', function () {
      bukaKunci('matikan');
    });
    $('kunciLupa').addEventListener('click', lupaPin);
    $('kunciBatal').addEventListener('click', function () {
      $('kunciLayar').hidden = true;
      pinMasuk = '';
      pinBaru = '';
      pinLanjut = null;
    });
    pasangKeypadPin();

    /* Sinkron HP pasangan */
    $('btnSinkron').addEventListener('click', tampilkanSinkron);
    $('btnTampilQr').addEventListener('click', mulaiQr);
    $('btnSalinTeks').addEventListener('click', salinTeksSinkron);
    $('btnBerhentiQr').addEventListener('click', function () {
      hentikanQr();
      $('areaQr').hidden = true;
    });
    $('btnPindai').addEventListener('click', mulaiPindai);
    $('btnGabung').addEventListener('click', function () {
      const teks = $('tempelKode').value;
      if (!teks.trim()) { tampilToast('Tempel dulu teks dari HP pasangan.'); return; }
      hentikanPindai();
      prosesPaket(teks);
    });
    $('btnBerhentiPindai').addEventListener('click', function () {
      hentikanPindai();
      $('areaPindai').hidden = true;
    });
    $('btnKembaliSinkron').addEventListener('click', function () {
      resetSinkron();
      tampilkanLayar('laporan');
    });

    /* Toast bisa ditutup dengan ketukan */
    $('toast').addEventListener('click', sembunyikanToast);

    if (window.matchMedia) {
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', terapkanTema);
    }
  }

  data = muat();
  draf = drafBaru(null);
  terapkanTema();
  pasangEvent();
  renderBeranda();
  tampilkanVersi();

  /* Jalan pintas dari layar utama (?catat=keluar / ?catat=masuk).
     Kalau PIN aktif, dibuka setelah kunci terbuka. */
  let paramCatat = null;
  try {
    const param = new URLSearchParams(window.location.search).get('catat');
    if (param === 'keluar' || param === 'masuk') paramCatat = param;
  } catch (e) { paramCatat = null; }
  if (pinAktif(data.pengaturan)) {
    bukaKunci('buka', paramCatat);
  } else if (paramCatat) {
    bukaCatat(null, paramCatat);
  }

  /* Tawaran install Chrome: simpan event-nya, tampilkan tombol pasang.
     Kalau aplikasi sudah terpasang (standalone), tombol tidak perlu tampil. */
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    acaraPasang = e;
    const tombol = $('btnPasang');
    if (tombol) tombol.hidden = false;
  });
  window.addEventListener('appinstalled', function () {
    acaraPasang = null;
    const tombol = $('btnPasang');
    if (tombol) tombol.hidden = true;
  });
  if (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) {
    const tombol = $('btnPasang');
    if (tombol) tombol.hidden = true;
  }
}

/* Ekspor untuk tes Node (tidak jalan di browser). */
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    KUNCI: KUNCI,
    DOMPET_AWAL: DOMPET_AWAL,
    KATEGORI: KATEGORI,
    buatId: buatId,
    buatDataAwal: buatDataAwal,
    formatRp: formatRp,
    formatTanda: formatTanda,
    parseJumlah: parseJumlah,
    kunciBulanDariTanggal: kunciBulanDariTanggal,
    namaBulan: namaBulan,
    tanggalHariIni: tanggalHariIni,
    kunciBulanIni: kunciBulanIni,
    geserBulan: geserBulan,
    hitungBulan: hitungBulan,
    saldoDompet: saldoDompet,
    pakaiDompetBulan: pakaiDompetBulan,
    statusDompet: statusDompet,
    perKategoriBulan: perKategoriBulan,
    riwayatBulanan: riwayatBulanan,
    kategoriUntukJenis: kategoriUntukJenis,
    cariKategori: cariKategori,
    cariDompet: cariDompet,
    parseCepat: parseCepat,
    tambahTransaksi: tambahTransaksi,
    ubahTransaksi: ubahTransaksi,
    hapusTransaksi: hapusTransaksi,
    urutTransaksi: urutTransaksi,
    validasiData: validasiData,
    escapeHtml: escapeHtml,
    hashTeks: hashTeks,
    pinAktif: pinAktif,
    pinCocok: pinCocok,
    setPin: setPin,
    hapusPin: hapusPin,
    padatkanData: padatkanData,
    longgarkanData: longgarkanData,
    buatPaketSinkron: buatPaketSinkron,
    uraiPaketSinkron: uraiPaketSinkron,
    potongPaket: potongPaket,
    gabungFrame: gabungFrame,
    gabungData: gabungData,
    buatQr: buatQr,
  };
}

/* Keuangan Keluarga v1.0.0
   Data hanya di HP ini (localStorage). Tanpa akun, tanpa iklan, tanpa sambung bank.
   Kata yang dipakai: Uang Masuk, Uang Keluar, Sisa Uang, Belanja, Tagihan, Tabungan. */

'use strict';

const KUNCI = 'kk-data-v1';
const VERSI = '1.0.0';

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
    dompet: DOMPET_AWAL.map(function (d) { return { id: d.id, nama: d.nama, ikon: d.ikon, jenis: d.jenis, batas: d.batas }; }),
    transaksi: [],
    tagihan: [],
    pengaturan: { tema: 'auto' },
  };
}

function formatRp(n) {
  const nilai = Math.trunc(Number(n) || 0);
  const angka = Math.abs(nilai).toLocaleString('id-ID');
  return (nilai < 0 ? '−Rp' : 'Rp') + angka;
}

function formatTanda(n) {
  const nilai = Math.trunc(Number(n) || 0);
  const angka = Math.abs(nilai).toLocaleString('id-ID');
  return (nilai >= 0 ? '+' : '−') + 'Rp' + angka;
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

/* ---------------- Lapisan tampilan (hanya jalan di browser) ---------------- */

if (typeof document !== 'undefined' && typeof window !== 'undefined') {
  let data = null;
  let bulanAktif = kunciBulanIni();
  let dompetAktif = 'belanja';
  let layarAktif = 'beranda';
  let draf = null;
  let timerToast = null;

  const $ = function (id) { return document.getElementById(id); };

  function muat() {
    try {
      const mentah = window.localStorage.getItem(KUNCI);
      if (!mentah) return buatDataAwal();
      const obj = JSON.parse(mentah);
      if (!validasiData(obj)) return buatDataAwal();
      if (!obj.pengaturan) obj.pengaturan = { tema: 'auto' };
      return obj;
    } catch (e) {
      return buatDataAwal();
    }
  }

  function simpan() {
    try { window.localStorage.setItem(KUNCI, JSON.stringify(data)); } catch (e) { /* penyimpanan penuh: tetap jalan di layar */ }
  }

  function tampilToast(pesan) {
    const el = $('toast');
    el.textContent = pesan;
    el.hidden = false;
    if (timerToast) clearTimeout(timerToast);
    timerToast = setTimeout(function () { el.hidden = true; }, 2200);
  }

  function terapkanTema() {
    const pilihan = (data.pengaturan && data.pengaturan.tema) || 'auto';
    let gelap = false;
    if (pilihan === 'gelap') gelap = true;
    else if (pilihan === 'terang') gelap = false;
    else if (window.matchMedia) gelap = window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.setAttribute('data-tema', gelap ? 'gelap' : 'terang');
    const tombol = $('btnTema');
    if (tombol) tombol.textContent = gelap ? '☀️' : '🌙';
    const pilih = $('pilihTema');
    if (pilih) pilih.value = pilihan;
  }

  function gantiTema() {
    const urutan = ['auto', 'terang', 'gelap'];
    const kini = (data.pengaturan && data.pengaturan.tema) || 'auto';
    const berikut = urutan[(urutan.indexOf(kini) + 1) % urutan.length];
    data.pengaturan.tema = berikut;
    simpan();
    terapkanTema();
    tampilToast(berikut === 'auto' ? 'Tema mengikuti HP' : berikut === 'gelap' ? 'Tema gelap' : 'Tema terang');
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

  function drafBaru(editId) {
    if (editId) {
      const t = data.transaksi.find(function (x) { return x.id === editId; });
      if (t) {
        return {
          editId: t.id, jenis: t.jenis, kategori: t.kategori, dompet: t.dompet,
          jumlahStr: String(t.jumlah), ket: t.ket || '', tanggal: t.tanggal,
        };
      }
    }
    return {
      editId: null, jenis: 'keluar', kategori: 'belanja', dompet: dompetAktif,
      jumlahStr: '', ket: '', tanggal: tanggalHariIni(),
    };
  }

  function bukaCatat(editId) {
    draf = drafBaru(editId);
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
        '<p class="kartu-laporan-sub">Saldo dompet • ' + escapeHtml(batasLabel) + ' ' + escapeHtml(formatRp(dompet.batas)) +
        ' • Bulan ini: masuk ' + escapeHtml(formatRp(pakai.masuk)) + ', keluar ' + escapeHtml(formatRp(pakai.keluar)) + '</p>' +
        '<div class="batas-editor">' +
          '<input type="number" inputmode="numeric" min="0" step="1000" value="' + dompet.batas + '" aria-label="' + escapeHtml(batasLabel + ' ' + dompet.nama) + '" />' +
          '<button class="tombol-sekunder" type="button">Ubah ' + escapeHtml(dompet.jenis === 'tabung' ? 'Target' : 'Batas') + '</button>' +
        '</div>';
      const input = kartu.querySelector('input');
      const tombol = kartu.querySelector('button');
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
          '<button class="tombol-bayar' + (dibayar ? ' dibayar' : '') + '" type="button">' + (dibayar ? 'Sudah dibayar ✓' : 'Belum dibayar') + '</button>' +
          '<button class="tombol-hapus-kecil" type="button" aria-label="Hapus tagihan ' + escapeHtml(tagihan.nama) + '">✕</button>' +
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
        if (!data.pengaturan) data.pengaturan = { tema: 'auto' };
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

  function pasangEvent() {
    $('navBeranda').addEventListener('click', function () { tampilkanLayar('beranda'); });
    $('navLaporan').addEventListener('click', function () { tampilkanLayar('laporan'); });
    $('navCatat').addEventListener('click', function () { bukaCatat(null); });
    $('btnTema').addEventListener('click', gantiTema);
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

    if (window.matchMedia) {
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', terapkanTema);
    }
  }

  data = muat();
  draf = drafBaru(null);
  terapkanTema();
  pasangEvent();
  renderBeranda();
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
  };
}

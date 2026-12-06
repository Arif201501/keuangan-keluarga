/* Tes DOM v2 Keuangan Keluarga — fitur baru: kunci PIN, tema sekali ketuk,
   kolom batas berformat, toast bisa ditutup, sinkron QR (tempel teks),
   jalan pintas ?catat=. Memuat index.html + qrcode.js + app.js asli di jsdom.
   Syarat lolos: SEMUA assert benar, NOL error jendela selama tes. */
'use strict';

const path = require('path');
const fs = require('fs');
const { JSDOM } = require('/tmp/kk-domtest/node_modules/jsdom');
const A = require('../app/app.js');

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

function buatDom(url, simpanan) {
  const html = fs.readFileSync(path.join(APP_DIR, 'index.html'), 'utf8');
  const qr = fs.readFileSync(path.join(APP_DIR, 'qrcode.js'), 'utf8');
  const js = fs.readFileSync(path.join(APP_DIR, 'app.js'), 'utf8');
  const dom = new JSDOM(html, {
    url: url || 'http://localhost/',
    runScripts: 'dangerously',
    pretendToBeVisual: true,
    beforeParse: function (window) {
      if (simpanan) window.localStorage.setItem('kk-data-v1', simpanan);
    },
  });
  const { window } = dom;
  const { document } = window;
  window.scrollTo = function () {};
  window.URL.createObjectURL = function () { return 'blob:tes'; };
  window.URL.revokeObjectURL = function () {};
  const s1 = document.createElement('script');
  s1.textContent = qr;
  document.body.appendChild(s1);
  const s2 = document.createElement('script');
  s2.textContent = js;
  document.body.appendChild(s2);
  window.addEventListener('error', function (e) { galatJendela.push(String(e.message || e.error)); });
  return { window: window, document: document };
}

function klikPin(doc, teks) {
  const tombol = Array.from(doc.querySelectorAll('#kunciKeypad .tombol-pin'))
    .find(function (x) { return x.textContent === teks; });
  if (!tombol) throw new Error('Tombol PIN tidak ada: ' + teks);
  tombol.click();
}

function ketikPin(doc, pin) {
  for (const d of String(pin)) klikPin(doc, d);
}

(async function utama() {
  /* --- 1. Jalan pintas ?catat=masuk --- */
  const domA = buatDom('http://localhost/?catat=masuk');
  await tidur(100);
  benar('jalan pintas masuk: layar catat aktif', domA.document.getElementById('layar-catat').classList.contains('aktif'));
  benar('jalan pintas masuk: jenis masuk aktif', domA.document.getElementById('jenisMasuk').classList.contains('aktif-masuk'));
  sama('jalan pintas masuk: judul', domA.document.getElementById('judulCatat').textContent, 'Catat Transaksi');

  /* --- 2. DOM utama: tema, batas, toast, sinkron, PIN --- */
  const domB = buatDom('http://localhost/');
  const { window, document } = domB;
  await tidur(100);

  /* Tema: ketukan pertama langsung mengubah */
  const temaAwal = document.documentElement.getAttribute('data-tema');
  document.getElementById('btnTema').click();
  benar('tema berubah di ketukan pertama', document.documentElement.getAttribute('data-tema') !== temaAwal);
  document.getElementById('btnTema').click();
  sama('tema kembali seperti awal', document.documentElement.getAttribute('data-tema'), temaAwal);

  /* Kolom batas berformat Rupiah */
  document.getElementById('navLaporan').click();
  const inputBatas = document.querySelector('#daftarDompetLaporan .batas-editor input');
  sama('kolom batas berformat', inputBatas.value, 'Rp3.000.000');
  inputBatas.focus();
  sama('kolom batas saat fokus = angka mentah', inputBatas.value, '3000000');
  inputBatas.value = 'Rp4.000.000';
  inputBatas.blur();
  sama('kolom batas setelah blur = berformat', inputBatas.value, 'Rp4.000.000');
  const tombolUbahBatas = document.querySelector('#daftarDompetLaporan .batas-editor button');
  tombolUbahBatas.click();
  const simpanan1 = JSON.parse(window.localStorage.getItem('kk-data-v1'));
  sama('batas tersimpan 4000000', simpanan1.dompet[0].batas, 4000000);

  /* Toast bisa ditutup dengan ketukan */
  document.getElementById('navCatat').click();
  document.querySelector('.keypad button[data-angka="5"]').click();
  document.querySelector('.keypad button[data-angka="0"]').click();
  document.querySelector('.keypad button[data-angka="0"]').click();
  document.querySelector('.keypad button[data-angka="0"]').click();
  document.querySelector('.keypad button[data-angka="0"]').click();
  document.getElementById('btnSimpan').click();
  await tidur(300);
  benar('toast muncul setelah simpan', document.getElementById('toast').hidden === false);
  document.getElementById('toast').click();
  benar('toast hilang setelah diketuk', document.getElementById('toast').hidden === true);

  /* --- 3. Sinkron: tampil QR + tempel teks --- */
  document.getElementById('navLaporan').click();
  document.getElementById('btnSinkron').click();
  benar('layar sinkron aktif', document.getElementById('layar-sinkron').classList.contains('aktif'));
  document.getElementById('btnTampilQr').click();
  await tidur(100);
  benar('QR tampil sebagai SVG', document.getElementById('qrTampil').innerHTML.indexOf('<svg') !== -1);
  benar('QR kemajuan tampil', document.getElementById('qrKemajuan').textContent.indexOf('Bagian 1 dari') === 0);
  document.getElementById('btnBerhentiQr').click();
  benar('area QR berhenti', document.getElementById('areaQr').hidden === true);

  /* Tempel teks dari HP pasangan */
  const dataPasangan = A.buatDataAwal();
  A.tambahTransaksi(dataPasangan, { jenis: 'masuk', jumlah: 5000000, kategori: 'gaji', dompet: 'belanja', ket: 'Gaji', tanggal: '2026-12-01' });
  A.tambahTransaksi(dataPasangan, { jenis: 'keluar', jumlah: 250000, kategori: 'tagihan', dompet: 'tagihan', ket: 'Listrik', tanggal: '2026-12-05' });
  const paketPasangan = A.buatPaketSinkron(dataPasangan);
  document.getElementById('btnPindai').click();
  benar('tanpa kamera: pesan tempel tampil', document.getElementById('pindaiPesan').hidden === false);
  document.getElementById('tempelKode').value = paketPasangan;
  document.getElementById('btnGabung').click();
  await tidur(200);
  benar('kembali ke beranda setelah sinkron', document.getElementById('layar-beranda').classList.contains('aktif'));
  benar('toast sinkron selesai', document.getElementById('toast').textContent.indexOf('Sinkron selesai') === 0);
  const simpanan2 = JSON.parse(window.localStorage.getItem('kk-data-v1'));
  sama('sinkron: transaksi jadi 3', simpanan2.transaksi.length, 3);
  benar('sinkron: gaji pasangan ada', simpanan2.transaksi.some(function (t) { return t.jumlah === 5000000; }));

  /* Tempel teks rusak ditolak */
  document.getElementById('btnSinkron').click();
  document.getElementById('btnPindai').click();
  document.getElementById('tempelKode').value = 'bukan-paket';
  document.getElementById('btnGabung').click();
  benar('paket rusak: pesan galat tampil', document.getElementById('pindaiPesan').hidden === false);
  document.getElementById('btnKembaliSinkron').click();
  benar('kembali ke laporan', document.getElementById('layar-laporan').classList.contains('aktif'));

  /* --- 4. PIN: buat, kunci, salah, benar, matikan --- */
  document.getElementById('btnPinUbah').click();
  benar('layar kunci tampil saat buat PIN', document.getElementById('kunciLayar').hidden === false);
  sama('judul buat PIN', document.getElementById('kunciJudul').textContent, 'Buat PIN');
  ketikPin(document, '1');
  ketikPin(document, '2');
  ketikPin(document, '3');
  ketikPin(document, '4');
  klikPin(document, '✓');
  sama('judul ulangi PIN', document.getElementById('kunciJudul').textContent, 'Ulangi PIN');
  ketikPin(document, '1');
  ketikPin(document, '2');
  ketikPin(document, '3');
  ketikPin(document, '4');
  klikPin(document, '✓');
  benar('kunci tertutup setelah PIN dibuat', document.getElementById('kunciLayar').hidden === true);
  const simpanan3 = JSON.parse(window.localStorage.getItem('kk-data-v1'));
  benar('PIN aktif tersimpan', simpanan3.pengaturan.pin.aktif === true);
  sama('hash PIN tersimpan', simpanan3.pengaturan.pin.hash, A.hashTeks('kk-pin-v2:1234'));
  benar('PIN mentah TIDAK tersimpan', JSON.stringify(simpanan3.pengaturan).indexOf('1234') === -1);

  /* Muat ulang: kunci muncul, PIN salah ditolak, PIN benar membuka */
  const simpananPin = window.localStorage.getItem('kk-data-v1');
  const domC = buatDom('http://localhost/', simpananPin);
  const docC = domC.document;
  await tidur(100);
  benar('setelah muat ulang: kunci tampil', docC.getElementById('kunciLayar').hidden === false);
  sama('judul buka kunci', docC.getElementById('kunciJudul').textContent, 'Keuangan Keluarga');
  ketikPin(docC, '9');
  ketikPin(docC, '9');
  ketikPin(docC, '9');
  ketikPin(docC, '9');
  benar('PIN salah: pesan galat tampil', docC.getElementById('kunciGalat').hidden === false);
  benar('PIN salah: kunci tetap tampil', docC.getElementById('kunciLayar').hidden === false);
  ketikPin(docC, '1');
  ketikPin(docC, '2');
  ketikPin(docC, '3');
  ketikPin(docC, '4');
  benar('PIN benar: kunci terbuka', docC.getElementById('kunciLayar').hidden === true);

  /* Matikan PIN */
  docC.getElementById('navLaporan').click();
  docC.getElementById('btnPinMati').click();
  sama('judul matikan PIN', docC.getElementById('kunciJudul').textContent, 'Matikan PIN');
  ketikPin(docC, '1');
  ketikPin(docC, '2');
  ketikPin(docC, '3');
  ketikPin(docC, '4');
  benar('PIN mati: kunci tertutup', docC.getElementById('kunciLayar').hidden === true);
  const simpanan4 = JSON.parse(domC.window.localStorage.getItem('kk-data-v1'));
  benar('PIN tidak aktif setelah dimatikan', simpanan4.pengaturan.pin.aktif === false);

  sama('NOL error jendela selama tes', galatJendela.length, 0);
  if (galatJendela.length) console.log('Galat jendela:', galatJendela);

  console.log('\nTes DOM v2: ' + lolos + ' lolos, ' + gagal + ' gagal.');
  process.exit(gagal === 0 ? 0 : 1);
})().catch(function (e) {
  console.log('Tes DOM v2 CRASH: ' + (e && e.stack || e));
  process.exit(1);
});

/* Keuangan Keluarga — service worker minimal.
   Menyimpan file aplikasi di HP supaya bisa dipakai offline dan memenuhi
   syarat install Chrome Android ("Tambah ke layar utama" / "Install aplikasi").
   Tidak menyentuh data (data tetap di localStorage), tidak mengirim apa pun. */
'use strict';

var CACHE = 'kk-v2.1.2';
var ASET = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.webmanifest',
  './favicon.svg',
  './icon-192.png',
  './icon-512.png',
  './icon-512-maskable.png',
  './screenshots/beranda-390x844.png',
  './screenshots/catat-390x844.png',
  './screenshots/beranda-1280x720.png',
  './qrcode.js',
  './jsqr.js',
];

self.addEventListener('install', function (e) {
  /* NON-atomik (pelajaran dari JualanKu v2): tiap aset disimpan sendiri-sendiri
     lewat allSettled — satu aset gagal (mis. sinyal HP lemot) TIDAK boleh
     menggagalkan seluruh install SW, kalau tidak Chrome tidak menawarkan install. */
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      return Promise.all(ASET.map(function (url) {
        return c.add(url).catch(function () { /* satu aset gagal: lewati saja */ });
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (kunci) {
      return Promise.all(kunci.filter(function (k) { return k !== CACHE; })
        .map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  var url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;
  if (e.request.mode === 'navigate') {
    /* Halaman: utamakan jaringan supaya update sampai, jatuh ke cache kalau offline. */
    e.respondWith(
      fetch(e.request).then(function (res) {
        var salin = res.clone();
        caches.open(CACHE).then(function (c) { c.put(e.request, salin); });
        return res;
      }).catch(function () { return caches.match('./index.html'); })
    );
    return;
  }
  /* Aset lain: pakai cache dulu, simpan hasil jaringan untuk berikutnya. */
  e.respondWith(
    caches.match(e.request).then(function (cocok) {
      if (cocok) return cocok;
      return fetch(e.request).then(function (res) {
        if (res && res.ok) {
          var salin = res.clone();
          caches.open(CACHE).then(function (c) { c.put(e.request, salin); });
        }
        return res;
      });
    })
  );
});

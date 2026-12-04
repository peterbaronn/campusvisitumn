// Dimuat sinkron di <head> landing page (index.html), sebelum apa pun dirender.
// Menjaga perilaku lama: dulu index.html adalah aplikasi Camvis, jadi tautan seperti
//   /#room/<id>, /#monitor, /#workspace, /?page=jadwal
// dan aplikasi yang sudah terpasang di HP (PWA / TWA, start_url ./index.html)
// tetap langsung membuka Camvis Center (workspace.html) dengan hash & query yang sama.
// Tambahkan ?home=1 untuk tetap melihat landing page dari dalam aplikasi terpasang.
(function () {
  try {
    var LANDING_ANCHORS = ['', '#', '#top', '#tentang', '#angka', '#sekolah', '#dokumentasi', '#kontak', '#camvis-center'];
    var hash = window.location.hash || '';
    var search = window.location.search || '';
    var params = new URLSearchParams(search);
    if (params.get('home') === '1') return;
    // Datang dari tombol "Kembali ke beranda"/"Beranda" di Camvis: selalu tampilkan landing.
    try {
      var ref = document.referrer ? new URL(document.referrer) : null;
      if (ref && ref.origin === window.location.origin && /(?:workspace|camvis)(\.html)?$/.test(ref.pathname) && !hash) return;
    } catch (_) { /* abaikan */ }

    var hasLegacyQuery = ['page', 'view', 'tab', 'route', 'login'].some(function (k) { return params.has(k); });
    var hasLegacyHash = LANDING_ANCHORS.indexOf(hash) === -1;
    var standalone =
      (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
      window.navigator.standalone === true ||
      (document.referrer || '').indexOf('android-app://') === 0;

    if (hasLegacyQuery || hasLegacyHash || standalone) {
      window.location.replace('./workspace.html' + search + hash);
    }
  } catch (_) {
    /* biarkan landing tetap tampil */
  }
})();

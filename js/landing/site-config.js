// =====================================================================
// Campus Visit UMN — konten landing page yang mudah diperbarui.
// Ubah data di file ini saja; landing.js yang merender ke halaman.
// Semua angka & nama sekolah HARUS punya sumber. Jangan menambah angka
// yang tidak bisa diverifikasi.
// =====================================================================

export const CONTACT = {
  instagram: {
    handle: '@campusvisitumn',
    url: 'https://www.instagram.com/campusvisitumn/'
  },
  // Isi dengan nomor WhatsApp resmi tim (format internasional tanpa +/spasi), mis. '6281234567890'.
  // Selama kosong, landing menampilkan arahan untuk menghubungi lewat DM Instagram.
  whatsapp: {
    number: '',
    label: '',
    message: 'Halo Campus Visit UMN, kami dari sekolah ... ingin menjadwalkan kunjungan.'
  },
  // Isi dengan email resmi tim, mis. 'campusvisit@umn.ac.id'.
  email: '',
  address: {
    text: 'Universitas Multimedia Nusantara, Jl. Scientia Boulevard, Gading Serpong, Tangerang, Banten 15811',
    mapsUrl: 'https://maps.google.com/?q=Universitas+Multimedia+Nusantara'
  }
};

// Statistik terverifikasi. `source` wajib diisi.
export const STATS_CURRENT = {
  title: 'Generation 14 · Kunjungan reguler 14 Juli – 22 Agustus 2026',
  items: [
    { value: '81', label: 'Rombongan sekolah terdokumentasi' },
    { value: '26', label: 'Hari kunjungan terdokumentasi' },
    { value: '{schools}', label: 'Nama sekolah terkonfirmasi di carousel' }
  ],
  source:
    'Sumber: arsip dokumentasi foto tim Campus Visit UMN Gen 14 (Google Drive tim), dihitung per folder sekolah per hari kunjungan. ' +
    'Satu sekolah bisa datang lebih dari sekali. Ini bukan laporan akhir; total siswa Gen 14 menunggu rekap resmi.'
};

export const STATS_PREVIOUS = {
  title: 'Dari laporan generasi sebelumnya',
  items: [
    { value: '2.000+', label: 'Siswa SMA/SMK se-Jabodetabek dalam dua pekan Campus Visit 2017' },
    { value: '11', label: 'Program studi membuka workshop pada Campus Visit 2017' }
  ],
  source: 'Sumber: UMN News Service, “Campus Visit 2017: Dream Beyond The Limit”.',
  sourceUrl: 'https://www.umn.ac.id/campus-visit-2017-dream-beyond-limit/'
};

// Sekolah yang tercatat di arsip dokumentasi Gen 14 (nama sesuai folder arsip, dirapikan ejaannya).
// Singkatan yang belum dikonfirmasi (mis. "TB ...", "MB 3") sengaja tidak ditampilkan.
export const SCHOOLS = [
  { name: 'SMAN 11', date: '14 Juli 2026' },
  { name: 'Yuppentek 1', date: '14 Juli 2026' },
  { name: 'Mater Dei', date: '15 Juli 2026' },
  { name: 'SMA Mahabodhi Vidya', date: '15 Juli 2026' },
  { name: 'SMAK 1 BPK Penabur', date: '15 Juli 2026' },
  { name: 'SMAN 28', date: '15 Juli 2026' },
  { name: 'SMAS St. Yoseph', date: '15 Juli 2026' },
  { name: 'Strada St. Thomas Aquino', date: '15 Juli 2026' },
  { name: 'SMA BPK Penabur Harapan Indah Bekasi', date: '16 Juli 2026' },
  { name: 'SMAK BPK Penabur Modernland', date: '16 Juli 2026' },
  { name: 'SMK Bina Informatika', date: '16 Juli 2026' },
  { name: 'Sekolah Cikal', date: '17 Juli 2026' },
  { name: 'Don Bosco Jakarta', date: '17 Juli 2026' },
  { name: 'BPK Penabur Bintaro', date: '17 Juli 2026' },
  { name: 'Slamet Riyadi', date: '17 Juli 2026' },
  { name: 'SMA Fons Vitae 2 Jakarta Utara', date: '17 Juli 2026' },
  { name: 'SMAK 2 BPK Penabur Jakarta', date: '17 Juli 2026' },
  { name: 'SMAS 2 Kristoforus', date: '17 Juli 2026' },
  { name: 'SMAS Damai', date: '17 Juli 2026' },
  { name: 'Yos Sudarso', date: '17 Juli 2026' },
  { name: 'SMAN 7 Tangerang', date: '20 Juli 2026' },
  { name: 'SMAN 7 Tangerang Selatan', date: '20 Juli 2026' },
  { name: 'SMA Gracia', date: '21 Juli 2026' },
  { name: 'SMA Kumnamu', date: '21 Juli 2026' },
  { name: 'SMAN 15', date: '21 Juli 2026' },
  { name: 'Abdi Siswa', date: '22 Juli 2026' },
  { name: 'Islamic Centre', date: '22 Juli 2026' },
  { name: 'SMA Hilaris', date: '22 Juli 2026' },
  { name: 'SMA Vianney', date: '22 Juli 2026' },
  { name: 'SMAK Kanaan', date: '22 Juli 2026' },
  { name: 'SMAN 6 Depok', date: '22 Juli 2026' },
  { name: 'PKP 1 Jakarta', date: '23 Juli 2026' },
  { name: 'Pramita Curug', date: '23 Juli 2026' },
  { name: 'Permata Insani Islam', date: '27 Juli 2026' },
  { name: 'SMA Al-Layyinah', date: '27 Juli 2026' },
  { name: 'SMAN 17', date: '27 Juli 2026' },
  { name: 'SMAN 22', date: '27 Juli 2026' },
  { name: 'BPK Penabur Cirebon', date: '29 Juli 2026' },
  { name: 'Mardi Yuana Depok', date: '29 Juli 2026' },
  { name: 'SMAK Harvest', date: '29 Juli 2026' },
  { name: 'SMAN 8', date: '30 Juli 2026' },
  { name: 'SMA Bunda Hati Kudus', date: '31 Juli 2026' },
  { name: 'SMAS Katolik Ricci', date: '31 Juli 2026' },
  { name: 'Abdi Siswa Bintaro', date: '1 Agustus 2026' },
  { name: 'Pahoa', date: '1 Agustus 2026' },
  { name: 'SMAN 12 Tangerang Selatan', date: '3 Agustus 2026' },
  { name: 'Lazuardi Depok', date: '4 Agustus 2026' },
  { name: 'SMAN 44 Jakarta', date: '4 Agustus 2026' },
  { name: 'Harapan Bangsa', date: '5 Agustus 2026' },
  { name: 'SMAK 7 BPK Penabur Jakarta', date: '5 Agustus 2026' },
  { name: 'SMAS Bruderan Purwokerto', date: '8 Agustus 2026' },
  { name: 'SMAS Fons Vitae 1', date: '8 Agustus 2026' },
  { name: 'Pangudi Luhur Bekasi', date: '10 Agustus 2026' },
  { name: 'Pelita Kasih', date: '10 Agustus 2026' },
  { name: 'SMA Islamic Village', date: '10 Agustus 2026' },
  { name: 'SMK Islamic Village', date: '10 Agustus 2026' },
  { name: 'SMAK Nasional Anglo', date: '10 Agustus 2026' },
  { name: 'SMAS 2 Kemurnian', date: '12 Agustus 2026' },
  { name: 'Sophos', date: '12 Agustus 2026' },
  { name: 'Kasih Kemuliaan', date: '13 Agustus 2026' },
  { name: 'Provident', date: '13 Agustus 2026' }
];

// Galeri: foto asli dari arsip dokumentasi tim Gen 14.
// `size`: 'wide' | 'tall' | 'normal' (mengatur bentuk di grid desktop).
export const GALLERY = [
  { src: './assets/landing/umn-gerbang-mascot.webp', alt: 'Rombongan siswa berfoto bersama maskot di depan gedung Universitas Multimedia Nusantara', caption: 'Foto bersama di depan gedung UMN', date: 'Senin, 27 Juli 2026', size: 'wide' },
  { src: './assets/landing/maskot-photobooth.webp', alt: 'Maskot Campus Visit di area photobooth', caption: 'Maskot menyambut di photobooth', date: 'Sabtu, 15 Agustus 2026', size: 'tall' },
  { src: './assets/landing/studio-greenscreen.webp', alt: 'Siswa SMA Hilaris berfoto di studio green screen', caption: 'Mengunjungi studio produksi', date: 'SMA Hilaris · 22 Juli 2026', size: 'normal' },
  { src: './assets/landing/pic-menjelaskan.webp', alt: 'PIC Campus Visit mendampingi siswa mencoba perangkat di meja', caption: 'PIC mendampingi siswa mencoba fasilitas', date: 'Sabtu, 15 Agustus 2026', size: 'normal' },
  { src: './assets/landing/ruang-imersif.webp', alt: 'Siswa SMA Sophos berpose di ruang proyeksi imersif', caption: 'Berpose di ruang proyeksi imersif', date: 'Sophos · 12 Agustus 2026', size: 'tall' },
  { src: './assets/landing/lift-rombongan.webp', alt: 'Rombongan siswa dan PIC berswafoto di dalam lift', caption: 'Keseruan rombongan bersama PIC', date: 'Sabtu, 15 Agustus 2026', size: 'normal' },
  { src: './assets/landing/lab-komputer.webp', alt: 'Siswa mencoba komputer di laboratorium UMN', caption: 'Mencoba laboratorium komputer', date: 'SMA Hilaris · 22 Juli 2026', size: 'normal' },
  { src: './assets/landing/maskot-siswa.webp', alt: 'Siswa berfoto bersama maskot Campus Visit', caption: 'Foto bersama maskot', date: 'Kamis, 20 Agustus 2026', size: 'wide' },
  { src: './assets/landing/pic-dan-siswa.webp', alt: 'PIC Campus Visit berfoto bersama rombongan siswa', caption: 'Tim PIC bersama rombongan', date: 'Senin, 27 Juli 2026', size: 'normal' }
];

export const GALLERY_CREDIT = 'Dokumentasi: Tim Campus Visit UMN Generation 14 (arsip foto internal tim).';

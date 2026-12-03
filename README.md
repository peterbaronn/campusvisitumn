# Campus Visit UMN — Operations Workspace 4.0

**Sail together and make it memorable.**

Redesign Modern Workspace (Ocean Voyage) berbasis logo Campus Visit Generation 14. Aplikasi tetap menggunakan HTML, JavaScript ES modules, Tailwind CSS prebuilt, Firebase Auth & Realtime Database, serta PWA. Fitur, rute, aturan akses, dan konfigurasi Firebase dipertahankan dari proyek asli.

## Preview lokal

Ekstrak ZIP, buka terminal pada direktori yang berisi `index.html`, lalu jalankan:

```bash
python -m http.server 8000
```

Buka `http://localhost:8000`. Internet diperlukan untuk Firebase dan CDN. Jangan membuka `index.html` melalui `file://` karena aplikasi memakai ES modules.

## Deploy GitHub Pages

1. Backup repository lama atau buat branch staging untuk menguji perubahan.
2. Salin seluruh isi folder proyek ke root repository, termasuk `.well-known`, `assets`, `css`, `js`, `manifest.json` dan `sw.js`.
3. GitHub → Settings → Pages → Deploy from a branch → pilih branch yang diinginkan dan `/ (root)`.
4. Pastikan domain deployment diizinkan oleh Firebase Authentication (Authorized domains). Konfigurasi Firebase yang asli masih dipakai; tidak perlu membuat database baru atau mengganti rules untuk redesign ini.
5. Buka URL HTTPS GitHub Pages, reload setelah service worker memperbarui cache. Jika PWA lama masih menampilkan UI lama, tutup lalu buka ulang; bila perlu hapus cache website dari browser (bukan database).
6. Uji login, permission, alur monitor live, history, PIC, absensi, budget, member portal, dan AI import di event uji sebelum mengalihkan penggunaan produksi.

## Perubahan UI

- Identitas Campus Visit UMN, logo Gen 14, tagline resmi, ikon PWA baru.
- Tema terang Coastal Workspace sebagai default; tema gelap Deep Ocean dapat dipilih dari header dan tersimpan di perangkat.
- Workspace baru dengan metrik ruangan asli, grid modul berdasarkan izin, akses riwayat dan akun Master, serta bagian personal jika tersedia. Sidebar desktop tetap terlihat di workspace.
- Login/forgot password dengan layout responsif dan kontak yang diberikan pengguna.
- Sidebar desktop berlabel, rail ringkas untuk tablet, bottom navigation untuk HP.
- Statistik rundown tersedia juga di HP; ukuran fluid, zoom browser, safe-area PWA, fokus keyboard dan reduced motion.
- Kontak Instagram, WhatsApp, email, dan telepon pada login dan footer.

## Rebuild Tailwind CSS (opsional)

CSS produksi sudah disertakan, sehingga deploy tidak membutuhkan build atau npm install. Jika mengubah utility Tailwind berikutnya, jalankan:

```bash
npm run build:css
```

Design tokens visual terbaru, adapter untuk utility Tailwind yang sudah dipakai, dan layout responsif berada di `css/modern.css`; preference tema di `js/theme.js`. Utility baru setelah rebuild perlu disesuaikan dengan kedua tema jika belum tercakup oleh adapter.

## Firebase

`js/firebase.js`, `js/permissions.js`, `js/state.js`, dan `database.rules.json` tidak diubah. Aplikasi akan mengarah ke project Firebase asli; uji dengan akun dan data staging sebelum mengubah data produksi. Redesign tidak termasuk audit keamanan backend atau migrasi database.

## Pengujian sebelum deploy

- Sintaks JavaScript dan JSON diperiksa; ZIP dan aset lokal disertakan.
- 186 skenario render UI pada Chromium headless menggunakan source aplikasi yang ditranspilasi khusus untuk harness pengujian, SDK Firebase tiruan, dan data simulasi (bukan database produksi). Enam role: Viewer, Member, Ca-BPH, BPH, Admin, Master. Enam viewport: 320×700, 390×844, 768×1024, 1024×768, 1440×1000, 1920×1080. Tidak ditemukan exception JavaScript pada pengujian ini atau overflow horizontal pada dokumen/header. Tabel lebar tetap bisa digeser secara lokal.
- Sampel halaman: monitor, detail ruangan, profil pribadi, absensi pribadi, jadwal PIC, data PIC, absensi/budget, riwayat, workspace, daftar akun; sesuai izin role.
- Ini bukan pengujian end-to-end pada Firebase asli, bukan audit akses keamanan, dan belum mencakup seluruh detail/modal, seluruh kombinasi izin custom, transaksi, atau browser/device fisik. Uji kembali di staging sebelum produksi.

## Version 4.0 — Public landing
- `index.html` adalah landing page publik, tanpa Firebase. `workspace.html` adalah aplikasi v3 yang dipertahankan. Team login memakai `?login=1`, yang membuka modal login lama untuk pengunjung tanpa akun; sesi aktif tetap mengikuti route guard asli. Link lama berbasis hash/query diteruskan ke workspace, dan PWA membuka workspace langsung.
- Landing responsif, menu mobile, CTA kontak, riwayat, dan tautan Instagram/arsip UMN. Generation 14 dan tagline berasal dari pengguna. Tahun 2013 dan deskripsi kegiatan: https://id.linkedin.com/company/campus-visit-umn serta https://kc.umn.ac.id/id/eprint/37142/ dan https://kc.umn.ac.id/id/eprint/37165/.
- Instagram tidak dapat diakses dari lingkungan pengerjaan. Tidak ada foto postingan yang diunduh. Galeri menampilkan kartu tautan, logo resmi yang diberikan pengguna dan ilustrasi gedung dari project asli, bukan foto dokumentasi Gen 14. Untuk menambahkan foto yang telah disetujui, taruh file WebP/JPG di `assets/` lalu ganti elemen gambar dalam bagian `#moments` di `index.html` dan sesuaikan alt text.
- Catatan pengujian v3 di atas merupakan hasil versi sebelumnya; v4 diuji terpisah untuk landing dan routing. Firebase produksi tidak digunakan dalam pengujian.

### Pengujian v4
Landing dirender di Chromium headless pada viewport 320×700, 390×844, 768×1024, 1024×768, 1440×900, 1920×1080 dengan CSS dan gambar lokal di-inline khusus untuk pengujian; tidak ada overflow dokumen atau gambar lokal rusak. Menu mobile/tablet diuji. Navigasi HTTP langsung dibatasi lingkungan pengujian, sehingga redirect dan login aktual belum diuji end-to-end. Perubahan JS diperiksa sintaksnya, dan konfigurasi Firebase, state, permission, rules identik dengan ZIP v3.

## Vercel deployment fix

Upload the entire extracted archive (including `css`, `js`, `assets`, `.well-known`, and `scripts`) to the repository root. `vercel.json` configures a dependency-free build that copies only runtime assets into `dist/` and fails explicitly if critical assets are missing. Set Framework Preset Other, Root Directory `./`, Build Command `node scripts/prepare-vercel.cjs`, Output Directory `dist`, Install Command empty. Do not configure a catch-all rewrite. Redeploy the new commit, then check `/css/landing.css` and `/workspace.html`. The build does not change Firebase configuration or permissions. Do not treat a private repository as protection for publicly served JavaScript.

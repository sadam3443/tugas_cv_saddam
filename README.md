# Portofolio Muhammad Dafi

Website statis berbahasa Indonesia dengan desain Modern Dark + Creative Editorial. Situs ini tidak membutuhkan npm, build step, API, atau database.

## Pratinjau lokal

Buka `index.html` di browser. Jika ingin menjalankannya dengan server lokal, jalankan di folder ini:

```bash
python -m http.server 8000
```

Lalu buka http://localhost:8000.

## Foto profil

Simpan foto asli dalam format WebP sebagai `assets/dafi.webp`. Website otomatis menampilkan foto saat file tersedia; jika belum ada, monogram MD menjadi tampilan pengganti.

## Publikasikan di GitHub Pages

1. Buat repository baru di akun GitHub Anda, misalnya `portfolio-dafi`.
2. Upload isi folder ini (bukan folder pembungkusnya) ke root repository: `index.html`, `styles.css`, `script.js`, `.nojekyll`, dan folder `assets` beserta isinya.
3. Masuk ke Settings → Pages.
4. Pada Build and deployment pilih Deploy from a branch, lalu branch main dan folder /(root). Klik Save.
5. Tunggu proses publikasi selesai. GitHub akan menampilkan alamat website, biasanya `https://USERNAME.github.io/portfolio-dafi/`.

Pastikan hanya memublikasikan data dan foto yang telah disetujui oleh pemiliknya.

## Pembaruan konten

- Profil, pendidikan, pengalaman, keahlian, dan kontak: `index.html`.
- Warna, tipografi, tata letak, dan tampilan responsif: `styles.css`.
- Menu mobile, status navigasi, dan salin email: `script.js` (ubah juga konstanta email jika diperlukan).
- Foto: `assets/dafi.webp`.

Tidak ada proyek spesifik, CV, nomor WhatsApp, atau sertifikat dalam versi ini karena belum diberikan. Kontak email menggunakan mailto, sementara Instagram membuka tautan profil.

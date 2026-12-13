# NekaKultur

NekaKultur adalah frontend edukasi budaya berbasis React/Vite dan API Node.js/Express dengan database MySQL.

## Menjalankan lokal

1. Siapkan Node.js dan database MySQL lokal.
2. Salin `backend/.env.example` menjadi `backend/.env`, lalu isi `MYSQL_URL` dan ganti `JWT_SECRET` dengan nilai acak minimal 32 karakter.
3. Salin `frontend/.env.example` menjadi `frontend/.env`. URL API default menunjuk ke backend lokal.
4. Jalankan backend:

   ```sh
   cd backend
   npm install
   npm start
   ```

   API berjalan pada port `5000` secara default; `PORT` dari environment akan dipakai jika tersedia.
5. Di terminal lain, jalankan frontend:

   ```sh
   cd frontend
   npm install
   npm run dev
   ```

## Deploy

- **Frontend/Vercel:** atur `VITE_API_URL` ke URL publik backend. Jangan menaruh database URL atau JWT secret di environment frontend.
- **Backend:** atur `NODE_ENV=production`, `MYSQL_URL`, `JWT_SECRET` (acak, minimal 32 karakter), dan `CLIENT_URL` ke domain frontend Vercel yang persis. Beberapa origin dapat dipisahkan dengan koma. `JWT_EXPIRES_IN` opsional (default `1d`); `PORT` memakai nilai dari platform atau `5000` sebagai fallback.
- API menggunakan token JWT dalam header `Authorization: Bearer ...`; CORS mengizinkan header tersebut dan tidak memakai cookie lintas domain. Pada production hanya origin di `CLIENT_URL` yang diizinkan.
- Jangan commit file `.env`; gunakan pengaturan environment pada platform deploy. Kegagalan koneksi MySQL akan tercatat di log backend dan mencegah server mulai.

## Foto karya

Unggahan foto langsung ke Cloudinary dapat diaktifkan tanpa menyimpan kredensial rahasia pada frontend:

1. Buat Cloudinary **unsigned upload preset** dan batasi preset ke format gambar, ukuran file, serta folder yang diperlukan.
2. Atur `VITE_CLOUDINARY_CLOUD_NAME` dan `VITE_CLOUDINARY_UPLOAD_PRESET` pada environment frontend (termasuk Vercel), lalu build ulang.
3. Unggah file memakai endpoint image Cloudinary; aplikasi menyimpan URL hasilnya di profil browser saat ini.

Jangan gunakan upload preset tanpa batas. Untuk integrasi produksi multi-pengguna, metadata karya perlu disimpan ke database melalui API terautentikasi; saat ini daftar karya/profil masih disimpan pada `localStorage`, sehingga tidak tersinkron antarperangkat. Jika Cloudinary belum diatur, unggahan lokal tersedia untuk demo dan dibatasi 2 MB; penyimpanan browser bukan penyimpanan permanen.

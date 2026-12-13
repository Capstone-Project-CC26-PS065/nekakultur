# NekaKultur

NekaKultur adalah frontend edukasi budaya berbasis React/Vite dan API Node.js/Express dengan database PostgreSQL.

## Menjalankan lokal

1. Siapkan Node.js dan database PostgreSQL lokal atau proyek Supabase.
2. Salin `backend/.env.example` menjadi `backend/.env`, lalu atur `DATABASE_URL`, `DB_SSL`, dan `JWT_SECRET` (acak, minimal 32 karakter). Untuk PostgreSQL lokal gunakan `DB_SSL=false`; untuk Supabase gunakan `DB_SSL=true`.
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
- **Backend/Vercel:** atur Root Directory proyek Vercel ke `backend/`, lalu deploy. Vercel memakai `backend/vercel.json` dan Express app yang diekspor dari `server.js`; serverless runtime yang menangani port, jadi `PORT` hanya diperlukan untuk development lokal.
- Atur `NODE_ENV=production`, `DATABASE_URL` PostgreSQL, `DB_SSL=true` untuk Supabase, `JWT_SECRET` (acak, minimal 32 karakter), dan `CLIENT_URL` ke domain frontend Vercel. Beberapa origin dapat dipisahkan dengan koma. `JWT_EXPIRES_IN` opsional (default `1d`).
- Pool Sequelize dibatasi satu koneksi per instance Vercel. Untuk deployment dengan banyak instance, gunakan Supabase connection pooler dan jalankan skrip skema Supabase sebelum menerima trafik.
- API menggunakan token JWT dalam header `Authorization: Bearer ...`; CORS mengizinkan header tersebut dan tidak memakai cookie lintas domain. Origin `CLIENT_URL` dan `http://localhost:5173` diizinkan.
- Jangan commit file `.env`; gunakan pengaturan environment pada platform deploy. Kegagalan koneksi PostgreSQL dicatat di log dan endpoint readiness tetap tidak siap.

## Skema Supabase

1. Buka **SQL Editor** pada proyek Supabase.
2. Jalankan isi [`backend/sql/schema.sql`](backend/sql/schema.sql) untuk membuat tabel pengguna, materi, dan kuis serta memasukkan data awal materi/kuis.
3. Salin connection string PostgreSQL dari pengaturan database Supabase ke `DATABASE_URL` di environment backend. Aktifkan `DB_SSL=true`. `DATABASE_URL` hanya untuk backend.

Backend juga menjalankan `sequelize.sync()` saat startup untuk memastikan model pengguna tersedia. Saat ini API materi, kuis, dan progres masih membaca array di `backend/data/`, bukan tabel SQL; tabel materi/kuis pada skrip ini menyiapkan struktur dan seed PostgreSQL, tetapi belum menjadi sumber data endpoint tersebut.

## Foto karya

Unggahan foto langsung ke Cloudinary dapat diaktifkan tanpa menyimpan kredensial rahasia pada frontend:

1. Buat Cloudinary **unsigned upload preset** dan batasi preset ke format gambar, ukuran file, serta folder yang diperlukan.
2. Atur `VITE_CLOUDINARY_CLOUD_NAME` dan `VITE_CLOUDINARY_UPLOAD_PRESET` pada environment frontend (termasuk Vercel), lalu build ulang.
3. Unggah file memakai endpoint image Cloudinary; aplikasi menyimpan URL hasilnya di profil browser saat ini.

Jangan gunakan upload preset tanpa batas. Untuk integrasi produksi multi-pengguna, metadata karya perlu disimpan ke database melalui API terautentikasi; saat ini daftar karya/profil masih disimpan pada `localStorage`, sehingga tidak tersinkron antarperangkat. Jika Cloudinary belum diatur, unggahan lokal tersedia untuk demo dan dibatasi 2 MB; penyimpanan browser bukan penyimpanan permanen.

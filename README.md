# Undangan LP Robert & Kayla

## Online paling cepat (tanpa install apa pun)
1. Ganti foto di `siap-upload/foto/` (nama file harus sama) dan taruh `lagu.mp3` di `siap-upload/music/`.
2. Buka https://app.netlify.com/drop lalu seret folder `siap-upload`. Buat akun gratis agar situsnya tidak hilang.
3. Di `siap-upload/index.html`, ubah `./foto/og.jpg` menjadi `https://NAMA-SITUS.netlify.app/foto/og.jpg` (pratinjau WhatsApp), lalu upload ulang.

Link untuk tamu: `https://NAMA-SITUS.netlify.app/?to=Nama+Tamu`
Nama yang mengandung `&` ditulis `%26`.

## Simpan ucapan & RSVP (wajib sebelum disebar)
1. Buat proyek gratis di supabase.com, buka SQL Editor, jalankan `supabase.sql`.
2. Salin Project URL dan kunci anon/publishable ke `siap-upload/pengaturan.js` (dan `public/pengaturan.js`).
3. Upload ulang. Lihat daftar tamu di Table Editor > `ucapan`.

Perlindungan spam bersifat sederhana (dijalankan di browser). Ucapan yang tidak pantas dapat dihapus di Table Editor.

## Untuk developer (React + Vite + Tailwind + Framer Motion + Lucide)
`npm install`, `npm run dev`, `npm run build` (hasil di `dist/`).
`siap-upload/` dibangun tanpa Framer Motion/Lucide asli (pengganti di `preview-shim/`).
Data acara dan teks ada di `src/config.js`.

# Undangan Pernikahan Digital + Komentar Real-time Firebase

Website undangan pernikahan modern (React + Vite + Tailwind CSS v4) dengan tampilan sampul (`/`), halaman utama (`/landingpage`), parameter tamu (`?to=Nama+Tamu`), galeri foto + lightbox, countdown, RSVP, amplop digital, musik latar, serta kolom **Do'a & Ucapan + Balasan + RSVP** yang terintegrasi real-time dengan **Firebase Cloud Firestore** (tanpa perlu login).

---

## 1. Integrasi Project Firebase Anda

Karena Anda sudah memiliki project Firebase, ikuti langkah singkat berikut:

### Langkah A — Aktifkan Cloud Firestore
1. Buka [Firebase Console](https://console.firebase.google.com/) dan pilih project Anda.
2. Masuk ke menu **Build -> Firestore Database -> Create database**.
3. Pilih lokasi terdekat (misal `asia-southeast2` Jakarta atau `asia-southeast1` Singapore) dan mode awal **Production mode** (lalu pasang rules dari file `firestore.rules`).

### Langkah B — Pasang `firebaseConfig` Anda
Anda bisa memilih salah satu dari 2 cara berikut:

**Cara 1 — Lewat file `.env` (direkomendasikan):**
1. Salin `.env.example` menjadi `.env`:
   ```bash
   cp .env.example .env
   ```
2. Isi nilai `VITE_FIREBASE_*` dari **Firebase Console -> Project Settings -> General -> Your apps (Web app)**.

**Cara 2 — Tempel langsung di kode:**
Buka `src/firebase/config.js` lalu ganti nilai placeholder pada objek `MANUAL_FIREBASE_CONFIG` dengan `firebaseConfig` milik Anda.

### Langkah C — Terapkan Firestore Security Rules
Buka **Firestore Database -> Rules** di Firebase Console, lalu salin isi file `firestore.rules` dari root project ini dan klik **Publish**. Rules tersebut:
- Mengizinkan tamu membaca dan mengirim komentar baru (`comments`), balasan (`comment_replies`), dan RSVP (`rsvps`) tanpa perlu login.
- Memvalidasi panjang nama & pesan serta mencegah orang lain mengedit atau menghapus komentar yang sudah masuk.

---

## 2. Kustomisasi Data Mempelai, Acara & Foto

1. Buka `src/config/weddingData.js` untuk mengubah:
   - Nama mempelai, nama orang tua, asal kota
   - Tanggal & jam Akad/Pemberkatan & Resepsi + tanggal target Countdown (`countdownTargetIso`)
   - Link Google Maps & teks kutipan
   - Nomor rekening Amplop Digital & alamat kirim kado
   - URL musik latar (`musicUrl`, atau biarkan kosong untuk memakai alunan ambient bawaan)
2. Untuk mengganti gambar dengan foto prewedding asli Anda, simpan foto di folder `public/images/` lalu sesuaikan path-nya di `src/config/weddingData.js`.
3. Untuk mengirim link khusus ke tamu tertentu, tambahkan parameter `?to=`, misalnya:
   - `https://domain-anda.vercel.app/?to=Gede%20Juna`
   - `https://domain-anda.vercel.app/landingpage?to=Keluarga%20Ibu%20Seri`

---

## 3. Menjalankan & Deploy

```bash
npm install
npm run dev
```

Untuk build produksi / deploy ke Vercel (`vercel.json` sudah disertakan agar rute `/landingpage` tidak 404):

```bash
npm run build
```

# Panduan Koneksi Firebase Firestore & Deploy Hosting

Website undangan pernikahan adat Bali ini sudah terintegrasi dengan **Firebase Modular Web SDK v11** (`src/lib/firebase.ts` dan `src/services/wishesService.ts`) serta dilengkapi **Mode Demo Lokal** otomatis agar dapat langsung diuji sebelum kredensial Firebase diisi.

## 1. Membuat Proyek Firebase & Firestore

1. Buka [Firebase Console](https://console.firebase.google.com/) dan buat proyek baru (misalnya `pawiwahan-aditya-ayu`).
2. Masuk ke menu **Build > Firestore Database** lalu klik **Create database** (pilih region terdekat, misalnya `asia-southeast2` Jakarta atau `asia-southeast1` Singapore).
3. Masuk ke **Project Settings (ikon gerigi) > General > Your apps > Add app (Web `</>`)** untuk mendapatkan `firebaseConfig`.

## 2. Mengisi Konfigurasi Firebase

Ada **2 cara** untuk menghubungkan aplikasi ke Firestore Anda:

### Opsi A — Menggunakan file `.env` (Disarankan untuk produksi)
Salin `.env.example` menjadi `.env` lalu isi:
```env
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

### Opsi B — Langsung dari UI Browser (Untuk uji coba cepat)
Klik tombol **"Hubungkan Firebase"** di bagian **Ucapan & Doa Restu** pada halaman undangan, lalu tempel objek `firebaseConfig` Anda.

## 3. Deploy Firestore Security Rules

File `firestore.rules` sudah disiapkan agar tamu dapat membaca ucapan, mengirim ucapan/RSVP baru dengan validasi panjang teks & tipe field yang ketat, dan menekan tombol *Rahayu / Aamiin* (`blessings + 1`) tanpa bisa mengubah atau menghapus ucapan orang lain.

Jalankan perintah berikut dari folder proyek:
```bash
npx -y firebase-tools@latest login
npx -y firebase-tools@latest use --add
npx -y firebase-tools@latest deploy --only firestore:rules
```

## 4. Build & Deploy ke Firebase Hosting

```bash
npm run build
npx -y firebase-tools@latest deploy --only hosting
```

## 5. Personalisasi Nama Tamu via URL

Anda dapat membagikan link undangan dengan parameter `?to=` agar nama tamu tampil otomatis di sampul dan formulir ucapan:
- `https://domain-anda.web.app/?to=Bapak+Made+Surya+Sekeluarga`

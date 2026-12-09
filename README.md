[![Release ](https://flat.badgen.net/github/release/parta99/parta99.github.io/releases)](https://github.com/parta99/parta99.github.io/releases)
[![pages-build-deployment](https://github.com/parta99/pawiwahan/actions/workflows/pages/pages-build-deployment/badge.svg?branch=main)](https://github.com/parta99/pawiwahan/actions/workflows/pages/pages-build-deployment)
[![Fork](https://flat.badgen.net/github/forks/parta99/pawiwahan/)](https://github.com/parta99/pawiwahan/forks?include=active%2Cinactive&page=1&period=&sort_by=stargazer_counts)
[![Last Commit](https://flat.badgen.net/github/last-commit/parta99/pawiwahan/main)](https://github.com/parta99/pawiwahan/commits/main)
[![Commit Count](https://flat.badgen.net/github/commits/parta99/pawiwahan/main)](https://github.com/parta99/pawiwahan)
[![Netlify Status](https://api.netlify.com/api/v1/badges/6324e7f5-1c96-4b61-9e09-95aaf3e3db9d/deploy-status)](https://pawiwahan-dejon-eka.netlify.app/)
[![Licences ](https://badgen.net/badge/license/MIT/purple)](https://github.com/parta99/pawiwahan/blob/main/thema-1/LICENSE)
[![Defaul Branch ](https://badgen.net/github/checks/node-formidable/node-formidable)](https://github.com/parta99/parta99.github.io)
[![Twitter ](https://badgen.net/badge/icon/twitter?icon=twitter&label)](https://twitter.com/@djna911)


# Undangan Pernikahan Adat Bali — Pawiwahan Aditya & Ayu

Website undangan pernikahan digital bertema adat Bali (*Manusa Yadnya Pawiwahan*) yang dilengkapi fitur **Ucapan, Doa Restu & RSVP real-time** menggunakan **Firebase Cloud Firestore** (dengan fallback otomatis ke **Mode Demo Lokal** berbasis `localStorage` sebelum kredensial Firebase dihubungkan).

## Fitur Utama

- **Sampul Gerbang Candi Bentar & Personalisasi Tamu** — Mendukung parameter URL `?to=Nama+Tamu` (atau `?tamu=` / `?guest=`) untuk menampilkan nama tamu secara otomatis pada sampul pembuka dan formulir ucapan.
- **Alunan Musik Rindik Bali** — Sintesis audio pentatonik (*Rindik*) menggunakan Web Audio API langsung di browser dengan tombol kontrol `Rindik On/Off`, tanpa ketergantungan berkas MP3 eksternal.
- **Mantra Pembuka & Profil Mempelai** — Kutipan *Rg Veda X.85.42*, profil kedua mempelai, silsilah keluarga, serta Banjar asal.
- **Rangkaian Acara & Hitung Mundur** — Countdown langsung menuju hari Pawiwahan, detail jadwal *Mepamit & Pawiwahan* serta *Resepsi*, tautan Google Maps, dan tombol **Simpan ke Kalender** (Google Calendar).
- **Kisah Kasih & Galeri Lightbox** — Linimasa perjalanan pasangan dan galeri foto bernuansa Bali dengan pratinjau modal *lightbox*.
- **Amplop Digital & Tanda Kasih** — Daftar rekening bank dan alamat pengiriman kado dengan tombol salin satu klik.
- **Buku Tamu: Ucapan, Doa & RSVP (Firebase Firestore)** —
  - Pembaruan daftar ucapan dan statistik kehadiran (`Total Ucapan`, `Hadir`, `Masih Ragu`, `Berhalangan`) secara *real-time* via `onSnapshot`.
  - Pencarian, filter status kehadiran, inspirasi ucapan cepat khas Bali, serta tombol reaksi **Rahayu / Aamiin**.
  - Tombol **Hubungkan Firebase** langsung di UI untuk uji coba cepat tanpa mengubah kode, atau melalui file `.env`.
  - Dilengkapi aturan keamanan [firestore.rules](balinese-wedding-invitation/firestore.rules) untuk memvalidasi skema, panjang teks, konsistensi RSVP, dan proteksi increment `blessings`.

## Teknologi

- **React 19** + **TypeScript**
- **Vite 6** + **Tailwind CSS v4**
- **Firebase Web SDK v11** (Cloud Firestore Modular API)
- **Lucide React** (ikon)

## Struktur Proyek

```text
balinese-wedding-invitation/
├── public/
│   └── images/
│       ├── hero-bali-gate.jpg
│       ├── bali-gebyok-ceremony.jpg
│       └── bali-songket-jepun.jpg
├── src/
│   ├── components/
│   │   ├── BaliOrnaments.tsx
│   │   ├── CountdownTimer.tsx
│   │   ├── CoupleSection.tsx
│   │   ├── CoverGate.tsx
│   │   ├── DigitalGiftSection.tsx
│   │   ├── EventsSection.tsx
│   │   ├── FirebaseSetupModal.tsx
│   │   ├── StoryGallerySection.tsx
│   │   └── WishesSection.tsx
│   ├── data/
│   │   └── weddingData.ts
│   ├── lib/
│   │   └── firebase.ts
│   ├── services/
│   │   └── wishesService.ts
│   ├── types/
│   │   └── wedding.ts
│   ├── utils/
│   │   └── rindikAudio.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .env.example
├── .gitignore
├── firebase.json
├── FIREBASE_SETUP.md
├── firestore.indexes.json
├── firestore.rules
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Menjalankan Secara Lokal

1. Masuk ke direktori proyek dan pasang dependensi:
   ```bash
   npm install
   ```
2. Jalankan server pengembangan:
   ```bash
   npm run dev
   ```
3. Untuk build produksi:
   ```bash
   npm run build
   ```
4. Untuk meninjau hasil build produksi secara lokal:
   ```bash
   npm run preview
   ```

## Menghubungkan ke Firebase Firestore & Hosting

Secara bawaan aplikasi berjalan dalam **Mode Demo Lokal** (menyimpan ucapan di `localStorage` browser). Untuk mengaktifkan penyimpanan *real-time* di **Cloud Firestore** serta deploy ke **Firebase Hosting**, ikuti langkah lengkap di [FIREBASE_SETUP.md](balinese-wedding-invitation/FIREBASE_SETUP.md):

1. Salin `.env.example` menjadi `.env` dan isi konfigurasi Web App Firebase Anda (`VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_PROJECT_ID`, dll.), **atau** gunakan tombol **Hubungkan Firebase** di bagian Ucapan & Doa pada browser.
2. Deploy aturan keamanan Firestore dan aplikasi Hosting:
   ```bash
   npx -y firebase-tools@latest login
   npx -y firebase-tools@latest use --add
   npx -y firebase-tools@latest deploy --only firestore:rules
   npm run build
   npx -y firebase-tools@latest deploy --only hosting
   ```

## Kustomisasi Konten & Link Undangan

- **Ubah data mempelai, jadwal, cerita, galeri, dan rekening hadiah:** edit [src/data/weddingData.ts](balinese-wedding-invitation/src/data/weddingData.ts).
- **Bagikan link personal untuk tamu:** tambahkan parameter `?to=Nama+Tamu` pada URL, misalnya:
  ```text
  https://domain-anda.web.app/?to=Bapak+Made+Surya+Sekeluarga
  ```






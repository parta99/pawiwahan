import { getApp, getApps, initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

/**
 * KONFIGURASI FIREBASE PROJECT ANDA
 *
 * Cara 1 (Direkomendasikan):
 *   Buat file `.env` di root project (salin dari `.env.example`) lalu isi VITE_FIREBASE_*
 *
 * Cara 2 (Tempel langsung):
 *   Ganti nilai placeholder pada MANUAL_FIREBASE_CONFIG di bawah ini dengan
 *   firebaseConfig dari Firebase Console (Project Settings -> Your apps -> SDK setup).
 */
const MANUAL_FIREBASE_CONFIG = {
  apiKey: 'YOUR_API_KEY',
  authDomain: 'YOUR_PROJECT_ID.firebaseapp.com',
  projectId: 'YOUR_PROJECT_ID',
  storageBucket: 'YOUR_PROJECT_ID.firebasestorage.app',
  messagingSenderId: 'YOUR_MESSAGING_SENDER_ID',
  appId: 'YOUR_APP_ID',
};

const pickValue = (envValue, manualValue) => {
  if (typeof envValue === 'string' && envValue.trim() !== '') {
    return envValue.trim();
  }
  return typeof manualValue === 'string' ? manualValue.trim() : '';
};

export const firebaseConfig = {
  apiKey: pickValue(import.meta.env.VITE_FIREBASE_API_KEY, MANUAL_FIREBASE_CONFIG.apiKey),
  authDomain: pickValue(import.meta.env.VITE_FIREBASE_AUTH_DOMAIN, MANUAL_FIREBASE_CONFIG.authDomain),
  projectId: pickValue(import.meta.env.VITE_FIREBASE_PROJECT_ID, MANUAL_FIREBASE_CONFIG.projectId),
  storageBucket: pickValue(
    import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    MANUAL_FIREBASE_CONFIG.storageBucket
  ),
  messagingSenderId: pickValue(
    import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    MANUAL_FIREBASE_CONFIG.messagingSenderId
  ),
  appId: pickValue(import.meta.env.VITE_FIREBASE_APP_ID, MANUAL_FIREBASE_CONFIG.appId),
};

const isPlaceholder = (val) =>
  !val || val.startsWith('YOUR_') || val.startsWith('ISI_') || val.includes('contoh');

export const isFirebaseConfigured = Boolean(
  !isPlaceholder(firebaseConfig.apiKey) &&
    !isPlaceholder(firebaseConfig.projectId) &&
    !isPlaceholder(firebaseConfig.appId)
);

let app = null;
let db = null;

if (isFirebaseConfigured) {
  app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
  db = getFirestore(app);
}

export { app, db };

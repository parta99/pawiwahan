import { initializeApp, getApps, deleteApp, type FirebaseApp } from 'firebase/app';
import { getFirestore, type Firestore } from 'firebase/firestore';
import type { FirebaseWebConfig } from '../types/wedding';

const RUNTIME_CONFIG_STORAGE_KEY = 'bali_wedding_firebase_runtime_config_v1';

function readEnvConfig(): FirebaseWebConfig | null {
  const apiKey = import.meta.env.VITE_FIREBASE_API_KEY?.trim();
  const projectId = import.meta.env.VITE_FIREBASE_PROJECT_ID?.trim();
  if (!apiKey || !projectId) {
    return null;
  }
  return {
    apiKey,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN?.trim() || `${projectId}.firebaseapp.com`,
    projectId,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET?.trim() || undefined,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID?.trim() || undefined,
    appId: import.meta.env.VITE_FIREBASE_APP_ID?.trim() || undefined,
  };
}

export function readRuntimeConfig(): FirebaseWebConfig | null {
  try {
    const raw = localStorage.getItem(RUNTIME_CONFIG_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<FirebaseWebConfig>;
    if (!parsed.apiKey?.trim() || !parsed.projectId?.trim()) return null;
    return {
      apiKey: parsed.apiKey.trim(),
      authDomain: parsed.authDomain?.trim() || `${parsed.projectId.trim()}.firebaseapp.com`,
      projectId: parsed.projectId.trim(),
      storageBucket: parsed.storageBucket?.trim() || undefined,
      messagingSenderId: parsed.messagingSenderId?.trim() || undefined,
      appId: parsed.appId?.trim() || undefined,
    };
  } catch {
    return null;
  }
}

export function getActiveFirebaseConfig(): {
  config: FirebaseWebConfig | null;
  source: 'env' | 'runtime' | 'none';
} {
  const envCfg = readEnvConfig();
  if (envCfg) return { config: envCfg, source: 'env' };
  const runtimeCfg = readRuntimeConfig();
  if (runtimeCfg) return { config: runtimeCfg, source: 'runtime' };
  return { config: null, source: 'none' };
}

let cachedApp: FirebaseApp | null = null;
let cachedDb: Firestore | null = null;
let cachedProjectId: string | null = null;

export function getFirebaseDb(): Firestore | null {
  const { config } = getActiveFirebaseConfig();
  if (!config) return null;

  if (cachedDb && cachedProjectId === config.projectId) {
    return cachedDb;
  }

  const existing = getApps();
  if (existing.length > 0 && cachedProjectId === config.projectId) {
    cachedApp = existing[0];
    cachedDb = getFirestore(cachedApp);
    return cachedDb;
  }

  cachedApp = initializeApp(config, `bali-wedding-${config.projectId}`);
  cachedDb = getFirestore(cachedApp);
  cachedProjectId = config.projectId;
  return cachedDb;
}

export async function saveRuntimeFirebaseConfig(config: FirebaseWebConfig): Promise<void> {
  localStorage.setItem(RUNTIME_CONFIG_STORAGE_KEY, JSON.stringify(config));
  if (cachedApp) {
    try {
      await deleteApp(cachedApp);
    } catch {
      // ignore cleanup error
    }
  }
  cachedApp = null;
  cachedDb = null;
  cachedProjectId = null;
}

export async function clearRuntimeFirebaseConfig(): Promise<void> {
  localStorage.removeItem(RUNTIME_CONFIG_STORAGE_KEY);
  if (cachedApp) {
    try {
      await deleteApp(cachedApp);
    } catch {
      // ignore cleanup error
    }
  }
  cachedApp = null;
  cachedDb = null;
  cachedProjectId = null;
}

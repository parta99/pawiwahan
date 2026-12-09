import {
  addDoc,
  collection,
  doc,
  increment,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  type Timestamp,
} from 'firebase/firestore';
import { getFirebaseDb } from '../lib/firebase';
import type { NewWishInput, WishItem } from '../types/wedding';

const LOCAL_STORAGE_WISHES_KEY = 'bali_wedding_demo_wishes_v1';
const LOCAL_LIKED_WISHES_KEY = 'bali_wedding_liked_wishes_v1';
const COLLECTION_NAME = 'wishes';

const SEED_DEMO_WISHES: WishItem[] = [
  {
    id: 'seed-1',
    name: 'Anak Agung Ngurah Rai',
    relation: 'Puri Ubud',
    attendance: 'hadir',
    guestsCount: 2,
    message:
      'Om Swastyastu. Rahajeng nyanggra upacara Pawiwahan Aditya lan Ayu. Dumogi langgeng riwekasan, setata kasinungan kerahayuan sekala niskala.',
    blessings: 14,
    createdAtMs: Date.now() - 1000 * 60 * 42,
  },
  {
    id: 'seed-2',
    name: 'Ni Luh Putu Gita Pratiwi',
    relation: 'Sahabat Kuliah Desain',
    attendance: 'hadir',
    guestsCount: 1,
    message:
      'Selamat menempuh hidup baru ya Ayu & Mas Aditya! Tidak sabar melihat kalian berdua mengenakan Payas Agung di Pengosekan. Sampai jumpa di hari bahagia!',
    blessings: 9,
    createdAtMs: Date.now() - 1000 * 60 * 185,
  },
  {
    id: 'seed-3',
    name: 'Bagus Surya & Keluarga',
    relation: 'Rekan Arsitektur Denpasar',
    attendance: 'ragu',
    guestsCount: 2,
    message:
      'Selamat berbahagia Aditya & Ayu. Kami usahakan hadir di resepsi malam di Bale Agung. Semoga selalu harmonis, saling melengkapi, dan penuh berkat.',
    blessings: 6,
    createdAtMs: Date.now() - 1000 * 60 * 60 * 7,
  },
  {
    id: 'seed-4',
    name: 'Komang Trisna Wijaya',
    relation: 'Keluarga Jakarta',
    attendance: 'tidak_hadir',
    guestsCount: 0,
    message:
      'Mohon maaf belum bisa terbang ke Bali di tanggal 24 Januari karena tugas luar kota. Doa terbaik dari jauh, semoga pernikahan Aditya dan Ayu penuh kebahagiaan.',
    blessings: 5,
    createdAtMs: Date.now() - 1000 * 60 * 60 * 22,
  },
];

function readLocalWishes(): WishItem[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_WISHES_KEY);
    if (!raw) {
      localStorage.setItem(LOCAL_STORAGE_WISHES_KEY, JSON.stringify(SEED_DEMO_WISHES));
      return SEED_DEMO_WISHES;
    }
    const parsed = JSON.parse(raw) as WishItem[];
    return Array.isArray(parsed) ? parsed : SEED_DEMO_WISHES;
  } catch {
    return SEED_DEMO_WISHES;
  }
}

function writeLocalWishes(wishes: WishItem[]): void {
  try {
    localStorage.setItem(LOCAL_STORAGE_WISHES_KEY, JSON.stringify(wishes));
  } catch {
    // ignore storage quota errors
  }
}

export function getLikedWishIds(): Set<string> {
  try {
    const raw = localStorage.getItem(LOCAL_LIKED_WISHES_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw) as string[];
    return new Set(Array.isArray(parsed) ? parsed : []);
  } catch {
    return new Set();
  }
}

function markWishLikedLocally(id: string): void {
  const liked = getLikedWishIds();
  liked.add(id);
  try {
    localStorage.setItem(LOCAL_LIKED_WISHES_KEY, JSON.stringify([...liked]));
  } catch {
    // ignore
  }
}

export interface SubscriptionCallbacks {
  onData: (wishes: WishItem[], mode: 'firebase' | 'demo') => void;
  onError: (message: string) => void;
}

const demoListeners = new Set<(wishes: WishItem[]) => void>();

function notifyDemoListeners(wishes: WishItem[]) {
  demoListeners.forEach((cb) => cb(wishes));
}

export function subscribeToWishes(callbacks: SubscriptionCallbacks): () => void {
  const db = getFirebaseDb();

  if (!db) {
    const initial = readLocalWishes().sort((a, b) => b.createdAtMs - a.createdAtMs);
    callbacks.onData(initial, 'demo');

    const listener = (updated: WishItem[]) => {
      callbacks.onData([...updated].sort((a, b) => b.createdAtMs - a.createdAtMs), 'demo');
    };
    demoListeners.add(listener);

    const handleStorage = (e: StorageEvent) => {
      if (e.key === LOCAL_STORAGE_WISHES_KEY) {
        callbacks.onData(
          readLocalWishes().sort((a, b) => b.createdAtMs - a.createdAtMs),
          'demo'
        );
      }
    };
    window.addEventListener('storage', handleStorage);

    return () => {
      demoListeners.delete(listener);
      window.removeEventListener('storage', handleStorage);
    };
  }

  const wishesQuery = query(
    collection(db, COLLECTION_NAME),
    orderBy('createdAt', 'desc'),
    limit(150)
  );

  const unsubscribe = onSnapshot(
    wishesQuery,
    (snapshot) => {
      const items: WishItem[] = snapshot.docs.map((docSnap) => {
        const data = docSnap.data();
        const ts = data.createdAt as Timestamp | null | undefined;
        return {
          id: docSnap.id,
          name: typeof data.name === 'string' ? data.name : 'Tamu Undangan',
          relation: typeof data.relation === 'string' ? data.relation : '',
          attendance:
            data.attendance === 'hadir' ||
            data.attendance === 'ragu' ||
            data.attendance === 'tidak_hadir'
              ? data.attendance
              : 'hadir',
          guestsCount: typeof data.guestsCount === 'number' ? data.guestsCount : 1,
          message: typeof data.message === 'string' ? data.message : '',
          blessings: typeof data.blessings === 'number' ? data.blessings : 0,
          createdAtMs: ts && typeof ts.toMillis === 'function' ? ts.toMillis() : Date.now(),
        };
      });
      callbacks.onData(items, 'firebase');
    },
    (error) => {
      console.error('Firestore listener error:', error);
      callbacks.onError(
        'Gagal terhubung ke Cloud Firestore. Periksa konfigurasi atau aturan keamanan Firestore Anda.'
      );
      const fallback = readLocalWishes().sort((a, b) => b.createdAtMs - a.createdAtMs);
      callbacks.onData(fallback, 'demo');
    }
  );

  return unsubscribe;
}

export async function submitWish(input: NewWishInput): Promise<{ mode: 'firebase' | 'demo' }> {
  const cleanName = input.name.trim().slice(0, 80);
  const cleanRelation = input.relation.trim().slice(0, 60);
  const cleanMessage = input.message.trim().slice(0, 500);
  const cleanGuests =
    input.attendance === 'hadir' ? Math.min(2, Math.max(1, Math.round(input.guestsCount))) : 0;

  if (!cleanName || !cleanMessage) {
    throw new Error('Nama dan ucapan doa wajib diisi.');
  }

  const db = getFirebaseDb();
  if (!db) {
    const newWish: WishItem = {
      id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: cleanName,
      relation: cleanRelation,
      attendance: input.attendance,
      guestsCount: cleanGuests,
      message: cleanMessage,
      blessings: 0,
      createdAtMs: Date.now(),
    };
    const next = [newWish, ...readLocalWishes()];
    writeLocalWishes(next);
    notifyDemoListeners(next);
    return { mode: 'demo' };
  }

  await addDoc(collection(db, COLLECTION_NAME), {
    name: cleanName,
    relation: cleanRelation,
    attendance: input.attendance,
    guestsCount: cleanGuests,
    message: cleanMessage,
    blessings: 0,
    createdAt: serverTimestamp(),
  });
  return { mode: 'firebase' };
}

export async function blessWish(id: string): Promise<void> {
  const liked = getLikedWishIds();
  if (liked.has(id)) return;

  markWishLikedLocally(id);

  const db = getFirebaseDb();
  if (!db || id.startsWith('seed-') || id.startsWith('local-')) {
    const current = readLocalWishes();
    const updated = current.map((item) =>
      item.id === id ? { ...item, blessings: item.blessings + 1 } : item
    );
    writeLocalWishes(updated);
    notifyDemoListeners(updated);
    return;
  }

  const wishRef = doc(db, COLLECTION_NAME, id);
  await updateDoc(wishRef, {
    blessings: increment(1),
  });
}

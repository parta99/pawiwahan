import {
  addDoc,
  collection,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../firebase/config';

const LOCAL_COMMENTS_KEY = 'wedding_demo_comments_v1';
const LOCAL_REPLIES_KEY = 'wedding_demo_replies_v1';
const LOCAL_RSVPS_KEY = 'wedding_demo_rsvps_v1';

const SEED_COMMENTS = [
  {
    id: 'demo-comment-1',
    name: 'Rina & Dimas',
    attendance: 'hadir',
    message:
      'Selamat menempuh hidup baru Arga & Nadia! Semoga menjadi keluarga yang selalu dilimpahi kasih, kebahagiaan, dan keberkahan. InsyaAllah kami hadir!',
    createdAtMs: Date.now() - 1000 * 60 * 42,
  },
  {
    id: 'demo-comment-2',
    name: 'Bapak Agus Pratama',
    attendance: 'hadir',
    message:
      'Turut berbahagia atas pernikahan putra-putri tercinta. Semoga langgeng hingga kakek nenek dan selalu kompak dalam setiap langkah.',
    createdAtMs: Date.now() - 1000 * 60 * 60 * 5,
  },
  {
    id: 'demo-comment-3',
    name: 'Siti Nurhaliza',
    attendance: 'berhalangan',
    message:
      'Mohon maaf belum bisa hadir langsung karena tugas luar kota, namun doa terbaik selalu menyertai Arga & Nadia. Happy Wedding!',
    createdAtMs: Date.now() - 1000 * 60 * 60 * 26,
  },
];

const SEED_REPLIES = [
  {
    id: 'demo-reply-1',
    commentId: 'demo-comment-1',
    name: 'Arga & Nadia',
    message: 'Terima kasih banyak Rina & Dimas! Ditunggu kehadirannya di hari bahagia kami ya.',
    createdAtMs: Date.now() - 1000 * 60 * 18,
  },
];

const readLocalList = (key, fallback = []) => {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      window.localStorage.setItem(key, JSON.stringify(fallback));
      return [...fallback];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [...fallback];
  } catch {
    return [...fallback];
  }
};

const writeLocalList = (key, items) => {
  try {
    window.localStorage.setItem(key, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors in demo mode
  }
};

const localListeners = {
  comments: new Set(),
  replies: new Set(),
  rsvps: new Set(),
};

const notifyLocal = (channel, data) => {
  localListeners[channel].forEach((cb) => cb(data));
};

const toMillis = (timestampField, fallbackMs) => {
  if (timestampField && typeof timestampField.toMillis === 'function') {
    return timestampField.toMillis();
  }
  if (typeof timestampField === 'number') {
    return timestampField;
  }
  if (typeof fallbackMs === 'number') {
    return fallbackMs;
  }
  return Date.now();
};

const mapFirebaseError = (error) => {
  const code = error?.code || '';
  if (code === 'permission-denied') {
    return 'Akses Firestore ditolak (permission-denied). Pastikan Firestore Rules sudah mengizinkan baca/tulis untuk koleksi comments, comment_replies, dan rsvps.';
  }
  if (code === 'unavailable' || code === 'failed-precondition') {
    return 'Koneksi ke Cloud Firestore sedang terganggu atau database Firestore belum diaktifkan di Firebase Console.';
  }
  return error?.message || 'Terjadi kesalahan saat menghubungi Firebase Firestore.';
};

/**
 * Subscribe realtime daftar ucapan & doa dari Firestore (atau localStorage demo jika belum dikonfigurasi).
 */
export const subscribeToComments = (onData, onError) => {
  if (!isFirebaseConfigured || !db) {
    const initial = readLocalList(LOCAL_COMMENTS_KEY, SEED_COMMENTS).sort(
      (a, b) => b.createdAtMs - a.createdAtMs
    );
    onData(initial);
    localListeners.comments.add(onData);
    return () => localListeners.comments.delete(onData);
  }

  const q = query(collection(db, 'comments'), orderBy('createdAt', 'desc'), limit(200));
  return onSnapshot(
    q,
    (snapshot) => {
      const items = snapshot.docs.map((doc) => {
        const data = doc.data();
        return {
          id: doc.id,
          name: data.name || 'Tamu Undangan',
          attendance: data.attendance || 'hadir',
          message: data.message || '',
          createdAtMs: toMillis(data.createdAt, data.clientCreatedAtMs),
        };
      });
      onData(items);
    },
    (error) => {
      if (onError) onError(mapFirebaseError(error));
    }
  );
};

/**
 * Subscribe realtime seluruh balasan komentar dari Firestore (1 listener efisien).
 */
export const subscribeToReplies = (onData, onError) => {
  if (!isFirebaseConfigured || !db) {
    const initial = readLocalList(LOCAL_REPLIES_KEY, SEED_REPLIES).sort(
      (a, b) => a.createdAtMs - b.createdAtMs
    );
    onData(initial);
    localListeners.replies.add(onData);
    return () => localListeners.replies.delete(onData);
  }

  const q = query(collection(db, 'comment_replies'), orderBy('createdAt', 'asc'), limit(400));
  return onSnapshot(
    q,
    (snapshot) => {
      const items = snapshot.docs.map((doc) => {
        const data = doc.data();
        return {
          id: doc.id,
          commentId: data.commentId,
          name: data.name || 'Tamu Undangan',
          message: data.message || '',
          createdAtMs: toMillis(data.createdAt, data.clientCreatedAtMs),
        };
      });
      onData(items);
    },
    (error) => {
      if (onError) onError(mapFirebaseError(error));
    }
  );
};

/**
 * Kirim ucapan & doa baru ke Firestore.
 */
export const createComment = async ({ name, attendance, message }) => {
  const cleanName = name.trim();
  const cleanMessage = message.trim();
  const cleanAttendance = ['hadir', 'berhalangan', 'ragu'].includes(attendance)
    ? attendance
    : 'hadir';

  if (cleanName.length < 2) {
    throw new Error('Nama minimal 2 karakter.');
  }
  if (cleanMessage.length < 2) {
    throw new Error('Ucapan minimal 2 karakter.');
  }

  if (!isFirebaseConfigured || !db) {
    const existing = readLocalList(LOCAL_COMMENTS_KEY, SEED_COMMENTS);
    const nextItem = {
      id: `demo-comment-${Date.now()}`,
      name: cleanName,
      attendance: cleanAttendance,
      message: cleanMessage,
      createdAtMs: Date.now(),
    };
    const updated = [nextItem, ...existing];
    writeLocalList(LOCAL_COMMENTS_KEY, updated);
    notifyLocal('comments', updated);
    return nextItem;
  }

  try {
    const docRef = await addDoc(collection(db, 'comments'), {
      name: cleanName,
      attendance: cleanAttendance,
      message: cleanMessage,
      createdAt: serverTimestamp(),
      clientCreatedAtMs: Date.now(),
    });
    return { id: docRef.id };
  } catch (error) {
    throw new Error(mapFirebaseError(error));
  }
};

/**
 * Kirim balasan untuk suatu komentar.
 */
export const createReply = async ({ commentId, name, message }) => {
  const cleanName = name.trim();
  const cleanMessage = message.trim();

  if (!commentId) {
    throw new Error('Komentar tujuan tidak ditemukan.');
  }
  if (cleanName.length < 2) {
    throw new Error('Nama balasan minimal 2 karakter.');
  }
  if (cleanMessage.length < 2) {
    throw new Error('Isi balasan minimal 2 karakter.');
  }

  if (!isFirebaseConfigured || !db) {
    const existing = readLocalList(LOCAL_REPLIES_KEY, SEED_REPLIES);
    const nextReply = {
      id: `demo-reply-${Date.now()}`,
      commentId,
      name: cleanName,
      message: cleanMessage,
      createdAtMs: Date.now(),
    };
    const updated = [...existing, nextReply];
    writeLocalList(LOCAL_REPLIES_KEY, updated);
    notifyLocal('replies', updated);
    return nextReply;
  }

  try {
    const docRef = await addDoc(collection(db, 'comment_replies'), {
      commentId,
      name: cleanName,
      message: cleanMessage,
      createdAt: serverTimestamp(),
      clientCreatedAtMs: Date.now(),
    });
    return { id: docRef.id };
  } catch (error) {
    throw new Error(mapFirebaseError(error));
  }
};

/**
 * Subscribe statistik ringkas RSVP dari Firestore.
 */
export const subscribeToRsvps = (onData, onError) => {
  if (!isFirebaseConfigured || !db) {
    const initial = readLocalList(LOCAL_RSVPS_KEY, []);
    onData(initial);
    localListeners.rsvps.add(onData);
    return () => localListeners.rsvps.delete(onData);
  }

  const q = query(collection(db, 'rsvps'), orderBy('createdAt', 'desc'), limit(500));
  return onSnapshot(
    q,
    (snapshot) => {
      const items = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      onData(items);
    },
    (error) => {
      if (onError) onError(mapFirebaseError(error));
    }
  );
};

/**
 * Simpan konfirmasi kehadiran (RSVP) ke Firestore.
 */
export const submitRsvp = async ({ name, guestCount, status, note = '' }) => {
  const cleanName = name.trim();
  const parsedCount = Math.min(10, Math.max(1, Number.parseInt(guestCount, 10) || 1));
  const cleanStatus = ['hadir', 'berhalangan', 'ragu'].includes(status) ? status : 'hadir';

  if (cleanName.length < 2) {
    throw new Error('Mohon isi nama lengkap minimal 2 karakter.');
  }

  if (!isFirebaseConfigured || !db) {
    const existing = readLocalList(LOCAL_RSVPS_KEY, []);
    const nextItem = {
      id: `demo-rsvp-${Date.now()}`,
      name: cleanName,
      guestCount: parsedCount,
      status: cleanStatus,
      note: note.trim(),
      createdAtMs: Date.now(),
    };
    const updated = [nextItem, ...existing];
    writeLocalList(LOCAL_RSVPS_KEY, updated);
    notifyLocal('rsvps', updated);
    return nextItem;
  }

  try {
    const docRef = await addDoc(collection(db, 'rsvps'), {
      name: cleanName,
      guestCount: parsedCount,
      status: cleanStatus,
      note: note.trim(),
      createdAt: serverTimestamp(),
      clientCreatedAtMs: Date.now(),
    });
    return { id: docRef.id };
  } catch (error) {
    throw new Error(mapFirebaseError(error));
  }
};

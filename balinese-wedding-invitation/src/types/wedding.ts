export type AttendanceStatus = 'hadir' | 'ragu' | 'tidak_hadir';

export interface WishItem {
  id: string;
  name: string;
  relation: string;
  attendance: AttendanceStatus;
  guestsCount: number;
  message: string;
  blessings: number;
  createdAtMs: number;
}

export interface NewWishInput {
  name: string;
  relation: string;
  attendance: AttendanceStatus;
  guestsCount: number;
  message: string;
}

export interface FirebaseWebConfig {
  apiKey: string;
  authDomain?: string;
  projectId: string;
  storageBucket?: string;
  messagingSenderId?: string;
  appId?: string;
}

import React, { useState } from 'react';
import { Database, Flame, Trash2, X } from 'lucide-react';
import {
  clearRuntimeFirebaseConfig,
  getActiveFirebaseConfig,
  saveRuntimeFirebaseConfig,
} from '../lib/firebase';
import type { FirebaseWebConfig } from '../types/wedding';

interface FirebaseSetupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfigUpdated: () => void;
}

export const FirebaseSetupModal: React.FC<FirebaseSetupModalProps> = ({
  isOpen,
  onClose,
  onConfigUpdated,
}) => {
  const active = getActiveFirebaseConfig();
  const [apiKey, setApiKey] = useState(active.config?.apiKey ?? '');
  const [projectId, setProjectId] = useState(active.config?.projectId ?? '');
  const [authDomain, setAuthDomain] = useState(active.config?.authDomain ?? '');
  const [appId, setAppId] = useState(active.config?.appId ?? '');
  const [jsonPaste, setJsonPaste] = useState('');
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleParseJson = () => {
    setError(null);
    try {
      // Allow pasting either strict JSON or JS object snippet from Firebase Console
      const normalized = jsonPaste
        .replace(/const\s+\w+\s*=\s*/, '')
        .replace(/;$/, '')
        .replace(/(\w+)\s*:/g, '"$1":')
        .replace(/'/g, '"');
      const parsed = JSON.parse(normalized) as Partial<FirebaseWebConfig>;
      if (!parsed.apiKey || !parsed.projectId) {
        setError('Pastikan snippet memiliki field apiKey dan projectId.');
        return;
      }
      setApiKey(parsed.apiKey);
      setProjectId(parsed.projectId);
      setAuthDomain(parsed.authDomain ?? `${parsed.projectId}.firebaseapp.com`);
      setAppId(parsed.appId ?? '');
    } catch {
      setError('Format JSON/snippet tidak terbaca. Silakan isi API Key & Project ID secara manual.');
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!apiKey.trim() || !projectId.trim()) {
      setError('API Key dan Project ID wajib diisi.');
      return;
    }

    await saveRuntimeFirebaseConfig({
      apiKey: apiKey.trim(),
      projectId: projectId.trim(),
      authDomain: authDomain.trim() || `${projectId.trim()}.firebaseapp.com`,
      appId: appId.trim() || undefined,
    });
    onConfigUpdated();
    onClose();
  };

  const handleDisconnect = async () => {
    await clearRuntimeFirebaseConfig();
    onConfigUpdated();
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-lg rounded-3xl border border-bali-gold/40 bg-[#1a130e] p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="rounded-xl bg-bali-gold/15 p-2 text-bali-gold">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-2xl font-semibold text-[#f8efe3]">
                Koneksi Cloud Firestore
              </h3>
              <p className="text-xs text-bali-muted">
                Simpan ucapan doa secara real-time di database Firebase Anda.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal konfigurasi"
            className="rounded-full p-1.5 text-bali-muted hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-5 rounded-2xl border border-bali-gold/20 bg-[#120d09] p-4 text-xs text-[#d6c8b4] space-y-1.5">
          <p className="font-semibold text-bali-gold-light flex items-center gap-1.5">
            <Database className="w-3.5 h-3.5" />
            Cara Menghubungkan:
          </p>
          <p>
            1. Buat proyek di Firebase Console &rarr; aktifkan <strong>Cloud Firestore</strong>.
          </p>
          <p>
            2. Deploy file <code className="text-bali-gold-light">firestore.rules</code> yang sudah disiapkan di proyek ini.
          </p>
          <p>
            3. Salin konfigurasi Web App ke file <code className="text-bali-gold-light">.env</code> atau tempel di bawah ini untuk uji coba langsung.
          </p>
        </div>

        <div className="mt-5">
          <label className="block text-xs font-medium text-[#d9ccb9]">
            Tempel cepat objek firebaseConfig (opsional)
          </label>
          <div className="mt-1.5 flex gap-2">
            <textarea
              rows={3}
              value={jsonPaste}
              onChange={(e) => setJsonPaste(e.target.value)}
              placeholder='{ apiKey: "...", projectId: "...", appId: "..." }'
              className="flex-1 rounded-xl border border-bali-gold/25 bg-[#120d09] px-3 py-2 text-xs text-bali-sand placeholder:text-[#7c6e5d] focus:border-bali-gold focus:outline-none"
            />
            <button
              type="button"
              onClick={handleParseJson}
              className="self-start rounded-xl border border-bali-gold/40 bg-[#271d15] px-3 py-2 text-xs font-medium text-bali-gold-light hover:bg-[#35271c] cursor-pointer"
            >
              Isi Otomatis
            </button>
          </div>
        </div>

        <form onSubmit={handleSave} className="mt-5 space-y-3.5">
          <div>
            <label className="block text-xs font-medium text-[#d9ccb9]">
              Firebase API Key *
            </label>
            <input
              type="text"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="AIzaSy..."
              className="mt-1 w-full rounded-xl border border-bali-gold/25 bg-[#120d09] px-3.5 py-2.5 text-sm text-bali-sand placeholder:text-[#7c6e5d] focus:border-bali-gold focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#d9ccb9]">
              Project ID *
            </label>
            <input
              type="text"
              value={projectId}
              onChange={(e) => setProjectId(e.target.value)}
              placeholder="pawiwahan-aditya-ayu"
              className="mt-1 w-full rounded-xl border border-bali-gold/25 bg-[#120d09] px-3.5 py-2.5 text-sm text-bali-sand placeholder:text-[#7c6e5d] focus:border-bali-gold focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#d9ccb9]">
                Auth Domain
              </label>
              <input
                type="text"
                value={authDomain}
                onChange={(e) => setAuthDomain(e.target.value)}
                placeholder="project-id.firebaseapp.com"
                className="mt-1 w-full rounded-xl border border-bali-gold/25 bg-[#120d09] px-3.5 py-2 text-xs text-bali-sand placeholder:text-[#7c6e5d] focus:border-bali-gold focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#d9ccb9]">
                App ID
              </label>
              <input
                type="text"
                value={appId}
                onChange={(e) => setAppId(e.target.value)}
                placeholder="1:123456:web:abcdef"
                className="mt-1 w-full rounded-xl border border-bali-gold/25 bg-[#120d09] px-3.5 py-2 text-xs text-bali-sand placeholder:text-[#7c6e5d] focus:border-bali-gold focus:outline-none"
              />
            </div>
          </div>

          {error && (
            <p className="rounded-xl bg-red-950/60 border border-red-500/30 px-3 py-2 text-xs text-red-200">
              {error}
            </p>
          )}

          <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
            {active.source === 'runtime' ? (
              <button
                type="button"
                onClick={handleDisconnect}
                className="inline-flex items-center gap-1.5 rounded-full border border-red-400/30 px-4 py-2 text-xs text-red-300 hover:bg-red-950/40 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Putuskan &amp; Pakai Mode Demo
              </button>
            ) : (
              <span className="text-[11px] text-[#8d7d69]">
                {active.source === 'env'
                  ? 'Saat ini memakai konfigurasi .env'
                  : 'Saat ini memakai Mode Demo Lokal'}
              </span>
            )}

            <button
              type="submit"
              className="rounded-full bali-gold-gradient px-6 py-2.5 text-xs font-semibold text-[#1a120b] hover:brightness-110 cursor-pointer"
            >
              Simpan &amp; Hubungkan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

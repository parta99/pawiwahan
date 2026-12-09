import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Cloud,
  Database,
  Heart,
  HelpCircle,
  MessageSquareHeart,
  Search,
  Send,
  Settings2,
  Sparkles,
  Users,
  XCircle,
} from 'lucide-react';
import { QUICK_BLESSINGS } from '../data/weddingData';
import {
  blessWish,
  getLikedWishIds,
  submitWish,
  subscribeToWishes,
} from '../services/wishesService';
import type { AttendanceStatus, WishItem } from '../types/wedding';
import { CandiBentarDivider } from './BaliOrnaments';
import { FirebaseSetupModal } from './FirebaseSetupModal';

interface WishesSectionProps {
  defaultGuestName: string;
}

function formatRelativeTime(timestampMs: number): string {
  const diffSec = Math.max(0, Math.floor((Date.now() - timestampMs) / 1000));
  if (diffSec < 60) return 'Baru saja';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin} menit lalu`;
  const diffHour = Math.floor(diffMin / 60);
  if (diffHour < 24) return `${diffHour} jam lalu`;
  const diffDay = Math.floor(diffHour / 24);
  if (diffDay < 30) return `${diffDay} hari lalu`;
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(timestampMs));
}

const ATTENDANCE_META: Record<
  AttendanceStatus,
  { label: string; badgeClass: string; Icon: React.FC<{ className?: string }> }
> = {
  hadir: {
    label: 'Akan Hadir',
    badgeClass: 'border-emerald-500/35 bg-emerald-950/50 text-emerald-300',
    Icon: CheckCircle2,
  },
  ragu: {
    label: 'Masih Ragu',
    badgeClass: 'border-amber-500/35 bg-amber-950/50 text-amber-200',
    Icon: HelpCircle,
  },
  tidak_hadir: {
    label: 'Berhalangan',
    badgeClass: 'border-rose-500/35 bg-rose-950/50 text-rose-200',
    Icon: XCircle,
  },
};

export const WishesSection: React.FC<WishesSectionProps> = ({ defaultGuestName }) => {
  const prefilledName =
    defaultGuestName && defaultGuestName !== 'Bapak/Ibu/Saudara/i Terhormat'
      ? defaultGuestName
      : '';

  const [wishes, setWishes] = useState<WishItem[]>([]);
  const [backendMode, setBackendMode] = useState<'firebase' | 'demo'>('demo');
  const [connectionError, setConnectionError] = useState<string | null>(null);
  const [configVersion, setConfigVersion] = useState(0);
  const [isSetupOpen, setIsSetupOpen] = useState(false);

  const [name, setName] = useState(prefilledName);
  const [relation, setRelation] = useState('');
  const [attendance, setAttendance] = useState<AttendanceStatus>('hadir');
  const [guestsCount, setGuestsCount] = useState<number>(1);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitFeedback, setSubmitFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const [filterStatus, setFilterStatus] = useState<'all' | AttendanceStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [likedIds, setLikedIds] = useState<Set<string>>(() => getLikedWishIds());

  useEffect(() => {
    setConnectionError(null);
    const unsubscribe = subscribeToWishes({
      onData: (items, mode) => {
        setWishes(items);
        setBackendMode(mode);
      },
      onError: (errMsg) => {
        setConnectionError(errMsg);
      },
    });
    return unsubscribe;
  }, [configVersion]);

  const stats = useMemo(() => {
    let attendingCount = 0;
    let totalPax = 0;
    let unsureCount = 0;
    let absentCount = 0;

    for (const item of wishes) {
      if (item.attendance === 'hadir') {
        attendingCount += 1;
        totalPax += Math.max(1, item.guestsCount || 1);
      } else if (item.attendance === 'ragu') {
        unsureCount += 1;
      } else {
        absentCount += 1;
      }
    }

    return {
      totalWishes: wishes.length,
      attendingCount,
      totalPax,
      unsureCount,
      absentCount,
    };
  }, [wishes]);

  const filteredWishes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return wishes.filter((item) => {
      if (filterStatus !== 'all' && item.attendance !== filterStatus) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.relation.toLowerCase().includes(q) ||
        item.message.toLowerCase().includes(q)
      );
    });
  }, [wishes, filterStatus, searchQuery]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitFeedback(null);

    if (!name.trim() || !message.trim()) {
      setSubmitFeedback({
        type: 'error',
        text: 'Mohon isi nama lengkap dan ucapan doa Anda.',
      });
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitWish({
        name,
        relation,
        attendance,
        guestsCount: attendance === 'hadir' ? guestsCount : 0,
        message,
      });
      setMessage('');
      setSubmitFeedback({
        type: 'success',
        text:
          result.mode === 'firebase'
            ? 'Suksma! Ucapan & doa Anda telah tersimpan di Cloud Firestore.'
            : 'Suksma! Ucapan & doa Anda telah ditambahkan (Mode Demo Lokal).',
      });
    } catch (err) {
      setSubmitFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Gagal mengirim ucapan. Coba lagi.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleBless = async (id: string) => {
    if (likedIds.has(id)) return;
    setLikedIds((prev) => new Set(prev).add(id));
    try {
      await blessWish(id);
    } catch {
      // ignore if update failed
    }
  };

  return (
    <section id="ucapan" className="py-20 sm:py-28 px-4 bg-bali-pattern">
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs uppercase tracking-[0.28em] text-[#d4a359]">
            Buku Tamu &amp; RSVP
          </p>
          <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold text-[#f8efe3]">
            Ucapan &amp; Doa Restu
          </h2>
          <CandiBentarDivider />
          <p className="text-sm text-[#c2b5a3]">
            Kirimkan doa restu dan konfirmasi kehadiran Anda secara langsung untuk kedua mempelai.
          </p>

          {/* Firebase Status & Quick Connect Bar */}
          <div className="mt-5 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-[#d4a359]/25 bg-[#1b140f]/90 px-4 py-1.5 text-xs">
            {backendMode === 'firebase' ? (
              <span className="inline-flex items-center gap-1.5 text-emerald-300 font-medium">
                <Cloud className="w-3.5 h-3.5" />
                Cloud Firestore Terhubung (Real-Time)
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-[#f0cf94]">
                <Database className="w-3.5 h-3.5" />
                Mode Demo Lokal (Simpan di Browser)
              </span>
            )}
            <span className="text-[#d4a359]/40">|</span>
            <button
              type="button"
              onClick={() => setIsSetupOpen(true)}
              className="inline-flex items-center gap-1 text-[#d4a359] hover:text-[#f3d79e] underline underline-offset-2 cursor-pointer"
            >
              <Settings2 className="w-3.5 h-3.5" />
              {backendMode === 'firebase' ? 'Pengaturan Firebase' : 'Hubungkan Firebase'}
            </button>
          </div>

          {connectionError && (
            <p className="mt-3 rounded-xl border border-amber-500/35 bg-amber-950/40 px-4 py-2 text-xs text-amber-200 max-w-lg mx-auto">
              {connectionError}
            </p>
          )}
        </div>

        {/* Summary Stats */}
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          <div className="rounded-2xl border border-[#d4a359]/20 bg-[#1b140f]/85 p-4 text-center">
            <p className="font-serif text-3xl font-semibold text-[#f3d79e]">
              {stats.totalWishes}
            </p>
            <p className="mt-1 text-xs text-[#c2b5a3]">Total Ucapan</p>
          </div>
          <div className="rounded-2xl border border-emerald-500/20 bg-emerald-950/20 p-4 text-center">
            <p className="font-serif text-3xl font-semibold text-emerald-300">
              {stats.attendingCount}
            </p>
            <p className="mt-1 text-xs text-[#c2b5a3]">
              Hadir ({stats.totalPax} Tamu)
            </p>
          </div>
          <div className="rounded-2xl border border-amber-500/20 bg-amber-950/20 p-4 text-center">
            <p className="font-serif text-3xl font-semibold text-amber-200">
              {stats.unsureCount}
            </p>
            <p className="mt-1 text-xs text-[#c2b5a3]">Masih Ragu</p>
          </div>
          <div className="rounded-2xl border border-rose-500/20 bg-rose-950/20 p-4 text-center">
            <p className="font-serif text-3xl font-semibold text-rose-200">
              {stats.absentCount}
            </p>
            <p className="mt-1 text-xs text-[#c2b5a3]">Berhalangan</p>
          </div>
        </div>

        {/* Main 2-column grid: Form + Live Feed */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Wish Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-5 bali-card-surface rounded-3xl p-6 sm:p-7 space-y-5"
          >
            <div className="flex items-center gap-2.5">
              <MessageSquareHeart className="w-5 h-5 text-[#d4a359]" />
              <h3 className="font-serif text-2xl font-semibold text-[#f8efe3]">
                Tulis Ucapan &amp; Doa
              </h3>
            </div>

            <div>
              <label htmlFor="wish-name" className="block text-xs font-medium text-[#d9ccb9]">
                Nama Lengkap *
              </label>
              <input
                id="wish-name"
                type="text"
                maxLength={80}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Contoh: Made Wijaya / Keluarga Ubud"
                className="mt-1.5 w-full rounded-xl border border-[#d4a359]/25 bg-[#120d09] px-4 py-2.5 text-sm text-[#f5efe6] placeholder:text-[#7a6b59] focus:border-[#d4a359] focus:outline-none"
                required
              />
            </div>

            <div>
              <label htmlFor="wish-relation" className="block text-xs font-medium text-[#d9ccb9]">
                Hubungan / Asal (Opsional)
              </label>
              <input
                id="wish-relation"
                type="text"
                maxLength={60}
                value={relation}
                onChange={(e) => setRelation(e.target.value)}
                placeholder="Contoh: Sahabat Kuliah / Banjar Teges"
                className="mt-1.5 w-full rounded-xl border border-[#d4a359]/25 bg-[#120d09] px-4 py-2.5 text-sm text-[#f5efe6] placeholder:text-[#7a6b59] focus:border-[#d4a359] focus:outline-none"
              />
            </div>

            <div>
              <span className="block text-xs font-medium text-[#d9ccb9]">
                Konfirmasi Kehadiran
              </span>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {(['hadir', 'ragu', 'tidak_hadir'] as AttendanceStatus[]).map((status) => {
                  const meta = ATTENDANCE_META[status];
                  const active = attendance === status;
                  return (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setAttendance(status)}
                      className={`rounded-xl border px-2.5 py-2 text-xs font-medium transition cursor-pointer ${
                        active
                          ? 'border-[#d4a359] bg-[#d4a359]/20 text-[#f8e7c9]'
                          : 'border-[#d4a359]/20 bg-[#120d09] text-[#b5a590] hover:border-[#d4a359]/45'
                      }`}
                    >
                      {meta.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {attendance === 'hadir' && (
              <div>
                <span className="block text-xs font-medium text-[#d9ccb9]">
                  Jumlah Tamu yang Hadir
                </span>
                <div className="mt-2 flex gap-2">
                  {[1, 2].map((count) => (
                    <button
                      key={count}
                      type="button"
                      onClick={() => setGuestsCount(count)}
                      className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition cursor-pointer ${
                        guestsCount === count
                          ? 'border-[#d4a359] bg-[#d4a359]/20 text-[#f8e7c9]'
                          : 'border-[#d4a359]/20 bg-[#120d09] text-[#b5a590]'
                      }`}
                    >
                      <Users className="w-3.5 h-3.5" />
                      {count} Orang
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="wish-message" className="block text-xs font-medium text-[#d9ccb9]">
                  Ucapan &amp; Doa *
                </label>
                <span className="text-[11px] text-[#8d7d69]">{message.length}/500</span>
              </div>
              <textarea
                id="wish-message"
                rows={4}
                maxLength={500}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tuliskan doa restu terbaik untuk Aditya & Ayu..."
                className="mt-1.5 w-full rounded-xl border border-[#d4a359]/25 bg-[#120d09] px-4 py-3 text-sm text-[#f5efe6] placeholder:text-[#7a6b59] focus:border-[#d4a359] focus:outline-none"
                required
              />

              {/* Quick Balinese Blessings */}
              <div className="mt-2.5">
                <p className="text-[11px] text-[#a89984] flex items-center gap-1 mb-1.5">
                  <Sparkles className="w-3 h-3 text-[#d4a359]" />
                  Inspirasi ucapan cepat:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_BLESSINGS.map((preset, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setMessage(preset)}
                      className="rounded-lg border border-[#d4a359]/20 bg-[#120d09]/90 px-2.5 py-1 text-[11px] text-[#d9ccb9] hover:border-[#d4a359]/50 hover:text-[#f5dfb7] text-left cursor-pointer"
                    >
                      {preset.slice(0, 34)}...
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {submitFeedback && (
              <div
                className={`rounded-xl border px-3.5 py-2.5 text-xs ${
                  submitFeedback.type === 'success'
                    ? 'border-emerald-500/35 bg-emerald-950/50 text-emerald-200'
                    : 'border-rose-500/35 bg-rose-950/50 text-rose-200'
                }`}
              >
                {submitFeedback.text}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bali-gold-gradient px-6 py-3.5 text-sm font-semibold text-[#1a120b] shadow-lg transition hover:brightness-110 disabled:opacity-60 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              {submitting ? 'Mengirim Ucapan...' : 'Kirim Ucapan & Konfirmasi'}
            </button>
          </form>

          {/* Wishes Feed */}
          <div className="lg:col-span-7 space-y-4">
            {/* Search & Filter */}
            <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between rounded-2xl border border-[#d4a359]/20 bg-[#1b140f]/85 p-3">
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { key: 'all', label: 'Semua' },
                    { key: 'hadir', label: 'Hadir' },
                    { key: 'ragu', label: 'Ragu' },
                    { key: 'tidak_hadir', label: 'Berhalangan' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setFilterStatus(tab.key)}
                    className={`rounded-xl px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                      filterStatus === tab.key
                        ? 'bg-[#d4a359] text-[#1a120b]'
                        : 'text-[#c2b5a3] hover:bg-white/5'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="relative flex-1 sm:max-w-[210px]">
                <Search className="w-3.5 h-3.5 text-[#8d7d69] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari nama atau doa..."
                  className="w-full rounded-xl border border-[#d4a359]/20 bg-[#120d09] pl-8 pr-3 py-1.5 text-xs text-[#f5efe6] placeholder:text-[#7a6b59] focus:border-[#d4a359] focus:outline-none"
                />
              </div>
            </div>

            {/* List */}
            <div className="space-y-3.5 max-h-[640px] overflow-y-auto pr-1">
              {filteredWishes.length === 0 ? (
                <div className="rounded-3xl border border-[#d4a359]/20 bg-[#1b140f]/75 p-10 text-center text-sm text-[#b5a590]">
                  Belum ada ucapan yang sesuai filter. Jadilah yang pertama mengirim doa restu!
                </div>
              ) : (
                filteredWishes.map((wish) => {
                  const meta = ATTENDANCE_META[wish.attendance];
                  const StatusIcon = meta.Icon;
                  const alreadyLiked = likedIds.has(wish.id);

                  return (
                    <article
                      key={wish.id}
                      className="rounded-2xl border border-[#d4a359]/20 bg-[#1b140f]/90 p-5 transition hover:border-[#d4a359]/40"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h4 className="font-serif text-xl font-semibold text-[#f8efe3]">
                              {wish.name}
                            </h4>
                            <span
                              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${meta.badgeClass}`}
                            >
                              <StatusIcon className="w-3 h-3" />
                              {meta.label}
                              {wish.attendance === 'hadir' && wish.guestsCount > 0
                                ? ` • ${wish.guestsCount} org`
                                : ''}
                            </span>
                          </div>
                          {wish.relation && (
                            <p className="text-xs text-[#b5a590] mt-0.5">{wish.relation}</p>
                          )}
                        </div>
                        <span className="text-[11px] text-[#8d7d69]">
                          {formatRelativeTime(wish.createdAtMs)}
                        </span>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-[#e6d8c3] whitespace-pre-line">
                        {wish.message}
                      </p>

                      <div className="mt-4 pt-3 border-t border-[#d4a359]/10 flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => handleBless(wish.id)}
                          disabled={alreadyLiked}
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs transition cursor-pointer ${
                            alreadyLiked
                              ? 'border-[#d4a359]/50 bg-[#d4a359]/15 text-[#f3d79e]'
                              : 'border-[#d4a359]/20 bg-[#120d09] text-[#c2b5a3] hover:border-[#d4a359]/45 hover:text-[#f0cf94]'
                          }`}
                        >
                          <Heart
                            className={`w-3.5 h-3.5 ${
                              alreadyLiked ? 'fill-[#d4a359] text-[#d4a359]' : ''
                            }`}
                          />
                          Rahayu / Aamiin
                          <span className="font-semibold tabular-nums">({wish.blessings})</span>
                        </button>
                      </div>
                    </article>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>

      <FirebaseSetupModal
        isOpen={isSetupOpen}
        onClose={() => setIsSetupOpen(false)}
        onConfigUpdated={() => setConfigVersion((v) => v + 1)}
      />
    </section>
  );
};

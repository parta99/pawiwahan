import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Database,
  Loader2,
  MessageCircleHeart,
  Reply,
  Send,
} from 'lucide-react';
import { isFirebaseConfigured } from '../firebase/config';
import {
  createComment,
  createReply,
  subscribeToComments,
  subscribeToReplies,
} from '../services/weddingService';
import {
  formatIndonesianTimestamp,
  getAvatarTone,
  getInitials,
} from '../utils/formatTime';

const ATTENDANCE_META = {
  hadir: {
    label: 'Hadir',
    badgeClass: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20',
  },
  berhalangan: {
    label: 'Berhalangan',
    badgeClass: 'bg-rose-50 text-rose-700 ring-1 ring-rose-600/20',
  },
  ragu: {
    label: 'Ragu-ragu',
    badgeClass: 'bg-amber-50 text-amber-700 ring-1 ring-amber-600/20',
  },
};

export default function CommentsSection({ defaultGuestName = '' }) {
  const [comments, setComments] = useState([]);
  const [replies, setReplies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [firebaseError, setFirebaseError] = useState('');

  // Form ucapan utama
  const [name, setName] = useState(defaultGuestName);
  const [attendance, setAttendance] = useState('hadir');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formFeedback, setFormFeedback] = useState({ type: '', text: '' });

  // Filter & pagination
  const [filterStatus, setFilterStatus] = useState('semua');
  const [visibleCount, setVisibleCount] = useState(8);

  // State balasan inline
  const [activeReplyCommentId, setActiveReplyCommentId] = useState(null);
  const [replyName, setReplyName] = useState(defaultGuestName);
  const [replyText, setReplyText] = useState('');
  const [replySubmitting, setReplySubmitting] = useState(false);
  const [expandedReplies, setExpandedReplies] = useState({});

  useEffect(() => {
    if (defaultGuestName) {
      setName((prev) => prev || defaultGuestName);
      setReplyName((prev) => prev || defaultGuestName);
    }
  }, [defaultGuestName]);

  useEffect(() => {
    const unsubComments = subscribeToComments(
      (items) => {
        setComments(items);
        setLoading(false);
        setFirebaseError('');
      },
      (errText) => {
        setFirebaseError(errText);
        setLoading(false);
      }
    );

    const unsubReplies = subscribeToReplies(
      (items) => setReplies(items),
      (errText) => setFirebaseError((prev) => prev || errText)
    );

    return () => {
      unsubComments();
      unsubReplies();
    };
  }, []);

  const repliesByCommentId = useMemo(() => {
    const map = {};
    for (const r of replies) {
      if (!map[r.commentId]) map[r.commentId] = [];
      map[r.commentId].push(r);
    }
    return map;
  }, [replies]);

  const counts = useMemo(() => {
    return comments.reduce(
      (acc, c) => {
        acc.total += 1;
        if (c.attendance === 'hadir') acc.hadir += 1;
        else if (c.attendance === 'berhalangan') acc.berhalangan += 1;
        else acc.ragu += 1;
        return acc;
      },
      { total: 0, hadir: 0, berhalangan: 0, ragu: 0 }
    );
  }, [comments]);

  const filteredComments = useMemo(() => {
    if (filterStatus === 'semua') return comments;
    return comments.filter((c) => c.attendance === filterStatus);
  }, [comments, filterStatus]);

  const visibleComments = filteredComments.slice(0, visibleCount);

  const handleSubmitComment = async (e) => {
    e.preventDefault();
    setFormFeedback({ type: '', text: '' });
    setSubmitting(true);
    try {
      await createComment({ name, attendance, message });
      setMessage('');
      setFormFeedback({
        type: 'success',
        text: 'Ucapan & doa Anda berhasil dikirim. Terima kasih!',
      });
    } catch (err) {
      setFormFeedback({
        type: 'error',
        text: err.message || 'Gagal mengirim ucapan.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmitReply = async (e, commentId) => {
    e.preventDefault();
    if (!replyName.trim() || !replyText.trim()) return;
    setReplySubmitting(true);
    try {
      await createReply({
        commentId,
        name: replyName,
        message: replyText,
      });
      setReplyText('');
      setActiveReplyCommentId(null);
      setExpandedReplies((prev) => ({ ...prev, [commentId]: true }));
    } catch (err) {
      setFirebaseError(err.message || 'Gagal mengirim balasan.');
    } finally {
      setReplySubmitting(false);
    }
  };

  const toggleReplies = (commentId) => {
    setExpandedReplies((prev) => ({
      ...prev,
      [commentId]: !prev[commentId],
    }));
  };

  return (
    <section
      id="ucapan"
      className="mx-auto max-w-3xl px-5 py-12 sm:px-8 sm:py-16"
    >
      <div className="text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#5639af]/10 text-[#5639af]">
          <MessageCircleHeart className="h-6 w-6" />
        </div>
        <h2 className="font-serif-editorial mt-3 text-3xl font-semibold text-slate-900 sm:text-4xl">
          Do&apos;a dan Ucapan
        </h2>
        <p className="mx-auto mt-2 max-w-lg text-sm text-slate-600">
          Tuliskan ucapan selamat dan doa terbaik untuk kedua mempelai tanpa perlu login.
        </p>

        {/* Firebase Status Pill */}
        <div className="mt-4 flex justify-center">
          {isFirebaseConfigured ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-medium text-emerald-700 ring-1 ring-emerald-600/20">
              <Database className="h-3.5 w-3.5" />
              <span>Terhubung Real-time ke Cloud Firestore</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3.5 py-1 text-xs font-medium text-amber-800 ring-1 ring-amber-600/25">
              <AlertTriangle className="h-3.5 w-3.5 text-amber-600" />
              <span>
                Mode Preview Lokal — Isi konfigurasi Firebase Anda di{' '}
                <code className="font-mono font-semibold">src/firebase/config.js</code> atau{' '}
                <code className="font-mono font-semibold">.env</code>
              </span>
            </span>
          )}
        </div>
      </div>

      {/* Form Kirim Ucapan */}
      <form
        onSubmit={handleSubmitComment}
        className="mt-8 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-7"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="comment-name"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
            >
              Nama Anda
            </label>
            <input
              id="comment-name"
              type="text"
              required
              minLength={2}
              maxLength={80}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nama lengkap / keluarga"
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm text-slate-900 transition focus:border-[#5639af] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#5639af]/20"
            />
          </div>

          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
              Kehadiran
            </span>
            <div className="mt-1.5 grid grid-cols-3 gap-2">
              {Object.entries(ATTENDANCE_META).map(([key, meta]) => {
                const selected = attendance === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setAttendance(key)}
                    className={`rounded-xl px-2 py-2.5 text-xs font-semibold transition ${
                      selected
                        ? 'bg-[#5639af] text-white shadow-xs'
                        : 'border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {meta.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-4">
          <div className="flex items-center justify-between">
            <label
              htmlFor="comment-message"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
            >
              Ucapan &amp; Do&apos;a
            </label>
            <span className="text-[11px] text-slate-400">{message.length}/600</span>
          </div>
          <textarea
            id="comment-message"
            rows={4}
            required
            minLength={2}
            maxLength={600}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tulis ucapan dan doa terbaik Anda di sini..."
            className="mt-1.5 w-full resize-y rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 transition focus:border-[#5639af] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#5639af]/20"
          />
        </div>

        {formFeedback.text && (
          <div
            className={`mt-3 flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-medium ${
              formFeedback.type === 'success'
                ? 'border border-emerald-200 bg-emerald-50 text-emerald-800'
                : 'border border-rose-200 bg-rose-50 text-rose-700'
            }`}
          >
            {formFeedback.type === 'success' && (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
            )}
            <span>{formFeedback.text}</span>
          </div>
        )}

        {firebaseError && (
          <div className="mt-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-700">
            {firebaseError}
          </div>
        )}

        <div className="mt-4 flex justify-end">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-6 py-2.5 text-sm font-semibold text-gray-100 shadow-sm transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Mengirim...</span>
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                <span>Kirim Ucapan</span>
              </>
            )}
          </button>
        </div>
      </form>

      {/* Filter Pills */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-semibold text-slate-800">
          {counts.total} Ucapan Masuk
        </p>
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'semua', label: `Semua (${counts.total})` },
            { id: 'hadir', label: `Hadir (${counts.hadir})` },
            { id: 'ragu', label: `Ragu (${counts.ragu})` },
            { id: 'berhalangan', label: `Berhalangan (${counts.berhalangan})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setFilterStatus(tab.id);
                setVisibleCount(8);
              }}
              className={`rounded-full px-3.5 py-1 text-xs font-medium transition ${
                filterStatus === tab.id
                  ? 'bg-[#5639af] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Daftar Komentar */}
      <div className="mt-5 space-y-4">
        {loading ? (
          <div className="flex items-center justify-center gap-2 py-10 text-sm text-slate-500">
            <Loader2 className="h-5 w-5 animate-spin text-[#5639af]" />
            <span>Memuat ucapan dari Firebase...</span>
          </div>
        ) : visibleComments.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-200 bg-slate-50/50 py-10 text-center text-sm text-slate-500">
            Belum ada ucapan pada kategori ini. Jadilah yang pertama mendoakan!
          </div>
        ) : (
          <ul className="space-y-4">
            {visibleComments.map((comment) => {
              const badge = ATTENDANCE_META[comment.attendance] || ATTENDANCE_META.hadir;
              const commentReplies = repliesByCommentId[comment.id] || [];
              const isExpanded = Boolean(expandedReplies[comment.id]);
              const isReplying = activeReplyCommentId === comment.id;

              return (
                <li
                  key={comment.id}
                  className="animate-fade-slide-up rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition hover:border-slate-300"
                >
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold shadow-xs ${getAvatarTone(
                        comment.name
                      )}`}
                    >
                      {getInitials(comment.name)}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold text-slate-900">{comment.name}</span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${badge.badgeClass}`}
                        >
                          {badge.label}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-slate-400">
                        {formatIndonesianTimestamp(comment.createdAtMs)}
                      </p>

                      <p className="mt-2.5 whitespace-pre-line text-sm leading-relaxed text-slate-700">
                        {comment.message}
                      </p>

                      {/* Action Bar */}
                      <div className="mt-3 flex flex-wrap items-center gap-4 text-xs font-semibold">
                        <button
                          type="button"
                          onClick={() =>
                            setActiveReplyCommentId(isReplying ? null : comment.id)
                          }
                          className="inline-flex items-center gap-1 text-[#5639af] hover:underline"
                        >
                          <Reply className="h-3.5 w-3.5" />
                          <span>{isReplying ? 'Batal' : 'Balas'}</span>
                        </button>

                        {commentReplies.length > 0 && (
                          <button
                            type="button"
                            onClick={() => toggleReplies(comment.id)}
                            className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-800"
                          >
                            {isExpanded ? (
                              <>
                                <ChevronUp className="h-3.5 w-3.5" />
                                <span>Sembunyikan balasan</span>
                              </>
                            ) : (
                              <>
                                <ChevronDown className="h-3.5 w-3.5" />
                                <span>Lihat balasan ({commentReplies.length})</span>
                              </>
                            )}
                          </button>
                        )}
                      </div>

                      {/* Inline Reply Form */}
                      {isReplying && (
                        <form
                          onSubmit={(e) => handleSubmitReply(e, comment.id)}
                          className="mt-3 rounded-2xl border border-slate-200 bg-slate-50 p-3.5"
                        >
                          <input
                            type="text"
                            required
                            minLength={2}
                            maxLength={80}
                            value={replyName}
                            onChange={(e) => setReplyName(e.target.value)}
                            placeholder="Nama Anda"
                            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-900 focus:border-[#5639af] focus:outline-none"
                          />
                          <textarea
                            rows={2}
                            required
                            minLength={2}
                            maxLength={400}
                            value={replyText}
                            onChange={(e) => setReplyText(e.target.value)}
                            placeholder={`Tulis balasan untuk ${comment.name}...`}
                            className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 focus:border-[#5639af] focus:outline-none"
                          />
                          <div className="mt-2 flex justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => setActiveReplyCommentId(null)}
                              className="rounded-lg px-3 py-1 text-xs font-medium text-slate-500 hover:bg-slate-200"
                            >
                              Batal
                            </button>
                            <button
                              type="submit"
                              disabled={replySubmitting}
                              className="inline-flex items-center gap-1 rounded-lg bg-[#5639af] px-3.5 py-1 text-xs font-semibold text-white transition hover:bg-[#472d96] disabled:opacity-60"
                            >
                              {replySubmitting ? 'Mengirim...' : 'Kirim Balasan'}
                            </button>
                          </div>
                        </form>
                      )}

                      {/* Nested Replies List (indented like reference) */}
                      {isExpanded && commentReplies.length > 0 && (
                        <ul className="mt-4 space-y-3 border-l-2 border-[#5639af]/20 pl-4 sm:pl-6">
                          {commentReplies.map((reply) => (
                            <li
                              key={reply.id}
                              className="rounded-xl bg-slate-50/90 p-3.5"
                            >
                              <div className="flex items-start gap-2.5">
                                <div
                                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${getAvatarTone(
                                    reply.name
                                  )}`}
                                >
                                  {getInitials(reply.name)}
                                </div>
                                <div className="min-w-0 flex-1">
                                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                                    <span className="text-xs font-semibold text-slate-900">
                                      {reply.name}
                                    </span>
                                    <span className="text-[11px] text-slate-400">
                                      {formatIndonesianTimestamp(reply.createdAtMs)}
                                    </span>
                                  </div>
                                  <p className="mt-1 whitespace-pre-line text-xs leading-relaxed text-slate-700">
                                    {reply.message}
                                  </p>
                                </div>
                              </div>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        {filteredComments.length > visibleCount && (
          <div className="pt-2 text-center">
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => prev + 8)}
              className="rounded-full border border-slate-300 bg-white px-6 py-2 text-xs font-semibold text-slate-700 shadow-xs transition hover:border-[#5639af] hover:text-[#5639af]"
            >
              Muat lebih banyak ucapan ({filteredComments.length - visibleCount} lagi)
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

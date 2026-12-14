import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Loader2, Send, Users } from 'lucide-react';
import { submitRsvp, subscribeToRsvps } from '../services/weddingService';

export default function RsvpSection({ defaultGuestName = '' }) {
  const [name, setName] = useState(defaultGuestName);
  const [guestCount, setGuestCount] = useState(1);
  const [status, setStatus] = useState('hadir');
  const [note, setNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [rsvps, setRsvps] = useState([]);

  useEffect(() => {
    if (defaultGuestName && !name) {
      setName(defaultGuestName);
    }
  }, [defaultGuestName, name]);

  useEffect(() => {
    const unsub = subscribeToRsvps(
      (items) => setRsvps(items),
      () => {
        // Error ditangani pada panel ucapan agar tidak menumpuk alert
      }
    );
    return () => unsub();
  }, []);

  const stats = useMemo(() => {
    return rsvps.reduce(
      (acc, item) => {
        if (item.status === 'hadir') {
          acc.hadir += 1;
          acc.totalGuests += Number(item.guestCount) || 1;
        } else if (item.status === 'berhalangan') {
          acc.berhalangan += 1;
        } else {
          acc.ragu += 1;
        }
        return acc;
      },
      { hadir: 0, berhalangan: 0, ragu: 0, totalGuests: 0 }
    );
  }, [rsvps]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    setSubmitting(true);
    try {
      await submitRsvp({ name, guestCount, status, note });
      setSuccessMsg(
        `Terima kasih ${name.trim()}! Konfirmasi kehadiran Anda telah tersimpan.`
      );
      setNote('');
    } catch (err) {
      setErrorMsg(err.message || 'Gagal menyimpan konfirmasi kehadiran.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="rsvp" className="w-full bg-slate-100 py-14 sm:py-16">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5639af]">
            RSVP
          </p>
          <h2 className="font-serif-editorial mt-2 text-3xl font-semibold text-slate-900 sm:text-4xl">
            Konfirmasi Kehadiran
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-sm text-slate-600">
            Mohon kesediaan Bapak/Ibu/Saudara/i untuk mengisi formulir konfirmasi kehadiran di bawah
            ini demi kenyamanan acara.
          </p>
        </div>

        {/* Live RSVP Summary */}
        <div className="mt-7 grid grid-cols-3 gap-3 text-center">
          <div className="rounded-2xl bg-white p-3.5 shadow-xs ring-1 ring-slate-200/70">
            <p className="text-xl font-bold text-emerald-600">{stats.hadir}</p>
            <p className="text-[11px] font-medium text-slate-500">
              Hadir ({stats.totalGuests} Tamu)
            </p>
          </div>
          <div className="rounded-2xl bg-white p-3.5 shadow-xs ring-1 ring-slate-200/70">
            <p className="text-xl font-bold text-amber-600">{stats.ragu}</p>
            <p className="text-[11px] font-medium text-slate-500">Masih Ragu</p>
          </div>
          <div className="rounded-2xl bg-white p-3.5 shadow-xs ring-1 ring-slate-200/70">
            <p className="text-xl font-bold text-rose-600">{stats.berhalangan}</p>
            <p className="text-[11px] font-medium text-slate-500">Berhalangan</p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-6 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200/80 sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="rsvp-name"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
              >
                Nama Lengkap
              </label>
              <input
                id="rsvp-name"
                type="text"
                required
                minLength={2}
                maxLength={80}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Contoh: Budi Santoso"
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm text-slate-900 transition focus:border-[#5639af] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#5639af]/20"
              />
            </div>

            <div>
              <label
                htmlFor="rsvp-guests"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
              >
                Jumlah Tamu
              </label>
              <div className="relative mt-1.5">
                <Users className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="rsvp-guests"
                  type="number"
                  required
                  min={1}
                  max={10}
                  value={guestCount}
                  onChange={(e) => setGuestCount(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pr-4 pl-10 text-sm text-slate-900 transition focus:border-[#5639af] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#5639af]/20"
                />
              </div>
            </div>
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="rsvp-status"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
              >
                Status Kehadiran
              </label>
              <select
                id="rsvp-status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm text-slate-900 transition focus:border-[#5639af] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#5639af]/20"
              >
                <option value="hadir">Hadir</option>
                <option value="berhalangan">Berhalangan</option>
                <option value="ragu">Ragu-ragu</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="rsvp-note"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
              >
                Catatan (Opsional)
              </label>
              <input
                id="rsvp-note"
                type="text"
                maxLength={140}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Misal: Hadir saat sesi resepsi"
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm text-slate-900 transition focus:border-[#5639af] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#5639af]/20"
              />
            </div>
          </div>

          {errorMsg && (
            <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-700">
              {errorMsg}
            </div>
          )}

          {successMsg && (
            <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-medium text-emerald-800">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
              <span>{successMsg}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-3 text-sm font-semibold text-gray-100 shadow-sm transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Mengirim...</span>
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                <span>Kirim Konfirmasi</span>
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  );
}

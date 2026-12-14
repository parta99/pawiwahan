import { useEffect, useState } from 'react';
import { Check, Copy, Gift, Smile, X } from 'lucide-react';

export default function GiftSection({ gifts }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [copiedId, setCopiedId] = useState('');

  useEffect(() => {
    if (!modalOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen]);

  const handleCopy = async (id, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(''), 2000);
    } catch {
      setCopiedId('');
    }
  };

  return (
    <section
      id="gifts"
      className="mx-auto max-w-4xl px-5 py-12 text-center sm:px-8 sm:py-16"
    >
      <div className="rounded-3xl border border-fuchsia-100 bg-linear-to-b from-white to-fuchsia-50/40 px-6 py-10 shadow-sm sm:px-10">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-fuchsia-100 text-fuchsia-800">
          <Gift className="h-6 w-6" />
        </div>
        <h2 className="font-serif-editorial mt-4 text-3xl font-semibold text-slate-900 sm:text-4xl">
          Wedding Gift
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-600">
          {gifts.intro}
        </p>

        <div className="mt-4 flex items-center justify-center gap-1.5 text-sm font-medium text-slate-600">
          <Smile className="h-5 w-5 text-amber-500" />
          <span>Terima kasih atas tanda kasih Anda</span>
        </div>

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-fuchsia-800 px-8 py-3 text-sm font-semibold text-white shadow-md shadow-fuchsia-900/20 ring-2 ring-slate-800/10 transition hover:bg-fuchsia-900 focus:outline-none focus:ring-4 focus:ring-fuchsia-300"
        >
          <Gift className="h-4 w-4" />
          <span>Gift / Amplop Digital</span>
        </button>
      </div>

      {/* Gift Modal Popup */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          onClick={() => setModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="gift-modal-title"
        >
          <div
            className="animate-fade-slide-up relative w-full max-w-md rounded-3xl bg-white p-6 text-left shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              aria-label="Tutup popup hadiah"
              className="absolute top-4 right-4 rounded-full p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-5 w-5" />
            </button>

            <h3
              id="gift-modal-title"
              className="font-serif-editorial text-2xl font-bold text-slate-900"
            >
              Amplop Digital &amp; Kado
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Ketuk tombol salin untuk menyalin nomor rekening dengan cepat.
            </p>

            <div className="mt-5 space-y-3.5">
              {gifts.accounts.map((acc) => (
                <div
                  key={acc.id}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#5639af]">
                      {acc.bankName}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(acc.id, acc.accountNumber)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-700 shadow-xs ring-1 ring-slate-200 transition hover:bg-[#5639af] hover:text-white"
                    >
                      {copiedId === acc.id ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-500" />
                          <span>Tersalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Salin</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="mt-2 font-mono text-lg font-bold tracking-wide text-slate-900">
                    {acc.accountNumber}
                  </p>
                  <p className="text-xs text-slate-600">a.n. {acc.accountHolder}</p>
                </div>
              ))}

              {gifts.shippingAddress && (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-700">
                      Alamat Kirim Kado
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy('address', gifts.shippingAddress)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#5639af] hover:underline"
                    >
                      {copiedId === 'address' ? 'Tersalin!' : 'Salin alamat'}
                    </button>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {gifts.shippingAddress}
                  </p>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="mt-6 w-full rounded-xl bg-slate-900 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

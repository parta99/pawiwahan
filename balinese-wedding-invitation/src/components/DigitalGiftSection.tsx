import React, { useState } from 'react';
import { Check, Copy, Gift, Package } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { CandiBentarDivider } from './BaliOrnaments';

export const DigitalGiftSection: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text.replace(/\s+/g, ''));
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <section
      id="hadiah"
      className="py-20 px-4 bg-gradient-to-b from-[#15100c] via-[#1b140f] to-[#15100c]"
    >
      <div className="max-w-3xl mx-auto text-center">
        <p className="text-xs uppercase tracking-[0.28em] text-[#d4a359]">
          Tanda Kasih
        </p>
        <h2 className="mt-2 font-serif text-4xl font-semibold text-[#f8efe3]">
          Amplop Digital &amp; Kado
        </h2>
        <CandiBentarDivider />
        <p className="text-sm text-[#c2b5a3] max-w-xl mx-auto leading-relaxed">
          Doa restu dan kehadiran Anda merupakan karunia terindah bagi kami. Namun apabila
          Bapak/Ibu/Saudara/i hendak mengirimkan tanda kasih, dapat disalurkan melalui kanal berikut:
        </p>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#d4a359]/50 bg-[#251b14] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#f0cf94] transition hover:bg-[#32241a] cursor-pointer"
        >
          <Gift className="w-4 h-4" />
          {open ? 'Sembunyikan Detail Tanda Kasih' : 'Tampilkan Rekening & Alamat'}
        </button>

        {open && (
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5 text-left animate-fade-up">
            {WEDDING_DATA.gifts.map((item) => (
              <div
                key={item.bank}
                className="bali-card-surface rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#d4a359] font-semibold">
                    {item.bank}
                  </p>
                  <p className="mt-3 font-serif text-2xl font-semibold tracking-wider text-[#f8efe3]">
                    {item.accountNumber}
                  </p>
                  <p className="mt-1 text-xs text-[#c2b5a3]">a.n. {item.accountHolder}</p>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(item.accountNumber, item.bank)}
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl border border-[#d4a359]/30 bg-[#15100c]/80 px-4 py-2 text-xs font-medium text-[#f0cf94] hover:border-[#d4a359] cursor-pointer"
                >
                  {copiedKey === item.bank ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      Tersalin
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Salin Nomor Rekening
                    </>
                  )}
                </button>
              </div>
            ))}

            <div className="sm:col-span-2 bali-card-surface rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <Package className="w-5 h-5 text-[#d4a359] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#d4a359] font-semibold">
                    Alamat Pengiriman Kado
                  </p>
                  <p className="mt-1 text-sm text-[#e9dcc9]">
                    {WEDDING_DATA.giftShippingAddress}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(WEDDING_DATA.giftShippingAddress, 'address')}
                className="shrink-0 inline-flex items-center justify-center gap-2 rounded-xl border border-[#d4a359]/30 bg-[#15100c]/80 px-4 py-2 text-xs font-medium text-[#f0cf94] hover:border-[#d4a359] cursor-pointer"
              >
                {copiedKey === 'address' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    Alamat Tersalin
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Salin Alamat
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

import { Heart, MailOpen } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { weddingData } from '../config/weddingData';

export default function CoverPage({ onOpenInvitation }) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const guestName = searchParams.get('to')?.trim() || '';

  const handleOpen = () => {
    if (onOpenInvitation) {
      onOpenInvitation();
    }
    const nextUrl = guestName
      ? `/landingpage?to=${encodeURIComponent(guestName)}`
      : '/landingpage';
    navigate(nextUrl);
  };

  return (
    <main className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#2b1f38] px-4 py-10">
      {/* Blurred Romantic Backdrop */}
      <img
        src={weddingData.coverImage}
        alt={weddingData.couple.shortTitle}
        className="absolute inset-0 h-full w-full scale-105 object-cover blur-[3px]"
      />
      <div className="absolute inset-0 bg-linear-to-b from-[#f18080]/55 via-[#5639af]/45 to-[#201934]/85" />

      {/* Cover Invitation Card (Asymmetric 28px 0 border-radius matching reference) */}
      <section className="animate-fade-slide-up relative z-10 w-full max-w-md rounded-tl-4xl rounded-br-4xl border border-white/15 bg-[#35374b]/90 px-7 py-10 text-center text-[#f3f8ff] shadow-2xl backdrop-blur-md sm:px-10 sm:py-12">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-rose-200">
          {weddingData.coverSubtitle}
        </p>

        <h1 className="font-sacramento mt-3 flex flex-wrap items-center justify-center gap-2 text-5xl font-normal text-white sm:text-6xl">
          <span>{weddingData.couple.groom.nickName}</span>
          <Heart className="h-6 w-6 fill-[#be185d] text-[#be185d]" />
          <span>{weddingData.couple.bride.nickName}</span>
        </h1>

        <p className="mt-2 text-sm font-medium tracking-wider text-rose-100/90">
          {weddingData.couple.weddingDateDisplay}
        </p>

        <div className="mx-auto my-6 h-px w-24 bg-white/20" />

        <div className="rounded-2xl bg-white/10 px-4 py-4">
          <p className="text-xs uppercase tracking-widest text-slate-300">
            Kepada Yth.
          </p>
          <p className="mt-1 text-lg font-semibold text-white">
            {guestName || 'Bapak/Ibu/Saudara/i'}
          </p>
          <p className="mt-1 text-xs text-slate-300">
            Tanpa mengurangi rasa hormat, kami mengundang Anda untuk menghadiri acara pernikahan
            kami.
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpen}
          className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-[#ffb6c1] px-8 py-3 text-sm font-bold text-[#35374b] shadow-lg transition hover:bg-[#be185d] hover:text-white focus:outline-none focus:ring-4 focus:ring-rose-300/50"
        >
          <MailOpen className="h-4 w-4" />
          <span>Buka Undangan</span>
        </button>
      </section>
    </main>
  );
}

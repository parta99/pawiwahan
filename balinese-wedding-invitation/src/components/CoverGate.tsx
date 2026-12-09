import React from 'react';
import { MailOpen, MapPin, CalendarHeart } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { publicAssetUrl } from '../utils/assetUrl';
import { CandiBentarDivider, CornerPatra, FrangipaniBlossom } from './BaliOrnaments';

interface CoverGateProps {
  guestName: string;
  onOpen: () => void;
}

export const CoverGate: React.FC<CoverGateProps> = ({ guestName, onOpen }) => {
  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden px-4 py-12">
      {/* Background image */}
      <img
        src={publicAssetUrl('images/hero-bali-gate.jpg')}
        alt="Gerbang Candi Bentar Bali saat senja keemasan"
        className="absolute inset-0 h-full w-full object-cover object-center scale-105"
      />

      {/* Layered atmospheric scrims for high contrast readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#15100c]/80 via-[#15100c]/55 to-[#15100c]/95" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#15100c_95%)]" />

      {/* Center invitation frame */}
      <div className="relative z-10 w-full max-w-xl rounded-3xl border border-[#d4a359]/35 bg-[#1a130e]/75 backdrop-blur-md p-8 sm:p-12 text-center shadow-[0_30px_80px_rgba(0,0,0,0.75)] animate-fade-up">
        <CornerPatra className="absolute top-3 left-3 w-10 h-10 text-[#d4a359]" />
        <CornerPatra className="absolute top-3 right-3 w-10 h-10 text-[#d4a359] rotate-90" />
        <CornerPatra className="absolute bottom-3 left-3 w-10 h-10 text-[#d4a359] -rotate-90" />
        <CornerPatra className="absolute bottom-3 right-3 w-10 h-10 text-[#d4a359] rotate-180" />

        <div className="flex justify-center mb-3">
          <FrangipaniBlossom className="w-10 h-10 animate-float-slow" />
        </div>

        <p className="text-xs sm:text-sm uppercase tracking-[0.3em] text-[#e5be7d] font-medium">
          Undangan Pawiwahan
        </p>

        <p className="mt-2 font-serif italic text-lg text-[#f0cf94]">
          Om Swastyastu
        </p>

        <h1 className="mt-4 font-serif text-4xl sm:text-6xl font-semibold tracking-wide text-[#f8efe3]">
          {WEDDING_DATA.couple.shortTitle}
        </h1>

        <CandiBentarDivider />

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 text-xs sm:text-sm text-[#e6d8c3]">
          <span className="inline-flex items-center gap-1.5">
            <CalendarHeart className="w-4 h-4 text-[#d4a359]" />
            {WEDDING_DATA.couple.displayDate}
          </span>
          <span className="hidden sm:inline text-[#d4a359]/60">•</span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-[#d4a359]" />
            Ubud, Gianyar, Bali
          </span>
        </div>

        {/* Personalized Guest Card */}
        <div className="mt-8 rounded-2xl border border-[#d4a359]/25 bg-[#120d09]/70 px-6 py-5">
          <p className="text-xs uppercase tracking-[0.2em] text-[#c2b5a3]">
            Kepada Yth. Bapak/Ibu/Saudara/i
          </p>
          <p className="mt-2 font-serif text-2xl sm:text-3xl font-medium text-[#f5dfb7]">
            {guestName}
          </p>
          <p className="mt-2 text-xs text-[#a89984]">
            Tanpa mengurangi rasa hormat, kami mengundang Anda untuk hadir serta memberikan doa restu.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpen}
          className="mt-8 inline-flex items-center justify-center gap-2.5 rounded-full bali-gold-gradient px-8 py-3.5 text-sm font-semibold text-[#1a120b] shadow-[0_10px_30px_rgba(212,163,89,0.35)] transition hover:scale-[1.03] hover:shadow-[0_14px_36px_rgba(212,163,89,0.5)] active:scale-[0.99] cursor-pointer"
        >
          <MailOpen className="w-4 h-4" />
          Buka Undangan
        </button>
      </div>
    </section>
  );
};

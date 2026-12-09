import React from 'react';
import { MapPin } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { publicAssetUrl } from '../utils/assetUrl';
import { CandiBentarDivider, CornerPatra, FrangipaniBlossom } from './BaliOrnaments';

export const CoupleSection: React.FC = () => {
  const { mantra, couple } = WEDDING_DATA;

  return (
    <section id="mempelai" className="relative py-20 sm:py-28 px-4 bg-bali-pattern">
      <div className="max-w-5xl mx-auto">
        {/* Mantra Pembuka */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="flex justify-center mb-3">
            <FrangipaniBlossom className="w-8 h-8" />
          </div>
          <p className="font-serif italic text-2xl sm:text-3xl text-[#f0cf94]">
            Om Swastyastu
          </p>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#d9ccb9]">
            Atas Asung Kertha Wara Nugraha Ida Sang Hyang Widhi Wasa / Tuhan Yang Maha Esa,
            kami bermaksud menyelenggarakan upacara Manusa Yadnya Pawiwahan putra-putri kami:
          </p>

          <blockquote className="mt-8 rounded-2xl border border-[#d4a359]/20 bg-[#1d1510]/80 px-6 py-6 sm:px-10">
            <p className="font-serif italic text-lg sm:text-xl text-[#f5dfb7] leading-relaxed">
              &ldquo;{mantra.sanskrit}&rdquo;
            </p>
            <p className="mt-3 text-xs sm:text-sm text-[#c2b5a3] leading-relaxed">
              {mantra.translation}
            </p>
            <footer className="mt-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#d4a359]">
              — {mantra.source} —
            </footer>
          </blockquote>
        </div>

        <CandiBentarDivider className="my-12" />

        {/* Asymmetric Dual Profile Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {/* Groom */}
          <article className="relative bali-card-surface rounded-3xl overflow-hidden flex flex-col">
            <CornerPatra className="absolute top-3 left-3 w-8 h-8 text-[#d4a359] z-10" />
            <div className="relative h-64 sm:h-72 overflow-hidden">
              <img
                src={publicAssetUrl('images/bali-gebyok-ceremony.jpg')}
                alt="Nuansa ukiran Gebyok Bali untuk mempelai pria"
                className="w-full h-full object-cover object-center transition duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#19120d] via-[#19120d]/25 to-transparent" />
              <span className="absolute bottom-4 left-6 rounded-full border border-[#d4a359]/40 bg-[#19120d]/80 px-3.5 py-1 text-[11px] uppercase tracking-[0.2em] text-[#f0cf94]">
                Mempelai Pria
              </span>
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between text-center sm:text-left">
              <div>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#f8efe3]">
                  {couple.groom.fullName}
                </h2>
                <p className="mt-3 text-xs uppercase tracking-[0.18em] text-[#d4a359]">
                  {couple.groom.childOrder}
                </p>
                <p className="mt-1 text-sm sm:text-base font-medium text-[#e9dcc9]">
                  {couple.groom.parents}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#d4a359]/15 flex items-center justify-center sm:justify-between gap-2 text-xs text-[#b5a590]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#d4a359]" />
                  {couple.groom.origin}
                </span>
              </div>
            </div>
          </article>

          {/* Bride */}
          <article className="relative bali-card-surface rounded-3xl overflow-hidden flex flex-col">
            <CornerPatra className="absolute top-3 right-3 w-8 h-8 text-[#d4a359] rotate-90 z-10" />
            <div className="relative h-64 sm:h-72 overflow-hidden">
              <img
                src={publicAssetUrl('images/bali-songket-jepun.jpg')}
                alt="Songket Bali dan bunga jepun untuk mempelai wanita"
                className="w-full h-full object-cover object-center transition duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#19120d] via-[#19120d]/25 to-transparent" />
              <span className="absolute bottom-4 left-6 rounded-full border border-[#d4a359]/40 bg-[#19120d]/80 px-3.5 py-1 text-[11px] uppercase tracking-[0.2em] text-[#f0cf94]">
                Mempelai Wanita
              </span>
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between text-center sm:text-left">
              <div>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#f8efe3]">
                  {couple.bride.fullName}
                </h2>
                <p className="mt-3 text-xs uppercase tracking-[0.18em] text-[#d4a359]">
                  {couple.bride.childOrder}
                </p>
                <p className="mt-1 text-sm sm:text-base font-medium text-[#e9dcc9]">
                  {couple.bride.parents}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#d4a359]/15 flex items-center justify-center sm:justify-between gap-2 text-xs text-[#b5a590]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#d4a359]" />
                  {couple.bride.origin}
                </span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

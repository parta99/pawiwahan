import React, { useState } from 'react';
import { X, ZoomIn } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { CandiBentarDivider } from './BaliOrnaments';

export const StoryGallerySection: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  return (
    <section id="kisah" className="py-20 sm:py-28 px-4 bg-bali-pattern">
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs uppercase tracking-[0.28em] text-[#d4a359]">
            Perjalanan &amp; Galeri
          </p>
          <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold text-[#f8efe3]">
            Kisah Kasih &amp; Nuansa Bali
          </h2>
          <CandiBentarDivider />
        </div>

        {/* Timeline */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {WEDDING_DATA.stories.map((story) => (
            <div
              key={story.year}
              className="rounded-2xl border border-[#d4a359]/20 bg-[#1b140f]/85 p-6 transition hover:border-[#d4a359]/50"
            >
              <span className="font-serif text-3xl font-semibold text-[#d4a359]">
                {story.year}
              </span>
              <h3 className="mt-2 font-serif text-xl font-semibold text-[#f8efe3]">
                {story.title}
              </h3>
              <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#c2b5a3]">
                {story.description}
              </p>
            </div>
          ))}
        </div>

        {/* Photo Gallery */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {WEDDING_DATA.gallery.map((photo, idx) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className="group relative overflow-hidden rounded-3xl border border-[#d4a359]/25 bg-[#1b140f] text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#d4a359]"
            >
              <div className="aspect-[4/3] md:aspect-[4/5] overflow-hidden">
                <img
                  src={photo.src}
                  alt={photo.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#120d09] via-[#120d09]/25 to-transparent" />
              <div className="absolute top-4 right-4 rounded-full bg-[#15100c]/70 p-2 text-[#f0cf94] opacity-0 transition group-hover:opacity-100">
                <ZoomIn className="w-4 h-4" />
              </div>
              <div className="absolute bottom-0 inset-x-0 p-5">
                <h3 className="font-serif text-xl font-semibold text-[#f8efe3]">
                  {photo.title}
                </h3>
                <p className="mt-1 text-xs text-[#d6c8b4] line-clamp-2">
                  {photo.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedIdx !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
          onClick={() => setSelectedIdx(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative max-w-3xl w-full rounded-3xl overflow-hidden border border-[#d4a359]/40 bg-[#1a130e] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedIdx(null)}
              aria-label="Tutup pratinjau foto"
              className="absolute top-4 right-4 z-10 rounded-full bg-black/60 p-2 text-[#f5efe6] hover:bg-black/85 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={WEDDING_DATA.gallery[selectedIdx].src}
              alt={WEDDING_DATA.gallery[selectedIdx].title}
              className="w-full max-h-[75vh] object-contain bg-[#120d09]"
            />
            <div className="p-5 sm:p-6">
              <h3 className="font-serif text-2xl font-semibold text-[#f5dfb7]">
                {WEDDING_DATA.gallery[selectedIdx].title}
              </h3>
              <p className="mt-1 text-sm text-[#c2b5a3]">
                {WEDDING_DATA.gallery[selectedIdx].caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

export default function HeroCarousel({ slides, coupleTitle, weddingDateDisplay, guestName }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!slides || slides.length <= 1) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [slides]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <section
      id="hero"
      aria-label="Galeri Utama Undangan"
      className="relative w-full overflow-hidden rounded-b-3xl bg-slate-900 shadow-lg"
    >
      <div className="relative h-70 w-full sm:h-95 md:h-110">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-700 ease-out ${
              index === activeIndex ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            <img
              src={slide.src}
              alt={slide.alt}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-[#1f1933]/85 via-[#1f1933]/35 to-[#1f1933]/20" />
          </div>
        ))}

        {/* Overlay couple headline */}
        <div className="relative z-20 flex h-full flex-col items-center justify-end px-6 pb-12 text-center text-white sm:pb-14">
          {guestName && (
            <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-4 py-1 text-xs font-medium tracking-wide text-rose-100 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-rose-200" />
              <span>Kepada Yth. {guestName}</span>
            </div>
          )}
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-rose-200">
            The Wedding Of
          </p>
          <h1 className="font-sacramento mt-1 text-5xl font-normal tracking-wide text-white drop-shadow-md sm:text-6xl">
            {coupleTitle}
          </h1>
          <p className="mt-1.5 text-sm font-medium tracking-wider text-slate-100/95">
            {weddingDateDisplay}
          </p>
        </div>

        {/* Navigation Arrows */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Slide sebelumnya"
          className="absolute top-1/2 left-3 z-30 -translate-y-1/2 rounded-full border border-white/20 bg-black/25 p-2 text-white backdrop-blur-sm transition hover:bg-[#5639af]/80 focus:outline-none focus:ring-2 focus:ring-white/60 sm:left-5"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Slide berikutnya"
          className="absolute top-1/2 right-3 z-30 -translate-y-1/2 rounded-full border border-white/20 bg-black/25 p-2 text-white backdrop-blur-sm transition hover:bg-[#5639af]/80 focus:outline-none focus:ring-2 focus:ring-white/60 sm:right-5"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* Dot Indicators */}
        <div className="absolute bottom-4 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2">
          {slides.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Pilih slide ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all ${
                idx === activeIndex
                  ? 'w-7 bg-rose-300 shadow-sm'
                  : 'w-2.5 bg-white/50 hover:bg-white/80'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

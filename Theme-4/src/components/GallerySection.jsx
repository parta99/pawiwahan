import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';

export default function GallerySection({ photos }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const activePhoto = photos[selectedIndex] || photos[0];

  useEffect(() => {
    if (!lightboxOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) => (prev - 1 + photos.length) % photos.length);
      }
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev + 1) % photos.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen, photos.length]);

  return (
    <section
      id="gallery"
      className="mx-auto max-w-4xl px-5 py-12 text-center sm:px-8 sm:py-16"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5639af]">
        Memori Kisah Kami
      </p>
      <h2 className="font-serif-editorial mt-2 text-3xl font-semibold text-slate-900 sm:text-4xl">
        Galeri Foto
      </h2>
      <p className="mx-auto mt-3 max-w-xl text-sm text-slate-600">
        Setiap langkah kecil dan tawa yang kami lalui bersama menjadi bagian indah menuju hari
        pernikahan ini.
      </p>

      {/* Main Featured Frame */}
      <div className="mt-8">
        <div
          key={activePhoto.id}
          onClick={() => setLightboxOpen(true)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') setLightboxOpen(true);
          }}
          aria-label={`Perbesar foto ${activePhoto.title}`}
          className="animate-gallery-fade group relative aspect-video w-full cursor-pointer overflow-hidden rounded-3xl border border-slate-200/80 bg-slate-100 shadow-md"
        >
          <img
            src={activePhoto.src}
            alt={activePhoto.alt}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]"
          />
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-linear-to-t from-black/70 via-black/30 to-transparent px-5 py-4 text-left text-white">
            <div>
              <p className="text-sm font-semibold">{activePhoto.title}</p>
              <p className="text-xs text-white/80">{activePhoto.alt}</p>
            </div>
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm transition group-hover:bg-[#5639af]">
              <Expand className="h-4 w-4" />
            </span>
          </div>
        </div>

        {/* 5-Column Thumbnail Grid matching reference layout */}
        <div className="mt-4 grid grid-cols-5 gap-2.5 sm:gap-4">
          {photos.map((photo, index) => {
            const isSelected = index === selectedIndex;
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`Lihat foto ${photo.title}`}
                className={`group relative aspect-16/10 overflow-hidden rounded-xl transition focus:outline-none ${
                  isSelected
                    ? 'ring-3 ring-[#5639af] ring-offset-2'
                    : 'opacity-75 hover:opacity-100'
                }`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-slate-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Tutup galeri"
              className="absolute top-3 right-3 z-20 rounded-full bg-black/50 p-2 text-white transition hover:bg-rose-600"
            >
              <X className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() =>
                setSelectedIndex((prev) => (prev - 1 + photos.length) % photos.length)
              }
              aria-label="Foto sebelumnya"
              className="absolute top-1/2 left-3 z-20 -translate-y-1/2 rounded-full bg-black/50 p-2.5 text-white transition hover:bg-[#5639af]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setSelectedIndex((prev) => (prev + 1) % photos.length)}
              aria-label="Foto berikutnya"
              className="absolute top-1/2 right-3 z-20 -translate-y-1/2 rounded-full bg-black/50 p-2.5 text-white transition hover:bg-[#5639af]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <img
              src={activePhoto.src}
              alt={activePhoto.alt}
              className="max-h-[80vh] w-full object-contain"
            />
            <div className="bg-slate-950/90 px-5 py-3 text-left text-white">
              <p className="text-sm font-semibold">{activePhoto.title}</p>
              <p className="text-xs text-slate-300">{activePhoto.alt}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

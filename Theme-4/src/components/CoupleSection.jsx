import { Heart, MapPin } from 'lucide-react';

export default function CoupleSection({ openingGreeting, openingMessage, couple }) {
  const { groom, bride } = couple;

  return (
    <section
      id="about"
      className="mx-auto max-w-4xl px-5 py-14 text-center sm:px-8 sm:py-16"
    >
      <div className="mx-auto max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5639af]">
          Mempelai Berbahagia
        </p>
        <h2 className="font-serif-editorial mt-2 text-2xl font-semibold text-slate-900 sm:text-3xl">
          {openingGreeting}
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
          {openingMessage}
        </p>
      </div>

      {/* Groom & Bride Stack */}
      <div className="mt-12 space-y-10">
        {/* Groom */}
        <div className="flex flex-col items-center gap-6 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm transition hover:shadow-md md:flex-row md:justify-center md:gap-10 md:p-8">
          <div className="order-2 text-center md:order-1 md:max-w-sm md:text-right">
            <h3 className="font-beau text-3xl font-medium text-slate-900 sm:text-4xl">
              {groom.fullName}
            </h3>
            <p className="mt-2 text-xs font-medium uppercase tracking-wider text-[#5639af]">
              {groom.childOrder}
            </p>
            <p className="mt-1 text-sm font-medium text-slate-700">{groom.parents}</p>
            <p className="mt-2 inline-flex items-center gap-1 text-xs text-slate-500">
              <MapPin className="h-3.5 w-3.5 text-[#be185d]" />
              <span>{groom.origin}</span>
            </p>
          </div>
          <div className="order-1 shrink-0 md:order-2">
            <div className="h-40 w-40 overflow-hidden rounded-full border-4 border-white shadow-lg ring-4 ring-[#5639af]/15 sm:h-48 sm:w-48">
              <img
                src={groom.photo}
                alt={groom.fullName}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Rose Heart Divider */}
        <div className="flex items-center justify-center gap-4">
          <span className="h-px w-16 bg-linear-to-r from-transparent to-rose-300" />
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-rose-50 text-[#be185d] shadow-xs ring-1 ring-rose-200">
            <Heart className="h-6 w-6 fill-[#be185d]" />
          </div>
          <span className="h-px w-16 bg-linear-to-l from-transparent to-rose-300" />
        </div>

        {/* Bride (Mirrored row on desktop like reference) */}
        <div className="flex flex-col items-center gap-6 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm transition hover:shadow-md md:flex-row-reverse md:justify-center md:gap-10 md:p-8">
          <div className="order-2 text-center md:order-1 md:max-w-sm md:text-left">
            <h3 className="font-beau text-3xl font-medium text-slate-900 sm:text-4xl">
              {bride.fullName}
            </h3>
            <p className="mt-2 text-xs font-medium uppercase tracking-wider text-[#5639af]">
              {bride.childOrder}
            </p>
            <p className="mt-1 text-sm font-medium text-slate-700">{bride.parents}</p>
            <p className="mt-2 inline-flex items-center gap-1 text-xs text-slate-500">
              <MapPin className="h-3.5 w-3.5 text-[#be185d]" />
              <span>{bride.origin}</span>
            </p>
          </div>
          <div className="order-1 shrink-0 md:order-2">
            <div className="h-40 w-40 overflow-hidden rounded-full border-4 border-white shadow-lg ring-4 ring-[#be185d]/15 sm:h-48 sm:w-48">
              <img
                src={bride.photo}
                alt={bride.fullName}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

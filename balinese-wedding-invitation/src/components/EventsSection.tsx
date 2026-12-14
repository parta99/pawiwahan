import React from 'react';
import { Calendar, Clock, ExternalLink, MapPin, Shirt } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { CandiBentarDivider, CornerPatra } from './BaliOrnaments';
import { CountdownTimer } from './CountdownTimer';

function buildGoogleCalendarUrl(event: (typeof WEDDING_DATA.events)[number]): string {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${event.title} — ${WEDDING_DATA.couple.shortTitle}`,
    dates: `${event.calendarStart}/${event.calendarEnd}`,
    ctz: 'Asia/Makassar',
    details: `${event.subtitle}. Dress Code: ${event.dressCode}`,
    location: `${event.venue}, ${event.address}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export const EventsSection: React.FC = () => {
  return (
    <section
      id="acara"
      className="relative py-20 sm:py-28 px-4 bg-linear-to-b from-bali-obsidian via-[#1c1510] to-bali-obsidian"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs uppercase tracking-[0.28em] text-bali-gold">
            Rangkaian Acara
          </p>
          <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold text-[#f8efe3]">
            Hari Bahagia &amp; Lokasi
          </h2>
          <CandiBentarDivider />
          <p className="text-sm text-bali-muted">
            Hitung mundur menuju upacara suci Pawiwahan kami di Ubud, Bali.
          </p>

          <div className="mt-8">
            <CountdownTimer targetIso={WEDDING_DATA.couple.weddingDateIso} />
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {WEDDING_DATA.events.map((event) => (
            <div
              key={event.id}
              className="relative bali-card-surface rounded-3xl p-7 sm:p-9 flex flex-col justify-between"
            >
              <CornerPatra className="absolute top-3 left-3 w-8 h-8 text-bali-gold" />
              <CornerPatra className="absolute bottom-3 right-3 w-8 h-8 text-bali-gold rotate-180" />

              <div>
                <span className="inline-block rounded-full border border-bali-gold/35 bg-bali-gold/10 px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-bali-gold-light">
                  {event.id === 'pawiwahan' ? 'Prosesi Pagi' : 'Jamuan Senja'}
                </span>

                <h3 className="mt-4 font-serif text-3xl font-semibold text-[#f8efe3]">
                  {event.title}
                </h3>
                <p className="mt-1.5 text-sm text-bali-muted">{event.subtitle}</p>

                <div className="mt-6 space-y-3.5 border-t border-bali-gold/15 pt-6 text-sm text-[#e9dcc9]">
                  <div className="flex items-start gap-3">
                    <Calendar className="w-4 h-4 text-bali-gold mt-0.5 shrink-0" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-bali-gold mt-0.5 shrink-0" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-bali-gold mt-0.5 shrink-0" />
                    <div>
                      <p className="font-medium text-[#f5dfb7]">{event.venue}</p>
                      <p className="text-xs text-[#b5a590] mt-0.5">{event.address}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Shirt className="w-4 h-4 text-bali-gold mt-0.5 shrink-0" />
                    <span className="text-xs sm:text-sm text-[#d9ccb9]">
                      Busana: {event.dressCode}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={event.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bali-gold-gradient px-5 py-2.5 text-xs font-semibold text-[#1a120b] transition hover:brightness-110"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  Buka Google Maps
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a
                  href={buildGoogleCalendarUrl(event)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-bali-gold/40 bg-[#251b14] px-5 py-2.5 text-xs font-medium text-bali-gold-light transition hover:bg-[#32251b]"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  Simpan ke Kalender
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

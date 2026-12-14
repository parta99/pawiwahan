import { useEffect, useState } from 'react';
import { CalendarPlus, Clock, MapPin } from 'lucide-react';

function getTimeLeft(targetIso) {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (Number.isNaN(diff) || diff <= 0) {
    return { finished: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    finished: false,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function EventSection({ events, location, quote, countdownTargetIso }) {
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(countdownTargetIso));

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(getTimeLeft(countdownTargetIso));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [countdownTargetIso]);

  const calendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    location.calendarTitle
  )}&dates=${location.calendarStartUtc}/${location.calendarEndUtc}&details=${encodeURIComponent(
    location.calendarDetails
  )}&location=${encodeURIComponent(location.venueLabel)}`;

  const pad = (num) => String(num).padStart(2, '0');

  return (
    <section
      id="info"
      className="mx-auto max-w-4xl px-5 py-12 text-center sm:px-8 sm:py-16"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5639af]">
        Rangkaian Acara
      </p>
      <h2 className="font-serif-editorial mt-2 text-3xl font-semibold text-slate-900 sm:text-4xl">
        Waktu &amp; Tempat
      </h2>

      {/* Event Cards */}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {events.map((event) => (
          <div
            key={event.id}
            className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-linear-to-b from-white to-slate-50/70 p-6 text-left shadow-sm transition hover:border-[#5639af]/30 hover:shadow-md"
          >
            <div>
              <h3 className="font-serif-editorial text-2xl font-bold text-[#5639af]">
                {event.title}
              </h3>
              <dl className="mt-4 space-y-2.5 text-sm text-slate-700">
                <div className="flex items-start gap-2.5">
                  <CalendarPlus className="mt-0.5 h-4 w-4 shrink-0 text-[#be185d]" />
                  <div>
                    <dt className="sr-only">Hari dan Tanggal</dt>
                    <dd className="font-semibold text-slate-900">{event.dayDate}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#be185d]" />
                  <div>
                    <dt className="sr-only">Waktu</dt>
                    <dd>{event.time}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#be185d]" />
                  <div>
                    <dt className="sr-only">Tempat</dt>
                    <dd className="font-medium text-slate-900">{event.venueName}</dd>
                    <dd className="text-xs text-slate-500">{event.address}</dd>
                  </div>
                </div>
              </dl>
            </div>
          </div>
        ))}
      </div>

      {/* Location & Calendar CTA Buttons */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <a
          href={location.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-teal-600/15 px-6 py-2.5 text-sm font-semibold text-teal-800 ring-1 ring-teal-600/25 transition hover:bg-emerald-600 hover:text-white hover:ring-emerald-600"
        >
          <MapPin className="h-4 w-4" />
          <span>Kunjungi Lokasi</span>
        </a>
        <a
          href={calendarUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#5639af]/10 px-6 py-2.5 text-sm font-semibold text-[#5639af] ring-1 ring-[#5639af]/25 transition hover:bg-[#5639af] hover:text-white"
        >
          <CalendarPlus className="h-4 w-4" />
          <span>Simpan ke Kalender</span>
        </a>
      </div>

      {/* Quote & Closing Greeting */}
      <blockquote className="mx-auto mt-12 max-w-2xl rounded-3xl border border-amber-200/60 bg-amber-50/40 px-6 py-6 shadow-xs">
        <p className="font-serif-editorial text-lg leading-relaxed text-amber-950 italic sm:text-xl">
          {quote.verse}
        </p>
        <footer className="mt-3 text-xs font-medium tracking-wider text-slate-500 italic">
          {quote.source}
        </footer>
      </blockquote>

      <p className="mx-auto mt-8 max-w-xl text-sm leading-relaxed text-slate-600">
        {quote.closingWish}
      </p>
      <p className="mt-2 text-sm font-semibold text-[#5639af]">{quote.closingNote}</p>

      {/* Countdown Badges */}
      <div className="mt-8">
        {timeLeft.finished ? (
          <div className="inline-block rounded-2xl bg-[#ac4793] px-6 py-3 text-sm font-semibold text-white shadow-md">
            Terima kasih banyak buat yang sudah hadir dan mendoakan!
          </div>
        ) : (
          <div className="mx-auto grid max-w-md grid-cols-4 gap-3 sm:gap-4">
            {[
              { label: 'Hari', value: timeLeft.days },
              { label: 'Jam', value: pad(timeLeft.hours) },
              { label: 'Menit', value: pad(timeLeft.minutes) },
              { label: 'Detik', value: pad(timeLeft.seconds) },
            ].map((item) => (
              <div
                key={item.label}
                className="flex flex-col items-center justify-center rounded-2xl bg-[#ac4793] px-2 py-3.5 text-white shadow-md shadow-fuchsia-950/15"
              >
                <span className="text-2xl font-bold tabular-nums sm:text-3xl">{item.value}</span>
                <span className="mt-0.5 text-[11px] font-medium uppercase tracking-wider text-rose-100">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

import { useEffect, useMemo, useState } from 'react';
import {
  CalendarHeart,
  Gift,
  HeartHandshake,
  Image as ImageIcon,
  MessageSquareHeart,
  Music,
  VolumeX,
} from 'lucide-react';
import { CandiBentarDivider, FrangipaniBlossom } from './components/BaliOrnaments';
import { CoupleSection } from './components/CoupleSection';
import { CoverGate } from './components/CoverGate';
import { DigitalGiftSection } from './components/DigitalGiftSection';
import { EventsSection } from './components/EventsSection';
import { StoryGallerySection } from './components/StoryGallerySection';
import { WishesSection } from './components/WishesSection';
import { WEDDING_DATA } from './data/weddingData';
import { publicAssetUrl } from './utils/assetUrl';
import { rindikPlayer } from './utils/rindikAudio';

function getGuestNameFromUrl(): string {
  try {
    const params = new URLSearchParams(window.location.search);
    const to = params.get('to') || params.get('tamu') || params.get('guest');
    if (to && to.trim().length > 0) {
      return to.trim().slice(0, 80);
    }
  } catch {
    // ignore URL parse error
  }
  return 'Bapak/Ibu/Saudara/i Terhormat';
}

export function App() {
  const guestName = useMemo(() => getGuestNameFromUrl(), []);
  const [isOpened, setIsOpened] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);

  useEffect(() => {
    return () => {
      rindikPlayer.stop();
    };
  }, []);

  const handleOpenInvitation = () => {
    setIsOpened(true);
    try {
      rindikPlayer.start();
      setIsAudioPlaying(rindikPlayer.isPlaying());
    } catch {
      setIsAudioPlaying(false);
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleToggleAudio = () => {
    const playing = rindikPlayer.toggle();
    setIsAudioPlaying(playing);
  };

  if (!isOpened) {
    return <CoverGate guestName={guestName} onOpen={handleOpenInvitation} />;
  }

  return (
    <div className="min-h-screen bg-bali-obsidian text-bali-sand pb-24 sm:pb-16">
      {/* Top Editorial Hero Banner */}
      <header className="relative min-h-[82vh] flex items-end justify-center overflow-hidden px-4 pb-16 pt-24">
        <img
          src={publicAssetUrl('images/hero-bali-gate.jpg')}
          alt="Candi Bentar Puri Ubud"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-linear-to-b from-bali-obsidian/70 via-bali-obsidian/40 to-bali-obsidian" />

        <div className="relative z-10 max-w-3xl mx-auto text-center animate-fade-up">
          <p className="text-xs uppercase tracking-[0.34em] text-bali-gold-light">
            The Wedding of
          </p>
          <h1 className="mt-3 font-serif text-5xl sm:text-7xl font-semibold tracking-wide text-[#fff8ee]">
            {WEDDING_DATA.couple.shortTitle}
          </h1>
          <CandiBentarDivider />
          <p className="text-sm sm:text-base tracking-widest uppercase text-[#e6d8c3]">
            {WEDDING_DATA.couple.displayDate} &bull; Ubud, Bali
          </p>
          <p className="mt-4 inline-block rounded-full border border-bali-gold/35 bg-bali-obsidian/70 backdrop-blur-sm px-5 py-1.5 text-xs text-bali-gold-light">
            Tamu Undangan: <strong className="font-semibold">{guestName}</strong>
          </p>
        </div>
      </header>

      <main>
        <CoupleSection />
        <EventsSection />
        <StoryGallerySection />
        <DigitalGiftSection />
        <WishesSection defaultGuestName={guestName} />
      </main>

      {/* Closing Section */}
      <footer className="relative border-t border-bali-gold/20 bg-[#110c09] py-16 px-4 text-center">
        <div className="max-w-xl mx-auto">
          <div className="flex justify-center mb-3">
            <FrangipaniBlossom className="w-8 h-8" />
          </div>
          <p className="text-sm leading-relaxed text-[#d9ccb9]">
            Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i
            berkenan hadir serta memberikan doa restu kepada kedua mempelai.
          </p>
          <p className="mt-5 font-serif italic text-2xl text-bali-gold-light">
            Om Santih, Santih, Santih Om
          </p>
          <p className="mt-6 font-serif text-xl font-semibold text-[#f8efe3]">
            {WEDDING_DATA.couple.shortTitle}
          </p>
          <p className="mt-1 text-xs uppercase tracking-[0.22em] text-[#8d7d69]">
            {WEDDING_DATA.couple.hashtag}
          </p>
        </div>
      </footer>

      {/* Floating Audio Rindik Toggle */}
      <button
        type="button"
        onClick={handleToggleAudio}
        aria-label={isAudioPlaying ? 'Matikan musik rindik Bali' : 'Putar musik rindik Bali'}
        title={isAudioPlaying ? 'Hentikan alunan Rindik Bali' : 'Putar alunan Rindik Bali'}
        className="fixed top-4 right-4 z-40 inline-flex items-center gap-2 rounded-full border border-bali-gold/45 bg-[#1a130e]/85 backdrop-blur-md px-3.5 py-2 text-xs font-medium text-bali-gold-light shadow-lg transition hover:border-bali-gold cursor-pointer"
      >
        {isAudioPlaying ? (
          <>
            <Music className="w-4 h-4 animate-pulse text-bali-gold" />
            <span className="hidden sm:inline">Rindik On</span>
          </>
        ) : (
          <>
            <VolumeX className="w-4 h-4 text-[#a89984]" />
            <span className="hidden sm:inline">Rindik Off</span>
          </>
        )}
      </button>

      {/* Bottom Floating Navigation Dock */}
      <nav
        aria-label="Navigasi Undangan"
        className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 flex items-center gap-1 sm:gap-2 rounded-full border border-bali-gold/35 bg-[#1a130e]/90 backdrop-blur-md px-3 py-2 shadow-[0_12px_40px_rgba(0,0,0,0.65)]"
      >
        {[
          { href: '#mempelai', label: 'Mempelai', Icon: HeartHandshake },
          { href: '#acara', label: 'Acara', Icon: CalendarHeart },
          { href: '#kisah', label: 'Galeri', Icon: ImageIcon },
          { href: '#hadiah', label: 'Kado', Icon: Gift },
          { href: '#ucapan', label: 'Ucapan', Icon: MessageSquareHeart },
        ].map(({ href, label, Icon }) => (
          <a
            key={href}
            href={href}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-[#e6d8c3] transition hover:bg-bali-gold/20 hover:text-[#f5dfb7]"
          >
            <Icon className="w-3.5 h-3.5 text-bali-gold" />
            <span className="hidden sm:inline">{label}</span>
          </a>
        ))}
      </nav>
    </div>
  );
}

export default App;

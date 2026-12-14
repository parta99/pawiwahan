import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import BottomNavbar from '../components/BottomNavbar';
import CommentsSection from '../components/CommentsSection';
import CoupleSection from '../components/CoupleSection';
import EventSection from '../components/EventSection';
import FooterSection from '../components/FooterSection';
import GallerySection from '../components/GallerySection';
import GiftSection from '../components/GiftSection';
import HeroCarousel from '../components/HeroCarousel';
import MusicFloatingButton from '../components/MusicFloatingButton';
import RsvpSection from '../components/RsvpSection';
import { weddingData } from '../config/weddingData';

export default function LandingPage({ isMusicPlaying, onToggleMusic }) {
  const [searchParams] = useSearchParams();
  const guestName = searchParams.get('to')?.trim() || '';

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <div className="min-h-screen bg-slate-50/70">
      <div className="mx-auto max-w-7xl bg-white shadow-xs">
        <HeroCarousel
          slides={weddingData.heroSlides}
          coupleTitle={weddingData.couple.shortTitle}
          weddingDateDisplay={weddingData.couple.weddingDateDisplay}
          guestName={guestName}
        />

        <CoupleSection
          openingGreeting={weddingData.openingGreeting}
          openingMessage={weddingData.openingMessage}
          couple={weddingData.couple}
        />

        <EventSection
          events={weddingData.events}
          location={weddingData.location}
          quote={weddingData.quote}
          countdownTargetIso={weddingData.couple.countdownTargetIso}
        />

        <GallerySection photos={weddingData.gallery} />

        <RsvpSection defaultGuestName={guestName} />

        <GiftSection gifts={weddingData.gifts} />

        <CommentsSection defaultGuestName={guestName} />

        <FooterSection
          coupleTitle={weddingData.couple.shortTitle}
          socials={weddingData.socials}
        />
      </div>

      <MusicFloatingButton isPlaying={isMusicPlaying} onToggle={onToggleMusic} />
      <BottomNavbar />
    </div>
  );
}

import { useEffect, useState } from 'react';
import { Calendar, Gift, Heart, Image, MailCheck, MessageCircleHeart } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'about', label: 'About', Icon: Heart },
  { id: 'info', label: 'Info', Icon: Calendar },
  { id: 'gallery', label: 'Gallery', Icon: Image },
  { id: 'rsvp', label: 'RSVP', Icon: MailCheck },
  { id: 'gifts', label: 'Gifts', Icon: Gift },
  { id: 'ucapan', label: 'Ucapan', Icon: MessageCircleHeart },
];

export default function BottomNavbar() {
  const [activeId, setActiveId] = useState('about');

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (sections.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.15, 0.4, 0.7],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id) => {
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav
      aria-label="Navigasi bagian undangan"
      className="fixed inset-x-0 bottom-0 z-40 mx-auto max-w-270 border-t border-slate-200/80 bg-white/85 px-2 py-2 backdrop-blur-md sm:rounded-t-2xl sm:border-x sm:px-5"
    >
      <ul className="flex items-center justify-around gap-1">
        {NAV_ITEMS.map(({ id, label, Icon }) => {
          const isActive = activeId === id;
          return (
            <li key={id}>
              <button
                type="button"
                onClick={() => scrollToSection(id)}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition sm:px-4 ${
                  isActive
                    ? 'border border-[#5639af]/35 bg-[#5639af]/15 text-[#5639af]'
                    : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className={isActive ? 'inline' : 'hidden sm:inline'}>{label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

import { Disc3, VolumeX } from 'lucide-react';

export default function MusicFloatingButton({ isPlaying, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isPlaying ? 'Jeda musik latar' : 'Putar musik latar'}
      title={isPlaying ? 'Jeda musik' : 'Putar musik'}
      className="fixed right-3 bottom-16 z-40 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#5639af] bg-[#5639af]/20 text-[#5639af] shadow-md backdrop-blur-sm transition hover:bg-[#5639af] hover:text-white sm:right-6 sm:bottom-20"
    >
      {isPlaying ? (
        <Disc3 className="animate-slow-spin h-5 w-5" />
      ) : (
        <VolumeX className="h-5 w-5" />
      )}
    </button>
  );
}

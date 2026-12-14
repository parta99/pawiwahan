import { Heart } from 'lucide-react';

export default function FooterSection({ coupleTitle, socials }) {
  return (
    <footer className="border-t border-slate-100 bg-white px-5 pt-10 pb-24 text-center">
      <p className="font-sacramento text-4xl text-slate-800">{coupleTitle}</p>
      <p className="mt-1 text-xs text-slate-500">
        Terima kasih atas doa restu dan kehadiran Anda di hari bahagia kami.
      </p>

      <div className="mt-5 flex items-center justify-center gap-4 text-xs font-semibold text-[#5639af]">
        {socials?.instagram && (
          <a
            href={socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#5639af]/10 px-4 py-1.5 transition hover:bg-[#5639af] hover:text-white"
          >
            Instagram
          </a>
        )}
        {socials?.facebook && (
          <a
            href={socials.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#5639af]/10 px-4 py-1.5 transition hover:bg-[#5639af] hover:text-white"
          >
            Facebook
          </a>
        )}
        {socials?.twitter && (
          <a
            href={socials.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#5639af]/10 px-4 py-1.5 transition hover:bg-[#5639af] hover:text-white"
          >
            X / Twitter
          </a>
        )}
      </div>

      <p className="mt-6 inline-flex items-center gap-1.5 text-xs text-slate-500">
        <span>Created with</span>
        <Heart className="h-3.5 w-3.5 fill-[#be185d] text-[#be185d]" />
        <span>for {coupleTitle}</span>
      </p>
    </footer>
  );
}

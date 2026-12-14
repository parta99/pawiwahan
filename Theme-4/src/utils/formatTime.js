const AVATAR_PALETTE = [
  'bg-indigo-600 text-white',
  'bg-rose-600 text-white',
  'bg-fuchsia-700 text-white',
  'bg-teal-600 text-white',
  'bg-violet-600 text-white',
  'bg-amber-600 text-white',
];

export const getAvatarTone = (name = '') => {
  let hash = 0;
  for (let i = 0; i < name.length; i += 1) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_PALETTE[Math.abs(hash) % AVATAR_PALETTE.length];
};

export const getInitials = (name = '') => {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'T';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
};

export const formatIndonesianTimestamp = (timestampMs) => {
  if (!timestampMs) return 'Baru saja';
  const now = Date.now();
  const diffSec = Math.floor((now - timestampMs) / 1000);

  if (diffSec < 45) return 'Baru saja';
  if (diffSec < 3600) {
    const mins = Math.max(1, Math.floor(diffSec / 60));
    return `${mins} menit lalu`;
  }

  const date = new Date(timestampMs);
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);

  const timeStr = date.toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
  });

  if (date.toDateString() === today.toDateString()) {
    return `Hari ini pukul ${timeStr}`;
  }
  if (date.toDateString() === yesterday.toDateString()) {
    return `Kemarin pukul ${timeStr}`;
  }

  const dateStr = date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
  return `${dateStr}, ${timeStr}`;
};

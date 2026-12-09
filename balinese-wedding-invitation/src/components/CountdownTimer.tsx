import React, { useEffect, useState } from 'react';

interface CountdownTimerProps {
  targetIso: string;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  passed: boolean;
}

function calculateTimeLeft(targetMs: number): TimeLeft {
  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, passed: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    passed: false,
  };
}

export const CountdownTimer: React.FC<CountdownTimerProps> = ({ targetIso }) => {
  const targetMs = new Date(targetIso).getTime();
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => calculateTimeLeft(targetMs));

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft(targetMs));
    }, 1000);
    return () => window.clearInterval(id);
  }, [targetMs]);

  if (timeLeft.passed) {
    return (
      <div className="inline-flex items-center gap-2 rounded-full border border-[#d4a359]/40 bg-[#2a1f16]/80 px-5 py-2 text-sm text-[#f0cf94]">
        Hari Bahagia Telah Tiba — Rahajeng Pawiwahan
      </div>
    );
  }

  const units = [
    { label: 'Hari', value: timeLeft.days },
    { label: 'Jam', value: timeLeft.hours },
    { label: 'Menit', value: timeLeft.minutes },
    { label: 'Detik', value: timeLeft.seconds },
  ];

  return (
    <div className="grid grid-cols-4 gap-2.5 sm:gap-4 max-w-md mx-auto">
      {units.map((unit) => (
        <div
          key={unit.label}
          className="rounded-2xl border border-[#d4a359]/25 bg-[#1b140f]/85 backdrop-blur-sm px-2 py-3 sm:py-4 text-center shadow-lg"
        >
          <div className="font-serif text-2xl sm:text-4xl font-semibold text-[#f3d79e] tabular-nums">
            {String(unit.value).padStart(2, '0')}
          </div>
          <div className="mt-1 text-[10px] sm:text-xs uppercase tracking-[0.2em] text-[#c2b5a3]">
            {unit.label}
          </div>
        </div>
      ))}
    </div>
  );
};

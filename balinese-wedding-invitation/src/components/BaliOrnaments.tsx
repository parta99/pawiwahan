import React from 'react';

export const FrangipaniBlossom: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <g transform="translate(32 32)">
      {[0, 72, 144, 216, 288].map((angle) => (
        <g key={angle} transform={`rotate(${angle})`}>
          <path
            d="M0 -4 C7 -14, 14 -24, 4 -29 C-3 -31, -8 -20, -2 -4 Z"
            fill="url(#jepunPetal)"
            stroke="#d4a359"
            strokeOpacity="0.45"
            strokeWidth="0.8"
          />
        </g>
      ))}
      <circle cx="0" cy="0" r="4.5" fill="#e6a93c" />
    </g>
    <defs>
      <radialGradient id="jepunPetal" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(0 -14) rotate(90) scale(16 10)">
        <stop offset="0%" stopColor="#f5be4f" />
        <stop offset="45%" stopColor="#fff7e8" />
        <stop offset="100%" stopColor="#f3e2c7" />
      </radialGradient>
    </defs>
  </svg>
);

export const CandiBentarDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-3 my-4 ${className}`} aria-hidden="true">
    <div className="h-px w-16 sm:w-28 bg-gradient-to-r from-transparent to-[#d4a359]/70" />
    <svg viewBox="0 0 64 28" className="w-14 h-7 text-[#d4a359]" fill="none">
      {/* Left split temple wing */}
      <path
        d="M12 25 L26 25 L26 6 L21 10 L21 14 L17 17 L17 21 L12 25 Z"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      {/* Right split temple wing */}
      <path
        d="M52 25 L38 25 L38 6 L43 10 L43 14 L47 17 L47 21 L52 25 Z"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      {/* Center Padma lotus diamond */}
      <path d="M32 7 L35.5 14 L32 21 L28.5 14 Z" fill="currentColor" />
      <circle cx="32" cy="3.5" r="1.5" fill="currentColor" />
    </svg>
    <div className="h-px w-16 sm:w-28 bg-gradient-to-l from-transparent to-[#d4a359]/70" />
  </div>
);

export const CornerPatra: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M2 44 V14 C2 7.373 7.373 2 14 2 H44"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeOpacity="0.55"
    />
    <path
      d="M8 38 V16 C8 11.582 11.582 8 16 8 H38"
      stroke="currentColor"
      strokeWidth="0.9"
      strokeOpacity="0.35"
    />
    <circle cx="14" cy="14" r="2.2" fill="currentColor" fillOpacity="0.6" />
    <path
      d="M14 14 C18 14 21 11 22 8 M14 14 C14 18 11 21 8 22"
      stroke="currentColor"
      strokeWidth="1"
      strokeOpacity="0.5"
    />
  </svg>
);

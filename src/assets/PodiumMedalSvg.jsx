import React from 'react';

export default function PodiumMedalSvg({ tier = 'gold', className = 'w-11 h-11' }) {
  const isGold = tier === 'gold';

  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
      <path d="M16 4H22L25 16H19L16 4Z" fill={isGold ? '#DC2626' : '#0284C7'} />
      <path d="M32 4H26L23 16H29L32 4Z" fill={isGold ? '#F59E0B' : '#38BDF8'} />
      <circle
        cx="24"
        cy="30"
        r="14"
        fill={isGold ? '#F59E0B' : '#94A3B8'}
        stroke={isGold ? '#FEF08A' : '#E2E8F0'}
        strokeWidth="2.5"
      />
      <circle cx="24" cy="30" r="10" fill={isGold ? '#D97706' : '#64748B'} />
      <path
        d="M24 23L26.1 27.3L30.8 28L27.4 31.3L28.2 36L24 33.8L19.8 36L20.6 31.3L17.2 28L21.9 27.3L24 23Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

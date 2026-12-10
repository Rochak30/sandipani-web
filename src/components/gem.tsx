import type { Rank } from '@/data/ranks';

function mixWithWhite(hex: string, amount: number): string {
  const n = parseInt(hex.slice(1), 16);
  const mix = (c: number) => Math.round(c + (255 - c) * amount);
  return `#${[(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => mix(c).toString(16).padStart(2, '0')).join('')}`;
}

/** The app's rank gem (~/sandipani/src/components/rank-emblem.tsx): a faceted gem in the rank's colour. */
export function Gem({ rank, className = 'size-10', top = false }: { rank: Rank; className?: string; top?: boolean }) {
  const body = `gem-${rank.id}`;
  const halo = `halo-${rank.id}`;
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={`overflow-visible ${className}`}>
      <defs>
        <linearGradient id={body} x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0" stopColor={mixWithWhite(rank.color, 0.5)} />
          <stop offset="0.55" stopColor={rank.color} />
          <stop offset="1" stopColor={rank.shade} />
        </linearGradient>
        <radialGradient id={halo} cx="50%" cy="50%" r="50%">
          <stop offset="0.55" stopColor="#F0B93A" stopOpacity="0.55" />
          <stop offset="1" stopColor="#F0B93A" stopOpacity="0" />
        </radialGradient>
      </defs>
      {top ? <circle cx="50" cy="52" r="62" fill={`url(#${halo})`} /> : null}
      <path d="M30 17 L70 17 L90 41 L50 91 L10 41 Z" fill={`url(#${body})`} stroke={rank.ink} strokeWidth="3" strokeLinejoin="round" />
      <path
        d="M10 41 L90 41 M30 17 L41 41 L50 17 L59 41 L70 17 M41 41 L50 91 L59 41"
        stroke="#FFFFFF"
        strokeOpacity="0.5"
        strokeWidth="1.8"
        fill="none"
        strokeLinejoin="round"
      />
      <path d="M32 20 L44 20 L37 38 L16 38 Z" fill="#FFFFFF" fillOpacity="0.28" />
    </svg>
  );
}

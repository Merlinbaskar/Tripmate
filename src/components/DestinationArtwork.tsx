import { useState } from 'react';
import type { PosterMotif } from '../types/travel';

interface DestinationArtworkProps {
  image?: string;
  motif?: PosterMotif;
  name: string;
  state: string;
  className?: string;
}

const MOTIF_STYLES: Record<
  PosterMotif,
  { bg: string; accent: string; secondary: string; label: string }
> = {
  'shore-temple': {
    bg: 'from-sky-900 via-sky-800 to-teal-800',
    accent: '#7DD3FC',
    secondary: '#34D399',
    label: 'Coromandel Coast',
  },
  gopuram: {
    bg: 'from-slate-900 via-sky-900 to-cyan-900',
    accent: '#93C5FD',
    secondary: '#6EE7B7',
    label: 'Heritage Temple City',
  },
  'coastal-bridge': {
    bg: 'from-sky-950 via-sky-800 to-emerald-900',
    accent: '#BAE6FD',
    secondary: '#34D399',
    label: 'Island Causeway',
  },
  'ocean-sunrise': {
    bg: 'from-sky-900 via-cyan-800 to-emerald-800',
    accent: '#FDE68A',
    secondary: '#7DD3FC',
    label: 'Southern Confluence',
  },
  'tea-hills': {
    bg: 'from-emerald-950 via-emerald-800 to-sky-900',
    accent: '#6EE7B7',
    secondary: '#BAE6FD',
    label: 'Western Ghats',
  },
  'river-valley': {
    bg: 'from-cyan-950 via-sky-900 to-emerald-900',
    accent: '#67E8F9',
    secondary: '#6EE7B7',
    label: 'Himalayan Foothills',
  },
  'boulder-heritage': {
    bg: 'from-slate-900 via-slate-800 to-sky-900',
    accent: '#93C5FD',
    secondary: '#6EE7B7',
    label: 'UNESCO Heritage',
  },
};

function MotifIllustration({ motif }: { motif: PosterMotif }) {
  const palette = MOTIF_STYLES[motif];
  switch (motif) {
    case 'shore-temple':
    case 'gopuram':
      return (
        <svg
          viewBox="0 0 400 300"
          className="h-full w-full"
          aria-hidden="true"
          preserveAspectRatio="xMidYMid slice"
        >
          <circle cx="310" cy="72" r="34" fill={palette.accent} fillOpacity="0.16" />
          <path
            d="M0 235 Q 100 220 200 235 T 400 232 L 400 300 L 0 300 Z"
            fill={palette.accent}
            fillOpacity="0.16"
          />
          <path
            d="M150 235 L168 145 L182 145 L188 108 L200 84 L212 108 L218 145 L232 145 L250 235 Z"
            fill="#FFFFFF"
            fillOpacity="0.18"
            stroke="#FFFFFF"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          <line x1="162" y1="176" x2="238" y2="176" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1.5" />
          <line x1="172" y1="145" x2="228" y2="145" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1.5" />
          <line x1="184" y1="118" x2="216" y2="118" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1.5" />
          <path
            d="M20 258 Q 110 248 200 258 T 380 255"
            fill="none"
            stroke={palette.secondary}
            strokeOpacity="0.5"
            strokeWidth="1.5"
          />
        </svg>
      );
    case 'coastal-bridge':
    case 'ocean-sunrise':
      return (
        <svg
          viewBox="0 0 400 300"
          className="h-full w-full"
          aria-hidden="true"
          preserveAspectRatio="xMidYMid slice"
        >
          <circle cx="200" cy="148" r="46" fill={palette.accent} fillOpacity="0.22" />
          <circle cx="200" cy="148" r="24" fill={palette.accent} fillOpacity="0.32" />
          <line x1="0" y1="196" x2="400" y2="196" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="1.5" />
          {[40, 100, 160, 220, 280, 340].map((x) => (
            <path
              key={x}
              d={`M${x} 230 Q ${x + 30} 196 ${x + 60} 230`}
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity="0.32"
              strokeWidth="1.5"
            />
          ))}
          <path
            d="M0 240 Q 100 230 200 242 T 400 238 L400 300 L0 300 Z"
            fill={palette.secondary}
            fillOpacity="0.18"
          />
        </svg>
      );
    case 'tea-hills':
    case 'river-valley':
      return (
        <svg
          viewBox="0 0 400 300"
          className="h-full w-full"
          aria-hidden="true"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M0 185 Q 90 115 190 165 T 400 140 L400 300 L0 300 Z"
            fill={palette.accent}
            fillOpacity="0.16"
          />
          <path
            d="M0 218 Q 120 155 240 205 T 400 188 L400 300 L0 300 Z"
            fill={palette.secondary}
            fillOpacity="0.2"
          />
          <path
            d="M0 250 Q 150 205 270 248 T 400 228"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.38"
            strokeWidth="1.5"
          />
          <path
            d="M40 272 Q 170 236 290 274 T 400 258"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.24"
            strokeWidth="1.5"
          />
        </svg>
      );
    case 'boulder-heritage':
    default:
      return (
        <svg
          viewBox="0 0 400 300"
          className="h-full w-full"
          aria-hidden="true"
          preserveAspectRatio="xMidYMid slice"
        >
          <ellipse cx="115" cy="195" rx="64" ry="42" fill="#FFFFFF" fillOpacity="0.14" />
          <ellipse cx="265" cy="186" rx="74" ry="48" fill={palette.accent} fillOpacity="0.15" />
          <ellipse cx="195" cy="210" rx="58" ry="36" fill={palette.secondary} fillOpacity="0.18" />
          <rect
            x="176"
            y="124"
            width="48"
            height="58"
            rx="4"
            fill="#FFFFFF"
            fillOpacity="0.2"
            stroke="#FFFFFF"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          <line x1="168" y1="142" x2="232" y2="142" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="1.5" />
        </svg>
      );
  }
}

export function DestinationArtwork({
  image,
  motif = 'tea-hills',
  name,
  state,
  className = 'h-56 w-full',
}: DestinationArtworkProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (image && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-slate-100 ${className}`}>
        <img
          src={image}
          alt={`${name}, ${state} scenic travel destination`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  const palette = MOTIF_STYLES[motif];
  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${palette.bg} ${className}`}
      role="img"
      aria-label={`${name}, ${state} editorial destination illustration`}
    >
      <MotifIllustration motif={motif} />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-slate-950/65 via-slate-950/20 to-transparent p-4">
        <div>
          <p className="text-xs font-medium tracking-wide text-sky-100/90">{palette.label}</p>
          <p className="font-display text-lg font-semibold text-white">{name}</p>
        </div>
        <span className="font-mono text-xs text-slate-200/80">{state}</span>
      </div>
    </div>
  );
}

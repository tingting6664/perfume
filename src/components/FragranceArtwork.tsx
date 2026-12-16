import { useState } from 'react';
import type { Product } from '../data/catalog';

interface FragranceArtworkProps {
  image?: string;
  svgMotif?: Product['svgMotif'];
  alt: string;
  className?: string;
  compact?: boolean;
}

function BespokeBottleSvg({
  motif = 'constance',
  compact = false,
}: {
  motif?: Product['svgMotif'];
  compact?: boolean;
}) {
  const palette: Record<
    NonNullable<Product['svgMotif']>,
    {
      bg: string;
      liquid: string;
      liquidAccent: string;
      ribbon: string;
      label: string;
      sub: string;
      animal: 'ibex' | 'peacock' | 'moon' | 'peach' | 'oak' | 'set';
    }
  > = {
    constance: {
      bg: '#F2EFE9',
      liquid: '#D99B52',
      liquidAccent: '#9A5B1A',
      ribbon: '#B45309',
      label: 'CONSTANCE',
      sub: 'PORTRAITS',
      animal: 'ibex',
    },
    clara: {
      bg: '#EEECE8',
      liquid: '#A6542E',
      liquidAccent: '#5E2411',
      ribbon: '#673A26',
      label: 'CLARA',
      sub: 'PORTRAITS',
      animal: 'peacock',
    },
    luna: {
      bg: '#EEF3F3',
      liquid: '#DCE8E7',
      liquidAccent: '#9AD1CB',
      ribbon: '#4E6260',
      label: 'LUNA',
      sub: 'EST. 1870',
      animal: 'moon',
    },
    empressa: {
      bg: '#F4ECE9',
      liquid: '#E7B19A',
      liquidAccent: '#B45309',
      ribbon: '#673A26',
      label: 'EMPRESSA',
      sub: 'TRADE ROUTES',
      animal: 'peach',
    },
    quercus: {
      bg: '#ECF1EE',
      liquid: '#C9D9C2',
      liquidAccent: '#546866',
      ribbon: '#003633',
      label: 'QUERCUS',
      sub: 'COLOGNE',
      animal: 'oak',
    },
    discovery: {
      bg: '#EFF2F0',
      liquid: '#C89B5B',
      liquidAccent: '#003633',
      ribbon: '#003633',
      label: 'DISCOVERY',
      sub: '10 × 2ML',
      animal: 'set',
    },
  };

  const cfg = palette[motif ?? 'constance'];
  const isPortrait = cfg.animal === 'ibex' || cfg.animal === 'peacock';

  return (
    <div
      className="w-full h-full flex items-center justify-center relative select-none overflow-hidden"
      style={{ backgroundColor: cfg.bg }}
    >
      {/* Subtle architectural travertine pedestal shadow */}
      <div
        className="absolute inset-x-0 bottom-0 h-1/4 opacity-60"
        style={{
          background: 'linear-gradient(to top, rgba(0,54,51,0.08), transparent)',
        }}
      />
      <svg
        viewBox="0 0 200 200"
        className={compact ? 'w-4/5 h-4/5' : 'w-3/4 h-3/4'}
        role="img"
        aria-label={cfg.label}
      >
        <defs>
          <linearGradient id={`liq-${motif}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={cfg.liquid} stopOpacity="0.95" />
            <stop offset="100%" stopColor={cfg.liquidAccent} stopOpacity="0.88" />
          </linearGradient>
          <linearGradient id={`brass-${motif}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#D6B26B" />
            <stop offset="50%" stopColor="#A67C37" />
            <stop offset="100%" stopColor="#72501B" />
          </linearGradient>
        </defs>

        {/* Ground shadow */}
        <ellipse cx="100" cy="174" rx="44" ry="7" fill="rgba(25,28,28,0.12)" />

        {cfg.animal === 'set' ? (
          /* 5 Discovery vials arranged neatly */
          <g>
            <rect x="40" y="72" width="120" height="96" rx="4" fill="#003633" />
            <rect x="46" y="78" width="108" height="84" rx="2" fill="#F8FAF8" />
            {[60, 78, 96, 114, 132].map((x, idx) => (
              <g key={x}>
                <rect x={x} y="92" width="8" height="54" rx="2" fill={idx % 2 === 0 ? '#D99B52' : '#9AD1CB'} opacity="0.85" />
                <rect x={x + 1} y="85" width="6" height="7" rx="1" fill="#A67C37" />
              </g>
            ))}
            <text x="100" y="160" textAnchor="middle" fontSize="8" fontWeight="600" fill="#003633" letterSpacing="1.6">
              PENHALIGON&apos;S
            </text>
          </g>
        ) : (
          <g>
            {/* Glass Bottle Body */}
            <rect
              x="62"
              y="84"
              width="76"
              height="86"
              rx="10"
              fill="#FFFFFF"
              fillOpacity="0.72"
              stroke="#BFC8C6"
              strokeWidth="1.5"
            />
            {/* Inner Fragrance Liquid */}
            <rect
              x="66"
              y="96"
              width="68"
              height="68"
              rx="7"
              fill={`url(#liq-${motif})`}
            />
            {/* Glass highlight */}
            <rect x="70" y="92" width="7" height="70" rx="3" fill="#FFFFFF" fillOpacity="0.45" />

            {/* Bottle Neck */}
            <rect x="90" y="68" width="20" height="16" rx="2" fill="#E7E8E7" stroke="#BFC8C6" strokeWidth="1" />

            {isPortrait ? (
              /* Sculpted Brass Animal Head Cap */
              <g>
                <rect x="87" y="62" width="26" height="8" rx="2" fill={`url(#brass-${motif})`} />
                {cfg.animal === 'ibex' ? (
                  <g>
                    {/* Antelope / Ibex horns & head */}
                    <path
                      d="M89 48 C80 28, 72 22, 66 28 M111 48 C120 28, 128 22, 134 28"
                      fill="none"
                      stroke={`url(#brass-${motif})`}
                      strokeWidth="4.5"
                      strokeLinecap="round"
                    />
                    <ellipse cx="100" cy="48" rx="13" ry="15" fill={`url(#brass-${motif})`} />
                    <path d="M94 46 L100 56 L106 46" fill="none" stroke="#5E4012" strokeWidth="1.4" />
                  </g>
                ) : (
                  <g>
                    {/* Peacock crest & head */}
                    <path
                      d="M84 36 Q100 18 116 36"
                      fill="none"
                      stroke={`url(#brass-${motif})`}
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <circle cx="88" cy="28" r="2.5" fill="#D6B26B" />
                    <circle cx="100" cy="23" r="2.5" fill="#D6B26B" />
                    <circle cx="112" cy="28" r="2.5" fill="#D6B26B" />
                    <ellipse cx="100" cy="48" rx="13" ry="14" fill={`url(#brass-${motif})`} />
                    <polygon points="100,47 104,54 96,54" fill="#5E4012" />
                  </g>
                )}
              </g>
            ) : (
              /* Classic Penhaligon's Cap + Grosgrain Ribbon Bow */
              <g>
                <rect x="89" y="42" width="22" height="26" rx="4" fill="#C4C9C8" stroke="#899391" strokeWidth="1" />
                <ellipse cx="100" cy="42" rx="11" ry="3.5" fill="#EAECEC" />
                {/* Grosgrain Bow */}
                <path
                  d="M92 75 L70 67 L72 83 Z M108 75 L130 67 L128 83 Z"
                  fill={cfg.ribbon}
                />
                <path d="M95 77 L86 96 L93 96 Z M105 77 L114 96 L107 96 Z" fill={cfg.ribbon} opacity="0.9" />
                <rect x="94" y="70" width="12" height="10" rx="2" fill={cfg.ribbon} stroke="#FFFFFF" strokeOpacity="0.25" />
              </g>
            )}

            {/* Heritage Paper Label */}
            <rect
              x="72"
              y="108"
              width="56"
              height="40"
              rx="2"
              fill="#FBF9F5"
              stroke="#003633"
              strokeOpacity="0.35"
              strokeWidth="1"
            />
            <text x="100" y="121" textAnchor="middle" fontSize="6" fontWeight="600" fill="#B45309" letterSpacing="1">
              {cfg.sub}
            </text>
            <text x="100" y="133" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#191C1C" letterSpacing="0.8">
              {cfg.label}
            </text>
            <line x1="82" y1="138" x2="118" y2="138" stroke="#BFC8C6" strokeWidth="0.8" />
            <text x="100" y="144" textAnchor="middle" fontSize="5" fill="#404847" letterSpacing="0.9">
              PENHALIGON&apos;S
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}

export function FragranceArtwork({
  image,
  svgMotif,
  alt,
  className = 'w-full h-full object-cover',
  compact = false,
}: FragranceArtworkProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (image && !imgFailed) {
    return (
      <img
        src={image}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={className}
      />
    );
  }

  return <BespokeBottleSvg motif={svgMotif ?? 'constance'} compact={compact} />;
}

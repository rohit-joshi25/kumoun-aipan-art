import React from 'react';
import { BRAND } from '../../data/brand';

export function InstagramIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export function FacebookIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

/**
 * Refined text-based wordmark with a delicate Kumaoni Chauk diamond accent.
 */
export function AipanWordmark({ inverted = false, showTagline = false, size = 'md' }) {
  const textColor = inverted ? 'text-[#F5EFE3]' : 'text-[#2D1F18]';
  const accentColor = inverted ? '#C8A477' : '#963A32';
  const taglineColor = inverted ? 'text-[#F5EFE3]/80' : 'text-[#65483A]';
  const sizeClass =
    size === 'lg'
      ? 'text-xl sm:text-2xl tracking-[0.22em]'
      : 'text-base sm:text-lg tracking-[0.2em]';

  return (
    <span className="inline-flex flex-col items-start leading-none select-none">
      <span className={`inline-flex items-center gap-2.5 font-serif font-semibold uppercase ${sizeClass} ${textColor}`}>
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <path
            d="M12 2L22 12L12 22L2 12L12 2Z"
            stroke={accentColor}
            strokeWidth="1.5"
          />
          <path
            d="M12 6.5L17.5 12L12 17.5L6.5 12L12 6.5Z"
            stroke="#C8A477"
            strokeWidth="1.1"
          />
          <circle cx="12" cy="12" r="2" fill={accentColor} />
        </svg>
        <span>{BRAND.wordmark}</span>
      </span>
      {showTagline && (
        <span className={`mt-1.5 pl-7 text-[11px] tracking-[0.14em] uppercase ${taglineColor}`}>
          {BRAND.tagline}
        </span>
      )}
    </span>
  );
}

/**
 * Subtle traditional Aipan-inspired horizontal divider.
 */
export function AipanDivider({ className = '', tone = 'dark' }) {
  const stroke = tone === 'light' ? '#F5EFE3' : '#963A32';
  const gold = '#C8A477';

  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px flex-1 max-w-28 bg-[#C8A477]/50" />
      <svg width="88" height="18" viewBox="0 0 88 18" fill="none">
        <circle cx="8" cy="9" r="1.5" fill={gold} />
        <circle cx="18" cy="9" r="1.5" fill={stroke} opacity="0.7" />
        <path d="M28 9L34 4L40 9L34 14L28 9Z" stroke={gold} strokeWidth="1.1" />
        <path d="M44 2L51 9L44 16L37 9L44 2Z" stroke={stroke} strokeWidth="1.3" />
        <circle cx="44" cy="9" r="2" fill={stroke} />
        <path d="M48 9L54 4L60 9L54 14L48 9Z" stroke={gold} strokeWidth="1.1" />
        <circle cx="70" cy="9" r="1.5" fill={stroke} opacity="0.7" />
        <circle cx="80" cy="9" r="1.5" fill={gold} />
      </svg>
      <span className="h-px flex-1 max-w-28 bg-[#C8A477]/50" />
    </div>
  );
}

/**
 * Traditional geometric Kumaoni Aipan vector artwork composition.
 * Used as an authentic traditional pattern surface when studio photography
 * has not yet been supplied in the catalogue.
 */
export function AipanArtworkFrame({
  motif = 'traditional-chauk',
  label,
  compact = false,
  className = '',
}) {
  return (
    <div
      className={`relative w-full h-full overflow-hidden aipan-geru-surface flex flex-col items-center justify-center p-5 text-[#F5EFE3] ${className}`}
    >
      {/* Double Biswar-inspired inner border */}
      <div className="pointer-events-none absolute inset-3 border border-[#F5EFE3]/45" />
      <div className="pointer-events-none absolute inset-4.5 border border-dashed border-[#C8A477]/65" />

      {/* Corner dots */}
      <span className="pointer-events-none absolute top-2 left-2 h-1.5 w-1.5 rounded-full bg-[#F5EFE3]/80" />
      <span className="pointer-events-none absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-[#F5EFE3]/80" />
      <span className="pointer-events-none absolute bottom-2 left-2 h-1.5 w-1.5 rounded-full bg-[#F5EFE3]/80" />
      <span className="pointer-events-none absolute bottom-2 right-2 h-1.5 w-1.5 rounded-full bg-[#F5EFE3]/80" />

      {/* Central motif SVG */}
      <svg
        viewBox="0 0 200 200"
        className={`${compact ? 'w-32 h-32' : 'w-44 h-44 sm:w-52 sm:h-52'} drop-shadow-sm`}
        fill="none"
        aria-hidden="true"
      >
        {/* Outer scalloped ring */}
        <circle cx="100" cy="100" r="82" stroke="#F5EFE3" strokeWidth="1.5" strokeOpacity="0.85" />
        <circle cx="100" cy="100" r="74" stroke="#C8A477" strokeWidth="1" strokeDasharray="3 4" />

        {motif === 'frame-chauk' && (
          <>
            <rect x="44" y="44" width="112" height="112" stroke="#F5EFE3" strokeWidth="2" />
            <rect x="56" y="56" width="88" height="88" stroke="#F5EFE3" strokeWidth="1.2" strokeOpacity="0.85" />
            <rect x="68" y="68" width="64" height="64" fill="#F5EFE3" fillOpacity="0.1" stroke="#C8A477" strokeWidth="1.4" />
            <path d="M100 32L106 44H94L100 32Z" fill="#F5EFE3" />
            <path d="M100 168L106 156H94L100 168Z" fill="#F5EFE3" />
            <path d="M32 100L44 94V106L32 100Z" fill="#F5EFE3" />
            <path d="M168 100L156 94V106L168 100Z" fill="#F5EFE3" />
            <circle cx="100" cy="100" r="10" stroke="#F5EFE3" strokeWidth="1.5" />
            <circle cx="100" cy="100" r="3" fill="#C8A477" />
          </>
        )}

        {motif === 'wall-clock' && (
          <>
            <circle cx="100" cy="100" r="62" stroke="#F5EFE3" strokeWidth="2" />
            <circle cx="100" cy="100" r="48" stroke="#C8A477" strokeWidth="1.2" />
            {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
              <circle
                key={deg}
                cx={100 + 55 * Math.cos((deg * Math.PI) / 180)}
                cy={100 + 55 * Math.sin((deg * Math.PI) / 180)}
                r={deg % 90 === 0 ? 3 : 1.7}
                fill="#F5EFE3"
              />
            ))}
            <line x1="100" y1="100" x2="100" y2="66" stroke="#F5EFE3" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="100" y1="100" x2="128" y2="112" stroke="#C8A477" strokeWidth="2" strokeLinecap="round" />
            <circle cx="100" cy="100" r="4.5" fill="#F5EFE3" />
          </>
        )}

        {motif === 'devotional-lotus' && (
          <>
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <g key={deg} transform={`rotate(${deg} 100 100)`}>
                <path
                  d="M100 38C108 55 110 72 100 84C90 72 92 55 100 38Z"
                  stroke="#F5EFE3"
                  strokeWidth="1.6"
                  fill="#F5EFE3"
                  fillOpacity="0.1"
                />
              </g>
            ))}
            <path d="M100 72L128 100L100 128L72 100L100 72Z" stroke="#C8A477" strokeWidth="1.5" />
            <circle cx="100" cy="100" r="14" stroke="#F5EFE3" strokeWidth="1.8" />
            <circle cx="100" cy="100" r="4.5" fill="#F5EFE3" />
          </>
        )}

        {motif === 'home-decor' && (
          <>
            <path d="M38 100L100 38L162 100L100 162L38 100Z" stroke="#F5EFE3" strokeWidth="1.8" />
            <rect x="64" y="64" width="72" height="72" stroke="#F5EFE3" strokeWidth="1.5" />
            <path d="M100 50L150 100L100 150L50 100L100 50Z" stroke="#C8A477" strokeWidth="1.3" />
            <circle cx="100" cy="100" r="16" stroke="#F5EFE3" strokeWidth="1.6" />
            <circle cx="100" cy="100" r="4" fill="#F5EFE3" />
          </>
        )}

        {motif === 'custom-gift' && (
          <>
            <rect x="52" y="52" width="96" height="96" rx="10" stroke="#F5EFE3" strokeWidth="1.8" />
            <path d="M52 100H148M100 52V148" stroke="#C8A477" strokeWidth="1.4" />
            <circle cx="100" cy="100" r="22" fill="#963A32" stroke="#F5EFE3" strokeWidth="1.8" />
            <path d="M100 84L116 100L100 116L84 100L100 84Z" stroke="#F5EFE3" strokeWidth="1.4" />
            <circle cx="100" cy="100" r="3.5" fill="#C8A477" />
          </>
        )}

        {(motif === 'traditional-chauk' || motif === 'hero-mandala') && (
          <>
            <path d="M100 30L170 100L100 170L30 100L100 30Z" stroke="#F5EFE3" strokeWidth="1.7" />
            <rect x="51" y="51" width="98" height="98" stroke="#F5EFE3" strokeWidth="1.5" />
            <path d="M100 51L149 100L100 149L51 100L100 51Z" stroke="#C8A477" strokeWidth="1.4" />
            <circle cx="100" cy="100" r="26" stroke="#F5EFE3" strokeWidth="1.6" />
            {[0, 90, 180, 270].map((deg) => (
              <g key={deg} transform={`rotate(${deg} 100 100)`}>
                <circle cx="100" cy="39" r="3" fill="#F5EFE3" />
                <circle cx="100" cy="63" r="2.2" fill="#C8A477" />
              </g>
            ))}
            <circle cx="100" cy="100" r="6" fill="#F5EFE3" />
          </>
        )}
      </svg>

      {label && (
        <span className="mt-3 text-center text-[11px] uppercase tracking-[0.18em] text-[#F5EFE3]/85 font-medium max-w-[90%]">
          {label}
        </span>
      )}
    </div>
  );
}

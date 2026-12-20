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
 * Handcrafted-style Kumaoni Ashtadal Kamal (8-petal lotus) Aipan emblem.
 */
export function AipanLogoMark({ className = 'h-10 w-10' }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Geru-red square tile */}
      <rect width="48" height="48" rx="10" fill="#8F2D25" />
      <rect
        x="3.5"
        y="3.5"
        width="41"
        height="41"
        rx="7.5"
        stroke="#FFFCF7"
        strokeOpacity="0.4"
        strokeWidth="1"
      />

      {/* Corner biswar rice-paste dots */}
      <circle cx="9.2" cy="9.2" r="1.25" fill="#FFFCF7" fillOpacity="0.85" />
      <circle cx="38.8" cy="9.2" r="1.25" fill="#FFFCF7" fillOpacity="0.85" />
      <circle cx="9.2" cy="38.8" r="1.25" fill="#FFFCF7" fillOpacity="0.85" />
      <circle cx="38.8" cy="38.8" r="1.25" fill="#FFFCF7" fillOpacity="0.85" />

      {/* 4 diagonal lotus petals (back layer) */}
      {[45, 135, 225, 315].map((deg) => (
        <g key={deg} transform={`rotate(${deg} 24 24)`}>
          <path
            d="M24 10.5C27.2 14 27.2 17.8 24 20.6C20.8 17.8 20.8 14 24 10.5Z"
            fill="#FFFCF7"
            fillOpacity="0.18"
            stroke="#FFFCF7"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </g>
      ))}

      {/* 4 cardinal lotus petals (front layer) */}
      {[0, 90, 180, 270].map((deg) => (
        <g key={deg} transform={`rotate(${deg} 24 24)`}>
          <path
            d="M24 7.8C28 12.2 28 16.8 24 20.4C20 16.8 20 12.2 24 7.8Z"
            fill="#8F2D25"
            stroke="#FFFCF7"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <circle cx="24" cy="14.2" r="1" fill="#FFFCF7" fillOpacity="0.9" />
        </g>
      ))}

      {/* Center bindi medallion */}
      <circle cx="24" cy="24" r="4.6" fill="#8F2D25" stroke="#FFFCF7" strokeWidth="1.3" />
      <circle cx="24" cy="24" r="1.8" fill="#FFFCF7" />
    </svg>
  );
}

/**
 * Stacked studio logo lockup with the Kumaoni Aipan lotus emblem.
 */
export function AipanWordmark({ inverted = false, showTagline = false, size = 'md' }) {
  const titleColor = inverted ? 'text-[#FFFCF7]' : 'text-[#231A15]';
  const subColor = inverted ? 'text-[#E2D7C6]' : 'text-[#8F2D25]';
  const taglineColor = inverted ? 'text-[#F6F1E7]/70' : 'text-[#5C493E]';
  const iconSize = size === 'lg' ? 'h-12 w-12' : 'h-10 w-10';
  const titleSize = size === 'lg' ? 'text-2xl' : 'text-[1.3rem]';

  return (
    <span className="inline-flex flex-col items-start select-none">
      <span className="inline-flex items-center gap-2.5 sm:gap-3">
        <AipanLogoMark className={`${iconSize} shrink-0`} />
        <span className="flex flex-col leading-none">
          <span className={`font-serif font-semibold tracking-tight ${titleSize} ${titleColor}`}>
            Kumoun
          </span>
          <span className={`mt-1 text-[11px] font-medium uppercase tracking-[0.2em] ${subColor}`}>
            Aipan Art
          </span>
        </span>
      </span>
      {showTagline && (
        <span className={`mt-2.5 text-xs ${taglineColor}`}>
          {BRAND.tagline}
        </span>
      )}
    </span>
  );
}

/**
 * Minimal three-dot separator inspired by Aipan dotwork.
 */
export function AipanDivider({ className = '', tone = 'dark' }) {
  const dot = tone === 'light' ? 'bg-[#F6F1E7]/60' : 'bg-[#8F2D25]/65';
  const line = tone === 'light' ? 'bg-[#F6F1E7]/20' : 'bg-[#E2D7C6]';

  return (
    <div className={`flex items-center justify-center gap-2.5 ${className}`} aria-hidden="true">
      <span className={`h-px flex-1 max-w-20 ${line}`} />
      <span className={`h-1 w-1 rounded-full ${dot}`} />
      <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />
      <span className={`h-1 w-1 rounded-full ${dot}`} />
      <span className={`h-px flex-1 max-w-20 ${line}`} />
    </div>
  );
}

/**
 * Faint concentric lotus mandala used as a decorative section watermark.
 */
export function AipanMandala({ className = '' }) {
  const petals = [0, 45, 90, 135, 180, 225, 270, 315];
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      stroke="currentColor"
      className={className}
      aria-hidden="true"
    >
      <circle cx="100" cy="100" r="96" strokeWidth="1" />
      <circle cx="100" cy="100" r="88" strokeWidth="1" strokeDasharray="2 6" />
      <circle cx="100" cy="100" r="62" strokeWidth="1" />
      <circle cx="100" cy="100" r="28" strokeWidth="1" />
      {petals.map((deg) => (
        <g key={deg} transform={`rotate(${deg} 100 100)`}>
          <path d="M100 24C112 44 112 60 100 74C88 60 88 44 100 24Z" strokeWidth="1.1" />
          <circle cx="100" cy="14" r="2" fill="currentColor" stroke="none" />
        </g>
      ))}
      <circle cx="100" cy="100" r="8" strokeWidth="1.2" />
      <circle cx="100" cy="100" r="2.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

/**
 * Fallback geometric Aipan composition used only if an image file fails to load.
 */
export function AipanArtworkFrame({
  motif = 'traditional-chauk',
  label,
  compact = false,
  className = '',
}) {
  return (
    <div
      className={`relative w-full h-full overflow-hidden aipan-geru-surface flex flex-col items-center justify-center p-5 text-[#FFFCF7] ${className}`}
    >
      <div className="pointer-events-none absolute inset-3 border border-[#FFFCF7]/40" />
      <svg
        viewBox="0 0 200 200"
        className={`${compact ? 'w-28 h-28' : 'w-40 h-40 sm:w-48 sm:h-48'}`}
        fill="none"
        aria-hidden="true"
      >
        <circle cx="100" cy="100" r="80" stroke="#FFFCF7" strokeWidth="1.5" strokeOpacity="0.8" />
        <circle cx="100" cy="100" r="70" stroke="#FFFCF7" strokeWidth="1" strokeDasharray="3 5" strokeOpacity="0.55" />

        {motif === 'wall-clock' ? (
          <>
            <circle cx="100" cy="100" r="56" stroke="#FFFCF7" strokeWidth="1.8" />
            <line x1="100" y1="100" x2="100" y2="66" stroke="#FFFCF7" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="100" y1="100" x2="128" y2="112" stroke="#FFFCF7" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="100" cy="100" r="4" fill="#FFFCF7" />
          </>
        ) : (
          <>
            <path d="M100 34L166 100L100 166L34 100L100 34Z" stroke="#FFFCF7" strokeWidth="1.6" />
            <rect x="56" y="56" width="88" height="88" stroke="#FFFCF7" strokeWidth="1.4" strokeOpacity="0.85" />
            <circle cx="100" cy="100" r="22" stroke="#FFFCF7" strokeWidth="1.5" />
            <circle cx="100" cy="100" r="5" fill="#FFFCF7" />
          </>
        )}
      </svg>

      {label && (
        <span className="mt-3 text-center text-xs text-[#FFFCF7]/85 max-w-[90%]">
          {label}
        </span>
      )}
    </div>
  );
}

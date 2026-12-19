import React from 'react';
import { BRAND } from '../../data/brand';

function MarqueeGroup({ hidden = false }) {
  const repeated = [...BRAND.marqueeItems, ...BRAND.marqueeItems];
  return (
    <div className="flex items-center shrink-0" aria-hidden={hidden || undefined}>
      {repeated.map((item, idx) => (
        <span
          key={`${item}-${idx}`}
          className="inline-flex items-center gap-8 pr-8 text-sm font-medium tracking-[0.02em] whitespace-nowrap"
        >
          <span>{item}</span>
          <span
            className="h-1.5 w-1.5 rounded-full bg-[#FFFCF7]/65 shrink-0"
            aria-hidden="true"
          />
        </span>
      ))}
    </div>
  );
}

/**
 * Smooth scrolling highlights strip placed between the hero and Selected work.
 */
export default function HighlightsMarquee() {
  return (
    <section
      className="aipan-marquee overflow-hidden bg-[#8F2D25] text-[#FFFCF7] py-3.5 select-none border-b border-[#71211B]"
      aria-label="Shipping and pricing highlights"
    >
      <div className="aipan-marquee-track">
        <MarqueeGroup />
        <MarqueeGroup hidden />
      </div>
    </section>
  );
}

import React from 'react';
import { AipanMandala } from './AipanMotifs';

/**
 * Shared page title band with a small eyebrow label and a soft Aipan watermark.
 */
export default function PageHeader({ eyebrow, title, description }) {
  return (
    <section className="relative overflow-hidden bg-[#F6F1E7] border-b border-[#E2D7C6] py-14 sm:py-20">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(143,45,37,0.07),transparent_55%)]"
        aria-hidden="true"
      />
      <AipanMandala className="pointer-events-none absolute -right-14 -top-16 h-64 w-64 sm:h-80 sm:w-80 text-[#8F2D25]/10" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {eyebrow && <p className="aipan-eyebrow">{eyebrow}</p>}
        <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-medium tracking-tight text-[#231A15] leading-[1.08]">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-xl text-base text-[#5C493E] leading-relaxed">{description}</p>
        )}
      </div>
    </section>
  );
}

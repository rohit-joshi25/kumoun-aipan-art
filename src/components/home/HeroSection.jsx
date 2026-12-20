import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ArtworkMedia from '../common/ArtworkMedia';
import { AipanMandala } from '../common/AipanMotifs';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#F6F1E7]">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(182,143,94,0.16),transparent_50%),radial-gradient(circle_at_88%_30%,rgba(143,45,37,0.08),transparent_45%)]"
        aria-hidden="true"
      />
      <AipanMandala className="pointer-events-none absolute -left-24 bottom-[-4.5rem] hidden sm:block h-72 w-72 text-[#8F2D25]/10" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Copy */}
          <div className="lg:col-span-5 space-y-6">
            <p className="aipan-eyebrow aipan-rise">Handmade in Pithoragarh, Uttarakhand</p>

            <h1 className="aipan-rise aipan-rise-delay-1 font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-medium tracking-tight text-[#231A15] leading-[1.06]">
              Hand-painted <span className="text-[#8F2D25]">Aipan art</span> from Kumaon.
            </h1>

            <p className="aipan-rise aipan-rise-delay-2 text-base sm:text-lg text-[#5C493E] leading-relaxed max-w-md">
              Photo frames, wall clocks, pooja thalis, and painted kalash pots made in Pithoragarh,
              Uttarakhand. Every piece is painted by hand and ordered directly on WhatsApp.
            </p>

            <div className="aipan-rise aipan-rise-delay-2 pt-1 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link to="/shop" className="btn-primary">
                <span>Browse artwork</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <Link
                to="/custom-order"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#231A15] border-b border-[#231A15]/40 pb-0.5 transition-colors hover:text-[#8F2D25] hover:border-[#8F2D25]"
              >
                <span>Order a custom piece</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="aipan-rise aipan-rise-delay-3 pt-6 border-t border-[#E2D7C6] grid grid-cols-3 max-w-lg">
              <div className="pr-2.5 sm:pr-5">
                <p className="font-serif text-sm sm:text-base font-medium text-[#231A15]">
                  Hand-Painted
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#5C493E]">
                  Crafted piece by piece
                </p>
              </div>
              <div className="border-l border-[#E2D7C6] px-2.5 sm:px-5">
                <p className="font-serif text-sm sm:text-base font-medium text-[#231A15]">
                  Personalised
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#5C493E]">
                  Names, dates &amp; blessings
                </p>
              </div>
              <div className="border-l border-[#E2D7C6] pl-2.5 sm:pl-5">
                <p className="font-serif text-sm sm:text-base font-medium text-[#231A15]">
                  Heritage
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#5C493E]">
                  Geru &amp; Biswar motifs
                </p>
              </div>
            </div>
          </div>

          {/* Photo pair */}
          <div className="aipan-rise aipan-rise-delay-2 lg:col-span-7">
            <div className="grid grid-cols-12 gap-3 sm:gap-4 items-end">
              <div className="col-span-8">
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[#EDE5D6] ring-1 ring-[#231A15]/5 shadow-[0_34px_60px_-34px_rgba(35,26,21,0.55)]">
                  <ArtworkMedia
                    image="/images/artwork/om-himalayan-peaks-vertical.jpeg"
                    webp={null}
                    alt="Hand-painted Om Aipan frame photographed against the Himalayan peaks of Uttarakhand"
                    motif="hero-mandala"
                    fallbackLabel="Om Aipan frame"
                    eager
                  />
                  <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 inline-flex items-center gap-2 rounded-full bg-[#FFFCF7]/95 px-3.5 py-2 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-[#231A15] shadow-lg backdrop-blur-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#8F2D25]" aria-hidden="true" />
                    Painted by hand
                  </div>
                </div>
              </div>
              <div className="col-span-4 space-y-3 sm:space-y-4">
                <div className="aspect-square overflow-hidden rounded-xl bg-[#EDE5D6] ring-1 ring-[#231A15]/5 shadow-[0_20px_36px_-24px_rgba(35,26,21,0.5)]">
                  <ArtworkMedia
                    image="/images/artwork/aipan-gear-clock-living-room.jpeg"
                    webp={null}
                    alt="Hand-painted crimson Aipan wall clock in a living room"
                    motif="wall-clock"
                    fallbackLabel="Aipan wall clock"
                    compact
                    eager
                  />
                </div>
                <div className="aspect-[4/5] overflow-hidden rounded-xl bg-[#EDE5D6] ring-1 ring-[#231A15]/5 shadow-[0_20px_36px_-24px_rgba(35,26,21,0.5)]">
                  <ArtworkMedia
                    image="/images/artwork/aipan-kalash-quartet-himalayas.jpeg"
                    webp={null}
                    alt="Four hand-painted Aipan kalash vessels photographed in the hills"
                    motif="home-decor"
                    fallbackLabel="Painted kalash"
                    compact
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

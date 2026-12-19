import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ArtworkMedia from '../common/ArtworkMedia';

export default function HeroSection() {
  return (
    <section className="bg-[#F6F1E7]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Copy */}
          <div className="lg:col-span-5 space-y-6">
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.35rem] font-medium tracking-tight text-[#231A15] leading-[1.08]">
              Hand-painted Aipan art from Kumaon.
            </h1>

            <p className="text-base sm:text-lg text-[#5C493E] leading-relaxed max-w-md">
              Photo frames, wall clocks, pooja thalis, and painted kalash pots made in Pithoragarh,
              Uttarakhand. Every piece is painted by hand and ordered directly on WhatsApp.
            </p>

            <div className="pt-1 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link
                to="/shop"
                className="inline-flex items-center justify-center rounded-full bg-[#8F2D25] px-7 py-3 text-sm font-medium text-[#FFFCF7] transition-colors hover:bg-[#71211B]"
              >
                Browse artwork
              </Link>

              <Link
                to="/custom-order"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#231A15] border-b border-[#231A15]/40 pb-0.5 transition-colors hover:text-[#8F2D25] hover:border-[#8F2D25]"
              >
                <span>Order a custom piece</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="pt-5 border-t border-[#E2D7C6] grid grid-cols-3 gap-4 max-w-lg">
              <div>
                <p className="font-serif text-base font-medium text-[#231A15]">Hand-Painted</p>
                <p className="mt-0.5 text-xs text-[#5C493E]">Crafted piece by piece</p>
              </div>
              <div>
                <p className="font-serif text-base font-medium text-[#231A15]">Personalised</p>
                <p className="mt-0.5 text-xs text-[#5C493E]">Names, dates &amp; blessings</p>
              </div>
              <div>
                <p className="font-serif text-base font-medium text-[#231A15]">Kumaon Heritage</p>
                <p className="mt-0.5 text-xs text-[#5C493E]">Geru &amp; Biswar motifs</p>
              </div>
            </div>
          </div>

          {/* Photo pair */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-12 gap-3 sm:gap-4 items-end">
              <div className="col-span-8">
                <div className="aspect-[4/5] overflow-hidden rounded-sm bg-[#EDE5D6]">
                  <ArtworkMedia
                    image="/images/artwork/om-himalayan-peaks-vertical.jpeg"
                    webp={null}
                    alt="Hand-painted Om Aipan frame photographed against the Himalayan peaks of Uttarakhand"
                    motif="hero-mandala"
                    fallbackLabel="Om Aipan frame"
                    eager
                  />
                </div>
              </div>
              <div className="col-span-4 space-y-3 sm:space-y-4">
                <div className="aspect-square overflow-hidden rounded-sm bg-[#EDE5D6]">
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
                <div className="aspect-[4/5] overflow-hidden rounded-sm bg-[#EDE5D6]">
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

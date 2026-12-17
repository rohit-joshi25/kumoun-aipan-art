import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import ArtworkMedia from '../common/ArtworkMedia';

/**
 * Editorial Hero Section.
 * To use a real photograph, place hero-aipan.webp / hero-aipan.jpg in public/images/
 * and set HERO_PHOTO below.
 */
const HERO_PHOTO = {
  image: '/images/artwork/om-himalayan-peaks-vertical.jpeg',
  webp: null,
  alt: 'Handcrafted Sacred Om Kumaoni Aipan artwork framed against the Himalayan peaks of Uttarakhand',
};

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#F5EFE3] border-b border-[#C8A477]/45">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Editorial Copy */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 border border-[#C8A477]/70 bg-white/75 px-3 sm:px-3.5 py-1.5 text-[10px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.2em] text-[#65483A]">
              <Sparkles className="w-3.5 h-3.5 shrink-0 text-[#963A32]" aria-hidden="true" />
              <span>Traditional Folk Art of Uttarakhand</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#2D1F18] leading-[1.08]">
              Art That Carries the Soul of Kumaon
            </h1>

            <p className="text-base sm:text-lg text-[#65483A] leading-relaxed max-w-xl">
              Discover the timeless beauty of traditional Aipan art, thoughtfully handcrafted into
              meaningful pieces for your home and loved ones.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row gap-3.5">
              <Link
                to="/shop"
                className="inline-flex items-center justify-center gap-2 bg-[#963A32] px-7 py-3.5 text-xs sm:text-sm font-medium uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#782B24]"
              >
                <span>Explore Our Collection</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <Link
                to="/custom-order"
                className="inline-flex items-center justify-center gap-2 border border-[#65483A]/45 bg-white px-7 py-3.5 text-xs sm:text-sm font-medium uppercase tracking-[0.15em] text-[#2D1F18] transition-colors hover:border-[#963A32] hover:text-[#963A32]"
              >
                <span>Customise Your Artwork</span>
              </Link>
            </div>

            <div className="pt-4 border-t border-[#C8A477]/35 grid grid-cols-3 gap-4 max-w-lg text-xs text-[#65483A]">
              <div>
                <p className="font-serif text-base font-semibold text-[#2D1F18]">Hand-Painted</p>
                <p className="mt-0.5">Crafted piece by piece</p>
              </div>
              <div>
                <p className="font-serif text-base font-semibold text-[#2D1F18]">Personalised</p>
                <p className="mt-0.5">Names, dates &amp; blessings</p>
              </div>
              <div>
                <p className="font-serif text-base font-semibold text-[#2D1F18]">Kumaon Heritage</p>
                <p className="mt-0.5">Geru &amp; Biswar motifs</p>
              </div>
            </div>
          </div>

          {/* Framed Artwork Showcase */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-lg lg:max-w-none bg-white p-3 sm:p-4 border border-[#C8A477]/60 shadow-sm">
              <div className="aspect-[4/5] sm:aspect-[5/6] overflow-hidden">
                <ArtworkMedia
                  image={HERO_PHOTO.image}
                  webp={HERO_PHOTO.webp}
                  alt={HERO_PHOTO.alt}
                  motif="hero-mandala"
                  fallbackLabel="Kumoun Aipan Art • Traditional Chauk Motif"
                  eager
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-[#65483A] px-1">
                <span>Where Tradition Meets Creativity</span>
                <span>Uttarakhand</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

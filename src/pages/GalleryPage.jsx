import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, MessageCircle, X } from 'lucide-react';
import Seo from '../components/common/Seo';
import PageHeader from '../components/common/PageHeader';
import ArtworkMedia from '../components/common/ArtworkMedia';
import { GALLERY_ITEMS } from '../data/gallery';
import { CATEGORIES } from '../data/categories';
import { buildGeneralEnquiryWhatsAppUrl } from '../utils/whatsapp';

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const visibleItems =
    selectedCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
    );
  }, [visibleItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % visibleItems.length
    );
  }, [visibleItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    function onKeyDown(e) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activeItem = lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  return (
    <>
      <Seo
        title="Gallery"
        description="Photos of hand-painted Aipan frames, wall clocks, pooja thalis, kalash pots, and custom gifts from Pithoragarh."
        path="/gallery"
      />

      <PageHeader
        eyebrow="Portfolio"
        title="Gallery"
        description="Finished frames, clocks, thalis, and custom pieces photographed in Pithoragarh. Click any photo to see it larger."
      />

      <section className="bg-[#FFFCF7] py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-10">
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setLightboxIndex(null);
              }}
              className={`rounded-full px-4 py-2 text-sm font-medium border transition-colors cursor-pointer ${
                selectedCategory === 'All'
                  ? 'bg-[#8F2D25] text-[#FFFCF7] border-[#8F2D25] shadow-[0_10px_18px_-12px_rgba(143,45,37,0.8)]'
                  : 'bg-[#F6F1E7] text-[#231A15] border-[#E2D7C6] hover:border-[#8F2D25] hover:text-[#8F2D25]'
              }`}
            >
              All
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat.name);
                  setLightboxIndex(null);
                }}
                className={`rounded-full px-4 py-2 text-sm font-medium border transition-colors cursor-pointer ${
                  selectedCategory === cat.name
                    ? 'bg-[#8F2D25] text-[#FFFCF7] border-[#8F2D25] shadow-[0_10px_18px_-12px_rgba(143,45,37,0.8)]'
                    : 'bg-[#F6F1E7] text-[#231A15] border-[#E2D7C6] hover:border-[#8F2D25] hover:text-[#8F2D25]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Masonry Gallery */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-8">
            {visibleItems.map((item, idx) => {
              const aspectClass =
                item.aspect === 'tall'
                  ? 'aspect-[3/4]'
                  : item.aspect === 'wide'
                  ? 'aspect-[4/3]'
                  : 'aspect-square';

              return (
                <figure key={item.id} className="break-inside-avoid group">
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`Open ${item.title}`}
                    className={`block w-full ${aspectClass} overflow-hidden rounded-xl bg-[#EDE5D6] cursor-pointer text-left ring-1 ring-[#E2D7C6]/70 shadow-[0_18px_36px_-28px_rgba(35,26,21,0.5)] transition-shadow duration-300 group-hover:shadow-[0_24px_44px_-24px_rgba(35,26,21,0.42)]`}
                  >
                    <ArtworkMedia
                      image={item.image}
                      webp={item.webp}
                      alt={item.alt}
                      motif={item.motif}
                      fallbackLabel={item.title}
                      compact
                      imgClassName="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </button>

                  <figcaption className="pt-3">
                    <h2 className="font-serif text-lg font-medium text-[#231A15] transition-colors group-hover:text-[#8F2D25]">
                      {item.title}
                    </h2>
                    <p className="mt-0.5 text-sm text-[#5C493E] leading-relaxed">{item.caption}</p>
                  </figcaption>
                </figure>
              );
            })}
          </div>

          <div className="mt-16 rounded-2xl border border-[#E2D7C6] bg-[#F6F1E7] px-6 py-7 sm:px-9 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="aipan-eyebrow">Made to order</p>
              <p className="mt-2 text-base text-[#231A15]">
                Want something similar made in your size or with your own photo?
              </p>
            </div>
            <Link to="/custom-order" className="btn-primary shrink-0">
              Ask for a custom piece
            </Link>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-[#1C130F]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={closeLightbox}
        >
          <div
            className="aipan-rise relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#FFFCF7] p-4 sm:p-6 shadow-2xl ring-1 ring-[#FFFCF7]/10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close lightbox"
              className="absolute top-3 right-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F6F1E7] text-[#231A15] shadow-sm cursor-pointer transition-colors hover:bg-[#8F2D25] hover:text-[#FFFCF7]"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-7 aspect-square rounded-xl bg-[#EDE5D6] overflow-hidden">
                <ArtworkMedia
                  image={activeItem.image}
                  webp={activeItem.webp}
                  alt={activeItem.alt}
                  motif={activeItem.motif}
                  fallbackLabel={activeItem.title}
                  imgClassName="w-full h-full object-contain"
                  eager
                />
              </div>

              <div className="md:col-span-5 space-y-4">
                <p className="text-sm text-[#8F2D25] font-medium">{activeItem.category}</p>
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#231A15]">
                  {activeItem.title}
                </h2>
                <p className="text-sm text-[#5C493E] leading-relaxed">{activeItem.caption}</p>

                <a
                  href={buildGeneralEnquiryWhatsAppUrl({
                    subject: `Gallery Piece: ${activeItem.title}`,
                    message: `Namaste, I saw "${activeItem.title}" in your gallery and wanted to ask about ordering a similar piece.`,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#8F2D25] px-5 py-2.5 text-sm font-medium text-[#FFFCF7] hover:bg-[#71211B] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Ask on WhatsApp</span>
                </a>

                {visibleItems.length > 1 && (
                  <div className="pt-4 border-t border-[#E2D7C6] flex items-center justify-between">
                    <button
                      type="button"
                      onClick={showPrev}
                      className="inline-flex items-center gap-1 rounded-full border border-[#E2D7C6] px-3.5 py-1.5 text-sm text-[#231A15] hover:border-[#8F2D25] cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Prev</span>
                    </button>
                    <span className="text-xs text-[#5C493E]">
                      {lightboxIndex + 1} / {visibleItems.length}
                    </span>
                    <button
                      type="button"
                      onClick={showNext}
                      className="inline-flex items-center gap-1 rounded-full border border-[#E2D7C6] px-3.5 py-1.5 text-sm text-[#231A15] hover:border-[#8F2D25] cursor-pointer"
                    >
                      <span>Next</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Expand, MessageCircle, X } from 'lucide-react';
import Seo from '../components/common/Seo';
import ArtworkMedia from '../components/common/ArtworkMedia';
import { AipanDivider } from '../components/common/AipanMotifs';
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
        description="Explore our masonry gallery of traditional Kumaoni Aipan artwork, personalised photo frames, devotional mandalas, and custom pieces."
        path="/gallery"
      />

      <section className="bg-[#FAF7F1] border-b border-[#C8A477]/45 py-14 sm:py-18">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs uppercase tracking-[0.22em] text-[#963A32] font-medium">
            Visual Archive
          </p>
          <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold text-[#2D1F18]">
            Artwork &amp; Craft Gallery
          </h1>
          <p className="mt-3 text-base text-[#65483A] leading-relaxed">
            Browse traditional patterns, framed creations, and bespoke commissions. Click any piece
            to view it up close.
          </p>
          <AipanDivider className="mt-7" />
        </div>
      </section>

      <section className="bg-[#F5EFE3] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2.5 mb-10">
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setLightboxIndex(null);
              }}
              className={`px-4 py-2 text-xs uppercase tracking-[0.14em] font-medium border transition-colors cursor-pointer ${
                selectedCategory === 'All'
                  ? 'bg-[#963A32] text-white border-[#963A32]'
                  : 'bg-white text-[#2D1F18] border-[#C8A477]/50 hover:border-[#963A32]'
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
                className={`px-4 py-2 text-xs uppercase tracking-[0.14em] font-medium border transition-colors cursor-pointer ${
                  selectedCategory === cat.name
                    ? 'bg-[#963A32] text-white border-[#963A32]'
                    : 'bg-white text-[#2D1F18] border-[#C8A477]/50 hover:border-[#963A32]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Masonry Gallery */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {visibleItems.map((item, idx) => {
              const aspectClass =
                item.aspect === 'tall'
                  ? 'aspect-[3/4]'
                  : item.aspect === 'wide'
                  ? 'aspect-[4/3]'
                  : 'aspect-square';

              return (
                <figure
                  key={item.id}
                  className="break-inside-avoid bg-white border border-[#C8A477]/45 p-3 group"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`Open ${item.title} in lightbox`}
                    className={`relative block w-full ${aspectClass} overflow-hidden bg-[#FAF7F1] cursor-pointer text-left`}
                  >
                    <ArtworkMedia
                      image={item.image}
                      webp={item.webp}
                      alt={item.alt}
                      motif={item.motif}
                      fallbackLabel={item.title}
                      compact
                      imgClassName="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex h-9 w-9 items-center justify-center bg-[#2D1F18]/80 text-[#F5EFE3] opacity-90 group-hover:bg-[#963A32] transition-colors">
                      <Expand className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </button>

                  <figcaption className="pt-3 px-1 pb-1">
                    <p className="text-[11px] uppercase tracking-[0.15em] text-[#963A32]">
                      {item.category}
                    </p>
                    <h2 className="mt-1 font-serif text-xl font-semibold text-[#2D1F18]">
                      {item.title}
                    </h2>
                    <p className="mt-1 text-xs text-[#65483A] leading-relaxed">{item.caption}</p>
                  </figcaption>
                </figure>
              );
            })}
          </div>

          <div className="mt-14 text-center">
            <Link
              to="/custom-order"
              className="inline-flex items-center gap-2 bg-[#963A32] px-7 py-3.5 text-xs uppercase tracking-[0.15em] font-medium text-white hover:bg-[#782B24] transition-colors"
            >
              Commission a Similar Piece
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
          className="fixed inset-0 z-50 bg-[#2D1F18]/90 flex items-center justify-center p-4 sm:p-6"
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#FAF7F1] border border-[#C8A477] p-4 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close lightbox"
              className="absolute top-3 right-3 z-10 inline-flex h-10 w-10 items-center justify-center bg-white border border-[#C8A477]/60 text-[#2D1F18] hover:text-[#963A32] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-7 aspect-square bg-white border border-[#C8A477]/45 p-2 overflow-hidden">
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
                <p className="text-xs uppercase tracking-[0.18em] text-[#963A32] font-medium">
                  {activeItem.category}
                </p>
                <h2 className="font-serif text-3xl font-semibold text-[#2D1F18]">
                  {activeItem.title}
                </h2>
                <p className="text-sm text-[#65483A] leading-relaxed">{activeItem.caption}</p>

                <a
                  href={buildGeneralEnquiryWhatsAppUrl({
                    subject: `Gallery Piece Enquiry: ${activeItem.title}`,
                    message: `I saw "${activeItem.title}" (${activeItem.category}) in your gallery and would like to enquire about ordering a similar piece.`,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#963A32] px-5 py-3 text-xs uppercase tracking-[0.14em] font-medium text-white hover:bg-[#782B24] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </a>

                {visibleItems.length > 1 && (
                  <div className="pt-4 border-t border-[#C8A477]/35 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={showPrev}
                      className="inline-flex items-center gap-1.5 border border-[#C8A477]/60 bg-white px-3.5 py-2 text-xs uppercase tracking-[0.12em] text-[#2D1F18] hover:border-[#963A32] cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Prev</span>
                    </button>
                    <span className="text-xs text-[#65483A]">
                      {lightboxIndex + 1} / {visibleItems.length}
                    </span>
                    <button
                      type="button"
                      onClick={showNext}
                      className="inline-flex items-center gap-1.5 border border-[#C8A477]/60 bg-white px-3.5 py-2 text-xs uppercase tracking-[0.12em] text-[#2D1F18] hover:border-[#963A32] cursor-pointer"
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

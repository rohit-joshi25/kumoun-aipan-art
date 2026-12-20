import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Quote, Send } from 'lucide-react';
import { InstagramIcon, AipanMandala } from '../common/AipanMotifs';
import ArtworkMedia from '../common/ArtworkMedia';
import { BRAND } from '../../data/brand';
import { GALLERY_ITEMS } from '../../data/gallery';
import { TESTIMONIALS } from '../../data/testimonials';
import { buildGeneralEnquiryWhatsAppUrl } from '../../utils/whatsapp';

/**
 * Custom orders callout featuring real artwork photography.
 */
export function PersonalisedPromoSection() {
  return (
    <section className="relative overflow-hidden aipan-geru-surface text-[#FFFCF7] py-16 sm:py-22">
      <AipanMandala className="pointer-events-none absolute -right-24 -bottom-28 h-96 w-96 text-[#FFFCF7]/10" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="aipan-eyebrow aipan-eyebrow-light">Custom commissions</p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-tight tracking-tight">
              Want a name, date, or family photo painted in Aipan?
            </h2>
            <p className="text-base text-[#FFFCF7]/85 leading-relaxed max-w-lg">
              We take custom orders for wedding and anniversary frames, baby milestone collages,
              Griha Pravesh gifts, Karwa Chauth sets, and custom wall sizes. Send a photo or idea
              and we will share options and pricing on WhatsApp.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-5">
              <Link to="/custom-order" className="btn-light">
                <span>Start a custom order</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/shop?category=personalised-photo-frames"
                className="text-sm font-medium text-[#FFFCF7] border-b border-[#FFFCF7]/50 pb-0.5 hover:border-[#FFFCF7] transition-colors"
              >
                See photo frames
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="aspect-[4/5] overflow-hidden rounded-xl bg-[#71211B] ring-1 ring-[#FFFCF7]/15 shadow-[0_26px_46px_-28px_rgba(35,26,21,0.7)]">
                <ArtworkMedia
                  image="/images/artwork/karwa-chauth-aipan-thali-set.jpeg"
                  webp={null}
                  alt="Matching hand-painted Karwa Chauth Aipan thali, kalash, and sieve set"
                  motif="custom-gift"
                  fallbackLabel="Custom gift set"
                  compact
                />
              </div>
              <div className="aspect-[4/5] overflow-hidden rounded-xl bg-[#71211B] ring-1 ring-[#FFFCF7]/15 shadow-[0_26px_46px_-28px_rgba(35,26,21,0.7)] mt-6 sm:mt-10">
                <ArtworkMedia
                  image="/images/artwork/newborn-milestone-aipan-frame.jpeg"
                  webp={null}
                  alt="Custom baby milestone five-photo Aipan frame"
                  motif="frame-chauk"
                  fallbackLabel="Baby milestone frame"
                  compact
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Combined, grounded story about Kumaoni Aipan and how these pieces are painted.
 */
export function CulturalHeritageSection() {
  return (
    <section className="bg-[#FFFCF7] py-16 sm:py-22 border-b border-[#E2D7C6]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-5">
            <div className="relative">
              <div
                className="absolute -bottom-4 -right-4 h-full w-full rounded-xl border border-[#8F2D25]/20"
                aria-hidden="true"
              />
              <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[#EDE5D6] ring-1 ring-[#231A15]/5 shadow-[0_30px_55px_-34px_rgba(35,26,21,0.5)]">
                <ArtworkMedia
                  image="/images/artwork/ganesha-white-easel-mountains.jpeg"
                  webp={null}
                  alt="Red-on-white Ganesha Aipan frame on a wooden easel against the Kumaon hills"
                  motif="devotional-lotus"
                  fallbackLabel="Aipan frame in Pithoragarh"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5 max-w-xl">
            <p className="aipan-eyebrow">The tradition</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#231A15] leading-tight tracking-tight">
              A Kumaoni household tradition, painted for everyday walls
            </h2>
            <p className="text-base text-[#5C493E] leading-relaxed">
              In Kumaon, Aipan is traditionally painted on doorways, courtyards, and prayer
              corners before festivals, weddings, and family ceremonies. The base is warm red earth
              (<strong className="font-medium text-[#231A15]">geru</strong>), and the white lines
              and dots are drawn by hand with ground rice paste (
              <strong className="font-medium text-[#231A15]">biswar</strong>).
            </p>
            <p className="text-base text-[#5C493E] leading-relaxed">
              From our home in Aincholi, Pithoragarh, we paint those familiar patterns onto sturdy
              frames, wall clocks, pooja thalis, and kalash pots so they last beyond a single
              festival. No mass prints or stickers: every border, lotus petal, and mirror dot is
              placed by hand.
            </p>
            <div className="pt-2">
              <Link
                to="/our-story"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#8F2D25] hover:text-[#71211B] transition-colors"
              >
                <span>Read more about Aipan motifs</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Only renders when real customer testimonials exist. No empty "coming soon" box.
 */
export function TestimonialsSection() {
  if (TESTIMONIALS.length === 0) {
    return null;
  }

  return (
    <section className="bg-[#F6F1E7] py-16 sm:py-20 border-b border-[#E2D7C6]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#231A15]">
          Customer notes
        </h2>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((review) => (
            <blockquote
              key={review.id}
              className="flex flex-col justify-between border-t border-[#231A15]/20 pt-5"
            >
              <div>
                <Quote className="w-5 h-5 text-[#8F2D25]/60" aria-hidden="true" />
                <p className="mt-3 font-serif text-lg italic text-[#231A15] leading-relaxed">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>
              <footer className="mt-5 text-xs text-[#5C493E]">
                <span className="font-medium text-[#231A15]">{review.name}</span>
                {review.location ? `, ${review.location}` : ''}
                {review.productName ? <span className="block mt-0.5">{review.productName}</span> : null}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Tight edge-to-edge photo wall linked to Instagram and full gallery.
 */
export function InstagramGallerySection() {
  const previewItems = GALLERY_ITEMS.slice(0, 6);

  return (
    <section className="bg-[#F6F1E7] py-16 sm:py-20 border-b border-[#E2D7C6]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="aipan-eyebrow">From the studio</p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#231A15]">
              More from Instagram
            </h2>
            <p className="mt-2 text-sm text-[#5C493E]">
              Photos from Pithoragarh, finished pieces, and recent custom orders.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#231A15] hover:text-[#8F2D25] transition-colors"
            >
              <InstagramIcon className="w-4 h-4" />
              <span>{BRAND.instagramHandle}</span>
            </a>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#8F2D25] hover:text-[#71211B] transition-colors"
            >
              <span>Full gallery</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {previewItems.map((item) => (
            <Link
              key={item.id}
              to="/gallery"
              className="group relative aspect-square rounded-lg bg-[#EDE5D6] overflow-hidden ring-1 ring-[#E2D7C6]/70 shadow-[0_16px_34px_-28px_rgba(35,26,21,0.55)] transition-shadow duration-300 hover:shadow-[0_22px_40px_-24px_rgba(35,26,21,0.45)]"
              aria-label={`View ${item.title} in gallery`}
            >
              <ArtworkMedia
                image={item.image}
                webp={item.webp}
                alt={item.alt}
                motif={item.motif}
                fallbackLabel={item.title}
                compact
                imgClassName="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span
                className="absolute inset-0 flex items-center justify-center bg-[#231A15]/0 transition-colors duration-300 group-hover:bg-[#231A15]/30"
                aria-hidden="true"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FFFCF7]/95 text-[#231A15] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <InstagramIcon className="w-4 h-4" />
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Simple, open two-column WhatsApp enquiry section.
 */
export function EnquiryNewsletterSection() {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) return;
    const url = buildGeneralEnquiryWhatsAppUrl({
      name: name.trim(),
      contact: contact.trim(),
      subject: 'Artwork Enquiry',
      message: message.trim() || 'Namaste, please share available pieces and prices.',
    });
    setSubmittedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="bg-[#FFFCF7] py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="aipan-eyebrow">Get in touch</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#231A15]">
              Have a question about a piece?
            </h2>
            <p className="text-base text-[#5C493E] leading-relaxed">
              Prices depend on size, framing, and custom details. Message us on WhatsApp and we
              will reply with options, making time, and shipping details.
            </p>
            <div className="pt-2 space-y-2 text-sm text-[#231A15]">
              <p>
                <span className="text-[#5C493E]">WhatsApp:</span>{' '}
                <a
                  href={buildGeneralEnquiryWhatsAppUrl({
                    subject: 'Direct Chat',
                    message: 'Namaste, I wanted to ask about an Aipan piece.',
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium hover:text-[#8F2D25] transition-colors"
                >
                  {BRAND.whatsappDisplay}
                </a>
              </p>
              <p>
                <span className="text-[#5C493E]">Email:</span>{' '}
                <a
                  href={`mailto:${BRAND.email}`}
                  className="font-medium hover:text-[#8F2D25] transition-colors break-all"
                >
                  {BRAND.email}
                </a>
              </p>
              <p>
                <span className="text-[#5C493E]">From:</span> {BRAND.region}
              </p>
            </div>
            <div className="pt-2">
              <a
                href={buildGeneralEnquiryWhatsAppUrl({
                  subject: 'Direct Chat',
                  message: 'Namaste, I wanted to ask about an Aipan piece.',
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#8F2D25] hover:text-[#71211B]"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Open WhatsApp directly</span>
              </a>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="aipan-card lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 sm:p-8"
          >
            <div>
              <label htmlFor="home-enquiry-name" className="block text-sm text-[#231A15] mb-1.5">
                Your name *
              </label>
              <input
                id="home-enquiry-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="aipan-field"
              />
            </div>

            <div>
              <label htmlFor="home-enquiry-contact" className="block text-sm text-[#231A15] mb-1.5">
                Phone or email *
              </label>
              <input
                id="home-enquiry-contact"
                type="text"
                required
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="Your WhatsApp number or email"
                className="aipan-field"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="home-enquiry-message" className="block text-sm text-[#231A15] mb-1.5">
                Message
              </label>
              <textarea
                id="home-enquiry-message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us which piece you liked, preferred size, or occasion..."
                className="aipan-field"
              />
            </div>

            <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-4 pt-1">
              <button type="submit" className="btn-primary cursor-pointer">
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>Send on WhatsApp</span>
              </button>

              {submittedUrl && (
                <p className="text-sm text-[#8F2D25]">
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline font-medium"
                  >
                    Click here if WhatsApp didn&apos;t open
                  </a>
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

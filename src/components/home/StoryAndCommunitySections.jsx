import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Quote, Send } from 'lucide-react';
import { InstagramIcon } from '../common/AipanMotifs';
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
    <section className="aipan-geru-surface text-[#FFFCF7] py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-tight">
              Want a name, date, or family photo painted in Aipan?
            </h2>
            <p className="text-base text-[#FFFCF7]/85 leading-relaxed max-w-lg">
              We take custom orders for wedding and anniversary frames, baby milestone collages,
              Griha Pravesh gifts, Karwa Chauth sets, and custom wall sizes. Send a photo or idea
              and we will share options and pricing on WhatsApp.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-5">
              <Link
                to="/custom-order"
                className="inline-flex items-center gap-2 rounded-full bg-[#FFFCF7] px-7 py-3 text-sm font-medium text-[#231A15] hover:bg-[#F6F1E7] transition-colors"
              >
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
              <div className="aspect-[4/5] overflow-hidden rounded-sm bg-[#71211B]">
                <ArtworkMedia
                  image="/images/artwork/karwa-chauth-aipan-thali-set.jpeg"
                  webp={null}
                  alt="Matching hand-painted Karwa Chauth Aipan thali, kalash, and sieve set"
                  motif="custom-gift"
                  fallbackLabel="Custom gift set"
                  compact
                />
              </div>
              <div className="aspect-[4/5] overflow-hidden rounded-sm bg-[#71211B] mt-6 sm:mt-10">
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
            <div className="aspect-[4/5] overflow-hidden rounded-sm bg-[#EDE5D6]">
              <ArtworkMedia
                image="/images/artwork/ganesha-white-easel-mountains.jpeg"
                webp={null}
                alt="Red-on-white Ganesha Aipan frame on a wooden easel against the Kumaon hills"
                motif="devotional-lotus"
                fallbackLabel="Aipan frame in Pithoragarh"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5 max-w-xl">
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#231A15] leading-tight">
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
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#231A15]">
              More from Instagram
            </h2>
            <p className="mt-1 text-sm text-[#5C493E]">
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

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {previewItems.map((item) => (
            <Link
              key={item.id}
              to="/gallery"
              className="group relative aspect-square rounded-sm bg-[#EDE5D6] overflow-hidden"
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
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#231A15]">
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

          <form onSubmit={handleSubmit} className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                className="w-full rounded-sm bg-[#F6F1E7] border border-[#E2D7C6] px-4 py-3 text-sm text-[#231A15] focus:border-[#8F2D25] focus:bg-[#FFFCF7] focus:outline-none"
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
                className="w-full rounded-sm bg-[#F6F1E7] border border-[#E2D7C6] px-4 py-3 text-sm text-[#231A15] focus:border-[#8F2D25] focus:bg-[#FFFCF7] focus:outline-none"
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
                className="w-full rounded-sm bg-[#F6F1E7] border border-[#E2D7C6] px-4 py-3 text-sm text-[#231A15] focus:border-[#8F2D25] focus:bg-[#FFFCF7] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-4 pt-1">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#8F2D25] px-7 py-3 text-sm font-medium text-[#FFFCF7] hover:bg-[#71211B] transition-colors cursor-pointer"
              >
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

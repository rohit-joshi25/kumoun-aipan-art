import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Brush,
  Compass,
  HeartHandshake,
  Layers,
  MessageCircle,
  Quote,
  Send,
} from 'lucide-react';
import { AipanDivider, InstagramIcon } from '../common/AipanMotifs';
import ArtworkMedia from '../common/ArtworkMedia';
import { BRAND } from '../../data/brand';
import { GALLERY_ITEMS } from '../../data/gallery';
import { TESTIMONIALS } from '../../data/testimonials';
import { buildGeneralEnquiryWhatsAppUrl } from '../../utils/whatsapp';

const CRAFT_PILLARS = [
  {
    icon: Layers,
    step: '01',
    title: 'Grounded Surface Preparation',
    text: 'Every panel, frame, or plaque begins with a carefully prepared base echoing traditional geru-red earth tones.',
  },
  {
    icon: Compass,
    step: '02',
    title: 'Sacred Motif Layout',
    text: 'Proportions and concentric Chauk geometries are measured by hand so borders and central symbols breathe harmoniously.',
  },
  {
    icon: Brush,
    step: '03',
    title: 'Delicate Hand-Painted Detailing',
    text: 'Fine strokes, Vasudhara lines, and rhythmic biswar-inspired dotwork are painted patiently without mass stencils.',
  },
  {
    icon: HeartHandshake,
    step: '04',
    title: 'Mindful Finishing & Personalisation',
    text: 'Custom names, dates, and protective finishing are completed before careful packaging for safe arrival.',
  },
];

/**
 * Section 7: Our Craftsmanship
 */
export function CraftsmanshipSection() {
  return (
    <section className="bg-white py-16 sm:py-24 border-b border-[#C8A477]/35">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.22em] text-[#963A32] font-medium">
            Our Craftsmanship
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#2D1F18]">
            Slow, Deliberate, Entirely Handmade
          </h2>
          <p className="mt-3 text-base text-[#65483A] leading-relaxed">
            Each creation is painted individually with steady hands and reverence for the visual
            grammar passed down in Kumaoni households.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CRAFT_PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="bg-[#FAF7F1] border border-[#C8A477]/45 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center bg-[#963A32] text-[#F5EFE3]">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="font-serif text-2xl font-semibold text-[#C8A477]">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="mt-5 font-serif text-xl font-semibold text-[#2D1F18]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#65483A] leading-relaxed">{item.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/**
 * Section 8: Personalised Artwork Promotional Section
 */
export function PersonalisedPromoSection() {
  return (
    <section className="aipan-geru-surface text-[#F5EFE3] py-16 sm:py-24 border-b border-[#C8A477]/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs uppercase tracking-[0.22em] text-[#C8A477] font-medium">
              Bespoke Commissions &amp; Gifting
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight">
              Customise an Artwork Around Your Story
            </h2>
            <p className="text-base sm:text-lg text-[#F5EFE3]/85 leading-relaxed max-w-2xl">
              From wedding blessing photo frames and Griha Pravesh nameplates to custom-sized
              mandala panels, we work directly with you to tailor names, dates, motifs, and
              proportions.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                to="/custom-order"
                className="inline-flex items-center gap-2 bg-[#F5EFE3] px-7 py-3.5 text-xs sm:text-sm font-medium uppercase tracking-[0.15em] text-[#2D1F18] hover:bg-white transition-colors"
              >
                <span>Start a Custom Order</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/shop?category=personalised-photo-frames"
                className="inline-flex items-center gap-2 border border-[#F5EFE3]/60 px-7 py-3.5 text-xs sm:text-sm font-medium uppercase tracking-[0.15em] text-[#F5EFE3] hover:border-[#C8A477] hover:text-[#C8A477] transition-colors"
              >
                <span>See Photo Frames</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-[#2D1F18]/45 border border-[#C8A477]/50 p-6 sm:p-8 space-y-4">
              <h3 className="font-serif text-2xl font-semibold text-[#F5EFE3]">
                What You Can Personalise
              </h3>
              <ul className="space-y-3 text-sm text-[#F5EFE3]/85">
                <li className="border-b border-[#C8A477]/25 pb-2.5">
                  • Family surnames, couple names &amp; ceremonial dates
                </li>
                <li className="border-b border-[#C8A477]/25 pb-2.5">
                  • Choice of sacred motifs (Laxmi Chauk, Swastik, Ashtadal Kamal)
                </li>
                <li className="border-b border-[#C8A477]/25 pb-2.5">
                  • Preferred wall dimensions &amp; orientation
                </li>
                <li>• Dedicated gifting messages for weddings &amp; housewarmings</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Section 9: Cultural Heritage / About Kumaoni Aipan
 */
export function CulturalHeritageSection() {
  return (
    <section className="bg-[#FAF7F1] py-16 sm:py-24 border-b border-[#C8A477]/35">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <div className="bg-white p-3.5 border border-[#C8A477]/55">
              <div className="aspect-square overflow-hidden">
                <ArtworkMedia
                  image="/images/artwork/ganesha-white-easel-mountains.jpeg"
                  webp={null}
                  alt="Traditional Kumaoni Aipan Ganesha artwork on a wooden easel against the Himalayan hills"
                  motif="devotional-lotus"
                  fallbackLabel="Ashtadal Kamal • Traditional Heritage Motif"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs uppercase tracking-[0.22em] text-[#963A32] font-medium">
              Cultural Heritage
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#2D1F18] leading-tight">
              The Living Tradition of Kumaoni Aipan
            </h2>
            <p className="text-base text-[#65483A] leading-relaxed">
              Originating in the Kumaon region of Uttarakhand, <em className="font-serif text-lg">Aipan</em>{' '}
              is a ritualistic folk art form traditionally painted by women on freshly plastered
              red clay (<strong className="font-medium text-[#2D1F18]">geru</strong>) surfaces using
              ground rice paste (<strong className="font-medium text-[#2D1F18]">biswar</strong>).
            </p>
            <p className="text-base text-[#65483A] leading-relaxed">
              Each pattern carries meaning: <em>Vasudhara</em> lines invoke abundance,{' '}
              <em>Laxmi Paduka</em> welcomes auspiciousness at the doorway, and sacred{' '}
              <em>Chauk</em> diagrams mark weddings, festivals, and prayers. Our studio translates
              these cherished motifs onto enduring pieces designed for everyday living.
            </p>
            <div className="pt-2">
              <Link
                to="/our-story"
                className="inline-flex items-center gap-2 border border-[#963A32] px-6 py-3 text-xs uppercase tracking-[0.16em] font-medium text-[#963A32] hover:bg-[#963A32] hover:text-white transition-colors"
              >
                <span>Read Our Story</span>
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
 * Section 10: Customer Testimonials (Honest, zero fabricated reviews)
 */
export function TestimonialsSection() {
  const shareFeedbackUrl = buildGeneralEnquiryWhatsAppUrl({
    subject: 'Collector Review / Feedback',
    message: 'Namaste, I would like to share feedback on my Kumoun Aipan Art piece:',
  });

  return (
    <section className="bg-white py-16 sm:py-24 border-b border-[#C8A477]/35">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs uppercase tracking-[0.22em] text-[#963A32] font-medium">
            Collector Notes
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#2D1F18]">
            Words from Our Patrons
          </h2>
          <AipanDivider className="my-6" />
        </div>

        {TESTIMONIALS.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((review) => (
              <blockquote
                key={review.id}
                className="bg-[#FAF7F1] border border-[#C8A477]/45 p-7 flex flex-col justify-between"
              >
                <div>
                  <Quote className="w-6 h-6 text-[#963A32]/70" aria-hidden="true" />
                  <p className="mt-4 font-serif text-lg italic text-[#2D1F18] leading-relaxed">
                    “{review.quote}”
                  </p>
                </div>
                <footer className="mt-6 pt-4 border-t border-[#C8A477]/30 text-xs uppercase tracking-[0.14em] text-[#65483A]">
                  <span className="font-semibold text-[#2D1F18]">{review.name}</span>
                  {review.location ? ` • ${review.location}` : ''}
                  {review.productName ? (
                    <span className="block mt-1 normal-case tracking-normal text-[#65483A]">
                      {review.productName}
                    </span>
                  ) : null}
                </footer>
              </blockquote>
            ))}
          </div>
        ) : (
          <div className="mt-6 max-w-3xl mx-auto bg-[#FAF7F1] border border-[#C8A477]/50 p-8 sm:p-10 text-center">
            <Quote className="w-7 h-7 text-[#963A32] mx-auto" aria-hidden="true" />
            <h3 className="mt-4 font-serif text-2xl font-semibold text-[#2D1F18]">
              Verified Collector Stories Coming Soon
            </h3>
            <p className="mt-3 text-sm sm:text-base text-[#65483A] leading-relaxed">
              We publish only authentic, verified reviews shared directly by patrons who have
              welcomed our handmade pieces into their homes. Have you commissioned or gifted a
              piece from {BRAND.name}?
            </p>
            <a
              href={shareFeedbackUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 border border-[#963A32] px-6 py-3 text-xs font-medium uppercase tracking-[0.15em] text-[#963A32] hover:bg-[#963A32] hover:text-white transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Share Your Feedback on WhatsApp</span>
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

/**
 * Section 11: Instagram Gallery Showcase
 */
export function InstagramGallerySection() {
  const previewItems = GALLERY_ITEMS.slice(0, 6);

  return (
    <section className="bg-[#F5EFE3] py-16 sm:py-24 border-b border-[#C8A477]/35">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[#963A32] font-medium">
              Studio Showcase
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#2D1F18]">
              From Our Studio &amp; Instagram
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#65483A]/40 bg-white px-4 py-2.5 text-xs uppercase tracking-[0.14em] font-medium text-[#2D1F18] hover:border-[#963A32] hover:text-[#963A32] transition-colors"
            >
              <InstagramIcon className="w-4 h-4" />
              <span>{BRAND.instagramHandle}</span>
            </a>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 bg-[#963A32] px-4 py-2.5 text-xs uppercase tracking-[0.14em] font-medium text-white hover:bg-[#782B24] transition-colors"
            >
              <span>Open Full Gallery</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {previewItems.map((item) => (
            <Link
              key={item.id}
              to="/gallery"
              className="group relative aspect-square bg-white p-1.5 border border-[#C8A477]/45 hover:border-[#963A32] transition-colors overflow-hidden"
              aria-label={`View ${item.title} in gallery`}
            >
              <div className="w-full h-full overflow-hidden">
                <ArtworkMedia
                  image={item.image}
                  webp={item.webp}
                  alt={item.alt}
                  motif={item.motif}
                  fallbackLabel={item.title}
                  compact
                  imgClassName="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Section 12: Newsletter or Enquiry Section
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
      subject: 'Catalogue Updates & Artwork Enquiry',
      message: message.trim() || 'Please keep me informed about new collections and custom availability.',
    });
    setSubmittedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="bg-[#FAF7F1] border border-[#C8A477]/60 p-8 sm:p-12">
          <div className="text-center max-w-xl mx-auto">
            <p className="text-xs uppercase tracking-[0.22em] text-[#963A32] font-medium">
              Stay Connected
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#2D1F18]">
              Enquire or Join Our Studio Notes
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#65483A] leading-relaxed">
              Have a question about an artwork, festive gifting, or upcoming handmade batches? Send
              your note directly to our WhatsApp desk.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="home-enquiry-name" className="block text-xs uppercase tracking-[0.14em] text-[#65483A] mb-1.5">
                Your Name *
              </label>
              <input
                id="home-enquiry-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Meera Joshi"
                className="w-full bg-white border border-[#C8A477]/60 px-4 py-3 text-sm text-[#2D1F18] focus:border-[#963A32] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="home-enquiry-contact" className="block text-xs uppercase tracking-[0.14em] text-[#65483A] mb-1.5">
                WhatsApp or Email *
              </label>
              <input
                id="home-enquiry-contact"
                type="text"
                required
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="Phone number or email address"
                className="w-full bg-white border border-[#C8A477]/60 px-4 py-3 text-sm text-[#2D1F18] focus:border-[#963A32] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="home-enquiry-message" className="block text-xs uppercase tracking-[0.14em] text-[#65483A] mb-1.5">
                What Are You Looking For?
              </label>
              <textarea
                id="home-enquiry-message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share occasion, preferred category, or request festive updates..."
                className="w-full bg-white border border-[#C8A477]/60 px-4 py-3 text-sm text-[#2D1F18] focus:border-[#963A32] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2 flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              {submittedUrl ? (
                <p className="text-sm text-[#963A32] font-medium">
                  WhatsApp prepared —{' '}
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline"
                  >
                    click here if it didn&apos;t open
                  </a>
                  .
                </p>
              ) : (
                <p className="text-xs text-[#65483A]">
                  Direct response via WhatsApp — no automated spam.
                </p>
              )}

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#963A32] px-7 py-3.5 text-xs uppercase tracking-[0.15em] font-medium text-white hover:bg-[#782B24] transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>Send via WhatsApp</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

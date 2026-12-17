import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, MessageCircle } from 'lucide-react';
import { BRAND } from '../../data/brand';
import { CATEGORIES } from '../../data/categories';
import { AipanWordmark, AipanDivider, InstagramIcon, FacebookIcon } from '../common/AipanMotifs';
import { buildGeneralEnquiryWhatsAppUrl } from '../../utils/whatsapp';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const whatsappUrl = buildGeneralEnquiryWhatsAppUrl({
    subject: 'Website Enquiry',
    message: 'Namaste, I would like to enquire about Kumoun Aipan Art creations.',
  });

  return (
    <footer className="bg-[#2D1F18] text-[#F5EFE3] border-t-4 border-[#963A32]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div>
            <Link to="/" aria-label="Kumoun Aipan Art Home">
              <AipanWordmark inverted showTagline />
            </Link>
            <p className="mt-5 text-sm text-[#F5EFE3]/80 leading-relaxed">
              Celebrating traditional Kumaoni Aipan folk art from Uttarakhand through handmade
              wall artwork, personalised photo frames, devotional pieces, and bespoke gifts.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#C8A477]/45 text-[#F5EFE3] hover:border-[#C8A477] hover:bg-[#963A32] transition-colors"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href={BRAND.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#C8A477]/45 text-[#F5EFE3] hover:border-[#C8A477] hover:bg-[#963A32] transition-colors"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#C8A477]/45 text-[#F5EFE3] hover:border-[#C8A477] hover:bg-[#963A32] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${BRAND.email}`}
                aria-label="Email"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#C8A477]/45 text-[#F5EFE3] hover:border-[#C8A477] hover:bg-[#963A32] transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div>
            <h2 className="font-serif text-lg font-semibold tracking-wide text-[#C8A477]">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F5EFE3]/85">
              <li>
                <Link to="/" className="hover:text-[#C8A477] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/shop" className="hover:text-[#C8A477] transition-colors">
                  Shop Collection
                </Link>
              </li>
              <li>
                <Link to="/custom-order" className="hover:text-[#C8A477] transition-colors">
                  Customised Orders
                </Link>
              </li>
              <li>
                <Link to="/our-story" className="hover:text-[#C8A477] transition-colors">
                  Our Story
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-[#C8A477] transition-colors">
                  Art Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#C8A477] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories Column */}
          <div>
            <h2 className="font-serif text-lg font-semibold tracking-wide text-[#C8A477]">
              Collections
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F5EFE3]/85">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/shop?category=${cat.slug}`}
                    className="hover:text-[#C8A477] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h2 className="font-serif text-lg font-semibold tracking-wide text-[#C8A477]">
              Studio & Enquiries
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-[#F5EFE3]/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C8A477] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{BRAND.region}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle className="w-4 h-4 text-[#C8A477] shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C8A477] transition-colors"
                >
                  {BRAND.whatsappDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#C8A477] shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href={`mailto:${BRAND.email}`}
                  className="hover:text-[#C8A477] transition-colors break-all"
                >
                  {BRAND.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <InstagramIcon className="w-4 h-4 text-[#C8A477] shrink-0 mt-0.5" />
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C8A477] transition-colors"
                >
                  {BRAND.instagramHandle}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <FacebookIcon className="w-4 h-4 text-[#C8A477] shrink-0 mt-0.5" />
                <a
                  href={BRAND.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C8A477] transition-colors"
                >
                  {BRAND.facebookName} (Facebook)
                </a>
              </li>
            </ul>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 bg-[#963A32] px-4 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-white hover:bg-[#782B24] transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Order via WhatsApp</span>
            </a>
          </div>
        </div>

        <AipanDivider className="my-10" tone="light" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#F5EFE3]/70">
          <p>
            © {CURRENT_YEAR} {BRAND.name}. Handcrafted with respect for Kumaoni folk heritage.
          </p>
          <p>{BRAND.tagline}</p>
        </div>
      </div>
    </footer>
  );
}

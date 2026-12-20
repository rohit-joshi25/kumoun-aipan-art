import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, MessageCircle } from 'lucide-react';
import { BRAND } from '../../data/brand';
import { CATEGORIES } from '../../data/categories';
import { AipanWordmark, AipanMandala, InstagramIcon, FacebookIcon } from '../common/AipanMotifs';
import { buildGeneralEnquiryWhatsAppUrl } from '../../utils/whatsapp';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const whatsappUrl = buildGeneralEnquiryWhatsAppUrl({
    subject: 'Website Enquiry',
    message: 'Namaste, I wanted to ask about Kumoun Aipan Art pieces.',
  });

  return (
    <footer className="relative overflow-hidden bg-[#231A15] text-[#F6F1E7]">
      <div
        className="h-1 w-full bg-gradient-to-r from-[#8F2D25] via-[#B68F5E] to-[#8F2D25]"
        aria-hidden="true"
      />
      <AipanMandala className="pointer-events-none absolute -right-24 -top-16 h-80 w-80 text-[#F6F1E7]/5" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <Link to="/" aria-label="Kumoun Aipan Art Home" className="inline-block">
              <AipanWordmark inverted showTagline />
            </Link>
            <p className="text-sm text-[#F6F1E7]/75 leading-relaxed max-w-sm">
              Hand-painted Aipan photo frames, wall clocks, pooja thalis, kalash pots, and gift
              sets made in Aincholi, Pithoragarh.
            </p>
            <div className="pt-1 flex items-center gap-2.5">
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F6F1E7]/25 text-[#F6F1E7] hover:bg-[#8F2D25] hover:border-[#8F2D25] transition-colors"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href={BRAND.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F6F1E7]/25 text-[#F6F1E7] hover:bg-[#8F2D25] hover:border-[#8F2D25] transition-colors"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F6F1E7]/25 text-[#F6F1E7] hover:bg-[#8F2D25] hover:border-[#8F2D25] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${BRAND.email}`}
                aria-label="Email"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F6F1E7]/25 text-[#F6F1E7] hover:bg-[#8F2D25] hover:border-[#8F2D25] transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Pages */}
          <div className="md:col-span-2">
            <h2 className="font-serif text-base font-medium text-[#FFFCF7]">Pages</h2>
            <ul className="mt-3.5 space-y-2 text-sm text-[#F6F1E7]/75">
              <li><Link to="/" className="hover:text-[#FFFCF7] transition-colors">Home</Link></li>
              <li><Link to="/shop" className="hover:text-[#FFFCF7] transition-colors">Shop</Link></li>
              <li><Link to="/gallery" className="hover:text-[#FFFCF7] transition-colors">Gallery</Link></li>
              <li><Link to="/custom-order" className="hover:text-[#FFFCF7] transition-colors">Custom orders</Link></li>
              <li><Link to="/our-story" className="hover:text-[#FFFCF7] transition-colors">About Aipan</Link></li>
              <li><Link to="/contact" className="hover:text-[#FFFCF7] transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div className="md:col-span-2">
            <h2 className="font-serif text-base font-medium text-[#FFFCF7]">Shop</h2>
            <ul className="mt-3.5 space-y-2 text-sm text-[#F6F1E7]/75">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/shop?category=${cat.slug}`}
                    className="hover:text-[#FFFCF7] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="md:col-span-3">
            <h2 className="font-serif text-base font-medium text-[#FFFCF7]">Reach us</h2>
            <ul className="mt-3.5 space-y-2.5 text-sm text-[#F6F1E7]/75">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#E2D7C6]/70 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{BRAND.region}</span>
              </li>
              <li className="flex items-start gap-2">
                <MessageCircle className="w-4 h-4 text-[#E2D7C6]/70 shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FFFCF7] transition-colors"
                >
                  {BRAND.whatsappDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-[#E2D7C6]/70 shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href={`mailto:${BRAND.email}`}
                  className="hover:text-[#FFFCF7] transition-colors break-all"
                >
                  {BRAND.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#F6F1E7]/15 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#F6F1E7]/60">
          <p>© {CURRENT_YEAR} {BRAND.name}</p>
          <p>{BRAND.instagramHandle} · Pithoragarh, Uttarakhand</p>
        </div>
      </div>
    </footer>
  );
}

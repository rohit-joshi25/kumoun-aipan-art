import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, MessageCircle } from 'lucide-react';
import { AipanWordmark } from '../common/AipanMotifs';
import { buildGeneralEnquiryWhatsAppUrl } from '../../utils/whatsapp';

const NAV_ITEMS = [
  { label: 'Shop', to: '/shop' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'About Aipan', to: '/our-story' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const [openForPath, setOpenForPath] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const mobileOpen = openForPath === pathname;

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape') setOpenForPath(null);
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 8);
    }
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobile = () => {
    setOpenForPath((prev) => (prev === pathname ? null : pathname));
  };

  const whatsappUrl = buildGeneralEnquiryWhatsAppUrl({
    subject: 'Artwork Enquiry',
    message: 'Namaste, I wanted to ask about available Aipan pieces and custom orders.',
  });

  return (
    <header
      className={`sticky top-0 z-40 bg-[#F6F1E7]/90 backdrop-blur-md border-b border-[#E2D7C6] transition-shadow duration-300 ${
        scrolled ? 'shadow-[0_12px_30px_-20px_rgba(35,26,21,0.4)]' : ''
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-18 items-center justify-between gap-4">
          <Link to="/" aria-label="Kumoun Aipan Art Home" className="shrink-0">
            <AipanWordmark />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `relative py-1 text-[15px] font-medium transition-colors ${
                    isActive
                      ? 'text-[#8F2D25]'
                      : 'text-[#231A15] hover:text-[#8F2D25]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[#8F2D25]"
                        aria-hidden="true"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Action */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/custom-order"
              className="rounded-full bg-[#231A15] px-5 py-2.5 text-sm font-medium text-[#FFFCF7] shadow-[0_10px_20px_-12px_rgba(35,26,21,0.7)] transition-colors hover:bg-[#8F2D25]"
            >
              Custom order
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={toggleMobile}
            className="md:hidden inline-flex items-center justify-center p-2 text-[#231A15] rounded-md border border-[#E2D7C6] hover:border-[#8F2D25] hover:text-[#8F2D25] transition-colors"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="aipan-rise md:hidden border-t border-[#E2D7C6] bg-[#FFFCF7] px-4 sm:px-6 py-5 shadow-[0_24px_40px_-24px_rgba(35,26,21,0.35)]"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `py-3 text-base font-medium border-b border-[#E2D7C6]/70 transition-colors ${
                  isActive ? 'text-[#8F2D25]' : 'text-[#231A15] hover:text-[#8F2D25]'
                }`
              }
            >
              Home
            </NavLink>
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `py-3 text-base font-medium border-b border-[#E2D7C6]/70 transition-colors ${
                    isActive ? 'text-[#8F2D25]' : 'text-[#231A15] hover:text-[#8F2D25]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-5 flex flex-col gap-2.5">
            <Link
              to="/custom-order"
              className="inline-flex items-center justify-center rounded-full border border-[#231A15] px-5 py-2.5 text-sm font-medium text-[#231A15] hover:border-[#8F2D25] hover:text-[#8F2D25] transition-colors"
            >
              Custom order
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#8F2D25] px-5 py-2.5 text-sm font-medium text-[#FFFCF7] hover:bg-[#71211B] transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

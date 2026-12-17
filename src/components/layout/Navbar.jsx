import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, MessageCircle } from 'lucide-react';
import { AipanWordmark } from '../common/AipanMotifs';
import { buildGeneralEnquiryWhatsAppUrl } from '../../utils/whatsapp';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Our Story', to: '/our-story' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const [openForPath, setOpenForPath] = useState(null);
  const mobileOpen = openForPath === pathname;

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape') setOpenForPath(null);
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const toggleMobile = () => {
    setOpenForPath((prev) => (prev === pathname ? null : pathname));
  };

  const whatsappUrl = buildGeneralEnquiryWhatsAppUrl({
    subject: 'Collection & Custom Artwork Enquiry',
    message: 'Please share available pieces and customisation options.',
  });

  return (
    <header className="sticky top-0 z-40 bg-[#F5EFE3]/95 backdrop-blur-sm border-b border-[#C8A477]/45">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          <Link to="/" aria-label="Kumoun Aipan Art Home" className="shrink-0">
            <AipanWordmark />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-1 text-xs uppercase tracking-[0.18em] font-medium transition-colors ${
                    isActive
                      ? 'text-[#963A32]'
                      : 'text-[#2D1F18] hover:text-[#963A32]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        className="absolute left-0 right-0 -bottom-1 h-[1.5px] bg-[#963A32]"
                        aria-hidden="true"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Secondary Action */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              to="/custom-order"
              className="border border-[#963A32] px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[#963A32] transition-colors hover:bg-[#963A32] hover:text-white"
            >
              Custom Order
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={toggleMobile}
            className="lg:hidden inline-flex items-center justify-center p-2 text-[#2D1F18] border border-[#C8A477]/50 hover:border-[#963A32] hover:text-[#963A32] transition-colors"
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
          className="lg:hidden border-t border-[#C8A477]/45 bg-[#FAF7F1] px-4 sm:px-6 py-6"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `px-3 py-3 text-sm uppercase tracking-[0.16em] font-medium border-b border-[#C8A477]/25 transition-colors ${
                    isActive ? 'text-[#963A32] bg-[#F5EFE3]' : 'text-[#2D1F18] hover:text-[#963A32]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Link
              to="/custom-order"
              className="inline-flex items-center justify-center border border-[#963A32] px-4 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#963A32] hover:bg-[#963A32] hover:text-white transition-colors"
            >
              Customise Your Artwork
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#963A32] px-4 py-3 text-xs font-medium uppercase tracking-[0.14em] text-white hover:bg-[#782B24] transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp Enquiry</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

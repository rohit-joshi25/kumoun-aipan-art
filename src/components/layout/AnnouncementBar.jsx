import React from 'react';
import { Link } from 'react-router-dom';
import { BRAND } from '../../data/brand';

export default function AnnouncementBar() {
  return (
    <div className="bg-[#963A32] text-[#F5EFE3] border-b border-[#C8A477]/35">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 py-1.5 sm:py-2 flex items-center justify-center gap-x-2 sm:gap-x-4 text-center text-[10px] sm:text-xs tracking-[0.09em] sm:tracking-[0.12em] uppercase">
        <span className="sm:hidden truncate">Handmade Aipan Art •</span>
        <span className="hidden sm:inline">{BRAND.announcement}</span>
        <Link
          to="/custom-order"
          className="shrink-0 underline underline-offset-4 decoration-[#C8A477] hover:text-white transition-colors font-medium"
        >
          <span className="sm:hidden">Custom Orders</span>
          <span className="hidden sm:inline">Request Custom Artwork</span>
        </Link>
      </div>
    </div>
  );
}

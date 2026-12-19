import React from 'react';
import { Link } from 'react-router-dom';
import { BRAND } from '../../data/brand';

export default function AnnouncementBar() {
  return (
    <div className="bg-[#8F2D25] text-[#FFFCF7]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-center gap-x-3 text-center text-xs">
        <span className="sm:hidden truncate">Handmade in Pithoragarh · WhatsApp orders open</span>
        <span className="hidden sm:inline">{BRAND.announcement}</span>
        <Link
          to="/custom-order"
          className="shrink-0 underline underline-offset-4 decoration-[#FFFCF7]/60 hover:decoration-[#FFFCF7] transition-colors font-medium"
        >
          Custom orders
        </Link>
      </div>
    </div>
  );
}

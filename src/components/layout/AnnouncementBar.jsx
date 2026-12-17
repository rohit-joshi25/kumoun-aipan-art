import React from 'react';
import { Link } from 'react-router-dom';
import { BRAND } from '../../data/brand';

export default function AnnouncementBar() {
  return (
    <div className="bg-[#963A32] text-[#F5EFE3] border-b border-[#C8A477]/35">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-center text-xs tracking-[0.12em] uppercase">
        <span>{BRAND.announcement}</span>
        <Link
          to="/custom-order"
          className="underline underline-offset-4 decoration-[#C8A477] hover:text-white transition-colors font-medium"
        >
          Request Custom Artwork
        </Link>
      </div>
    </div>
  );
}

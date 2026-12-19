import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Seo from '../components/common/Seo';

export default function NotFoundPage() {
  return (
    <>
      <Seo title="Page Not Found" path="/404" />
      <section className="py-24 px-4 text-center max-w-xl mx-auto">
        <p className="text-sm text-[#8F2D25] font-medium">404</p>
        <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-medium text-[#231A15]">
          Page not found
        </h1>
        <p className="mt-3 text-base text-[#5C493E]">
          That link doesn&apos;t exist. Head back home or browse the artwork.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#8F2D25] px-6 py-3 text-sm font-medium text-[#FFFCF7] hover:bg-[#71211B]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Home</span>
          </Link>
          <Link
            to="/shop"
            className="inline-flex items-center rounded-full border border-[#231A15]/30 px-6 py-3 text-sm font-medium text-[#231A15] hover:border-[#8F2D25]"
          >
            Browse shop
          </Link>
        </div>
      </section>
    </>
  );
}

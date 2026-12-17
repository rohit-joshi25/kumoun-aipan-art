import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Seo from '../components/common/Seo';

export default function NotFoundPage() {
  return (
    <>
      <Seo title="Page Not Found" path="/404" />
      <section className="py-24 px-4 text-center max-w-xl mx-auto">
        <p className="text-xs uppercase tracking-[0.22em] text-[#963A32] font-medium">404</p>
        <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold text-[#2D1F18]">
          Page Not Found
        </h1>
        <p className="mt-3 text-base text-[#65483A]">
          The page you requested does not exist. Explore our handmade Kumaoni Aipan collection
          instead.
        </p>
        <div className="mt-7 flex justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-[#963A32] px-6 py-3 text-xs uppercase tracking-[0.15em] font-medium text-white hover:bg-[#782B24]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/shop"
            className="inline-flex items-center border border-[#65483A]/45 bg-white px-6 py-3 text-xs uppercase tracking-[0.15em] font-medium text-[#2D1F18] hover:border-[#963A32]"
          >
            Shop Collection
          </Link>
        </div>
      </section>
    </>
  );
}

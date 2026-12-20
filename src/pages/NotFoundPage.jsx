import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Seo from '../components/common/Seo';
import { AipanMandala } from '../components/common/AipanMotifs';

export default function NotFoundPage() {
  return (
    <>
      <Seo title="Page Not Found" path="/404" />
      <section className="relative overflow-hidden py-24 px-4 text-center max-w-xl mx-auto">
        <AipanMandala className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-80 w-80 text-[#8F2D25]/10" />
        <div className="relative">
          <p className="text-sm text-[#8F2D25] font-semibold uppercase tracking-[0.2em]">404</p>
          <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-medium tracking-tight text-[#231A15]">
            Page not found
          </h1>
          <p className="mt-3 text-base text-[#5C493E]">
            That link doesn&apos;t exist. Head back home or browse the artwork.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/" className="btn-primary">
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Home</span>
            </Link>
            <Link to="/shop" className="btn-outline">
              Browse shop
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

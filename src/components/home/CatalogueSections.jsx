import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { AipanDivider } from '../common/AipanMotifs';
import ArtworkMedia from '../common/ArtworkMedia';
import ProductCard from '../common/ProductCard';
import { CATEGORIES } from '../../data/categories';
import { PRODUCTS } from '../../data/products';

/**
 * Section 4: Brand Introduction with short cultural story.
 */
export function BrandIntroSection() {
  return (
    <section className="bg-white py-16 sm:py-20 border-b border-[#C8A477]/35">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-xs uppercase tracking-[0.22em] text-[#963A32] font-medium">
          Our Philosophy
        </p>
        <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-[#2D1F18] leading-tight">
          Sacred Geometry from Kumaon Courtyards to Contemporary Homes
        </h2>
        <AipanDivider className="my-7" />
        <p className="text-base sm:text-lg text-[#65483A] leading-relaxed">
          For generations across the hills of Kumaon, Aipan has adorned thresholds, courtyards,
          and altars during auspicious occasions—painted in crisp white lines over rich red earth.
          At <span className="text-[#2D1F18] font-medium">Kumoun Aipan Art</span>, we carry
          forward these living motifs into heirloom wall art, personalised frames, and thoughtful
          handmade gifts.
        </p>
      </div>
    </section>
  );
}

/**
 * Section 5: Shop by Category with image cards.
 */
export function CategoryGridSection() {
  return (
    <section className="bg-[#FAF7F1] py-16 sm:py-24 border-b border-[#C8A477]/35">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[#963A32] font-medium">
              Curated Categories
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#2D1F18]">
              Shop by Category
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-medium text-[#963A32] hover:text-[#782B24] transition-colors"
          >
            <span>View Full Catalogue</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              to={`/shop?category=${cat.slug}`}
              className="group bg-white border border-[#C8A477]/40 hover:border-[#963A32]/70 transition-colors flex flex-col"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#F5EFE3]">
                <ArtworkMedia
                  image={cat.image}
                  webp={cat.webp}
                  alt={cat.name}
                  motif={cat.motif}
                  fallbackLabel={cat.shortTitle}
                  compact
                  imgClassName="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-[#2D1F18] group-hover:text-[#963A32] transition-colors">
                    {cat.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#65483A] leading-relaxed">
                    {cat.description}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.15em] font-medium text-[#963A32]">
                  <span>Explore Category</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Section 6: Featured & Best-Selling Artwork.
 */
export function FeaturedArtworkSection() {
  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 6);

  return (
    <section className="bg-[#F5EFE3] py-16 sm:py-24 border-b border-[#C8A477]/35">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[#963A32] font-medium">
              Signature Creations
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#2D1F18]">
              Featured &amp; Best-Selling Artwork
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 border border-[#963A32] px-5 py-2.5 text-xs uppercase tracking-[0.16em] font-medium text-[#963A32] hover:bg-[#963A32] hover:text-white transition-colors"
          >
            <span>Browse All Pieces</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

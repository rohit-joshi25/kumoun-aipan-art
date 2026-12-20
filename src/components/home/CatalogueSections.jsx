import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ArtworkMedia from '../common/ArtworkMedia';
import ProductCard from '../common/ProductCard';
import { CATEGORIES } from '../../data/categories';
import { PRODUCTS } from '../../data/products';

/**
 * Featured work leads right after the hero so real photos do the talking.
 */
export function FeaturedArtworkSection() {
  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 6);

  return (
    <section className="bg-[#FFFCF7] py-16 sm:py-22 border-b border-[#E2D7C6]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-11">
          <div>
            <p className="aipan-eyebrow">The collection</p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#231A15]">
              Selected work
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#5C493E]">
              A few favourite pieces from our recent handmade batches.
            </p>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#8F2D25]/25 px-4 py-2 text-sm font-medium text-[#8F2D25] transition-colors hover:border-[#8F2D25] hover:bg-[#8F2D25] hover:text-[#FFFCF7] shrink-0"
          >
            <span>View all {PRODUCTS.length} pieces</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Clean photo-led category index without heavy boxed cards.
 */
export function CategoryGridSection() {
  return (
    <section className="relative overflow-hidden bg-[#F6F1E7] py-16 sm:py-22 border-b border-[#E2D7C6]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="aipan-eyebrow">Shop by category</p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#231A15]">
              Browse by category
            </h2>
          </div>
          <Link
            to="/gallery"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#231A15] transition-colors hover:text-[#8F2D25] shrink-0"
          >
            <span>Open photo gallery</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-8 sm:gap-x-7 sm:gap-y-10">
          {CATEGORIES.map((cat) => {
            const count = PRODUCTS.filter((p) => p.categorySlug === cat.slug).length;
            return (
              <Link
                key={cat.id}
                to={`/shop?category=${cat.slug}`}
                className="group block"
              >
                <div className="aspect-[4/3] overflow-hidden rounded-xl bg-[#EDE5D6] ring-1 ring-[#E2D7C6]/70 shadow-[0_16px_34px_-28px_rgba(35,26,21,0.55)] transition-shadow duration-300 group-hover:shadow-[0_24px_44px_-24px_rgba(35,26,21,0.45)]">
                  <ArtworkMedia
                    image={cat.image}
                    webp={cat.webp}
                    alt={cat.name}
                    motif={cat.motif}
                    fallbackLabel={cat.shortTitle}
                    compact
                    imgClassName="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                </div>
                <div className="mt-3.5 flex items-center justify-between gap-2">
                  <h3 className="font-serif text-lg sm:text-xl font-medium text-[#231A15] transition-colors group-hover:text-[#8F2D25]">
                    {cat.name}
                  </h3>
                  <span className="shrink-0 rounded-full border border-[#E2D7C6] bg-[#FFFCF7] px-2.5 py-0.5 text-xs text-[#5C493E]">
                    {count} {count === 1 ? 'item' : 'items'}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

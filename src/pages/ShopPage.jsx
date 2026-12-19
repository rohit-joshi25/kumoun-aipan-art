import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import Seo from '../components/common/Seo';
import ProductCard from '../components/common/ProductCard';
import { BRAND } from '../data/brand';
import { CATEGORIES } from '../data/categories';
import { PRODUCTS } from '../data/products';

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('category') || 'all';
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyCustomisable, setOnlyCustomisable] = useState(false);

  const handleCategoryChange = (slug) => {
    if (slug === 'all') {
      searchParams.delete('category');
      setSearchParams(searchParams);
    } else {
      setSearchParams({ category: slug });
    }
  };

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        activeCategory === 'all' || product.categorySlug === activeCategory;
      const matchesCustom = !onlyCustomisable || product.customisable;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        product.shortDescription.toLowerCase().includes(q);
      return matchesCategory && matchesCustom && matchesSearch;
    });
  }, [activeCategory, onlyCustomisable, searchQuery]);

  const activeCategoryObj = CATEGORIES.find((c) => c.slug === activeCategory);
  const shopPath = activeCategoryObj ? `/shop?category=${activeCategoryObj.slug}` : '/shop';

  const breadcrumbData = useMemo(() => {
    const baseUrl = BRAND.siteUrl.replace(/\/$/, '');
    const items = [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'Shop', item: `${baseUrl}/shop` },
    ];
    if (activeCategoryObj) {
      items.push({
        '@type': 'ListItem',
        position: 3,
        name: activeCategoryObj.name,
        item: `${baseUrl}/shop?category=${activeCategoryObj.slug}`,
      });
    }
    return {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: items,
    };
  }, [activeCategoryObj]);

  return (
    <>
      <Seo
        title={activeCategoryObj ? activeCategoryObj.name : 'Shop'}
        description={
          activeCategoryObj
            ? activeCategoryObj.description
            : 'Browse hand-painted Aipan photo frames, wall clocks, pooja thalis, kalash pots, and gift sets made in Pithoragarh, Uttarakhand.'
        }
        path={shopPath}
        image={activeCategoryObj?.image}
        structuredData={breadcrumbData}
      />

      {/* Page Header */}
      <section className="bg-[#F6F1E7] border-b border-[#E2D7C6] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#231A15]">
            {activeCategoryObj ? activeCategoryObj.name : 'All artwork'}
          </h1>
          <p className="mt-3 max-w-xl text-base text-[#5C493E] leading-relaxed">
            {activeCategoryObj
              ? activeCategoryObj.description
              : 'Every piece is painted by hand. Tap any item to view more photos or message us on WhatsApp for pricing and sizes.'}
          </p>
        </div>
      </section>

      {/* Filters & Grid */}
      <section className="py-10 sm:py-14 bg-[#FFFCF7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Category Pills */}
          <div
            role="tablist"
            aria-label="Filter artwork by category"
            className="flex flex-wrap items-center gap-2 pb-6 border-b border-[#E2D7C6]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => handleCategoryChange('all')}
              className={`rounded-full px-4 py-2 text-sm font-medium border transition-colors cursor-pointer ${
                activeCategory === 'all'
                  ? 'bg-[#231A15] text-[#FFFCF7] border-[#231A15]'
                  : 'bg-[#F6F1E7] text-[#231A15] border-[#E2D7C6] hover:border-[#8F2D25]'
              }`}
            >
              All ({PRODUCTS.length})
            </button>

            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category.slug;
              const count = PRODUCTS.filter((p) => p.categorySlug === category.slug).length;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleCategoryChange(category.slug)}
                  className={`rounded-full px-4 py-2 text-sm font-medium border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#231A15] text-[#FFFCF7] border-[#231A15]'
                      : 'bg-[#F6F1E7] text-[#231A15] border-[#E2D7C6] hover:border-[#8F2D25]'
                  }`}
                >
                  {category.name} ({count})
                </button>
              );
            })}
          </div>

          {/* Search & Secondary Filters */}
          <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search
                className="w-4 h-4 text-[#5C493E] absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search frames, clocks, thalis..."
                aria-label="Search products"
                className="w-full rounded-full bg-[#F6F1E7] border border-[#E2D7C6] pl-10 pr-4 py-2.5 text-sm text-[#231A15] focus:border-[#8F2D25] focus:bg-[#FFFCF7] focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-5">
              <label className="inline-flex items-center gap-2 text-sm text-[#231A15] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={onlyCustomisable}
                  onChange={(e) => setOnlyCustomisable(e.target.checked)}
                  className="h-4 w-4 accent-[#8F2D25]"
                />
                <span>Customisable only</span>
              </label>

              <span className="text-sm text-[#5C493E]">
                {filteredProducts.length} {filteredProducts.length === 1 ? 'piece' : 'pieces'}
              </span>
            </div>
          </div>

          {/* Product Grid */}
          {filteredProducts.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="mt-14 py-12 text-center max-w-md mx-auto">
              <p className="font-serif text-2xl font-medium text-[#231A15]">
                No matching pieces
              </p>
              <p className="mt-2 text-sm text-[#5C493E]">
                Try clearing the search or ask us to paint something custom.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    handleCategoryChange('all');
                    setSearchQuery('');
                    setOnlyCustomisable(false);
                  }}
                  className="rounded-full border border-[#231A15]/30 px-5 py-2.5 text-sm font-medium text-[#231A15] hover:border-[#8F2D25] cursor-pointer"
                >
                  Reset filters
                </button>
                <Link
                  to="/custom-order"
                  className="rounded-full bg-[#8F2D25] px-5 py-2.5 text-sm font-medium text-[#FFFCF7] hover:bg-[#71211B]"
                >
                  Custom order
                </Link>
              </div>
            </div>
          )}

          {/* Custom Commission Note */}
          <div className="mt-18 pt-10 border-t border-[#E2D7C6] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#231A15]">
                Need a different size, name, or photo?
              </h2>
              <p className="mt-1.5 text-sm sm:text-base text-[#5C493E] max-w-xl">
                Send your details through the custom order form and we will reply directly on
                WhatsApp.
              </p>
            </div>
            <Link
              to="/custom-order"
              className="shrink-0 rounded-full bg-[#8F2D25] px-6 py-3 text-sm font-medium text-[#FFFCF7] hover:bg-[#71211B] transition-colors"
            >
              Start a custom order
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, Sparkles } from 'lucide-react';
import Seo from '../components/common/Seo';
import ProductCard from '../components/common/ProductCard';
import { AipanDivider } from '../components/common/AipanMotifs';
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
        title={activeCategoryObj ? activeCategoryObj.name : 'Shop Collection'}
        description={
          activeCategoryObj
            ? activeCategoryObj.description
            : 'Browse handmade Kumaoni Aipan artwork: personalised photo frames, traditional Aipan panels, devotional pieces, wall clocks, home decor, and customised gifts.'
        }
        path={shopPath}
        image={activeCategoryObj?.image}
        structuredData={breadcrumbData}
      />

      {/* Page Header */}
      <section className="bg-[#FAF7F1] border-b border-[#C8A477]/45 py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs uppercase tracking-[0.22em] text-[#963A32] font-medium">
            Handmade Catalogue
          </p>
          <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold text-[#2D1F18]">
            {activeCategoryObj ? activeCategoryObj.name : 'Explore Our Collection'}
          </h1>
          <p className="mt-3 max-w-2xl mx-auto text-base text-[#65483A] leading-relaxed">
            {activeCategoryObj
              ? activeCategoryObj.description
              : 'Every piece is thoughtfully hand-painted in traditional Kumaoni Aipan style and can be ordered directly via WhatsApp.'}
          </p>
          <AipanDivider className="mt-7" />
        </div>
      </section>

      {/* Filters & Grid */}
      <section className="py-12 sm:py-16 bg-[#F5EFE3]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Category Pills */}
          <div
            role="tablist"
            aria-label="Filter artwork by category"
            className="flex flex-wrap items-center gap-2.5 pb-6 border-b border-[#C8A477]/35"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => handleCategoryChange('all')}
              className={`px-4 py-2 text-xs uppercase tracking-[0.14em] font-medium border transition-colors cursor-pointer ${
                activeCategory === 'all'
                  ? 'bg-[#963A32] text-white border-[#963A32]'
                  : 'bg-white text-[#2D1F18] border-[#C8A477]/50 hover:border-[#963A32]'
              }`}
            >
              All Artwork ({PRODUCTS.length})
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
                  className={`px-4 py-2 text-xs uppercase tracking-[0.14em] font-medium border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#963A32] text-white border-[#963A32]'
                      : 'bg-white text-[#2D1F18] border-[#C8A477]/50 hover:border-[#963A32]'
                  }`}
                >
                  {category.name} ({count})
                </button>
              );
            })}
          </div>

          {/* Search & Secondary Filters */}
          <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search
                className="w-4 h-4 text-[#65483A] absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search artwork, frames, clocks..."
                aria-label="Search products"
                className="w-full bg-white border border-[#C8A477]/55 pl-10 pr-4 py-2.5 text-sm text-[#2D1F18] focus:border-[#963A32] focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-4">
              <label className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.12em] text-[#2D1F18] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={onlyCustomisable}
                  onChange={(e) => setOnlyCustomisable(e.target.checked)}
                  className="h-4 w-4 accent-[#963A32]"
                />
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#963A32]" aria-hidden="true" />
                <span>Customisable Only</span>
              </label>

              <span className="text-xs text-[#65483A]">
                Showing {filteredProducts.length}{' '}
                {filteredProducts.length === 1 ? 'piece' : 'pieces'}
              </span>
            </div>
          </div>

          {/* Product Grid */}
          {filteredProducts.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="mt-12 bg-white border border-[#C8A477]/50 p-10 text-center max-w-xl mx-auto">
              <p className="font-serif text-2xl font-semibold text-[#2D1F18]">
                No matching pieces found
              </p>
              <p className="mt-2 text-sm text-[#65483A]">
                Try clearing your filters or commission a bespoke Aipan creation tailored to your
                needs.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    handleCategoryChange('all');
                    setSearchQuery('');
                    setOnlyCustomisable(false);
                  }}
                  className="border border-[#65483A]/40 px-5 py-2.5 text-xs uppercase tracking-[0.14em] text-[#2D1F18] hover:border-[#963A32] cursor-pointer"
                >
                  Reset Filters
                </button>
                <Link
                  to="/custom-order"
                  className="inline-flex items-center gap-1.5 bg-[#963A32] px-5 py-2.5 text-xs uppercase tracking-[0.14em] text-white hover:bg-[#782B24]"
                >
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Request Custom Piece</span>
                </Link>
              </div>
            </div>
          )}

          {/* Custom Commission Banner */}
          <div className="mt-16 bg-white border border-[#C8A477]/55 p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#963A32] font-medium">
                Bespoke Creations
              </p>
              <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold text-[#2D1F18]">
                Looking for a Specific Size, Name, or Gift Theme?
              </h2>
              <p className="mt-2 text-sm text-[#65483A] max-w-2xl">
                Share your ideas through our custom order form and collaborate with us directly on
                WhatsApp.
              </p>
            </div>
            <Link
              to="/custom-order"
              className="shrink-0 bg-[#963A32] px-6 py-3.5 text-xs uppercase tracking-[0.15em] font-medium text-white hover:bg-[#782B24] transition-colors"
            >
              Customise Your Artwork
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

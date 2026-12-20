import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ChevronRight, MessageCircle, Minus, Plus } from 'lucide-react';
import Seo from '../components/common/Seo';
import ArtworkMedia from '../components/common/ArtworkMedia';
import ProductCard from '../components/common/ProductCard';
import { BRAND } from '../data/brand';
import { getProductBySlug, getRelatedProducts } from '../data/products';
import { buildProductWhatsAppUrl, getProductPriceText } from '../utils/whatsapp';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const product = getProductBySlug(slug);

  if (!product) {
    return (
      <>
        <Seo title="Artwork Not Found" path={`/product/${slug}`} />
        <section className="py-24 px-4 text-center max-w-xl mx-auto">
          <h1 className="font-serif text-4xl font-medium text-[#231A15]">
            Piece not found
          </h1>
          <p className="mt-3 text-[#5C493E]">
            This item may have been renamed or removed from the catalogue.
          </p>
          <Link to="/shop" className="btn-primary mt-6">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to shop</span>
          </Link>
        </section>
      </>
    );
  }

  return <ProductDetailContent key={product.slug} product={product} />;
}

function ProductDetailContent({ product }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const images = product.images?.length ? product.images : [null];
  const activeImage = images[selectedIndex] || null;
  const primaryImage = product.images?.[0] || null;
  const hasRealPrice =
    (product.pricingType === 'fixed' && typeof product.price === 'number') ||
    (product.pricingType === 'starting' && typeof product.startingPrice === 'number');
  const priceText = getProductPriceText(product);
  const whatsappOrderUrl = buildProductWhatsAppUrl(product, quantity);
  const relatedProducts = getRelatedProducts(product, 3);

  const structuredData = useMemo(() => {
    const baseUrl = BRAND.siteUrl.replace(/\/$/, '');
    const productUrl = `${baseUrl}/product/${product.slug}`;
    const imageUrls = (product.images || [])
      .map((img) => img?.src || img?.fallback)
      .filter(Boolean)
      .map((src) => `${baseUrl}${src.startsWith('/') ? src : `/${src}`}`);

    const productSchema = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      sku: product.id,
      description: product.description,
      category: product.category,
      url: productUrl,
      brand: {
        '@type': 'Brand',
        name: BRAND.name,
      },
      ...(imageUrls.length > 0 ? { image: imageUrls } : {}),
    };

    if (product.pricingType === 'fixed' && typeof product.price === 'number') {
      productSchema.offers = {
        '@type': 'Offer',
        priceCurrency: 'INR',
        price: product.price,
        url: productUrl,
      };
    } else if (
      product.pricingType === 'starting' &&
      typeof product.startingPrice === 'number'
    ) {
      productSchema.offers = {
        '@type': 'AggregateOffer',
        priceCurrency: 'INR',
        lowPrice: product.startingPrice,
        url: productUrl,
      };
    }

    const breadcrumbSchema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'Shop', item: `${baseUrl}/shop` },
        {
          '@type': 'ListItem',
          position: 3,
          name: product.category,
          item: `${baseUrl}/shop?category=${product.categorySlug}`,
        },
        { '@type': 'ListItem', position: 4, name: product.name, item: productUrl },
      ],
    };

    return [productSchema, breadcrumbSchema];
  }, [product]);

  return (
    <>
      <Seo
        title={product.name}
        description={product.shortDescription}
        path={`/product/${product.slug}`}
        image={primaryImage?.src || primaryImage?.fallback}
        imageAlt={primaryImage?.alt || `${product.name} - ${product.category}`}
        type="product"
        structuredData={structuredData}
      />

      <section className="bg-[#F6F1E7] border-b border-[#E2D7C6] py-3.5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-[#5C493E]">
            <Link to="/" className="hover:text-[#8F2D25]">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <Link to="/shop" className="hover:text-[#8F2D25]">Shop</Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <Link to={`/shop?category=${product.categorySlug}`} className="hover:text-[#8F2D25]">
              {product.category}
            </Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="text-[#231A15] font-medium">{product.name}</span>
          </nav>
        </div>
      </section>

      <section className="bg-[#FFFCF7] py-10 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Image Gallery */}
            <div className="lg:col-span-7 space-y-3">
              <div className="rounded-2xl border border-[#E2D7C6]/70 bg-[#F1EADF] p-2 sm:p-3 shadow-[0_24px_50px_-36px_rgba(35,26,21,0.45)]">
                <div className="aspect-[4/3] sm:aspect-[5/4] overflow-hidden rounded-xl bg-[#EDE5D6]">
                  <ArtworkMedia
                    image={activeImage?.fallback || activeImage?.src}
                    webp={activeImage?.webp}
                    alt={activeImage?.alt || `${product.name} - ${product.category}`}
                    motif={product.motif}
                    fallbackLabel={product.name}
                    imgClassName="w-full h-full object-contain"
                    eager
                  />
                </div>
              </div>

              {images.length > 1 && (
                <div className="grid grid-cols-4 sm:grid-cols-5 gap-2.5">
                  {images.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedIndex(idx)}
                      aria-label={`View image ${idx + 1} of ${product.name}`}
                      className={`aspect-square overflow-hidden rounded-lg bg-[#EDE5D6] border-2 transition-all cursor-pointer ${
                        selectedIndex === idx
                          ? 'border-[#8F2D25] opacity-100 shadow-[0_10px_20px_-14px_rgba(143,45,37,0.8)]'
                          : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      <ArtworkMedia
                        image={img?.fallback || img?.src}
                        webp={img?.webp}
                        alt={img?.alt || `${product.name} view ${idx + 1}`}
                        motif={product.motif}
                        compact
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Details */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <Link
                  to={`/shop?category=${product.categorySlug}`}
                  className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8F2D25] hover:underline"
                >
                  {product.category}
                </Link>

                <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#231A15] leading-tight">
                  {product.name}
                </h1>

                {hasRealPrice ? (
                  <p className="mt-3 font-serif text-2xl font-semibold text-[#231A15]">
                    {priceText}
                  </p>
                ) : (
                  <p className="mt-3 text-sm text-[#5C493E]">
                    Price depends on size and framing. Message on WhatsApp for a quick quote.
                  </p>
                )}
              </div>

              <p className="text-base text-[#5C493E] leading-relaxed">{product.description}</p>

              {(product.dimensions || product.materials) && (
                <div className="rounded-xl border border-[#E2D7C6] bg-[#F9F5EE] divide-y divide-[#E2D7C6]/70 px-4 text-sm">
                  {product.dimensions && (
                    <div className="flex justify-between gap-4 py-3">
                      <span className="text-[#5C493E]">Size</span>
                      <span className="font-medium text-[#231A15]">{product.dimensions}</span>
                    </div>
                  )}
                  {product.materials && (
                    <div className="flex justify-between gap-4 py-3">
                      <span className="text-[#5C493E]">Materials</span>
                      <span className="font-medium text-[#231A15]">{product.materials}</span>
                    </div>
                  )}
                </div>
              )}

              <div className="rounded-xl border border-[#E2D7C6]/70 bg-[#F9F5EE] px-5 py-4">
                <h2 className="font-serif text-lg font-medium text-[#231A15]">
                  {product.customisable ? 'Customisation' : 'Handmade note'}
                </h2>
                <p className="mt-1.5 text-sm text-[#5C493E] leading-relaxed">
                  {product.customisationDetails ||
                    'Each piece is painted by hand. Ask on WhatsApp about sizes, wording, and making time.'}
                </p>
              </div>

              <div className="pt-2 space-y-4">
                <div>
                  <span className="block text-sm text-[#5C493E] mb-1.5">Quantity</span>
                  <div className="inline-flex items-center rounded-full border border-[#E2D7C6] bg-[#F6F1E7]">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="p-2.5 text-[#231A15] hover:text-[#8F2D25] cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="px-4 text-sm font-medium text-[#231A15]" aria-live="polite">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      aria-label="Increase quantity"
                      className="p-2.5 text-[#231A15] hover:text-[#8F2D25] cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={whatsappOrderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary flex-1 px-7 py-3.5"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>{hasRealPrice ? 'Order on WhatsApp' : 'Ask price on WhatsApp'}</span>
                  </a>

                  <Link to="/custom-order" className="btn-outline px-6 py-3.5">
                    Customise
                  </Link>
                </div>

                <p className="text-xs text-[#5C493E]">
                  Your WhatsApp message will include this piece&apos;s name, ref ({product.id}), and link.
                </p>
              </div>
            </div>
          </div>

          {relatedProducts.length > 0 && (
            <div className="mt-20 pt-12 border-t border-[#E2D7C6]">
              <div className="flex items-end justify-between gap-4 mb-8">
                <div>
                  <p className="aipan-eyebrow">Keep exploring</p>
                  <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-medium tracking-tight text-[#231A15]">
                    More artwork
                  </h2>
                </div>
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#8F2D25]/25 px-4 py-2 text-sm font-medium text-[#8F2D25] transition-colors hover:border-[#8F2D25] hover:bg-[#8F2D25] hover:text-[#FFFCF7]"
                >
                  View all
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-x-7 gap-y-12">
                {relatedProducts.map((item) => (
                  <ProductCard key={item.id} product={item} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  MessageCircle,
  Minus,
  Plus,
  Sparkles,
} from 'lucide-react';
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
          <h1 className="font-serif text-4xl font-semibold text-[#2D1F18]">
            Artwork Not Found
          </h1>
          <p className="mt-3 text-[#65483A]">
            The piece you are looking for may have moved or been updated in our catalogue.
          </p>
          <Link
            to="/shop"
            className="mt-6 inline-flex items-center gap-2 bg-[#963A32] px-6 py-3 text-xs uppercase tracking-[0.15em] text-white hover:bg-[#782B24]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Shop</span>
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
  const priceText = getProductPriceText(product);
  const whatsappOrderUrl = buildProductWhatsAppUrl(product, quantity);
  const relatedProducts = getRelatedProducts(product, 3);

  const structuredData = useMemo(() => {
    const baseUrl = BRAND.siteUrl.replace(/\/$/, '');
    const productUrl = `${baseUrl}/product/${product.slug}`;
    const imageUrls = (product.images || [])
      .map((img) => img?.src || img?.fallback)
      .filter(Boolean)
      .map((src) => (`${baseUrl}${src.startsWith('/') ? src : `/${src}`}`));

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
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${baseUrl}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Shop',
          item: `${baseUrl}/shop`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: product.category,
          item: `${baseUrl}/shop?category=${product.categorySlug}`,
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: product.name,
          item: productUrl,
        },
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
        imageAlt={primaryImage?.alt || `${product.name} — ${product.category}`}
        type="product"
        structuredData={structuredData}
      />

      <section className="bg-[#FAF7F1] border-b border-[#C8A477]/40 py-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[#65483A]">
            <Link to="/" className="hover:text-[#963A32]">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <Link to="/shop" className="hover:text-[#963A32]">
              Shop
            </Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <Link to={`/shop?category=${product.categorySlug}`} className="hover:text-[#963A32]">
              {product.category}
            </Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="text-[#2D1F18] font-medium">{product.name}</span>
          </nav>
        </div>
      </section>

      <section className="bg-[#F5EFE3] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Image Gallery */}
            <div className="lg:col-span-6 space-y-4">
              <div className="bg-white p-3 sm:p-4 border border-[#C8A477]/55">
                <div className="aspect-[4/3] sm:aspect-[5/4] overflow-hidden bg-[#FAF7F1] p-2">
                  <ArtworkMedia
                    image={activeImage?.fallback || activeImage?.src}
                    webp={activeImage?.webp}
                    alt={activeImage?.alt || `${product.name} — ${product.category}`}
                    motif={product.motif}
                    fallbackLabel={`${product.name} • Add Studio Photo`}
                    imgClassName="w-full h-full object-contain"
                    eager
                  />
                </div>
              </div>

              {images.length > 1 && (
                <div className="grid grid-cols-4 gap-3">
                  {images.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedIndex(idx)}
                      aria-label={`View image ${idx + 1} of ${product.name}`}
                      className={`aspect-square bg-white p-1 border transition-colors cursor-pointer ${
                        selectedIndex === idx
                          ? 'border-[#963A32]'
                          : 'border-[#C8A477]/40 hover:border-[#963A32]/60'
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

            {/* Product Details */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    to={`/shop?category=${product.categorySlug}`}
                    className="text-xs uppercase tracking-[0.18em] text-[#963A32] font-medium hover:underline"
                  >
                    {product.category}
                  </Link>
                  <span className="text-xs text-[#65483A]/75">• ID: {product.id}</span>
                </div>

                <h1 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-[2.7rem] font-semibold text-[#2D1F18] leading-tight">
                  {product.name}
                </h1>

                <p className="mt-4 font-serif text-2xl sm:text-3xl font-semibold text-[#963A32]">
                  {priceText}
                </p>
              </div>

              <p className="text-base text-[#65483A] leading-relaxed">{product.description}</p>

              {/* Dimensions & Materials (shown conditionally when supplied) */}
              {(product.dimensions || product.materials) && (
                <div className="bg-white border border-[#C8A477]/45 p-5 space-y-2.5 text-sm">
                  <h2 className="font-serif text-lg font-semibold text-[#2D1F18]">
                    Specifications
                  </h2>
                  {product.dimensions && (
                    <div className="flex justify-between gap-4 border-b border-[#C8A477]/25 pb-2">
                      <span className="text-[#65483A]">Dimensions</span>
                      <span className="font-medium text-[#2D1F18]">{product.dimensions}</span>
                    </div>
                  )}
                  {product.materials && (
                    <div className="flex justify-between gap-4">
                      <span className="text-[#65483A]">Materials</span>
                      <span className="font-medium text-[#2D1F18]">{product.materials}</span>
                    </div>
                  )}
                </div>
              )}

              {/* Customisation Details */}
              <div className="bg-[#FAF7F1] border border-[#C8A477]/50 p-5">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-medium text-[#963A32]">
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {product.customisable
                      ? 'Customisation Available'
                      : 'Handcrafted Original Design'}
                  </span>
                </div>
                <p className="mt-2 text-sm text-[#65483A] leading-relaxed">
                  {product.customisationDetails ||
                    'Each piece is painted by hand. Please reach out on WhatsApp to confirm size options, custom wording, and crafting timeline.'}
                </p>
              </div>

              {/* Quantity & Ordering CTA */}
              <div className="pt-2 space-y-4">
                <div className="flex flex-wrap items-center gap-4">
                  <div>
                    <span className="block text-xs uppercase tracking-[0.15em] text-[#65483A] mb-1.5">
                      Quantity
                    </span>
                    <div className="inline-flex items-center border border-[#C8A477]/65 bg-white">
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        aria-label="Decrease quantity"
                        className="p-3 text-[#2D1F18] hover:text-[#963A32] cursor-pointer"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="px-4 text-sm font-medium text-[#2D1F18]" aria-live="polite">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => q + 1)}
                        aria-label="Increase quantity"
                        className="p-3 text-[#2D1F18] hover:text-[#963A32] cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={whatsappOrderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2.5 bg-[#963A32] px-7 py-4 text-xs sm:text-sm font-medium uppercase tracking-[0.16em] text-white hover:bg-[#782B24] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Order on WhatsApp</span>
                  </a>

                  <Link
                    to="/custom-order"
                    className="inline-flex items-center justify-center border border-[#65483A]/45 bg-white px-6 py-4 text-xs sm:text-sm font-medium uppercase tracking-[0.15em] text-[#2D1F18] hover:border-[#963A32] hover:text-[#963A32] transition-colors"
                  >
                    Request Personalisation
                  </Link>
                </div>

                <ul className="pt-2 space-y-1.5 text-xs text-[#65483A]">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#963A32]" aria-hidden="true" />
                    <span>
                      WhatsApp message pre-fills Product Name, ID ({product.id}), Price, and link.
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#963A32]" aria-hidden="true" />
                    <span>Direct artisan guidance for custom names, dates, and gift requests.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div className="mt-20 pt-14 border-t border-[#C8A477]/45">
              <div className="flex items-end justify-between gap-4 mb-8">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#963A32] font-medium">
                    You May Also Like
                  </p>
                  <h2 className="mt-1 font-serif text-3xl font-semibold text-[#2D1F18]">
                    Related Creations
                  </h2>
                </div>
                <Link
                  to="/shop"
                  className="text-xs uppercase tracking-[0.15em] font-medium text-[#963A32] hover:underline"
                >
                  View All
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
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

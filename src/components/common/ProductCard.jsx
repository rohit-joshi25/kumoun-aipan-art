import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import ArtworkMedia from './ArtworkMedia';
import { buildProductWhatsAppUrl, getProductPriceText } from '../../utils/whatsapp';

export default function ProductCard({ product }) {
  const primaryImage = product.images?.[0];
  const hasRealPrice =
    (product.pricingType === 'fixed' && typeof product.price === 'number') ||
    (product.pricingType === 'starting' && typeof product.startingPrice === 'number');
  const priceText = getProductPriceText(product);
  const whatsappUrl = buildProductWhatsAppUrl(product, 1);

  return (
    <article className="group flex flex-col transition-transform duration-300 hover:-translate-y-1">
      <Link
        to={`/product/${product.slug}`}
        className="relative block aspect-[4/3] overflow-hidden rounded-xl bg-[#EDE5D6] ring-1 ring-[#E2D7C6]/70 shadow-[0_16px_34px_-28px_rgba(35,26,21,0.55)] transition-shadow duration-300 group-hover:shadow-[0_24px_44px_-24px_rgba(35,26,21,0.45)]"
        aria-label={`View details for ${product.name}`}
      >
        <ArtworkMedia
          image={primaryImage?.fallback || primaryImage?.src}
          webp={primaryImage?.webp}
          alt={primaryImage?.alt || `${product.name} - ${product.category}`}
          motif={product.motif}
          fallbackLabel="Aipan artwork"
          compact
          imgClassName="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
        />
        <span
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#231A15]/25 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          aria-hidden="true"
        />
        {product.customisable && (
          <span className="absolute left-3 top-3 rounded-full bg-[#FFFCF7]/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8F2D25] shadow-sm backdrop-blur-sm">
            Customisable
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col pt-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8F2D25]/90">
          {product.category}
        </p>

        <h3 className="mt-1.5 font-serif text-xl font-medium text-[#231A15] leading-snug">
          <Link
            to={`/product/${product.slug}`}
            className="transition-colors hover:text-[#8F2D25]"
          >
            {product.name}
          </Link>
        </h3>

        <p className="mt-1.5 flex-1 text-sm text-[#5C493E] leading-relaxed line-clamp-2">
          {product.shortDescription}
        </p>

        <div className="mt-4 pt-3.5 border-t border-[#E2D7C6] flex items-center justify-between gap-3">
          {hasRealPrice ? (
            <span className="font-serif text-lg font-semibold text-[#231A15]">{priceText}</span>
          ) : (
            <Link
              to={`/product/${product.slug}`}
              className="text-sm font-medium text-[#231A15] transition-colors hover:text-[#8F2D25]"
            >
              See details
            </Link>
          )}

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#8F2D25]/25 bg-[#FFFCF7] px-3.5 py-1.5 text-xs font-semibold text-[#8F2D25] transition-colors hover:border-[#8F2D25] hover:bg-[#8F2D25] hover:text-[#FFFCF7]"
          >
            <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{hasRealPrice ? 'Order' : 'Ask price'}</span>
          </a>
        </div>
      </div>
    </article>
  );
}

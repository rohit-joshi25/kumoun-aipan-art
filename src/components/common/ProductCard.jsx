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
    <article className="group flex flex-col">
      <Link
        to={`/product/${product.slug}`}
        className="relative block aspect-[4/3] overflow-hidden rounded-sm bg-[#EDE5D6]"
        aria-label={`View details for ${product.name}`}
      >
        <ArtworkMedia
          image={primaryImage?.fallback || primaryImage?.src}
          webp={primaryImage?.webp}
          alt={primaryImage?.alt || `${product.name} - ${product.category}`}
          motif={product.motif}
          fallbackLabel="Aipan artwork"
          compact
          imgClassName="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </Link>

      <div className="flex flex-1 flex-col pt-3.5">
        <p className="text-xs text-[#5C493E]">{product.category}</p>

        <h3 className="mt-1 font-serif text-xl font-medium text-[#231A15] leading-snug">
          <Link
            to={`/product/${product.slug}`}
            className="hover:text-[#8F2D25] transition-colors"
          >
            {product.name}
          </Link>
        </h3>

        <p className="mt-1.5 text-sm text-[#5C493E] leading-relaxed line-clamp-2">
          {product.shortDescription}
        </p>

        <div className="mt-4 pt-3 border-t border-[#E2D7C6] flex items-center justify-between gap-3">
          {hasRealPrice ? (
            <span className="font-serif text-lg font-semibold text-[#231A15]">{priceText}</span>
          ) : (
            <Link
              to={`/product/${product.slug}`}
              className="text-sm font-medium text-[#231A15] hover:text-[#8F2D25] transition-colors"
            >
              See details
            </Link>
          )}

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#8F2D25] hover:text-[#71211B] transition-colors"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>{hasRealPrice ? 'Order' : 'Ask price'}</span>
          </a>
        </div>
      </div>
    </article>
  );
}

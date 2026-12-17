import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, ArrowUpRight, Sparkles } from 'lucide-react';
import ArtworkMedia from './ArtworkMedia';
import { buildProductWhatsAppUrl, getProductPriceText } from '../../utils/whatsapp';

export default function ProductCard({ product }) {
  const primaryImage = product.images?.[0];
  const priceText = getProductPriceText(product);
  const whatsappUrl = buildProductWhatsAppUrl(product, 1);

  return (
    <article className="group flex flex-col bg-white border border-[#C8A477]/40 transition-colors duration-300 hover:border-[#963A32]/60">
      <Link
        to={`/product/${product.slug}`}
        className="relative block aspect-[4/3] overflow-hidden bg-[#FAF7F1] p-2.5"
        aria-label={`View details for ${product.name}`}
      >
        <ArtworkMedia
          image={primaryImage?.fallback || primaryImage?.src}
          webp={primaryImage?.webp}
          alt={primaryImage?.alt || `${product.name} — ${product.category}`}
          motif={product.motif}
          fallbackLabel="Traditional Aipan Motif • Add Studio Photo"
          compact
          imgClassName="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
        />

        {product.customisable && (
          <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 bg-[#F5EFE3]/95 px-2.5 py-1 text-[11px] font-medium tracking-[0.12em] uppercase text-[#65483A] border border-[#C8A477]/60">
            <Sparkles className="w-3 h-3 text-[#963A32]" aria-hidden="true" />
            Customisable
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.16em] text-[#65483A]">
          <span>{product.category}</span>
          <span className="text-[#65483A]/75">{product.id}</span>
        </div>

        <h3 className="mt-2 font-serif text-xl sm:text-2xl font-semibold text-[#2D1F18] leading-snug">
          <Link
            to={`/product/${product.slug}`}
            className="hover:text-[#963A32] transition-colors"
          >
            {product.name}
          </Link>
        </h3>

        <p className="mt-2 text-sm text-[#65483A] leading-relaxed line-clamp-2">
          {product.shortDescription}
        </p>

        <div className="mt-4 pt-4 border-t border-[#C8A477]/30 flex items-baseline justify-between gap-2">
          <span className="font-serif text-lg font-semibold text-[#963A32]">
            {priceText}
          </span>
          <span className="text-xs text-[#65483A]">
            {product.customisable ? 'Personalisation available' : 'Standard handcrafted piece'}
          </span>
        </div>

        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <Link
            to={`/product/${product.slug}`}
            className="inline-flex items-center justify-center gap-1.5 border border-[#65483A]/35 bg-[#FAF7F1] px-3.5 py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-[#2D1F18] transition-colors hover:border-[#963A32] hover:text-[#963A32]"
          >
            <span>View Details</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 bg-[#963A32] px-3.5 py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#782B24]"
          >
            <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>WhatsApp Order</span>
          </a>
        </div>
      </div>
    </article>
  );
}

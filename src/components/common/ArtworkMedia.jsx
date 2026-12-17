import React, { useState } from 'react';
import { AipanArtworkFrame } from './AipanMotifs';

/**
 * Renders supplied product/gallery photography with WebP `<picture>` support,
 * lazy loading, descriptive alt text, and clean fallback to a traditional
 * Aipan motif frame when no photograph has been supplied yet.
 */
export default function ArtworkMedia({
  image,
  webp,
  alt,
  motif = 'traditional-chauk',
  fallbackLabel = 'Traditional Motif Preview',
  eager = false,
  compact = false,
  className = '',
  imgClassName = 'w-full h-full object-cover',
}) {
  const [hasError, setHasError] = useState(false);
  const hasPhoto = Boolean((image || webp) && !hasError);

  if (!hasPhoto) {
    return (
      <AipanArtworkFrame
        motif={motif}
        label={fallbackLabel}
        compact={compact}
        className={className}
      />
    );
  }

  return (
    <picture className={`block w-full h-full ${className}`}>
      {webp && <source srcSet={webp} type="image/webp" />}
      <img
        src={image || webp}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onError={() => setHasError(true)}
        className={imgClassName}
      />
    </picture>
  );
}

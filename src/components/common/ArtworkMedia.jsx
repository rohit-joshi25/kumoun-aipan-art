import React, { useState } from 'react';
import { AipanArtworkFrame } from './AipanMotifs';

function ArtworkImage({ image, webp, alt, imgClassName, eager, onError }) {
  return (
    <picture className="block w-full h-full">
      {webp && <source srcSet={webp} type="image/webp" />}
      <img
        src={image || webp}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onError={onError}
        className={imgClassName}
      />
    </picture>
  );
}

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
  const sourceKey = `${image || ''}|${webp || ''}`;
  const [failedKey, setFailedKey] = useState(null);
  const hasPhoto = Boolean((image || webp) && failedKey !== sourceKey);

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
    <div className={`w-full h-full ${className}`}>
      <ArtworkImage
        key={sourceKey}
        image={image}
        webp={webp}
        alt={alt}
        imgClassName={imgClassName}
        eager={eager}
        onError={() => setFailedKey(sourceKey)}
      />
    </div>
  );
}

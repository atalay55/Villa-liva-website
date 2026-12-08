import { useState, type CSSProperties } from 'react';
import type { Locale, MediaAsset } from '../data/villaMedia';

interface VillaMediaProps {
  asset: MediaAsset;
  locale: Locale;
  priority?: boolean;
  className?: string;
  style?: CSSProperties;
}

export function VillaMedia({
  asset,
  locale,
  priority = false,
  className = '',
  style,
}: VillaMediaProps) {
  const [videoFailed, setVideoFailed] = useState(false);

  const objectPositionStyle: CSSProperties = {
    objectPosition: asset.focalPoint,
    ...style,
  };

  if (asset.type === 'video' && !videoFailed) {
    return (
      <video
        autoPlay
        muted
        loop
        playsInline
        preload={priority ? 'auto' : 'metadata'}
        poster={asset.poster}
        aria-label={asset.alt[locale]}
        onError={() => setVideoFailed(true)}
        className={`h-full w-full object-cover ${className}`}
        style={objectPositionStyle}
      >
        <source src={asset.src} type="video/mp4" />
      </video>
    );
  }

  return (
    <img
      src={asset.type === 'video' && asset.poster ? asset.poster : asset.src}
      alt={asset.alt[locale]}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      className={`h-full w-full object-cover ${className}`}
      style={objectPositionStyle}
    />
  );
}

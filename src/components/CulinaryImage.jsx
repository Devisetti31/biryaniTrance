import React, { useState, useEffect, useMemo } from 'react';
import { Utensils } from 'lucide-react';
import { resolveOptimizedImage } from '../utils/imageOptimization';
import './CulinaryImage.css';

export const CulinaryImage = ({
  src,
  alt,
  className = '',
  fallbackLabel,
  priority = false,
  sizes = '(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw',
  width,
  height,
  objectFit = 'cover',
  objectPosition = 'center',
}) => {
  const resolved = useMemo(
    () => resolveOptimizedImage(src, width, height),
    [src, width, height]
  );
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [resolved?.src]);

  if (hasError || !resolved?.src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#FFEDD5] text-[#F97316] p-6 text-center select-none ${className}`}
        role="img"
        aria-label={alt || fallbackLabel || 'Dish image'}
      >
        <div className="w-12 h-12 rounded-full bg-[#FFF7ED] border border-[#FED7AA] flex items-center justify-center mb-2.5 text-[#DC2626]">
          <Utensils className="w-5 h-5" />
        </div>
        <span className="text-xs font-semibold tracking-wide text-[#292524] line-clamp-1">
          {fallbackLabel || alt}
        </span>
        <span className="text-[11px] text-[#57534E] mt-0.5">
          biryanitrans Kitchen
        </span>
      </div>
    );
  }

  const imgStyle =
    objectFit !== 'cover' || objectPosition !== 'center'
      ? { objectFit, objectPosition }
      : undefined;

  const imgElement = (
    <img
      src={resolved.src}
      srcSet={resolved.srcSet}
      sizes={resolved.srcSet ? sizes : undefined}
      width={resolved.width}
      height={resolved.height}
      alt={alt || fallbackLabel || ''}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      onError={() => setHasError(true)}
      style={imgStyle}
      className="culinary-image-el"
    />
  );

  const hasModernSources = Boolean(resolved.avifSrcSet || resolved.webpSrcSet);

  return (
    <div className={`culinary-image-wrapper ${className}`}>
      {hasModernSources ? (
        <picture className="culinary-image-picture">
          {resolved.avifSrcSet && (
            <source
              type="image/avif"
              srcSet={resolved.avifSrcSet}
              sizes={sizes}
            />
          )}
          {resolved.webpSrcSet && (
            <source
              type="image/webp"
              srcSet={resolved.webpSrcSet}
              sizes={sizes}
            />
          )}
          {imgElement}
        </picture>
      ) : (
        imgElement
      )}
    </div>
  );
};

export default CulinaryImage;

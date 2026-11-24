import React, { useState } from 'react';
import { Utensils } from 'lucide-react';
import './CulinaryImage.css';

export const CulinaryImage = ({
  src,
  alt,
  className = '',
  fallbackLabel,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#FFEDD5] text-[#F97316] p-6 text-center select-none ${className}`}
        role="img"
        aria-label={alt}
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

  return (
    <div className={`culinary-image-wrapper ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setHasError(true)}
        className="culinary-image-el"
      />
    </div>
  );
};

export default CulinaryImage;

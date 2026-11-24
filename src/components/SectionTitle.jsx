import React from 'react';
import './SectionTitle.css';

export const SectionTitle = ({
  kicker,
  title,
  subtitle,
  align = 'center',
  light = false,
}) => {
  const alignmentClasses =
    align === 'center' ? 'text-center mx-auto max-w-2xl' : 'text-left max-w-2xl';

  return (
    <div className={`section-title-block md:mb-12 ${alignmentClasses}`}>
      {kicker && (
        <div
          className={`caption-type mb-2 flex items-center gap-2 ${
            align === 'center' ? 'justify-center' : 'justify-start'
          } ${light ? 'text-[#FBBF24]' : 'text-[#F97316]'}`}
        >
          <span className="font-semibold tracking-wide">{kicker}</span>
        </div>
      )}
      <h2
        className={`heading-h2 ${
          light ? 'text-[#FFF7ED]' : 'text-[#292524]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3 text-body-primary ${
            light ? 'text-[#FFF7ED]/85' : 'text-[#57534E]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionTitle;

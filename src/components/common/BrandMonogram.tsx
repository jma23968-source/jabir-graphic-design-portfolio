import React from 'react';
import { siteConfig } from '../../config/siteConfig';

interface BrandMonogramProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Renders the user's original JM logo from its tightly cropped display copy,
 * preserving the original colors, artwork, and aspect ratio.
 */
export const BrandMonogram: React.FC<BrandMonogramProps> = ({
  size = 'md',
  className = '',
}) => {
  const heightClass =
    size === 'sm'
      ? 'h-9 sm:h-10'
      : size === 'lg'
      ? 'h-16 sm:h-20'
      : 'h-11 sm:h-14';

  return (
    <div
      className={`${heightClass} w-auto inline-flex items-center justify-center shrink-0 relative ${className}`}
    >
      <img
        src={siteConfig.logoPath}
        alt={siteConfig.logoAlt}
        className="h-full w-auto object-contain block select-none"
        draggable={false}
        decoding="async"
      />
    </div>
  );
};

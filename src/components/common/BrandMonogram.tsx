import React from 'react';
import { siteConfig } from '../../config/siteConfig';

interface BrandMonogramProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * BrandMonogram — Renders the official uploaded JM PNG logo directly without
 * decorative borders, white boxes, or recoloring. Tightly trimmed of empty
 * transparent margins while preserving 100% of original artwork and aspect ratio.
 */
export const BrandMonogram: React.FC<BrandMonogramProps> = ({
  size = 'md',
  className = '',
}) => {
  const heightClass =
    size === 'sm'
      ? 'h-9 sm:h-10'
      : size === 'lg'
      ? 'h-14 sm:h-16'
      : 'h-10 sm:h-12';

  return (
    <div
      className={`${heightClass} w-auto inline-flex items-center justify-center shrink-0 relative ${className}`}
    >
      <img
        src={siteConfig.logoPath}
        alt={siteConfig.logoAlt}
        className="brand-monogram-image h-full w-auto object-contain block select-none"
        decoding="async"
      />
      <span
        aria-hidden="true"
        className="brand-monogram-tint absolute inset-0"
        style={{
          '--brand-monogram-mask': `url("${siteConfig.logoPath}")`,
        } as React.CSSProperties}
      />
    </div>
  );
};

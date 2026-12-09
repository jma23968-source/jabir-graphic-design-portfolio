import React from 'react';
import { siteConfig } from '../../config/siteConfig';

interface BrandMonogramProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Renders the exact uploaded full logo. The source PNG has a large transparent
 * canvas, so this viewport trims only that empty margin without editing pixels.
 */
export const BrandMonogram: React.FC<BrandMonogramProps> = ({
  size = 'md',
  className = '',
}) => {
  const logoSizeClass =
    size === 'sm'
      ? 'h-9 w-[58px] sm:h-10 sm:w-[64px]'
      : size === 'lg'
      ? 'h-16 w-[103px] sm:h-20 sm:w-[128px]'
      : 'h-14 w-[90px] sm:h-16 sm:w-[103px]';

  return (
    <div
      className={`${logoSizeClass} relative inline-block shrink-0 overflow-hidden ${className}`}
      style={{ aspectRatio: '3184 / 1986' }}
    >
      <img
        src={siteConfig.logoPath}
        alt={siteConfig.logoAlt}
        className="absolute top-[-33.13%] left-[-27.45%] block h-[168.38%] w-auto max-w-none object-contain select-none"
        draggable={false}
        decoding="async"
      />
    </div>
  );
};

import React from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'header' | 'footer';
  className?: string;
}

export const STUDIO25_LOGO_SRC = '/assets/aistudio/STUDIO-25-LOGO-BANNER_0ecb3cb0.png';

/**
 * Displays the official Studio25 — Independent Music logo banner.
 * The source PNG is 1000x1000 with transparent background and black ink
 * spanning roughly x: 160..839, y: 443..582, so we frame to x: 150..850, y: 430..595.
 * - variant="light": stark black ink for light backgrounds (header, white cards)
 * - variant="dark": crisp white ink via invert for dark/teal backgrounds (footer, press kit)
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  size = 'header',
  className = '',
}) => {
  const heightClass =
    size === 'footer'
      ? 'h-[50px] sm:h-[60px]'
      : 'h-[38px] sm:h-[44px]';

  const toneClass = variant === 'dark' ? 'invert' : '';

  return (
    <span
      className={`relative inline-block aspect-[700/165] overflow-hidden shrink-0 max-w-full select-none ${heightClass} ${className}`}
    >
      <img
        src={STUDIO25_LOGO_SRC}
        alt="Studio25 — Independent Music"
        draggable={false}
        className={`absolute -left-[21.43%] -top-[260.61%] w-[142.86%] h-auto max-w-none block pointer-events-none ${toneClass}`}
      />
    </span>
  );
};

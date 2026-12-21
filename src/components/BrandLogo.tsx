import React from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'header' | 'footer';
  className?: string;
}

export const STUDIO25_LOGO_SRC = '/assets/aistudio/1000022591_42b128b4.jpg';

/**
 * Displays the official Studio25 — CONCEPT | DESIGN | AUDIO | RELEASE mark.
 * - variant="light": for light backgrounds (white header, cards) -> stark black ink, transparent bg
 * - variant="dark": for dark/teal backgrounds (black footer, #063439 cards) -> crisp white ink, transparent bg
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  size = 'header',
  className = '',
}) => {
  const dimensions =
    size === 'footer'
      ? 'w-[196px] sm:w-[228px] h-[60px] sm:h-[70px]'
      : 'w-[148px] sm:w-[174px] h-[46px] sm:h-[54px]';

  const blendStyle =
    variant === 'light'
      ? 'invert brightness-125 contrast-200 mix-blend-multiply'
      : 'brightness-110 contrast-200 mix-blend-screen';

  return (
    <span
      className={`relative inline-block overflow-hidden shrink-0 max-w-full select-none ${dimensions} ${blendStyle} ${className}`}
    >
      <img
        src={STUDIO25_LOGO_SRC}
        alt="Studio25 — Concept | Design | Audio | Release"
        draggable={false}
        className="w-full h-full object-cover object-center scale-[1.06] block pointer-events-none"
      />
    </span>
  );
};

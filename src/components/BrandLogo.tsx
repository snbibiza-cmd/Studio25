import React from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'header' | 'footer';
  className?: string;
}

export const STUDIO25_LOGO_SRC =
  '/assets/aistudio/WhatsApp_Image_2026-05-09_at_16.39.03__1__4ddcc988.jpeg';

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  size = 'header',
  className = '',
}) => {
  const dimensions =
    size === 'footer'
      ? 'w-[188px] sm:w-[216px] h-[58px] sm:h-[66px]'
      : 'w-[144px] sm:w-[164px] h-[44px] sm:h-[50px]';

  const blendStyle =
    variant === 'light'
      ? 'invert brightness-105 contrast-125 mix-blend-multiply'
      : 'contrast-125 mix-blend-screen';

  return (
    <span
      className={`relative inline-block overflow-hidden shrink-0 select-none ${dimensions} ${blendStyle} ${className}`}
    >
      <img
        src={STUDIO25_LOGO_SRC}
        alt="Studio 25 — Concept | Design | Audio | Release"
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover object-center scale-[1.28] block pointer-events-none"
      />
    </span>
  );
};

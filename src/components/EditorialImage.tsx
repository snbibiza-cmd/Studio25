import React, { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  imgClassName?: string;
}

export const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  alt,
  caption,
  className = '',
  imgClassName = '',
}) => {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`group relative overflow-hidden bg-gradient-to-br from-[#DCE5E8] via-[#E9E3D7] to-[#D4C3A3] ${className}`}
    >
      {!failed ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02] ${imgClassName}`}
        />
      ) : (
        <div className="w-full h-full flex flex-col justify-end p-6 bg-gradient-to-br from-[#DCE5E8] via-[#F3F0E9] to-[#B69A70]/35">
          <svg
            aria-hidden="true"
            viewBox="0 0 120 40"
            className="w-20 h-7 text-[#25282B]/40 mb-3"
            fill="none"
          >
            <path
              d="M2 24 C24 8, 42 36, 64 20 C84 6, 102 32, 118 16"
              stroke="currentColor"
              strokeWidth="1.2"
            />
          </svg>
          <span className="font-serif-disp text-xl text-[#25282B]">{alt}</span>
        </div>
      )}
      {caption && (
        <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#25282B]/75 via-[#25282B]/30 to-transparent pointer-events-none">
          <span className="text-xs tracking-[0.04em] text-[#F3F0E9]">{caption}</span>
        </div>
      )}
    </div>
  );
};

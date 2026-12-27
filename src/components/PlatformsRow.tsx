import React from 'react';

const PLATFORMS = [
  'Spotify',
  'Apple Music',
  'iTunes',
  'Amazon Music',
  'Beatport',
  'Traxsource',
  'YouTube',
  'SoundCloud',
  'TikTok',
  'Meta',
  'Payhip',
] as const;

export const PlatformsRow: React.FC = () => {
  return (
    <section
      aria-labelledby="platforms-row-heading"
      className="w-full bg-[#F3F0E9] text-[#25282B] border-b border-[#25282B]/12 py-8 sm:py-10"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 text-center">
        <p
          id="platforms-row-heading"
          className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B69A70] m-0 mb-5"
        >
          Find our music on
        </p>
        <ul className="list-none m-0 p-0 flex flex-wrap lg:flex-nowrap items-center justify-center gap-x-6 gap-y-3 sm:gap-x-7 xl:gap-x-9">
          {PLATFORMS.map((name) => (
            <li key={name} className="whitespace-nowrap">
              {name === 'Payhip' ? (
                <a
                  href="https://payhip.com/Studio25"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-display font-medium text-[14.5px] sm:text-[15.5px] tracking-[-0.01em] text-[#25282B] hover:text-[#B69A70] underline decoration-[#B69A70]/60 underline-offset-4 hover:decoration-[#B69A70]"
                >
                  {name}
                </a>
              ) : (
                <span className="font-display font-medium text-[14.5px] sm:text-[15.5px] tracking-[-0.01em] text-[#25282B]/85">
                  {name}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

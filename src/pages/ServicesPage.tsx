import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICE_DIVISIONS } from '../data/studioData';

interface ServicesPageProps {
  onNavigate: (hash: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  return (
    <>
      <section className="bg-[#ffffff] text-[#060707] pt-28 sm:pt-36 pb-14 sm:pb-20 border-b border-[#060707]/10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-[68ch]">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#1c7e81] m-0">
              Our Services
            </p>
            <h1 className="font-serif-disp font-semibold text-[clamp(2.5rem,5vw,4.3rem)] leading-[1.01] tracking-[-0.02em] text-[#060707] mt-3 mb-5">
              Everything Music. Under One Roof.
            </h1>
            <p className="text-[16.5px] leading-relaxed text-[#060707]/80 max-w-[54ch] m-0">
              We provide professional music services for artists, producers, labels and creative
              partners — from initial studio production through global distribution and hospitality
              entertainment.
            </p>
            <div className="flex flex-wrap gap-3 mt-7">
              <a
                href="#/production"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#/production');
                }}
                className="inline-flex items-center gap-2 bg-[#063439] text-[#ffffff] text-sm font-medium px-6 py-3.5 rounded-none hover:bg-[#e18767] hover:text-[#060707] transition-colors whitespace-nowrap"
              >
                Start Your Project <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="#/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#/contact');
                }}
                className="inline-flex items-center gap-2 border border-[#060707]/25 text-[#060707] text-sm font-medium px-6 py-3.5 rounded-none hover:border-[#060707] transition-colors whitespace-nowrap"
              >
                Work With Us
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#FFFFFF] text-[#060707]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
          {SERVICE_DIVISIONS.map((div, index) => (
            <div
              key={div.id}
              id={div.id}
              className="border border-[#060707]/12 bg-[#ffffff] rounded-none p-7 sm:p-11 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start shadow-[0_2px_16px_rgba(6,7,7,0.04)]"
            >
              <div className="lg:col-span-5">
                <div className="flex items-center gap-3 text-xs text-[#1c7e81] font-medium uppercase tracking-[0.14em] mb-3">
                  <span className="font-mono-code">{div.num}.</span>
                  <span>{div.title}</span>
                </div>
                <h2 className="font-serif-disp font-semibold text-3xl sm:text-4xl text-[#060707] m-0 mb-3">
                  {div.tagline}
                </h2>
                <p className="text-[15.5px] leading-relaxed text-[#060707]/80 m-0 mb-6">
                  {div.description}
                </p>
                <a
                  href={div.ctaHref}
                  onClick={(e) => {
                    e.preventDefault();
                    if (div.ctaHref === '#/services#entertainment') {
                      onNavigate('#/contact?type=Entertainment%20%26%20hospitality');
                    } else {
                      onNavigate(div.ctaHref);
                    }
                  }}
                  className="inline-flex items-center gap-2 bg-[#063439] text-[#ffffff] text-sm font-medium px-6 py-3 rounded-none hover:bg-[#e18767] hover:text-[#060707] transition-colors whitespace-nowrap"
                >
                  {div.ctaLabel} <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>

              <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#060707]/10 rounded-none p-6 sm:p-8">
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#063439] m-0 mb-4">
                  Services Include
                </p>
                <ul className="divide-y divide-[#060707]/10 m-0 p-0 list-none">
                  {div.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="py-3 text-[15px] text-[#060707] flex items-center justify-between gap-4"
                    >
                      <span>{bullet}</span>
                      <span className="font-mono-code text-xs text-[#1c7e81]">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#6394d0]/15/55 text-[#060707] border-t border-[#060707]/10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-[66ch]">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#1c7e81] m-0">
              Entertainment &amp; Hospitality
            </p>
            <h2 className="font-serif-disp font-semibold text-3xl sm:text-4xl text-[#060707] mt-3 mb-4">
              From sunset sessions to poolside experiences.
            </h2>
            <p className="text-base leading-relaxed text-[#060707]/80 m-0">
              Studio 25 Entertainment connects music, artists and venues — crafting bespoke DJ
              bookings, music programming, curated playlists and branded mixes for beach clubs,
              hotels and restaurants worldwide.
            </p>
          </div>
          <div className="shrink-0">
            <a
              href="#/contact?type=Entertainment%20%26%20hospitality"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#/contact?type=Entertainment%20%26%20hospitality');
              }}
              className="inline-flex items-center gap-2 bg-[#063439] text-[#ffffff] text-sm font-medium px-6 py-3.5 rounded-none hover:bg-[#e18767] hover:text-[#060707] transition-colors whitespace-nowrap"
            >
              Enquire About Entertainment <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

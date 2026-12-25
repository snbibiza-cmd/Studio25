import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { EXPANDED_SERVICE_DIVISIONS, STUDIO25_BRAND } from '../data/servicesData';

interface ServicesOverviewSectionProps {
  onNavigate: (to: string) => void;
  eyebrow?: string;
  heading?: string;
}

export const ServicesOverviewSection: React.FC<ServicesOverviewSectionProps> = ({
  onNavigate,
  eyebrow = 'STUDIO 25 · MUSIC. MEDIA. ENTERTAINMENT.',
  heading = 'Everything Music. From Creation to Connection.',
}) => {
  return (
    <section
      id="services-overview"
      aria-labelledby="services-overview-heading"
      className="w-full bg-[#F3F0E9] text-[#25282B] py-16 sm:py-24 border-t border-[#25282B]/12"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#25282B]/15 mb-10">
          <div className="max-w-[66ch]">
            <p className="font-mono-code text-[11px] font-medium uppercase tracking-[0.18em] text-[#B69A70] m-0">
              {eyebrow}
            </p>
            <h2
              id="services-overview-heading"
              className="font-serif-disp font-semibold text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.06] tracking-[-0.02em] text-[#25282B] mt-2.5 mb-3 [text-wrap:balance]"
            >
              {heading}
            </h2>
            <p className="text-[15.5px] leading-relaxed text-[#25282B]/78 m-0">
              Seven integrated divisions across production, labels, artist development, creative
              media, marketing, business solutions and artist bookings.{' '}
              <span className="text-[#25282B] font-medium">{STUDIO25_BRAND.positioning}</span>
            </p>
          </div>

          <a
            href="/services"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/services');
            }}
            className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-lg bg-[#25282B] hover:bg-[#B69A70] text-[#F3F0E9] hover:text-[#25282B] font-mono-code text-[11px] font-medium uppercase tracking-[0.14em] transition-colors whitespace-nowrap shrink-0"
          >
            <span>View Full Services</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {EXPANDED_SERVICE_DIVISIONS.map((div) => (
            <a
              key={div.id}
              href={`/services#${div.id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/services#${div.id}`);
              }}
              className="group rounded-2xl border border-[#25282B]/10 bg-[#FFFFFF]/80 hover:bg-[#FFFFFF] p-6 sm:p-7 flex flex-col justify-between gap-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(37,40,43,0.07)]"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="font-mono-code text-xs font-medium tracking-[0.14em] text-[#B69A70] tabular-nums">
                    {div.num}
                  </span>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#25282B]/40 group-hover:text-[#25282B] transition-colors shrink-0"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-serif-disp font-semibold text-xl leading-snug text-[#25282B] m-0 mb-2">
                  {div.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#25282B]/72 m-0">{div.headline}</p>
              </div>
              <span className="font-mono-code text-[10.5px] uppercase tracking-[0.14em] text-[#25282B]/65 group-hover:text-[#B69A70] transition-colors">
                Explore division →
              </span>
            </a>
          ))}

          {/* Eighth balanced editorial slot linking straight to Contact */}
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/contact');
            }}
            className="group rounded-2xl border border-[#25282B]/15 bg-[#25282B] hover:bg-[#32363A] text-[#F3F0E9] p-6 sm:p-7 flex flex-col justify-between gap-6 transition-all duration-200 hover:-translate-y-0.5 shadow-[0_8px_24px_rgba(37,40,43,0.1)]"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="font-mono-code text-xs font-medium tracking-[0.14em] text-[#B69A70]">
                  ENQUIRE
                </span>
                <ArrowUpRight
                  className="w-4 h-4 text-[#B69A70] shrink-0"
                  aria-hidden="true"
                />
              </div>
              <h3 className="font-serif-disp font-semibold text-xl leading-snug text-[#F3F0E9] m-0 mb-2">
                {STUDIO25_BRAND.subline}
              </h3>
              <p className="text-sm leading-relaxed text-[#F3F0E9]/78 m-0">
                Choose from seven tailored enquiry pathways — from demos and production to websites
                and artist bookings.
              </p>
            </div>
            <span className="font-mono-code text-[10.5px] uppercase tracking-[0.14em] text-[#B69A70]">
              Start a conversation →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};

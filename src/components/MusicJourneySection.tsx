import React from 'react';
import { ArrowRight } from 'lucide-react';
import { MUSIC_JOURNEY_STAGES } from '../data/servicesData';

interface MusicJourneySectionProps {
  onNavigate?: (to: string) => void;
  showHeaderLink?: boolean;
}

export const MusicJourneySection: React.FC<MusicJourneySectionProps> = ({
  onNavigate,
  showHeaderLink = false,
}) => {
  return (
    <section
      id="music-journey"
      aria-labelledby="music-journey-heading"
      className="w-full bg-[#DCE5E8] text-[#25282B] py-16 sm:py-24 border-y border-[#25282B]/12"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#25282B]/15 mb-10">
          <div className="max-w-[60ch]">
            <p className="font-mono-code text-[11px] font-medium uppercase tracking-[0.18em] text-[#25282B]/75 m-0">
              Our Approach · The Complete Music Journey
            </p>
            <h2
              id="music-journey-heading"
              className="font-serif-disp font-semibold text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.06] tracking-[-0.02em] text-[#25282B] mt-2.5 mb-0 [text-wrap:balance]"
            >
              From first idea to lasting connection.
            </h2>
          </div>

          {showHeaderLink && onNavigate && (
            <a
              href="/services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/services');
              }}
              className="inline-flex items-center gap-2 font-mono-code text-[11px] font-medium uppercase tracking-[0.14em] text-[#25282B] hover:text-[#B69A70] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              <span>Explore All Services</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
        </div>

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 m-0 p-0 list-none">
          {MUSIC_JOURNEY_STAGES.map((stage, idx) => (
            <li key={stage.title} className="m-0 p-0 flex">
              <a
                href={stage.href}
                onClick={(e) => {
                  e.preventDefault();
                  const hashIdx = stage.href.indexOf('#');
                  const targetPath = hashIdx >= 0 ? stage.href.slice(0, hashIdx) : stage.href;
                  const targetId = hashIdx >= 0 ? stage.href.slice(hashIdx + 1) : '';
                  if (targetId && window.location.pathname === targetPath) {
                    const el = document.getElementById(targetId);
                    if (el) {
                      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      return;
                    }
                  }
                  if (onNavigate) {
                    onNavigate(stage.href);
                  } else {
                    window.location.href = stage.href;
                  }
                }}
                className="group w-full rounded-2xl border border-[#25282B]/10 bg-[#FFFFFF] p-6 flex flex-col justify-between gap-8 min-h-[210px] transition-all duration-200 hover:bg-[#FFFFFF] hover:border-[#B69A70]/60 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B69A70] shadow-[0_4px_16px_rgba(37,40,43,0.04)] no-underline text-inherit"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono-code text-xs font-medium tracking-[0.14em] text-[#B69A70] tabular-nums">
                    {stage.num}
                  </span>
                  <ArrowRight
                    className={`w-3.5 h-3.5 text-[#25282B]/35 group-hover:text-[#B69A70] group-hover:translate-x-0.5 transition-all shrink-0 ${
                      idx < MUSIC_JOURNEY_STAGES.length - 1 ? '' : 'opacity-0 group-hover:opacity-100'
                    }`}
                    aria-hidden="true"
                  />
                </div>

                <div>
                  <h3 className="font-serif-disp font-semibold text-[1.4rem] tracking-[0.01em] text-[#25282B] group-hover:text-[#B69A70] transition-colors m-0 mb-2">
                    {stage.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#25282B]/78 m-0">
                    {stage.description}
                  </p>
                </div>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

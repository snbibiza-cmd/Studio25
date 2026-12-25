import React from 'react';
import { WHY_STUDIO25_FACTS, WHY_STUDIO25_KEY_STATS } from '../data/servicesData';

interface WhyStudio25SectionProps {
  compact?: boolean;
}

export const WhyStudio25Section: React.FC<WhyStudio25SectionProps> = ({ compact = false }) => {
  return (
    <section
      id="why-studio25"
      aria-labelledby="why-studio25-heading"
      className={`w-full bg-[#F3F0E9] text-[#25282B] ${compact ? 'py-16 sm:py-20' : 'py-20 sm:py-28'}`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left column: Intro + verified headline numbers */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="font-mono-code text-[11px] font-medium uppercase tracking-[0.18em] text-[#B69A70] m-0">
                Why STUDIO25?
              </p>
              <h2
                id="why-studio25-heading"
                className="font-serif-disp font-semibold text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.06] tracking-[-0.02em] text-[#25282B] mt-2.5 mb-4 [text-wrap:balance]"
              >
                One creative partner. Everything music.
              </h2>
              <p className="text-[15.5px] leading-[1.68] text-[#25282B]/78 max-w-[46ch] m-0">
                Built on direct relationships, independent labels and decades of hands-on music
                industry work across Amsterdam, Ibiza and worldwide.
              </p>
            </div>

            <dl className="grid grid-cols-2 gap-4 m-0">
              {WHY_STUDIO25_KEY_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-[#25282B]/10 bg-[#FFFFFF]/85 p-5 sm:p-6 shadow-[0_4px_16px_rgba(37,40,43,0.04)]"
                >
                  <dd className="font-serif-disp font-semibold text-3xl sm:text-[2.35rem] leading-none text-[#25282B] m-0 tabular-nums">
                    {stat.value}
                  </dd>
                  <dt className="text-xs leading-snug text-[#25282B]/70 mt-2.5">
                    {stat.label}
                  </dt>
                </div>
              ))}
            </dl>
          </div>

          {/* Right column: All 8 verified facts */}
          <div className="lg:col-span-7 border-t border-[#25282B]/15">
            <ul className="m-0 p-0 list-none divide-y divide-[#25282B]/12 border-b border-[#25282B]/12">
              {WHY_STUDIO25_FACTS.map((fact) => (
                <li
                  key={fact.num}
                  className="py-5 grid grid-cols-[40px_minmax(0,1fr)] gap-4 items-baseline"
                >
                  <span className="font-mono-code text-xs font-medium tracking-[0.12em] text-[#B69A70] tabular-nums">
                    {fact.num}
                  </span>
                  <div>
                    <h3 className="font-serif-disp font-semibold text-xl leading-snug text-[#25282B] m-0 mb-1">
                      {fact.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#25282B]/75 m-0">
                      {fact.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

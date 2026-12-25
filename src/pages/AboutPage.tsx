import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { STUDIO25_BRAND } from '../data/servicesData';
import { WhyStudio25Section } from '../components/WhyStudio25Section';
import { MusicJourneySection } from '../components/MusicJourneySection';

interface AboutPageProps {
  onNavigate: (to: string) => void;
}

const TIMELINE = [
  {
    year: '2008',
    title: 'Established',
    desc: 'STUDIO25 begins bringing independent music production, DJ culture and label expertise together.',
  },
  {
    year: '2009',
    title: 'Catalogue Launch',
    desc: 'The earliest digital releases launch under the independent TWNTY5 Records catalogue.',
  },
  {
    year: '2010',
    title: 'International Growth',
    desc: 'Expanding digital distribution with independent artists and producers worldwide.',
  },
  {
    year: '2020',
    title: 'Label Family Expansion',
    desc: 'A multi-imprint network covering House, Deep House, Tech House, Progressive, Afro House and Nu Disco.',
  },
  {
    year: 'Today',
    title: '145 Releases & Counting',
    desc: 'Seven integrated divisions across music, media and entertainment under one creative roof.',
  },
];

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-[#F3F0E9] text-[#25282B]">
      <section className="pt-16 sm:pt-24 pb-16 sm:pb-24 border-b border-[#25282B]/12">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-[68ch] space-y-5">
            <p className="font-mono-code text-[11px] font-medium uppercase tracking-[0.18em] text-[#B69A70] m-0">
              About {STUDIO25_BRAND.wordmark} · {STUDIO25_BRAND.pillars}
            </p>
            <h1 className="font-serif-disp font-semibold text-[clamp(2.4rem,5vw,4.25rem)] leading-[1.02] tracking-[-0.025em] text-[#25282B] m-0 [text-wrap:balance]">
              {STUDIO25_BRAND.headline}
            </h1>
            <div className="space-y-4 text-[16px] leading-[1.7] text-[#25282B]/80 max-w-[58ch]">
              {STUDIO25_BRAND.intro.map((p) => (
                <p key={p} className="m-0">
                  {p}
                </p>
              ))}
            </div>
            <p className="font-serif-disp font-semibold text-2xl text-[#25282B] pt-2 m-0">
              {STUDIO25_BRAND.positioning}
            </p>
          </div>
        </div>
      </section>

      <WhyStudio25Section />

      <MusicJourneySection onNavigate={onNavigate} showHeaderLink />

      <section className="py-16 sm:py-24 bg-[#FFFFFF] text-[#25282B] border-t border-[#25282B]/12">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="font-mono-code text-[11px] font-medium uppercase tracking-[0.18em] text-[#B69A70] m-0">
              Milestones
            </p>
            <h2 className="font-serif-disp font-semibold text-3xl sm:text-4xl text-[#25282B] mt-2.5 mb-4">
              Established in 2008. Built for the long term.
            </h2>
            <p className="text-[15.5px] leading-relaxed text-[#25282B]/78 max-w-[44ch] m-0">
              {STUDIO25_BRAND.subline}
            </p>
          </div>

          <div className="lg:col-span-7 border-b border-[#25282B]/14">
            {TIMELINE.map((item) => (
              <div
                key={item.year}
                className="grid grid-cols-[72px_1fr] gap-4 py-5 border-t border-[#25282B]/14"
              >
                <span className="font-mono-code text-xs font-medium text-[#B69A70] pt-1 tabular-nums">
                  {item.year}
                </span>
                <div>
                  <h3 className="font-serif-disp font-semibold text-xl text-[#25282B] m-0 mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#25282B]/76 m-0">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#25282B] text-[#F3F0E9]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div>
            <p className="font-mono-code text-[11px] font-medium uppercase tracking-[0.18em] text-[#B69A70] m-0">
              Work With Us
            </p>
            <h2 className="font-serif-disp font-semibold text-3xl sm:text-4xl text-[#F3F0E9] mt-2 mb-2">
              Let’s Create Something Together.
            </h2>
            <p className="text-[15.5px] text-[#F3F0E9]/78 max-w-[52ch] m-0">
              Explore all seven business divisions or start a tailored enquiry with STUDIO25.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href="/services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/services');
              }}
              className="inline-flex items-center gap-2 min-h-[46px] rounded-lg bg-[#B69A70] hover:bg-[#F3F0E9] text-[#25282B] font-mono-code text-[11px] font-semibold uppercase tracking-[0.14em] px-6 py-3 transition-colors whitespace-nowrap"
            >
              <span>Explore Services</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
              className="inline-flex items-center gap-2 min-h-[46px] rounded-lg border border-[#F3F0E9]/30 hover:border-[#F3F0E9] text-[#F3F0E9] font-mono-code text-[11px] font-medium uppercase tracking-[0.14em] px-6 py-3 transition-colors whitespace-nowrap"
            >
              <span>Contact STUDIO25</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

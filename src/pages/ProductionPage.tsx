import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';
import {
  OFFER,
  PRODUCTION_FAQ,
  PRODUCTION_PROCESS,
  SERVICES,
  money,
  quote,
} from '../data/studioData';
import { ProductionBriefForm } from '../components/Forms';

interface ProductionPageProps {
  onNavigate: (hash: string) => void;
  onToast: (msg: string) => void;
  prefillCode?: string;
  initialStage?: string;
}

const SESSION_STARTERS = [
  {
    stage: 'Just an idea',
    label: '01 · Concept & Idea',
    title: 'Initial Idea / Memo',
    desc: 'Bring a hummed melody, chord loop or references and shape the full production from scratch.',
  },
  {
    stage: 'Vocal recording',
    label: '02 · Vocal Stem',
    title: 'Vocal & Acapella',
    desc: 'Have a lead vocal ready? We build arrangement, vocal editing and tuning around your voice.',
  },
  {
    stage: 'Demo',
    label: '03 · Track Finish',
    title: 'Full Production Package',
    desc: 'Develop your demo into a finished release-ready track with mix, master and visual assets.',
  },
  {
    stage: 'Complete song',
    label: '04 · Final Mix & Master',
    title: 'Mix, Master & Delivery',
    desc: 'Club and streaming-ready sonic polish, stem balances, radio edits and release preparation.',
  },
];

export const ProductionPage: React.FC<ProductionPageProps> = ({
  onNavigate,
  onToast,
  prefillCode = '',
  initialStage = '',
}) => {
  const [selectedStage, setSelectedStage] = useState(initialStage);
  const std = quote(OFFER.standardPackage);

  useEffect(() => {
    if (initialStage) {
      setSelectedStage(initialStage);
    }
  }, [initialStage]);

  const scrollToForm = (e?: React.MouseEvent, presetStage?: string) => {
    e?.preventDefault();
    if (presetStage) setSelectedStage(presetStage);
    const el = document.getElementById('production-enquiry');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <section className="bg-[#ffffff] text-[#060707] pt-28 sm:pt-36 pb-16 sm:pb-24 border-b border-[#060707]/10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-[68ch]">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#1c7e81] m-0">
              Music Production
            </p>
            <h1 className="font-serif-disp font-semibold text-[clamp(2.5rem,5vw,4.3rem)] leading-[1.01] tracking-[-0.02em] text-[#060707] mt-3 mb-5">
              Your Music. Our Expertise.
            </h1>
            <p className="text-[16.5px] leading-relaxed text-[#060707]/80 max-w-[54ch] m-0">
              Have a track that needs professional finishing? Looking to develop an idea into a
              complete production? Studio 25 works with selected artists and producers to deliver
              professional, release-ready music.
            </p>
            <p className="text-[16px] leading-relaxed text-[#060707]/80 max-w-[54ch] mt-4 m-0">
              Every project receives individual attention, clear communication and a professional
              approach.
            </p>
            <div className="flex flex-wrap gap-3 mt-7">
              <a
                href="#production-enquiry"
                onClick={(e) => scrollToForm(e)}
                className="inline-flex items-center gap-2 bg-[#063439] text-[#ffffff] text-sm font-medium px-6 py-3.5 rounded-none hover:bg-[#e18767] hover:text-[#060707] transition-colors whitespace-nowrap shrink-0"
              >
                Get Started <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="#/releases"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#/releases');
                }}
                className="inline-flex items-center gap-2 border border-[#060707]/25 text-[#060707] text-sm font-medium px-6 py-3.5 rounded-none hover:border-[#060707] transition-colors whitespace-nowrap shrink-0"
              >
                Explore Our Catalogue
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Our Production Process */}
      <section className="py-16 sm:py-24 bg-[#FFFFFF] text-[#060707]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex items-end justify-between gap-6 flex-wrap mb-10">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#1c7e81] m-0">
                Our Production Process
              </p>
              <h2 className="font-serif-disp font-semibold text-3xl sm:text-4xl text-[#060707] mt-2 mb-0">
                Clear collaboration from first demo to final master
              </h2>
            </div>
            <p className="text-sm text-[#060707]/80 max-w-[36ch] m-0">
              Scope, schedule and pricing agreed upfront before production starts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-[#063439]/12 border border-[#060707]/12 rounded-none overflow-hidden mb-16">
            {PRODUCTION_PROCESS.map(([num, title, desc]) => (
              <div key={num} className="bg-[#ffffff] p-6 sm:p-7">
                <span className="font-mono-code text-xs text-[#1c7e81]">{num}</span>
                <h3 className="font-serif-disp font-semibold text-xl text-[#060707] mt-2.5 mb-2">
                  {title}
                </h3>
                <p className="text-sm leading-relaxed text-[#060707]/80 m-0">{desc}</p>
              </div>
            ))}
          </div>

          {/* All Production Capabilities */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
            {SERVICES.map(([title, desc], idx) => (
              <div
                key={title}
                className="grid grid-cols-[36px_1fr] gap-4 items-start py-5 border-t border-[#060707]/12"
              >
                <span className="font-mono-code text-xs text-[#1c7e81] pt-1 tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="font-serif-disp font-semibold text-xl text-[#060707] m-0 mb-1">
                    {title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#060707]/80 m-0">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Starters + Introductory Offer Package */}
      <section className="py-16 sm:py-24 bg-[#6394d0]/15/55 text-[#060707] border-y border-[#060707]/10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="mb-12">
            <div className="flex items-end justify-between gap-4 flex-wrap mb-6">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#1c7e81] m-0">
                  Where Are You Starting?
                </p>
                <h2 className="font-serif-disp font-semibold text-3xl sm:text-4xl text-[#060707] mt-2 mb-0">
                  Start from any stage
                </h2>
              </div>
              <span className="text-xs text-[#060707]/80">
                Select an option to pre-fill your project brief
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {SESSION_STARTERS.map((starter) => (
                <button
                  key={starter.stage}
                  type="button"
                  onClick={() => scrollToForm(undefined, starter.stage)}
                  className={`text-left border rounded-none p-5 bg-[#FFFFFF] flex flex-col gap-2 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer ${
                    selectedStage === starter.stage
                      ? 'border-[#063439] ring-1 ring-[#063439] shadow-[0_8px_24px_rgba(130,104,66,0.12)]'
                      : 'border-[#060707]/12 hover:border-[#060707] hover:shadow-[0_8px_24px_rgba(6,7,7,0.06)]'
                  }`}
                >
                  <span className="font-mono-code text-[11px] text-[#1c7e81]">{starter.label}</span>
                  <h3 className="font-serif-disp font-semibold text-xl text-[#060707] m-0">
                    {starter.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#060707]/80 m-0">{starter.desc}</p>
                  <span className="mt-auto pt-3 border-t border-[#060707]/10 text-xs font-medium text-[#060707] inline-flex items-center gap-1">
                    Select stage <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#060707]/15 rounded-none overflow-hidden bg-[#FFFFFF] shadow-[0_12px_32px_rgba(6,7,7,0.06)]">
            <div className="lg:col-span-7 p-7 sm:p-11">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#1c7e81] m-0">
                Standard Package
              </p>
              <h2 className="font-serif-disp font-semibold text-3xl sm:text-4xl text-[#060707] mt-2 mb-4">
                Complete Production Package
              </h2>
              <p className="text-[15.5px] leading-relaxed text-[#060707]/80 max-w-[54ch] m-0">
                A complete production service taking your music from initial concept to release-ready
                delivery — including production, vocal editing, mixing and mastering, artwork,
                promotional visuals and distribution prep.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 mt-6 p-0 list-none text-sm text-[#060707]">
                {[
                  'Full production & arrangement',
                  'Vocal editing, tuning & processing',
                  'Mixing & mastering',
                  'Creative direction & sound design',
                  'Release artwork & visual identity',
                  'Spotify Canvas & social media assets',
                  'Digital distribution & ISRC/EAN prep',
                  'Two revision rounds included',
                ].map((item) => (
                  <li key={item} className="py-2.5 border-t border-[#060707]/10">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 bg-[#063439] text-[#ffffff] p-7 sm:p-11 flex flex-col justify-between gap-7">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#e18767] m-0">
                  Studio 25 Discount
                </p>
                <div className="flex items-start gap-1.5 mt-4">
                  <span className="font-mono-code text-base text-[#ffffff]/90 pt-2">€</span>
                  <span className="font-serif-disp font-semibold text-6xl text-[#ffffff] tabular-nums leading-none">
                    499
                  </span>
                </div>
                <p className="text-xs uppercase tracking-[0.14em] text-[#ffffff]/90 mt-5 mb-1">
                  25% Off Everything (STUDIO25)
                </p>
                <div className="flex items-baseline gap-3 flex-wrap">
                  <span className="font-serif-disp font-semibold text-4xl text-[#e18767] tabular-nums">
                    {money(std.pay)}
                  </span>
                  <span className="text-xs text-[#ffffff]/90 tabular-nums">
                    Save {money(std.disc)} · No cap
                  </span>
                </div>
                <p className="text-xs text-[#ffffff]/90/80 mt-2 mb-0 tabular-nums">
                  50% advance to begin studio work: {money(std.adv)}
                </p>
              </div>

              <div>
                <a
                  href="#production-enquiry"
                  onClick={(e) => scrollToForm(e)}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#e18767] text-[#060707] text-sm font-medium px-6 py-3.5 rounded-none hover:bg-[#ffffff] transition-colors whitespace-nowrap"
                >
                  Get Started <ArrowUpRight className="w-4 h-4" />
                </a>
                <p className="text-xs leading-relaxed text-[#ffffff]/90/75 mt-4 mb-0">
                  Because we are Studio 25, enjoy 25% off all projects with no cap. Agreed project
                  scope and price confirmed in writing before commencing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Enquiry Form */}
      <section id="production-enquiry" className="py-16 sm:py-24 bg-[#ffffff] text-[#060707]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex items-end justify-between gap-6 flex-wrap mb-10">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#1c7e81] m-0">
                Start Your Project
              </p>
              <h2 className="font-serif-disp font-semibold text-3xl sm:text-4xl text-[#060707] mt-2 mb-0">
                Tell us about your music
              </h2>
            </div>
            <p className="text-sm text-[#060707]/80 max-w-[38ch] m-0">
              Share your demo or idea and we will respond within two working days.
            </p>
          </div>

          <ProductionBriefForm
            onNavigate={onNavigate}
            onToast={onToast}
            prefillCode={prefillCode}
            initialStage={selectedStage}
          />
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-20 bg-[#FFFFFF] text-[#060707] border-t border-[#060707]/10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#1c7e81] m-0">
            Questions
          </p>
          <h2 className="font-serif-disp font-semibold text-3xl sm:text-4xl text-[#060707] mt-2 mb-8">
            Production Details
          </h2>

          <div className="border-t border-[#060707]/12">
            {PRODUCTION_FAQ.map(([q, a]) => (
              <details key={q} className="group border-b border-[#060707]/12">
                <summary className="list-none cursor-pointer py-5 flex justify-between items-center gap-5 font-serif-disp font-semibold text-xl text-[#060707] hover:text-[#1c7e81] transition-colors">
                  <span>{q}</span>
                  <Plus className="w-4 h-4 text-[#1c7e81] shrink-0 transition-transform duration-200 group-open:rotate-45" />
                </summary>
                <p className="pb-6 max-w-[74ch] text-[15px] leading-relaxed text-[#060707]/80 m-0">
                  {a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

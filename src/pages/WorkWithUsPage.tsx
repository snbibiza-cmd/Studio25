import React, { useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CONFIG, LABELS, PRODUCTION_PROCESS, SERVICE_DIVISIONS } from '../data/studioData';
import { BookingDeskSection } from '../components/BookingDeskSection';
import { OfferCalculator } from '../components/OfferCalculator';
import { PressKitSection } from '../components/PressKitSection';

interface WorkWithUsPageProps {
  onNavigate: (to: string) => void;
  onToast: (msg: string) => void;
  onCopyOffer?: (code: string) => void;
  copiedOfferCode?: string;
  legalSection?: string | null;
}

const PROCESS_THEMES = [
  { bg: 'bg-[#063439]', text: 'text-[#ffffff]', meta: 'text-[#e18767]', body: 'text-[#ffffff]/90' },
  { bg: 'bg-[#6394d0]', text: 'text-[#060707]', meta: 'text-[#060707]', body: 'text-[#060707]/85' },
  { bg: 'bg-[#1c7e81]', text: 'text-[#ffffff]', meta: 'text-[#ffffff]', body: 'text-[#ffffff]/90' },
  { bg: 'bg-[#e18767]', text: 'text-[#060707]', meta: 'text-[#060707]', body: 'text-[#060707]/85' },
];

export const WorkWithUsPage: React.FC<WorkWithUsPageProps> = ({
  onNavigate,
  onToast,
  onCopyOffer,
  copiedOfferCode = '',
  legalSection = null,
}) => {
  useEffect(() => {
    if (legalSection) {
      const el = document.getElementById('legal');
      if (el) {
        window.setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
      }
    }
  }, [legalSection]);

  const jumpToDesk = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleOfferCopy = (code: string) => {
    onCopyOffer?.(code);
    jumpToDesk();
  };

  return (
    <div className="bg-[#ffffff] text-[#060707]">
      {/* 1. SERVICES INTRO & 2. 4-STEP PROCESS & 3. 25% OFFER + 4. CALCULATOR */}
      <section
        id="production"
        aria-labelledby="work-heading"
        className="pt-10 sm:pt-14 pb-16 sm:pb-24 bg-[#ffffff] text-[#060707]"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b-2 border-[#060707] mb-10">
            <div>
              <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.18em] text-[#063439] m-0">
                MUSIC PRODUCTION &amp; ARTIST SERVICES
              </p>
              <h1
                id="work-heading"
                className="font-display font-bold text-[clamp(2.5rem,5vw,4.2rem)] leading-[0.96] tracking-[-0.02em] text-[#060707] mt-2 mb-0"
              >
                Your Music. Our Expertise.
              </h1>
            </div>
            <p className="text-[15px] text-[#060707]/80 max-w-[48ch] m-0">
              Everything music under one roof — from ghost production, mixing and mastering to cover
              artwork and global label distribution.
            </p>
          </div>

          {/* 4-Step Process */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {PRODUCTION_PROCESS.map(([num, title, desc], idx) => {
              const t = PROCESS_THEMES[idx % 4];
              return (
                <div key={num} className={`${t.bg} ${t.text} p-6 sm:p-7`}>
                  <span className={`font-mono-code text-xs font-semibold tracking-[0.12em] ${t.meta}`}>
                    {num}
                  </span>
                  <h2 className={`font-display font-bold text-xl mt-2.5 mb-2 ${t.text}`}>
                    {title}
                  </h2>
                  <p className={`text-sm leading-relaxed m-0 ${t.body}`}>{desc}</p>
                </div>
              );
            })}
          </div>

          {/* The 25% STUDIO25 Offer & Project Calculator (Appears ONCE site-wide) */}
          <div id="introductory-offer" className="mb-10 scroll-mt-20">
            <OfferCalculator
              onNavigate={() => jumpToDesk()}
              onToast={onToast}
              onCopyOffer={handleOfferCopy}
            />
          </div>

          {/* Service Divisions */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-2 border-[#060707]">
            {SERVICE_DIVISIONS.map((div) => (
              <article
                key={div.id}
                className="bg-[#ffffff] border-r border-b lg:border-b-0 last:border-r-0 border-[#060707] p-6 flex flex-col justify-between gap-4 hover:bg-[#6394d0]/15 transition-colors"
              >
                <div>
                  <span className="font-mono-code text-xs font-semibold text-[#1c7e81]">{div.num}</span>
                  <h3 className="font-display font-bold text-xl text-[#060707] mt-1.5 mb-2">
                    {div.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#060707]/80 m-0">{div.description}</p>
                </div>
                <div className="pt-3 border-t border-[#060707]/15">
                  <button
                    type="button"
                    onClick={jumpToDesk}
                    className="inline-flex items-center gap-1.5 font-mono-code text-[11px] font-semibold uppercase tracking-[0.1em] text-[#060707] hover:text-[#1c7e81] transition-colors cursor-pointer"
                  >
                    {div.ctaLabel} <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PRESS KIT & ASSETS */}
      <PressKitSection onToast={onToast} />

      {/* 6. A&R / PRODUCTION / BOOKING DESK */}
      <BookingDeskSection prefillOfferCode={copiedOfferCode} onToast={onToast} />

      {/* 7. CONTACT SUMMARY */}
      <section className="py-12 sm:py-16 bg-[#ffffff] text-[#060707] border-t-2 border-[#060707]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1c7e81] m-0">
              CONTACT · AMSTERDAM · IBIZA · BEYOND
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#060707] mt-1.5 mb-2">
              {CONFIG.emails.general}
            </h2>
            <p className="font-mono-code text-xs text-[#060707]/80 m-0">
              {LABELS.map((l) => l.name).join(' · ')}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${CONFIG.emails.general}`}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 bg-[#060707] hover:bg-[#1c7e81] text-[#ffffff] font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors whitespace-nowrap"
            >
              <span>Email Studio 25</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href="/music"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/music');
              }}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 border-2 border-[#060707] bg-[#ffffff] hover:bg-[#e18767] text-[#060707] font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors whitespace-nowrap"
            >
              <span>Explore Music</span>
            </a>
          </div>
        </div>
      </section>

      {legalSection && (
        <section
          id="legal"
          className="py-16 bg-[#FFFFFF] text-[#060707] border-t-2 border-[#060707]"
        >
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
            <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1c7e81] m-0">
              Legal Information
            </p>
            {legalSection === 'privacy' && (
              <>
                <h2 className="font-display font-bold text-3xl text-[#060707] mt-2 mb-4">
                  Privacy Policy
                </h2>
                <div className="max-w-[74ch] text-[15px] leading-relaxed text-[#060707]/80 space-y-4">
                  <p>
                    Studio 25 collects contact details and private project links strictly to respond
                    to production enquiries, evaluate demo submissions and coordinate hospitality or
                    label collaborations.
                  </p>
                  <p>
                    Submitted contact details are never sold or shared with unauthorised third
                    parties.
                  </p>
                </div>
              </>
            )}
            {legalSection === 'terms' && (
              <>
                <h2 className="font-display font-bold text-3xl text-[#060707] mt-2 mb-4">
                  Terms &amp; Conditions
                </h2>
                <div className="max-w-[74ch] text-[15px] leading-relaxed text-[#060707]/80 space-y-4">
                  <p>
                    This website outlines Studio 25’s music production services, record labels,
                    artist services and entertainment offerings.
                  </p>
                  <p>
                    Commercial production agreements — including scope, pricing, revisions,
                    deliverables and rights — are confirmed in writing before project work begins.
                  </p>
                </div>
              </>
            )}
          </div>
        </section>
      )}
    </div>
  );
};

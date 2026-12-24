import React, { useEffect } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { CONFIG } from '../data/studioData';
import {
  LABEL_FAMILY_DISPLAY,
  WORK_WITH_US_PATHWAYS,
  WORK_WITH_US_STEPS,
} from '../data/servicesData';
import { BookingDeskSection } from '../components/BookingDeskSection';
import { PressKitSection } from '../components/PressKitSection';

interface WorkWithUsPageProps {
  onNavigate: (to: string) => void;
  onToast: (msg: string) => void;
  onCopyOffer?: (code: string) => void;
  copiedOfferCode?: string;
  legalSection?: string | null;
}

export const WorkWithUsPage: React.FC<WorkWithUsPageProps> = ({
  onNavigate,
  onToast,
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

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, to: string) => {
    e.preventDefault();
    onNavigate(to);
  };

  return (
    <div className="bg-[#F3F0E9] text-[#25282B]">
      {/* 1. VISITOR-FOCUSED HERO */}
      <section
        aria-labelledby="work-hero-heading"
        className="w-full bg-[#F3F0E9] border-b border-[#25282B]/12 pt-14 sm:pt-20 pb-14 sm:pb-18"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
          <div className="lg:col-span-7 space-y-4">
            <p className="font-mono-code text-[11px] font-medium uppercase tracking-[0.2em] text-[#B69A70] m-0">
              Work With STUDIO25
            </p>
            <h1
              id="work-hero-heading"
              className="font-serif-disp font-semibold text-[clamp(2.45rem,4.8vw,4.15rem)] leading-[1.02] tracking-[-0.025em] text-[#25282B] m-0 [text-wrap:balance]"
            >
              Tell us what you are building. Let’s take the next step.
            </h1>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <p className="text-[15.5px] leading-[1.68] text-[#25282B]/80 m-0">
              Every project starts differently — a demo ready for release, a brand seeking its
              sound, a venue programming a season or a creative partnership. Choose the path that
              fits you best below.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="/contact"
                onClick={(e) => handleLink(e, '/contact')}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 bg-[#25282B] hover:bg-[#B69A70] text-[#F3F0E9] hover:text-[#25282B] font-mono-code text-[11px] font-medium uppercase tracking-[0.14em] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="/services"
                onClick={(e) => handleLink(e, '/services')}
                className="inline-flex items-center gap-1.5 font-mono-code text-[11px] font-medium uppercase tracking-[0.14em] text-[#25282B] hover:text-[#B69A70] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FIVE DISTINCT AUDIENCE PATHWAYS */}
      <section
        id="pathways"
        aria-labelledby="pathways-heading"
        className="w-full bg-[#FFFFFF] text-[#25282B] py-16 sm:py-24 border-b border-[#25282B]/12"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#25282B]/14 mb-2">
            <div>
              <p className="font-mono-code text-[11px] font-medium uppercase tracking-[0.18em] text-[#B69A70] m-0">
                Who We Collaborate With
              </p>
              <h2
                id="pathways-heading"
                className="font-serif-disp font-semibold text-[clamp(1.9rem,3.4vw,2.85rem)] leading-[1.08] tracking-[-0.02em] text-[#25282B] mt-2 mb-0"
              >
                Choose the pathway that matches your goal
              </h2>
            </div>
            <p className="text-sm text-[#25282B]/70 max-w-[38ch] m-0">
              Looking for the full breakdown of all seven divisions?{' '}
              <a
                href="/services"
                onClick={(e) => handleLink(e, '/services')}
                className="text-[#25282B] hover:text-[#B69A70] underline underline-offset-2"
              >
                View Services →
              </a>
            </p>
          </div>

          <div className="divide-y divide-[#25282B]/14 border-b border-[#25282B]/14">
            {WORK_WITH_US_PATHWAYS.map((pathway) => (
              <article
                key={pathway.id}
                id={pathway.id}
                className="py-9 sm:py-11 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
              >
                <div className="lg:col-span-4 space-y-2">
                  <span className="block font-mono-code text-xs font-medium tracking-[0.14em] text-[#B69A70] tabular-nums">
                    {pathway.num}
                  </span>
                  <h3 className="font-serif-disp font-semibold text-2xl sm:text-[1.7rem] leading-tight text-[#25282B] m-0">
                    {pathway.audience}
                  </h3>
                  <p className="text-sm font-medium text-[#25282B]/72 m-0">{pathway.headline}</p>
                </div>

                <div className="lg:col-span-5 space-y-4">
                  <p className="text-[15.5px] leading-[1.68] text-[#25282B]/80 m-0">
                    {pathway.intro}
                  </p>
                  <p className="font-mono-code text-[11px] uppercase tracking-[0.1em] text-[#25282B]/60 m-0 flex flex-wrap items-center gap-x-2.5 gap-y-1">
                    <span className="text-[#25282B]/45">Related:</span>
                    {pathway.relatedLinks.map((rel, idx) => (
                      <React.Fragment key={rel.href}>
                        {idx > 0 && <span aria-hidden="true">·</span>}
                        <a
                          href={rel.href}
                          onClick={(e) => handleLink(e, rel.href)}
                          className="text-[#25282B]/80 hover:text-[#B69A70] underline underline-offset-2 transition-colors"
                        >
                          {rel.label}
                        </a>
                      </React.Fragment>
                    ))}
                  </p>
                </div>

                <div className="lg:col-span-3 flex flex-col items-start lg:items-end gap-2.5">
                  {pathway.actions.map((action) => (
                    <a
                      key={action.label}
                      href={action.href}
                      onClick={(e) => handleLink(e, action.href)}
                      className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 font-mono-code text-[11px] font-medium uppercase tracking-[0.12em] transition-colors whitespace-nowrap shrink-0 ${
                        action.primary
                          ? 'bg-[#25282B] hover:bg-[#B69A70] text-[#F3F0E9] hover:text-[#25282B]'
                          : 'border border-[#25282B]/25 hover:border-[#25282B] text-[#25282B] bg-transparent'
                      }`}
                    >
                      <span>{action.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. HOW IT WORKS — 3 PRACTICAL STEPS */}
      <section
        aria-labelledby="how-to-start-heading"
        className="w-full bg-[#DCE5E8]/60 text-[#25282B] py-14 sm:py-20 border-b border-[#25282B]/12"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <p className="font-mono-code text-[11px] font-medium uppercase tracking-[0.18em] text-[#25282B]/70 m-0">
            Simple Next Steps
          </p>
          <h2
            id="how-to-start-heading"
            className="font-serif-disp font-semibold text-2xl sm:text-3xl text-[#25282B] mt-2 mb-8"
          >
            From first message to working together
          </h2>

          <ol className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#25282B]/14 border border-[#25282B]/14 m-0 p-0 list-none">
            {WORK_WITH_US_STEPS.map((step) => (
              <li key={step.num} className="bg-[#F3F0E9] p-6 sm:p-8 space-y-3">
                <span className="block font-mono-code text-xs font-medium tracking-[0.14em] text-[#B69A70] tabular-nums">
                  {step.num}
                </span>
                <h3 className="font-serif-disp font-semibold text-xl text-[#25282B] m-0">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#25282B]/78 m-0">{step.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4. PRESS KIT & ASSETS */}
      <PressKitSection onToast={onToast} />

      {/* 5. QUICK A&R / PRODUCTION / BOOKING DESK */}
      <BookingDeskSection prefillOfferCode={copiedOfferCode} onToast={onToast} />

      {/* 6. DIRECT CONTACT SUMMARY */}
      <section className="py-12 sm:py-16 bg-[#F3F0E9] text-[#25282B] border-t border-[#25282B]/14">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <p className="font-mono-code text-[11px] font-medium uppercase tracking-[0.18em] text-[#B69A70] m-0">
              Direct Contact · Amsterdam · Ibiza · Worldwide
            </p>
            <h2 className="font-serif-disp font-semibold text-2xl sm:text-3xl text-[#25282B] m-0">
              {CONFIG.emails.general}
            </h2>
            <p className="text-xs text-[#25282B]/70 m-0">
              {LABEL_FAMILY_DISPLAY.join(' · ')}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="/contact"
              onClick={(e) => handleLink(e, '/contact')}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 bg-[#25282B] hover:bg-[#B69A70] text-[#F3F0E9] hover:text-[#25282B] font-mono-code text-[11px] font-medium uppercase tracking-[0.12em] transition-colors whitespace-nowrap"
            >
              <span>All 7 Enquiry Forms</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href="/services"
              onClick={(e) => handleLink(e, '/services')}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 border border-[#25282B]/30 hover:border-[#25282B] text-[#25282B] font-mono-code text-[11px] font-medium uppercase tracking-[0.12em] transition-colors whitespace-nowrap"
            >
              <span>Explore Our Services</span>
            </a>
          </div>
        </div>
      </section>

      {legalSection && (
        <section
          id="legal"
          className="py-16 bg-[#FFFFFF] text-[#25282B] border-t border-[#25282B]/14"
        >
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
            <p className="font-mono-code text-[11px] font-medium uppercase tracking-[0.16em] text-[#B69A70] m-0">
              Legal Information
            </p>
            {legalSection === 'privacy' && (
              <>
                <h2 className="font-serif-disp font-semibold text-3xl text-[#25282B] mt-2 mb-4">
                  Privacy Policy
                </h2>
                <div className="max-w-[74ch] text-[15px] leading-relaxed text-[#25282B]/80 space-y-4">
                  <p>
                    STUDIO25 collects contact details and private project links strictly to respond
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
                <h2 className="font-serif-disp font-semibold text-3xl text-[#25282B] mt-2 mb-4">
                  Terms &amp; Conditions
                </h2>
                <div className="max-w-[74ch] text-[15px] leading-relaxed text-[#25282B]/80 space-y-4">
                  <p>
                    This website outlines STUDIO25’s music production services, record labels,
                    artist services and entertainment offerings.
                  </p>
                  <p>
                    Commercial production agreements — including scope, deliverables, timelines and
                    rights — are confirmed in writing before project work begins.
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

import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  EXPANDED_SERVICE_DIVISIONS,
  ExpandedServiceDivision,
  STUDIO25_BRAND,
} from '../data/servicesData';
import { MusicJourneySection } from '../components/MusicJourneySection';
import { WhyStudio25Section } from '../components/WhyStudio25Section';

interface ServicesPageProps {
  onNavigate: (to: string) => void;
}

const DivisionMediaBlock: React.FC<{ division: ExpandedServiceDivision }> = ({ division }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (division.image && !imgFailed) {
    return (
      <figure className="m-0 overflow-hidden rounded-2xl border border-[#25282B]/12 bg-[#DCE5E8]/40 max-w-[380px] shadow-[0_8px_24px_rgba(37,40,43,0.06)]">
        <div className="aspect-[4/3] max-h-[260px] w-full overflow-hidden">
          <img
            src={division.image}
            alt={division.imageAlt || division.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover block"
          />
        </div>
      </figure>
    );
  }

  return null;
};

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, to: string) => {
    e.preventDefault();
    onNavigate(to);
  };

  const scrollToDivision = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-[#FFFFFF] text-[#25282B]">
      {/* 1. BRAND POSITIONING HERO */}
      <section
        id="services-top"
        aria-labelledby="services-hero-heading"
        className="w-full bg-[#F3F0E9] border-b border-[#25282B]/12"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-14 sm:pt-20 pb-14 sm:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end">
            <div className="lg:col-span-7 space-y-5">
              <p className="font-mono-code text-[11px] font-medium uppercase tracking-[0.2em] text-[#B69A70] m-0">
                {STUDIO25_BRAND.wordmark}
                <span className="mx-2.5 text-[#25282B]/35" aria-hidden="true">
                  ·
                </span>
                {STUDIO25_BRAND.pillars}
              </p>

              <h1
                id="services-hero-heading"
                className="font-serif-disp font-semibold text-[clamp(2.5rem,5vw,4.35rem)] leading-[1.02] tracking-[-0.025em] text-[#25282B] m-0 [text-wrap:balance]"
              >
                {STUDIO25_BRAND.headline}
              </h1>

              <p className="font-mono-code text-xs uppercase tracking-[0.16em] text-[#25282B]/70 m-0 pt-1">
                {STUDIO25_BRAND.positioning}
              </p>
            </div>

            <div className="lg:col-span-5 space-y-4">
              {STUDIO25_BRAND.intro.slice(0, 2).map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-[15.5px] leading-[1.68] text-[#25282B]/80 m-0"
                >
                  {paragraph}
                </p>
              ))}
              <p className="font-serif-disp font-semibold text-xl text-[#25282B] m-0 pt-1">
                {STUDIO25_BRAND.subline}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="/contact"
                  onClick={(e) => handleLink(e, '/contact')}
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-lg bg-[#25282B] hover:bg-[#B69A70] text-[#F3F0E9] hover:text-[#25282B] font-mono-code text-[11px] font-medium uppercase tracking-[0.14em] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Discuss Your Project</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="#music-production"
                  onClick={(e) => scrollToDivision(e, 'music-production')}
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-lg border border-[#25282B]/30 hover:border-[#25282B] text-[#25282B] font-mono-code text-[11px] font-medium uppercase tracking-[0.14em] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Editorial Hero Visual */}
          {!heroImgFailed && (
            <div className="mt-10 sm:mt-12 overflow-hidden rounded-2xl border border-[#25282B]/12 bg-[#DCE5E8]/40 max-w-[920px] shadow-[0_12px_32px_rgba(37,40,43,0.08)]">
              <div className="aspect-[16/9] max-h-[380px] w-full overflow-hidden">
                <img
                  src={STUDIO25_BRAND.heroImage}
                  alt={STUDIO25_BRAND.heroImageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-full object-cover block"
                />
              </div>
            </div>
          )}

          {/* Brand Context Paragraphs */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-12 pt-8 border-t border-[#25282B]/12">
            {STUDIO25_BRAND.intro.slice(2).map((paragraph) => (
              <p
                key={paragraph}
                className="text-[15.5px] leading-[1.7] text-[#25282B]/80 m-0 max-w-[60ch]"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* 2. QUICK DIVISION INDEX */}
      <nav
        aria-label="Service divisions index"
        className="w-full bg-[#F3F0E9] border-b border-[#25282B]/12"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-4 overflow-x-auto">
          <ul className="flex items-center gap-x-7 gap-y-2 m-0 p-0 list-none min-w-max">
            {EXPANDED_SERVICE_DIVISIONS.map((div) => (
              <li key={div.id}>
                <a
                  href={`#${div.id}`}
                  onClick={(e) => scrollToDivision(e, div.id)}
                  className="inline-flex items-baseline gap-2 py-1.5 text-xs font-medium text-[#25282B]/78 hover:text-[#B69A70] transition-colors whitespace-nowrap"
                >
                  <span className="font-mono-code text-[11px] text-[#B69A70] tabular-nums">
                    {div.num}
                  </span>
                  <span>{div.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* 3. SEVEN COMPLETE BUSINESS DIVISIONS */}
      <div className="divide-y divide-[#25282B]/12">
        {EXPANDED_SERVICE_DIVISIONS.map((division, idx) => {
          const isEven = idx % 2 === 1;
          const isGrouped = division.bulletGroups.length > 1;
          const surfaceClass =
            division.id === 'business-media'
              ? 'bg-[#DCE5E8]/55'
              : isEven
                ? 'bg-[#FFFFFF]'
                : 'bg-[#FFFFFF]';
          const contactUrl = `/contact?type=${encodeURIComponent(division.enquiryQueryParam)}`;

          return (
            <section
              key={division.id}
              id={division.id}
              aria-labelledby={`${division.id}-heading`}
              className={`w-full ${surfaceClass} py-16 sm:py-24 scroll-mt-[72px]`}
            >
              <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
                {/* Division Header */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                  {/* Left: Editorial Copy & CTA */}
                  <div className={`${division.image ? 'lg:col-span-5' : 'lg:col-span-5'} space-y-5`}>
                    <p className="font-mono-code text-[11px] font-medium uppercase tracking-[0.18em] text-[#B69A70] m-0">
                      <span className="tabular-nums">{division.num}</span>
                      <span className="mx-2 text-[#25282B]/35" aria-hidden="true">
                        —
                      </span>
                      <span className="text-[#25282B]/75">{division.title}</span>
                    </p>

                    <h2
                      id={`${division.id}-heading`}
                      className="font-serif-disp font-semibold text-[clamp(1.9rem,3.3vw,2.85rem)] leading-[1.08] tracking-[-0.02em] text-[#25282B] m-0 [text-wrap:balance]"
                    >
                      {division.headline}
                    </h2>

                    <div className="space-y-3.5 text-[15.5px] leading-[1.68] text-[#25282B]/80">
                      {division.intro.map((p) => (
                        <p key={p} className="m-0">
                          {p}
                        </p>
                      ))}
                    </div>

                    {division.closing && (
                      <p className="text-sm leading-relaxed text-[#25282B]/72 m-0 pt-2 border-t border-[#25282B]/12">
                        {division.closing}
                      </p>
                    )}

                    <div className="pt-2">
                      <a
                        href={contactUrl}
                        onClick={(e) => handleLink(e, contactUrl)}
                        className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-lg bg-[#25282B] hover:bg-[#B69A70] text-[#F3F0E9] hover:text-[#25282B] font-mono-code text-[11px] font-medium uppercase tracking-[0.14em] transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>{division.ctaLabel}</span>
                        <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </a>
                    </div>

                    {division.image && (
                      <div className="pt-4">
                        <DivisionMediaBlock division={division} />
                      </div>
                    )}

                    {/* Extra Highlight: Label Family under Division 02 */}
                    {division.extraHighlight && (
                      <div className="pt-6 border-t border-[#25282B]/14 space-y-4">
                        <p className="font-mono-code text-[11px] font-medium uppercase tracking-[0.16em] text-[#B69A70] m-0">
                          {division.extraHighlight.heading}
                        </p>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 m-0 p-0 list-none">
                          {division.extraHighlight.items.map((labelName) => (
                            <li
                              key={labelName}
                              className="rounded-xl border border-[#25282B]/10 bg-[#FFFFFF] px-4 py-3 text-sm font-medium text-[#25282B]"
                            >
                              {labelName}
                            </li>
                          ))}
                        </ul>
                        {division.extraHighlight.note && (
                          <p className="text-sm leading-relaxed text-[#25282B]/78 m-0">
                            {division.extraHighlight.note}
                          </p>
                        )}
                        <a
                          href="/music#labels"
                          onClick={(e) => handleLink(e, '/music#labels')}
                          className="inline-flex items-center gap-1.5 font-mono-code text-[11px] font-medium uppercase tracking-[0.12em] text-[#25282B] hover:text-[#B69A70] underline underline-offset-4 transition-colors"
                        >
                          <span>Browse Release Catalogue</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    )}
                  </div>

                  {/* Right: Complete Services Lists */}
                  <div className="lg:col-span-7">
                    {isGrouped ? (
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-2">
                        {division.bulletGroups.map((group) => (
                          <div key={group.heading} className="space-y-4">
                            <h3 className="font-mono-code text-[11px] font-medium uppercase tracking-[0.16em] text-[#25282B] pb-3 border-b border-[#25282B]/20 m-0">
                              {group.heading}
                            </h3>
                            <ul className="m-0 p-0 list-none divide-y divide-[#25282B]/10 border-b border-[#25282B]/10">
                              {group.items.map((item) => (
                                <li
                                  key={item}
                                  className="py-2.5 text-[14.5px] leading-snug text-[#25282B]/84"
                                >
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="bg-[#FFFFFF]/80 border border-[#25282B]/10 rounded-2xl p-6 sm:p-9 shadow-[0_6px_22px_rgba(37,40,43,0.04)]">
                        {division.bulletGroups.map((group) => (
                          <div key={group.heading || division.id}>
                            <p className="font-mono-code text-[11px] font-medium uppercase tracking-[0.16em] text-[#B69A70] m-0 pb-4 border-b border-[#25282B]/12">
                              {group.heading || 'Services'}
                            </p>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 m-0 p-0 list-none">
                              {group.items.map((item, itemIdx) => (
                                <li
                                  key={item}
                                  className="py-3.5 border-b border-[#25282B]/10 flex items-baseline gap-3 text-[14.5px] leading-snug text-[#25282B]/86"
                                >
                                  <span className="font-mono-code text-[11px] text-[#B69A70] shrink-0 tabular-nums">
                                    {String(itemIdx + 1).padStart(2, '0')}
                                  </span>
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* 4. OUR APPROACH — 6-STAGE COMPLETE MUSIC JOURNEY */}
      <MusicJourneySection onNavigate={onNavigate} />

      {/* 5. WHY STUDIO25? — 8 VERIFIED FACTS */}
      <WhyStudio25Section />

      {/* 6. CLOSING ENQUIRY BAND */}
      <section className="w-full bg-[#25282B] text-[#F3F0E9] py-16 sm:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-[62ch] space-y-3">
            <p className="font-mono-code text-[11px] font-medium uppercase tracking-[0.18em] text-[#B69A70] m-0">
              {STUDIO25_BRAND.positioning}
            </p>
            <h2 className="font-serif-disp font-semibold text-[clamp(2rem,3.8vw,3.2rem)] leading-[1.06] tracking-[-0.02em] text-[#F3F0E9] m-0 [text-wrap:balance]">
              Ready to take your next music project forward?
            </h2>
            <p className="text-[15.5px] leading-relaxed text-[#F3F0E9]/78 m-0">
              Select the enquiry pathway that fits your project — production, demo submissions,
              artist development, websites &amp; creative media, marketing, business projects or
              artist bookings.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="/contact"
              onClick={(e) => handleLink(e, '/contact')}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-lg bg-[#B69A70] hover:bg-[#FFFFFF] text-[#25282B] font-mono-code text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="/work-with-us"
              onClick={(e) => handleLink(e, '/work-with-us')}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-lg border border-[#F3F0E9]/30 hover:border-[#F3F0E9] text-[#F3F0E9] font-mono-code text-[11px] font-medium uppercase tracking-[0.14em] transition-colors whitespace-nowrap shrink-0"
            >
              <span>How to Work With Us</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

import React, { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CONFIG } from '../data/studioData';
import { ENQUIRY_PATHWAYS, STUDIO25_BRAND, resolveEnquiryPathway } from '../data/servicesData';
import { ContactForm } from '../components/Forms';

interface ContactPageProps {
  onNavigate: (to: string) => void;
  onToast: (msg: string) => void;
  legalSection?: string | null;
  initialEnquiryType?: string;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  onNavigate,
  onToast,
  legalSection,
  initialEnquiryType = '',
}) => {
  const [selectedEnquiryType, setSelectedEnquiryType] = useState(initialEnquiryType);

  useEffect(() => {
    if (initialEnquiryType) {
      setSelectedEnquiryType(initialEnquiryType);
    }
  }, [initialEnquiryType]);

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

  const activeId = resolveEnquiryPathway(selectedEnquiryType);

  const handleSelectPathway = (label: string) => {
    setSelectedEnquiryType(label);
    const el = document.getElementById('contact-form-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-[#F3F0E9] text-[#25282B]">
      <section className="pt-14 sm:pt-20 pb-16 sm:pb-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#25282B]/14 mb-12">
            <div className="max-w-[54ch]">
              <p className="font-mono-code text-[11px] font-medium uppercase tracking-[0.18em] text-[#B69A70] m-0">
                {STUDIO25_BRAND.wordmark} · Contact &amp; Enquiries
              </p>
              <h1 className="font-serif-disp font-semibold text-[clamp(2.4rem,4.8vw,4.1rem)] leading-[1.02] tracking-[-0.025em] text-[#25282B] mt-2.5 mb-0 [text-wrap:balance]">
                One creative partner. Start your enquiry.
              </h1>
            </div>
            <div className="space-y-2 max-w-[44ch]">
              <p className="text-[15.5px] leading-relaxed text-[#25282B]/78 m-0">
                Select one of our seven enquiry pathways to see tailored questions for your project,
                release, website or artist booking.
              </p>
              <p className="font-mono-code text-xs uppercase tracking-[0.14em] text-[#25282B]/65 m-0">
                {STUDIO25_BRAND.positioning}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left: Seven Enquiry Pathways */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="font-mono-code text-[11px] font-medium uppercase tracking-[0.16em] text-[#25282B]/65 m-0 mb-3">
                  Choose a Pathway
                </p>
                <div className="border-t border-[#25282B]/14 divide-y divide-[#25282B]/12 border-b">
                  {ENQUIRY_PATHWAYS.map((pathway, idx) => {
                    const isSelected = activeId === pathway.id;
                    return (
                      <button
                        key={pathway.id}
                        type="button"
                        onClick={() => handleSelectPathway(pathway.label)}
                        aria-pressed={isSelected}
                        className={`w-full text-left rounded-xl grid grid-cols-[36px_minmax(0,1fr)_auto] gap-3 items-baseline py-4 px-3.5 transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#FFFFFF] text-[#25282B] shadow-[0_4px_14px_rgba(37,40,43,0.05)]'
                            : 'hover:bg-[#FFFFFF]/65 text-[#25282B]'
                        }`}
                      >
                        <span className="font-mono-code text-xs text-[#B69A70] tabular-nums">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="min-w-0">
                          <span className="block font-serif-disp font-semibold text-lg leading-snug text-[#25282B]">
                            {pathway.label}
                          </span>
                          <span className="block text-xs leading-relaxed text-[#25282B]/70 mt-1">
                            {pathway.description}
                          </span>
                        </span>
                        <ArrowUpRight
                          className={`w-4 h-4 shrink-0 self-center transition-colors ${
                            isSelected ? 'text-[#B69A70]' : 'text-[#25282B]/30'
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-2xl border border-[#25282B]/12 bg-[#DCE5E8]/60 p-6 space-y-3">
                <p className="font-mono-code text-[11px] font-medium uppercase tracking-[0.16em] text-[#25282B]/70 m-0">
                  Direct Contact
                </p>
                <div className="space-y-2 text-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[#25282B]/75">Enquiries, Demos &amp; Bookings</span>
                    <a
                      href={`mailto:${CONFIG.emails.general}`}
                      className="font-mono-code text-xs text-[#25282B] hover:text-[#B69A70] underline underline-offset-2 transition-colors break-all"
                    >
                      {CONFIG.emails.general}
                    </a>
                  </div>
                </div>
                <div className="pt-2">
                  <a
                    href="/services"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/services');
                    }}
                    className="inline-flex items-center gap-1.5 font-mono-code text-[11px] font-medium uppercase tracking-[0.12em] text-[#25282B] hover:text-[#B69A70] underline underline-offset-4 transition-colors"
                  >
                    <span>Explore all 7 service divisions</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Dynamic Conditional Enquiry Form */}
            <div id="contact-form-section" className="lg:col-span-7 scroll-mt-24">
              <ContactForm
                onNavigate={onNavigate}
                onToast={onToast}
                initialEnquiryType={selectedEnquiryType}
              />
            </div>
          </div>
        </div>
      </section>

      {legalSection && (
        <section
          id="legal"
          className="py-16 bg-[#FFFFFF] text-[#25282B] border-t border-[#25282B]/12"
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
                    to production enquiries, evaluate demo submissions and coordinate artist
                    bookings, creative projects or label collaborations.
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
                    artist development, creative design, websites, media, marketing, business and
                    entertainment offerings.
                  </p>
                  <p>
                    Commercial agreements — including scope, deliverables, timelines and rights —
                    are confirmed in writing before project work begins.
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

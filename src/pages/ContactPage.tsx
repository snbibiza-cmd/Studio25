import React, { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CONFIG } from '../data/studioData';
import { ContactForm, DemoSubmissionForm } from '../components/Forms';

interface ContactPageProps {
  onNavigate: (hash: string) => void;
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
  const [mode, setMode] = useState<'enquiry' | 'demo'>('enquiry');
  const [selectedEnquiryType, setSelectedEnquiryType] = useState(initialEnquiryType);

  useEffect(() => {
    if (initialEnquiryType) {
      setMode('enquiry');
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

  return (
    <>
      <section className="bg-[#ffffff] text-[#060707] pt-28 sm:pt-36 pb-16 sm:pb-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex items-end justify-between gap-6 flex-wrap mb-12">
            <div className="max-w-[34ch]">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#1c7e81] m-0">
                Work With Us
              </p>
              <h1 className="font-serif-disp font-semibold text-[clamp(2.5rem,5vw,4.3rem)] leading-[1.01] tracking-[-0.02em] text-[#060707] mt-3 mb-0">
                Let’s Create Something Together.
              </h1>
            </div>
            <p className="text-base leading-relaxed text-[#060707]/80 max-w-[46ch] m-0">
              Whether you’re an artist looking for professional production, a producer interested in
              releasing music, or a business looking for creative music solutions, we’d love to
              hear from you.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="border border-[#060707]/12 bg-[#FFFFFF] rounded-none p-7 shadow-[0_2px_12px_rgba(6,7,7,0.03)]">
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#1c7e81] m-0">
                  Send Us Your Demo
                </p>
                <h2 className="font-serif-disp font-semibold text-2xl text-[#060707] mt-2 mb-3">
                  Share your music with our A&amp;R team
                </h2>
                <p className="text-sm leading-relaxed text-[#060707]/80 m-0 mb-5">
                  Our team of professionals will listen to your music and consider whether we can
                  help with your next project.
                </p>
                <button
                  type="button"
                  onClick={() => setMode(mode === 'demo' ? 'enquiry' : 'demo')}
                  className="inline-flex items-center gap-2 border border-[#060707] text-[#060707] text-xs font-medium px-5 py-2.5 rounded-none hover:bg-[#063439] hover:text-[#ffffff] transition-colors cursor-pointer"
                >
                  {mode === 'demo' ? 'Switch to General Enquiry Form' : 'Open Demo Submission Form'}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="border-t border-[#060707]/12">
                {[
                  {
                    num: '01',
                    title: 'Music Production',
                    body: 'Full production, ghost production, vocal editing, mixing and mastering. 25% off all services because we are Studio 25.',
                    action: () => onNavigate('#/production'),
                  },
                  {
                    num: '02',
                    title: 'Record Labels & Releases',
                    body: 'TWNTY5 Records, Funky Gorilla Records, Relex Music, Peppermint Clubbing Records and B8 Records.',
                    action: () => onNavigate('#/labels'),
                  },
                  {
                    num: '03',
                    title: 'Hospitality & Entertainment',
                    body: 'DJ bookings, curated playlists and music programming for beach clubs, hotels and restaurants.',
                    action: () => {
                      setMode('enquiry');
                      setSelectedEnquiryType('Entertainment & hospitality');
                    },
                  },
                  {
                    num: '04',
                    title: 'Website & Catalogue',
                    body: `${CONFIG.domain} — Explore releases on Spotify, Beatport and YouTube (@Studio25music).`,
                    action: () => onNavigate('#/releases'),
                  },
                ].map((row) => (
                  <button
                    key={row.num}
                    type="button"
                    onClick={row.action}
                    className="w-full text-left grid grid-cols-[38px_1fr] gap-4 items-start py-4 border-b border-[#060707]/12 hover:bg-[#FFFFFF]/70 transition-colors cursor-pointer"
                  >
                    <span className="font-mono-code text-xs text-[#1c7e81] pt-1">{row.num}</span>
                    <div>
                      <h3 className="font-serif-disp font-semibold text-xl text-[#060707] m-0 mb-1">
                        {row.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#060707]/80 m-0">{row.body}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div id="contact-form-section" className="lg:col-span-7">
              <div className="inline-flex border border-[#060707]/15 bg-[#FFFFFF] rounded-none p-1 mb-5">
                <button
                  type="button"
                  onClick={() => setMode('enquiry')}
                  className={`text-xs font-medium px-4 py-2 rounded-none transition-colors cursor-pointer ${
                    mode === 'enquiry'
                      ? 'bg-[#063439] text-[#ffffff]'
                      : 'text-[#060707]/80 hover:text-[#060707]'
                  }`}
                >
                  Production &amp; Business Enquiry
                </button>
                <button
                  type="button"
                  onClick={() => setMode('demo')}
                  className={`text-xs font-medium px-4 py-2 rounded-none transition-colors cursor-pointer ${
                    mode === 'demo'
                      ? 'bg-[#063439] text-[#ffffff]'
                      : 'text-[#060707]/80 hover:text-[#060707]'
                  }`}
                >
                  Send Us Your Demo
                </button>
              </div>

              {mode === 'enquiry' ? (
                <ContactForm
                  onNavigate={onNavigate}
                  onToast={onToast}
                  initialEnquiryType={selectedEnquiryType}
                />
              ) : (
                <DemoSubmissionForm onNavigate={onNavigate} onToast={onToast} />
              )}
            </div>
          </div>
        </div>
      </section>

      {legalSection && (
        <section
          id="legal"
          className="py-16 bg-[#FFFFFF] text-[#060707] border-t border-[#060707]/12"
        >
          <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#1c7e81] m-0">
              Legal Information
            </p>
            {legalSection === 'privacy' && (
              <>
                <h2 className="font-serif-disp font-semibold text-3xl text-[#060707] mt-2 mb-4">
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
                <h2 className="font-serif-disp font-semibold text-3xl text-[#060707] mt-2 mb-4">
                  Terms &amp; Conditions
                </h2>
                <div className="max-w-[74ch] text-[15px] leading-relaxed text-[#060707]/80 space-y-4">
                  <p>
                    This website outlines Studio 25’s music production services, record labels,
                    artist services and entertainment offerings.
                  </p>
                  <p>
                    Commercial production agreements—including scope, introductory pricing,
                    revisions, deliverables and rights—are confirmed in writing before project work
                    begins.
                  </p>
                </div>
              </>
            )}
          </div>
        </section>
      )}
    </>
  );
};

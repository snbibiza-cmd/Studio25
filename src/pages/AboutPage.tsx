import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { WHY_STUDIO_25 } from '../data/studioData';

interface AboutPageProps {
  onNavigate: (to: string) => void;
}

const TIMELINE = [
  {
    year: '2009',
    title: 'Founded',
    desc: 'Early electronic productions and the opening of the TWNTY5 Records catalogue.',
  },
  {
    year: '2010',
    title: 'International Growth',
    desc: 'Expanding digital distribution with independent artists worldwide.',
  },
  {
    year: '2020',
    title: 'Label Portfolio',
    desc: 'Multiple imprints built around House, Deep House, Tech House and Melodic House.',
  },
  {
    year: '2026',
    title: 'Five Independent Imprints',
    desc: 'Production, artist services, record labels and entertainment under one roof.',
  },
  {
    year: '2027',
    title: 'Rolling Pipeline',
    desc: 'Upcoming singles and full-length artist campaigns preparing for release.',
  },
];

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <>
      <section className="bg-[#ffffff] text-[#060707] pt-28 sm:pt-36 pb-16 sm:pb-24 border-b border-[#060707]/10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-[70ch]">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#1c7e81] m-0">
              About Studio 25
            </p>
            <h1 className="font-serif-disp font-semibold text-[clamp(2.5rem,5vw,4.3rem)] leading-[1.01] tracking-[-0.02em] text-[#060707] mt-3 mb-5">
              Independent by Nature. Driven by Music.
            </h1>
            <div className="space-y-4 text-[16px] leading-relaxed text-[#060707]/80 max-w-[58ch]">
              <p className="m-0">
                Studio 25 is an independent music company built around creativity, production
                and the development of music and artists.
              </p>
              <p className="m-0">
                Since 2009, we have been building music projects, developing artists and creating
                opportunities across the international electronic music scene.
              </p>
              <p className="m-0">
                With a background in music production, record labels, artist development and
                digital distribution, we bring creative ideas and professional expertise together
                under one roof.
              </p>
              <p className="m-0">
                From the first production idea to the final release, we help turn musical
                ambitions into finished projects.
              </p>
            </div>
            <p className="font-serif-disp font-semibold text-2xl text-[#060707] mt-6 mb-0">
              Amsterdam · Ibiza · Beyond.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-[#063439]/12 border border-[#060707]/12 rounded-none overflow-hidden mt-12">
            {[
              { value: '2009', label: 'Independent since' },
              { value: 'Five', label: 'Independent record labels' },
              { value: 'Global', label: 'Digital distribution' },
              { value: 'One Roof', label: 'Production, labels & events' },
            ].map((s) => (
              <div key={s.label} className="bg-[#FFFFFF] p-6 sm:p-7">
                <span className="block font-serif-disp font-semibold text-3xl sm:text-4xl text-[#060707] leading-none">
                  {s.value}
                </span>
                <span className="block text-xs text-[#063439] mt-2.5">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#FFFFFF] text-[#060707]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#1c7e81] m-0">
              Why Studio 25?
            </p>
            <h2 className="font-serif-disp font-semibold text-3xl sm:text-4xl text-[#060707] mt-2 mb-5">
              Experience. Creativity. Professionalism.
            </h2>
            <ul className="divide-y divide-[#060707]/10 m-0 p-0 list-none text-[15px] text-[#060707]">
              {WHY_STUDIO_25.map((item, idx) => (
                <li key={item} className="py-3 flex items-baseline gap-3">
                  <span className="font-mono-code text-xs text-[#1c7e81] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-base text-[#060707]/80 mt-5 mb-0">
              We combine independent thinking with professional execution.
            </p>
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#1c7e81] m-0">
              Milestones
            </p>
            <h2 className="font-serif-disp font-semibold text-3xl sm:text-4xl text-[#060707] mt-2 mb-5">
              Building Since 2009
            </h2>
            <div className="border-b border-[#060707]/12">
              {TIMELINE.map((item) => (
                <div
                  key={item.year}
                  className="grid grid-cols-[64px_1fr] gap-4 py-4 border-t border-[#060707]/12"
                >
                  <span className="font-mono-code text-xs text-[#1c7e81] pt-1 tabular-nums">
                    {item.year}
                  </span>
                  <div>
                    <h3 className="font-serif-disp font-semibold text-xl text-[#060707] m-0 mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#060707]/80 m-0">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#6394d0]/15/55 text-[#060707] border-t border-[#060707]/10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#1c7e81] m-0">
              Work With Us
            </p>
            <h2 className="font-serif-disp font-semibold text-3xl sm:text-4xl text-[#060707] mt-2 mb-2">
              Let’s Create Something Together.
            </h2>
            <p className="text-base text-[#060707]/80 max-w-[52ch] m-0">
              Start with a production brief or send us your latest demo to audition for our labels.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href="/production"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/production');
              }}
              className="inline-flex items-center gap-2 bg-[#063439] text-[#ffffff] text-sm font-medium px-6 py-3.5 rounded-none hover:bg-[#e18767] hover:text-[#060707] transition-colors whitespace-nowrap"
            >
              Start Your Project <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
              className="inline-flex items-center gap-2 border border-[#060707]/25 text-[#060707] text-sm font-medium px-6 py-3.5 rounded-none hover:border-[#060707] transition-colors whitespace-nowrap"
            >
              Contact Studio 25
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

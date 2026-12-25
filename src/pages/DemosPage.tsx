import React from 'react';
import { LABELS } from '../data/studioData';
import { DemoSubmissionForm } from '../components/Forms';

interface DemosPageProps {
  onNavigate: (hash: string) => void;
  onToast: (msg: string) => void;
  preselectedLabel?: string;
}

export const DemosPage: React.FC<DemosPageProps> = ({
  onNavigate,
  onToast,
  preselectedLabel = '',
}) => {
  return (
    <section className="bg-[#F3F0E9] text-[#25282B] pt-28 sm:pt-36 pb-16 sm:pb-24">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-5">
          <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8C7046] m-0">
            Send Us Your Demo
          </p>
          <h1 className="font-serif-disp font-semibold text-[clamp(2.4rem,4.5vw,3.8rem)] leading-[1.02] text-[#25282B] mt-3 mb-5">
            Share your sound with STUDIO25.
          </h1>
          <p className="text-base leading-relaxed text-[#25282B]/75 mb-7">
            Our team of professionals will listen to your music and consider whether we can help
            with your next project or release it through our label portfolio.
          </p>

          <div className="bg-[#FFFFFF] border border-[#25282B]/10 rounded-2xl p-6 shadow-[0_6px_24px_rgba(37,40,43,0.05)] space-y-3.5">
            <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8C7046] m-0">
              Our Five Labels
            </p>
            {LABELS.map((l) => (
              <div
                key={l.id}
                className="text-sm text-[#25282B] pt-3 first:pt-1 border-t first:border-t-0 border-[#25282B]/8"
              >
                <span className="font-semibold">{l.name}</span>{' '}
                <span className="text-[#25282B]/70">— {l.sound}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7">
          <DemoSubmissionForm
            onNavigate={onNavigate}
            onToast={onToast}
            preselectedLabel={preselectedLabel}
          />
        </div>
      </div>
    </section>
  );
};

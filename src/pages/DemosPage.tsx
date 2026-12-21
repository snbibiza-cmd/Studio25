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
    <section className="bg-[#ffffff] text-[#060707] pt-28 sm:pt-36 pb-16 sm:pb-24">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-5">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#1c7e81] m-0">
            Send Us Your Demo
          </p>
          <h1 className="font-serif-disp font-semibold text-[clamp(2.4rem,4.5vw,3.8rem)] leading-[1.02] text-[#060707] mt-3 mb-5">
            Share your sound with Studio 25.
          </h1>
          <p className="text-base leading-relaxed text-[#060707]/80 mb-6">
            Our team of professionals will listen to your music and consider whether we can help
            with your next project or release it through our label portfolio.
          </p>

          <div className="border-t border-[#060707]/12 pt-5 space-y-3">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#063439] m-0">
              Our Five Labels
            </p>
            {LABELS.map((l) => (
              <div key={l.id} className="text-sm text-[#060707]">
                <span className="font-medium">{l.name}</span>{' '}
                <span className="text-[#063439]">— {l.sound}</span>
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

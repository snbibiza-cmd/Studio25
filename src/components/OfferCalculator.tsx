import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { OFFER, money, quote } from '../data/studioData';

interface OfferCalculatorProps {
  onNavigate: (hash: string) => void;
  onToast: (msg: string) => void;
  onCopyOffer?: (code: string) => void;
}

export const OfferCalculator: React.FC<OfferCalculatorProps> = ({
  onNavigate,
  onToast,
  onCopyOffer,
}) => {
  const [priceInput, setPriceInput] = useState<string>(String(OFFER.standardPackage));
  const [copied, setCopied] = useState(false);

  const parsed = Number(priceInput.replace(/[^0-9.,-]/g, '').replace(',', '.'));
  const clampedPrice = Number.isFinite(parsed)
    ? Math.min(20000, Math.max(50, Math.round(parsed)))
    : OFFER.standardPackage;
  const sliderVal = Math.min(3000, Math.max(100, clampedPrice));
  const fillPct = (((sliderVal - 100) / (3000 - 100)) * 100).toFixed(2);
  const q = quote(clampedPrice);

  const handleCopy = () => {
    const code = OFFER.code;
    const finish = () => {
      setCopied(true);
      onToast(`${code} copied — 30% off your first project`);
      onCopyOffer?.(code);
      window.setTimeout(() => setCopied(false), 2600);
    };

    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(code).then(finish, () => {
        onToast(`Code: ${code}`);
      });
    } else {
      onToast(`Code: ${code}`);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center border border-[#25282B]/12 bg-[#FAF8F4] rounded-xl p-7 sm:p-11 lg:p-14 shadow-[0_2px_16px_rgba(37,40,43,0.04)]">
      <div className="lg:col-span-6">
        <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#826842] m-0">
          Introductory Offer
        </p>

        <h3 className="font-serif-disp font-semibold text-[clamp(2.2rem,4.5vw,3.8rem)] leading-[1.02] tracking-[-0.015em] text-[#25282B] mt-3 mb-4">
          30% Off Your First Project
        </h3>

        <p className="text-[16px] leading-relaxed text-[#4F5459] max-w-[46ch] m-0">
          A limited introductory offer for new Studio 25 production clients. Take the first step
          towards your next release — applied in full with no maximum discount cap.
        </p>

        <div
          className={`mt-6 flex items-center justify-between gap-4 flex-wrap px-5 py-4 bg-[#F3F0E9] border rounded-lg transition-colors duration-200 ${
            copied ? 'border-[#826842] bg-[#B69A70]/15' : 'border-[#25282B]/15'
          }`}
        >
          <div>
            <span className="block text-[11px] uppercase tracking-[0.16em] text-[#6C7176] mb-1">
              Welcome code
            </span>
            <span className="font-mono-code text-lg font-medium tracking-[0.14em] text-[#25282B]">
              {OFFER.code}
            </span>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className={`inline-flex items-center gap-2 text-xs font-medium tracking-[0.06em] px-4 py-2.5 border rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              copied
                ? 'bg-[#25282B] text-[#F3F0E9] border-[#25282B]'
                : 'border-[#25282B]/25 text-[#25282B] hover:bg-[#25282B] hover:text-[#F3F0E9]'
            }`}
          >
            {copied ? (
              <>
                Copied <Check className="w-3.5 h-3.5" />
              </>
            ) : (
              <>
                Copy code <Copy className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </div>

        <p className="text-xs leading-relaxed text-[#6C7176] mt-4 max-w-[58ch]">
          New production clients only · no maximum discount cap · agreed scope prior to booking ·
          50% advance payment to begin work.
        </p>

        <div className="flex flex-wrap gap-3 mt-7">
          <a
            href="#/production"
            onClick={(e) => {
              e.preventDefault();
              onCopyOffer?.(OFFER.code);
              onNavigate('#/production');
            }}
            className="inline-flex items-center gap-2 bg-[#25282B] text-[#F3F0E9] text-sm font-medium px-7 py-3.5 rounded-md hover:bg-[#B69A70] hover:text-[#25282B] transition-colors whitespace-nowrap shrink-0"
          >
            Get Started <ArrowUpRight className="w-4 h-4" />
          </a>
          <a
            href="#/contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('#/contact');
            }}
            className="inline-flex items-center gap-2 border border-[#25282B]/25 text-[#25282B] text-sm font-medium px-7 py-3.5 rounded-md hover:border-[#25282B] transition-colors whitespace-nowrap shrink-0"
          >
            Work With Us
          </a>
        </div>
      </div>

      <div className="lg:col-span-6 border border-[#25282B]/12 bg-[#F3F0E9] rounded-lg p-6 sm:p-8">
        <div className="flex justify-between items-baseline gap-3 flex-wrap mb-3">
          <h4 className="text-xs font-medium uppercase tracking-[0.14em] text-[#4F5459] m-0">
            Estimate Your First Project
          </h4>
          <span className="text-xs font-medium text-[#826842]">No maximum cap</span>
        </div>

        <p className="text-sm leading-relaxed text-[#4F5459] mb-5">
          Adjust the slider or enter your agreed production budget to preview the 30% introductory
          saving.
        </p>

        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono-code text-lg text-[#6C7176]">€</span>
          <label htmlFor="calc-input" className="sr-only">
            Project price in euro
          </label>
          <input
            id="calc-input"
            type="text"
            inputMode="decimal"
            value={priceInput}
            onChange={(e) => setPriceInput(e.target.value)}
            onBlur={() => setPriceInput(String(clampedPrice))}
            autoComplete="off"
            className="font-mono-code text-2xl bg-transparent border-0 border-b border-[#25282B]/25 text-[#25282B] py-1.5 w-48 tabular-nums focus:outline-none focus:border-[#826842]"
          />
        </div>

        <label htmlFor="calc-range" className="sr-only">
          Project price slider
        </label>
        <input
          id="calc-range"
          type="range"
          min={100}
          max={3000}
          step={10}
          value={sliderVal}
          onChange={(e) => setPriceInput(e.target.value)}
          className="s25-range"
          style={{
            background: `linear-gradient(90deg, #B69A70 ${fillPct}%, rgba(37,40,43,0.16) ${fillPct}%)`,
          }}
        />
        <div className="flex justify-between font-mono-code text-[11px] text-[#6C7176] mt-2 tabular-nums">
          <span>€100</span>
          <span>€499 package</span>
          <span>€1,500</span>
          <span>€3,000</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-[#25282B]/12 border border-[#25282B]/12 rounded-md overflow-hidden mt-6">
          <div className="bg-[#FAF8F4] p-4">
            <span className="block text-[11px] uppercase tracking-[0.12em] text-[#6C7176] mb-1.5">
              Agreed price
            </span>
            <span className="block font-serif-disp font-semibold text-2xl text-[#25282B] tabular-nums">
              {money(q.list)}
            </span>
            <span className="block text-xs text-[#6C7176] mt-1">Standard rate</span>
          </div>
          <div className="bg-[#FAF8F4] p-4">
            <span className="block text-[11px] uppercase tracking-[0.12em] text-[#6C7176] mb-1.5">
              30% discount
            </span>
            <span className="block font-serif-disp font-semibold text-2xl text-[#826842] tabular-nums">
              −{money(q.disc)}
            </span>
            <span className="block text-xs text-[#6C7176] mt-1">Introductory offer</span>
          </div>
          <div className="bg-[#FAF8F4] p-4">
            <span className="block text-[11px] uppercase tracking-[0.12em] text-[#6C7176] mb-1.5">
              Total payable
            </span>
            <span className="block font-serif-disp font-semibold text-2xl text-[#25282B] tabular-nums">
              {money(q.pay)}
            </span>
            <span className="block text-xs text-[#6C7176] mt-1 tabular-nums">
              50% advance: {money(q.adv)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

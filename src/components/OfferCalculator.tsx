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
      onToast(`${code} copied — 25% off everything at Studio 25`);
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
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center border-2 border-[#060707] bg-[#6394d0] text-[#060707] rounded-none p-7 sm:p-11 lg:p-14">
      <div className="lg:col-span-6">
        <p className="font-mono-code text-[11px] font-semibold tracking-[0.16em] uppercase text-[#060707] m-0">
          STUDIO 25 OFFER
        </p>

        <h3 className="font-display font-bold text-[clamp(2.2rem,4.5vw,3.6rem)] leading-[0.96] tracking-[-0.02em] text-[#060707] mt-3 mb-4">
          25% Off Everything
        </h3>

        <p className="text-[16px] leading-relaxed text-[#060707] max-w-[46ch] m-0">
          Because we are Studio 25, get 25% off all production, mixing, mastering, and artist
          services — applied in full with no maximum discount cap.
        </p>

        <div
          className={`mt-6 flex items-center justify-between gap-4 flex-wrap px-5 py-4 bg-[#ffffff] border-2 rounded-none transition-colors duration-200 ${
            copied ? 'border-[#063439] bg-[#e18767]' : 'border-[#060707]'
          }`}
        >
          <div>
            <span className="block font-mono-code text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#060707] mb-1">
              Studio 25 code
            </span>
            <span className="font-mono-code text-lg font-semibold tracking-[0.14em] text-[#060707]">
              {OFFER.code}
            </span>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className={`inline-flex items-center gap-2 font-mono-code text-xs font-semibold uppercase tracking-[0.06em] px-4 py-2.5 border-2 rounded-none transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              copied
                ? 'bg-[#060707] text-[#ffffff] border-[#060707]'
                : 'border-[#060707] text-[#060707] hover:bg-[#060707] hover:text-[#ffffff]'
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

        <p className="font-mono-code text-[11px] leading-relaxed text-[#060707] mt-4 max-w-[58ch]">
          25% off all services · no maximum discount cap · agreed scope prior to booking ·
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
            className="inline-flex items-center gap-2 bg-[#060707] text-[#ffffff] font-mono-code text-xs font-semibold uppercase px-7 py-3.5 rounded-none hover:bg-[#e18767] hover:text-[#060707] transition-colors whitespace-nowrap shrink-0"
          >
            Get Started <ArrowUpRight className="w-4 h-4" />
          </a>
          <a
            href="#/contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('#/contact');
            }}
            className="inline-flex items-center gap-2 border-2 border-[#060707] bg-[#ffffff] text-[#060707] font-mono-code text-xs font-semibold uppercase px-7 py-3.5 rounded-none hover:bg-[#060707] hover:text-[#ffffff] transition-colors whitespace-nowrap shrink-0"
          >
            Work With Us
          </a>
        </div>
      </div>

      <div className="lg:col-span-6 border-2 border-[#060707] bg-[#ffffff] rounded-none p-6 sm:p-8">
        <div className="flex justify-between items-baseline gap-3 flex-wrap mb-3">
          <h4 className="text-xs font-medium uppercase tracking-[0.14em] text-[#060707]/80 m-0">
            Estimate Your Project
          </h4>
          <span className="text-xs font-medium text-[#1c7e81]">No maximum cap</span>
        </div>

        <p className="text-sm leading-relaxed text-[#060707]/80 mb-5">
          Adjust the slider or enter your agreed budget to preview the 25% Studio 25 saving.
        </p>

        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono-code text-lg text-[#063439]">€</span>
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
            className="font-mono-code text-2xl bg-transparent border-0 border-b border-[#060707]/25 text-[#060707] py-1.5 w-48 tabular-nums focus:outline-none focus:border-[#063439]"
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
            background: `linear-gradient(90deg, #e18767 ${fillPct}%, rgba(6,7,7,0.16) ${fillPct}%)`,
          }}
        />
        <div className="flex justify-between font-mono-code text-[11px] text-[#063439] mt-2 tabular-nums">
          <span>€100</span>
          <span>€499 package</span>
          <span>€1,500</span>
          <span>€3,000</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-[#063439]/12 border border-[#060707]/12 rounded-none overflow-hidden mt-6">
          <div className="bg-[#FFFFFF] p-4">
            <span className="block text-[11px] uppercase tracking-[0.12em] text-[#063439] mb-1.5">
              Agreed price
            </span>
            <span className="block font-serif-disp font-semibold text-2xl text-[#060707] tabular-nums">
              {money(q.list)}
            </span>
            <span className="block text-xs text-[#063439] mt-1">Standard rate</span>
          </div>
          <div className="bg-[#FFFFFF] p-4">
            <span className="block text-[11px] uppercase tracking-[0.12em] text-[#063439] mb-1.5">
              25% discount
            </span>
            <span className="block font-serif-disp font-semibold text-2xl text-[#1c7e81] tabular-nums">
              −{money(q.disc)}
            </span>
            <span className="block text-xs text-[#063439] mt-1">Studio 25 offer</span>
          </div>
          <div className="bg-[#FFFFFF] p-4">
            <span className="block text-[11px] uppercase tracking-[0.12em] text-[#063439] mb-1.5">
              Total payable
            </span>
            <span className="block font-serif-disp font-semibold text-2xl text-[#060707] tabular-nums">
              {money(q.pay)}
            </span>
            <span className="block text-xs text-[#063439] mt-1 tabular-nums">
              50% advance: {money(q.adv)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

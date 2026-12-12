import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Disc3, RotateCcw } from 'lucide-react';
import { CONFIG, LABELS, OFFER, makeRef } from '../data/studioData';

interface BookingDeskSectionProps {
  prefillOfferCode?: string;
  onToast: (msg: string) => void;
}

type DeskMode = 'demo' | 'production' | 'hospitality';

const DESK_MODES: { id: DeskMode; label: string; subtitle: string }[] = [
  {
    id: 'demo',
    label: 'Send Demo',
    subtitle: 'Submit unreleased demos for TWNTY5, Funky Gorilla, RE-LEX, Peppermint or B8.',
  },
  {
    id: 'production',
    label: 'Production Project',
    subtitle: 'Commission full production, ghost production, vocal tuning or mixing & mastering.',
  },
  {
    id: 'hospitality',
    label: 'Bookings & Venues',
    subtitle: 'Book Just Dennis or curated Studio 25 DJ programming for clubs & hospitality.',
  },
];

const BUDGET_OPTIONS = [
  'Standard Production Package (€499)',
  'With FIRSTSTEP30 Introductory Offer (30% Off)',
  'Label Demo Submission (Royalty / Release Agreement)',
  'Club / Beach Club DJ Set (€1,500 – €3,000)',
  'Festival / Hospitality Residency (Custom Proposal)',
];

const VERIFIED_CHANNELS = [
  { name: 'Beatport · TWNTY5', url: CONFIG.beatportLabel },
  { name: 'Beatport · Funky Gorilla', url: CONFIG.beatportFunkyGorilla },
  { name: 'Spotify · Just Dennis', url: CONFIG.spotifyArtist },
  { name: 'YouTube · @Studio25music', url: CONFIG.youtubeChannel },
  { name: 'Volumo · Peppermint', url: LABELS.find((l) => l.id === 'peppermint')?.url || '#' },
  { name: 'Volumo · B8 Records', url: LABELS.find((l) => l.id === 'b8')?.url || '#' },
];

export const BookingDeskSection: React.FC<BookingDeskSectionProps> = ({
  prefillOfferCode = '',
  onToast,
}) => {
  const [mode, setMode] = useState<DeskMode>('demo');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [targetLabel, setTargetLabel] = useState(LABELS[0].name);
  const [linkOrLocation, setLinkOrLocation] = useState('');
  const [budget, setBudget] = useState(BUDGET_OPTIONS[0]);
  const [notes, setNotes] = useState('');
  const [offerCode, setOfferCode] = useState(prefillOfferCode);
  const [error, setError] = useState('');
  const [generatedBrief, setGeneratedBrief] = useState<string | null>(null);
  const [briefCopied, setBriefCopied] = useState(false);
  const [codeCopied, setCodeCopied] = useState(false);

  useEffect(() => {
    if (prefillOfferCode) {
      setMode('production');
      setOfferCode(prefillOfferCode);
      setBudget(BUDGET_OPTIONS[1]);
    }
  }, [prefillOfferCode]);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(OFFER.code);
      setCodeCopied(true);
      onToast(`Promo code ${OFFER.code} copied`);
      window.setTimeout(() => setCodeCopied(false), 2400);
    } catch {
      onToast(`Use code: ${OFFER.code}`);
    }
  };

  const handleGenerateBrief = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Please enter your artist, project, or venue name.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid contact email address.');
      return;
    }
    if (!linkOrLocation.trim()) {
      setError(
        mode === 'demo'
          ? 'Please include a private SoundCloud, Dropbox, or streaming link for your demo.'
          : mode === 'hospitality'
            ? 'Please enter the city, venue name, and target event date.'
            : 'Please share a reference track link or project milestone.'
      );
      return;
    }
    if (!notes.trim()) {
      setError('Please add project notes, tempo/genre details, or set requirements.');
      return;
    }

    const refPrefix = mode === 'demo' ? 'S25-DEMO' : mode === 'production' ? 'S25-PROD' : 'S25-ENT';
    const refId = makeRef(refPrefix);
    const activeLabel = DESK_MODES.find((m) => m.id === mode)?.label || 'Enquiry';

    const lines = [
      `STUDIO 25 — ${activeLabel.toUpperCase()}`,
      `Reference: ${refId}`,
      `From: ${name.trim()} (${email.trim()})`,
      mode === 'demo' ? `Target Imprint: ${targetLabel}` : `Scope / Tier: ${budget}`,
      mode === 'demo'
        ? `Private Link: ${linkOrLocation.trim()}`
        : `Venue / Reference: ${linkOrLocation.trim()}`,
      offerCode.trim() ? `Promo Code: ${offerCode.trim().toUpperCase()} (30% Introductory Offer)` : '',
      `Notes: ${notes.trim()}`,
    ].filter(Boolean);

    setGeneratedBrief(lines.join('\n'));
    onToast(`Structured brief ${refId} ready`);
  };

  const handleCopyBrief = async () => {
    if (!generatedBrief) return;
    try {
      await navigator.clipboard.writeText(generatedBrief);
      setBriefCopied(true);
      onToast('Brief copied to clipboard');
      window.setTimeout(() => setBriefCopied(false), 2400);
    } catch {
      onToast('Clipboard unavailable — please select text manually');
    }
  };

  const handleReset = () => {
    setGeneratedBrief(null);
    setBriefCopied(false);
    setError('');
    setName('');
    setEmail('');
    setLinkOrLocation('');
    setNotes('');
  };

  const activeModeMeta = DESK_MODES.find((m) => m.id === mode) || DESK_MODES[0];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-16 sm:py-24 bg-[#25282B] text-[#F3F0E9] border-t border-white/10"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl mb-9">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#B69A70] m-0">
            04 · Direct A&amp;R, Production &amp; Booking Desk
          </p>
          <h2
            id="contact-heading"
            className="font-serif-disp font-semibold text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[1.03] text-[#F3F0E9] mt-2.5 mb-3"
          >
            Let’s Create Something Together.
          </h2>
          <p className="text-[15.5px] leading-relaxed text-[#DCE5E8] m-0">
            Submit an unreleased demo to the Studio 25 label family, scope a custom production
            commission, or prepare a hospitality and DJ booking brief in seconds.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-start">
          {/* Left Column: Direct Channels & Introductory Code */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-white/15 bg-[#1D2023] p-6 sm:p-7 space-y-5 shadow-lg">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B69A70] m-0">
                  Introductory Production Offer
                </p>
                <p className="font-serif-disp font-semibold text-2xl text-[#F3F0E9] mt-1.5 mb-1">
                  30% Off Your First Project
                </p>
                <p className="text-xs leading-relaxed text-[#DCE5E8]/85 m-0">
                  Apply code{' '}
                  <span className="font-mono-code text-[#B69A70] font-semibold">{OFFER.code}</span>{' '}
                  when submitting your production scope — standard package drops from €499 to
                  €349.30.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className="inline-flex items-center gap-1.5 min-h-[38px] px-4 py-2 rounded-lg bg-[#B69A70] hover:bg-[#F3F0E9] text-[#25282B] text-xs font-semibold transition-colors cursor-pointer"
                  >
                    {codeCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Code Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy {OFFER.code}</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMode('production');
                      setOfferCode(OFFER.code);
                      setBudget(BUDGET_OPTIONS[1]);
                      setGeneratedBrief(null);
                    }}
                    className="inline-flex items-center gap-1.5 min-h-[38px] px-4 py-2 rounded-lg border border-white/25 hover:border-[#B69A70] text-xs font-medium text-[#F3F0E9] transition-colors cursor-pointer"
                  >
                    <span>Prefill Production Desk</span>
                  </button>
                </div>
              </div>

              <div className="pt-5 border-t border-white/12">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B69A70] m-0 mb-3">
                  Verified Labels &amp; Channels
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {VERIFIED_CHANNELS.map((ch) => (
                    <a
                      key={ch.name}
                      href={ch.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg border border-white/12 bg-[#25282B] hover:border-[#B69A70] transition-colors"
                    >
                      <span className="text-xs font-medium text-[#DCE5E8] group-hover:text-[#F3F0E9] truncate">
                        {ch.name}
                      </span>
                      <ArrowUpRight
                        className="w-3.5 h-3.5 text-[#B69A70] shrink-0"
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </div>
                {CONFIG.emails.general && (
                  <div className="mt-4 pt-4 border-t border-white/12 flex items-center justify-between gap-3 flex-wrap">
                    <span className="text-xs text-[#DCE5E8]/80">Direct Desk · Koh Samui</span>
                    <a
                      href={`mailto:${CONFIG.emails.general}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B69A70] hover:text-[#F3F0E9] transition-colors"
                    >
                      <span>{CONFIG.emails.general}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Validated Brief Builder */}
          <div className="lg:col-span-7 rounded-2xl border border-white/15 bg-[#FAF8F4] text-[#25282B] p-6 sm:p-8 shadow-lg">
            {/* Desk Mode Selector */}
            <div
              role="tablist"
              aria-label="Select enquiry type"
              className="inline-flex flex-wrap gap-1 p-1 rounded-xl bg-[#F3F0E9] border border-[#25282B]/15 mb-5"
            >
              {DESK_MODES.map((m) => (
                <button
                  key={m.id}
                  role="tab"
                  type="button"
                  aria-selected={mode === m.id}
                  onClick={() => {
                    setMode(m.id);
                    setError('');
                    setGeneratedBrief(null);
                  }}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    mode === m.id
                      ? 'bg-[#25282B] text-[#F3F0E9]'
                      : 'text-[#4F5459] hover:text-[#25282B]'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <p className="text-xs text-[#4F5459] m-0 mb-5">{activeModeMeta.subtitle}</p>

            {generatedBrief ? (
              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#B69A70]/20 border border-[#826842] text-[#826842] shrink-0 mt-0.5">
                    <Check className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-serif-disp font-semibold text-2xl text-[#25282B] m-0">
                      Structured Brief Ready
                    </h3>
                    <p className="text-sm text-[#4F5459] m-0 mt-1">
                      Copy your formatted enquiry summary below to share with the Studio 25 team or
                      A&amp;R desk.
                    </p>
                  </div>
                </div>

                <pre className="p-4 rounded-xl border border-[#25282B]/15 bg-[#F3F0E9] font-mono-code text-xs sm:text-[13px] text-[#25282B] whitespace-pre-wrap leading-relaxed m-0">
                  {generatedBrief}
                </pre>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#25282B] hover:bg-[#B69A70] text-[#F3F0E9] hover:text-[#25282B] text-xs font-semibold transition-colors cursor-pointer"
                  >
                    {briefCopied ? (
                      <>
                        <Check className="w-4 h-4" aria-hidden="true" />
                        <span>Brief Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        <span>Copy Structured Brief</span>
                      </>
                    )}
                  </button>
                  {CONFIG.emails.general && (
                    <a
                      href={`mailto:${CONFIG.emails.general}?subject=${encodeURIComponent(
                        `Studio 25 Enquiry — ${name.trim() || 'Project Brief'}`
                      )}&body=${encodeURIComponent(generatedBrief)}`}
                      className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-lg border border-[#25282B]/25 hover:border-[#826842] text-xs font-semibold text-[#25282B] transition-colors"
                    >
                      <span>Email {CONFIG.emails.general}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg border border-[#25282B]/25 hover:border-[#25282B] text-xs font-medium text-[#25282B] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>New Brief</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleGenerateBrief} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="desk-name"
                      className="block text-xs font-medium text-[#25282B] mb-1.5"
                    >
                      Artist / Contact Name *
                    </label>
                    <input
                      id="desk-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name or project"
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-[#25282B]/20 bg-[#F3F0E9]/60 text-sm text-[#25282B] focus:outline-none focus:border-[#826842]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="desk-email"
                      className="block text-xs font-medium text-[#25282B] mb-1.5"
                    >
                      Contact Email *
                    </label>
                    <input
                      id="desk-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="artist@domain.com"
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-[#25282B]/20 bg-[#F3F0E9]/60 text-sm text-[#25282B] focus:outline-none focus:border-[#826842]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {mode === 'demo' ? (
                    <div>
                      <label
                        htmlFor="desk-label"
                        className="block text-xs font-medium text-[#25282B] mb-1.5"
                      >
                        Target Record Label
                      </label>
                      <select
                        id="desk-label"
                        value={targetLabel}
                        onChange={(e) => setTargetLabel(e.target.value)}
                        className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-[#25282B]/20 bg-[#F3F0E9]/60 text-sm text-[#25282B] focus:outline-none focus:border-[#826842]"
                      >
                        {LABELS.map((l) => (
                          <option key={l.id} value={l.name}>
                            {l.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  ) : (
                    <div>
                      <label
                        htmlFor="desk-budget"
                        className="block text-xs font-medium text-[#25282B] mb-1.5"
                      >
                        Package / Fee Scope
                      </label>
                      <select
                        id="desk-budget"
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-[#25282B]/20 bg-[#F3F0E9]/60 text-sm text-[#25282B] focus:outline-none focus:border-[#826842]"
                      >
                        {BUDGET_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="desk-link"
                      className="block text-xs font-medium text-[#25282B] mb-1.5"
                    >
                      {mode === 'demo'
                        ? 'Private SoundCloud / Dropbox Link *'
                        : mode === 'hospitality'
                          ? 'City, Venue & Target Date *'
                          : 'Reference Track or Idea Link *'}
                    </label>
                    <input
                      id="desk-link"
                      type="text"
                      required
                      value={linkOrLocation}
                      onChange={(e) => setLinkOrLocation(e.target.value)}
                      placeholder={
                        mode === 'demo'
                          ? 'https://soundcloud.com/...'
                          : mode === 'hospitality'
                            ? 'Ibiza · Beach Club · Summer 2027'
                            : 'Genre, BPM or reference URL'
                      }
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-[#25282B]/20 bg-[#F3F0E9]/60 text-sm text-[#25282B] focus:outline-none focus:border-[#826842]"
                    />
                  </div>
                </div>

                {mode === 'production' && (
                  <div>
                    <label
                      htmlFor="desk-promo"
                      className="block text-xs font-medium text-[#25282B] mb-1.5"
                    >
                      Introductory Offer Code (Optional)
                    </label>
                    <input
                      id="desk-promo"
                      type="text"
                      value={offerCode}
                      onChange={(e) => setOfferCode(e.target.value)}
                      placeholder={OFFER.code}
                      className="w-full min-h-[42px] px-3.5 py-2 rounded-lg border border-[#25282B]/20 bg-[#F3F0E9]/60 font-mono-code text-xs uppercase text-[#25282B] focus:outline-none focus:border-[#826842]"
                    />
                  </div>
                )}

                <div>
                  <label
                    htmlFor="desk-notes"
                    className="block text-xs font-medium text-[#25282B] mb-1.5"
                  >
                    {mode === 'demo'
                      ? 'Track Details, Genre & Release Status *'
                      : mode === 'hospitality'
                        ? 'Set Duration, Billing & Logistics *'
                        : 'Project Brief & Timeline *'}
                  </label>
                  <textarea
                    id="desk-notes"
                    rows={4}
                    required
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={
                      mode === 'demo'
                        ? 'Share track title, BPM, genre, vocal clearance status and release goals...'
                        : 'Share style direction, vocal requirements, target release date or venue details...'
                    }
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#25282B]/20 bg-[#F3F0E9]/60 text-sm text-[#25282B] focus:outline-none focus:border-[#826842]"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-[#9B2C2C] m-0">
                    {error}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 min-h-[46px] px-6 py-2.5 rounded-lg bg-[#25282B] hover:bg-[#B69A70] text-[#F3F0E9] hover:text-[#25282B] text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <Disc3 className="w-4 h-4" aria-hidden="true" />
                    <span>Prepare {activeModeMeta.label} Brief</span>
                  </button>
                  <span className="text-[11px] text-[#6C7176]">
                    A&amp;R and studio team listen to every submission
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

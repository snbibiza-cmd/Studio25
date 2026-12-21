import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { LABELS, OFFER, makeRef, money, normCode, quote } from '../data/studioData';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
const URL_RE = /^(https?:\/\/|www\.)[^\s]+\.[a-z]{2,}/i;

const SERVICE_CHIPS = [
  'Full music production',
  'Ghost production',
  'Vocal editing and tuning',
  'Mixing and mastering',
  'Arrangement and sound design',
  'Track development and revisions',
  'Cover artwork and design',
  'Spotify Canvas and promo assets',
  'Digital distribution & ISRC/EAN',
];

const STAGE_OPTIONS = [
  {
    value: 'Just an idea',
    title: 'Initial idea or concept',
    sub: 'A melody, chord loop or creative direction',
  },
  {
    value: 'Vocal recording',
    title: 'Vocal stem or acapella',
    sub: 'Needs tailored production built around it',
  },
  {
    value: 'Demo',
    title: 'Unfinished demo',
    sub: 'Needs arrangement, sound design and polish',
  },
  {
    value: 'Complete song',
    title: 'Complete track',
    sub: 'Needs finishing, mixing and mastering',
  },
];

const GENRE_OPTIONS = [
  'House',
  'Deep House',
  'Tech House',
  'Melodic House',
  'Afro House',
  'Progressive House',
  'Nu Disco / Disco',
  'Dance / Pop',
  'Trance',
  'Other Electronic',
];

interface FormProps {
  onNavigate: (hash: string) => void;
  onToast: (msg: string) => void;
  prefillCode?: string;
  initialStage?: string;
  initialEnquiryType?: string;
}

const inputBase =
  'w-full text-[15px] text-[#060707] placeholder-[#1c7e81] bg-transparent border-0 border-b py-2.5 focus:outline-none transition-colors';

export const ProductionBriefForm: React.FC<FormProps> = ({
  onNavigate,
  onToast,
  prefillCode = '',
  initialStage = '',
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState('');
  const [genre, setGenre] = useState('');
  const [stage, setStage] = useState(
    STAGE_OPTIONS.some((o) => o.value === initialStage) ? initialStage : 'Demo'
  );
  const [services, setServices] = useState<string[]>([]);
  const [budget, setBudget] = useState('');
  const [windowTarget, setWindowTarget] = useState('');
  const [links, setLinks] = useState('');
  const [brief, setBrief] = useState('');
  const [offerCode, setOfferCode] = useState(prefillCode);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (prefillCode && !offerCode) {
      setOfferCode(prefillCode);
    }
  }, [prefillCode, offerCode]);

  useEffect(() => {
    if (initialStage && STAGE_OPTIONS.some((o) => o.value === initialStage)) {
      setStage(initialStage);
    }
  }, [initialStage]);

  const validOffer = normCode(offerCode) === OFFER.code;
  const activePrice = Number(budget) || OFFER.standardPackage;
  const q = quote(activePrice);

  const toggleService = (val: string) => {
    setServices((prev) => (prev.includes(val) ? prev.filter((s) => s !== val) : [...prev, val]));
    setErrors((e) => ({ ...e, services: false }));
  };

  const step1Done = Boolean(name.trim() && EMAIL_RE.test(email.trim()) && genre);
  const step2Done = Boolean(services.length > 0 && budget && brief.trim());
  const step3Done = consent;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, boolean> = {
      name: !name.trim(),
      email: !email.trim() || !EMAIL_RE.test(email.trim()),
      genre: !genre,
      services: services.length === 0,
      budget: !budget,
      brief: !brief.trim(),
      consent: !consent,
    };
    setErrors(nextErrors);
    const badCount = Object.values(nextErrors).filter(Boolean).length;
    if (badCount > 0) {
      onToast(`${badCount} field${badCount > 1 ? 's' : ''} need${badCount > 1 ? '' : 's'} attention`);
      return;
    }

    setSubmitting(true);
    const ref = makeRef('S25');
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmittedRef(ref);
      onToast(`Project brief sent · ${ref}`);
    }, 550);
  };

  if (submittedRef) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="border border-[#060707]/15 rounded-none p-7 sm:p-11 bg-[#FFFFFF] text-[#060707] shadow-[0_2px_16px_rgba(6,7,7,0.04)]"
      >
        <div className="w-11 h-11 rounded-none bg-[#e18767]/20 text-[#1c7e81] flex items-center justify-center mb-5">
          <Check className="w-5 h-5" />
        </div>
        <h3 className="font-serif-disp text-3xl text-[#060707] m-0">Brief received</h3>
        <p className="text-base leading-relaxed text-[#060707]/80 mt-3 max-w-[54ch]">
          Thank you — your production enquiry is with the Studio 25 team. We review your material
          and respond within two working days to discuss scope, schedule and approach.
        </p>
        <div className="border border-[#060707]/15 rounded-none px-5 py-4 flex justify-between items-center gap-3 flex-wrap my-6 bg-[#ffffff]">
          <span className="text-xs uppercase tracking-[0.14em] text-[#063439]">Reference</span>
          <strong className="font-mono-code text-base tracking-[0.1em] text-[#060707]">
            {submittedRef}
          </strong>
        </div>
        <p className="text-xs text-[#060707]/80">
          {validOffer
            ? `STUDIO25 applied — agreed price ${money(q.list)} − 25% = ${money(q.pay)} (50% advance: ${money(q.adv)})`
            : 'No introductory code applied — standard rates will be quoted.'}
        </p>
        <div className="flex flex-wrap gap-3 mt-6">
          <a
            href="#/releases"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('#/releases');
            }}
            className="inline-flex items-center gap-1.5 bg-[#063439] text-[#ffffff] text-xs font-medium px-6 py-3 rounded-none hover:bg-[#e18767] hover:text-[#060707] transition-colors"
          >
            Explore Our Catalogue <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('#/');
            }}
            className="inline-flex items-center gap-1.5 border border-[#060707]/25 text-[#060707] text-xs font-medium px-6 py-3 rounded-none hover:border-[#060707] transition-colors"
          >
            Back to Home
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-[#FFFFFF] text-[#060707] rounded-none p-6 sm:p-10 border border-[#060707]/12 shadow-[0_2px_16px_rgba(6,7,7,0.04)]"
    >
      <div className="grid grid-cols-3 border-b border-[#060707]/12 mb-7" aria-hidden="true">
        {[
          { label: '01. Your details', done: step1Done, active: !step1Done },
          { label: '02. Project scope', done: step2Done, active: step1Done && !step2Done },
          { label: '03. Confirm', done: step3Done, active: step1Done && step2Done && !step3Done },
        ].map((step) => (
          <div
            key={step.label}
            className={`pb-3 text-xs font-medium border-b-2 transition-colors ${
              step.active
                ? 'text-[#060707] border-[#063439]'
                : step.done
                  ? 'text-[#1c7e81] border-transparent'
                  : 'text-[#063439] border-transparent'
            }`}
          >
            {step.label}
            {step.done ? ' ✓' : ''}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
        <div>
          <label htmlFor="p-name" className="block text-xs font-medium text-[#060707]/80 mb-1.5">
            Name / Artist Name *
          </label>
          <input
            id="p-name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setErrors((err) => ({ ...err, name: false }));
            }}
            placeholder="Your name or artist project"
            autoComplete="name"
            className={`${inputBase} ${
              errors.name
                ? 'border-[#9F2E1E] bg-[#9F2E1E]/5'
                : 'border-[#060707]/22 focus:border-[#063439]'
            }`}
          />
          {errors.name && (
            <span className="block text-xs text-[#9F2E1E] mt-1.5">Please enter your name</span>
          )}
        </div>

        <div>
          <label htmlFor="p-email" className="block text-xs font-medium text-[#060707]/80 mb-1.5">
            Email *
          </label>
          <input
            id="p-email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setErrors((err) => ({ ...err, email: false }));
            }}
            placeholder="you@email.com"
            autoComplete="email"
            className={`${inputBase} ${
              errors.email
                ? 'border-[#9F2E1E] bg-[#9F2E1E]/5'
                : 'border-[#060707]/22 focus:border-[#063439]'
            }`}
          />
          {errors.email && (
            <span className="block text-xs text-[#9F2E1E] mt-1.5">Enter a valid email address</span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
        <div>
          <label htmlFor="p-country" className="block text-xs font-medium text-[#060707]/80 mb-1.5">
            Country / Timezone
          </label>
          <input
            id="p-country"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            placeholder="Where are you based?"
            className={`${inputBase} border-[#060707]/22 focus:border-[#063439]`}
          />
        </div>

        <div>
          <label htmlFor="p-genre" className="block text-xs font-medium text-[#060707]/80 mb-1.5">
            Genre *
          </label>
          <select
            id="p-genre"
            value={genre}
            onChange={(e) => {
              setGenre(e.target.value);
              setErrors((err) => ({ ...err, genre: false }));
            }}
            className={`w-full text-[15px] text-[#060707] bg-[#FFFFFF] border-0 border-b py-2.5 focus:outline-none ${
              errors.genre ? 'border-[#9F2E1E]' : 'border-[#060707]/22 focus:border-[#063439]'
            }`}
          >
            <option value="">Select a genre…</option>
            {GENRE_OPTIONS.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
          {errors.genre && (
            <span className="block text-xs text-[#9F2E1E] mt-1.5">Choose the closest genre</span>
          )}
        </div>
      </div>

      <div className="mb-6">
        <span className="block text-xs font-medium text-[#060707]/80 mb-2.5">
          Where is the track right now?
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5" role="radiogroup">
          {STAGE_OPTIONS.map((opt) => {
            const checked = stage === opt.value;
            return (
              <label
                key={opt.value}
                className={`flex items-start gap-3 cursor-pointer p-3.5 border rounded-none transition-colors ${
                  checked
                    ? 'border-[#063439] bg-[#e18767]/12'
                    : 'border-[#060707]/14 hover:border-[#060707]/30 bg-[#ffffff]/60'
                }`}
              >
                <input
                  type="radio"
                  name="stage"
                  value={opt.value}
                  checked={checked}
                  onChange={() => setStage(opt.value)}
                  className="mt-1 accent-[#063439]"
                />
                <span className="text-sm text-[#060707]">
                  {opt.title}
                  <em className="block not-italic text-xs text-[#063439] mt-0.5">{opt.sub}</em>
                </span>
              </label>
            );
          })}
        </div>
      </div>

      <div className="mb-6">
        <span className="block text-xs font-medium text-[#060707]/80 mb-2.5">
          Services required *
        </span>
        <div className={`flex flex-wrap gap-2 ${errors.services ? 'ring-1 ring-[#9F2E1E] p-1' : ''}`}>
          {SERVICE_CHIPS.map((svc) => {
            const checked = services.includes(svc);
            return (
              <button
                key={svc}
                type="button"
                onClick={() => toggleService(svc)}
                aria-pressed={checked}
                className={`px-3.5 py-2 text-xs font-medium border rounded-none transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  checked
                    ? 'bg-[#063439] text-[#ffffff] border-[#060707]'
                    : 'border-[#060707]/18 text-[#060707]/80 hover:border-[#060707] bg-[#ffffff]/60'
                }`}
              >
                {svc}
              </button>
            );
          })}
        </div>
        {errors.services && (
          <span className="block text-xs text-[#9F2E1E] mt-1.5">Select at least one service</span>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
        <div>
          <label htmlFor="p-budget" className="block text-xs font-medium text-[#060707]/80 mb-1.5">
            Project budget *
          </label>
          <select
            id="p-budget"
            value={budget}
            onChange={(e) => {
              setBudget(e.target.value);
              setErrors((err) => ({ ...err, budget: false }));
            }}
            className={`w-full text-[15px] text-[#060707] bg-[#FFFFFF] border-0 border-b py-2.5 focus:outline-none ${
              errors.budget ? 'border-[#9F2E1E]' : 'border-[#060707]/22 focus:border-[#063439]'
            }`}
          >
            <option value="">Select a budget…</option>
            <option value="499">€499 — Standard package</option>
            <option value="800">€800</option>
            <option value="1200">€1,200</option>
            <option value="2000">€2,000</option>
            <option value="3000">€3,000+</option>
            <option value="0">Discuss scope first</option>
          </select>
          {errors.budget && (
            <span className="block text-xs text-[#9F2E1E] mt-1.5">Select the closest budget</span>
          )}
        </div>

        <div>
          <label htmlFor="p-window" className="block text-xs font-medium text-[#060707]/80 mb-1.5">
            Target release timeline
          </label>
          <select
            id="p-window"
            value={windowTarget}
            onChange={(e) => setWindowTarget(e.target.value)}
            className="w-full text-[15px] text-[#060707] bg-[#FFFFFF] border-0 border-b border-[#060707]/22 py-2.5 focus:outline-none focus:border-[#063439]"
          >
            <option value="">Select a timeframe…</option>
            <option>As soon as possible</option>
            <option>1–3 months</option>
            <option>3–6 months</option>
            <option>Later this year</option>
            <option>Flexible</option>
          </select>
        </div>
      </div>

      <div className="mb-6">
        <label htmlFor="p-links" className="block text-xs font-medium text-[#060707]/80 mb-1.5">
          Private demo or reference links
        </label>
        <input
          id="p-links"
          value={links}
          onChange={(e) => setLinks(e.target.value)}
          placeholder="SoundCloud / Dropbox private link"
          className={`${inputBase} border-[#060707]/22 focus:border-[#063439]`}
        />
        <span className="block text-xs text-[#063439] mt-1.5">
          Private streaming links help us review your current sound before our call.
        </span>
      </div>

      <div className="mb-6">
        <label htmlFor="p-brief" className="block text-xs font-medium text-[#060707]/80 mb-1.5">
          Project vision &amp; notes *
        </label>
        <textarea
          id="p-brief"
          value={brief}
          onChange={(e) => {
            setBrief(e.target.value);
            setErrors((err) => ({ ...err, brief: false }));
          }}
          rows={3}
          placeholder="Tell us about your sound, references and creative goals."
          className={`w-full text-[15px] text-[#060707] placeholder-[#1c7e81] bg-transparent border-0 border-b py-2.5 resize-y focus:outline-none ${
            errors.brief ? 'border-[#9F2E1E]' : 'border-[#060707]/22 focus:border-[#063439]'
          }`}
        />
        {errors.brief && (
          <span className="block text-xs text-[#9F2E1E] mt-1.5">
            Tell us a little about the project
          </span>
        )}
      </div>

      <div className="mb-6">
        <label htmlFor="p-code" className="block text-xs font-medium text-[#060707]/80 mb-1.5">
          Studio 25 discount code
        </label>
        <input
          id="p-code"
          value={offerCode}
          onChange={(e) => setOfferCode(e.target.value)}
          placeholder="STUDIO25"
          autoComplete="off"
          className={`${inputBase} font-mono-code uppercase tracking-[0.12em] border-[#060707]/22 focus:border-[#063439]`}
        />
        <span className="block text-xs text-[#063439] mt-1.5">
          25% off all approved projects — because we are Studio 25.
        </span>
      </div>

      <dl className="grid grid-cols-3 gap-px bg-[#063439]/12 border border-[#060707]/12 rounded-none overflow-hidden mb-6">
        <div className="bg-[#ffffff] p-3.5">
          <dt className="text-[11px] uppercase tracking-[0.1em] text-[#063439] mb-1">Agreed rate</dt>
          <dd className="font-serif-disp font-semibold text-lg m-0 tabular-nums text-[#060707]">
            {money(q.list)}
          </dd>
        </div>
        <div className="bg-[#ffffff] p-3.5">
          <dt className="text-[11px] uppercase tracking-[0.1em] text-[#063439] mb-1">25% offer</dt>
          <dd className="font-serif-disp font-semibold text-lg text-[#1c7e81] m-0 tabular-nums">
            {validOffer ? `−${money(q.disc)}` : '€0'}
          </dd>
        </div>
        <div className="bg-[#ffffff] p-3.5">
          <dt className="text-[11px] uppercase tracking-[0.1em] text-[#063439] mb-1">You pay</dt>
          <dd className="font-serif-disp font-semibold text-lg m-0 tabular-nums text-[#060707]">
            {validOffer ? money(q.pay) : money(q.list)}
          </dd>
        </div>
      </dl>

      <label
        htmlFor="p-consent"
        className={`flex items-start gap-3 text-xs leading-relaxed mb-6 cursor-pointer ${
          errors.consent ? 'text-[#9F2E1E]' : 'text-[#060707]/80'
        }`}
      >
        <input
          id="p-consent"
          type="checkbox"
          checked={consent}
          onChange={(e) => {
            setConsent(e.target.checked);
            setErrors((err) => ({ ...err, consent: false }));
          }}
          className="mt-0.5 accent-[#063439]"
        />
        <span>
          I agree that Studio 25 may contact me regarding this production enquiry and keep my project
          information confidential. *
        </span>
      </label>

      <div className="flex items-center justify-between gap-4 flex-wrap">
        <p className="text-xs text-[#063439] max-w-[38ch] m-0">
          Scope and pricing are agreed in writing before production begins.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 bg-[#063439] text-[#ffffff] text-sm font-medium px-7 py-3.5 rounded-none hover:bg-[#e18767] hover:text-[#060707] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
        >
          {submitting ? 'Sending…' : 'Get Started'} <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
    </form>
  );
};

interface DemoFormProps {
  onNavigate: (hash: string) => void;
  onToast: (msg: string) => void;
  preselectedLabel?: string;
}

export const DemoSubmissionForm: React.FC<DemoFormProps> = ({
  onNavigate,
  onToast,
  preselectedLabel = '',
}) => {
  const matchedLabel = LABELS.find((l) => l.id === preselectedLabel)?.name || '';
  const [artist, setArtist] = useState('');
  const [title, setTitle] = useState('');
  const [link, setLink] = useState('');
  const [genre, setGenre] = useState('');
  const [label, setLabel] = useState(matchedLabel);
  const [intro, setIntro] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, boolean> = {
      artist: !artist.trim(),
      title: !title.trim(),
      link: !link.trim() || !URL_RE.test(link.trim()),
      genre: !genre,
      intro: !intro.trim(),
      name: !name.trim(),
      email: !email.trim() || !EMAIL_RE.test(email.trim()),
      consent: !consent,
    };
    setErrors(nextErrors);
    const badCount = Object.values(nextErrors).filter(Boolean).length;
    if (badCount > 0) {
      onToast(`${badCount} field${badCount > 1 ? 's' : ''} need${badCount > 1 ? '' : 's'} attention`);
      return;
    }

    setSubmitting(true);
    const ref = makeRef('DEMO');
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmittedRef(ref);
      onToast(`Demo submitted · ${ref}`);
    }, 550);
  };

  if (submittedRef) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="border border-[#060707]/15 rounded-none p-7 sm:p-11 bg-[#FFFFFF] text-[#060707] shadow-[0_2px_16px_rgba(6,7,7,0.04)]"
      >
        <div className="w-11 h-11 rounded-none bg-[#e18767]/20 text-[#1c7e81] flex items-center justify-center mb-5">
          <Check className="w-5 h-5" />
        </div>
        <h3 className="font-serif-disp text-3xl text-[#060707] m-0">Demo received</h3>
        <p className="text-base leading-relaxed text-[#060707]/80 mt-3 max-w-[54ch]">
          Our team of professionals will listen to your music and consider whether we can help with
          your next release or production project.
        </p>
        <div className="border border-[#060707]/15 rounded-none px-5 py-4 flex justify-between items-center gap-3 flex-wrap my-6 bg-[#ffffff]">
          <span className="text-xs uppercase tracking-[0.14em] text-[#063439]">
            Submission reference
          </span>
          <strong className="font-mono-code text-base tracking-[0.1em] text-[#060707]">
            {submittedRef}
          </strong>
        </div>
        <div className="flex flex-wrap gap-3 mt-6">
          <a
            href="#/labels"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('#/labels');
            }}
            className="inline-flex items-center gap-1.5 bg-[#063439] text-[#ffffff] text-xs font-medium px-6 py-3 rounded-none hover:bg-[#e18767] hover:text-[#060707] transition-colors"
          >
            Explore Our Labels <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-[#FFFFFF] text-[#060707] rounded-none p-6 sm:p-10 border border-[#060707]/12 shadow-[0_2px_16px_rgba(6,7,7,0.04)]"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
        <div>
          <label htmlFor="d-artist" className="block text-xs font-medium text-[#060707]/80 mb-1.5">
            Artist / Project Name *
          </label>
          <input
            id="d-artist"
            value={artist}
            onChange={(e) => {
              setArtist(e.target.value);
              setErrors((err) => ({ ...err, artist: false }));
            }}
            placeholder="Your artist name"
            className={`${inputBase} ${errors.artist ? 'border-[#9F2E1E]' : 'border-[#060707]/22 focus:border-[#063439]'}`}
          />
          {errors.artist && <span className="block text-xs text-[#9F2E1E] mt-1">Required</span>}
        </div>
        <div>
          <label htmlFor="d-title" className="block text-xs font-medium text-[#060707]/80 mb-1.5">
            Track Title *
          </label>
          <input
            id="d-title"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              setErrors((err) => ({ ...err, title: false }));
            }}
            placeholder="Track or working title"
            className={`${inputBase} ${errors.title ? 'border-[#9F2E1E]' : 'border-[#060707]/22 focus:border-[#063439]'}`}
          />
          {errors.title && <span className="block text-xs text-[#9F2E1E] mt-1">Required</span>}
        </div>
      </div>

      <div className="mb-6">
        <label htmlFor="d-link" className="block text-xs font-medium text-[#060707]/80 mb-1.5">
          Private Streaming Link *
        </label>
        <input
          id="d-link"
          value={link}
          onChange={(e) => {
            setLink(e.target.value);
            setErrors((err) => ({ ...err, link: false }));
          }}
          placeholder="https://soundcloud.com/yourname/private-demo"
          className={`${inputBase} ${errors.link ? 'border-[#9F2E1E]' : 'border-[#060707]/22 focus:border-[#063439]'}`}
        />
        {errors.link && (
          <span className="block text-xs text-[#9F2E1E] mt-1">
            Enter a valid URL starting with https://
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
        <div>
          <label htmlFor="d-genre" className="block text-xs font-medium text-[#060707]/80 mb-1.5">
            Genre *
          </label>
          <select
            id="d-genre"
            value={genre}
            onChange={(e) => {
              setGenre(e.target.value);
              setErrors((err) => ({ ...err, genre: false }));
            }}
            className={`w-full text-[15px] text-[#060707] bg-[#FFFFFF] border-0 border-b py-2.5 focus:outline-none ${
              errors.genre ? 'border-[#9F2E1E]' : 'border-[#060707]/22 focus:border-[#063439]'
            }`}
          >
            <option value="">Select a genre…</option>
            {GENRE_OPTIONS.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="d-label" className="block text-xs font-medium text-[#060707]/80 mb-1.5">
            Preferred Label
          </label>
          <select
            id="d-label"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            className="w-full text-[15px] text-[#060707] bg-[#FFFFFF] border-0 border-b border-[#060707]/22 py-2.5 focus:outline-none focus:border-[#063439]"
          >
            <option value="">No preference — best fit across Studio 25</option>
            {LABELS.map((l) => (
              <option key={l.id} value={l.name}>
                {l.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mb-6">
        <label htmlFor="d-intro" className="block text-xs font-medium text-[#060707]/80 mb-1.5">
          Short Introduction *
        </label>
        <textarea
          id="d-intro"
          value={intro}
          onChange={(e) => {
            setIntro(e.target.value);
            setErrors((err) => ({ ...err, intro: false }));
          }}
          rows={3}
          placeholder="Tell us about the track and whether you are looking for label release or production collaboration."
          className={`w-full text-[15px] text-[#060707] placeholder-[#1c7e81] bg-transparent border-0 border-b py-2.5 resize-y focus:outline-none ${
            errors.intro ? 'border-[#9F2E1E]' : 'border-[#060707]/22 focus:border-[#063439]'
          }`}
        />
        {errors.intro && (
          <span className="block text-xs text-[#9F2E1E] mt-1">
            Please include a brief note with your demo
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
        <div>
          <label htmlFor="d-name" className="block text-xs font-medium text-[#060707]/80 mb-1.5">
            Your Name *
          </label>
          <input
            id="d-name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setErrors((err) => ({ ...err, name: false }));
            }}
            placeholder="Full name"
            className={`${inputBase} ${errors.name ? 'border-[#9F2E1E]' : 'border-[#060707]/22 focus:border-[#063439]'}`}
          />
        </div>
        <div>
          <label htmlFor="d-email" className="block text-xs font-medium text-[#060707]/80 mb-1.5">
            Contact Email *
          </label>
          <input
            id="d-email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setErrors((err) => ({ ...err, email: false }));
            }}
            placeholder="you@email.com"
            className={`${inputBase} ${errors.email ? 'border-[#9F2E1E]' : 'border-[#060707]/22 focus:border-[#063439]'}`}
          />
        </div>
      </div>

      <label
        htmlFor="d-consent"
        className={`flex items-start gap-3 text-xs leading-relaxed mb-6 cursor-pointer ${
          errors.consent ? 'text-[#9F2E1E]' : 'text-[#060707]/80'
        }`}
      >
        <input
          id="d-consent"
          type="checkbox"
          checked={consent}
          onChange={(e) => {
            setConsent(e.target.checked);
            setErrors((err) => ({ ...err, consent: false }));
          }}
          className="mt-0.5 accent-[#063439]"
        />
        <span>
          I confirm I hold rights to this demo and allow Studio 25 to review the submission. *
        </span>
      </label>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 bg-[#063439] text-[#ffffff] text-sm font-medium px-7 py-3.5 rounded-none hover:bg-[#e18767] hover:text-[#060707] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
        >
          {submitting ? 'Sending…' : 'Send Demo'} <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
    </form>
  );
};

export const ContactForm: React.FC<FormProps> = ({
  onNavigate,
  onToast,
  initialEnquiryType = '',
}) => {
  const [enquiryType, setEnquiryType] = useState(initialEnquiryType);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [org, setOrg] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (initialEnquiryType) {
      setEnquiryType(initialEnquiryType);
      setErrors((err) => ({ ...err, type: false }));
    }
  }, [initialEnquiryType]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, boolean> = {
      type: !enquiryType,
      name: !name.trim(),
      email: !email.trim() || !EMAIL_RE.test(email.trim()),
      message: !message.trim(),
      consent: !consent,
    };
    setErrors(nextErrors);
    const badCount = Object.values(nextErrors).filter(Boolean).length;
    if (badCount > 0) {
      onToast(`${badCount} field${badCount > 1 ? 's' : ''} need${badCount > 1 ? '' : 's'} attention`);
      return;
    }

    setSubmitting(true);
    const ref = makeRef('MSG');
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmittedRef(ref);
      onToast(`Enquiry received · ${ref}`);
    }, 550);
  };

  if (submittedRef) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="border border-[#060707]/15 rounded-none p-7 sm:p-11 bg-[#FFFFFF] text-[#060707] shadow-[0_2px_16px_rgba(6,7,7,0.04)]"
      >
        <div className="w-11 h-11 rounded-none bg-[#e18767]/20 text-[#1c7e81] flex items-center justify-center mb-5">
          <Check className="w-5 h-5" />
        </div>
        <h3 className="font-serif-disp text-3xl text-[#060707] m-0">Enquiry received</h3>
        <p className="text-base leading-relaxed text-[#060707]/80 mt-3 max-w-[54ch]">
          Thank you for getting in touch with Studio 25. A member of our team will respond within two
          working days.
        </p>
        <div className="border border-[#060707]/15 rounded-none px-5 py-4 flex justify-between items-center gap-3 flex-wrap my-6 bg-[#ffffff]">
          <span className="text-xs uppercase tracking-[0.14em] text-[#063439]">Reference</span>
          <strong className="font-mono-code text-base tracking-[0.1em] text-[#060707]">
            {submittedRef}
          </strong>
        </div>
        <div className="flex flex-wrap gap-3 mt-6">
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('#/');
            }}
            className="inline-flex items-center gap-1.5 bg-[#063439] text-[#ffffff] text-xs font-medium px-6 py-3 rounded-none hover:bg-[#e18767] hover:text-[#060707] transition-colors"
          >
            Back to Home
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-[#FFFFFF] text-[#060707] rounded-none p-6 sm:p-10 border border-[#060707]/12 shadow-[0_2px_16px_rgba(6,7,7,0.04)]"
    >
      <div className="mb-6">
        <label htmlFor="c-type" className="block text-xs font-medium text-[#060707]/80 mb-1.5">
          Enquiry Type *
        </label>
        <select
          id="c-type"
          value={enquiryType}
          onChange={(e) => {
            setEnquiryType(e.target.value);
            setErrors((err) => ({ ...err, type: false }));
          }}
          className={`w-full text-[15px] text-[#060707] bg-[#FFFFFF] border-0 border-b py-2.5 focus:outline-none ${
            errors.type ? 'border-[#9F2E1E]' : 'border-[#060707]/22 focus:border-[#063439]'
          }`}
        >
          <option value="">Select an enquiry route…</option>
          <option>Production enquiry</option>
          <option>Artist services</option>
          <option>Label submission &amp; distribution</option>
          <option>Entertainment &amp; hospitality</option>
          <option>Business &amp; collaboration</option>
          <option>General enquiry</option>
        </select>
        {errors.type && (
          <span className="block text-xs text-[#9F2E1E] mt-1">Choose an enquiry type</span>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
        <div>
          <label htmlFor="c-name" className="block text-xs font-medium text-[#060707]/80 mb-1.5">
            Name *
          </label>
          <input
            id="c-name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setErrors((err) => ({ ...err, name: false }));
            }}
            placeholder="Your name"
            autoComplete="name"
            className={`${inputBase} ${errors.name ? 'border-[#9F2E1E]' : 'border-[#060707]/22 focus:border-[#063439]'}`}
          />
          {errors.name && (
            <span className="block text-xs text-[#9F2E1E] mt-1">Please enter your name</span>
          )}
        </div>

        <div>
          <label htmlFor="c-email" className="block text-xs font-medium text-[#060707]/80 mb-1.5">
            Email *
          </label>
          <input
            id="c-email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setErrors((err) => ({ ...err, email: false }));
            }}
            placeholder="you@email.com"
            autoComplete="email"
            className={`${inputBase} ${errors.email ? 'border-[#9F2E1E]' : 'border-[#060707]/22 focus:border-[#063439]'}`}
          />
          {errors.email && (
            <span className="block text-xs text-[#9F2E1E] mt-1">Enter a valid email address</span>
          )}
        </div>
      </div>

      <div className="mb-6">
        <label htmlFor="c-org" className="block text-xs font-medium text-[#060707]/80 mb-1.5">
          Artist / Label / Hospitality Venue
        </label>
        <input
          id="c-org"
          value={org}
          onChange={(e) => setOrg(e.target.value)}
          placeholder="Optional"
          className={`${inputBase} border-[#060707]/22 focus:border-[#063439]`}
        />
      </div>

      <div className="mb-6">
        <label htmlFor="c-msg" className="block text-xs font-medium text-[#060707]/80 mb-1.5">
          Message *
        </label>
        <textarea
          id="c-msg"
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            setErrors((err) => ({ ...err, message: false }));
          }}
          rows={3}
          placeholder="Tell us about your project, release or event."
          className={`w-full text-[15px] text-[#060707] placeholder-[#1c7e81] bg-transparent border-0 border-b py-2.5 resize-y focus:outline-none ${
            errors.message ? 'border-[#9F2E1E]' : 'border-[#060707]/22 focus:border-[#063439]'
          }`}
        />
        {errors.message && (
          <span className="block text-xs text-[#9F2E1E] mt-1">Please add a message</span>
        )}
      </div>

      <label
        htmlFor="c-consent"
        className={`flex items-start gap-3 text-xs leading-relaxed mb-6 cursor-pointer ${
          errors.consent ? 'text-[#9F2E1E]' : 'text-[#060707]/80'
        }`}
      >
        <input
          id="c-consent"
          type="checkbox"
          checked={consent}
          onChange={(e) => {
            setConsent(e.target.checked);
            setErrors((err) => ({ ...err, consent: false }));
          }}
          className="mt-0.5 accent-[#063439]"
        />
        <span>I agree that Studio 25 may contact me regarding this enquiry. *</span>
      </label>

      <div className="flex items-center justify-between gap-4 flex-wrap">
        <p className="text-xs text-[#063439] max-w-[36ch] m-0">
          For tracks ready to audition, use the Demo tab or Demos page so your streaming link
          reaches our listening team directly.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 bg-[#063439] text-[#ffffff] text-sm font-medium px-7 py-3.5 rounded-none hover:bg-[#e18767] hover:text-[#060707] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
        >
          {submitting ? 'Sending…' : 'Contact Studio 25'} <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
    </form>
  );
};

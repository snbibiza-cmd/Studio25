import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Check, RotateCcw } from 'lucide-react';
import { CONFIG, LABELS, makeRef } from '../data/studioData';
import {
  ARTIST_BOOKING_OPTIONS,
  ENQUIRY_PATHWAYS,
  EnquiryPathwayId,
  LABEL_FAMILY_DISPLAY,
  resolveEnquiryPathway,
} from '../data/servicesData';
import { submitWeb3Form } from '../lib/web3forms';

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
  onNavigate: (to: string) => void;
  onToast: (msg: string) => void;
  initialStage?: string;
  initialEnquiryType?: string;
}

const inputBase =
  'w-full text-[15px] text-[#25282B] placeholder-[#25282B]/40 bg-transparent border-0 border-b py-2.5 focus:outline-none transition-colors';

const PROJECT_SCOPES = [
  'Full music production from scratch',
  'Developing & finishing an existing demo',
  'Mixing & mastering only',
  'EP / multi-track project',
  'Production + artwork, video & distribution',
  'Discuss scope first',
];

export const ProductionBriefForm: React.FC<FormProps> = ({
  onNavigate,
  onToast,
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
  const [projectScope, setProjectScope] = useState('');
  const [windowTarget, setWindowTarget] = useState('');
  const [links, setLinks] = useState('');
  const [brief, setBrief] = useState('');
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (initialStage && STAGE_OPTIONS.some((o) => o.value === initialStage)) {
      setStage(initialStage);
    }
  }, [initialStage]);

  const toggleService = (val: string) => {
    setServices((prev) => (prev.includes(val) ? prev.filter((s) => s !== val) : [...prev, val]));
    setErrors((e) => ({ ...e, services: false }));
  };

  const step1Done = Boolean(name.trim() && EMAIL_RE.test(email.trim()) && genre);
  const step2Done = Boolean(services.length > 0 && projectScope && brief.trim());
  const step3Done = consent;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, boolean> = {
      name: !name.trim(),
      email: !email.trim() || !EMAIL_RE.test(email.trim()),
      genre: !genre,
      services: services.length === 0,
      projectScope: !projectScope,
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
    const messageLines = [
      `Reference: ${ref}`,
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Genre: ${genre}`,
      `Stage: ${stage}`,
      `Services: ${services.join(', ')}`,
      `Project Scope: ${projectScope}`,
      windowTarget ? `Target Window: ${windowTarget}` : '',
      links.trim() ? `Links: ${links.trim()}` : '',
      '',
      'Brief:',
      brief.trim(),
    ].filter((line, idx, arr) => line !== '' || idx === arr.length - 3);

    const result = await submitWeb3Form({
      subject: `STUDIO25 Production Brief (${ref})`,
      name,
      email,
      message: messageLines.join('\n'),
      fields: {
        reference: ref,
        form_type: 'Music Production Brief',
        genre,
        stage,
        services: services.join(', '),
        project_scope: projectScope,
        target_window: windowTarget,
        links,
      },
    });

    setSubmitting(false);
    if (!result.ok) {
      onToast(result.message || 'Could not send brief — please try again');
      return;
    }

    setSubmittedRef(ref);
    onToast(`Project brief sent · ${ref}`);
  };

  if (submittedRef) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="border border-[#25282B]/12 rounded-2xl p-7 sm:p-11 bg-[#FFFFFF] text-[#25282B] shadow-[0_8px_28px_rgba(37,40,43,0.06)]"
      >
        <div className="w-11 h-11 rounded-full bg-[#DCE5E8] text-[#25282B] flex items-center justify-center mb-5">
          <Check className="w-5 h-5" />
        </div>
        <h3 className="font-serif-disp text-3xl text-[#25282B] m-0">Brief received</h3>
        <p className="text-base leading-relaxed text-[#25282B]/78 mt-3 max-w-[54ch]">
          Thank you — your production enquiry is with the STUDIO25 team. We review your material
          and respond within two working days to discuss scope, schedule and approach.
        </p>
        <div className="border border-[#25282B]/12 rounded-xl px-5 py-4 flex justify-between items-center gap-3 flex-wrap my-6 bg-[#F3F0E9]">
          <span className="text-xs uppercase tracking-[0.14em] text-[#B69A70] font-medium">
            Reference
          </span>
          <strong className="font-mono-code text-base tracking-[0.1em] text-[#25282B]">
            {submittedRef}
          </strong>
        </div>
        <p className="text-xs text-[#25282B]/70">
          Scope, deliverables and quotation will be tailored to your project and confirmed in writing.
        </p>
        <div className="flex flex-wrap gap-3 mt-6">
          <a
            href="/releases"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/releases');
            }}
            className="inline-flex items-center gap-1.5 bg-[#25282B] text-[#F3F0E9] text-xs font-medium px-6 py-3 rounded-lg hover:bg-[#B69A70] hover:text-[#25282B] transition-colors"
          >
            Explore Our Catalogue <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="inline-flex items-center gap-1.5 border border-[#25282B]/25 text-[#25282B] text-xs font-medium px-6 py-3 rounded-lg hover:border-[#25282B] transition-colors"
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
      className="bg-[#FFFFFF] text-[#25282B] rounded-2xl p-6 sm:p-10 border border-[#25282B]/12 shadow-[0_8px_28px_rgba(37,40,43,0.05)]"
    >
      <div className="grid grid-cols-3 border-b border-[#25282B]/12 mb-7" aria-hidden="true">
        {[
          { label: '01. Your details', done: step1Done, active: !step1Done },
          { label: '02. Project scope', done: step2Done, active: step1Done && !step2Done },
          { label: '03. Confirm', done: step3Done, active: step1Done && step2Done && !step3Done },
        ].map((step) => (
          <div
            key={step.label}
            className={`pb-3 text-xs font-medium border-b-2 transition-colors ${
              step.active
                ? 'text-[#25282B] border-[#B69A70]'
                : step.done
                  ? 'text-[#B69A70] border-transparent'
                  : 'text-[#25282B]/45 border-transparent'
            }`}
          >
            {step.label}
            {step.done ? ' ✓' : ''}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
        <div>
          <label htmlFor="p-name" className="block text-xs font-medium text-[#25282B]/80 mb-1.5">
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
                : 'border-[#25282B]/22 focus:border-[#B69A70]'
            }`}
          />
          {errors.name && (
            <span className="block text-xs text-[#9F2E1E] mt-1.5">Please enter your name</span>
          )}
        </div>

        <div>
          <label htmlFor="p-email" className="block text-xs font-medium text-[#25282B]/80 mb-1.5">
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
                : 'border-[#25282B]/22 focus:border-[#B69A70]'
            }`}
          />
          {errors.email && (
            <span className="block text-xs text-[#9F2E1E] mt-1.5">Enter a valid email address</span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
        <div>
          <label htmlFor="p-country" className="block text-xs font-medium text-[#25282B]/80 mb-1.5">
            Country / Timezone
          </label>
          <input
            id="p-country"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            placeholder="Where are you based?"
            className={`${inputBase} border-[#25282B]/22 focus:border-[#B69A70]`}
          />
        </div>

        <div>
          <label htmlFor="p-genre" className="block text-xs font-medium text-[#25282B]/80 mb-1.5">
            Genre *
          </label>
          <select
            id="p-genre"
            value={genre}
            onChange={(e) => {
              setGenre(e.target.value);
              setErrors((err) => ({ ...err, genre: false }));
            }}
            className={`w-full text-[15px] text-[#25282B] bg-[#FFFFFF] border-0 border-b py-2.5 focus:outline-none ${
              errors.genre ? 'border-[#9F2E1E]' : 'border-[#25282B]/22 focus:border-[#B69A70]'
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
        <span className="block text-xs font-medium text-[#25282B]/80 mb-2.5">
          Where is the track right now?
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="radiogroup">
          {STAGE_OPTIONS.map((opt) => {
            const checked = stage === opt.value;
            return (
              <label
                key={opt.value}
                className={`flex items-start gap-3 cursor-pointer p-4 border rounded-xl transition-colors ${
                  checked
                    ? 'border-[#B69A70] bg-[#F3F0E9]'
                    : 'border-[#25282B]/12 hover:border-[#B69A70]/60 bg-[#F3F0E9]/45'
                }`}
              >
                <input
                  type="radio"
                  name="stage"
                  value={opt.value}
                  checked={checked}
                  onChange={() => setStage(opt.value)}
                  className="mt-1 accent-[#25282B]"
                />
                <span className="text-sm font-medium text-[#25282B]">
                  {opt.title}
                  <em className="block not-italic font-normal text-xs text-[#25282B]/65 mt-0.5">
                    {opt.sub}
                  </em>
                </span>
              </label>
            );
          })}
        </div>
      </div>

      <div className="mb-6">
        <span className="block text-xs font-medium text-[#25282B]/80 mb-2.5">
          Services required *
        </span>
        <div className={`flex flex-wrap gap-2 ${errors.services ? 'ring-1 ring-[#9F2E1E] rounded-lg p-1' : ''}`}>
          {SERVICE_CHIPS.map((svc) => {
            const checked = services.includes(svc);
            return (
              <button
                key={svc}
                type="button"
                onClick={() => toggleService(svc)}
                aria-pressed={checked}
                className={`px-3.5 py-2 text-xs font-medium border rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  checked
                    ? 'bg-[#25282B] text-[#F3F0E9] border-[#25282B]'
                    : 'border-[#25282B]/18 text-[#25282B]/80 hover:border-[#25282B] bg-[#F3F0E9]/50'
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
          <label htmlFor="p-scope" className="block text-xs font-medium text-[#25282B]/80 mb-1.5">
            Project scope *
          </label>
          <select
            id="p-scope"
            value={projectScope}
            onChange={(e) => {
              setProjectScope(e.target.value);
              setErrors((err) => ({ ...err, projectScope: false }));
            }}
            className={`w-full text-[15px] text-[#25282B] bg-[#FFFFFF] border-0 border-b py-2.5 focus:outline-none ${
              errors.projectScope ? 'border-[#9F2E1E]' : 'border-[#25282B]/22 focus:border-[#B69A70]'
            }`}
          >
            <option value="">Select project scope…</option>
            {PROJECT_SCOPES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          {errors.projectScope && (
            <span className="block text-xs text-[#9F2E1E] mt-1.5">Select a project scope</span>
          )}
        </div>

        <div>
          <label htmlFor="p-window" className="block text-xs font-medium text-[#25282B]/80 mb-1.5">
            Target release timeline
          </label>
          <select
            id="p-window"
            value={windowTarget}
            onChange={(e) => setWindowTarget(e.target.value)}
            className="w-full text-[15px] text-[#25282B] bg-[#FFFFFF] border-0 border-b border-[#25282B]/22 py-2.5 focus:outline-none focus:border-[#B69A70]"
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
        <label htmlFor="p-links" className="block text-xs font-medium text-[#25282B]/80 mb-1.5">
          Private demo or reference links
        </label>
        <input
          id="p-links"
          value={links}
          onChange={(e) => setLinks(e.target.value)}
          placeholder="SoundCloud / Dropbox private link"
          className={`${inputBase} border-[#25282B]/22 focus:border-[#B69A70]`}
        />
        <span className="block text-xs text-[#25282B]/55 mt-1.5">
          Private streaming links help us review your current sound before our call.
        </span>
      </div>

      <div className="mb-6">
        <label htmlFor="p-brief" className="block text-xs font-medium text-[#25282B]/80 mb-1.5">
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
          className={`w-full text-[15px] text-[#25282B] placeholder-[#25282B]/40 bg-transparent border-0 border-b py-2.5 resize-y focus:outline-none ${
            errors.brief ? 'border-[#9F2E1E]' : 'border-[#25282B]/22 focus:border-[#B69A70]'
          }`}
        />
        {errors.brief && (
          <span className="block text-xs text-[#9F2E1E] mt-1.5">
            Tell us a little about the project
          </span>
        )}
      </div>

      <label
        htmlFor="p-consent"
        className={`flex items-start gap-3 text-xs leading-relaxed mb-6 cursor-pointer ${
          errors.consent ? 'text-[#9F2E1E]' : 'text-[#25282B]/78'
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
          className="mt-0.5 accent-[#25282B]"
        />
        <span>
          I agree that STUDIO25 may contact me regarding this production enquiry and keep my project
          information confidential. *
        </span>
      </label>

      <div className="flex items-center justify-between gap-4 flex-wrap pt-2 border-t border-[#25282B]/10">
        <p className="text-xs text-[#25282B]/65 max-w-[38ch] m-0">
          Scope, deliverables and quotation are agreed in writing before production begins.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 bg-[#25282B] text-[#F3F0E9] text-sm font-medium px-7 py-3.5 rounded-lg hover:bg-[#B69A70] hover:text-[#25282B] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
        >
          {submitting ? 'Sending…' : 'Send Project Brief'} <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
    </form>
  );
};

interface DemoFormProps {
  onNavigate: (to: string) => void;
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

  const handleSubmit = async (e: React.FormEvent) => {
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
    const messageLines = [
      `Reference: ${ref}`,
      `Artist / Project: ${artist.trim()}`,
      `Track Title: ${title.trim()}`,
      `Private Link: ${link.trim()}`,
      `Genre: ${genre}`,
      `Preferred Label: ${label || 'Best fit across STUDIO25 label family'}`,
      `Contact Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      '',
      'Introduction:',
      intro.trim(),
    ];

    const result = await submitWeb3Form({
      subject: `STUDIO25 Demo Submission — ${artist.trim()} · ${title.trim()} (${ref})`,
      name,
      email,
      message: messageLines.join('\n'),
      fields: {
        reference: ref,
        form_type: 'Demo Submission',
        artist,
        track_title: title,
        demo_link: link,
        genre,
        preferred_label: label || 'Best fit across STUDIO25 label family',
      },
    });

    setSubmitting(false);
    if (!result.ok) {
      onToast(result.message || 'Could not send demo — please try again');
      return;
    }

    setSubmittedRef(ref);
    onToast(`Demo submitted · ${ref}`);
  };

  if (submittedRef) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="border border-[#25282B]/12 rounded-2xl p-7 sm:p-11 bg-[#FFFFFF] text-[#25282B] shadow-[0_8px_28px_rgba(37,40,43,0.06)]"
      >
        <div className="w-11 h-11 rounded-full bg-[#DCE5E8] text-[#25282B] flex items-center justify-center mb-5">
          <Check className="w-5 h-5" />
        </div>
        <h3 className="font-serif-disp text-3xl text-[#25282B] m-0">Demo received</h3>
        <p className="text-base leading-relaxed text-[#25282B]/78 mt-3 max-w-[54ch]">
          Our team of professionals will listen to your music and consider whether we can help with
          your next release or production project.
        </p>
        <div className="border border-[#25282B]/12 rounded-xl px-5 py-4 flex justify-between items-center gap-3 flex-wrap my-6 bg-[#F3F0E9]">
          <span className="text-xs uppercase tracking-[0.14em] text-[#B69A70] font-medium">
            Submission reference
          </span>
          <strong className="font-mono-code text-base tracking-[0.1em] text-[#25282B]">
            {submittedRef}
          </strong>
        </div>
        <div className="flex flex-wrap gap-3 mt-6">
          <a
            href="/labels"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/labels');
            }}
            className="inline-flex items-center gap-1.5 bg-[#25282B] text-[#F3F0E9] text-xs font-medium px-6 py-3 rounded-lg hover:bg-[#B69A70] hover:text-[#25282B] transition-colors"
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
      className="bg-[#FFFFFF] text-[#25282B] rounded-2xl p-6 sm:p-10 border border-[#25282B]/12 shadow-[0_8px_28px_rgba(37,40,43,0.05)]"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
        <div>
          <label htmlFor="d-artist" className="block text-xs font-medium text-[#25282B]/80 mb-1.5">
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
            className={`${inputBase} ${errors.artist ? 'border-[#9F2E1E]' : 'border-[#25282B]/22 focus:border-[#B69A70]'}`}
          />
          {errors.artist && <span className="block text-xs text-[#9F2E1E] mt-1">Required</span>}
        </div>
        <div>
          <label htmlFor="d-title" className="block text-xs font-medium text-[#25282B]/80 mb-1.5">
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
            className={`${inputBase} ${errors.title ? 'border-[#9F2E1E]' : 'border-[#25282B]/22 focus:border-[#B69A70]'}`}
          />
          {errors.title && <span className="block text-xs text-[#9F2E1E] mt-1">Required</span>}
        </div>
      </div>

      <div className="mb-6">
        <label htmlFor="d-link" className="block text-xs font-medium text-[#25282B]/80 mb-1.5">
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
          className={`${inputBase} ${errors.link ? 'border-[#9F2E1E]' : 'border-[#25282B]/22 focus:border-[#B69A70]'}`}
        />
        {errors.link && (
          <span className="block text-xs text-[#9F2E1E] mt-1">
            Enter a valid URL starting with https://
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
        <div>
          <label htmlFor="d-genre" className="block text-xs font-medium text-[#25282B]/80 mb-1.5">
            Genre *
          </label>
          <select
            id="d-genre"
            value={genre}
            onChange={(e) => {
              setGenre(e.target.value);
              setErrors((err) => ({ ...err, genre: false }));
            }}
            className={`w-full text-[15px] text-[#25282B] bg-[#FFFFFF] border-0 border-b py-2.5 focus:outline-none ${
              errors.genre ? 'border-[#9F2E1E]' : 'border-[#25282B]/22 focus:border-[#B69A70]'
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
          <label htmlFor="d-label" className="block text-xs font-medium text-[#25282B]/80 mb-1.5">
            Preferred Label
          </label>
          <select
            id="d-label"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            className="w-full text-[15px] text-[#25282B] bg-[#FFFFFF] border-0 border-b border-[#25282B]/22 py-2.5 focus:outline-none focus:border-[#B69A70]"
          >
            <option value="">No preference — best fit across STUDIO25</option>
            {LABEL_FAMILY_DISPLAY.map((labelName) => (
              <option key={labelName} value={labelName}>
                {labelName}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mb-6">
        <label htmlFor="d-intro" className="block text-xs font-medium text-[#25282B]/80 mb-1.5">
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
          className={`w-full text-[15px] text-[#25282B] placeholder-[#25282B]/40 bg-transparent border-0 border-b py-2.5 resize-y focus:outline-none ${
            errors.intro ? 'border-[#9F2E1E]' : 'border-[#25282B]/22 focus:border-[#B69A70]'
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
          <label htmlFor="d-name" className="block text-xs font-medium text-[#25282B]/80 mb-1.5">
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
            className={`${inputBase} ${errors.name ? 'border-[#9F2E1E]' : 'border-[#25282B]/22 focus:border-[#B69A70]'}`}
          />
        </div>
        <div>
          <label htmlFor="d-email" className="block text-xs font-medium text-[#25282B]/80 mb-1.5">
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
            className={`${inputBase} ${errors.email ? 'border-[#9F2E1E]' : 'border-[#25282B]/22 focus:border-[#B69A70]'}`}
          />
        </div>
      </div>

      <label
        htmlFor="d-consent"
        className={`flex items-start gap-3 text-xs leading-relaxed mb-6 cursor-pointer ${
          errors.consent ? 'text-[#9F2E1E]' : 'text-[#25282B]/78'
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
          className="mt-0.5 accent-[#25282B]"
        />
        <span>
          I confirm I hold rights to this demo and allow STUDIO25 to review the submission. *
        </span>
      </label>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 bg-[#25282B] text-[#F3F0E9] text-sm font-medium px-7 py-3.5 rounded-lg hover:bg-[#B69A70] hover:text-[#25282B] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
        >
          {submitting ? 'Sending…' : 'Send Demo'} <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
    </form>
  );
};

const CREATIVE_SCOPES = [
  'Artist / DJ website',
  'Record label website',
  'Electronic press kit (EPK)',
  'Logo & visual identity',
  'Single / EP / album artwork',
  'Music video & digital content',
  'Complete online identity',
];

const MARKETING_FOCUSES = [
  'Release marketing strategy',
  'Digital promotional campaign',
  'Social media & teaser content',
  'Streaming platform presentation',
  'YouTube & video promotion',
  'Press kit & newsletter assets',
];

const BUSINESS_SCOPES = [
  'Custom music for brand / campaign',
  'Sonic branding & musical identity',
  'Music licensing & clearance support',
  'Hospitality / retail music curation',
  'Curated playlists & branded DJ mixes',
  'Audio for video, film or podcasts',
  'Ongoing music consultancy',
];

const TIMELINE_OPTIONS = [
  'As soon as possible',
  '1–3 months',
  '3–6 months',
  'Later this year',
  'Flexible',
];

const fieldInput =
  'w-full text-[15px] text-[#25282B] placeholder-[#25282B]/40 bg-transparent border-0 border-b py-2.5 focus:outline-none transition-colors';

const fieldSelect =
  'w-full text-[15px] text-[#25282B] bg-[#FFFFFF] border-0 border-b py-2.5 focus:outline-none transition-colors';

export const ContactForm: React.FC<FormProps> = ({
  onNavigate,
  onToast,
  initialEnquiryType = '',
}) => {
  const [pathwayId, setPathwayId] = useState<EnquiryPathwayId | ''>(() =>
    resolveEnquiryPathway(initialEnquiryType)
  );
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);

  // Conditional fields: Music Production
  const [prodGenre, setProdGenre] = useState('');
  const [prodStage, setProdStage] = useState('');
  const [prodTimeline, setProdTimeline] = useState('');
  const [prodLink, setProdLink] = useState('');

  // Conditional fields: Record Label / Demo Submission
  const [demoArtist, setDemoArtist] = useState('');
  const [demoTitle, setDemoTitle] = useState('');
  const [demoLink, setDemoLink] = useState('');
  const [demoGenre, setDemoGenre] = useState('');
  const [demoLabel, setDemoLabel] = useState('');

  // Conditional fields: Artist Development
  const [devArtist, setDevArtist] = useState('');
  const [devStage, setDevStage] = useState('');
  const [devLinks, setDevLinks] = useState('');

  // Conditional fields: Website Design & Creative Services
  const [creativeScope, setCreativeScope] = useState<string[]>([]);
  const [creativeLink, setCreativeLink] = useState('');
  const [creativeTimeline, setCreativeTimeline] = useState('');

  // Conditional fields: Music Marketing
  const [mktProject, setMktProject] = useState('');
  const [mktFocus, setMktFocus] = useState<string[]>([]);
  const [mktDateOrLink, setMktDateOrLink] = useState('');

  // Conditional fields: Business & Media Projects
  const [bizCompany, setBizCompany] = useState('');
  const [bizScope, setBizScope] = useState('');
  const [bizTimeline, setBizTimeline] = useState('');

  // Conditional fields: Artist Bookings & Entertainment (NO fee or budget fields)
  const [bookingArtist, setBookingArtist] = useState('');
  const [bookingVenue, setBookingVenue] = useState('');
  const [bookingDate, setBookingDate] = useState('');
  const [bookingEventType, setBookingEventType] = useState('');

  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [botcheck, setBotcheck] = useState(false);
  const [submission, setSubmission] = useState<{
    ref: string;
    recipient: string;
    subject: string;
    summary: string;
  } | null>(null);

  useEffect(() => {
    const resolved = resolveEnquiryPathway(initialEnquiryType);
    if (resolved) {
      setPathwayId(resolved);
      setErrors((err) => ({ ...err, pathway: false }));
    }
  }, [initialEnquiryType]);

  const activePathway = ENQUIRY_PATHWAYS.find((p) => p.id === pathwayId) || null;

  const toggleMulti = (
    value: string,
    setter: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    setter((prev) => (prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]));
  };

  const clearError = (key: string) => {
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: false }));
    }
  };

  const buildSummary = (ref: string) => {
    const pathwayLabel = activePathway?.label || 'General Enquiry';
    const lines = [
      `STUDIO25 — ${pathwayLabel.toUpperCase()}`,
      `Reference: ${ref}`,
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      country.trim() ? `Location / Timezone: ${country.trim()}` : '',
    ];

    if (pathwayId === 'production') {
      lines.push(
        prodGenre ? `Genre: ${prodGenre}` : '',
        prodStage ? `Project Stage: ${prodStage}` : '',
        prodTimeline ? `Target Timeline: ${prodTimeline}` : '',
        prodLink.trim() ? `Demo / Reference Link: ${prodLink.trim()}` : ''
      );
    } else if (pathwayId === 'demo') {
      lines.push(
        `Artist / Project: ${demoArtist.trim()}`,
        `Track Title: ${demoTitle.trim()}`,
        `Private Streaming Link: ${demoLink.trim()}`,
        demoGenre ? `Genre: ${demoGenre}` : '',
        `Preferred Label: ${demoLabel || 'Best fit across STUDIO25 label family'}`
      );
    } else if (pathwayId === 'development') {
      lines.push(
        devArtist.trim() ? `Artist / Project: ${devArtist.trim()}` : '',
        devStage ? `Career Stage: ${devStage}` : '',
        devLinks.trim() ? `Music / Profile Links: ${devLinks.trim()}` : ''
      );
    } else if (pathwayId === 'creative') {
      lines.push(
        creativeScope.length ? `Services Needed: ${creativeScope.join(', ')}` : '',
        creativeLink.trim() ? `Current Website / Reference: ${creativeLink.trim()}` : '',
        creativeTimeline ? `Target Timeline: ${creativeTimeline}` : ''
      );
    } else if (pathwayId === 'marketing') {
      lines.push(
        mktProject.trim() ? `Artist / Release: ${mktProject.trim()}` : '',
        mktFocus.length ? `Focus Areas: ${mktFocus.join(', ')}` : '',
        mktDateOrLink.trim() ? `Release Date / Link: ${mktDateOrLink.trim()}` : ''
      );
    } else if (pathwayId === 'business') {
      lines.push(
        bizCompany.trim() ? `Company / Brand / Venue: ${bizCompany.trim()}` : '',
        bizScope ? `Project Focus: ${bizScope}` : '',
        bizTimeline ? `Target Timeline: ${bizTimeline}` : ''
      );
    } else if (pathwayId === 'bookings') {
      lines.push(
        `Artist / Programming Selection: ${bookingArtist}`,
        bookingEventType ? `Event Type: ${bookingEventType}` : '',
        `Venue / City: ${bookingVenue.trim()}`,
        bookingDate.trim() ? `Event Date(s): ${bookingDate.trim()}` : ''
      );
    }

    lines.push('', 'Details:', message.trim());
    return lines.filter((line, idx) => line !== '' || idx === lines.length - 3).join('\n');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitError('');
    const nextErrors: Record<string, boolean> = {
      pathway: !pathwayId,
      name: !name.trim(),
      email: !email.trim() || !EMAIL_RE.test(email.trim()),
      message: !message.trim(),
      consent: !consent,
    };

    if (pathwayId === 'demo') {
      nextErrors.demoArtist = !demoArtist.trim();
      nextErrors.demoTitle = !demoTitle.trim();
      nextErrors.demoLink = !demoLink.trim() || !URL_RE.test(demoLink.trim());
    }

    if (pathwayId === 'bookings') {
      nextErrors.bookingArtist = !bookingArtist;
      nextErrors.bookingVenue = !bookingVenue.trim();
    }

    setErrors(nextErrors);
    const badCount = Object.values(nextErrors).filter(Boolean).length;
    if (badCount > 0) {
      onToast(`${badCount} field${badCount > 1 ? 's' : ''} need${badCount > 1 ? '' : 's'} attention`);
      return;
    }

    const prefixMap: Record<EnquiryPathwayId, string> = {
      production: 'PROD',
      demo: 'DEMO',
      development: 'DEV',
      creative: 'WEB',
      marketing: 'MKT',
      business: 'BIZ',
      bookings: 'BOOK',
    };
    const ref = makeRef(pathwayId ? prefixMap[pathwayId] : 'MSG');
    const recipient = CONFIG.emails.general || 'soundsbystudio25@gmail.com';
    const subject = 'New Studio25 Enquiry';
    const summary = buildSummary(ref);

    const artistProject =
      pathwayId === 'demo'
        ? demoArtist
        : pathwayId === 'development'
          ? devArtist
          : pathwayId === 'marketing'
            ? mktProject
            : pathwayId === 'business'
              ? bizCompany
              : pathwayId === 'bookings'
                ? bookingArtist
                : '';

    const careerStage = pathwayId === 'development' ? devStage : pathwayId === 'production' ? prodStage : '';

    const linksField =
      pathwayId === 'production'
        ? prodLink
        : pathwayId === 'demo'
          ? demoLink
          : pathwayId === 'development'
            ? devLinks
            : pathwayId === 'creative'
              ? creativeLink
              : pathwayId === 'marketing'
                ? mktDateOrLink
                : '';

    setSubmitting(true);
    const result = await submitWeb3Form({
      fromName: 'Studio25',
      subject,
      name,
      email,
      message: summary,
      botcheck,
      fields: {
        selected_service: activePathway?.label || 'General Enquiry',
        reference_id: ref,
        location: country,
        artist_project: artistProject,
        career_stage: careerStage,
        links: linksField,
        additional_details: message,
        genre: pathwayId === 'production' ? prodGenre : pathwayId === 'demo' ? demoGenre : undefined,
        track_title: pathwayId === 'demo' ? demoTitle : undefined,
        preferred_label: pathwayId === 'demo' ? demoLabel || 'Best fit across STUDIO25 label family' : undefined,
        services_needed: pathwayId === 'creative' ? creativeScope.join(', ') : undefined,
        marketing_focus: pathwayId === 'marketing' ? mktFocus.join(', ') : undefined,
        project_scope: pathwayId === 'business' ? bizScope : undefined,
        timeline:
          pathwayId === 'production'
            ? prodTimeline
            : pathwayId === 'creative'
              ? creativeTimeline
              : pathwayId === 'business'
                ? bizTimeline
                : undefined,
        event_type: pathwayId === 'bookings' ? bookingEventType : undefined,
        venue_city: pathwayId === 'bookings' ? bookingVenue : undefined,
        event_date: pathwayId === 'bookings' ? bookingDate : undefined,
      },
    });
    setSubmitting(false);

    if (!result.ok) {
      setSubmitError('Something went wrong. Please try again or contact Studio25 directly.');
      onToast('Something went wrong. Please try again or contact Studio25 directly.');
      return;
    }

    setSubmission({ ref, recipient, subject, summary });
    onToast('Thank you, we received your enquiry.');
  };

  const handleReset = () => {
    setSubmission(null);
    setErrors({});
    setMessage('');
    setConsent(false);
  };

  if (submission) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="border border-[#25282B]/12 rounded-2xl bg-[#FFFFFF] text-[#25282B] p-7 sm:p-10 space-y-6 shadow-[0_8px_28px_rgba(37,40,43,0.05)]"
      >
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-[#DCE5E8] text-[#25282B] flex items-center justify-center shrink-0">
            <Check className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <p className="font-mono-code text-[11px] uppercase tracking-[0.16em] text-[#B69A70] m-0">
              Reference · {submission.ref}
            </p>
            <h3 className="font-serif-disp font-semibold text-2xl sm:text-3xl text-[#25282B] m-0 mt-1 leading-snug">
              Thank you, we received your enquiry.
            </h3>
            <p className="text-[15px] leading-relaxed text-[#25282B]/80 m-0 mt-3 max-w-[60ch]">
              We will get back to you as soon as we can. If your message is urgent, you can also email us directly at{' '}
              <a
                href="mailto:soundsbystudio25@gmail.com"
                className="text-[#25282B] hover:text-[#B69A70] underline underline-offset-2 transition-colors"
              >
                soundsbystudio25@gmail.com
              </a>
              .
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 min-h-[46px] px-6 py-3 rounded-lg bg-[#25282B] hover:bg-[#B69A70] text-[#F3F0E9] hover:text-[#25282B] font-mono-code text-[11px] font-medium uppercase tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>New Enquiry</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/services')}
            className="inline-flex items-center gap-2 min-h-[46px] px-5 py-3 rounded-lg border border-[#25282B]/25 hover:border-[#25282B] text-[#25282B] font-mono-code text-[11px] font-medium uppercase tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Return to Services</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-[#FFFFFF] text-[#25282B] rounded-2xl p-6 sm:p-10 border border-[#25282B]/12 space-y-6 shadow-[0_8px_28px_rgba(37,40,43,0.05)]"
    >
      {/* Honeypot spam protection */}
      <input
        type="checkbox"
        name="botcheck"
        checked={botcheck}
        onChange={(e) => setBotcheck(e.target.checked)}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      {/* Enquiry Pathway Selector */}
      <div>
        <label
          htmlFor="c-type"
          className="block font-mono-code text-[11px] font-medium uppercase tracking-[0.14em] text-[#25282B]/70 mb-2"
        >
          Enquiry Pathway *
        </label>
        <select
          id="c-type"
          value={pathwayId}
          onChange={(e) => {
            setPathwayId(e.target.value as EnquiryPathwayId | '');
            clearError('pathway');
          }}
          className={`${fieldSelect} ${
            errors.pathway ? 'border-[#9F2E1E]' : 'border-[#25282B]/25 focus:border-[#B69A70]'
          }`}
        >
          <option value="">Select what you would like to discuss…</option>
          {ENQUIRY_PATHWAYS.map((p) => (
            <option key={p.id} value={p.id}>
              {p.label}
            </option>
          ))}
        </select>
        {errors.pathway && (
          <span className="block text-xs text-[#9F2E1E] mt-1.5">
            Please choose an enquiry pathway
          </span>
        )}
        {activePathway && (
          <p className="text-xs leading-relaxed text-[#25282B]/70 mt-2 mb-0">
            {activePathway.description}
          </p>
        )}
      </div>

      {/* Shared Contact Details */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="c-name"
            className="block font-mono-code text-[11px] font-medium uppercase tracking-[0.12em] text-[#25282B]/70 mb-1.5"
          >
            Your Name *
          </label>
          <input
            id="c-name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              clearError('name');
            }}
            placeholder="Full name"
            autoComplete="name"
            className={`${fieldInput} ${
              errors.name ? 'border-[#9F2E1E]' : 'border-[#25282B]/25 focus:border-[#B69A70]'
            }`}
          />
          {errors.name && (
            <span className="block text-xs text-[#9F2E1E] mt-1">Please enter your name</span>
          )}
        </div>

        <div>
          <label
            htmlFor="c-email"
            className="block font-mono-code text-[11px] font-medium uppercase tracking-[0.12em] text-[#25282B]/70 mb-1.5"
          >
            Email *
          </label>
          <input
            id="c-email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              clearError('email');
            }}
            placeholder="you@email.com"
            autoComplete="email"
            className={`${fieldInput} ${
              errors.email ? 'border-[#9F2E1E]' : 'border-[#25282B]/25 focus:border-[#B69A70]'
            }`}
          />
          {errors.email && (
            <span className="block text-xs text-[#9F2E1E] mt-1">Enter a valid email address</span>
          )}
        </div>
      </div>

      {/* CONDITIONAL FIELDS: Music Production */}
      {pathwayId === 'production' && (
        <div className="pt-5 border-t border-[#25282B]/12 space-y-6">
          <p className="font-mono-code text-[11px] uppercase tracking-[0.14em] text-[#B69A70] m-0">
            Production Details
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="c-prod-genre" className="block text-xs font-medium text-[#25282B]/80 mb-1.5">
                Genre / Style
              </label>
              <select
                id="c-prod-genre"
                value={prodGenre}
                onChange={(e) => setProdGenre(e.target.value)}
                className={`${fieldSelect} border-[#25282B]/25 focus:border-[#B69A70]`}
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
              <label htmlFor="c-prod-stage" className="block text-xs font-medium text-[#25282B]/80 mb-1.5">
                Current Stage
              </label>
              <select
                id="c-prod-stage"
                value={prodStage}
                onChange={(e) => setProdStage(e.target.value)}
                className={`${fieldSelect} border-[#25282B]/25 focus:border-[#B69A70]`}
              >
                <option value="">Select project stage…</option>
                <option>Initial idea or concept</option>
                <option>Vocal recording / acapella</option>
                <option>Unfinished demo</option>
                <option>Complete track (mixing &amp; mastering)</option>
                <option>Remix / rework / alternative version</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="c-prod-link" className="block text-xs font-medium text-[#25282B]/80 mb-1.5">
                Demo or Reference Link
              </label>
              <input
                id="c-prod-link"
                value={prodLink}
                onChange={(e) => setProdLink(e.target.value)}
                placeholder="Private SoundCloud / Dropbox / Spotify link"
                className={`${fieldInput} border-[#25282B]/25 focus:border-[#B69A70]`}
              />
            </div>
            <div>
              <label htmlFor="c-prod-timeline" className="block text-xs font-medium text-[#25282B]/80 mb-1.5">
                Target Timeline
              </label>
              <select
                id="c-prod-timeline"
                value={prodTimeline}
                onChange={(e) => setProdTimeline(e.target.value)}
                className={`${fieldSelect} border-[#25282B]/25 focus:border-[#B69A70]`}
              >
                <option value="">Select a timeframe…</option>
                {TIMELINE_OPTIONS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}

      {/* CONDITIONAL FIELDS: Record Label / Demo Submission */}
      {pathwayId === 'demo' && (
        <div className="pt-5 border-t border-[#25282B]/12 space-y-6">
          <p className="font-mono-code text-[11px] uppercase tracking-[0.14em] text-[#B69A70] m-0">
            Demo Submission Details
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="c-demo-artist" className="block text-xs font-medium text-[#25282B]/80 mb-1.5">
                Artist / Project Name *
              </label>
              <input
                id="c-demo-artist"
                value={demoArtist}
                onChange={(e) => {
                  setDemoArtist(e.target.value);
                  clearError('demoArtist');
                }}
                placeholder="Your artist name"
                className={`${fieldInput} ${
                  errors.demoArtist ? 'border-[#9F2E1E]' : 'border-[#25282B]/25 focus:border-[#B69A70]'
                }`}
              />
              {errors.demoArtist && (
                <span className="block text-xs text-[#9F2E1E] mt-1">Required</span>
              )}
            </div>
            <div>
              <label htmlFor="c-demo-title" className="block text-xs font-medium text-[#25282B]/80 mb-1.5">
                Track Title *
              </label>
              <input
                id="c-demo-title"
                value={demoTitle}
                onChange={(e) => {
                  setDemoTitle(e.target.value);
                  clearError('demoTitle');
                }}
                placeholder="Track or working title"
                className={`${fieldInput} ${
                  errors.demoTitle ? 'border-[#9F2E1E]' : 'border-[#25282B]/25 focus:border-[#B69A70]'
                }`}
              />
              {errors.demoTitle && (
                <span className="block text-xs text-[#9F2E1E] mt-1">Required</span>
              )}
            </div>
          </div>
          <div>
            <label htmlFor="c-demo-link" className="block text-xs font-medium text-[#25282B]/80 mb-1.5">
              Private Streaming Link *
            </label>
            <input
              id="c-demo-link"
              value={demoLink}
              onChange={(e) => {
                setDemoLink(e.target.value);
                clearError('demoLink');
              }}
              placeholder="https://soundcloud.com/yourname/private-demo"
              className={`${fieldInput} ${
                errors.demoLink ? 'border-[#9F2E1E]' : 'border-[#25282B]/25 focus:border-[#B69A70]'
              }`}
            />
            {errors.demoLink && (
              <span className="block text-xs text-[#9F2E1E] mt-1">
                Enter a valid URL starting with https://
              </span>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="c-demo-genre" className="block text-xs font-medium text-[#25282B]/80 mb-1.5">
                Genre
              </label>
              <select
                id="c-demo-genre"
                value={demoGenre}
                onChange={(e) => setDemoGenre(e.target.value)}
                className={`${fieldSelect} border-[#25282B]/25 focus:border-[#B69A70]`}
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
              <label htmlFor="c-demo-label" className="block text-xs font-medium text-[#25282B]/80 mb-1.5">
                Preferred Label
              </label>
              <select
                id="c-demo-label"
                value={demoLabel}
                onChange={(e) => setDemoLabel(e.target.value)}
                className={`${fieldSelect} border-[#25282B]/25 focus:border-[#B69A70]`}
              >
                <option value="">Best fit across STUDIO25 label family</option>
                {LABEL_FAMILY_DISPLAY.map((labelName) => (
                  <option key={labelName} value={labelName}>
                    {labelName}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}

      {/* CONDITIONAL FIELDS: Artist Development */}
      {pathwayId === 'development' && (
        <div className="pt-5 border-t border-[#25282B]/12 space-y-6">
          <p className="font-mono-code text-[11px] uppercase tracking-[0.14em] text-[#B69A70] m-0">
            Artist Development Details
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="c-dev-artist" className="block text-xs font-medium text-[#25282B]/80 mb-1.5">
                Artist / Project Name
              </label>
              <input
                id="c-dev-artist"
                value={devArtist}
                onChange={(e) => setDevArtist(e.target.value)}
                placeholder="Your artist project"
                className={`${fieldInput} border-[#25282B]/25 focus:border-[#B69A70]`}
              />
            </div>
            <div>
              <label htmlFor="c-dev-stage" className="block text-xs font-medium text-[#25282B]/80 mb-1.5">
                Current Stage
              </label>
              <select
                id="c-dev-stage"
                value={devStage}
                onChange={(e) => setDevStage(e.target.value)}
                className={`${fieldSelect} border-[#25282B]/25 focus:border-[#B69A70]`}
              >
                <option value="">Select current stage…</option>
                <option>Emerging artist / new project</option>
                <option>Releasing independently</option>
                <option>Established artist seeking new direction</option>
                <option>Producer building an artist identity</option>
              </select>
            </div>
          </div>
          <div>
            <label htmlFor="c-dev-links" className="block text-xs font-medium text-[#25282B]/80 mb-1.5">
              Spotify, Social or Website Links
            </label>
            <input
              id="c-dev-links"
              value={devLinks}
              onChange={(e) => setDevLinks(e.target.value)}
              placeholder="Optional links to existing music or profiles"
              className={`${fieldInput} border-[#25282B]/25 focus:border-[#B69A70]`}
            />
          </div>
        </div>
      )}

      {/* CONDITIONAL FIELDS: Website Design & Creative Services */}
      {pathwayId === 'creative' && (
        <div className="pt-5 border-t border-[#25282B]/12 space-y-6">
          <p className="font-mono-code text-[11px] uppercase tracking-[0.14em] text-[#B69A70] m-0">
            Creative &amp; Website Details
          </p>
          <div>
            <span className="block text-xs font-medium text-[#25282B]/80 mb-2.5">
              What do you need?
            </span>
            <div className="flex flex-wrap gap-2">
              {CREATIVE_SCOPES.map((item) => {
                const selected = creativeScope.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => toggleMulti(item, setCreativeScope)}
                    className={`px-3.5 py-2 text-xs font-medium border rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      selected
                        ? 'bg-[#25282B] text-[#F3F0E9] border-[#25282B]'
                        : 'border-[#25282B]/20 text-[#25282B]/80 hover:border-[#25282B] bg-[#F3F0E9]/60'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="c-cre-link" className="block text-xs font-medium text-[#25282B]/80 mb-1.5">
                Current Website / Reference Link
              </label>
              <input
                id="c-cre-link"
                value={creativeLink}
                onChange={(e) => setCreativeLink(e.target.value)}
                placeholder="Optional URL or inspiration"
                className={`${fieldInput} border-[#25282B]/25 focus:border-[#B69A70]`}
              />
            </div>
            <div>
              <label htmlFor="c-cre-time" className="block text-xs font-medium text-[#25282B]/80 mb-1.5">
                Target Launch Window
              </label>
              <select
                id="c-cre-time"
                value={creativeTimeline}
                onChange={(e) => setCreativeTimeline(e.target.value)}
                className={`${fieldSelect} border-[#25282B]/25 focus:border-[#B69A70]`}
              >
                <option value="">Select a timeframe…</option>
                {TIMELINE_OPTIONS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}

      {/* CONDITIONAL FIELDS: Music Marketing */}
      {pathwayId === 'marketing' && (
        <div className="pt-5 border-t border-[#25282B]/12 space-y-6">
          <p className="font-mono-code text-[11px] uppercase tracking-[0.14em] text-[#B69A70] m-0">
            Marketing &amp; Promotion Details
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="c-mkt-proj" className="block text-xs font-medium text-[#25282B]/80 mb-1.5">
                Artist / Label / Release Name
              </label>
              <input
                id="c-mkt-proj"
                value={mktProject}
                onChange={(e) => setMktProject(e.target.value)}
                placeholder="Upcoming single, EP or artist campaign"
                className={`${fieldInput} border-[#25282B]/25 focus:border-[#B69A70]`}
              />
            </div>
            <div>
              <label htmlFor="c-mkt-date" className="block text-xs font-medium text-[#25282B]/80 mb-1.5">
                Release Date or Link
              </label>
              <input
                id="c-mkt-date"
                value={mktDateOrLink}
                onChange={(e) => setMktDateOrLink(e.target.value)}
                placeholder="Target date or streaming link"
                className={`${fieldInput} border-[#25282B]/25 focus:border-[#B69A70]`}
              />
            </div>
          </div>
          <div>
            <span className="block text-xs font-medium text-[#25282B]/80 mb-2.5">
              Campaign Focus
            </span>
            <div className="flex flex-wrap gap-2">
              {MARKETING_FOCUSES.map((item) => {
                const selected = mktFocus.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => toggleMulti(item, setMktFocus)}
                    className={`px-3.5 py-2 text-xs font-medium border rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      selected
                        ? 'bg-[#25282B] text-[#F3F0E9] border-[#25282B]'
                        : 'border-[#25282B]/20 text-[#25282B]/80 hover:border-[#25282B] bg-[#F3F0E9]/60'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* CONDITIONAL FIELDS: Business & Media Projects */}
      {pathwayId === 'business' && (
        <div className="pt-5 border-t border-[#25282B]/12 space-y-6">
          <p className="font-mono-code text-[11px] uppercase tracking-[0.14em] text-[#B69A70] m-0">
            Business &amp; Media Details
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="c-biz-co" className="block text-xs font-medium text-[#25282B]/80 mb-1.5">
                Company / Brand / Venue
              </label>
              <input
                id="c-biz-co"
                value={bizCompany}
                onChange={(e) => setBizCompany(e.target.value)}
                placeholder="Organisation or venue name"
                className={`${fieldInput} border-[#25282B]/25 focus:border-[#B69A70]`}
              />
            </div>
            <div>
              <label htmlFor="c-biz-scope" className="block text-xs font-medium text-[#25282B]/80 mb-1.5">
                Project Focus
              </label>
              <select
                id="c-biz-scope"
                value={bizScope}
                onChange={(e) => setBizScope(e.target.value)}
                className={`${fieldSelect} border-[#25282B]/25 focus:border-[#B69A70]`}
              >
                <option value="">Select project focus…</option>
                {BUSINESS_SCOPES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label htmlFor="c-biz-time" className="block text-xs font-medium text-[#25282B]/80 mb-1.5">
              Target Timeline
            </label>
            <select
              id="c-biz-time"
              value={bizTimeline}
              onChange={(e) => setBizTimeline(e.target.value)}
              className={`${fieldSelect} border-[#25282B]/25 focus:border-[#B69A70]`}
            >
              <option value="">Select a timeframe…</option>
              {TIMELINE_OPTIONS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* CONDITIONAL FIELDS: Artist Bookings & Entertainment (NO fee / budget questions) */}
      {pathwayId === 'bookings' && (
        <div className="pt-5 border-t border-[#25282B]/12 space-y-6">
          <p className="font-mono-code text-[11px] uppercase tracking-[0.14em] text-[#B69A70] m-0">
            Artist Booking &amp; Event Details
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="c-book-artist"
                className="block text-xs font-medium text-[#25282B]/80 mb-1.5"
              >
                Artist / Programming Selection *
              </label>
              <select
                id="c-book-artist"
                value={bookingArtist}
                onChange={(e) => {
                  setBookingArtist(e.target.value);
                  clearError('bookingArtist');
                }}
                className={`${fieldSelect} ${
                  errors.bookingArtist
                    ? 'border-[#9F2E1E]'
                    : 'border-[#25282B]/25 focus:border-[#B69A70]'
                }`}
              >
                <option value="">Select an option…</option>
                {ARTIST_BOOKING_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              {errors.bookingArtist && (
                <span className="block text-xs text-[#9F2E1E] mt-1">
                  Please select an artist or programming option
                </span>
              )}
            </div>

            <div>
              <label
                htmlFor="c-book-type"
                className="block text-xs font-medium text-[#25282B]/80 mb-1.5"
              >
                Event / Venue Type
              </label>
              <select
                id="c-book-type"
                value={bookingEventType}
                onChange={(e) => setBookingEventType(e.target.value)}
                className={`${fieldSelect} border-[#25282B]/25 focus:border-[#B69A70]`}
              >
                <option value="">Select venue or event type…</option>
                <option>Beach club / sunset session</option>
                <option>Hotel, lounge or restaurant</option>
                <option>Club night / international guest set</option>
                <option>Private event or celebration</option>
                <option>Brand launch or corporate event</option>
                <option>Seasonal residency / programming</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="c-book-venue"
                className="block text-xs font-medium text-[#25282B]/80 mb-1.5"
              >
                Venue, City &amp; Country *
              </label>
              <input
                id="c-book-venue"
                value={bookingVenue}
                onChange={(e) => {
                  setBookingVenue(e.target.value);
                  clearError('bookingVenue');
                }}
                placeholder="e.g. Ibiza, Amsterdam or venue name"
                className={`${fieldInput} ${
                  errors.bookingVenue
                    ? 'border-[#9F2E1E]'
                    : 'border-[#25282B]/25 focus:border-[#B69A70]'
                }`}
              />
              {errors.bookingVenue && (
                <span className="block text-xs text-[#9F2E1E] mt-1">
                  Please share the venue or city
                </span>
              )}
            </div>

            <div>
              <label
                htmlFor="c-book-date"
                className="block text-xs font-medium text-[#25282B]/80 mb-1.5"
              >
                Event Date(s) or Season
              </label>
              <input
                id="c-book-date"
                value={bookingDate}
                onChange={(e) => setBookingDate(e.target.value)}
                placeholder="e.g. Summer 2027 or specific date"
                className={`${fieldInput} border-[#25282B]/25 focus:border-[#B69A70]`}
              />
            </div>
          </div>
        </div>
      )}

      {/* Location */}
      <div>
        <label
          htmlFor="c-country"
          className="block font-mono-code text-[11px] font-medium uppercase tracking-[0.12em] text-[#25282B]/70 mb-1.5"
        >
          Country / Timezone (Optional)
        </label>
        <input
          id="c-country"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          placeholder="Where are you based?"
          className={`${fieldInput} border-[#25282B]/25 focus:border-[#B69A70]`}
        />
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="c-msg"
          className="block font-mono-code text-[11px] font-medium uppercase tracking-[0.12em] text-[#25282B]/70 mb-1.5"
        >
          Project Details &amp; Message *
        </label>
        <textarea
          id="c-msg"
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            clearError('message');
          }}
          rows={4}
          placeholder={
            pathwayId === 'bookings'
              ? 'Tell us about the atmosphere, set length, schedule and venue.'
              : pathwayId === 'demo'
                ? 'Tell us briefly about the track, BPM, vocal clearance and release goals.'
                : 'Tell us about your project, goals and how STUDIO25 can help.'
          }
          className={`w-full text-[15px] text-[#25282B] placeholder-[#25282B]/40 bg-transparent border-0 border-b py-2.5 resize-y focus:outline-none ${
            errors.message ? 'border-[#9F2E1E]' : 'border-[#25282B]/25 focus:border-[#B69A70]'
          }`}
        />
        {errors.message && (
          <span className="block text-xs text-[#9F2E1E] mt-1">
            Please add a short message about your enquiry
          </span>
        )}
      </div>

      {/* Consent */}
      <label
        htmlFor="c-consent"
        className={`flex items-start gap-3 text-xs leading-relaxed cursor-pointer ${
          errors.consent ? 'text-[#9F2E1E]' : 'text-[#25282B]/78'
        }`}
      >
        <input
          id="c-consent"
          type="checkbox"
          checked={consent}
          onChange={(e) => {
            setConsent(e.target.checked);
            clearError('consent');
          }}
          className="mt-0.5 accent-[#25282B]"
        />
        <span>I agree that STUDIO25 may respond to me regarding this enquiry. *</span>
      </label>

      {submitError && (
        <p role="alert" className="text-xs font-medium text-[#9B2C2C] m-0">
          {submitError}
        </p>
      )}

      {/* Submit */}
      <div className="flex items-center justify-between gap-4 flex-wrap pt-2 border-t border-[#25282B]/12">
        <p className="text-xs text-[#25282B]/65 max-w-[38ch] m-0">
          Sends your structured enquiry directly to{' '}
          {CONFIG.emails.general || 'soundsbystudio25@gmail.com'}.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 min-h-[48px] rounded-lg bg-[#25282B] hover:bg-[#B69A70] text-[#F3F0E9] hover:text-[#25282B] font-mono-code text-[11px] font-medium uppercase tracking-[0.14em] px-7 py-3 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
        >
          <span>{submitting ? 'Sending...' : 'Send Enquiry'}</span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
};

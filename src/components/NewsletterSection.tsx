import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { CONFIG } from '../data/studioData';
import { submitWeb3Form } from '../lib/web3forms';

interface NewsletterSectionProps {
  onToast: (msg: string) => void;
}

export const NewsletterSection: React.FC<NewsletterSectionProps> = ({ onToast }) => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    const result = await submitWeb3Form({
      subject: 'STUDIO25 Newsletter Subscription',
      name: name.trim() || 'Subscriber',
      email: trimmedEmail,
      message: [
        'New newsletter subscription from studio25music.com',
        `Email: ${trimmedEmail}`,
        name.trim() ? `Name: ${name.trim()}` : '',
        location.trim() ? `City / Country: ${location.trim()}` : '',
      ]
        .filter(Boolean)
        .join('\n'),
      fields: {
        form_type: 'Newsletter Subscription',
        location,
      },
    });
    setSubmitting(false);

    if (!result.ok) {
      setError(result.message || 'Could not subscribe right now. Please try again.');
      return;
    }

    try {
      const existing = JSON.parse(localStorage.getItem('s25-subscribers') || '[]');
      existing.push({
        email: trimmedEmail,
        name: name.trim(),
        location: location.trim(),
        subscribedAt: new Date().toISOString(),
      });
      localStorage.setItem('s25-subscribers', JSON.stringify(existing));
    } catch {
      // ignore storage errors
    }

    setSubscribed(true);
    onToast('Subscribed to STUDIO25 updates');
  };

  return (
    <section
      id="subscribe"
      aria-labelledby="subscribe-heading"
      className="bg-[#DCE5E8] text-[#25282B] border-t border-[#25282B]/12"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          <div className="lg:col-span-5">
            <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.18em] text-[#25282B]/75 m-0">
              Subscribe · Mailing List
            </p>
            <h2
              id="subscribe-heading"
              className="font-display font-semibold text-[clamp(2.2rem,4.6vw,3.6rem)] leading-[1.02] tracking-[-0.02em] text-[#25282B] mt-2.5 mb-3"
            >
              Get the latest releases.
            </h2>
            <p className="text-[15px] font-normal leading-relaxed text-[#25282B]/80 max-w-[44ch] m-0">
              News, pre-orders, artist signings, and new mixes across TWNTY5, Funky Gorilla,
              RE-LEX, Peppermint Clubbing, and B8 Records.
            </p>
          </div>

          <div className="lg:col-span-7">
            {subscribed ? (
              <div className="bg-[#25282B] text-[#F3F0E9] rounded-2xl p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-[0_8px_24px_rgba(37,40,43,0.12)]">
                <div className="flex items-start gap-3">
                  <span className="w-9 h-9 rounded-full bg-[#B69A70] text-[#25282B] flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-display font-semibold text-2xl text-[#F3F0E9] m-0">
                      You&apos;re on the list.
                    </p>
                    <p className="font-mono-code text-xs text-[#B69A70] mt-1 mb-0">
                      Saved {email.trim()}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSubscribed(false);
                    setEmail('');
                    setName('');
                    setLocation('');
                  }}
                  className="font-mono-code text-xs uppercase text-[#B69A70] underline underline-offset-4 hover:text-[#F3F0E9] cursor-pointer whitespace-nowrap shrink-0"
                >
                  Add another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label
                      htmlFor="s25-sub-email"
                      className="block font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] text-[#25282B]/80 mb-1.5"
                    >
                      Email *
                    </label>
                    <input
                      id="s25-sub-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full min-h-[46px] px-3.5 py-2.5 rounded-lg bg-[#FFFFFF] border border-[#25282B]/15 text-sm text-[#25282B] placeholder:text-[#25282B]/45 focus:outline-none focus:border-[#B69A70] focus:ring-2 focus:ring-[#B69A70]/25"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="s25-sub-name"
                      className="block font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] text-[#25282B]/80 mb-1.5"
                    >
                      Name
                    </label>
                    <input
                      id="s25-sub-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Artist or listener"
                      className="w-full min-h-[46px] px-3.5 py-2.5 rounded-lg bg-[#FFFFFF] border border-[#25282B]/15 text-sm text-[#25282B] placeholder:text-[#25282B]/45 focus:outline-none focus:border-[#B69A70] focus:ring-2 focus:ring-[#B69A70]/25"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="s25-sub-location"
                      className="block font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] text-[#25282B]/80 mb-1.5"
                    >
                      City / Country
                    </label>
                    <input
                      id="s25-sub-location"
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="City / Country"
                      className="w-full min-h-[46px] px-3.5 py-2.5 rounded-lg bg-[#FFFFFF] border border-[#25282B]/15 text-sm text-[#25282B] placeholder:text-[#25282B]/45 focus:outline-none focus:border-[#B69A70] focus:ring-2 focus:ring-[#B69A70]/25"
                    />
                  </div>
                </div>

                {error && (
                  <p role="alert" className="text-xs font-semibold text-[#F3F0E9] bg-[#25282B] rounded-lg px-3.5 py-2.5 m-0">
                    {error}
                  </p>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-7 py-3 rounded-lg bg-[#25282B] hover:bg-[#B69A70] text-[#F3F0E9] hover:text-[#25282B] font-mono-code text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
                  >
                    <span>{submitting ? 'Sending…' : 'Subscribe Now'}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>

                  <p className="font-mono-code text-[11px] text-[#25282B]/75 m-0">
                    Questions?{' '}
                    <a
                      href={`mailto:${CONFIG.emails.general}`}
                      className="font-semibold underline underline-offset-4 hover:text-[#25282B]"
                    >
                      {CONFIG.emails.general}
                    </a>
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

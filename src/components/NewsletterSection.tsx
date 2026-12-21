import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { CONFIG } from '../data/studioData';

interface NewsletterSectionProps {
  onToast: (msg: string) => void;
}

export const NewsletterSection: React.FC<NewsletterSectionProps> = ({ onToast }) => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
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
    onToast('Subscribed to Studio 25 updates');
  };

  return (
    <section
      id="subscribe"
      aria-labelledby="subscribe-heading"
      className="bg-[#e18767] text-[#060707] border-t-2 border-[#060707]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          <div className="lg:col-span-5">
            <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.18em] text-[#060707] m-0">
              Subscribe · Mailing List
            </p>
            <h2
              id="subscribe-heading"
              className="font-display font-bold text-[clamp(2.2rem,4.6vw,3.8rem)] leading-[1.02] tracking-[-0.02em] text-[#060707] mt-2.5 mb-3"
            >
              Get the latest releases.
            </h2>
            <p className="text-[15px] font-medium leading-relaxed text-[#060707]/85 max-w-[44ch] m-0">
              News, pre-orders, artist signings, and new mixes across TWNTY5, Funky Gorilla,
              RE-LEX, Peppermint Clubbing, and B8 Records.
            </p>
          </div>

          <div className="lg:col-span-7">
            {subscribed ? (
              <div className="bg-[#060707] text-[#ffffff] p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <span className="w-8 h-8 bg-[#e18767] text-[#060707] flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-display font-bold text-2xl text-[#ffffff] m-0">
                      You&apos;re on the list.
                    </p>
                    <p className="font-mono-code text-xs text-[#6394d0] mt-1 mb-0">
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
                  className="font-mono-code text-xs uppercase text-[#e18767] underline underline-offset-4 hover:text-[#ffffff] cursor-pointer whitespace-nowrap shrink-0"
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
                      className="block font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] text-[#060707] mb-1.5"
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
                      className="w-full min-h-[46px] px-3.5 py-2.5 bg-[#ffffff] border-2 border-[#060707] text-sm text-[#060707] placeholder:text-[#063439]/60 focus:outline-none focus:bg-[#063439] focus:text-[#ffffff] focus:placeholder:text-white/60"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="s25-sub-name"
                      className="block font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] text-[#060707] mb-1.5"
                    >
                      Name
                    </label>
                    <input
                      id="s25-sub-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Artist or listener"
                      className="w-full min-h-[46px] px-3.5 py-2.5 bg-[#ffffff] border-2 border-[#060707] text-sm text-[#060707] placeholder:text-[#063439]/60 focus:outline-none focus:bg-[#063439] focus:text-[#ffffff] focus:placeholder:text-white/60"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="s25-sub-location"
                      className="block font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] text-[#060707] mb-1.5"
                    >
                      City / Country
                    </label>
                    <input
                      id="s25-sub-location"
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="Koh Samui / Amsterdam"
                      className="w-full min-h-[46px] px-3.5 py-2.5 bg-[#ffffff] border-2 border-[#060707] text-sm text-[#060707] placeholder:text-[#063439]/60 focus:outline-none focus:bg-[#063439] focus:text-[#ffffff] focus:placeholder:text-white/60"
                    />
                  </div>
                </div>

                {error && (
                  <p role="alert" className="text-xs font-semibold text-[#ffffff] bg-[#060707] px-3 py-2 m-0">
                    {error}
                  </p>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-7 py-3 bg-[#060707] hover:bg-[#063439] text-[#ffffff] font-mono-code text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Subscribe Now</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>

                  <p className="font-mono-code text-[11px] text-[#060707]/85 m-0">
                    Questions?{' '}
                    <a
                      href={`mailto:${CONFIG.emails.general}`}
                      className="font-semibold underline underline-offset-4 hover:text-[#ffffff]"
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

import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, Pause, Play, SkipBack, SkipForward, X } from 'lucide-react';
import { CONFIG, RoutePath } from '../data/studioData';
import { PreviewState, formatAudioTime } from '../lib/audioPreview';
import { ReleaseCoverSVG } from './Artwork';
import { BrandLogo } from './BrandLogo';

interface LayoutProps {
  currentPath: RoutePath;
  onNavigate: (hash: string) => void;
  preview: PreviewState;
  onToggleDock: () => void;
  onNextDock: () => void;
  onPrevDock: () => void;
  onStopDock: () => void;
  onSeekDock: (ratio: number) => void;
  toastMessage: string | null;
  onToast: (msg: string) => void;
  children: React.ReactNode;
}

const SECTION_NAV: { id: string; label: string; href: string }[] = [
  { id: 'sound', label: 'Sound', href: '#/releases' },
  { id: 'artists', label: 'Artists', href: '#artists' },
  { id: 'youtube', label: 'YouTube', href: '#youtube' },
  { id: 'labels', label: 'Labels', href: '#/labels' },
  { id: 'production', label: 'Production', href: '#/production' },
];

export const Layout: React.FC<LayoutProps> = ({
  currentPath,
  onNavigate,
  preview,
  onToggleDock,
  onNextDock,
  onPrevDock,
  onStopDock,
  onSeekDock,
  toastMessage,
  onToast,
  children,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [cookieVisible, setCookieVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const maxScroll =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(100, (y / maxScroll) * 100) : 0);

      let current = '';
      for (const item of [...SECTION_NAV, { id: 'contact', label: 'Contact', href: '#/contact' }]) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= 180) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [currentPath]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('s25-cookie');
      if (!stored) {
        const timer = window.setTimeout(() => setCookieVisible(true), 10500);
        return () => window.clearTimeout(timer);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const acceptCookie = (val: 'all' | 'essential') => {
    try {
      localStorage.setItem('s25-cookie', val);
    } catch {
      // ignore
    }
    setCookieVisible(false);
    onToast(val === 'all' ? 'All cookies accepted' : 'Essential cookies only');
  };

  const scrollToSection = (sectionId: string, _fallbackHref: string) => {
    setMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    onNavigate(`#/?section=${encodeURIComponent(sectionId)}`);
  };

  const dockVisible = Boolean(preview.track);
  const trackStoreUrl =
    preview.track?.storeUrl ||
    preview.track?.spotify ||
    preview.track?.beatport ||
    preview.track?.apple ||
    preview.track?.amazon ||
    null;
  const trackStoreLabel =
    preview.track?.storeName === 'Spotify'
      ? 'Spotify'
      : preview.track?.storeName
        ? preview.track.storeName
        : preview.track?.spotify
          ? 'Spotify'
          : preview.track?.beatport
            ? 'Beatport'
            : 'Open Store';

  return (
    <div
      className={`min-h-screen flex flex-col bg-[#F3F0E9] text-[#25282B] ${
        dockVisible ? 'pb-[72px]' : ''
      }`}
    >
      <a
        href="#sound"
        onClick={(e) => {
          e.preventDefault();
          scrollToSection('sound', '#/releases');
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[400] bg-[#B69A70] text-[#25282B] px-4 py-2 rounded-md text-xs font-semibold"
      >
        Skip to music &amp; releases
      </a>

      {/* Sticky 3-Zone Top Bar + 2px Scroll Progress Hairline */}
      <header className="sticky top-0 left-0 right-0 z-[150] bg-[#25282B]/96 backdrop-blur-md border-b border-white/12">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 h-[68px] flex items-center justify-between gap-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setMenuOpen(false);
              if (currentPath !== '/') {
                onNavigate('#/');
              } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="inline-flex items-center shrink-0 hover:opacity-90 transition-opacity"
            aria-label="Studio 25 home"
          >
            <BrandLogo variant="dark" size="header" />
          </a>

          <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
            {SECTION_NAV.map((item) => {
              const active = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id, item.href);
                  }}
                  aria-current={active ? 'location' : undefined}
                  className={`relative py-2 text-[13.5px] font-medium tracking-[0.03em] whitespace-nowrap shrink-0 transition-colors ${
                    active ? 'text-[#F3F0E9]' : 'text-[#DCE5E8]/80 hover:text-[#F3F0E9]'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 bottom-0.5 h-[2px] bg-[#B69A70] transition-transform duration-200 origin-left ${
                      active ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('contact', '#/contact')}
              className="hidden md:inline-flex items-center justify-center text-xs font-semibold tracking-[0.05em] px-5 py-2.5 rounded-md bg-[#B69A70] text-[#25282B] hover:bg-[#F3F0E9] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Send Demo
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center gap-1.5 border border-white/25 text-[#F3F0E9] text-xs font-medium px-3.5 py-2.5 rounded-md hover:border-[#B69A70] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              <span>{menuOpen ? 'Close' : 'Menu'}</span>
            </button>
          </div>
        </div>

        {/* Reading / Scroll Progress Hairline */}
        <div
          aria-hidden="true"
          className="h-[2px] bg-[#B69A70] transition-transform duration-150 origin-left"
          style={{ transform: `scaleX(${scrollProgress / 100})` }}
        />

        {/* Slide-down Mobile Navigation Drawer */}
        {menuOpen && (
          <div
            id="mobile-nav-drawer"
            className="md:hidden border-t border-white/12 bg-[#25282B]/98 backdrop-blur-md px-5 py-4 space-y-1 shadow-xl"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
              {SECTION_NAV.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id, item.href);
                  }}
                  className="flex items-center justify-between min-h-[44px] px-3 rounded-lg text-base font-medium text-[#F3F0E9] hover:bg-white/10 transition-colors"
                >
                  <span>{item.label}</span>
                  <span aria-hidden="true" className="text-[#B69A70] text-sm">
                    →
                  </span>
                </a>
              ))}
            </nav>
            <div className="pt-2 border-t border-white/12">
              <button
                type="button"
                onClick={() => scrollToSection('contact', '#/contact')}
                className="w-full min-h-[44px] inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-[#25282B] bg-[#B69A70] hover:bg-[#F3F0E9] rounded-lg transition-colors cursor-pointer"
              >
                Send Demo / Work With Us
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main id="main" className="flex-1">
        {children}
      </main>

      {/* Structured Label-Group Footer */}
      <footer className="bg-[#25282B] text-[#F3F0E9] pt-14 sm:pt-16 pb-10 border-t border-white/10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/12">
            <div className="md:col-span-4">
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-block mb-1"
                aria-label="Studio 25 top"
              >
                <BrandLogo variant="dark" size="footer" />
              </a>
              <p className="text-sm text-[#DCE5E8] mt-1 mb-3">
                Amsterdam · Ibiza · Koh Samui
              </p>
              <p className="font-serif-disp italic text-xl text-[#B69A70] mb-4">
                Music. Creativity. Opportunity.
              </p>
              <p className="text-xs tracking-[0.04em] text-[#DCE5E8]/80 m-0">
                Artists · Business · Media · Events
              </p>
            </div>

            <div className="md:col-span-3">
              <h4 className="text-xs font-medium uppercase tracking-[0.14em] text-[#B69A70] mb-4">
                Explore
              </h4>
              <nav
                className="flex flex-col gap-2.5 text-sm text-[#DCE5E8]/85"
                aria-label="Footer navigation"
              >
                <a
                  href="#sound"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('sound', '#/releases');
                  }}
                  className="hover:text-[#F3F0E9] transition-colors"
                >
                  Sound &amp; Releases
                </a>
                <a
                  href="#artists"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('artists', '#artists');
                  }}
                  className="hover:text-[#F3F0E9] transition-colors"
                >
                  Our Artists &amp; Roster
                </a>
                <a
                  href="#youtube"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('youtube', '#youtube');
                  }}
                  className="hover:text-[#F3F0E9] transition-colors"
                >
                  YouTube · All Videos
                </a>
                <a
                  href="#labels"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('labels', '#/labels');
                  }}
                  className="hover:text-[#F3F0E9] transition-colors"
                >
                  Record Labels
                </a>
                <a
                  href="#production"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('production', '#/production');
                  }}
                  className="hover:text-[#F3F0E9] transition-colors"
                >
                  Production &amp; Offer
                </a>
                <a
                  href="#press-kit"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('press-kit', '#/about');
                  }}
                  className="hover:text-[#F3F0E9] transition-colors"
                >
                  Press Kit &amp; Logos
                </a>
              </nav>
            </div>

            <div className="md:col-span-3">
              <h4 className="text-xs font-medium uppercase tracking-[0.14em] text-[#B69A70] mb-4">
                Company &amp; A&amp;R
              </h4>
              <nav
                className="flex flex-col gap-2.5 text-sm text-[#DCE5E8]/85"
                aria-label="Company navigation"
              >
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('contact', '#/demos');
                  }}
                  className="hover:text-[#F3F0E9] transition-colors"
                >
                  Send Us Your Demo
                </a>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('contact', '#/contact');
                  }}
                  className="hover:text-[#F3F0E9] transition-colors"
                >
                  Work With Us
                </a>
                <a
                  href="#/shop"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('#/shop');
                  }}
                  className="hover:text-[#F3F0E9] transition-colors"
                >
                  Full Catalogue &amp; Store
                </a>
                <a
                  href="#/releases"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('#/releases');
                  }}
                  className="hover:text-[#F3F0E9] transition-colors"
                >
                  Label Catalogue Table
                </a>
              </nav>
            </div>

            <div className="md:col-span-2">
              <h4 className="text-xs font-medium uppercase tracking-[0.14em] text-[#B69A70] mb-4">
                Listen
              </h4>
              <div className="flex flex-col gap-2.5 text-sm text-[#DCE5E8]/85">
                <a
                  href={CONFIG.beatportLabel}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#B69A70] transition-colors"
                >
                  Beatport · TWNTY5
                </a>
                <a
                  href={CONFIG.beatportFunkyGorilla}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#B69A70] transition-colors"
                >
                  Beatport · Funky Gorilla
                </a>
                <a
                  href={CONFIG.spotifyArtist}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#B69A70] transition-colors"
                >
                  Spotify · Just Dennis
                </a>
                <a
                  href={CONFIG.youtubeChannel}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#B69A70] transition-colors"
                >
                  YouTube · @Studio25music
                </a>
                {CONFIG.emails.general && (
                  <a
                    href={`mailto:${CONFIG.emails.general}`}
                    className="text-xs text-[#DCE5E8]/80 hover:text-[#B69A70] transition-colors pt-1"
                  >
                    {CONFIG.emails.general}
                  </a>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pt-6 text-xs text-[#DCE5E8]/75">
            <span>© 2026 Studio 25. All Rights Reserved.</span>
            <div className="flex items-center gap-3 flex-wrap">
              <a
                href="#/contact?legal=privacy"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#/contact?legal=privacy');
                }}
                className="hover:text-[#F3F0E9] transition-colors"
              >
                Privacy Policy
              </a>
              <span aria-hidden="true">|</span>
              <a
                href="#/contact?legal=terms"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#/contact?legal=terms');
                }}
                className="hover:text-[#F3F0E9] transition-colors"
              >
                Terms &amp; Conditions
              </a>
              <span aria-hidden="true">|</span>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('contact', '#/contact');
                }}
                className="hover:text-[#F3F0E9] transition-colors"
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Persistent Full-Width Seekable Bottom Audio Player */}
      {dockVisible && preview.track && (
        <div
          role="region"
          aria-label="Persistent audio player"
          className="fixed bottom-0 inset-x-0 z-[260] border-t border-[#B69A70]/60 bg-[#25282B]/96 backdrop-blur-md text-[#F3F0E9] shadow-2xl"
        >
          <div className="h-[3px] w-full bg-white/15">
            <div
              className="h-full bg-[#B69A70] transition-[width] duration-150"
              style={{ width: `${Math.min(100, Math.max(0, preview.progress * 100)).toFixed(2)}%` }}
            />
          </div>

          <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 py-2.5 flex items-center justify-between gap-3 sm:gap-5">
            <div className="flex items-center gap-3 min-w-0 flex-1 max-w-[320px]">
              <div className="w-10 h-10 rounded-lg overflow-hidden border border-white/20 bg-[#1D2023] shrink-0">
                <ReleaseCoverSVG
                  title={preview.track.title}
                  artist={preview.track.artist}
                  label={preview.track.label}
                  date={preview.track.date}
                  cat={preview.track.cat}
                  artwork={preview.track.artwork}
                  fallbackArtwork={preview.track.fallbackArtwork}
                  colors={preview.track.colors}
                />
              </div>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-semibold text-[#F3F0E9] m-0 truncate">
                  {preview.track.title}
                </p>
                <p className="text-[11px] text-[#DCE5E8]/80 m-0 truncate tabular-nums">
                  {preview.track.artist} · {preview.track.label}
                  {preview.track.cat ? ` · ${preview.track.cat}` : ''}
                </p>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-3 flex-1 max-w-[420px]">
              <input
                type="range"
                min={0}
                max={100}
                step={0.5}
                value={Math.min(100, Math.max(0, preview.progress * 100))}
                onChange={(e) => onSeekDock(Number(e.target.value) / 100)}
                aria-label="Seek audio preview"
                className="w-full accent-[#B69A70] cursor-pointer h-1.5"
              />
              <span className="font-mono-code text-[11px] text-[#DCE5E8]/85 tabular-nums whitespace-nowrap shrink-0">
                {formatAudioTime(preview.currentTimeSec)} / {formatAudioTime(preview.durationSec)}
              </span>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={onPrevDock}
                aria-label="Previous preview track"
                className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/20 bg-white/5 hover:border-[#B69A70] text-[#DCE5E8] hover:text-[#F3F0E9] transition-colors cursor-pointer"
              >
                <SkipBack className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onToggleDock}
                aria-label={preview.playing ? 'Pause audio preview' : 'Play audio preview'}
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-lg bg-[#B69A70] hover:bg-[#F3F0E9] text-[#25282B] text-xs font-semibold transition-colors cursor-pointer"
              >
                {preview.playing ? (
                  <>
                    <Pause className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                    <span>Play</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={onNextDock}
                aria-label="Next preview track"
                className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/20 bg-white/5 hover:border-[#B69A70] text-[#DCE5E8] hover:text-[#F3F0E9] transition-colors cursor-pointer"
              >
                <SkipForward className="w-3.5 h-3.5" aria-hidden="true" />
              </button>

              {trackStoreUrl && (
                <a
                  href={trackStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden lg:inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg border border-white/20 bg-white/5 hover:border-[#B69A70] text-xs font-medium text-[#F3F0E9] transition-colors whitespace-nowrap"
                >
                  <span>{trackStoreLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#B69A70]" aria-hidden="true" />
                </a>
              )}

              <button
                type="button"
                onClick={onStopDock}
                aria-label="Close audio player"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/20 bg-white/5 hover:border-white/50 text-[#DCE5E8] hover:text-[#F3F0E9] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          style={{ bottom: dockVisible ? '82px' : '24px' }}
          className="fixed left-1/2 -translate-x-1/2 z-[300] bg-[#25282B] text-[#F3F0E9] border border-[#B69A70]/40 px-5 py-2.5 rounded-md text-xs tracking-[0.04em] shadow-lg max-w-[calc(100vw-32px)] text-center"
        >
          {toastMessage}
        </div>
      )}

      {/* Minimal Cookie Notice */}
      {cookieVisible && (
        <div
          role="dialog"
          aria-label="Cookie notice"
          style={{ bottom: dockVisible ? '66px' : '0px' }}
          className="fixed left-0 right-0 z-[250] bg-[#FAF8F4]/96 backdrop-blur-md border-t border-[#25282B]/15 px-5 sm:px-8 lg:px-12 py-3 shadow-lg"
        >
          <div className="max-w-[1360px] mx-auto flex items-center justify-between gap-4 flex-wrap">
            <p className="text-xs leading-relaxed text-[#4F5459] max-w-[70ch] m-0">
              <strong className="text-[#25282B]">Privacy &amp; cookies.</strong> Essential storage
              keeps your forms and audio player preferences working. Demo submissions are used
              solely to review your music.
            </p>
            <div className="flex items-center gap-2.5 flex-wrap">
              <button
                type="button"
                onClick={() => acceptCookie('all')}
                className="bg-[#25282B] text-[#F3F0E9] text-xs font-medium px-4 py-2 rounded-md hover:bg-[#B69A70] hover:text-[#25282B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Accept
              </button>
              <button
                type="button"
                onClick={() => acceptCookie('essential')}
                className="border border-[#25282B]/25 text-[#25282B] text-xs font-medium px-4 py-2 rounded-md hover:border-[#25282B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Essential only
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

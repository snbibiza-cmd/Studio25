import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, Pause, Play, SkipBack, SkipForward, X } from 'lucide-react';
import { CONFIG, LABELS, RoutePath } from '../data/studioData';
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
  { id: 'news', label: 'Feed', href: '#news' },
  { id: 'sound', label: 'Releases', href: '#/releases' },
  { id: 'artists', label: 'Artists', href: '#artists' },
  { id: 'youtube', label: 'Videos', href: '#youtube' },
  { id: 'labels', label: 'Labels', href: '#/labels' },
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
      for (const item of [
        ...SECTION_NAV,
        { id: 'subscribe', label: 'Subscribe', href: '#subscribe' },
      ]) {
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
      className={`min-h-screen flex flex-col bg-[#ffffff] text-[#060707] ${
        dockVisible ? 'pb-[72px]' : ''
      }`}
    >
      <a
        href="#news"
        onClick={(e) => {
          e.preventDefault();
          scrollToSection('news', '#news');
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[400] bg-[#060707] text-[#ffffff] px-4 py-2 text-xs font-semibold uppercase"
      >
        Skip to releases
      </a>

      {/* Bold Black Wordmark on Pure White Masthead — Dead Oceans Style */}
      <header className="sticky top-0 left-0 right-0 z-[150] bg-[#ffffff] border-b border-[#060707]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-[68px] flex items-center justify-between gap-8">
          {/* Zone 1: Bold Black Display Wordmark */}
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
            className="inline-flex items-center shrink-0 hover:opacity-80 transition-opacity"
            aria-label="Studio25 — Concept | Design | Audio | Release home"
          >
            <BrandLogo variant="light" size="header" />
          </a>

          {/* Zone 2: 5 concise single-line uppercase links */}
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
                  className={`relative py-1.5 font-mono-code text-[12px] font-medium uppercase tracking-[0.12em] whitespace-nowrap shrink-0 transition-colors ${
                    active ? 'text-[#060707]' : 'text-[#063439] hover:text-[#1c7e81]'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 bottom-0 h-[2px] bg-[#060707] transition-transform duration-200 origin-left ${
                      active ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single sharp black uppercase action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('subscribe', '#subscribe')}
              className="hidden md:inline-flex items-center justify-center font-mono-code text-[11px] font-semibold uppercase tracking-[0.14em] px-5 py-2.5 bg-[#060707] text-[#ffffff] hover:bg-[#1c7e81] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Subscribe
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center gap-1.5 border border-[#060707] text-[#060707] font-mono-code text-[11px] font-semibold uppercase px-3 py-2 hover:bg-[#060707] hover:text-[#ffffff] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              <span>{menuOpen ? 'Close' : 'Menu'}</span>
            </button>
          </div>
        </div>

        {/* Teal Scroll Progress Hairline */}
        <div
          aria-hidden="true"
          className="h-[3px] bg-[#1c7e81] transition-transform duration-150 origin-left"
          style={{ transform: `scaleX(${scrollProgress / 100})` }}
        />

        {/* Slide-down Mobile Navigation Drawer */}
        {menuOpen && (
          <div
            id="mobile-nav-drawer"
            className="md:hidden border-t border-[#060707] bg-[#ffffff] px-4 py-4 space-y-1 shadow-xl"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col">
              {SECTION_NAV.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id, item.href);
                  }}
                  className="flex items-center justify-between min-h-[46px] px-2 font-sans font-semibold text-base uppercase tracking-[0.04em] text-[#060707] hover:text-[#1c7e81] border-b border-[#060707]/15 transition-colors"
                >
                  <span>{item.label}</span>
                  <span aria-hidden="true" className="text-[#1c7e81]">
                    →
                  </span>
                </a>
              ))}
            </nav>
            <div className="pt-3 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => scrollToSection('subscribe', '#subscribe')}
                className="w-full min-h-[46px] inline-flex items-center justify-center font-mono-code text-xs font-semibold uppercase tracking-[0.14em] text-[#ffffff] bg-[#060707] hover:bg-[#1c7e81] transition-colors cursor-pointer"
              >
                Subscribe
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('contact', '#/contact')}
                className="w-full min-h-[46px] inline-flex items-center justify-center font-mono-code text-xs font-semibold uppercase tracking-[0.14em] text-[#060707] border border-[#060707] hover:bg-[#e18767] transition-colors cursor-pointer"
              >
                Send Demo / Contact
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main id="main" className="flex-1 bg-[#ffffff]">
        {children}
      </main>

      {/* Dead Oceans Corporate Footer */}
      <footer className="bg-[#060707] text-[#ffffff]">
        {/* Deep Teal Label Group Ribbon */}
        <div className="bg-[#063439] border-t border-[#060707]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-5 flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
            <span className="font-mono-code text-[11px] uppercase tracking-[0.16em] text-[#e18767]">
              Studio 25 Label Group
            </span>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-2">
              {LABELS.map((lab) =>
                lab.url ? (
                  <a
                    key={lab.id}
                    href={lab.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono-code text-[11px] uppercase tracking-[0.12em] text-[#ffffff]/90 hover:text-[#e18767] transition-colors whitespace-nowrap"
                  >
                    {lab.name}
                  </a>
                ) : (
                  <button
                    key={lab.id}
                    type="button"
                    onClick={() => scrollToSection('labels', '#/labels')}
                    className="font-mono-code text-[11px] uppercase tracking-[0.12em] text-[#ffffff]/90 hover:text-[#e18767] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {lab.name}
                  </button>
                )
              )}
            </div>
          </div>
        </div>

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-14 pb-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/15">
            <div className="md:col-span-4">
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center hover:opacity-85 transition-opacity mb-3"
                aria-label="Studio25 top"
              >
                <BrandLogo variant="dark" size="footer" />
              </a>
              <p className="font-mono-code text-[11px] uppercase tracking-[0.14em] text-[#6394d0] mt-1 mb-3">
                Amsterdam · Ibiza · Koh Samui
              </p>
              <p className="text-sm text-[#ffffff]/80 max-w-[34ch] m-0">
                Independent record label family spotlighting electronic releases, artists, and
                videos since 2009.
              </p>
            </div>

            <div className="md:col-span-2">
              <h4 className="font-mono-code text-[11px] uppercase tracking-[0.16em] text-[#e18767] mb-4">
                Site
              </h4>
              <nav className="flex flex-col gap-2.5 text-sm text-[#ffffff]/85" aria-label="Footer navigation">
                <a
                  href="#news"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('news', '#news');
                  }}
                  className="hover:text-[#6394d0] transition-colors"
                >
                  Featured Feed
                </a>
                <a
                  href="#sound"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('sound', '#/releases');
                  }}
                  className="hover:text-[#6394d0] transition-colors"
                >
                  Releases
                </a>
                <a
                  href="#artists"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('artists', '#artists');
                  }}
                  className="hover:text-[#6394d0] transition-colors"
                >
                  Artists
                </a>
                <a
                  href="#youtube"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('youtube', '#youtube');
                  }}
                  className="hover:text-[#6394d0] transition-colors"
                >
                  Videos
                </a>
                <a
                  href="#labels"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('labels', '#/labels');
                  }}
                  className="hover:text-[#6394d0] transition-colors"
                >
                  Labels
                </a>
              </nav>
            </div>

            <div className="md:col-span-3">
              <h4 className="font-mono-code text-[11px] uppercase tracking-[0.16em] text-[#e18767] mb-4">
                Studio &amp; A&amp;R
              </h4>
              <nav className="flex flex-col gap-2.5 text-sm text-[#ffffff]/85" aria-label="Company navigation">
                <a
                  href="#production"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('production', '#/production');
                  }}
                  className="hover:text-[#6394d0] transition-colors"
                >
                  Production &amp; 25% Off
                </a>
                <a
                  href="#press-kit"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('press-kit', '#/about');
                  }}
                  className="hover:text-[#6394d0] transition-colors"
                >
                  Press Kit &amp; Logos
                </a>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('contact', '#/demos');
                  }}
                  className="hover:text-[#6394d0] transition-colors"
                >
                  Send Demo / Work With Us
                </a>
                <a
                  href="#/shop"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('#/shop');
                  }}
                  className="hover:text-[#6394d0] transition-colors"
                >
                  Full Catalogue &amp; Store
                </a>
                <a
                  href="#/releases"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('#/releases');
                  }}
                  className="hover:text-[#6394d0] transition-colors"
                >
                  Catalogue Table View
                </a>
              </nav>
            </div>

            <div className="md:col-span-3">
              <h4 className="font-mono-code text-[11px] uppercase tracking-[0.16em] text-[#e18767] mb-4">
                Listen &amp; Follow
              </h4>
              <div className="flex flex-col gap-2.5 text-sm text-[#ffffff]/85">
                <a
                  href={CONFIG.beatportLabel}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#6394d0] transition-colors"
                >
                  <span>Beatport · TWNTY5</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#1c7e81]" />
                </a>
                <a
                  href={CONFIG.beatportFunkyGorilla}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#6394d0] transition-colors"
                >
                  <span>Beatport · Funky Gorilla</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#1c7e81]" />
                </a>
                <a
                  href={CONFIG.spotifyArtist}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#6394d0] transition-colors"
                >
                  <span>Spotify · Just Dennis</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#1c7e81]" />
                </a>
                <a
                  href={CONFIG.youtubeChannel}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#6394d0] transition-colors"
                >
                  <span>YouTube · @Studio25music</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#1c7e81]" />
                </a>
                {CONFIG.emails.general && (
                  <a
                    href={`mailto:${CONFIG.emails.general}`}
                    className="font-mono-code text-xs text-[#e18767] hover:text-[#ffffff] transition-colors pt-2"
                  >
                    {CONFIG.emails.general}
                  </a>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pt-6 font-mono-code text-[11px] uppercase tracking-[0.08em] text-[#ffffff]/65">
            <span>© 2026 Studio 25. All Rights Reserved.</span>
            <div className="flex items-center gap-5 flex-wrap">
              <a
                href="#/contact?legal=privacy"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#/contact?legal=privacy');
                }}
                className="hover:text-[#ffffff] transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#/contact?legal=terms"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#/contact?legal=terms');
                }}
                className="hover:text-[#ffffff] transition-colors"
              >
                Terms
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('contact', '#/contact');
                }}
                className="hover:text-[#ffffff] transition-colors"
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
          className="fixed bottom-0 inset-x-0 z-[260] border-t-2 border-[#e18767] bg-[#060707] text-[#ffffff]"
        >
          <div className="h-[3px] w-full bg-[#063439]">
            <div
              className="h-full bg-[#e18767] transition-[width] duration-150"
              style={{ width: `${Math.min(100, Math.max(0, preview.progress * 100)).toFixed(2)}%` }}
            />
          </div>

          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-2.5 flex items-center justify-between gap-3 sm:gap-5">
            <div className="flex items-center gap-3 min-w-0 flex-1 max-w-[320px]">
              <div className="w-10 h-10 overflow-hidden border border-white/25 bg-[#063439] shrink-0">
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
                <p className="text-xs sm:text-sm font-bold uppercase tracking-[-0.01em] text-[#ffffff] m-0 truncate">
                  {preview.track.title}
                </p>
                <p className="font-mono-code text-[10.5px] text-[#6394d0] m-0 truncate tabular-nums">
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
                className="w-full accent-[#e18767] cursor-pointer h-1.5"
              />
              <span className="font-mono-code text-[11px] text-[#ffffff]/85 tabular-nums whitespace-nowrap shrink-0">
                {formatAudioTime(preview.currentTimeSec)} / {formatAudioTime(preview.durationSec)}
              </span>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={onPrevDock}
                aria-label="Previous preview track"
                className="hidden sm:inline-flex items-center justify-center w-9 h-9 border border-white/25 hover:border-[#6394d0] text-[#ffffff] transition-colors cursor-pointer"
              >
                <SkipBack className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onToggleDock}
                aria-label={preview.playing ? 'Pause audio preview' : 'Play audio preview'}
                className="inline-flex items-center gap-1.5 min-h-[36px] px-4 py-1.5 bg-[#e18767] hover:bg-[#1c7e81] text-[#060707] hover:text-[#ffffff] font-mono-code text-[11px] font-semibold uppercase transition-colors cursor-pointer"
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
                className="hidden sm:inline-flex items-center justify-center w-9 h-9 border border-white/25 hover:border-[#6394d0] text-[#ffffff] transition-colors cursor-pointer"
              >
                <SkipForward className="w-3.5 h-3.5" aria-hidden="true" />
              </button>

              {trackStoreUrl && (
                <a
                  href={trackStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden lg:inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 border border-white/25 hover:border-[#e18767] font-mono-code text-[11px] uppercase text-[#ffffff] transition-colors whitespace-nowrap"
                >
                  <span>{trackStoreLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#e18767]" aria-hidden="true" />
                </a>
              )}

              <button
                type="button"
                onClick={onStopDock}
                aria-label="Close audio player"
                className="inline-flex items-center justify-center w-9 h-9 border border-white/25 hover:border-white text-[#ffffff] transition-colors cursor-pointer"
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
          className="fixed left-1/2 -translate-x-1/2 z-[300] bg-[#060707] text-[#ffffff] border-2 border-[#e18767] px-5 py-2.5 font-mono-code text-xs uppercase tracking-[0.06em] max-w-[calc(100vw-32px)] text-center"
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
          className="fixed left-0 right-0 z-[250] bg-[#ffffff] border-t-2 border-[#060707] px-4 sm:px-6 lg:px-10 py-3 shadow-lg"
        >
          <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-4 flex-wrap">
            <p className="text-xs leading-relaxed text-[#060707] max-w-[70ch] m-0">
              <strong>Privacy &amp; cookies.</strong> Essential storage keeps your forms and audio
              player working.
            </p>
            <div className="flex items-center gap-2.5 flex-wrap">
              <button
                type="button"
                onClick={() => acceptCookie('all')}
                className="bg-[#060707] text-[#ffffff] font-mono-code text-[11px] uppercase px-4 py-2 hover:bg-[#1c7e81] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Accept
              </button>
              <button
                type="button"
                onClick={() => acceptCookie('essential')}
                className="border border-[#060707] text-[#060707] font-mono-code text-[11px] uppercase px-4 py-2 hover:bg-[#e18767] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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

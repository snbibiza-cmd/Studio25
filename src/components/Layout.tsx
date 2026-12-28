import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, Pause, Play, SkipBack, SkipForward, X } from 'lucide-react';
import { CONFIG, LABELS, RoutePath } from '../data/studioData';
import { PreviewState, formatAudioTime } from '../lib/audioPreview';
import { ReleaseCoverSVG } from './Artwork';
import { BrandLogo } from './BrandLogo';

interface LayoutProps {
  currentPath: RoutePath;
  onNavigate: (to: string) => void;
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
  { id: 'music', label: 'Music', href: '/music' },
  { id: 'shop', label: 'Shop', href: '/music#shop' },
  { id: 'artists', label: 'Artists', href: '/music#artists' },
  { id: 'labels', label: 'Labels', href: '/music#labels' },
  { id: 'services', label: 'Services', href: '/services' },
  { id: 'work-with-us', label: 'Work With Us', href: '/work-with-us' },
  { id: 'contact', label: 'Contact', href: '/contact' },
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
    onNavigate(`/?section=${encodeURIComponent(sectionId)}`);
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
        dockVisible ? 'pb-[78px]' : ''
      }`}
    >
      <a
        href="#curated-music"
        onClick={(e) => {
          e.preventDefault();
          scrollToSection('curated-music', '#curated-music');
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[400] rounded-lg bg-[#25282B] text-[#F3F0E9] px-4 py-2 text-xs font-semibold uppercase"
      >
        Skip to releases
      </a>

      {/* Original Warm Ivory Masthead */}
      <header className="sticky top-0 left-0 right-0 z-[150] bg-[#F3F0E9]/95 backdrop-blur-md border-b border-[#25282B]/12">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-[72px] flex items-center justify-between gap-8">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              setMenuOpen(false);
              if (currentPath !== '/') {
                onNavigate('/');
              } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="inline-flex items-center shrink-0 hover:opacity-80 transition-opacity"
            aria-label="STUDIO25 — Independent Music home"
          >
            <BrandLogo variant="light" size="header" />
          </a>

          <nav className="hidden md:flex items-center gap-5 lg:gap-7" aria-label="Primary">
            {SECTION_NAV.map((item) => {
              const active =
                currentPath === '/contact'
                  ? item.id === 'contact'
                  : (item.id === 'services' && currentPath === '/services') ||
                    (item.id === 'music' && currentPath === '/music' && activeSection !== 'shop') ||
                    (item.id === 'shop' &&
                      (currentPath === '/shop' ||
                        (currentPath === '/music' && activeSection === 'shop'))) ||
                    (item.id === 'work-with-us' && currentPath === '/work-with-us') ||
                    (currentPath === '/' && activeSection === item.id);
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    setMenuOpen(false);
                    onNavigate(item.href);
                  }}
                  aria-current={active ? 'location' : undefined}
                  className={`relative py-1.5 font-mono-code text-[12px] font-medium uppercase tracking-[0.12em] whitespace-nowrap shrink-0 transition-colors ${
                    active ? 'text-[#25282B]' : 'text-[#25282B]/70 hover:text-[#B69A70]'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 bottom-0 h-[2px] rounded-full bg-[#B69A70] transition-transform duration-200 origin-left ${
                      active ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0 md:hidden">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center gap-1.5 rounded-lg border border-[#25282B]/25 text-[#25282B] font-mono-code text-[11px] font-semibold uppercase px-3 py-2 hover:bg-[#25282B] hover:text-[#F3F0E9] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              <span>{menuOpen ? 'Close' : 'Menu'}</span>
            </button>
          </div>
        </div>

        {/* Champagne Scroll Progress Hairline */}
        <div
          aria-hidden="true"
          className="h-[2px] bg-[#B69A70] transition-transform duration-150 origin-left"
          style={{ transform: `scaleX(${scrollProgress / 100})` }}
        />

        {/* Slide-down Mobile Navigation Drawer */}
        {menuOpen && (
          <div
            id="mobile-nav-drawer"
            className="md:hidden border-t border-[#25282B]/12 bg-[#F3F0E9] px-4 py-4 space-y-1 shadow-xl"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col">
              {SECTION_NAV.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    setMenuOpen(false);
                    onNavigate(item.href);
                  }}
                  className="flex items-center justify-between min-h-[46px] px-2 font-sans font-semibold text-base uppercase tracking-[0.04em] text-[#25282B] hover:text-[#B69A70] border-b border-[#25282B]/10 transition-colors"
                >
                  <span>{item.label}</span>
                  <span aria-hidden="true" className="text-[#B69A70]">
                    →
                  </span>
                </a>
              ))}
            </nav>
            <div className="pt-3 flex flex-col gap-2">
              <a
                href="/work-with-us"
                onClick={(e) => {
                  e.preventDefault();
                  setMenuOpen(false);
                  onNavigate('/work-with-us');
                }}
                className="w-full min-h-[46px] rounded-lg inline-flex items-center justify-center font-mono-code text-xs font-semibold uppercase tracking-[0.14em] text-[#F3F0E9] bg-[#25282B] hover:bg-[#B69A70] hover:text-[#25282B] transition-colors cursor-pointer"
              >
                Work With Us
              </a>
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  setMenuOpen(false);
                  onNavigate('/contact');
                }}
                className="w-full min-h-[46px] rounded-lg inline-flex items-center justify-center font-mono-code text-xs font-semibold uppercase tracking-[0.14em] text-[#25282B] border border-[#25282B]/25 hover:border-[#25282B] transition-colors cursor-pointer"
              >
                Contact
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main id="main" className="flex-1 bg-[#F3F0E9]">
        {children}
      </main>

      {/* Warm Charcoal Footer */}
      <footer className="bg-[#25282B] text-[#F3F0E9]">
        {/* Label Group Ribbon */}
        <div className="bg-[#1D2022] border-t border-[#F3F0E9]/10">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-5 flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
            <span className="font-mono-code text-[11px] uppercase tracking-[0.16em] text-[#B69A70]">
              STUDIO25 Label Group
            </span>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-2">
              {LABELS.filter((lab) => lab.id !== 'peppermint' && lab.id !== 'relex').map((lab) =>
                lab.url ? (
                  <a
                    key={lab.id}
                    href={lab.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono-code text-[11px] uppercase tracking-[0.12em] text-[#F3F0E9]/85 hover:text-[#B69A70] transition-colors whitespace-nowrap"
                  >
                    {lab.name}
                  </a>
                ) : (
                  <button
                    key={lab.id}
                    type="button"
                    onClick={() => scrollToSection('labels', '/labels')}
                    className="font-mono-code text-[11px] uppercase tracking-[0.12em] text-[#F3F0E9]/85 hover:text-[#B69A70] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {lab.name}
                  </button>
                )
              )}
            </div>
          </div>
        </div>

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-14 pb-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#F3F0E9]/12">
            <div className="md:col-span-6">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/');
                }}
                className="inline-flex items-center hover:opacity-85 transition-opacity mb-3"
                aria-label="STUDIO25 home"
              >
                <BrandLogo variant="dark" size="footer" />
              </a>
              <p className="text-sm font-medium text-[#F3F0E9] m-0">
                STUDIO25 — Independent Music &amp; Creative Entertainment Company
              </p>
              <p className="font-mono-code text-[11px] uppercase tracking-[0.14em] text-[#DCE5E8] mt-2 mb-3">
                Amsterdam · Ibiza · Worldwide
              </p>
              <p className="text-sm text-[#F3F0E9]/70 max-w-[46ch] m-0">
                Labels: TWNTY5 · Funky Gorilla · Peppermint Clubbing · B8
              </p>
            </div>

            <div className="md:col-span-3">
              <h4 className="font-mono-code text-[11px] uppercase tracking-[0.16em] text-[#B69A70] mb-4">
                Navigate
              </h4>
              <nav
                className="flex flex-col gap-2.5 text-sm text-[#F3F0E9]/82"
                aria-label="Footer navigation"
              >
                <a
                  href="/music"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/music');
                  }}
                  className="hover:text-[#B69A70] transition-colors"
                >
                  Music
                </a>
                <a
                  href="/services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/services');
                  }}
                  className="hover:text-[#B69A70] transition-colors"
                >
                  Services
                </a>
                <a
                  href="/work-with-us"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/work-with-us');
                  }}
                  className="hover:text-[#B69A70] transition-colors"
                >
                  Work With Us
                </a>
                <a
                  href="/work-with-us#press-kit"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/work-with-us#press-kit');
                  }}
                  className="hover:text-[#B69A70] transition-colors"
                >
                  Press Kit
                </a>
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contact');
                  }}
                  className="hover:text-[#B69A70] transition-colors"
                >
                  Contact
                </a>
              </nav>
            </div>

            <div className="md:col-span-3">
              <h4 className="font-mono-code text-[11px] uppercase tracking-[0.16em] text-[#B69A70] mb-4">
                Connect
              </h4>
              <div className="flex flex-col gap-2.5 text-sm text-[#F3F0E9]/82">
                <a
                  href={`mailto:${CONFIG.emails.general}`}
                  className="font-mono-code text-xs text-[#B69A70] hover:text-[#F3F0E9] transition-colors break-all"
                >
                  {CONFIG.emails.general}
                </a>
                <a
                  href={CONFIG.youtubeChannel}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#B69A70] transition-colors"
                >
                  <span>@Studio25music</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#B69A70]" />
                </a>
                <a
                  href={CONFIG.spotifyArtist}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#B69A70] transition-colors"
                >
                  <span>Spotify</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#B69A70]" />
                </a>
                <a
                  href={CONFIG.beatportLabel}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#B69A70] transition-colors"
                >
                  <span>Beatport</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#B69A70]" />
                </a>
                <a
                  href={CONFIG.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#B69A70] transition-colors"
                >
                  <span>Instagram</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#B69A70]" />
                </a>
                <a
                  href={CONFIG.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#B69A70] transition-colors"
                >
                  <span>TikTok</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#B69A70]" />
                </a>
                <a
                  href={CONFIG.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#B69A70] transition-colors"
                >
                  <span>Facebook</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#B69A70]" />
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-start gap-x-6 gap-y-3 pt-6 font-mono-code text-[11px] uppercase tracking-[0.08em] text-[#F3F0E9]/60">
            <span>© 2026 Studio25.</span>
            <div className="flex items-center gap-5 flex-wrap">
              <a
                href="/contact?legal=privacy"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/contact?legal=privacy');
                }}
                className="hover:text-[#F3F0E9] transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="/contact?legal=terms"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/contact?legal=terms');
                }}
                className="hover:text-[#F3F0E9] transition-colors"
              >
                Terms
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
          className="fixed bottom-0 inset-x-0 z-[260] border-t border-[#B69A70]/40 bg-[#25282B]/97 backdrop-blur-md text-[#F3F0E9] shadow-[0_-8px_28px_rgba(0,0,0,0.22)]"
        >
          <div className="h-[3px] w-full bg-[#F3F0E9]/15">
            <div
              className="h-full bg-[#B69A70] transition-[width] duration-150"
              style={{ width: `${Math.min(100, Math.max(0, preview.progress * 100)).toFixed(2)}%` }}
            />
          </div>

          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-2.5 flex items-center justify-start gap-3 sm:gap-5">
            <div className="flex items-center gap-3 min-w-0 flex-1 max-w-[300px]">
              <div className="w-10 h-10 rounded-lg overflow-hidden border border-[#F3F0E9]/20 bg-[#1D2022] shrink-0">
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
                <p className="text-xs sm:text-sm font-semibold tracking-[-0.01em] text-[#F3F0E9] m-0 truncate">
                  {preview.track.title}
                </p>
                <p className="font-mono-code text-[10.5px] text-[#DCE5E8] m-0 truncate tabular-nums">
                  {preview.track.artist} · {preview.track.label}
                  {preview.track.cat ? ` · ${preview.track.cat}` : ''}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={onPrevDock}
                aria-label="Previous preview track"
                className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#F3F0E9]/20 hover:border-[#B69A70] text-[#F3F0E9] transition-colors cursor-pointer"
              >
                <SkipBack className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onToggleDock}
                aria-label={preview.playing ? 'Pause audio preview' : 'Play audio preview'}
                className="inline-flex items-center gap-1.5 min-h-[36px] px-4 py-1.5 rounded-lg bg-[#B69A70] hover:bg-[#F3F0E9] text-[#25282B] font-mono-code text-[11px] font-semibold uppercase transition-colors cursor-pointer"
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
                className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#F3F0E9]/20 hover:border-[#B69A70] text-[#F3F0E9] transition-colors cursor-pointer"
              >
                <SkipForward className="w-3.5 h-3.5" aria-hidden="true" />
              </button>

              {trackStoreUrl && (
                <a
                  href={trackStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden lg:inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-lg border border-[#F3F0E9]/20 hover:border-[#B69A70] font-mono-code text-[11px] uppercase text-[#F3F0E9] transition-colors whitespace-nowrap"
                >
                  <span>{trackStoreLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#B69A70]" aria-hidden="true" />
                </a>
              )}

              <button
                type="button"
                onClick={onStopDock}
                aria-label="Close audio player"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#F3F0E9]/20 hover:border-[#F3F0E9] text-[#F3F0E9] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="hidden md:flex items-center gap-3 flex-1 max-w-[380px]">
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
              <span className="font-mono-code text-[11px] text-[#F3F0E9]/80 tabular-nums whitespace-nowrap shrink-0">
                {formatAudioTime(preview.currentTimeSec)} / {formatAudioTime(preview.durationSec)}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          style={{ bottom: dockVisible ? '86px' : '24px' }}
          className="fixed left-1/2 -translate-x-1/2 z-[300] rounded-xl bg-[#25282B] text-[#F3F0E9] border border-[#B69A70]/60 px-5 py-3 shadow-xl font-mono-code text-xs uppercase tracking-[0.06em] max-w-[calc(100vw-32px)] text-center"
        >
          {toastMessage}
        </div>
      )}

      {/* Minimal Cookie Notice */}
      {cookieVisible && (
        <div
          role="dialog"
          aria-label="Cookie notice"
          style={dockVisible ? { bottom: '78px' } : undefined}
          className={`fixed left-0 right-0 z-[250] bg-[#FFFFFF] border-t border-[#25282B]/15 px-4 sm:px-6 lg:px-10 py-3.5 sm:pr-[220px] shadow-lg ${
            dockVisible ? '' : 'bottom-[68px] sm:bottom-0'
          }`}
        >
          <div className="max-w-[1440px] mx-auto flex items-center justify-start gap-x-6 gap-y-3 flex-wrap">
            <p className="text-xs leading-relaxed text-[#25282B] max-w-[60ch] m-0">
              <strong>Privacy &amp; cookies.</strong> Essential storage keeps your forms and audio
              player working.
            </p>
            <div className="flex items-center gap-2.5 flex-wrap">
              <button
                type="button"
                onClick={() => acceptCookie('all')}
                className="rounded-lg bg-[#25282B] text-[#F3F0E9] font-mono-code text-[11px] uppercase px-4 py-2 hover:bg-[#B69A70] hover:text-[#25282B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Accept
              </button>
              <button
                type="button"
                onClick={() => acceptCookie('essential')}
                className="rounded-lg border border-[#25282B]/25 text-[#25282B] font-mono-code text-[11px] uppercase px-4 py-2 hover:border-[#25282B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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

import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, FileArchive, Layers, X } from 'lucide-react';
import { CONFIG, LABELS, WHY_STUDIO_25 } from '../data/studioData';
import { downloadPressPackZip, downloadVectorLogosZip } from '../lib/pressKitZip';
import { BrandLogo } from './BrandLogo';

interface PressKitSectionProps {
  onToast: (msg: string) => void;
}

const SHORT_BIO = `With over 25 years of music spanning Amsterdam, Ibiza and beyond, STUDIO25 is an independent music company connecting artists, producers, labels, and venues worldwide. Operating five imprints—TWNTY5 Records, Funky Gorilla Records, RE-LEX Records, Peppermint Clubbing Records, and B8 Records—STUDIO25 bridges House, Deep House, Tech House, and Dance-Pop.`;

const FULL_BIO = `Over 25 years of music, from Amsterdam, through Ibiza, to beyond, STUDIO25 channels decades of studio and dancefloor experience into new artists and new records. Operating across Artists, Business, Media, and Events, STUDIO25 provides producers with a cohesive pathway from initial concept to worldwide release.

Across its five independent imprints—TWNTY5 Records, Funky Gorilla Records, RE-LEX Records, Peppermint Clubbing Records, and B8 Records—the company releases House, Progressive House, Tech House, Afro House, Nu Disco, and Trance.

With roster artists including Just Dennis, Oliver Drift, Brendan Kinsella, Dan Z, Axel Doorman, Pete Rose, ST☰VE LOWE, and Chris Peter's, STUDIO25 combines precision studio engineering, visual direction, and global release administration.`;

const RELEASE_ART_FILES = [
  {
    filename: 'What-Does-Christmas-Mean-To-You.jpg',
    url: '/STUDIO25-ARTWORK/TWNTY5/What-Does-Christmas-Mean-To-You.jpg',
    title: 'What Does Christmas Mean To You',
    artist: 'Brendan & Dennis · TWNTY5 Records',
  },
  {
    filename: 'Regenerate.jpg',
    url: '/STUDIO25-ARTWORK/TWNTY5/Regenerate.jpg',
    title: 'Regenerate',
    artist: 'Just Dennis, Brendan Kinsella · TWNTY5 Records',
  },
];

export const PressKitSection: React.FC<PressKitSectionProps> = ({ onToast }) => {
  const [bioTab, setBioTab] = useState<'short' | 'full'>('short');
  const [bioCopied, setBioCopied] = useState(false);
  const [busyPack, setBusyPack] = useState<'press' | 'logos' | null>(null);
  const [donePack, setDonePack] = useState<'press' | 'logos' | null>(null);
  const [lightbox, setLightbox] = useState<{ src: string; title: string; subtitle: string } | null>(
    null
  );

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  const activeBio = bioTab === 'short' ? SHORT_BIO : FULL_BIO;
  const wordCount = activeBio.trim().split(/\s+/).length;

  const copyBio = async () => {
    try {
      await navigator.clipboard.writeText(activeBio);
      setBioCopied(true);
      onToast(`${bioTab === 'short' ? 'Short' : 'Full'} press biography copied`);
      window.setTimeout(() => setBioCopied(false), 2400);
    } catch {
      onToast('Clipboard unavailable — please select text manually');
    }
  };

  const handleDownloadPressPack = async () => {
    setBusyPack('press');
    try {
      await downloadPressPackZip(SHORT_BIO, FULL_BIO, RELEASE_ART_FILES);
      setDonePack('press');
      onToast('Studio25_Press_Kit.zip downloaded');
      window.setTimeout(() => setDonePack(null), 2600);
    } finally {
      setBusyPack(null);
    }
  };

  const handleDownloadLogos = async () => {
    setBusyPack('logos');
    try {
      await downloadVectorLogosZip();
      setDonePack('logos');
      onToast('Studio25_Vector_Logos.zip downloaded');
      window.setTimeout(() => setDonePack(null), 2600);
    } finally {
      setBusyPack(null);
    }
  };

  return (
    <section
      id="press-kit"
      aria-labelledby="press-kit-heading"
      className="py-16 sm:py-24 bg-[#F3F0E9] text-[#25282B] border-t border-[#25282B]/12"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-9">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#B69A70] m-0">
              Label Toolkit &amp; Press Kit
            </p>
            <h2
              id="press-kit-heading"
              className="font-serif-disp font-semibold text-[clamp(2.1rem,4vw,3.3rem)] leading-[1.04] tracking-[-0.015em] text-[#25282B] mt-2 mb-2"
            >
              Press Bios &amp; Brand Assets
            </h2>
            <p className="text-[15.5px] leading-relaxed text-[#25282B]/78 m-0">
              Everything promoters, media desks, venues, and collaborators need — ready to copy or
              package in one click.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={CONFIG.beatportLabel}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-lg border border-[#25282B]/15 bg-[#FFFFFF] hover:border-[#B69A70] text-xs font-semibold text-[#25282B] transition-colors whitespace-nowrap"
            >
              <span>TWNTY5 Beatport #25645</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#B69A70]" aria-hidden="true" />
            </a>
            <a
              href={CONFIG.spotifyArtist}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-lg border border-[#25282B]/15 bg-[#FFFFFF] hover:border-[#B69A70] text-xs font-semibold text-[#25282B] transition-colors whitespace-nowrap"
            >
              <span>Just Dennis · Spotify</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#B69A70]" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Bio Switcher Card */}
        <div className="rounded-2xl border border-[#25282B]/12 bg-[#FFFFFF] p-6 sm:p-8 shadow-[0_6px_22px_rgba(37,40,43,0.04)]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#25282B]/10">
            <div
              role="tablist"
              aria-label="Select biography length"
              className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#F3F0E9] border border-[#25282B]/10 self-start sm:self-auto"
            >
              <button
                role="tab"
                type="button"
                aria-selected={bioTab === 'short'}
                onClick={() => {
                  setBioTab('short');
                  setBioCopied(false);
                }}
                className={`min-h-[38px] px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  bioTab === 'short'
                    ? 'bg-[#25282B] text-[#F3F0E9]'
                    : 'text-[#25282B]/75 hover:text-[#25282B]'
                }`}
              >
                Short Bio (50 Words · Flyers)
              </button>
              <button
                role="tab"
                type="button"
                aria-selected={bioTab === 'full'}
                onClick={() => {
                  setBioTab('full');
                  setBioCopied(false);
                }}
                className={`min-h-[38px] px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  bioTab === 'full'
                    ? 'bg-[#25282B] text-[#F3F0E9]'
                    : 'text-[#25282B]/75 hover:text-[#25282B]'
                }`}
              >
                Full Bio (Press &amp; Features)
              </button>
            </div>

            <button
              type="button"
              onClick={copyBio}
              className="inline-flex items-center justify-center gap-2 min-h-[40px] px-5 py-2 rounded-lg bg-[#25282B] hover:bg-[#B69A70] text-[#F3F0E9] hover:text-[#25282B] text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
            >
              {bioCopied ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>Copy Text</span>
                </>
              )}
            </button>
          </div>

          <div className="mt-5 rounded-xl border border-[#25282B]/10 bg-[#F3F0E9]/60 p-5 sm:p-6">
            <div className="space-y-4 text-sm sm:text-[15.5px] text-[#25282B] leading-[1.75]">
              {activeBio.split('\n\n').map((para, idx) => (
                <p key={idx} className="m-0">
                  {para}
                </p>
              ))}
            </div>
            <div className="mt-5 pt-3.5 border-t border-[#25282B]/10 text-xs text-[#25282B]/65 flex flex-wrap items-center justify-between gap-2 tabular-nums">
              <span>
                {bioTab === 'short'
                  ? 'Formatted for event listings, ticketing headers & flyer notes'
                  : 'Formatted for press releases, label features & A&R introductions'}
              </span>
              <span className="font-mono-code font-medium text-[#B69A70]">{wordCount} words</span>
            </div>
          </div>
        </div>

        {/* Why STUDIO25 Quick Roster Strip */}
        <div className="mt-6 rounded-2xl border border-[#25282B]/12 bg-[#FFFFFF] p-6 shadow-[0_6px_22px_rgba(37,40,43,0.04)]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#25282B]/10">
            <h3 className="font-serif-disp font-semibold text-2xl text-[#25282B] m-0">
              STUDIO25 Pillars &amp; Label Roster
            </h3>
            <span className="text-xs text-[#25282B]/65">
              {LABELS.length} active imprints · Established 2008
            </span>
          </div>
          <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 list-none p-0 m-0">
            {WHY_STUDIO_25.map((point, idx) => (
              <li
                key={point}
                className="rounded-xl border border-[#25282B]/10 bg-[#F3F0E9]/65 px-4 py-3 flex items-baseline gap-2.5"
              >
                <span className="font-mono-code text-xs font-medium text-[#B69A70] tabular-nums shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="text-xs sm:text-sm font-medium text-[#25282B]">{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Instant Browser ZIP Packager Vault */}
        <div id="vault" className="mt-10 pt-8 border-t border-[#25282B]/12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#B69A70] m-0">
                Instant Promoter &amp; Media Asset Vault
              </p>
              <h3 className="font-serif-disp font-semibold text-2xl sm:text-3xl text-[#25282B] mt-1 mb-0">
                Vector Wordmarks &amp; Release Artwork ZIPs
              </h3>
            </div>
            <span className="text-xs text-[#25282B]/65">
              Direct browser packaging · Ready for flyers, DSPs &amp; press
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Release Artwork & Press Brief ZIP */}
            <div className="rounded-2xl border border-[#25282B]/12 bg-[#FFFFFF] p-6 flex flex-col justify-between gap-5 shadow-[0_6px_22px_rgba(37,40,43,0.04)]">
              <div>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[#25282B]/10 bg-[#F3F0E9] text-[#B69A70]">
                    <FileArchive className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-medium text-[#25282B]/65 tabular-nums">
                    Press Bio + Cover JPGs
                  </span>
                </div>
                <h4 className="font-serif-disp font-semibold text-xl text-[#25282B] m-0">
                  Press Kit &amp; Release Art ZIP
                </h4>
                <p className="text-xs leading-relaxed text-[#25282B]/75 mt-2 mb-4">
                  Includes formatted Short &amp; Full STUDIO25 biographies plus approved TWNTY5
                  Records release cover artwork ready for press desks. Click a cover to inspect.
                </p>

                <div className="grid grid-cols-2 gap-3">
                  {RELEASE_ART_FILES.map((cover) => (
                    <button
                      key={cover.filename}
                      type="button"
                      onClick={() =>
                        setLightbox({
                          src: cover.url,
                          title: cover.title,
                          subtitle: `${cover.artist} · Included in Studio25_Press_Kit.zip`,
                        })
                      }
                      aria-label={`Inspect cover for ${cover.title}`}
                      className="group flex items-center gap-3 p-2 rounded-xl border border-[#25282B]/10 bg-[#F3F0E9]/65 hover:border-[#B69A70] text-left transition-colors cursor-pointer"
                    >
                      <div className="w-12 h-12 rounded-lg overflow-hidden border border-[#25282B]/10 shrink-0 bg-[#25282B]">
                        <img
                          src={cover.url}
                          alt={cover.title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
                        />
                      </div>
                      <span className="text-xs font-medium text-[#25282B] truncate">
                        {cover.title}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={handleDownloadPressPack}
                disabled={busyPack === 'press'}
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#25282B] hover:bg-[#B69A70] text-[#F3F0E9] hover:text-[#25282B] disabled:opacity-60 text-xs font-semibold transition-colors cursor-pointer"
              >
                {donePack === 'press' ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Press Kit ZIP Downloaded</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {busyPack === 'press'
                        ? 'Packaging ZIP...'
                        : 'Download Press Kit & Art ZIP'}
                    </span>
                  </>
                )}
              </button>
            </div>

            {/* Vector Logos ZIP */}
            <div className="rounded-2xl border border-[#25282B]/12 bg-[#FFFFFF] p-6 flex flex-col justify-between gap-5 shadow-[0_6px_22px_rgba(37,40,43,0.04)]">
              <div>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[#25282B]/10 bg-[#F3F0E9] text-[#B69A70]">
                    <Layers className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-medium text-[#25282B]/65">
                    Ivory &amp; Charcoal SVG + PNG
                  </span>
                </div>
                <h4 className="font-serif-disp font-semibold text-xl text-[#25282B] m-0">
                  Vector Wordmarks ZIP
                </h4>
                <p className="text-xs leading-relaxed text-[#25282B]/75 mt-2 mb-4">
                  Scalable SVG wordmarks and high-resolution transparent PNG files for both STUDIO25
                  and TWNTY5 Records in light ivory and deep charcoal finishes.
                </p>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-[#25282B]/15 bg-[#25282B] p-3 flex items-center justify-center h-16">
                    <BrandLogo variant="dark" size="header" />
                  </div>
                  <div className="rounded-xl border border-[#25282B]/12 bg-[#F3F0E9] p-3 flex items-center justify-center h-16">
                    <BrandLogo variant="light" size="header" />
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleDownloadLogos}
                disabled={busyPack === 'logos'}
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#B69A70] hover:bg-[#25282B] text-[#25282B] hover:text-[#F3F0E9] disabled:opacity-60 text-xs font-semibold transition-colors cursor-pointer"
              >
                {donePack === 'logos' ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Vector Logos ZIP Downloaded</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {busyPack === 'logos'
                        ? 'Generating Logos...'
                        : 'Download Vector Logos ZIP'}
                    </span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Inspect Lightbox */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="epk-lightbox-title"
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-[320] flex items-center justify-center p-4 sm:p-6 bg-[#25282B]/85 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl overflow-hidden bg-[#FFFFFF] border border-[#25282B]/15 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-[#25282B]/10">
              <div>
                <h4
                  id="epk-lightbox-title"
                  className="font-serif-disp font-semibold text-lg text-[#25282B] m-0"
                >
                  {lightbox.title}
                </h4>
                <p className="text-xs text-[#25282B]/65 m-0 mt-0.5">{lightbox.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close artwork preview"
                className="w-9 h-9 rounded-lg border border-[#25282B]/15 flex items-center justify-center text-[#25282B] hover:bg-[#25282B] hover:text-[#F3F0E9] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="aspect-square bg-[#25282B]">
              <img src={lightbox.src} alt={lightbox.title} className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

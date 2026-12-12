import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  FileArchive,
  Pause,
  Play,
  Search,
  X,
  Youtube,
} from 'lucide-react';
import {
  B8_RELEASES,
  COMPANY_DIVISIONS,
  CONFIG,
  FUNKY_GORILLA_RELEASES,
  JUST_DENNIS_SPOTIFY_TRACKS,
  LABEL_CATALOG_RELEASES,
  LABELS,
  PEPPERMINT_RELEASES,
  PIPELINE,
  PRODUCTION_PROCESS,
  RELEX_RELEASES,
  RELEASES,
  SERVICE_DIVISIONS,
  STUDIO_STORY,
  formatDate,
  shortDate,
} from '../data/studioData';
import { PreviewState } from '../lib/audioPreview';
import { LabelMarkSVG, ReleaseCoverSVG } from '../components/Artwork';
import { STUDIO_ARTISTS } from '../data/artistsData';
import { ArtistsSection } from '../components/ArtistsSection';
import { BookingDeskSection } from '../components/BookingDeskSection';
import { OfferCalculator } from '../components/OfferCalculator';
import { PressKitSection } from '../components/PressKitSection';
import { ReleaseCard } from '../components/ReleaseCard';
import { YouTubeSection } from '../components/YouTubeSection';

interface HomePageProps {
  onNavigate: (hash: string) => void;
  preview: PreviewState;
  onTogglePlay: (id: string) => void;
  onToast: (msg: string) => void;
  onCopyOffer: (code: string) => void;
  copiedOfferCode: string;
}

type ReleaseTab =
  | 'all'
  | 'twnty5'
  | 'funky-gorilla'
  | 'relex'
  | 'peppermint'
  | 'b8'
  | 'spotify'
  | 'upcoming';

type ChartSource = 'spotify' | 'beatport';

const PAGE_SIZE_INITIAL = 12;
const PAGE_SIZE_STEP = 24;

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  preview,
  onTogglePlay,
  onToast,
  onCopyOffer,
  copiedOfferCode,
}) => {
  const heroFeatured = useMemo(() => RELEASES.filter((r) => !r.soon).slice(0, 4), []);
  const [heroIndex, setHeroIndex] = useState(0);
  const [releaseTab, setReleaseTab] = useState<ReleaseTab>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE_INITIAL);
  const [chartSource, setChartSource] = useState<ChartSource>('spotify');

  const activeHeroRelease = heroFeatured[heroIndex] || heroFeatured[0] || RELEASES[0];
  const isHeroCurrent = preview.currentId === activeHeroRelease.id;
  const isHeroPlaying = isHeroCurrent && preview.playing;

  const baseTabReleases = useMemo(() => {
    if (releaseTab === 'twnty5') return RELEASES;
    if (releaseTab === 'funky-gorilla') return FUNKY_GORILLA_RELEASES;
    if (releaseTab === 'relex') return RELEX_RELEASES;
    if (releaseTab === 'peppermint') return PEPPERMINT_RELEASES;
    if (releaseTab === 'b8') return B8_RELEASES;
    if (releaseTab === 'spotify') return JUST_DENNIS_SPOTIFY_TRACKS;
    if (releaseTab === 'upcoming') return [];
    return LABEL_CATALOG_RELEASES;
  }, [releaseTab]);

  const filteredTabReleases = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return baseTabReleases;
    return baseTabReleases.filter((r) =>
      `${r.title} ${r.artist} ${r.label} ${r.genre} ${r.cat || ''}`.toLowerCase().includes(q)
    );
  }, [baseTabReleases, searchTerm]);

  const displayedReleases = useMemo(
    () => filteredTabReleases.slice(0, visibleCount),
    [filteredTabReleases, visibleCount]
  );

  const chartTracks = useMemo(
    () =>
      RELEASES.filter((r) => typeof r.topRank === 'number')
        .sort((a, b) => (a.topRank ?? 99) - (b.topRank ?? 99))
        .slice(0, 6),
    []
  );

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handlePlayFeatured = () => {
    if (preview.currentId) {
      onTogglePlay(preview.currentId);
      return;
    }
    onTogglePlay(JUST_DENNIS_SPOTIFY_TRACKS[0].id);
  };

  const handleOfferApply = (code: string) => {
    onCopyOffer(code);
    jumpTo('contact');
  };

  const heroStoreHref =
    activeHeroRelease.storeUrl ||
    activeHeroRelease.beatport ||
    activeHeroRelease.spotify ||
    CONFIG.beatportLabel;

  return (
    <>
      {/* 1. HERO + 4-COLUMN PROOF BAR */}
      <section
        id="top"
        aria-labelledby="hero-title"
        className="relative bg-[#25282B] text-[#F3F0E9] overflow-hidden isolate"
      >
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(182,154,112,0.16),transparent_58%)]" />

        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 pt-14 sm:pt-20 pb-12 sm:pb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#B69A70] mb-4">
                  <span>{STUDIO_STORY.eyebrow}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#DCE5E8]">25+ Years in Music</span>
                </div>

                <h1
                  id="hero-title"
                  className="font-serif-disp font-semibold text-[clamp(2.8rem,6vw,5.1rem)] leading-[0.98] tracking-[-0.02em] max-w-[15ch] m-0 text-[#F3F0E9]"
                >
                  Music. Creativity. Opportunity.
                </h1>

                <p className="text-[17px] leading-relaxed text-[#DCE5E8] max-w-[52ch] mt-5 mb-7">
                  {STUDIO_STORY.subheadline}
                </p>

                <div className="flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={handlePlayFeatured}
                    className="inline-flex items-center gap-2.5 min-h-[46px] px-6 py-3 rounded-lg bg-[#B69A70] hover:bg-[#F3F0E9] text-[#25282B] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {preview.playing ? (
                      <>
                        <Pause className="w-4 h-4 fill-current" aria-hidden="true" />
                        <span>Pause Player</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                        <span>Play Featured Track</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => jumpTo('press-kit')}
                    className="inline-flex items-center gap-2 min-h-[46px] px-5 py-3 rounded-lg border border-white/25 hover:border-[#B69A70] text-[#F3F0E9] text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Label Press Kit</span>
                    <FileArchive className="w-4 h-4 text-[#B69A70]" aria-hidden="true" />
                  </button>

                  <a
                    href={CONFIG.spotifyArtist}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 min-h-[46px] px-3 py-3 text-sm font-medium text-[#DCE5E8] hover:text-[#B69A70] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Spotify Artist</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Featured Release Switcher Strip */}
              <div className="mt-10 pt-6 border-t border-white/15">
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#B69A70] m-0 mb-3">
                  Featured Releases
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {heroFeatured.map((item, idx) => {
                    const active = idx === heroIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setHeroIndex(idx)}
                        className={`text-left p-3 rounded-lg border transition-all duration-150 cursor-pointer ${
                          active
                            ? 'bg-white/10 border-[#B69A70] text-[#F3F0E9]'
                            : 'bg-white/[0.03] border-white/10 text-[#DCE5E8]/80 hover:border-white/30 hover:text-[#F3F0E9]'
                        }`}
                      >
                        <span className="block font-mono-code text-[11px] text-[#B69A70] tabular-nums truncate">
                          {item.cat || String(idx + 1).padStart(2, '0')} ·{' '}
                          {item.preorder ? 'Preorder' : 'Out now'}
                        </span>
                        <span className="block font-serif-disp font-semibold text-base leading-tight mt-1 truncate">
                          {item.title}
                        </span>
                        <span className="block text-[11px] text-[#DCE5E8]/70 truncate mt-0.5">
                          {item.artist}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Column: Featured Release Player Sleeve */}
            <div className="lg:col-span-5">
              <div className="bg-[#1D2023] border border-white/15 rounded-xl p-5 sm:p-6 shadow-[0_20px_50px_rgba(0,0,0,0.32)]">
                <div className="flex items-center justify-between gap-3 text-xs text-[#DCE5E8] mb-4">
                  <span className="uppercase tracking-[0.16em] text-[#B69A70] font-medium">
                    {activeHeroRelease.preorder ? 'Preorder Spotlight' : 'Out Now'}
                  </span>
                  <span className="font-mono-code text-[11px] text-[#DCE5E8]/80 tabular-nums">
                    {activeHeroRelease.cat ? `${activeHeroRelease.cat} · ` : ''}
                    {activeHeroRelease.date ? shortDate(activeHeroRelease.date) : activeHeroRelease.year}
                    {` · ${activeHeroRelease.bpm} BPM`}
                  </span>
                </div>

                <div className="relative aspect-square rounded-lg overflow-hidden border border-white/10 bg-[#17191C]">
                  <ReleaseCoverSVG
                    title={activeHeroRelease.title}
                    artist={activeHeroRelease.artist}
                    label={activeHeroRelease.label}
                    date={activeHeroRelease.date}
                    cat={activeHeroRelease.cat}
                    artwork={activeHeroRelease.artwork}
                    fallbackArtwork={activeHeroRelease.fallbackArtwork}
                    colors={activeHeroRelease.colors}
                  />
                  <button
                    type="button"
                    onClick={() => onTogglePlay(activeHeroRelease.id)}
                    aria-label={`${isHeroPlaying ? 'Pause' : 'Play'} preview of ${activeHeroRelease.title}`}
                    className={`absolute right-4 bottom-4 w-12 h-12 rounded-full flex items-center justify-center border transition-all duration-200 cursor-pointer ${
                      isHeroCurrent
                        ? 'bg-[#B69A70] border-[#B69A70] text-[#25282B] scale-105'
                        : 'bg-[#25282B]/90 border-white/30 text-[#F3F0E9] hover:bg-[#B69A70] hover:border-[#B69A70] hover:text-[#25282B]'
                    }`}
                  >
                    {isHeroPlaying ? (
                      <Pause className="w-5 h-5 fill-current" />
                    ) : (
                      <Play className="w-5 h-5 fill-current translate-x-[1px]" />
                    )}
                  </button>
                </div>

                <div className="mt-5">
                  <div className="flex items-baseline justify-between gap-3">
                    <h2 className="font-serif-disp font-semibold text-2xl text-[#F3F0E9] m-0 truncate">
                      {activeHeroRelease.title}
                    </h2>
                    {activeHeroRelease.price && (
                      <span className="font-mono-code text-xs text-[#B69A70] shrink-0 tabular-nums">
                        {activeHeroRelease.price}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#DCE5E8] mt-1 mb-3 truncate">
                    {activeHeroRelease.artist} · {activeHeroRelease.label}
                  </p>

                  <div className="h-[2px] bg-white/15 overflow-hidden mb-4">
                    <div
                      className="h-full bg-[#B69A70] transition-[width] duration-100"
                      style={{
                        width: `${isHeroCurrent ? (preview.progress * 100).toFixed(2) : 0}%`,
                      }}
                    />
                  </div>

                  <div className="flex items-center justify-between gap-3 flex-wrap">
                    <button
                      type="button"
                      onClick={() => onTogglePlay(activeHeroRelease.id)}
                      className="inline-flex items-center gap-2 text-xs font-medium text-[#F3F0E9] hover:text-[#B69A70] transition-colors cursor-pointer"
                    >
                      {isHeroPlaying ? (
                        <>
                          <Pause className="w-3.5 h-3.5" /> Pause Preview
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5" /> Listen Preview
                        </>
                      )}
                    </button>

                    <a
                      href={heroStoreHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B69A70] hover:text-[#F3F0E9] transition-colors whitespace-nowrap"
                    >
                      {activeHeroRelease.preorder ? 'Preorder on Beatport' : 'Open Release'}{' '}
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Proof Strip */}
        <div className="border-y border-white/12 bg-[#1D2023]">
          <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-5">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {[
                {
                  value: `${LABEL_CATALOG_RELEASES.length}`,
                  label: 'Catalog releases',
                  detail: 'Across all 5 imprints',
                },
                {
                  value: '25+ yrs',
                  label: 'Amsterdam · Ibiza · Samui',
                  detail: 'Independent music heritage',
                },
                {
                  value: '5',
                  label: 'Record label imprints',
                  detail: 'TWNTY5, Funky Gorilla, RE-LEX, Peppermint, B8',
                },
                {
                  value: `${STUDIO_ARTISTS.length}`,
                  label: 'Spotify roster artists',
                  detail: 'With live browser audio previews',
                },
              ].map((stat, idx) => (
                <div
                  key={stat.label}
                  className={idx > 0 ? 'lg:border-l lg:border-white/12 lg:pl-7' : ''}
                >
                  <p className="font-serif-disp font-semibold text-2xl sm:text-3xl text-[#B69A70] tabular-nums leading-none m-0">
                    {stat.value}
                  </p>
                  <p className="text-sm font-semibold text-[#F3F0E9] mt-1.5 mb-0">{stat.label}</p>
                  <p className="text-xs text-[#DCE5E8]/75 mt-0.5 mb-0">{stat.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. 01 · SOUND & DISCOGRAPHY (Searchable 86+ Release Catalog + Pagination + Spotify Charts) */}
      <section id="sound" aria-labelledby="sound-heading" className="py-16 sm:py-24 bg-[#F3F0E9] text-[#25282B]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#826842] m-0">
                01 · Sound &amp; Discography
              </p>
              <h2
                id="sound-heading"
                className="font-serif-disp font-semibold text-[clamp(2.1rem,4vw,3.4rem)] leading-[1.04] tracking-[-0.015em] text-[#25282B] mt-2 mb-2"
              >
                All Releases{' '}
                <span className="font-mono-code text-xl sm:text-2xl font-normal text-[#826842] tabular-nums">
                  ({releaseTab === 'upcoming' ? PIPELINE.length : filteredTabReleases.length})
                </span>
              </h2>
              <p className="text-[15.5px] text-[#4F5459] max-w-[56ch] m-0">
                Search by title, artist, or catalog code, filter by imprint, and audition every release directly in the browser.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold shrink-0">
              <a
                href={CONFIG.beatportLabel}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-lg border border-[#25282B]/20 bg-[#FAF8F4] hover:border-[#826842] text-[#25282B] transition-colors whitespace-nowrap"
              >
                <span>TWNTY5 Beatport</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#826842]" aria-hidden="true" />
              </a>
              <a
                href={CONFIG.beatportFunkyGorilla}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-lg border border-[#25282B]/20 bg-[#FAF8F4] hover:border-[#826842] text-[#25282B] transition-colors whitespace-nowrap"
              >
                <span>Funky Gorilla Beatport</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#826842]" aria-hidden="true" />
              </a>
              <a
                href={CONFIG.spotifyArtist}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-lg border border-[#25282B]/20 bg-[#FAF8F4] hover:border-[#826842] text-[#25282B] transition-colors whitespace-nowrap"
              >
                <span>Spotify Artist</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#826842]" aria-hidden="true" />
              </a>
              <a
                href="#/releases"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#/releases');
                }}
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-lg bg-[#25282B] text-[#F3F0E9] hover:bg-[#B69A70] hover:text-[#25282B] transition-colors whitespace-nowrap"
              >
                <span>Full Table View</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Search Input & Label Filter Chips */}
          <div className="mb-7 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="relative w-full sm:max-w-[400px]">
                <Search
                  className="w-4 h-4 text-[#6C7176] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setVisibleCount(PAGE_SIZE_INITIAL);
                  }}
                  placeholder="Search title, artist, genre, or catalog #..."
                  aria-label="Search releases by title, artist, genre, or catalog number"
                  className="w-full min-h-[42px] pl-10 pr-9 py-2 rounded-lg border border-[#25282B]/20 bg-[#FAF8F4] text-sm text-[#25282B] placeholder:text-[#6C7176] focus:outline-none focus:border-[#826842]"
                />
                {searchTerm && (
                  <button
                    type="button"
                    onClick={() => setSearchTerm('')}
                    aria-label="Clear release search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6C7176] hover:text-[#25282B] p-1 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {releaseTab !== 'upcoming' && (
                <span className="font-mono-code text-xs text-[#6C7176] tabular-nums">
                  Showing {displayedReleases.length} of {filteredTabReleases.length} releases
                </span>
              )}
            </div>

            <div className="inline-flex flex-wrap border border-[#25282B]/15 bg-[#FAF8F4] rounded-lg p-1 gap-0.5">
              {(
                [
                  ['all', `All Labels (${LABEL_CATALOG_RELEASES.length})`],
                  ['twnty5', `TWNTY5 (${RELEASES.length})`],
                  ['funky-gorilla', `Funky Gorilla (${FUNKY_GORILLA_RELEASES.length})`],
                  ['relex', `RE-LEX (${RELEX_RELEASES.length})`],
                  ['peppermint', `Peppermint (${PEPPERMINT_RELEASES.length})`],
                  ['b8', `B8 Records (${B8_RELEASES.length})`],
                  ['spotify', `Just Dennis · Spotify (${JUST_DENNIS_SPOTIFY_TRACKS.length})`],
                  ['upcoming', `Coming Soon (${PIPELINE.length})`],
                ] as [ReleaseTab, string][]
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setReleaseTab(key);
                    setVisibleCount(PAGE_SIZE_INITIAL);
                  }}
                  className={`text-xs font-medium px-3.5 py-2 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    releaseTab === key
                      ? 'bg-[#25282B] text-[#F3F0E9]'
                      : 'text-[#4F5459] hover:text-[#25282B]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {releaseTab === 'upcoming' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {PIPELINE.map((item) => (
                <article
                  key={item.id}
                  className="border border-dashed border-[#25282B]/25 bg-[#FAF8F4] rounded-lg overflow-hidden flex flex-col"
                >
                  <div className="aspect-square bg-[#25282B]">
                    <ReleaseCoverSVG
                      title={item.title}
                      artist={item.artist}
                      label={item.label}
                      date={item.date}
                      cat={item.cat}
                      artwork={item.artwork}
                      colors={item.colors}
                    />
                  </div>
                  <div className="p-5 flex flex-col gap-2 flex-1">
                    <div className="flex items-center gap-2 text-xs text-[#826842] font-medium tabular-nums">
                      <span>{item.status === 'coming' ? 'Coming soon' : 'Release TBC'}</span>
                      {item.cat && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono-code text-[11px]">{item.cat}</span>
                        </>
                      )}
                      <span aria-hidden="true">·</span>
                      <span className="text-[#6C7176] font-normal">
                        {item.date ? formatDate(item.date) : '2027'}
                      </span>
                    </div>
                    <h3 className="font-serif-disp font-semibold text-xl text-[#25282B] m-0">
                      {item.title}
                    </h3>
                    {item.artist && (
                      <p className="text-xs text-[#4F5459] m-0">{item.artist}</p>
                    )}
                    <p className="text-[13px] leading-relaxed text-[#4F5459] m-0">{item.note}</p>
                  </div>
                </article>
              ))}
            </div>
          ) : filteredTabReleases.length === 0 ? (
            <div className="border border-[#25282B]/15 bg-[#FAF8F4] rounded-xl p-8 text-center">
              <p className="text-sm text-[#4F5459] m-0 mb-3">
                No releases match “{searchTerm}”.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchTerm('');
                  setReleaseTab('all');
                }}
                className="text-xs font-medium bg-[#25282B] text-[#F3F0E9] px-4 py-2 rounded-md cursor-pointer"
              >
                Reset search &amp; filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {displayedReleases.map((rel) => (
                  <ReleaseCard
                    key={rel.id}
                    release={rel}
                    isCurrent={preview.currentId === rel.id}
                    isPlaying={preview.playing}
                    progress={preview.currentId === rel.id ? preview.progress : 0}
                    onTogglePlay={onTogglePlay}
                  />
                ))}
              </div>

              {filteredTabReleases.length > PAGE_SIZE_INITIAL && (
                <div className="mt-6 flex items-center justify-between gap-4 flex-wrap">
                  <div className="flex flex-wrap items-center gap-3">
                    {visibleCount < filteredTabReleases.length && (
                      <button
                        type="button"
                        onClick={() => setVisibleCount((c) => c + PAGE_SIZE_STEP)}
                        className="inline-flex items-center gap-1.5 min-h-[40px] px-5 py-2 rounded-lg bg-[#25282B] hover:bg-[#B69A70] text-[#F3F0E9] hover:text-[#25282B] text-xs font-semibold transition-colors cursor-pointer"
                      >
                        <span>
                          Show {Math.min(PAGE_SIZE_STEP, filteredTabReleases.length - visibleCount)} more
                        </span>
                        <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    )}

                    {visibleCount < filteredTabReleases.length && (
                      <button
                        type="button"
                        onClick={() => setVisibleCount(filteredTabReleases.length)}
                        className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-lg border border-[#25282B]/20 bg-[#FAF8F4] hover:border-[#826842] text-xs font-semibold text-[#25282B] transition-colors cursor-pointer"
                      >
                        <span>Show all {filteredTabReleases.length}</span>
                      </button>
                    )}

                    {visibleCount > PAGE_SIZE_INITIAL && (
                      <button
                        type="button"
                        onClick={() => setVisibleCount(PAGE_SIZE_INITIAL)}
                        className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-lg border border-[#25282B]/20 bg-[#FAF8F4] hover:border-[#826842] text-xs font-semibold text-[#25282B] transition-colors cursor-pointer"
                      >
                        <span>Collapse to 12</span>
                        <ChevronUp className="w-3.5 h-3.5 text-[#826842]" aria-hidden="true" />
                      </button>
                    )}
                  </div>

                  <span className="font-mono-code text-xs text-[#6C7176] tabular-nums">
                    {displayedReleases.length} / {filteredTabReleases.length} loaded
                  </span>
                </div>
              )}
            </>
          )}

          {/* Spotify 10-Track List & Beatport Top Tracks Split */}
          <div className="mt-14 pt-12 border-t border-[#25282B]/12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#826842] m-0">
                    {chartSource === 'spotify'
                      ? 'Spotify Artist Catalogue · Just Dennis'
                      : 'TWNTY5 Records · Beatport #25645'}
                  </p>
                  <h3 className="font-serif-disp font-semibold text-2xl sm:text-3xl text-[#25282B] mt-1.5 mb-0">
                    {chartSource === 'spotify'
                      ? 'Just Dennis — All 10 Songs'
                      : 'Beatport Top Tracks'}
                  </h3>
                </div>

                <div className="inline-flex border border-[#25282B]/15 bg-[#FAF8F4] rounded-lg p-1">
                  <button
                    type="button"
                    onClick={() => setChartSource('spotify')}
                    className={`text-xs font-medium px-3 py-1.5 rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                      chartSource === 'spotify'
                        ? 'bg-[#25282B] text-[#F3F0E9]'
                        : 'text-[#4F5459] hover:text-[#25282B]'
                    }`}
                  >
                    Spotify · Just Dennis (10)
                  </button>
                  <button
                    type="button"
                    onClick={() => setChartSource('beatport')}
                    className={`text-xs font-medium px-3 py-1.5 rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                      chartSource === 'beatport'
                        ? 'bg-[#25282B] text-[#F3F0E9]'
                        : 'text-[#4F5459] hover:text-[#25282B]'
                    }`}
                  >
                    Beatport Top Tracks
                  </button>
                </div>
              </div>

              <div className="bg-[#FAF8F4] rounded-xl overflow-hidden border border-[#25282B]/12">
                {(chartSource === 'spotify' ? JUST_DENNIS_SPOTIFY_TRACKS : chartTracks).map(
                  (track, idx) => {
                    const isRowCurrent = preview.currentId === track.id;
                    const isRowPlaying = isRowCurrent && preview.playing;
                    const storeHref =
                      chartSource === 'spotify'
                        ? track.spotify || CONFIG.spotifyArtist
                        : track.beatport || track.spotify || CONFIG.beatportLabel;
                    return (
                      <div
                        key={track.id}
                        className={`flex items-center gap-4 px-4 sm:px-5 py-3 border-b last:border-b-0 border-[#25282B]/10 transition-colors ${
                          isRowCurrent ? 'bg-[#B69A70]/15' : 'hover:bg-[#F3F0E9]/80'
                        }`}
                      >
                        <span className="font-mono-code text-xs text-[#826842] w-6 shrink-0 tabular-nums">
                          {String(
                            chartSource === 'spotify' ? idx + 1 : (track.topRank ?? idx + 1)
                          ).padStart(2, '0')}
                        </span>

                        <div className="w-10 h-10 rounded overflow-hidden shrink-0 border border-[#25282B]/15 bg-[#25282B]">
                          <ReleaseCoverSVG
                            title={track.title}
                            artist={track.artist}
                            label={track.label}
                            date={track.date}
                            cat={track.cat}
                            artwork={track.artwork}
                            fallbackArtwork={track.fallbackArtwork}
                            colors={track.colors}
                          />
                        </div>

                        <div className="min-w-0 flex-1">
                          <button
                            type="button"
                            onClick={() => onTogglePlay(track.id)}
                            className="text-left font-serif-disp font-semibold text-base sm:text-lg leading-tight text-[#25282B] hover:text-[#826842] m-0 truncate block w-full cursor-pointer"
                          >
                            {track.title}
                          </button>
                          <p className="text-xs text-[#4F5459] m-0 truncate mt-0.5 tabular-nums">
                            {track.artist}
                            {track.duration
                              ? ` · ${track.duration}`
                              : ` · ${track.genre} · ${track.bpm} BPM`}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <span className="hidden sm:inline font-mono-code text-xs text-[#826842] tabular-nums">
                            {chartSource === 'spotify' ? track.duration : track.price}
                          </span>
                          <button
                            type="button"
                            onClick={() => onTogglePlay(track.id)}
                            aria-label={`${isRowPlaying ? 'Pause' : 'Play'} ${track.title}`}
                            className={`w-9 h-9 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${
                              isRowCurrent
                                ? 'bg-[#25282B] border-[#25282B] text-[#F3F0E9]'
                                : 'border-[#25282B]/25 text-[#25282B] hover:bg-[#25282B] hover:text-[#F3F0E9]'
                            }`}
                          >
                            {isRowPlaying ? (
                              <Pause className="w-3.5 h-3.5 fill-current" />
                            ) : (
                              <Play className="w-3.5 h-3.5 fill-current translate-x-[1px]" />
                            )}
                          </button>

                          <a
                            href={storeHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hidden sm:inline-flex items-center gap-1 text-xs font-medium text-[#4F5459] hover:text-[#25282B] px-2 py-1.5"
                          >
                            {chartSource === 'spotify' ? 'Spotify' : 'Beatport'}{' '}
                            <ArrowUpRight className="w-3 h-3" />
                          </a>
                        </div>
                      </div>
                    );
                  }
                )}
              </div>
            </div>

            {/* Right: Studio 25 Streaming Channels + Story Card */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="border border-[#25282B]/12 bg-[#25282B] text-[#F3F0E9] rounded-xl p-7 sm:p-8">
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#B69A70] m-0">
                  Official Channels &amp; YouTube
                </p>
                <h3 className="font-serif-disp font-semibold text-2xl sm:text-3xl text-[#F3F0E9] mt-2 mb-3">
                  @Studio25music &amp; Streaming
                </h3>
                <p className="text-sm leading-relaxed text-[#DCE5E8] m-0 mb-6">
                  Subscribe to our official Studio 25 YouTube channel for new label uploads, island
                  sessions, and stream the complete Just Dennis &amp; TWNTY5 Records discography on
                  Spotify and Beatport.
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => jumpTo('youtube')}
                    className="inline-flex items-center gap-2 bg-[#B69A70] text-[#25282B] text-xs font-semibold px-4 py-3 rounded-md hover:bg-[#F3F0E9] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Youtube className="w-4 h-4" aria-hidden="true" />
                    <span>Watch All Videos ↓</span>
                  </button>
                  <a
                    href={`${CONFIG.youtubeChannel}?sub_confirmation=1`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-white/25 text-[#F3F0E9] text-xs font-medium px-4 py-3 rounded-md hover:border-[#B69A70] transition-colors whitespace-nowrap"
                  >
                    <span>Subscribe @Studio25music</span>
                  </a>
                  <a
                    href={CONFIG.spotifyArtist}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-white/25 text-[#F3F0E9] text-xs font-medium px-4 py-3 rounded-md hover:border-[#B69A70] transition-colors whitespace-nowrap"
                  >
                    Listen on Spotify <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={CONFIG.beatportLabel}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-white/25 text-[#F3F0E9] text-xs font-medium px-4 py-3 rounded-md hover:border-[#B69A70] transition-colors whitespace-nowrap"
                  >
                    TWNTY5 Beatport <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={CONFIG.beatportFunkyGorilla}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-white/25 text-[#F3F0E9] text-xs font-medium px-4 py-3 rounded-md hover:border-[#B69A70] transition-colors whitespace-nowrap"
                  >
                    Funky Gorilla Beatport <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="border border-[#25282B]/12 bg-[#FAF8F4] rounded-xl p-7 sm:p-8">
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#826842] m-0">
                  The Story · Koh Samui
                </p>
                <h3 className="font-serif-disp font-semibold text-2xl text-[#25282B] mt-2 mb-3">
                  Amsterdam to Ibiza to Koh Samui.
                </h3>
                <p className="text-sm leading-relaxed text-[#4F5459] m-0 mb-5">
                  {STUDIO_STORY.body}
                </p>
                {CONFIG.emails.general && (
                  <a
                    href={`mailto:${CONFIG.emails.general}`}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#25282B] border border-[#25282B]/25 px-5 py-2.5 rounded-md hover:bg-[#25282B] hover:text-[#F3F0E9] transition-colors whitespace-nowrap"
                  >
                    Get in touch · {CONFIG.emails.general} <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2A. OUR ARTISTS, ARTISTS RELEASES & NEW ARTISTS */}
      <ArtistsSection preview={preview} onTogglePlay={onTogglePlay} />

      {/* 2B. YOUTUBE CHANNEL (@Studio25music) — ALL VIDEOS */}
      <YouTubeSection />

      {/* 3. 02 · RECORD LABELS & 4 STUDIO 25 DIVISIONS */}
      <section
        id="labels"
        aria-labelledby="labels-heading"
        className="py-16 sm:py-24 bg-[#FAF8F4] text-[#25282B] border-t border-[#25282B]/10"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          {/* What We Do — 4 Core Divisions */}
          <div className="mb-14 pb-12 border-b border-[#25282B]/12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#826842] m-0">
                  What We Do
                </p>
                <h2 className="font-serif-disp font-semibold text-3xl sm:text-4xl text-[#25282B] mt-2 mb-0">
                  Four Independent Divisions.
                </h2>
              </div>
              <p className="text-sm text-[#4F5459] max-w-[46ch] m-0">
                Connecting artists, businesses, visual media, and live island events under Studio 25.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {COMPANY_DIVISIONS.map((div) => (
                <div
                  key={div.id}
                  className="bg-[#F3F0E9]/85 border border-[#25282B]/12 rounded-xl p-6"
                >
                  <span className="font-mono-code text-xs text-[#826842]">{div.num}</span>
                  <h3 className="font-serif-disp font-semibold text-2xl text-[#25282B] mt-1.5 mb-1.5">
                    {div.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#4F5459] m-0">{div.summary}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#826842] m-0">
                02 · Independent Record Labels
              </p>
              <h2
                id="labels-heading"
                className="font-serif-disp font-semibold text-[clamp(2.1rem,4vw,3.4rem)] leading-[1.04] tracking-[-0.015em] text-[#25282B] mt-2 mb-0"
              >
                A Home for Independent Music.
              </h2>
            </div>
            <p className="text-sm text-[#4F5459] max-w-[44ch] m-0">
              Five independent record labels with distinct musical identities and worldwide digital
              distribution.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {LABELS.map((lab) => (
              <article
                key={lab.id}
                className="bg-[#F3F0E9]/85 border border-[#25282B]/12 rounded-xl p-6 flex flex-col justify-between gap-4 hover:border-[#826842] hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(37,40,43,0.06)] transition-all duration-200"
              >
                <div>
                  <span className="inline-flex w-11 h-11 rounded-md border border-[#25282B]/12 bg-[#FAF8F4] items-center justify-center mb-4">
                    <LabelMarkSVG mark={lab.mark} />
                  </span>
                  <h3 className="font-serif-disp font-semibold text-xl text-[#25282B] m-0 mb-1.5">
                    {lab.name}
                  </h3>
                  <p className="text-[11px] text-[#826842] m-0 mb-2.5 leading-relaxed">{lab.focus}</p>
                  <p className="text-sm leading-relaxed text-[#4F5459] m-0">{lab.sound}</p>
                </div>

                <div className="pt-4 border-t border-[#25282B]/10 flex items-center justify-between gap-2">
                  {lab.url ? (
                    <a
                      href={lab.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#25282B] hover:text-[#826842] transition-colors"
                    >
                      {lab.url.includes('volumo.com') ? 'Volumo' : 'Beatport'}{' '}
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setReleaseTab(lab.id as ReleaseTab);
                        jumpTo('sound');
                      }}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#25282B] hover:text-[#826842] transition-colors cursor-pointer"
                    >
                      View Catalogue <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                  {lab.beatportId && (
                    <span className="font-mono-code text-[11px] text-[#6C7176] tabular-nums">
                      #{lab.beatportId}
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTION PROCESS & 30% OFFER CALCULATOR */}
      <section
        id="production"
        aria-labelledby="production-heading"
        className="py-16 sm:py-24 bg-[#F3F0E9] text-[#25282B] border-t border-[#25282B]/10"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#826842] m-0">
                Music Production &amp; Artist Services
              </p>
              <h2
                id="production-heading"
                className="font-serif-disp font-semibold text-[clamp(2.1rem,4vw,3.4rem)] leading-[1.04] tracking-[-0.015em] text-[#25282B] mt-2 mb-0"
              >
                Your Music. Our Expertise.
              </h2>
            </div>
            <p className="text-[15.5px] text-[#4F5459] max-w-[48ch] m-0">
              Everything music under one roof — from ghost production, mixing and mastering to cover
              artwork and global label distribution.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#25282B]/12 border border-[#25282B]/12 rounded-xl overflow-hidden shadow-[0_2px_16px_rgba(37,40,43,0.04)] mb-10">
            {PRODUCTION_PROCESS.map(([num, title, desc]) => (
              <div key={num} className="bg-[#FAF8F4] p-6 sm:p-7">
                <span className="font-mono-code text-xs text-[#826842] tracking-[0.12em]">
                  {num}
                </span>
                <h3 className="font-serif-disp font-semibold text-xl text-[#25282B] mt-2.5 mb-2">
                  {title}
                </h3>
                <p className="text-sm leading-relaxed text-[#4F5459] m-0">{desc}</p>
              </div>
            ))}
          </div>

          <div id="introductory-offer" className="mb-10">
            <OfferCalculator
              onNavigate={() => jumpTo('contact')}
              onToast={onToast}
              onCopyOffer={handleOfferApply}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {SERVICE_DIVISIONS.map((div) => (
              <article
                key={div.id}
                className="bg-[#FAF8F4] border border-[#25282B]/12 rounded-xl p-6 flex flex-col justify-between gap-4 hover:border-[#25282B]/30 transition-colors"
              >
                <div>
                  <span className="font-mono-code text-xs text-[#826842]">{div.num}</span>
                  <h3 className="font-serif-disp font-semibold text-2xl text-[#25282B] mt-1.5 mb-2">
                    {div.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#4F5459] m-0">{div.description}</p>
                </div>
                <div className="pt-3 border-t border-[#25282B]/10">
                  <button
                    type="button"
                    onClick={() => jumpTo('contact')}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#25282B] hover:text-[#826842] transition-colors cursor-pointer"
                  >
                    {div.ctaLabel} <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. 03 · LABEL PRESS KIT, BIOS & DOWNLOADABLE ZIP ASSETS */}
      <PressKitSection onToast={onToast} />

      {/* 5. 04 · DIRECT A&R, PRODUCTION & BOOKING DESK */}
      <BookingDeskSection prefillOfferCode={copiedOfferCode} onToast={onToast} />
    </>
  );
};

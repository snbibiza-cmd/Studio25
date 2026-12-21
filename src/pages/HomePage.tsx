import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Pause,
  Play,
  Search,
  X,
  Youtube,
} from 'lucide-react';
import { STUDIO_ARTISTS } from '../data/artistsData';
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
import { YOUTUBE_VIDEOS, formatYouTubeDate, formatYouTubeViews } from '../data/youtubeData';
import { PreviewState } from '../lib/audioPreview';
import { ArtistsSection } from '../components/ArtistsSection';
import { LabelMarkSVG, ReleaseCoverSVG } from '../components/Artwork';
import { BookingDeskSection } from '../components/BookingDeskSection';
import { BrandLogo } from '../components/BrandLogo';
import { NewsletterSection } from '../components/NewsletterSection';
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

const LABEL_TILE_THEMES = [
  { bg: 'bg-[#063439]', text: 'text-[#ffffff]', meta: 'text-[#e18767]', body: 'text-[#ffffff]/90', link: 'text-[#ffffff] hover:text-[#e18767]', border: 'border-[#063439]' },
  { bg: 'bg-[#6394d0]', text: 'text-[#060707]', meta: 'text-[#060707]', body: 'text-[#060707]/85', link: 'text-[#060707] hover:opacity-70', border: 'border-[#6394d0]' },
  { bg: 'bg-[#1c7e81]', text: 'text-[#ffffff]', meta: 'text-[#ffffff]', body: 'text-[#ffffff]/90', link: 'text-[#ffffff] hover:text-[#e18767]', border: 'border-[#1c7e81]' },
  { bg: 'bg-[#e18767]', text: 'text-[#060707]', meta: 'text-[#060707]', body: 'text-[#060707]/85', link: 'text-[#060707] hover:opacity-70', border: 'border-[#e18767]' },
  { bg: 'bg-[#060707]', text: 'text-[#ffffff]', meta: 'text-[#6394d0]', body: 'text-[#ffffff]/85', link: 'text-[#e18767] hover:text-[#ffffff]', border: 'border-[#060707]' },
];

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

  const findRelease = (pattern: RegExp, fallbackIdx: number) =>
    RELEASES.find((r) => pattern.test(`${r.title} ${r.cat || ''}`)) || RELEASES[fallbackIdx] || RELEASES[0];

  const waitingRel = useMemo(() => findRelease(/waiting for you|twnty012/i, 1), []);
  const regenerateRel = useMemo(() => findRelease(/regenerate|twnty011/i, 2), []);
  const christmasRel = useMemo(() => findRelease(/christmas|twnty010/i, 3), []);
  const carouselRel = useMemo(() => findRelease(/carousel|twnty007/i, 4), []);
  const sunsetRel = useMemo(() => findRelease(/sunset groove|twnty009/i, 5), []);

  const waitingVideo = YOUTUBE_VIDEOS.find((v) => v.id === 'x1iq2---5zA') || YOUTUBE_VIDEOS[0];
  const lagoonVideo = YOUTUBE_VIDEOS.find((v) => v.id === 'LM3P0WWI658') || YOUTUBE_VIDEOS[1];
  const africaVideo =
    YOUTUBE_VIDEOS.find((v) => /africa/i.test(v.title)) || YOUTUBE_VIDEOS[2] || YOUTUBE_VIDEOS[0];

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

  const handleOfferApply = (code: string) => {
    onCopyOffer(code);
    jumpTo('contact');
  };

  const heroStoreHref =
    activeHeroRelease.storeUrl ||
    activeHeroRelease.beatport ||
    activeHeroRelease.spotify ||
    CONFIG.beatportLabel;

  const isWaitingPlaying = preview.currentId === waitingRel.id && preview.playing;
  const isRegenPlaying = preview.currentId === regenerateRel.id && preview.playing;
  const isXmasPlaying = preview.currentId === christmasRel.id && preview.playing;
  const isCarouselPlaying = preview.currentId === carouselRel.id && preview.playing;
  const isSunsetPlaying = preview.currentId === sunsetRel.id && preview.playing;

  return (
    <>
      {/* 1. DEAD OCEANS COLOR-BLOCKED MASONRY FEED & HERO */}
      <section
        id="news"
        aria-labelledby="hero-title"
        className="bg-[#ffffff] text-[#060707] pt-5 sm:pt-7 pb-12 sm:pb-16"
      >
        <div id="top" className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Quiet Metadata Rail */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b-2 border-[#060707] font-mono-code text-[11px] uppercase tracking-[0.14em] tabular-nums">
            <span className="font-semibold text-[#060707]">
              INDEPENDENT RECORD LABEL · KOH SAMUI / GLOBAL
            </span>
            <div className="flex flex-wrap items-center gap-4 text-[#060707]">
              <span>{LABEL_CATALOG_RELEASES.length} RELEASES</span>
              <span aria-hidden="true">/</span>
              <span>{STUDIO_ARTISTS.length} ARTISTS</span>
              <span aria-hidden="true">/</span>
              <span>{YOUTUBE_VIDEOS.length} VIDEOS</span>
              <span aria-hidden="true">/</span>
              <span>5 LABELS</span>
            </div>
          </div>

          {/* Color-Blocked Masonry Grid (Predictable 1-col mobile, 2-col md, 4-col lg) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 auto-rows-auto">
            {/* TILE 1: 2x2 DEEP TEAL (#063439) — HERO FEATURED RELEASE SWITCHER */}
            <article className="md:col-span-2 lg:col-span-2 lg:row-span-2 bg-[#063439] text-[#ffffff] flex flex-col justify-between overflow-hidden">
              <div className="p-5 sm:p-7 flex flex-col gap-5 flex-1">
                <div className="flex items-center justify-between gap-3 font-mono-code text-[11px] uppercase tracking-[0.16em] text-[#e18767] tabular-nums">
                  <span>
                    {activeHeroRelease.date ? shortDate(activeHeroRelease.date).toUpperCase() : 'FEATURED'}
                  </span>
                  <span className="text-[#ffffff]/90">
                    {activeHeroRelease.preorder ? 'PRE-ORDER' : 'OUT NOW'} · {activeHeroRelease.label}
                    {activeHeroRelease.cat ? ` · ${activeHeroRelease.cat}` : ''}
                  </span>
                </div>

                {/* Big Flush Square Sleeve */}
                <div className="relative aspect-square w-full bg-[#060707] overflow-hidden group">
                  <div
                    onClick={() => onTogglePlay(activeHeroRelease.id)}
                    className="w-full h-full cursor-pointer transition-transform duration-700 group-hover:scale-[1.02]"
                  >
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
                  </div>
                  <button
                    type="button"
                    onClick={() => onTogglePlay(activeHeroRelease.id)}
                    aria-label={`${isHeroPlaying ? 'Pause' : 'Play'} preview of ${activeHeroRelease.title}`}
                    className="absolute right-0 bottom-0 w-14 h-14 bg-[#e18767] hover:bg-[#ffffff] text-[#060707] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    {isHeroPlaying ? (
                      <Pause className="w-6 h-6 fill-current" />
                    ) : (
                      <Play className="w-6 h-6 fill-current translate-x-[1px]" />
                    )}
                  </button>
                </div>

                <div className="flex flex-col gap-3 mt-auto">
                  <h1
                    id="hero-title"
                    className="font-display font-bold text-[clamp(2.2rem,4.4vw,3.9rem)] leading-[0.94] tracking-[-0.02em] text-[#ffffff] m-0 text-balance"
                  >
                    {activeHeroRelease.title}
                  </h1>

                  <p className="font-mono-code text-xs sm:text-[13px] uppercase tracking-[0.12em] text-[#6394d0] m-0">
                    {activeHeroRelease.artist} · {activeHeroRelease.genre} · {activeHeroRelease.bpm} BPM
                  </p>

                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#ffffff]/90 m-0 max-w-[54ch]">
                    {activeHeroRelease.note}
                  </p>

                  <div className="flex flex-wrap items-center gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => onTogglePlay(activeHeroRelease.id)}
                      className="inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 bg-[#e18767] hover:bg-[#ffffff] text-[#060707] font-mono-code text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {isHeroPlaying ? (
                        <>
                          <Pause className="w-4 h-4 fill-current" />
                          <span>Pause Preview</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4 fill-current" />
                          <span>Listen Now</span>
                        </>
                      )}
                    </button>

                    <a
                      href={heroStoreHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 min-h-[44px] px-5 py-2.5 bg-[#ffffff] hover:bg-[#6394d0] text-[#060707] font-mono-code text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>{activeHeroRelease.preorder ? 'Pre-Order' : 'Stream / Buy'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  {/* Live progress hairline */}
                  <div className="h-[3px] w-full bg-white/20 overflow-hidden mt-2">
                    <div
                      className="h-full bg-[#e18767] transition-[width] duration-150"
                      style={{ width: `${isHeroCurrent ? (preview.progress * 100).toFixed(2) : 0}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* 4-Slot Switcher Strip inside Hero Tile */}
              <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-white/20 bg-[#060707]">
                {heroFeatured.map((item, idx) => {
                  const active = idx === heroIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setHeroIndex(idx)}
                      className={`relative text-left px-3 py-3 border-r last:border-r-0 border-white/15 transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#e18767] text-[#060707]'
                          : 'bg-[#060707] text-[#ffffff]/80 hover:bg-[#1c7e81] hover:text-[#ffffff]'
                      }`}
                    >
                      <span className="block font-mono-code text-[10px] uppercase tracking-[0.1em] tabular-nums opacity-85">
                        {String(idx + 1).padStart(2, '0')} · {item.cat || 'OUT NOW'}
                      </span>
                      <span className="block font-display font-bold text-xs leading-tight mt-0.5 truncate">
                        {item.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </article>

            {/* TILE 2: WIDE 2-COL CORNFLOWER (#6394d0) — WAITING FOR YOU SINGLE & VIDEO */}
            <article className="md:col-span-2 lg:col-span-2 bg-[#6394d0] text-[#060707] flex flex-col justify-between overflow-hidden group">
              <div className="grid grid-cols-1 sm:grid-cols-5 flex-1">
                <div className="sm:col-span-3 p-5 sm:p-6 flex flex-col justify-between gap-4">
                  <div>
                    <div className="font-mono-code text-[11px] uppercase tracking-[0.14em] text-[#060707] mb-2 tabular-nums">
                      {waitingRel.date ? shortDate(waitingRel.date).toUpperCase() : 'DEC 05, 2026'} · {waitingRel.cat || 'TWNTY012'}
                    </div>
                    <h2 className="font-display font-bold text-[clamp(1.6rem,2.6vw,2.35rem)] leading-[0.98] tracking-[-0.018em] text-[#060707] m-0">
                      Waiting For You — Single &amp; Official Video
                    </h2>
                    <p className="text-[13.5px] leading-snug text-[#060707]/85 mt-3 mb-0">
                      {waitingRel.artist} drop their sun-drenched vocal house anthem alongside the full visual edit on @Studio25music.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => onTogglePlay(waitingRel.id)}
                      className="inline-flex items-center gap-1.5 min-h-[38px] px-4 py-2 bg-[#060707] hover:bg-[#ffffff] text-[#ffffff] hover:text-[#060707] font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {isWaitingPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                      <span>{isWaitingPlaying ? 'Pause' : 'Play Track'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => jumpTo('youtube')}
                      className="inline-flex items-center gap-1 font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] underline underline-offset-4 text-[#060707] hover:opacity-70 cursor-pointer whitespace-nowrap"
                    >
                      <span>Watch Video</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="sm:col-span-2 relative min-h-[200px] sm:min-h-full bg-[#060707] overflow-hidden">
                  <img
                    src={waitingVideo?.thumbnail || waitingRel.artwork || undefined}
                    alt={waitingVideo?.title || waitingRel.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>
            </article>

            {/* TILE 3: WIDE 2-COL SALMON (#e18767) — 7 New Artists Join Studio 25 */}
            <article className="md:col-span-2 lg:col-span-2 bg-[#e18767] text-[#060707] p-5 sm:p-6 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-2 font-mono-code text-[11px] uppercase tracking-[0.14em] text-[#060707] mb-3 tabular-nums">
                  <span>DEC 2026</span>
                  <span>ROSTER · SPOTIFY</span>
                </div>
                <div className="grid grid-cols-4 gap-1.5 mb-4 bg-[#060707] p-1.5">
                  {STUDIO_ARTISTS.slice(0, 4).map((artist) => (
                    <button
                      key={artist.id}
                      type="button"
                      onClick={() => jumpTo('artists')}
                      aria-label={`View ${artist.name}`}
                      className="aspect-square overflow-hidden bg-[#063439] block group cursor-pointer"
                    >
                      <img
                        src={artist.avatar}
                        alt={artist.name}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </button>
                  ))}
                </div>
                <h2 className="font-display font-bold text-[clamp(1.6rem,2.4vw,2.2rem)] leading-[0.98] tracking-[-0.018em] text-[#060707] m-0">
                  7 NEW ARTISTS JOIN STUDIO 25
                </h2>
                <p className="text-[13.5px] leading-snug text-[#060707]/85 mt-2 mb-0">
                  Brendan &amp; Dennis, Oliver Drift, Chris Peter&apos;s, Brendan Kinsella, Island Kings, James Blu &amp; Dead As Disko now stream directly on the roster.
                </p>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => jumpTo('artists')}
                  className="inline-flex items-center gap-2 min-h-[38px] px-4 py-2 bg-[#060707] hover:bg-[#ffffff] text-[#ffffff] hover:text-[#060707] font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Explore Our Artists</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>

            {/* TILE 4: SQUARE MEDIUM TEAL (#1c7e81) — REGENERATE */}
            <article className="bg-[#1c7e81] text-[#ffffff] flex flex-col justify-between overflow-hidden group">
              <div className="relative aspect-square bg-[#060707] overflow-hidden">
                <div onClick={() => onTogglePlay(regenerateRel.id)} className="w-full h-full cursor-pointer transition-transform duration-500 group-hover:scale-105">
                  <ReleaseCoverSVG
                    title={regenerateRel.title}
                    artist={regenerateRel.artist}
                    label={regenerateRel.label}
                    date={regenerateRel.date}
                    cat={regenerateRel.cat}
                    artwork={regenerateRel.artwork}
                    fallbackArtwork={regenerateRel.fallbackArtwork}
                    colors={regenerateRel.colors}
                  />
                </div>
                <button
                  type="button"
                  onClick={() => onTogglePlay(regenerateRel.id)}
                  aria-label={`Play ${regenerateRel.title}`}
                  className="absolute right-0 bottom-0 w-11 h-11 bg-[#060707] hover:bg-[#e18767] text-[#ffffff] hover:text-[#060707] flex items-center justify-center transition-colors cursor-pointer"
                >
                  {isRegenPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current translate-x-[1px]" />}
                </button>
              </div>
              <div className="p-4 sm:p-5 flex flex-col gap-1.5 flex-1">
                <span className="font-mono-code text-[10.5px] uppercase tracking-[0.12em] text-[#ffffff]/90 tabular-nums">
                  {regenerateRel.date ? shortDate(regenerateRel.date).toUpperCase() : 'NOV 28, 2026'} · {regenerateRel.cat || 'TWNTY011'}
                </span>
                <h3 className="font-display font-bold text-xl leading-[1.04] tracking-[-0.02em] text-[#ffffff] m-0">
                  {regenerateRel.title}
                </h3>
                <p className="text-xs text-[#ffffff]/90 m-0 mt-auto pt-1">{regenerateRel.artist}</p>
              </div>
            </article>

            {/* TILE 5: WIDE 2-COL BLACK (#060707) — BEACH DAY LAGOON 106 MIN MIX */}
            <article className="md:col-span-2 lg:col-span-2 bg-[#060707] text-[#ffffff] flex flex-col justify-between overflow-hidden group">
              <div className="relative aspect-[16/9] sm:aspect-[21/9] bg-[#063439] overflow-hidden">
                <img
                  src={lagoonVideo?.thumbnail}
                  alt={lagoonVideo?.title || 'Beach Day Lagoon Mix'}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <button
                  type="button"
                  onClick={() => jumpTo('youtube')}
                  aria-label="Watch Beach Day Lagoon mix"
                  className="absolute right-0 bottom-0 w-12 h-12 bg-[#e18767] hover:bg-[#ffffff] text-[#060707] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Play className="w-5 h-5 fill-current translate-x-[1px]" />
                </button>
              </div>
              <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <span className="font-mono-code text-[10.5px] uppercase tracking-[0.14em] text-[#6394d0] tabular-nums block mb-1.5">
                    {lagoonVideo ? formatYouTubeDate(lagoonVideo.publishedAt).toUpperCase() : 'YOUTUBE MIX'} · 106 MIN CHILL HOUSE
                  </span>
                  <h3 className="font-display font-bold text-[clamp(1.35rem,2.2vw,1.95rem)] leading-[1.02] tracking-[-0.02em] text-[#ffffff] m-0">
                    Beach Day Lagoon — Full DJ Mix
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => jumpTo('youtube')}
                  className="inline-flex items-center gap-1.5 font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] text-[#e18767] hover:text-[#ffffff] underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Watch Mix</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>

            {/* TILE 6: SQUARE WHITE BORDERED (#ffffff / #060707) — CHRISTMAS SINGLE */}
            <article className="bg-[#ffffff] text-[#060707] border-2 border-[#060707] flex flex-col justify-between overflow-hidden group">
              <div className="relative aspect-square bg-[#060707] overflow-hidden">
                <div onClick={() => onTogglePlay(christmasRel.id)} className="w-full h-full cursor-pointer transition-transform duration-500 group-hover:scale-105">
                  <ReleaseCoverSVG
                    title={christmasRel.title}
                    artist={christmasRel.artist}
                    label={christmasRel.label}
                    date={christmasRel.date}
                    cat={christmasRel.cat}
                    artwork={christmasRel.artwork}
                    fallbackArtwork={christmasRel.fallbackArtwork}
                    colors={christmasRel.colors}
                  />
                </div>
                <button
                  type="button"
                  onClick={() => onTogglePlay(christmasRel.id)}
                  aria-label={`Play ${christmasRel.title}`}
                  className="absolute right-0 bottom-0 w-11 h-11 bg-[#e18767] hover:bg-[#060707] text-[#060707] hover:text-[#ffffff] flex items-center justify-center transition-colors cursor-pointer"
                >
                  {isXmasPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current translate-x-[1px]" />}
                </button>
              </div>
              <div className="p-4 sm:p-5 flex flex-col gap-1.5 flex-1">
                <span className="font-mono-code text-[10.5px] uppercase tracking-[0.12em] text-[#060707]/80 tabular-nums">
                  {christmasRel.date ? shortDate(christmasRel.date).toUpperCase() : 'NOV 25, 2026'} · {christmasRel.cat || 'TWNTY010'}
                </span>
                <h3 className="font-display font-bold text-lg leading-[1.06] tracking-[-0.02em] text-[#060707] m-0">
                  {christmasRel.title}
                </h3>
                <p className="text-xs text-[#060707]/80 m-0 mt-auto pt-1">{christmasRel.artist}</p>
              </div>
            </article>

            {/* TILE 7: SQUARE CORNFLOWER (#6394d0) — CAROUSEL #1 CHART */}
            <article className="bg-[#6394d0] text-[#060707] p-5 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-2 font-mono-code text-[10.5px] uppercase tracking-[0.12em] text-[#060707] mb-3 tabular-nums">
                  <span>{carouselRel.date ? shortDate(carouselRel.date).toUpperCase() : 'OCT 09, 2026'}</span>
                  <span>#1 CHART</span>
                </div>
                <div className="aspect-square w-full overflow-hidden bg-[#060707] mb-3 relative group">
                  <div onClick={() => onTogglePlay(carouselRel.id)} className="w-full h-full cursor-pointer transition-transform duration-500 group-hover:scale-105">
                    <ReleaseCoverSVG
                      title={carouselRel.title}
                      artist={carouselRel.artist}
                      label={carouselRel.label}
                      date={carouselRel.date}
                      cat={carouselRel.cat}
                      artwork={carouselRel.artwork}
                      fallbackArtwork={carouselRel.fallbackArtwork}
                      colors={carouselRel.colors}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => onTogglePlay(carouselRel.id)}
                    aria-label={`Play ${carouselRel.title}`}
                    className="absolute right-0 bottom-0 w-10 h-10 bg-[#060707] text-[#ffffff] hover:bg-[#ffffff] hover:text-[#060707] flex items-center justify-center cursor-pointer"
                  >
                    {isCarouselPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current translate-x-[1px]" />}
                  </button>
                </div>
                <h3 className="font-display font-bold text-xl leading-[1.04] tracking-[-0.02em] text-[#060707] m-0">
                  {carouselRel.title}
                </h3>
                <p className="text-xs font-medium text-[#060707]/85 m-0 mt-1">{carouselRel.artist}</p>
              </div>
            </article>

            {/* TILE 8: SQUARE DEEP TEAL (#063439) — TOTO AFRICA REMIX */}
            <article className="bg-[#063439] text-[#ffffff] flex flex-col justify-between overflow-hidden group">
              <div className="relative aspect-square bg-[#060707] overflow-hidden">
                <img
                  src={africaVideo?.thumbnail}
                  alt={africaVideo?.title || 'Tropical House Remix'}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <button
                  type="button"
                  onClick={() => jumpTo('youtube')}
                  aria-label="Open video on YouTube section"
                  className="absolute right-0 bottom-0 w-10 h-10 bg-[#e18767] hover:bg-[#ffffff] text-[#060707] flex items-center justify-center cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current translate-x-[1px]" />
                </button>
              </div>
              <div className="p-5 flex flex-col gap-1.5 flex-1">
                <span className="font-mono-code text-[10.5px] uppercase tracking-[0.12em] text-[#e18767] tabular-nums">
                  {africaVideo ? formatYouTubeDate(africaVideo.publishedAt).toUpperCase() : 'YOUTUBE'} · {africaVideo ? formatYouTubeViews(africaVideo.views).toUpperCase() : 'MIX'}
                </span>
                <h3 className="font-display font-bold text-lg leading-[1.06] tracking-[-0.02em] text-[#ffffff] m-0 line-clamp-2">
                  {africaVideo?.title || 'Toto — Africa (Tropical Remix)'}
                </h3>
                <button
                  type="button"
                  onClick={() => jumpTo('youtube')}
                  className="text-left font-mono-code text-[11px] uppercase tracking-[0.1em] text-[#6394d0] hover:text-[#ffffff] underline underline-offset-4 mt-auto pt-2 cursor-pointer"
                >
                  Watch Video →
                </button>
              </div>
            </article>

            {/* TILE 9: SQUARE SALMON (#e18767) — SUNSET GROOVE */}
            <article className="bg-[#e18767] text-[#060707] p-5 flex flex-col justify-between gap-3">
              <div>
                <div className="flex items-center justify-between gap-2 font-mono-code text-[10.5px] uppercase tracking-[0.12em] text-[#060707] mb-3 tabular-nums">
                  <span>{sunsetRel.date ? shortDate(sunsetRel.date).toUpperCase() : 'OCT 23, 2026'}</span>
                  <span>{sunsetRel.cat || 'TWNTY009'}</span>
                </div>
                <div className="aspect-square w-full overflow-hidden bg-[#060707] mb-3 relative group">
                  <div onClick={() => onTogglePlay(sunsetRel.id)} className="w-full h-full cursor-pointer transition-transform duration-500 group-hover:scale-105">
                    <ReleaseCoverSVG
                      title={sunsetRel.title}
                      artist={sunsetRel.artist}
                      label={sunsetRel.label}
                      date={sunsetRel.date}
                      cat={sunsetRel.cat}
                      artwork={sunsetRel.artwork}
                      fallbackArtwork={sunsetRel.fallbackArtwork}
                      colors={sunsetRel.colors}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => onTogglePlay(sunsetRel.id)}
                    aria-label={`Play ${sunsetRel.title}`}
                    className="absolute right-0 bottom-0 w-10 h-10 bg-[#060707] text-[#ffffff] hover:bg-[#ffffff] hover:text-[#060707] flex items-center justify-center cursor-pointer"
                  >
                    {isSunsetPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current translate-x-[1px]" />}
                  </button>
                </div>
                <h3 className="font-display font-bold text-xl leading-[1.04] tracking-[-0.02em] text-[#060707] m-0">
                  {sunsetRel.title}
                </h3>
                <p className="text-xs font-medium text-[#060707]/85 m-0 mt-1">{sunsetRel.artist}</p>
              </div>
            </article>

            {/* TILE 10: SQUARE MEDIUM TEAL (#1c7e81) — STUDIO25 TYPOGRAPHIC PROMO TILE */}
            <article className="bg-[#1c7e81] text-[#ffffff] p-5 sm:p-6 flex flex-col justify-between gap-4">
              <div>
                <span className="font-mono-code text-[10.5px] uppercase tracking-[0.14em] text-[#ffffff] block mb-3">
                  CODE: STUDIO25 · ALWAYS ON
                </span>
                <h3 className="font-display font-bold text-[clamp(2rem,3vw,2.6rem)] leading-[0.94] tracking-[-0.02em] text-[#ffffff] m-0">
                  25% Off Everything — We Are Studio 25
                </h3>
              </div>
              <div>
                <p className="text-[13px] leading-relaxed text-[#ffffff]/90 m-0 mb-4">
                  Full production, ghost production, vocal tuning, mixing, mastering &amp; artwork.
                </p>
                <button
                  type="button"
                  onClick={() => jumpTo('production')}
                  className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 bg-[#060707] hover:bg-[#e18767] text-[#ffffff] hover:text-[#060707] font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer"
                >
                  <span>Calculate Price</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 2. DISCOGRAPHY / ALL RELEASES — COLOR-BLOCKED FLAT SLEEVE GRID */}
      <section
        id="sound"
        aria-labelledby="sound-heading"
        className="py-16 sm:py-24 bg-[#ffffff] text-[#060707] border-t-2 border-[#060707]"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b-2 border-[#060707] mb-8">
            <div>
              <p className="font-mono-code text-[11px] uppercase tracking-[0.18em] text-[#063439] font-semibold m-0">
                DISCOGRAPHY · FIVE INDEPENDENT IMPRINTS
              </p>
              <h2
                id="sound-heading"
                className="font-display font-bold text-[clamp(2.4rem,4.8vw,4rem)] leading-[0.96] tracking-[-0.02em] text-[#060707] mt-1.5 mb-2"
              >
                Releases{' '}
                <span className="font-mono-code text-xl sm:text-2xl font-medium text-[#1c7e81] tabular-nums">
                  ({releaseTab === 'upcoming' ? PIPELINE.length : filteredTabReleases.length})
                </span>
              </h2>
              <p className="text-[15px] text-[#060707]/80 max-w-[56ch] m-0">
                Search by title, artist, or catalog code, filter by label, and press play on any
                color-blocked sleeve.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <a
                href={CONFIG.beatportLabel}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 border-2 border-[#060707] bg-[#ffffff] hover:bg-[#063439] hover:text-[#ffffff] font-mono-code text-[11px] font-semibold uppercase tracking-[0.08em] text-[#060707] transition-colors whitespace-nowrap"
              >
                <span>TWNTY5</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={CONFIG.beatportFunkyGorilla}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 border-2 border-[#060707] bg-[#ffffff] hover:bg-[#6394d0] font-mono-code text-[11px] font-semibold uppercase tracking-[0.08em] text-[#060707] transition-colors whitespace-nowrap"
              >
                <span>Funky Gorilla</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={CONFIG.spotifyArtist}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 border-2 border-[#060707] bg-[#ffffff] hover:bg-[#e18767] font-mono-code text-[11px] font-semibold uppercase tracking-[0.08em] text-[#060707] transition-colors whitespace-nowrap"
              >
                <span>Spotify</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="#/releases"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#/releases');
                }}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 bg-[#060707] text-[#ffffff] hover:bg-[#1c7e81] font-mono-code text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors whitespace-nowrap"
              >
                <span>Table View</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Search Input & Label Filter Tabs */}
          <div className="mb-9 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="relative w-full sm:max-w-[420px]">
                <Search
                  className="w-4 h-4 text-[#060707] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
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
                  className="w-full min-h-[44px] pl-10 pr-9 py-2 border-2 border-[#060707] bg-[#ffffff] text-sm text-[#060707] placeholder:text-[#060707]/55 focus:outline-none focus:bg-[#f4f7fa]"
                />
                {searchTerm && (
                  <button
                    type="button"
                    onClick={() => setSearchTerm('')}
                    aria-label="Clear release search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#060707] hover:text-[#1c7e81] p-1 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {releaseTab !== 'upcoming' && (
                <span className="font-mono-code text-xs uppercase tracking-[0.08em] text-[#060707] tabular-nums">
                  SHOWING {displayedReleases.length} OF {filteredTabReleases.length}
                </span>
              )}
            </div>

            <div className="flex flex-wrap border-2 border-[#060707] bg-[#ffffff]">
              {(
                [
                  ['all', `All Labels (${LABEL_CATALOG_RELEASES.length})`],
                  ['twnty5', `TWNTY5 (${RELEASES.length})`],
                  ['funky-gorilla', `Funky Gorilla (${FUNKY_GORILLA_RELEASES.length})`],
                  ['relex', `RE-LEX (${RELEX_RELEASES.length})`],
                  ['peppermint', `Peppermint (${PEPPERMINT_RELEASES.length})`],
                  ['b8', `B8 Records (${B8_RELEASES.length})`],
                  ['spotify', `Spotify (${JUST_DENNIS_SPOTIFY_TRACKS.length})`],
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
                  className={`font-mono-code text-[11px] font-semibold uppercase tracking-[0.06em] px-3.5 py-2.5 border-r border-b sm:border-b-0 last:border-r-0 border-[#060707]/20 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    releaseTab === key
                      ? 'bg-[#063439] text-[#ffffff]'
                      : 'text-[#060707] hover:bg-[#e18767]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {releaseTab === 'upcoming' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {PIPELINE.map((item, idx) => {
                const tile = LABEL_TILE_THEMES[idx % 4];
                return (
                  <article
                    key={item.id}
                    className={`${tile.bg} ${tile.text} flex flex-col`}
                  >
                    <div className="aspect-square bg-[#060707]">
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
                    <div className="p-4 sm:p-5 flex flex-col gap-1.5 flex-1">
                      <div className={`font-mono-code text-[10.5px] uppercase tracking-[0.12em] tabular-nums ${tile.meta}`}>
                        <span>{item.status === 'coming' ? 'COMING SOON' : 'TBC'}</span>
                        {item.cat ? ` · ${item.cat}` : ''}
                        {` · ${item.date ? (formatDate(item.date) || '2027').toUpperCase() : '2027'}`}
                      </div>
                      <h3 className={`font-display font-bold text-xl leading-[1.06] m-0 ${tile.text}`}>
                        {item.title}
                      </h3>
                      {item.artist && (
                        <p className={`text-xs font-medium m-0 ${tile.body}`}>{item.artist}</p>
                      )}
                      <p className={`text-[13px] leading-relaxed m-0 mt-1 ${tile.body}`}>{item.note}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : filteredTabReleases.length === 0 ? (
            <div className="border-2 border-[#060707] bg-[#6394d0] text-[#060707] p-10 text-center">
              <p className="font-display font-bold text-2xl m-0 mb-4">
                No releases match “{searchTerm}”.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchTerm('');
                  setReleaseTab('all');
                }}
                className="font-mono-code text-xs font-semibold uppercase tracking-[0.12em] bg-[#060707] text-[#ffffff] px-6 py-3 cursor-pointer"
              >
                Reset search &amp; filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {displayedReleases.map((rel, idx) => (
                  <ReleaseCard
                    key={rel.id}
                    release={rel}
                    colorIndex={idx}
                    isCurrent={preview.currentId === rel.id}
                    isPlaying={preview.playing}
                    progress={preview.currentId === rel.id ? preview.progress : 0}
                    onTogglePlay={onTogglePlay}
                  />
                ))}
              </div>

              {filteredTabReleases.length > PAGE_SIZE_INITIAL && (
                <div className="mt-10 flex items-center justify-between gap-4 flex-wrap">
                  <div className="flex flex-wrap items-center gap-3">
                    {visibleCount < filteredTabReleases.length && (
                      <button
                        type="button"
                        onClick={() => setVisibleCount((c) => c + PAGE_SIZE_STEP)}
                        className="inline-flex items-center gap-1.5 min-h-[44px] px-6 py-2.5 bg-[#060707] hover:bg-[#1c7e81] text-[#ffffff] font-mono-code text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors cursor-pointer"
                      >
                        <span>
                          Load {Math.min(PAGE_SIZE_STEP, filteredTabReleases.length - visibleCount)} More
                        </span>
                        <ChevronDown className="w-3.5 h-3.5" />
                      </button>
                    )}

                    {visibleCount < filteredTabReleases.length && (
                      <button
                        type="button"
                        onClick={() => setVisibleCount(filteredTabReleases.length)}
                        className="inline-flex items-center gap-1.5 min-h-[44px] px-5 py-2.5 border-2 border-[#060707] bg-[#ffffff] hover:bg-[#6394d0] font-mono-code text-[11px] font-semibold uppercase tracking-[0.1em] text-[#060707] transition-colors cursor-pointer"
                      >
                        <span>Show All ({filteredTabReleases.length})</span>
                      </button>
                    )}

                    {visibleCount > PAGE_SIZE_INITIAL && (
                      <button
                        type="button"
                        onClick={() => setVisibleCount(PAGE_SIZE_INITIAL)}
                        className="inline-flex items-center gap-1.5 min-h-[44px] px-5 py-2.5 border-2 border-[#060707] bg-[#ffffff] hover:bg-[#e18767] font-mono-code text-[11px] font-semibold uppercase tracking-[0.1em] text-[#060707] transition-colors cursor-pointer"
                      >
                        <span>Collapse to 12</span>
                        <ChevronUp className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  <span className="font-mono-code text-xs uppercase tracking-[0.08em] text-[#060707] tabular-nums">
                    {displayedReleases.length} / {filteredTabReleases.length} LOADED
                  </span>
                </div>
              )}
            </>
          )}

          {/* Spotify Top 10 & Beatport Chart Split + Koh Samui Story */}
          <div className="mt-16 pt-14 border-t-2 border-[#060707] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
                <div>
                  <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1c7e81] m-0">
                    {chartSource === 'spotify'
                      ? 'SPOTIFY ARTIST CATALOGUE · JUST DENNIS'
                      : 'TWNTY5 RECORDS · BEATPORT #25645'}
                  </p>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.02em] text-[#060707] mt-1.5 mb-0">
                    {chartSource === 'spotify'
                      ? 'Just Dennis — All 10 Songs'
                      : 'Beatport Top Tracks'}
                  </h3>
                </div>

                <div className="inline-flex border-2 border-[#060707] bg-[#ffffff]">
                  <button
                    type="button"
                    onClick={() => setChartSource('spotify')}
                    className={`font-mono-code text-[11px] font-semibold uppercase tracking-[0.06em] px-3.5 py-2 transition-colors cursor-pointer whitespace-nowrap ${
                      chartSource === 'spotify'
                        ? 'bg-[#060707] text-[#ffffff]'
                        : 'text-[#060707] hover:bg-[#e18767]'
                    }`}
                  >
                    Spotify (10)
                  </button>
                  <button
                    type="button"
                    onClick={() => setChartSource('beatport')}
                    className={`font-mono-code text-[11px] font-semibold uppercase tracking-[0.06em] px-3.5 py-2 transition-colors cursor-pointer whitespace-nowrap ${
                      chartSource === 'beatport'
                        ? 'bg-[#060707] text-[#ffffff]'
                        : 'text-[#060707] hover:bg-[#e18767]'
                    }`}
                  >
                    Beatport Top
                  </button>
                </div>
              </div>

              <div className="border-2 border-[#060707] bg-[#ffffff]">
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
                        className={`flex items-center gap-3.5 px-3.5 sm:px-5 py-3 border-b last:border-b-0 border-[#060707]/15 transition-colors ${
                          isRowCurrent ? 'bg-[#e18767] text-[#060707]' : 'hover:bg-[#f4f7fa]'
                        }`}
                      >
                        <span className="font-mono-code text-xs font-semibold text-[#060707] w-6 shrink-0 tabular-nums">
                          {String(
                            chartSource === 'spotify' ? idx + 1 : (track.topRank ?? idx + 1)
                          ).padStart(2, '0')}
                        </span>

                        <div className="w-10 h-10 overflow-hidden shrink-0 border border-[#060707] bg-[#060707]">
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
                            className="text-left font-display font-bold text-sm sm:text-base leading-tight text-[#060707] hover:underline m-0 truncate block w-full cursor-pointer"
                          >
                            {track.title}
                          </button>
                          <p className="text-xs text-[#060707]/75 m-0 truncate mt-0.5 tabular-nums">
                            {track.artist}
                            {track.duration
                              ? ` · ${track.duration}`
                              : ` · ${track.genre} · ${track.bpm} BPM`}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <span className="hidden sm:inline font-mono-code text-xs font-semibold text-[#060707] tabular-nums">
                            {chartSource === 'spotify' ? track.duration : track.price}
                          </span>
                          <button
                            type="button"
                            onClick={() => onTogglePlay(track.id)}
                            aria-label={`${isRowPlaying ? 'Pause' : 'Play'} ${track.title}`}
                            className={`w-9 h-9 flex items-center justify-center border-2 border-[#060707] transition-colors cursor-pointer ${
                              isRowCurrent
                                ? 'bg-[#060707] text-[#ffffff]'
                                : 'bg-[#ffffff] text-[#060707] hover:bg-[#060707] hover:text-[#ffffff]'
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
                            className="hidden sm:inline-flex items-center gap-1 font-mono-code text-[11px] font-semibold uppercase text-[#060707] hover:underline px-2 py-1.5"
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

            {/* Right: About Story (#e18767 Salmon) & Channels (#063439 Deep Teal) */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              <div className="bg-[#e18767] text-[#060707] p-7 sm:p-8">
                <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.16em] text-[#060707] m-0">
                  THE STORY · KOH SAMUI
                </p>
                <h3 className="font-display font-bold text-3xl text-[#060707] mt-2 mb-3 leading-[1.0]">
                  Amsterdam to Ibiza to Koh Samui.
                </h3>
                <p className="text-sm leading-relaxed text-[#060707]/90 m-0 mb-6">
                  {STUDIO_STORY.body}
                </p>
                {CONFIG.emails.general && (
                  <a
                    href={`mailto:${CONFIG.emails.general}`}
                    className="inline-flex items-center gap-2 font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] bg-[#060707] text-[#ffffff] px-5 py-3 hover:bg-[#ffffff] hover:text-[#060707] transition-colors whitespace-nowrap"
                  >
                    <span>{CONFIG.emails.general}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>

              <div className="bg-[#063439] text-[#ffffff] p-7 sm:p-8">
                <BrandLogo variant="dark" size="header" className="mb-3" />
                <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6394d0] m-0">
                  STREAMING &amp; CHANNELS
                </p>
                <h3 className="font-display font-bold text-2xl text-[#ffffff] mt-2 mb-4">
                  @Studio25music
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => jumpTo('youtube')}
                    className="inline-flex items-center gap-2 bg-[#e18767] hover:bg-[#ffffff] text-[#060707] font-mono-code text-[11px] font-semibold uppercase tracking-[0.1em] px-4 py-2.5 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Youtube className="w-4 h-4" />
                    <span>Watch All Videos</span>
                  </button>
                  <a
                    href={CONFIG.spotifyArtist}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border-2 border-[#ffffff]/40 hover:border-[#6394d0] hover:bg-[#6394d0] hover:text-[#060707] text-[#ffffff] font-mono-code text-[11px] font-semibold uppercase tracking-[0.1em] px-4 py-2.5 transition-colors whitespace-nowrap"
                  >
                    <span>Spotify</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={CONFIG.beatportLabel}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border-2 border-[#ffffff]/40 hover:border-[#1c7e81] hover:bg-[#1c7e81] text-[#ffffff] font-mono-code text-[11px] font-semibold uppercase tracking-[0.1em] px-4 py-2.5 transition-colors whitespace-nowrap"
                  >
                    <span>Beatport</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ARTISTS ROSTER, RELEASES & NEW ARTISTS */}
      <ArtistsSection preview={preview} onTogglePlay={onTogglePlay} />

      {/* 4. VIDEOS ARCHIVE (@Studio25music — ALL 13 UPLOADS) */}
      <YouTubeSection />

      {/* 5. DEAD OCEANS SALMON SUBSCRIBE BAND */}
      <NewsletterSection onToast={onToast} />

      {/* 6. INDEPENDENT LABEL FAMILY & DIVISIONS */}
      <section
        id="labels"
        aria-labelledby="labels-heading"
        className="py-16 sm:py-24 bg-[#ffffff] text-[#060707] border-t-2 border-[#060707]"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b-2 border-[#060707] mb-10">
            <div>
              <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1c7e81] m-0">
                LABEL FAMILY · GLOBAL DISTRIBUTION
              </p>
              <h2
                id="labels-heading"
                className="font-display font-bold text-[clamp(2.4rem,4.8vw,4rem)] leading-[0.96] tracking-[-0.02em] text-[#060707] mt-1.5 mb-0"
              >
                Labels
              </h2>
            </div>
            <p className="text-sm text-[#060707]/80 max-w-[44ch] m-0">
              Five independent record labels with distinct musical identities and worldwide digital
              distribution.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-12">
            {LABELS.map((lab, idx) => {
              const t = LABEL_TILE_THEMES[idx % LABEL_TILE_THEMES.length];
              return (
                <article
                  key={lab.id}
                  className={`${t.bg} ${t.text} p-6 flex flex-col justify-between gap-5`}
                >
                  <div>
                    <span className="inline-flex w-11 h-11 bg-[#ffffff] border-2 border-[#060707] items-center justify-center mb-4">
                      <LabelMarkSVG mark={lab.mark} />
                    </span>
                    <h3 className={`font-display font-bold text-xl m-0 mb-1.5 ${t.text}`}>
                      {lab.name}
                    </h3>
                    <p className={`font-mono-code text-[10.5px] uppercase tracking-[0.08em] m-0 mb-2.5 leading-relaxed ${t.meta}`}>
                      {lab.focus}
                    </p>
                    <p className={`text-sm leading-relaxed m-0 ${t.body}`}>{lab.sound}</p>
                  </div>

                  <div className="pt-4 border-t border-current/20 flex items-center justify-between gap-2">
                    {lab.url ? (
                      <a
                        href={lab.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1 font-mono-code text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors ${t.link}`}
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
                        className={`inline-flex items-center gap-1 font-mono-code text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors cursor-pointer ${t.link}`}
                      >
                        Catalogue <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                    {lab.beatportId && (
                      <span className={`font-mono-code text-[11px] tabular-nums opacity-85 ${t.text}`}>
                        #{lab.beatportId}
                      </span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* 4 Studio 25 Divisions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-2 border-[#060707]">
            {COMPANY_DIVISIONS.map((div) => (
              <div
                key={div.id}
                className="border-r border-b lg:border-b-0 last:border-r-0 border-[#060707] bg-[#ffffff] p-6"
              >
                <span className="font-mono-code text-xs font-semibold text-[#1c7e81]">{div.num}</span>
                <h3 className="font-display font-bold text-xl text-[#060707] mt-1.5 mb-1.5">
                  {div.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#060707]/80 m-0">{div.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. MUSIC PRODUCTION & 25% STUDIO25 OFFER CALCULATOR */}
      <section
        id="production"
        aria-labelledby="production-heading"
        className="py-16 sm:py-24 bg-[#ffffff] text-[#060707] border-t-2 border-[#060707]"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.18em] text-[#063439] m-0">
                MUSIC PRODUCTION &amp; ARTIST SERVICES
              </p>
              <h2
                id="production-heading"
                className="font-display font-bold text-[clamp(2.4rem,4.5vw,3.8rem)] leading-[0.96] tracking-[-0.02em] text-[#060707] mt-2 mb-0"
              >
                Your Music. Our Expertise.
              </h2>
            </div>
            <p className="text-[15px] text-[#060707]/80 max-w-[48ch] m-0">
              Everything music under one roof — from ghost production, mixing and mastering to cover
              artwork and global label distribution.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {PRODUCTION_PROCESS.map(([num, title, desc], idx) => {
              const t = LABEL_TILE_THEMES[idx % 4];
              return (
                <div key={num} className={`${t.bg} ${t.text} p-6 sm:p-7`}>
                  <span className={`font-mono-code text-xs font-semibold tracking-[0.12em] ${t.meta}`}>
                    {num}
                  </span>
                  <h3 className={`font-display font-bold text-xl mt-2.5 mb-2 ${t.text}`}>
                    {title}
                  </h3>
                  <p className={`text-sm leading-relaxed m-0 ${t.body}`}>{desc}</p>
                </div>
              );
            })}
          </div>

          <div id="introductory-offer" className="mb-10">
            <OfferCalculator
              onNavigate={() => jumpTo('contact')}
              onToast={onToast}
              onCopyOffer={handleOfferApply}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-2 border-[#060707]">
            {SERVICE_DIVISIONS.map((div) => (
              <article
                key={div.id}
                className="bg-[#ffffff] border-r border-b lg:border-b-0 last:border-r-0 border-[#060707] p-6 flex flex-col justify-between gap-4 hover:bg-[#6394d0]/15 transition-colors"
              >
                <div>
                  <span className="font-mono-code text-xs font-semibold text-[#1c7e81]">{div.num}</span>
                  <h3 className="font-display font-bold text-xl text-[#060707] mt-1.5 mb-2">
                    {div.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#060707]/80 m-0">{div.description}</p>
                </div>
                <div className="pt-3 border-t border-[#060707]/15">
                  <button
                    type="button"
                    onClick={() => jumpTo('contact')}
                    className="inline-flex items-center gap-1.5 font-mono-code text-[11px] font-semibold uppercase tracking-[0.1em] text-[#060707] hover:text-[#1c7e81] transition-colors cursor-pointer"
                  >
                    {div.ctaLabel} <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. LABEL PRESS KIT & BRAND ASSETS */}
      <PressKitSection onToast={onToast} />

      {/* 9. DIRECT A&R, PRODUCTION & BOOKING DESK */}
      <BookingDeskSection prefillOfferCode={copiedOfferCode} onToast={onToast} />
    </>
  );
};

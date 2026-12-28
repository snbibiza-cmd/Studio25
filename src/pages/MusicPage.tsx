import React, { useMemo, useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp, Pause, Play, Search, X, Youtube } from 'lucide-react';
import { STUDIO_ARTISTS } from '../data/artistsData';
import {
  B8_RELEASES,
  CONFIG,
  FUNKY_GORILLA_RELEASES,
  LABEL_CATALOG_RELEASES,
  LABELS,
  PEPPERMINT_RELEASES,
  RELEX_RELEASES,
  RELEASES,
  shortDate,
} from '../data/studioData';
import { YOUTUBE_VIDEOS, formatYouTubeDate } from '../data/youtubeData';
import { PreviewState } from '../lib/audioPreview';
import { ArtistsSection } from '../components/ArtistsSection';
import { PayhipShopSection } from '../components/PayhipShopSection';
import { PlatformsRow } from '../components/PlatformsRow';
import { LabelMarkSVG, ReleaseCoverSVG } from '../components/Artwork';
import { ReleaseCard } from '../components/ReleaseCard';
import { YouTubeSection } from '../components/YouTubeSection';

interface MusicPageProps {
  onNavigate: (to: string) => void;
  preview: PreviewState;
  onTogglePlay: (id: string) => void;
}

type MusicFilter = 'all' | 'twnty5' | 'funky-gorilla' | 'relex' | 'peppermint' | 'b8';

const PAGE_SIZE_INITIAL = 12;
const PAGE_SIZE_STEP = 24;

const LABEL_TILE_THEMES = [
  { bg: 'bg-[#25282B]', text: 'text-[#F3F0E9]', meta: 'text-[#B69A70]', body: 'text-[#F3F0E9]/80', link: 'text-[#F3F0E9] hover:text-[#B69A70]' },
  { bg: 'bg-[#DCE5E8]', text: 'text-[#25282B]', meta: 'text-[#25282B]/75', body: 'text-[#25282B]/80', link: 'text-[#25282B] hover:opacity-70' },
  { bg: 'bg-[#FFFFFF]', text: 'text-[#25282B]', meta: 'text-[#8C7046]', body: 'text-[#25282B]/75', link: 'text-[#25282B] hover:text-[#8C7046]' },
  { bg: 'bg-[#E9E2D4]', text: 'text-[#25282B]', meta: 'text-[#8C7046]', body: 'text-[#25282B]/80', link: 'text-[#25282B] hover:opacity-70' },
  { bg: 'bg-[#1D2022]', text: 'text-[#F3F0E9]', meta: 'text-[#DCE5E8]', body: 'text-[#F3F0E9]/80', link: 'text-[#B69A70] hover:text-[#F3F0E9]' },
];

export const MusicPage: React.FC<MusicPageProps> = ({
  onNavigate,
  preview,
  onTogglePlay,
}) => {
  const [filter, setFilter] = useState<MusicFilter>('all');
  const [search, setSearch] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE_INITIAL);

  const findRelease = (pattern: RegExp, fallbackIdx: number) =>
    RELEASES.find((r) => pattern.test(`${r.title} ${r.cat || ''}`)) || RELEASES[fallbackIdx] || RELEASES[0];

  const waitingRel = useMemo(() => findRelease(/waiting for you|twnty012/i, 1), []);
  const regenerateRel = useMemo(() => findRelease(/regenerate|twnty011/i, 2), []);
  const christmasRel = useMemo(() => findRelease(/christmas|twnty010/i, 3), []);
  const carouselRel = useMemo(() => findRelease(/carousel|twnty007/i, 4), []);

  const waitingVideo = YOUTUBE_VIDEOS.find((v) => v.id === 'x1iq2---5zA') || YOUTUBE_VIDEOS[0];
  const lagoonVideo = YOUTUBE_VIDEOS.find((v) => v.id === 'LM3P0WWI658') || YOUTUBE_VIDEOS[1];

  const sourceList = useMemo(() => {
    if (filter === 'twnty5') return RELEASES;
    if (filter === 'funky-gorilla') return FUNKY_GORILLA_RELEASES;
    if (filter === 'relex') return RELEX_RELEASES;
    if (filter === 'peppermint') return PEPPERMINT_RELEASES;
    if (filter === 'b8') return B8_RELEASES;
    return LABEL_CATALOG_RELEASES;
  }, [filter]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return sourceList;
    return sourceList.filter((r) =>
      `${r.title} ${r.artist} ${r.label} ${r.genre} ${r.cat || ''}`.toLowerCase().includes(q)
    );
  }, [sourceList, search]);

  const activeLabelMeta = useMemo(
    () => (filter === 'all' ? null : LABELS.find((l) => l.id === filter) || null),
    [filter]
  );

  const displayed = useMemo(
    () => (filter === 'all' ? filtered.slice(0, visibleCount) : filtered.slice(0, 6)),
    [filtered, filter, visibleCount]
  );

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="bg-[#F3F0E9] text-[#25282B]">
      {/* 1. ORIGINAL MUSIC PAGE BENTO HERO */}
      <section className="pt-8 sm:pt-12 pb-12 sm:pb-16 border-b border-[#25282B]/12">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-7 border-b border-[#25282B]/12 mb-8">
            <div>
              <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8C7046] m-0">
                STUDIO25 · Amsterdam · Ibiza · Beyond
              </p>
              <h1 className="font-display font-semibold text-[clamp(2.5rem,5vw,4.2rem)] leading-[0.98] tracking-[-0.02em] text-[#25282B] mt-2 mb-2">
                Music
              </h1>
              <p className="text-[15.5px] text-[#25282B]/75 max-w-[56ch] m-0">
                Releases, artists, videos and imprints across TWNTY5 Records, Funky Gorilla Records,
                RE-LEX Records, Peppermint Clubbing Records and B8 Records.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                ['Releases', 'releases'],
                ['Artists', 'artists'],
                ['Videos', 'videos'],
                ['Labels', 'labels'],
              ].map(([label, id]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => jumpTo(id)}
                  className="inline-flex items-center min-h-[40px] px-4 py-2 rounded-lg border border-[#25282B]/15 bg-[#FFFFFF] hover:bg-[#25282B] text-[#25282B] hover:text-[#F3F0E9] font-mono-code text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors cursor-pointer whitespace-nowrap shadow-[0_2px_8px_rgba(37,40,43,0.04)]"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Tile 1: Waiting For You (2 cols wide) */}
            <article className="md:col-span-2 bg-[#DCE5E8] text-[#25282B] border border-[#25282B]/10 rounded-2xl shadow-[0_8px_24px_rgba(37,40,43,0.06)] grid grid-cols-1 sm:grid-cols-5 overflow-hidden group">
              <div className="sm:col-span-3 p-6 flex flex-col justify-between gap-4">
                <div>
                  <div className="font-mono-code text-[11px] uppercase tracking-[0.14em] text-[#25282B]/70 mb-2 tabular-nums">
                    {waitingRel.date ? shortDate(waitingRel.date).toUpperCase() : 'NEW SINGLE'}
                    {waitingRel.cat ? ` · ${waitingRel.cat}` : ''}
                  </div>
                  <h2 className="font-display font-semibold text-[clamp(1.5rem,2.4vw,2.1rem)] leading-[1.06] tracking-[-0.015em] m-0">
                    Waiting For You — Single &amp; Official Video
                  </h2>
                  <p className="text-[13.5px] leading-relaxed text-[#25282B]/80 mt-2.5 mb-0">
                    {waitingRel.artist} — streaming alongside the official visual edit on
                    @Studio25music.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => onTogglePlay(waitingRel.id)}
                    className="inline-flex items-center gap-1.5 min-h-[38px] px-4 py-2 rounded-lg bg-[#25282B] hover:bg-[#B69A70] text-[#F3F0E9] hover:text-[#25282B] font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer"
                  >
                    {preview.currentId === waitingRel.id && preview.playing ? (
                      <>
                        <Pause className="w-3.5 h-3.5 fill-current" />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>Play Track</span>
                      </>
                    )}
                  </button>
                  {waitingRel.storeUrl && (
                    <a
                      href={waitingRel.storeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 min-h-[38px] px-4 py-2 rounded-lg bg-[#B69A70] hover:bg-[#25282B] text-[#25282B] hover:text-[#F3F0E9] font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors whitespace-nowrap"
                    >
                      <span>{waitingRel.storeName || 'Download'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => jumpTo('videos')}
                    className="inline-flex items-center gap-1 font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] underline underline-offset-4 text-[#25282B] hover:text-[#8C7046] cursor-pointer"
                  >
                    <span>Watch Video</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              <div className="sm:col-span-2 relative min-h-[190px] bg-[#25282B] overflow-hidden">
                <img
                  src={waitingVideo?.thumbnail || waitingRel.artwork || undefined}
                  alt={waitingRel.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </article>

            {/* Tile 2: Regenerate */}
            <article className="bg-[#25282B] text-[#F3F0E9] rounded-2xl shadow-[0_8px_24px_rgba(37,40,43,0.08)] flex flex-col justify-between overflow-hidden group">
              <div className="relative aspect-square bg-[#1D2022] overflow-hidden">
                <div onClick={() => onTogglePlay(regenerateRel.id)} className="w-full h-full cursor-pointer">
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
                  className="absolute right-3 bottom-3 w-10 h-10 rounded-full bg-[#B69A70] hover:bg-[#F3F0E9] text-[#25282B] flex items-center justify-center shadow-md cursor-pointer transition-colors"
                >
                  {preview.currentId === regenerateRel.id && preview.playing ? (
                    <Pause className="w-4 h-4 fill-current" />
                  ) : (
                    <Play className="w-4 h-4 fill-current translate-x-[1px]" />
                  )}
                </button>
              </div>
              <div className="p-5 flex flex-col gap-2">
                <div>
                  <span className="font-mono-code text-[10.5px] uppercase tracking-[0.12em] text-[#B69A70] block">
                    {regenerateRel.date ? shortDate(regenerateRel.date).toUpperCase() : 'FEATURED'}
                  </span>
                  <h3 className="font-display font-semibold text-xl leading-tight m-0 mt-1">
                    {regenerateRel.title}
                  </h3>
                  <p className="text-xs text-[#F3F0E9]/75 m-0 mt-1">{regenerateRel.artist}</p>
                </div>
                {regenerateRel.storeUrl && (
                  <a
                    href={regenerateRel.storeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] underline underline-offset-4 text-[#F3F0E9] hover:text-[#B69A70] transition-colors mt-1 w-fit"
                  >
                    <span>{regenerateRel.storeName || 'Download'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </article>

            {/* Tile 3: Roster Preview */}
            <article className="bg-[#E9E2D4] text-[#25282B] border border-[#25282B]/10 rounded-2xl shadow-[0_8px_24px_rgba(37,40,43,0.06)] p-5 flex flex-col justify-between gap-4">
              <div>
                <span className="font-mono-code text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#8C7046] block mb-2.5">
                  STUDIO25 ROSTER
                </span>
                <div className="grid grid-cols-2 gap-2 mb-3">
                  {STUDIO_ARTISTS.slice(0, 4).map((artist) => (
                    <div key={artist.id} className="aspect-square rounded-xl overflow-hidden bg-[#25282B]">
                      <img
                        src={artist.avatar}
                        alt={artist.name}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
                <h3 className="font-display font-semibold text-xl leading-tight m-0">
                  Main Artists &amp; Full Roster
                </h3>
              </div>
              <button
                type="button"
                onClick={() => jumpTo('artists')}
                className="inline-flex items-center gap-1.5 font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] underline underline-offset-4 text-[#25282B] hover:text-[#8C7046] cursor-pointer"
              >
                Explore artists →
              </button>
            </article>

            {/* Tile 4: Christmas Release */}
            <article className="bg-[#FFFFFF] text-[#25282B] border border-[#25282B]/10 rounded-2xl shadow-[0_6px_22px_rgba(37,40,43,0.05)] flex flex-col overflow-hidden group">
              <div className="relative aspect-square bg-[#25282B] overflow-hidden">
                <div onClick={() => onTogglePlay(christmasRel.id)} className="w-full h-full cursor-pointer">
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
                  className="absolute right-3 bottom-3 w-10 h-10 rounded-full bg-[#B69A70] hover:bg-[#25282B] text-[#25282B] hover:text-[#F3F0E9] flex items-center justify-center shadow-md cursor-pointer transition-colors"
                >
                  {preview.currentId === christmasRel.id && preview.playing ? (
                    <Pause className="w-4 h-4 fill-current" />
                  ) : (
                    <Play className="w-4 h-4 fill-current translate-x-[1px]" />
                  )}
                </button>
              </div>
              <div className="p-4">
                <span className="font-mono-code text-[10.5px] uppercase tracking-[0.12em] text-[#8C7046]">
                  {christmasRel.date ? shortDate(christmasRel.date).toUpperCase() : 'FEATURED'}
                </span>
                <h3 className="font-display font-semibold text-lg leading-tight m-0 mt-1">
                  {christmasRel.title}
                </h3>
              </div>
            </article>

            {/* Tile 5: Carousel */}
            <article className="bg-[#25282B] text-[#F3F0E9] rounded-2xl shadow-[0_6px_22px_rgba(37,40,43,0.08)] flex flex-col overflow-hidden group">
              <div className="relative aspect-square bg-[#1D2022] overflow-hidden">
                <div onClick={() => onTogglePlay(carouselRel.id)} className="w-full h-full cursor-pointer">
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
                  className="absolute right-3 bottom-3 w-10 h-10 rounded-full bg-[#B69A70] hover:bg-[#F3F0E9] text-[#25282B] flex items-center justify-center shadow-md cursor-pointer transition-colors"
                >
                  {preview.currentId === carouselRel.id && preview.playing ? (
                    <Pause className="w-4 h-4 fill-current" />
                  ) : (
                    <Play className="w-4 h-4 fill-current translate-x-[1px]" />
                  )}
                </button>
              </div>
              <div className="p-4">
                <span className="font-mono-code text-[10.5px] uppercase tracking-[0.12em] text-[#B69A70]">
                  FEATURED RELEASE
                </span>
                <h3 className="font-display font-semibold text-lg leading-tight m-0 mt-1">
                  {carouselRel.title}
                </h3>
              </div>
            </article>

            {/* Tile 6: Beach Day Lagoon DJ Mix (2 cols wide) */}
            <article className="md:col-span-2 bg-[#1D2022] text-[#F3F0E9] rounded-2xl shadow-[0_8px_24px_rgba(37,40,43,0.1)] flex flex-col justify-between overflow-hidden group">
              <div className="relative aspect-[16/9] bg-[#25282B] overflow-hidden">
                <img
                  src={lagoonVideo?.thumbnail}
                  alt={lagoonVideo?.title || 'Beach Day Lagoon Mix'}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <button
                  type="button"
                  onClick={() => jumpTo('videos')}
                  aria-label="Watch Beach Day Lagoon mix"
                  className="absolute right-4 bottom-4 w-12 h-12 rounded-full bg-[#B69A70] hover:bg-[#F3F0E9] text-[#25282B] flex items-center justify-center shadow-lg cursor-pointer transition-colors"
                >
                  <Play className="w-5 h-5 fill-current translate-x-[1px]" />
                </button>
              </div>
              <div className="p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <span className="font-mono-code text-[10.5px] uppercase tracking-[0.14em] text-[#DCE5E8] block mb-1">
                    {lagoonVideo ? formatYouTubeDate(lagoonVideo.publishedAt).toUpperCase() : 'YOUTUBE MIX'} · FULL DJ MIX
                  </span>
                  <h3 className="font-display font-semibold text-2xl leading-tight m-0">
                    Beach Day Lagoon — Full DJ Mix
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => jumpTo('videos')}
                  className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B69A70] hover:text-[#F3F0E9] underline underline-offset-4 cursor-pointer whitespace-nowrap"
                >
                  Watch Mix →
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 2. RELEASES */}
      <section
        id="releases"
        aria-labelledby="music-releases-heading"
        className="py-16 sm:py-24 bg-[#F3F0E9] text-[#25282B] scroll-mt-20"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#25282B]/12 mb-8">
            <div>
              <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8C7046] m-0">
                DISCOGRAPHY · FIVE INDEPENDENT IMPRINTS
              </p>
              <h2
                id="music-releases-heading"
                className="font-display font-semibold text-[clamp(2.4rem,4.6vw,3.8rem)] leading-[0.98] tracking-[-0.02em] text-[#25282B] mt-1.5 mb-2"
              >
                Releases
              </h2>
              <p className="text-[15px] text-[#25282B]/75 max-w-[56ch] m-0">
                Search by title, artist, genre, or catalog code, filter by label, and press play on
                any sleeve.
              </p>
            </div>
            <a
              href="/releases"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/releases');
              }}
              className="inline-flex items-center gap-1.5 min-h-[42px] px-5 py-2 rounded-lg bg-[#25282B] text-[#F3F0E9] hover:bg-[#B69A70] hover:text-[#25282B] font-mono-code text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Table View</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="mb-8 space-y-4">
            <div className="relative w-full sm:max-w-[420px]">
              <Search
                className="w-4 h-4 text-[#25282B]/60 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setVisibleCount(PAGE_SIZE_INITIAL);
                }}
                placeholder="Search tracks, artists, genres, or catalog #..."
                aria-label="Search releases"
                className="w-full min-h-[44px] pl-10 pr-9 py-2 rounded-lg border border-[#25282B]/15 bg-[#FFFFFF] text-sm text-[#25282B] placeholder:text-[#25282B]/45 focus:outline-none focus:border-[#B69A70] focus:ring-2 focus:ring-[#B69A70]/25"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#25282B]/60 hover:text-[#25282B] p-1 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-xl border border-[#25282B]/12 bg-[#FFFFFF]">
              {(
                [
                  ['all', 'All Labels'],
                  ['twnty5', 'TWNTY5 Records'],
                  ['funky-gorilla', 'Funky Gorilla Records'],
                  ['relex', 'RE-LEX Records'],
                  ['peppermint', 'Peppermint Clubbing Records'],
                  ['b8', 'B8 Records'],
                ] as [MusicFilter, string][]
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setFilter(key);
                    setVisibleCount(PAGE_SIZE_INITIAL);
                  }}
                  className={`font-mono-code text-[11px] font-semibold uppercase tracking-[0.06em] px-3.5 py-2 rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                    filter === key
                      ? 'bg-[#25282B] text-[#F3F0E9]'
                      : 'text-[#25282B]/80 hover:bg-[#DCE5E8]/60 hover:text-[#25282B]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-[#25282B]/10 bg-[#E9E2D4] text-[#25282B] p-10 text-center">
              <p className="font-display font-semibold text-2xl m-0 mb-4">
                No tracks match &ldquo;{search}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setFilter('all');
                }}
                className="font-mono-code text-xs font-semibold uppercase tracking-[0.12em] rounded-lg bg-[#25282B] text-[#F3F0E9] hover:bg-[#B69A70] hover:text-[#25282B] px-6 py-3 transition-colors cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <>
              <div
                className={`grid grid-cols-1 sm:grid-cols-2 ${
                  filter === 'all' ? 'lg:grid-cols-3 xl:grid-cols-4' : 'lg:grid-cols-3'
                } gap-5`}
              >
                {displayed.map((rel, idx) => (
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

              {filter !== 'all' && activeLabelMeta?.url ? (
                filtered.length > 6 && (
                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 p-5 rounded-2xl border border-[#25282B]/12 bg-[#FFFFFF] shadow-[0_4px_16px_rgba(37,40,43,0.04)]">
                    <p className="text-sm text-[#25282B]/80 m-0">
                      Showing the first 6 releases from {activeLabelMeta.name}.{' '}
                      {filtered.length - 6} more on{' '}
                      {activeLabelMeta.url.includes('volumo.com') ? 'Volumo' : 'Beatport'}.
                    </p>
                    <a
                      href={activeLabelMeta.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 min-h-[42px] px-5 py-2.5 rounded-lg bg-[#B69A70] hover:bg-[#25282B] text-[#25282B] hover:text-[#F3F0E9] font-mono-code text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors whitespace-nowrap"
                    >
                      <span>
                        View rest on{' '}
                        {activeLabelMeta.url.includes('volumo.com') ? 'Volumo' : 'Beatport'}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )
              ) : (
                filtered.length > PAGE_SIZE_INITIAL && (
                  <div className="mt-10 flex flex-wrap items-center gap-3">
                    {visibleCount < filtered.length && (
                      <button
                        type="button"
                        onClick={() => setVisibleCount((c) => c + PAGE_SIZE_STEP)}
                        className="inline-flex items-center gap-1.5 min-h-[44px] px-6 py-2.5 rounded-lg bg-[#25282B] hover:bg-[#B69A70] text-[#F3F0E9] hover:text-[#25282B] font-mono-code text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors cursor-pointer"
                      >
                        <span>Load more</span>
                        <ChevronDown className="w-3.5 h-3.5" />
                      </button>
                    )}
                    {visibleCount > PAGE_SIZE_INITIAL && (
                      <button
                        type="button"
                        onClick={() => setVisibleCount(PAGE_SIZE_INITIAL)}
                        className="inline-flex items-center gap-1.5 min-h-[44px] px-5 py-2.5 rounded-lg border border-[#25282B]/20 bg-[#FFFFFF] hover:bg-[#DCE5E8] font-mono-code text-[11px] font-semibold uppercase tracking-[0.1em] text-[#25282B] transition-colors cursor-pointer"
                      >
                        <span>Show less</span>
                        <ChevronUp className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                )
              )}
            </>
          )}
        </div>
      </section>

      {/* SHOP (DIRECT FROM STUDIO25) */}
      <PayhipShopSection />
      <PlatformsRow />

      {/* 3. ARTISTS */}
      <ArtistsSection preview={preview} onTogglePlay={onTogglePlay} onNavigate={onNavigate} />

      {/* 4. VIDEOS */}
      <div id="videos" className="scroll-mt-20">
        <YouTubeSection />
      </div>

      {/* 5. LABELS */}
      <section
        id="labels"
        aria-labelledby="music-labels-heading"
        className="py-16 sm:py-24 bg-[#F3F0E9] text-[#25282B] border-t border-[#25282B]/12 scroll-mt-20"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#25282B]/12 mb-10">
            <div>
              <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8C7046] m-0">
                LABEL FAMILY · GLOBAL DISTRIBUTION
              </p>
              <h2
                id="music-labels-heading"
                className="font-display font-semibold text-[clamp(2.4rem,4.6vw,3.8rem)] leading-[0.98] tracking-[-0.02em] text-[#25282B] mt-1.5 mb-0"
              >
                Labels
              </h2>
            </div>
            <p className="text-sm text-[#25282B]/75 max-w-[46ch] m-0">
              Independent record labels with distinct musical identities and worldwide digital
              distribution.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {LABELS.map((lab, idx) => {
              const t = LABEL_TILE_THEMES[idx % LABEL_TILE_THEMES.length];
              return (
                <article
                  key={lab.id}
                  className={`${t.bg} ${t.text} rounded-2xl border border-[#25282B]/10 shadow-[0_6px_22px_rgba(37,40,43,0.06)] p-5 flex flex-col justify-between gap-5`}
                >
                  <div>
                    <span
                      className={`inline-flex w-16 h-16 rounded-xl border border-[#25282B]/15 items-center justify-center overflow-hidden mb-4 ${
                        lab.mark === 'twnty5'
                          ? 'bg-[#000000]'
                          : lab.mark === 'funky'
                            ? 'bg-[#2b1f3b]'
                            : 'bg-[#FFFFFF]'
                      }`}
                    >
                      <LabelMarkSVG mark={lab.mark} />
                    </span>
                    <h3 className={`font-display font-semibold text-xl m-0 mb-1.5 ${t.text}`}>
                      {lab.name}
                    </h3>
                    <p className={`font-mono-code text-[10.5px] uppercase tracking-[0.08em] m-0 mb-2.5 leading-relaxed ${t.meta}`}>
                      {lab.focus}
                    </p>
                    <p className={`text-sm leading-relaxed m-0 ${t.body}`}>{lab.sound}</p>
                  </div>

                  <div className="pt-4 border-t border-current/15 flex items-center justify-between gap-2">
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
                          setFilter(lab.id as MusicFilter);
                          setVisibleCount(PAGE_SIZE_INITIAL);
                          jumpTo('releases');
                        }}
                        className={`inline-flex items-center gap-1 font-mono-code text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors cursor-pointer ${t.link}`}
                      >
                        Catalogue <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. STREAMING & CHANNELS */}
      <section className="py-14 bg-[#25282B] text-[#F3F0E9] border-t border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.18em] text-[#DCE5E8] m-0">
              STREAMING &amp; CHANNELS
            </p>
            <h2 className="font-display font-semibold text-3xl text-[#F3F0E9] mt-1.5 mb-0">
              @Studio25music
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={CONFIG.spotifyArtist}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 hover:bg-[#DCE5E8] hover:border-[#DCE5E8] hover:text-[#25282B] text-[#F3F0E9] font-mono-code text-[11px] font-semibold uppercase tracking-[0.1em] px-5 py-2.5 transition-colors whitespace-nowrap"
            >
              <span>Spotify</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={CONFIG.beatportLabel}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 hover:bg-[#F3F0E9] hover:border-[#F3F0E9] hover:text-[#25282B] text-[#F3F0E9] font-mono-code text-[11px] font-semibold uppercase tracking-[0.1em] px-5 py-2.5 transition-colors whitespace-nowrap"
            >
              <span>Beatport</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={CONFIG.youtubeChannel}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#B69A70] hover:bg-[#F3F0E9] text-[#25282B] font-mono-code text-[11px] font-semibold uppercase tracking-[0.1em] px-5 py-2.5 transition-colors whitespace-nowrap"
            >
              <Youtube className="w-4 h-4" />
              <span>YouTube</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

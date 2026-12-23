import React, { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Disc3, Pause, Play, Radio, Sliders, X } from 'lucide-react';
import { ROSTER_SPOTIFY_TRACKS } from '../data/artistsData';
import {
  ALL_RELEASES,
  CONFIG,
  JUST_DENNIS_SPOTIFY_TRACKS,
  RELEASES,
  ReleaseItem,
} from '../data/studioData';
import {
  YOUTUBE_CHANNEL,
  YOUTUBE_VIDEOS,
  YouTubeVideoItem,
  formatYouTubeDate,
  formatYouTubeViews,
} from '../data/youtubeData';
import { PreviewState } from '../lib/audioPreview';
import { ReleaseCoverSVG } from '../components/Artwork';

interface HomePageProps {
  onNavigate: (to: string) => void;
  preview: PreviewState;
  onTogglePlay: (id: string) => void;
}

type ShowcaseTab = 'latest' | 'remixes';

const SPOTLIGHT_COVER_FALLBACK =
  'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e023b22e322fea1bbb7e004876c';

const SERVICES_STRIP = [
  {
    num: '01',
    title: 'Custom Production',
    desc: 'Full productions, ghost production, songwriting, arrangements and vocal editing built from idea to master.',
    icon: Disc3,
  },
  {
    num: '02',
    title: 'Mixing & Mastering',
    desc: 'Club-tested and streaming-ready mixes and masters engineered for clarity, punch and loudness.',
    icon: Sliders,
  },
  {
    num: '03',
    title: 'Worldwide Label Release',
    desc: 'Release planning, artwork and global distribution to Spotify, Apple Music, Beatport, Amazon and more.',
    icon: Radio,
  },
];

function cleanVideoTitle(raw: string): string {
  return raw
    .replace(/[🌴🎄🎧🎵🔥✨💙☀️]+/gu, '')
    .replace(/\s*\|\s*(Deep House|Tropical Chill House|Summer Vibes).*$/i, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function getStoreHref(item: ReleaseItem): string {
  if (item.storeUrl?.includes('payhip.com')) return item.storeUrl;
  return (
    item.beatport ||
    item.storeUrl ||
    item.spotify ||
    item.apple ||
    item.amazon ||
    CONFIG.beatportLabel
  );
}

function getStoreName(item: ReleaseItem): string {
  if (item.storeUrl?.includes('payhip.com')) return 'Download';
  if (item.beatport) return 'Beatport';
  if (item.spotify) return 'Spotify';
  if (item.apple) return 'Apple Music';
  return item.storeName || 'Stream';
}

function formatLabelShort(label: string): string {
  return label.replace(/\s*·\s*Spotify$/i, '').trim();
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, preview, onTogglePlay }) => {
  const [activeTab, setActiveTab] = useState<ShowcaseTab>('latest');

  // Curated Latest Releases (8 sharp square cards, no 145-track dump)
  const latestReleases = useMemo(() => {
    const preferredIds = [
      'waiting-for-you',
      'new-beginnings',
      'regenerate',
      'christmas',
      'sunset-groove',
      'carousel',
      'unwind',
      'sahara',
    ];
    const picked: ReleaseItem[] = [];
    for (const id of preferredIds) {
      const match = ALL_RELEASES.find((r) => r.id === id);
      if (match) picked.push(match);
    }
    if (picked.length < 8) {
      for (const rel of RELEASES) {
        if (picked.length >= 8) break;
        if (!picked.some((p) => p.id === rel.id)) picked.push(rel);
      }
    }
    return picked.slice(0, 8);
  }, []);

  // Curated Special Remixes (4 sharp square cards with distinct artwork & real audio previews)
  const specialRemixes = useMemo(() => {
    const preferredIds = [
      'sp-dad-show-me-love',
      'sp-dad-get-down-tonight-edit',
      'sp-regenerate-extended-club-mix',
      'sp-waiting-for-you-dubstep-edit',
    ];
    const pool = [...ROSTER_SPOTIFY_TRACKS, ...JUST_DENNIS_SPOTIFY_TRACKS, ...RELEASES];
    const picked: ReleaseItem[] = [];
    for (const id of preferredIds) {
      const match = pool.find((r) => r.id === id);
      if (match) picked.push(match);
    }
    return picked.slice(0, 4);
  }, []);

  // Curated YouTube Videos & Mixes Playlist (4 real non-Short videos & mixes)
  const playlistVideos = useMemo<YouTubeVideoItem[]>(() => {
    const longForm = YOUTUBE_VIDEOS.filter((v) => !v.isShort && v.id !== 'LM3P0WWI658');
    const preferredOrder = ['x1iq2---5zA', 'j0vRtXr6WRg', 'FCaoFcSF4OI', 'wgVzhHKC7M0'];
    const ordered: YouTubeVideoItem[] = [];
    for (const id of preferredOrder) {
      const found = longForm.find((v) => v.id === id);
      if (found) ordered.push(found);
    }
    for (const v of longForm) {
      if (ordered.length >= 4) break;
      if (!ordered.some((o) => o.id === v.id)) ordered.push(v);
    }
    return ordered.slice(0, 4);
  }, []);

  // Hero Latest Releases: 2 newest official music videos
  const heroMusicVideos = useMemo<YouTubeVideoItem[]>(() => {
    const preferredIds = ['x1iq2---5zA', 'j0vRtXr6WRg'];
    const longForm = YOUTUBE_VIDEOS.filter((v) => !v.isShort && !/mix/i.test(v.title) && v.id !== 'LM3P0WWI658');
    const picked: YouTubeVideoItem[] = [];
    for (const id of preferredIds) {
      const match = longForm.find((v) => v.id === id) || YOUTUBE_VIDEOS.find((v) => v.id === id);
      if (match) picked.push(match);
    }
    for (const v of longForm) {
      if (picked.length >= 2) break;
      if (!picked.some((p) => p.id === v.id)) picked.push(v);
    }
    return picked.slice(0, 2);
  }, []);

  // Hero Latest Releases: 4 newest singles
  const heroSingles = useMemo(() => {
    const preferredIds = ['waiting-for-you', 'new-beginnings', 'regenerate', 'christmas'];
    const picked: ReleaseItem[] = [];
    for (const id of preferredIds) {
      const match = ALL_RELEASES.find((r) => r.id === id);
      if (match) picked.push(match);
    }
    if (picked.length < 4) {
      for (const rel of RELEASES) {
        if (picked.length >= 4) break;
        if (!picked.some((p) => p.id === rel.id)) picked.push(rel);
      }
    }
    return picked.slice(0, 4);
  }, []);

  const [heroPlayingVideoId, setHeroPlayingVideoId] = useState<string | null>(null);
  const heroActiveVideo = heroMusicVideos.find((v) => v.id === heroPlayingVideoId) || null;

  const [activeVideoId, setActiveVideoId] = useState<string>(
    () => playlistVideos[0]?.id || 'x1iq2---5zA'
  );
  const [failedThumbs, setFailedThumbs] = useState<Record<string, boolean>>({});

  const activeVideo =
    playlistVideos.find((v) => v.id === activeVideoId) || playlistVideos[0] || null;

  const displayedTracks = activeTab === 'latest' ? latestReleases : specialRemixes;

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, to: string) => {
    e.preventDefault();
    onNavigate(to);
  };

  const scrollToShowcase = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById('curated-music');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    else onNavigate('/music');
  };

  return (
    <>
      {/* 1. FULL-WIDTH CURATED SPLIT HERO (#063439) */}
      <section
        id="top"
        aria-labelledby="hero-title"
        className="w-full bg-[#063439] text-[#ffffff] border-b-2 border-[#060707]"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-14 space-y-8 sm:space-y-10">
          {/* Special Christmas Offer inside the Hero Banner */}
          <div className="w-full border-2 border-[#e18767] bg-[#060707] text-[#ffffff] p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
              <div className="w-20 h-20 sm:w-24 sm:h-24 shrink-0 border-2 border-[#e18767] bg-[#063439] overflow-hidden">
                <ReleaseCoverSVG
                  title="What Does Christmas Mean To You?"
                  artist="Brendan & Dennis"
                  label="TWNTY5 Records"
                  cat="TWNTY010"
                  artwork="art/TWNTY010.jpg"
                  fallbackArtwork="/STUDIO25-ARTWORK/TWNTY5/What-Does-Christmas-Mean-To-You.jpg"
                  colors={['#063439', '#e18767']}
                />
              </div>
              <div className="space-y-1.5 max-w-[62ch]">
                <span className="inline-block font-mono-code text-[10.5px] font-semibold uppercase tracking-[0.14em] bg-[#e18767] text-[#060707] px-2.5 py-0.5">
                  Special Christmas Offer
                </span>
                <h2 className="font-display font-bold text-xl sm:text-2xl lg:text-[26px] leading-tight text-[#ffffff] m-0">
                  Happy Christmas Music Package
                </h2>
                <p className="text-sm sm:text-[15px] text-[#ffffff]/85 m-0 leading-relaxed">
                  Limited-time Christmas offer available directly from STUDIO25 in our webshop with
                  instant download access.
                </p>
              </div>
            </div>
            <a
              href="https://payhip.com/b/ZkKl1"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-none bg-[#e18767] hover:bg-[#ffffff] text-[#060707] font-mono-code text-xs font-semibold uppercase tracking-[0.12em] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Get the Offer</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Column: Headline, Subtext & Two Action Buttons */}
            <div className="lg:col-span-5 flex flex-col justify-center gap-5 sm:gap-6">
              <p className="font-mono-code text-xs font-medium tracking-[0.14em] uppercase text-[#e18767] m-0">
                Amsterdam · Ibiza · Beyond
              </p>

              <h1
                id="hero-title"
                className="font-display font-bold text-[clamp(2.55rem,4.6vw,4.15rem)] leading-[0.98] tracking-[-0.025em] text-[#ffffff] m-0 max-w-[14ch]"
              >
                Independent music for everyone.
              </h1>

              <p className="text-base sm:text-[17px] leading-[1.6] text-[#ffffff]/88 max-w-[46ch] m-0">
                Music Production · Record Labels · Music Distribution · Promotion
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#curated-music"
                  onClick={scrollToShowcase}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-none bg-[#e18767] hover:bg-[#ffffff] text-[#060707] font-mono-code text-xs font-semibold uppercase tracking-[0.14em] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Hear the music</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="/work-with-us"
                  onClick={(e) => handleNav(e, '/work-with-us')}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-none bg-[#ffffff] hover:bg-[#6394d0] text-[#060707] font-mono-code text-xs font-semibold uppercase tracking-[0.14em] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Start a project</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>

              <div className="pt-4 border-t border-[#ffffff]/20 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#ffffff]/75 font-mono-code tracking-[0.06em]">
                <span>Independent since 2009</span>
                <span aria-hidden="true" className="text-[#e18767]">·</span>
                <span>Five labels</span>
                <span aria-hidden="true" className="text-[#e18767]">·</span>
                <span>Worldwide distribution</span>
              </div>
            </div>

            {/* Right Column: Latest Releases — Music Videos (2) & Singles */}
            <div className="lg:col-span-7">
              <div className="w-full bg-[#ffffff] text-[#060707] border-2 border-[#060707] rounded-none overflow-hidden">
                {/* Board Header Bar */}
                <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3 bg-[#060707] text-[#ffffff]">
                  <span className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.16em] text-[#e18767]">
                    Latest Releases
                  </span>
                  <a
                    href="#curated-music"
                    onClick={scrollToShowcase}
                    className="inline-flex items-center gap-1 font-mono-code text-[11px] font-medium uppercase tracking-[0.12em] text-[#ffffff] hover:text-[#e18767] transition-colors whitespace-nowrap"
                  >
                    <span>Browse all</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>

                {/* Music Videos (2) */}
                <div className="p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <h2 className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.14em] text-[#063439] m-0">
                      Music Videos ({heroMusicVideos.length})
                    </h2>
                    {heroActiveVideo ? (
                      <button
                        type="button"
                        onClick={() => setHeroPlayingVideoId(null)}
                        className="inline-flex items-center gap-1 font-mono-code text-[11px] font-semibold uppercase tracking-[0.1em] text-[#063439] hover:text-[#e18767] cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Close player</span>
                      </button>
                    ) : (
                      <a
                        href="#videos-mixes"
                        onClick={(e) => {
                          e.preventDefault();
                          const el = document.getElementById('videos-mixes');
                          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }}
                        className="font-mono-code text-[11px] font-medium text-[#1c7e81] hover:text-[#060707] underline underline-offset-2 whitespace-nowrap"
                      >
                        All videos &amp; mixes
                      </a>
                    )}
                  </div>

                  {heroActiveVideo ? (
                    <div className="space-y-2.5">
                      <div className="relative aspect-video w-full bg-[#060707] border-2 border-[#060707]">
                        <iframe
                          key={heroActiveVideo.id}
                          src={`https://www.youtube-nocookie.com/embed/${heroActiveVideo.id}?autoplay=1&rel=0&modestbranding=1`}
                          title={heroActiveVideo.title}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          allowFullScreen
                          className="w-full h-full border-0 block"
                        />
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <p className="font-display font-bold text-sm sm:text-base leading-snug text-[#060707] m-0 truncate">
                          {cleanVideoTitle(heroActiveVideo.title)}
                        </p>
                        <a
                          href={heroActiveVideo.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono-code text-[11px] font-semibold uppercase tracking-[0.1em] text-[#063439] hover:text-[#e18767] shrink-0 whitespace-nowrap"
                        >
                          <span>YouTube</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {heroMusicVideos.map((vid) => {
                        const thumbBroken = Boolean(failedThumbs[`hero-${vid.id}`]);
                        return (
                          <button
                            key={vid.id}
                            type="button"
                            onClick={() => {
                              setActiveVideoId(vid.id);
                              setHeroPlayingVideoId(vid.id);
                            }}
                            className="group text-left border-2 border-[#060707] bg-[#f5f6f7] hover:bg-[#063439] hover:text-[#ffffff] transition-colors rounded-none overflow-hidden cursor-pointer flex flex-col"
                          >
                            <div className="relative aspect-video w-full bg-[#060707] overflow-hidden">
                              {thumbBroken ? (
                                <div className="w-full h-full flex items-center justify-center bg-[#060707] text-[#e18767]">
                                  <Play className="w-6 h-6 fill-current" aria-hidden="true" />
                                </div>
                              ) : (
                                <img
                                  src={vid.thumbnail}
                                  alt={cleanVideoTitle(vid.title)}
                                  referrerPolicy="no-referrer"
                                  onError={() =>
                                    setFailedThumbs((prev) => ({ ...prev, [`hero-${vid.id}`]: true }))
                                  }
                                  className="w-full h-full object-cover block transition-transform duration-300 group-hover:scale-[1.04]"
                                />
                              )}
                              <span className="absolute right-0 bottom-0 w-10 h-10 bg-[#e18767] group-hover:bg-[#ffffff] text-[#060707] flex items-center justify-center transition-colors">
                                <Play className="w-4 h-4 fill-current translate-x-[1px]" aria-hidden="true" />
                              </span>
                            </div>
                            <div className="p-3 min-w-0">
                              <span className="block font-mono-code text-[10px] font-semibold uppercase tracking-[0.12em] text-[#1c7e81] group-hover:text-[#e18767]">
                                Official Video · {formatYouTubeDate(vid.publishedAt)}
                              </span>
                              <span className="block font-display font-bold text-sm leading-snug line-clamp-2 mt-1">
                                {cleanVideoTitle(vid.title)}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Singles */}
                <div className="border-t-2 border-[#060707] bg-[#f5f6f7] p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <h2 className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.14em] text-[#063439] m-0">
                      Singles
                    </h2>
                    <a
                      href="/music"
                      onClick={(e) => handleNav(e, '/music')}
                      className="font-mono-code text-[11px] font-medium text-[#1c7e81] hover:text-[#060707] underline underline-offset-2 whitespace-nowrap"
                    >
                      Full catalogue
                    </a>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {heroSingles.map((item) => {
                      const isCurrent = preview.currentId === item.id;
                      const isPlaying = isCurrent && preview.playing;
                      const fallbackArt =
                        item.id === 'waiting-for-you' ? SPOTLIGHT_COVER_FALLBACK : item.fallbackArtwork;
                      const storeUrl = getStoreHref(item);
                      const storeLabel = getStoreName(item);

                      return (
                        <article
                          key={item.id}
                          className={`flex items-center gap-3 p-2 bg-[#ffffff] border-2 rounded-none transition-colors ${
                            isCurrent ? 'border-[#e18767]' : 'border-[#060707]'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => onTogglePlay(item.id)}
                            aria-label={`${isPlaying ? 'Pause' : 'Play'} preview of ${item.title}`}
                            className="relative w-14 h-14 shrink-0 bg-[#060707] overflow-hidden cursor-pointer border-0 p-0 group"
                          >
                            <ReleaseCoverSVG
                              title={item.title}
                              artist={item.artist}
                              label={item.label}
                              date={item.date}
                              cat={item.cat}
                              artwork={item.artwork}
                              fallbackArtwork={fallbackArt}
                              colors={item.colors}
                            />
                            <span
                              className={`absolute inset-0 flex items-center justify-center bg-[#060707]/55 transition-opacity ${
                                isPlaying ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                              }`}
                            >
                              <span className="w-7 h-7 bg-[#e18767] text-[#060707] flex items-center justify-center">
                                {isPlaying ? (
                                  <Pause className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                                ) : (
                                  <Play className="w-3.5 h-3.5 fill-current translate-x-[0.5px]" aria-hidden="true" />
                                )}
                              </span>
                            </span>
                          </button>

                          <div className="min-w-0 flex-1">
                            <h3 className="font-display font-bold text-sm leading-tight text-[#060707] m-0 truncate">
                              {item.title}
                            </h3>
                            <p className="text-xs text-[#2b3438] m-0 mt-0.5 truncate">
                              {item.artist}
                            </p>
                            <p className="font-mono-code text-[10px] font-medium uppercase tracking-[0.08em] text-[#1c7e81] m-0 mt-0.5 truncate">
                              {formatLabelShort(item.label)}
                            </p>
                          </div>

                          <div className="flex flex-col gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => onTogglePlay(item.id)}
                              aria-label={`${isPlaying ? 'Pause' : 'Play'} ${item.title}`}
                              className={`w-8 h-8 flex items-center justify-center rounded-none border border-[#060707] cursor-pointer transition-colors ${
                                isPlaying
                                  ? 'bg-[#e18767] text-[#060707]'
                                  : 'bg-[#063439] text-[#ffffff] hover:bg-[#e18767] hover:text-[#060707]'
                              }`}
                            >
                              {isPlaying ? (
                                <Pause className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                              ) : (
                                <Play className="w-3.5 h-3.5 fill-current translate-x-[0.5px]" aria-hidden="true" />
                              )}
                            </button>
                            <a
                              href={storeUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Open ${item.title} on ${storeLabel}`}
                              className="w-8 h-7 flex items-center justify-center rounded-none bg-[#e18767] hover:bg-[#060707] text-[#060707] hover:text-[#ffffff] transition-colors"
                            >
                              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CURATED MUSIC & STORE GRID (Latest Releases & Special Remixes) */}
      <section
        id="curated-music"
        aria-labelledby="curated-music-heading"
        className="w-full bg-[#ffffff] text-[#060707] py-16 sm:py-24 scroll-mt-20"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b-2 border-[#060707] mb-8">
            <div>
              <p className="font-mono-code text-xs font-semibold uppercase tracking-[0.16em] text-[#1c7e81] m-0">
                Curated Highlights
              </p>
              <h2
                id="curated-music-heading"
                className="font-display font-bold text-[clamp(2.1rem,3.8vw,3.2rem)] leading-[1.02] tracking-[-0.02em] text-[#060707] mt-1.5 mb-0"
              >
                Listen &amp; Shop Releases
              </h2>
            </div>

            <div className="flex flex-wrap items-center justify-between md:justify-end gap-4">
              {/* Toggle Tabs: Latest Releases & Special Remixes */}
              <div
                role="tablist"
                aria-label="Filter curated releases"
                className="inline-flex border-2 border-[#060707] bg-[#f5f6f7] rounded-none p-0"
              >
                <button
                  role="tab"
                  type="button"
                  aria-selected={activeTab === 'latest'}
                  onClick={() => setActiveTab('latest')}
                  className={`min-h-[42px] px-5 py-2 rounded-none font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer whitespace-nowrap ${
                    activeTab === 'latest'
                      ? 'bg-[#063439] text-[#ffffff]'
                      : 'bg-transparent text-[#063439] hover:text-[#060707]'
                  }`}
                >
                  Latest Releases
                </button>
                <button
                  role="tab"
                  type="button"
                  aria-selected={activeTab === 'remixes'}
                  onClick={() => setActiveTab('remixes')}
                  className={`min-h-[42px] px-5 py-2 rounded-none font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer whitespace-nowrap border-l-2 border-[#060707] ${
                    activeTab === 'remixes'
                      ? 'bg-[#063439] text-[#ffffff]'
                      : 'bg-transparent text-[#063439] hover:text-[#060707]'
                  }`}
                >
                  Special Remixes
                </button>
              </div>

              <a
                href="/music"
                onClick={(e) => handleNav(e, '/music')}
                className="inline-flex items-center gap-1.5 font-mono-code text-xs font-semibold uppercase tracking-[0.12em] text-[#063439] hover:text-[#e18767] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                <span>View Full Catalogue →</span>
              </a>
            </div>
          </div>

          <div
            role="tabpanel"
            aria-label={activeTab === 'latest' ? 'Latest Releases' : 'Special Remixes'}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {displayedTracks.map((item) => {
              const isCurrent = preview.currentId === item.id;
              const isPlaying = isCurrent && preview.playing;
              const storeUrl = getStoreHref(item);
              const storeLabel = getStoreName(item);
              const fallbackArt =
                item.id === 'waiting-for-you' ? SPOTLIGHT_COVER_FALLBACK : item.fallbackArtwork;

              return (
                <article
                  key={item.id}
                  className={`border-2 rounded-none bg-[#ffffff] flex flex-col justify-between transition-colors ${
                    isCurrent ? 'border-[#e18767]' : 'border-[#060707]'
                  }`}
                >
                  <div>
                    {/* Square High-Contrast Cover Art + Hover Play Overlay */}
                    <div className="relative aspect-square w-full bg-[#060707] overflow-hidden group border-b-2 border-[#060707]">
                      <div className="w-full h-full transition-transform duration-300 group-hover:scale-[1.03]">
                        <ReleaseCoverSVG
                          title={item.title}
                          artist={item.artist}
                          label={item.label}
                          date={item.date}
                          cat={item.cat}
                          artwork={item.artwork}
                          fallbackArtwork={fallbackArt}
                          colors={item.colors}
                        />
                      </div>

                      <button
                        type="button"
                        onClick={() => onTogglePlay(item.id)}
                        aria-label={`${isPlaying ? 'Pause' : 'Play'} preview of ${item.title}`}
                        className={`absolute inset-0 flex items-center justify-center bg-[#060707]/55 transition-opacity duration-200 cursor-pointer ${
                          isPlaying
                            ? 'opacity-100'
                            : 'opacity-0 group-hover:opacity-100 focus-visible:opacity-100'
                        }`}
                      >
                        <span className="w-14 h-14 rounded-none bg-[#e18767] text-[#060707] flex items-center justify-center">
                          {isPlaying ? (
                            <Pause className="w-6 h-6 fill-current" aria-hidden="true" />
                          ) : (
                            <Play
                              className="w-6 h-6 fill-current translate-x-[1px]"
                              aria-hidden="true"
                            />
                          )}
                        </span>
                      </button>
                    </div>

                    <div className="p-4 sm:p-5 space-y-2">
                      <p className="font-mono-code text-[11px] font-medium uppercase tracking-[0.1em] text-[#1c7e81] m-0 truncate">
                        {formatLabelShort(item.label)}
                        {item.bpm ? ` · ${item.bpm} BPM` : ''}
                      </p>
                      <h3 className="font-display font-bold text-lg sm:text-[1.25rem] leading-[1.15] text-[#060707] m-0 line-clamp-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#2b3438] m-0 truncate">{item.artist}</p>
                    </div>
                  </div>

                  <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-1 flex items-center gap-2">
                    <a
                      href={storeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Listen or buy ${item.title} on ${storeLabel}`}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 py-2 rounded-none bg-[#e18767] hover:bg-[#063439] text-[#060707] hover:text-[#ffffff] font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors whitespace-nowrap"
                    >
                      <span>Listen / Buy</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => onTogglePlay(item.id)}
                      aria-label={`${isPlaying ? 'Pause' : 'Preview'} ${item.title}`}
                      className="w-[42px] h-[42px] shrink-0 rounded-none border-2 border-[#060707] bg-[#ffffff] hover:bg-[#060707] text-[#060707] hover:text-[#ffffff] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      {isPlaying ? (
                        <Pause className="w-4 h-4 fill-current" aria-hidden="true" />
                      ) : (
                        <Play className="w-4 h-4 fill-current translate-x-[1px]" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. FULL-WIDTH YOUTUBE VIDEOS & MIXES BAND (#063439) */}
      {activeVideo && (
        <section
          id="videos-mixes"
          aria-labelledby="videos-mixes-heading"
          className="w-full bg-[#063439] text-[#ffffff] py-16 sm:py-24 border-y-2 border-[#060707]"
        >
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#ffffff]/25 mb-8">
              <div>
                <p className="font-mono-code text-xs font-semibold uppercase tracking-[0.16em] text-[#e18767] m-0">
                  STUDIO25 on YouTube
                </p>
                <h2
                  id="videos-mixes-heading"
                  className="font-display font-bold text-[clamp(2.1rem,3.8vw,3.2rem)] leading-[1.02] tracking-[-0.02em] text-[#ffffff] mt-1.5 mb-0"
                >
                  Videos &amp; DJ Mixes
                </h2>
              </div>
              <a
                href={YOUTUBE_CHANNEL.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono-code text-xs font-semibold uppercase tracking-[0.12em] text-[#e18767] hover:text-[#ffffff] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                <span>Visit {YOUTUBE_CHANNEL.handle}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Left: Main Embedded YouTube Player */}
              <div className="lg:col-span-7 flex flex-col justify-between gap-4">
                <div className="relative aspect-video w-full bg-[#060707] border-2 border-[#060707] rounded-none overflow-hidden">
                  <iframe
                    key={activeVideo.id}
                    src={`https://www.youtube-nocookie.com/embed/${activeVideo.id}?rel=0&modestbranding=1`}
                    title={activeVideo.title}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="w-full h-full border-0 block"
                  />
                </div>
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pt-1">
                  <div className="min-w-0">
                    <h3 className="font-display font-bold text-xl sm:text-2xl leading-snug text-[#ffffff] m-0">
                      {cleanVideoTitle(activeVideo.title)}
                    </h3>
                    <p className="font-mono-code text-xs text-[#ffffff]/75 mt-1.5 mb-0 tabular-nums">
                      {formatYouTubeDate(activeVideo.publishedAt)}
                      <span className="mx-2 text-[#e18767]" aria-hidden="true">·</span>
                      {formatYouTubeViews(activeVideo.views)}
                    </p>
                  </div>
                  <a
                    href={activeVideo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-none border border-[#ffffff]/40 hover:bg-[#e18767] hover:border-[#e18767] text-[#ffffff] hover:text-[#060707] font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Watch on YouTube</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Right: Clickable Playlist of 4 Recent Videos & Mixes */}
              <div className="lg:col-span-5 flex flex-col gap-3">
                <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6394d0] m-0">
                  Select to play
                </p>
                <div className="flex flex-col gap-3 flex-1">
                  {playlistVideos.map((vid) => {
                    const isSelected = vid.id === activeVideo.id;
                    const isMix = /mix/i.test(vid.title);
                    const thumbBroken = Boolean(failedThumbs[vid.id]);

                    return (
                      <button
                        key={vid.id}
                        type="button"
                        onClick={() => setActiveVideoId(vid.id)}
                        aria-pressed={isSelected}
                        className={`w-full text-left grid grid-cols-[120px_minmax(0,1fr)] sm:grid-cols-[140px_minmax(0,1fr)] gap-4 p-2.5 rounded-none border-2 transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#e18767] border-[#e18767] text-[#060707]'
                            : 'bg-[#060707]/35 border-[#ffffff]/20 hover:border-[#e18767] text-[#ffffff]'
                        }`}
                      >
                        <div className="relative aspect-video w-full bg-[#060707] overflow-hidden shrink-0">
                          {thumbBroken ? (
                            <div className="w-full h-full flex items-center justify-center bg-[#060707] text-[#e18767]">
                              <Play className="w-5 h-5 fill-current" aria-hidden="true" />
                            </div>
                          ) : (
                            <img
                              src={vid.thumbnail}
                              alt={cleanVideoTitle(vid.title)}
                              loading="lazy"
                              referrerPolicy="no-referrer"
                              onError={() =>
                                setFailedThumbs((prev) => ({ ...prev, [vid.id]: true }))
                              }
                              className="w-full h-full object-cover block"
                            />
                          )}
                          <span
                            className={`absolute right-0 bottom-0 w-7 h-7 flex items-center justify-center ${
                              isSelected
                                ? 'bg-[#060707] text-[#ffffff]'
                                : 'bg-[#e18767] text-[#060707]'
                            }`}
                          >
                            <Play className="w-3 h-3 fill-current translate-x-[0.5px]" aria-hidden="true" />
                          </span>
                        </div>

                        <div className="flex flex-col justify-center min-w-0 pr-1">
                          <span
                            className={`font-mono-code text-[10.5px] font-semibold uppercase tracking-[0.12em] ${
                              isSelected ? 'text-[#063439]' : 'text-[#6394d0]'
                            }`}
                          >
                            {isSelected ? 'Now playing' : isMix ? 'Full DJ mix' : 'Music video'}
                          </span>
                          <span className="font-display font-bold text-sm sm:text-[15px] leading-snug line-clamp-2 mt-0.5">
                            {cleanVideoTitle(vid.title)}
                          </span>
                          <span
                            className={`font-mono-code text-[11px] mt-1 tabular-nums ${
                              isSelected ? 'text-[#060707]/80' : 'text-[#ffffff]/65'
                            }`}
                          >
                            {formatYouTubeDate(vid.publishedAt)}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 4. COMPACT 3-COLUMN BUSINESS & SERVICES STRIP */}
      <section
        id="studio-services"
        aria-labelledby="studio-services-heading"
        className="w-full bg-[#ffffff] text-[#060707] py-16 sm:py-20"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b-2 border-[#060707] mb-8">
            <div>
              <p className="font-mono-code text-xs font-semibold uppercase tracking-[0.16em] text-[#1c7e81] m-0">
                Business &amp; Services
              </p>
              <h2
                id="studio-services-heading"
                className="font-display font-bold text-[clamp(2rem,3.4vw,2.8rem)] leading-[1.04] tracking-[-0.02em] text-[#060707] mt-1.5 mb-0"
              >
                From Studio Idea to Global Release
              </h2>
            </div>

            <a
              href="/work-with-us"
              onClick={(e) => handleNav(e, '/work-with-us')}
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-none bg-[#e18767] hover:bg-[#063439] text-[#060707] hover:text-[#ffffff] font-mono-code text-xs font-semibold uppercase tracking-[0.12em] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Work with us</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-2 border-[#060707] bg-[#ffffff]">
            {SERVICES_STRIP.map((service, idx) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.num}
                  className={`p-6 sm:p-8 flex flex-col justify-between gap-5 ${
                    idx < 2 ? 'border-b-2 md:border-b-0 md:border-r-2 border-[#060707]' : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono-code text-xs font-semibold tracking-[0.12em] text-[#1c7e81] tabular-nums">
                      {service.num}
                    </span>
                    <Icon className="w-5 h-5 text-[#063439] shrink-0" aria-hidden="true" />
                  </div>

                  <div>
                    <h3 className="font-display font-bold text-2xl leading-tight text-[#060707] m-0 mb-2">
                      {service.title}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-[#2b3438] m-0">
                      {service.desc}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};

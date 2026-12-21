import React, { useMemo, useState } from 'react';
import { ArrowUpRight, ExternalLink, Film, Play, Tv, Youtube } from 'lucide-react';
import {
  YOUTUBE_CHANNEL,
  YOUTUBE_VIDEOS,
  YouTubeVideoItem,
  formatYouTubeDate,
  formatYouTubeViews,
} from '../data/youtubeData';
import { previewEngine } from '../lib/audioPreview';

type VideoFilter = 'all' | 'videos' | 'shorts';

export const YouTubeSection: React.FC = () => {
  const [filter, setFilter] = useState<VideoFilter>('all');
  const [selectedId, setSelectedId] = useState<string>(
    () => YOUTUBE_VIDEOS.find((v) => !v.isShort)?.id || YOUTUBE_VIDEOS[0]?.id || ''
  );
  const [isPlayingEmbed, setIsPlayingEmbed] = useState(false);

  const fullVideos = useMemo(() => YOUTUBE_VIDEOS.filter((v) => !v.isShort), []);
  const shortsVideos = useMemo(() => YOUTUBE_VIDEOS.filter((v) => v.isShort), []);

  const filteredVideos = useMemo(() => {
    if (filter === 'videos') return fullVideos;
    if (filter === 'shorts') return shortsVideos;
    return YOUTUBE_VIDEOS;
  }, [filter, fullVideos, shortsVideos]);

  const activeVideo: YouTubeVideoItem = useMemo(() => {
    return (
      YOUTUBE_VIDEOS.find((v) => v.id === selectedId) ||
      filteredVideos[0] ||
      YOUTUBE_VIDEOS[0]
    );
  }, [selectedId, filteredVideos]);

  const totalViews = useMemo(
    () => YOUTUBE_VIDEOS.reduce((sum, v) => sum + (v.views || 0), 0),
    []
  );

  const handleSelectVideo = (video: YouTubeVideoItem, autoplay: boolean) => {
    setSelectedId(video.id);
    if (autoplay) {
      previewEngine.pause();
      setIsPlayingEmbed(true);
    } else {
      setIsPlayingEmbed(false);
    }
    const stageEl = document.getElementById('youtube-cinema-stage');
    if (stageEl && autoplay) {
      stageEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  if (!activeVideo) return null;

  const cleanDescription = activeVideo.description
    .replace(/\*\*/g, '')
    .trim();

  return (
    <section
      id="youtube"
      aria-labelledby="youtube-heading"
      className="py-16 sm:py-24 bg-[#063439] text-[#ffffff] border-t-2 border-[#060707]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Bold Dead Oceans Deep Teal Video Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 border-b-2 border-white/25 mb-10">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <img
              src={YOUTUBE_CHANNEL.avatar}
              alt={`${YOUTUBE_CHANNEL.name} channel avatar`}
              width={72}
              height={72}
              loading="lazy"
              className="w-[72px] h-[72px] object-cover border-2 border-[#e18767] bg-[#060707] shrink-0"
            />
            <div>
              <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e18767] m-0">
                OFFICIAL VIDEOS · {YOUTUBE_CHANNEL.handle}
              </p>
              <h2
                id="youtube-heading"
                className="font-display font-bold text-[clamp(2.4rem,4.8vw,4rem)] leading-[0.96] tracking-[-0.02em] text-[#ffffff] mt-1.5 mb-2"
              >
                Videos
              </h2>
              <p className="font-mono-code text-xs uppercase tracking-[0.08em] text-[#6394d0] m-0 tabular-nums">
                {YOUTUBE_CHANNEL.subscribersText} · {YOUTUBE_VIDEOS.length} UPLOADS ·{' '}
                {totalViews.toLocaleString()} VIEWS
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={YOUTUBE_CHANNEL.subscribeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 bg-[#e18767] hover:bg-[#ffffff] text-[#060707] font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors whitespace-nowrap shrink-0"
            >
              <Youtube className="w-4 h-4" />
              <span>Subscribe {YOUTUBE_CHANNEL.handle}</span>
            </a>
            <a
              href={YOUTUBE_CHANNEL.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2.5 border-2 border-white/40 hover:bg-[#6394d0] hover:border-[#6394d0] hover:text-[#060707] text-[#ffffff] font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Open Channel</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Sharp Black Cinema Stage */}
        <div
          id="youtube-cinema-stage"
          className="grid grid-cols-1 lg:grid-cols-12 gap-0 bg-[#060707] border-2 border-[#e18767] mb-10"
        >
          <div className="lg:col-span-7 relative aspect-video bg-[#060707] overflow-hidden">
            {isPlayingEmbed ? (
              <iframe
                key={activeVideo.id}
                src={`https://www.youtube-nocookie.com/embed/${activeVideo.id}?autoplay=1&rel=0`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full border-0"
              />
            ) : (
              <button
                type="button"
                onClick={() => handleSelectVideo(activeVideo, true)}
                aria-label={`Play video: ${activeVideo.title}`}
                className="group relative w-full h-full block text-left cursor-pointer"
              >
                <img
                  src={activeVideo.thumbnail}
                  alt={activeVideo.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060707]/80 via-[#060707]/20 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="w-16 h-16 bg-[#e18767] group-hover:bg-[#ffffff] text-[#060707] flex items-center justify-center transition-colors duration-200">
                    <Play className="w-6 h-6 fill-current translate-x-[1.5px]" />
                  </span>
                </div>
                <div className="absolute left-5 right-5 bottom-4 flex items-center justify-between gap-4 font-mono-code text-[11px] font-semibold uppercase tracking-[0.14em] text-[#ffffff]">
                  <span className="text-[#e18767]">
                    {activeVideo.isShort ? 'YOUTUBE SHORT' : 'MUSIC VIDEO & MIX'}
                  </span>
                  <span className="tabular-nums">PLAY INSIDE SITE</span>
                </div>
              </button>
            )}
          </div>

          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-5 border-t-2 lg:border-t-0 lg:border-l-2 border-white/15">
            <div>
              <div className="flex flex-wrap items-center gap-2 font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6394d0] tabular-nums">
                <span>{activeVideo.isShort ? 'SHORT' : 'FULL VIDEO'}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#e18767]">
                  {formatYouTubeDate(activeVideo.publishedAt).toUpperCase()}
                </span>
                <span aria-hidden="true">·</span>
                <span className="text-[#ffffff]/85">
                  {formatYouTubeViews(activeVideo.views).toUpperCase()}
                </span>
              </div>

              <h3 className="font-display font-bold text-2xl sm:text-[1.85rem] leading-[1.04] tracking-[-0.02em] text-[#ffffff] mt-3 mb-3">
                {activeVideo.title}
              </h3>

              <div className="max-h-[185px] overflow-y-auto pr-2 text-xs sm:text-[13px] leading-relaxed text-[#ffffff]/80 whitespace-pre-line border-t border-white/15 pt-3">
                {cleanDescription || YOUTUBE_CHANNEL.description}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/15">
              {!isPlayingEmbed ? (
                <button
                  type="button"
                  onClick={() => handleSelectVideo(activeVideo, true)}
                  className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2 bg-[#e18767] hover:bg-[#ffffff] text-[#060707] font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Play Video</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsPlayingEmbed(false)}
                  className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 border-2 border-white/40 hover:bg-[#ffffff] hover:text-[#060707] text-[#ffffff] font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Stop Embed</span>
                </button>
              )}

              <a
                href={activeVideo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 border-2 border-white/40 hover:bg-[#6394d0] hover:border-[#6394d0] hover:text-[#060707] font-mono-code text-[11px] font-semibold uppercase tracking-[0.1em] text-[#ffffff] transition-colors whitespace-nowrap shrink-0"
              >
                <span>YouTube</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="inline-flex flex-wrap border-2 border-white/30 bg-[#060707]">
            {(
              [
                ['all', `All Videos (${YOUTUBE_VIDEOS.length})`, Tv],
                ['videos', `Videos & Mixes (${fullVideos.length})`, Film],
                ['shorts', `Shorts (${shortsVideos.length})`, Youtube],
              ] as [VideoFilter, string, typeof Tv][]
            ).map(([key, label, Icon]) => {
              const active = filter === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  className={`inline-flex items-center gap-1.5 font-mono-code text-[11px] font-semibold uppercase tracking-[0.08em] px-4 py-2.5 border-r last:border-r-0 border-white/15 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#1c7e81] text-[#ffffff]'
                      : 'text-[#ffffff]/80 hover:bg-[#e18767] hover:text-[#060707]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          <p className="font-mono-code text-xs uppercase tracking-[0.08em] text-[#6394d0] m-0 tabular-nums">
            SHOWING ALL {filteredVideos.length} UPLOADS
          </p>
        </div>

        {/* Color-Accented Video Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredVideos.map((video, idx) => {
            const isSelected = activeVideo.id === video.id;
            return (
              <article
                key={video.id}
                className={`group flex flex-col bg-[#060707] transition-transform duration-200 hover:-translate-y-0.5 ${
                  isSelected ? 'ring-2 ring-[#e18767]' : 'border border-white/20 hover:border-[#6394d0]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => handleSelectVideo(video, true)}
                  aria-label={`Load and play ${video.title}`}
                  className="relative aspect-video w-full bg-[#060707] overflow-hidden block text-left cursor-pointer"
                >
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span
                    className={`absolute right-0 bottom-0 w-10 h-10 flex items-center justify-center transition-colors ${
                      isSelected
                        ? 'bg-[#e18767] text-[#060707]'
                        : 'bg-[#1c7e81] text-[#ffffff] group-hover:bg-[#e18767] group-hover:text-[#060707]'
                    }`}
                  >
                    <Play className="w-4 h-4 fill-current translate-x-[1px]" />
                  </span>
                </button>

                <div className="p-4 flex flex-col justify-between gap-2.5 flex-1">
                  <div>
                    <div className="font-mono-code text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#6394d0] tabular-nums mb-1.5">
                      <span>{String(idx + 1).padStart(2, '0')}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{video.isShort ? 'SHORT' : 'VIDEO'}</span>
                      <span aria-hidden="true"> · </span>
                      <span className="text-[#e18767]">{formatYouTubeViews(video.views).toUpperCase()}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleSelectVideo(video, true)}
                      className="text-left font-display font-bold text-[1rem] leading-[1.12] text-[#ffffff] hover:text-[#e18767] transition-colors line-clamp-2 m-0 cursor-pointer"
                    >
                      {video.title}
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono-code text-[#ffffff]/70 tabular-nums pt-2 border-t border-white/10">
                    <span>{formatYouTubeDate(video.publishedAt).toUpperCase()}</span>
                    <a
                      href={video.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 font-semibold uppercase text-[#e18767] hover:text-[#ffffff] transition-colors whitespace-nowrap"
                    >
                      <span>YouTube</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

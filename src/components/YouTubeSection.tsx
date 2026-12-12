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
      className="py-16 sm:py-24 bg-[#25282B] text-[#F3F0E9] border-t border-white/10"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Channel Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 border-b border-white/12 mb-10">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <img
              src={YOUTUBE_CHANNEL.avatar}
              alt={`${YOUTUBE_CHANNEL.name} channel avatar`}
              width={72}
              height={72}
              loading="lazy"
              className="w-[72px] h-[72px] rounded-full object-cover border border-[#B69A70]/60 bg-[#1D2023] shrink-0"
            />
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#B69A70] m-0">
                Official Channel · {YOUTUBE_CHANNEL.handle}
              </p>
              <h2
                id="youtube-heading"
                className="font-serif-disp font-semibold text-[clamp(2.1rem,4vw,3.3rem)] leading-[1.04] tracking-[-0.015em] text-[#F3F0E9] mt-1.5 mb-2"
              >
                {YOUTUBE_CHANNEL.name}
              </h2>
              <p className="font-mono-code text-xs text-[#DCE5E8]/80 m-0 tabular-nums">
                {YOUTUBE_CHANNEL.subscribersText} · {YOUTUBE_VIDEOS.length} videos ·{' '}
                {totalViews.toLocaleString()} channel views
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={YOUTUBE_CHANNEL.subscribeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2.5 rounded-lg bg-[#B69A70] hover:bg-[#F3F0E9] text-[#25282B] text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <Youtube className="w-4 h-4" aria-hidden="true" />
              <span>Subscribe {YOUTUBE_CHANNEL.handle}</span>
            </a>
            <a
              href={YOUTUBE_CHANNEL.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2.5 rounded-lg border border-white/25 hover:border-[#B69A70] text-[#F3F0E9] text-xs font-medium transition-colors whitespace-nowrap shrink-0"
            >
              <span>Open Channel</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#B69A70]" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Featured Cinema Stage */}
        <div
          id="youtube-cinema-stage"
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 bg-[#1D2023] border border-white/12 rounded-xl overflow-hidden mb-10 shadow-[0_20px_50px_rgba(0,0,0,0.28)]"
        >
          <div className="lg:col-span-7 relative aspect-video bg-[#141618] overflow-hidden">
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
                <div className="absolute inset-0 bg-gradient-to-t from-[#141618]/85 via-[#141618]/25 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="w-16 h-16 rounded-full bg-[#B69A70] group-hover:bg-[#F3F0E9] text-[#25282B] flex items-center justify-center shadow-2xl transition-all duration-200 group-hover:scale-105">
                    <Play className="w-6 h-6 fill-current translate-x-[1.5px]" aria-hidden="true" />
                  </span>
                </div>
                <div className="absolute left-5 right-5 bottom-4 flex items-center justify-between gap-4 text-xs text-[#F3F0E9]">
                  <span className="font-mono-code uppercase tracking-[0.14em] text-[#B69A70]">
                    {activeVideo.isShort ? 'YouTube Short' : 'Music Video & Mix'}
                  </span>
                  <span className="font-mono-code text-[#DCE5E8]/85 tabular-nums">
                    Click to play inside site
                  </span>
                </div>
              </button>
            )}
          </div>

          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-5">
            <div>
              <div className="flex flex-wrap items-center gap-2 font-mono-code text-[11px] uppercase tracking-[0.12em] text-[#B69A70] tabular-nums">
                <span>{activeVideo.isShort ? 'YouTube Short' : 'Full Video'}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#DCE5E8]/80">
                  {formatYouTubeDate(activeVideo.publishedAt)}
                </span>
                <span aria-hidden="true">·</span>
                <span className="text-[#DCE5E8]/80">
                  {formatYouTubeViews(activeVideo.views)}
                </span>
              </div>

              <h3 className="font-serif-disp font-semibold text-2xl sm:text-[1.75rem] leading-[1.15] text-[#F3F0E9] mt-3 mb-3">
                {activeVideo.title}
              </h3>

              <div className="max-h-[180px] overflow-y-auto pr-2 text-xs sm:text-[13px] leading-relaxed text-[#DCE5E8]/85 whitespace-pre-line border-t border-white/10 pt-3">
                {cleanDescription || YOUTUBE_CHANNEL.description}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/12">
              {!isPlayingEmbed ? (
                <button
                  type="button"
                  onClick={() => handleSelectVideo(activeVideo, true)}
                  className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg bg-[#B69A70] hover:bg-[#F3F0E9] text-[#25282B] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  <span>Play Video</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsPlayingEmbed(false)}
                  className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg border border-white/25 hover:border-[#B69A70] text-[#F3F0E9] text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Stop Embed</span>
                </button>
              )}

              <a
                href={activeVideo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-lg border border-white/20 hover:border-[#B69A70] text-xs font-medium text-[#DCE5E8] hover:text-[#F3F0E9] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Watch on YouTube</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#B69A70]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Filter Controls + Total Count */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="inline-flex flex-wrap border border-white/15 bg-[#1D2023] rounded-lg p-1 gap-1">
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
                  className={`inline-flex items-center gap-1.5 text-xs font-medium px-3.5 py-2 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#B69A70] text-[#25282B]'
                      : 'text-[#DCE5E8]/80 hover:text-[#F3F0E9]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          <p className="font-mono-code text-xs text-[#DCE5E8]/75 m-0 tabular-nums">
            Showing all {filteredVideos.length} channel{' '}
            {filteredVideos.length === 1 ? 'upload' : 'uploads'}
          </p>
        </div>

        {/* Complete Channel Video Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredVideos.map((video, idx) => {
            const isSelected = activeVideo.id === video.id;
            return (
              <article
                key={video.id}
                className={`group rounded-xl border overflow-hidden flex flex-col transition-all duration-200 ${
                  isSelected
                    ? 'bg-white/[0.08] border-[#B69A70]'
                    : 'bg-[#1D2023] border-white/12 hover:border-[#B69A70]/60 hover:-translate-y-0.5'
                }`}
              >
                <button
                  type="button"
                  onClick={() => handleSelectVideo(video, true)}
                  aria-label={`Load and play ${video.title}`}
                  className="relative aspect-video w-full bg-[#141618] overflow-hidden block text-left cursor-pointer"
                >
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141618]/75 via-transparent to-transparent" />
                  <span
                    className={`absolute right-3 bottom-3 w-10 h-10 rounded-full flex items-center justify-center border transition-all ${
                      isSelected
                        ? 'bg-[#B69A70] border-[#B69A70] text-[#25282B]'
                        : 'bg-[#25282B]/85 border-white/30 text-[#F3F0E9] group-hover:bg-[#B69A70] group-hover:border-[#B69A70] group-hover:text-[#25282B]'
                    }`}
                  >
                    <Play className="w-4 h-4 fill-current translate-x-[1px]" aria-hidden="true" />
                  </span>
                </button>

                <div className="p-4 flex flex-col justify-between gap-3 flex-1">
                  <div>
                    <div className="font-mono-code text-[11px] text-[#B69A70] tabular-nums mb-1.5">
                      <span>{String(idx + 1).padStart(2, '0')}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{video.isShort ? 'Short' : 'Video'}</span>
                      <span aria-hidden="true"> · </span>
                      <span className="text-[#DCE5E8]/75">{formatYouTubeViews(video.views)}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleSelectVideo(video, true)}
                      className="text-left font-serif-disp font-semibold text-lg leading-snug text-[#F3F0E9] hover:text-[#B69A70] transition-colors line-clamp-2 m-0 cursor-pointer"
                    >
                      {video.title}
                    </button>
                  </div>

                  <div className="pt-2.5 border-t border-white/10 flex items-center justify-between gap-2 text-[11px] font-mono-code text-[#DCE5E8]/70 tabular-nums">
                    <span>{formatYouTubeDate(video.publishedAt)}</span>
                    <a
                      href={video.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-sans text-xs font-medium text-[#B69A70] hover:text-[#F3F0E9] transition-colors whitespace-nowrap"
                    >
                      <span>YouTube</span>
                      <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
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

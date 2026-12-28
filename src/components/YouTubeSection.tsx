import React, { useMemo, useState } from 'react';
import { ArrowUpRight, ExternalLink, Film, Play, Tv, Youtube } from 'lucide-react';
import {
  YOUTUBE_CHANNEL,
  YOUTUBE_VIDEOS,
  YouTubeVideoItem,
  formatYouTubeDate,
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
      className="py-16 sm:py-24 bg-[#25282B] text-[#F3F0E9] border-t border-[#25282B]/15"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Warm Charcoal Video Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 border-b border-white/15 mb-10">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <img
              src={YOUTUBE_CHANNEL.avatar}
              alt={`${YOUTUBE_CHANNEL.name} channel avatar`}
              width={72}
              height={72}
              loading="lazy"
              className="w-[72px] h-[72px] rounded-2xl object-cover border border-[#B69A70]/60 bg-[#25282B] shrink-0"
            />
            <div>
              <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B69A70] m-0">
                OFFICIAL VIDEOS · {YOUTUBE_CHANNEL.handle}
              </p>
              <h2
                id="youtube-heading"
                className="font-display font-semibold text-[clamp(2.4rem,4.8vw,4rem)] leading-[0.98] tracking-[-0.02em] text-[#F3F0E9] mt-1.5 mb-2"
              >
                Videos
              </h2>
              <p className="font-mono-code text-xs uppercase tracking-[0.08em] text-[#B69A70] m-0">
                OFFICIAL VIDEOS &amp; DJ MIXES · {YOUTUBE_CHANNEL.handle}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={YOUTUBE_CHANNEL.subscribeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#B69A70] hover:bg-[#F3F0E9] text-[#25282B] font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors whitespace-nowrap shrink-0"
            >
              <Youtube className="w-4 h-4" />
              <span>Subscribe {YOUTUBE_CHANNEL.handle}</span>
            </a>
            <a
              href={YOUTUBE_CHANNEL.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-lg border border-white/25 hover:bg-[#DCE5E8] hover:border-[#DCE5E8] hover:text-[#25282B] text-[#F3F0E9] font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Open Channel</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Rounded Cinema Stage */}
        <div
          id="youtube-cinema-stage"
          className="grid grid-cols-1 lg:grid-cols-12 gap-0 bg-[#1D2022] rounded-2xl overflow-hidden border border-white/12 shadow-[0_18px_48px_rgba(0,0,0,0.28)] mb-10"
        >
          <div className="lg:col-span-7 relative aspect-video bg-[#25282B] overflow-hidden">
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
                <div className="absolute inset-0 bg-gradient-to-t from-[#25282B]/85 via-[#25282B]/20 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="w-16 h-16 rounded-full bg-[#B69A70] group-hover:bg-[#FFFFFF] text-[#25282B] flex items-center justify-center shadow-lg transition-colors duration-200">
                    <Play className="w-6 h-6 fill-current translate-x-[1.5px]" />
                  </span>
                </div>
                <div className="absolute left-5 right-5 bottom-4 flex items-center justify-between gap-4 font-mono-code text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F3F0E9]">
                  <span className="text-[#B69A70]">
                    {activeVideo.isShort ? 'YOUTUBE SHORT' : 'MUSIC VIDEO & MIX'}
                  </span>
                  <span className="tabular-nums">PLAY INSIDE SITE</span>
                </div>
              </button>
            )}
          </div>

          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-5 border-t lg:border-t-0 lg:border-l border-white/12">
            <div>
              <div className="flex flex-wrap items-center gap-2 font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B69A70] tabular-nums">
                <span>{activeVideo.isShort ? 'SHORT' : 'FULL VIDEO'}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#B69A70]">
                  {formatYouTubeDate(activeVideo.publishedAt).toUpperCase()}
                </span>
              </div>

              <h3 className="font-display font-semibold text-2xl sm:text-[1.85rem] leading-[1.08] tracking-[-0.015em] text-[#F3F0E9] mt-3 mb-3">
                {activeVideo.title}
              </h3>

              <div className="max-h-[185px] overflow-y-auto pr-2 text-xs sm:text-[13px] leading-relaxed text-[#F3F0E9]/80 whitespace-pre-line border-t border-white/12 pt-3">
                {cleanDescription || YOUTUBE_CHANNEL.description}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/12">
              {!isPlayingEmbed ? (
                <button
                  type="button"
                  onClick={() => handleSelectVideo(activeVideo, true)}
                  className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2 rounded-lg bg-[#B69A70] hover:bg-[#FFFFFF] text-[#25282B] font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Play Video</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsPlayingEmbed(false)}
                  className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-lg border border-white/25 hover:bg-[#FFFFFF] hover:text-[#25282B] text-[#F3F0E9] font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Stop Embed</span>
                </button>
              )}

              <a
                href={activeVideo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 rounded-lg border border-white/25 hover:bg-[#DCE5E8] hover:border-[#DCE5E8] hover:text-[#25282B] font-mono-code text-[11px] font-semibold uppercase tracking-[0.1em] text-[#F3F0E9] transition-colors whitespace-nowrap shrink-0"
              >
                <span>YouTube</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Rounded Filter Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-xl border border-white/15 bg-[#25282B]">
            {(
              [
                ['all', 'All Videos', Tv],
                ['videos', 'Videos & Mixes', Film],
                ['shorts', 'Shorts', Youtube],
              ] as [VideoFilter, string, typeof Tv][]
            ).map(([key, label, Icon]) => {
              const active = filter === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  className={`inline-flex items-center gap-1.5 font-mono-code text-[11px] font-semibold uppercase tracking-[0.08em] px-4 py-2 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#B69A70] text-[#25282B]'
                      : 'text-[#F3F0E9]/80 hover:bg-white/10 hover:text-[#F3F0E9]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Rounded Video Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredVideos.map((video) => {
            const isSelected = activeVideo.id === video.id;
            return (
              <article
                key={video.id}
                className={`group flex flex-col rounded-2xl overflow-hidden bg-[#25282B] transition-all duration-200 hover:-translate-y-0.5 ${
                  isSelected
                    ? 'ring-2 ring-[#B69A70] shadow-[0_12px_28px_rgba(0,0,0,0.28)]'
                    : 'border border-white/12 hover:border-[#B69A70]/60'
                }`}
              >
                <button
                  type="button"
                  onClick={() => handleSelectVideo(video, true)}
                  aria-label={`Load and play ${video.title}`}
                  className="relative aspect-video w-full bg-[#25282B] overflow-hidden block text-left cursor-pointer"
                >
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span
                    className={`absolute right-3 bottom-3 w-10 h-10 rounded-full flex items-center justify-center shadow-md transition-colors ${
                      isSelected
                        ? 'bg-[#B69A70] text-[#25282B]'
                        : 'bg-[#25282B]/90 text-[#F3F0E9] group-hover:bg-[#B69A70] group-hover:text-[#B69A70]'
                    }`}
                  >
                    <Play className="w-4 h-4 fill-current translate-x-[1px]" />
                  </span>
                </button>

                <div className="p-4 flex flex-col justify-between gap-2.5 flex-1">
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono-code text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#B69A70] tabular-nums mb-1.5">
                      <span>{video.isShort ? 'SHORT' : 'VIDEO'}</span>
                      <span className="text-[#F3F0E9]/65 shrink-0">
                        {formatYouTubeDate(video.publishedAt).toUpperCase()}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleSelectVideo(video, true)}
                      className="text-left font-display font-semibold text-[1rem] leading-[1.2] text-[#F3F0E9] hover:text-[#B69A70] transition-colors line-clamp-2 m-0 cursor-pointer"
                    >
                      {video.title}
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono-code pt-2.5 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => handleSelectVideo(video, true)}
                      className="font-semibold uppercase tracking-[0.1em] text-[#F3F0E9] hover:text-[#B69A70] underline underline-offset-4 decoration-[#B69A70] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Watch Video
                    </button>
                    <a
                      href={video.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 font-semibold uppercase text-[#B69A70] hover:text-[#F3F0E9] transition-colors whitespace-nowrap"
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

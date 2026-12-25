import React from 'react';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import { ReleaseItem, shortDate } from '../data/studioData';
import { ReleaseCoverSVG } from './Artwork';

interface ReleaseCardProps {
  release: ReleaseItem;
  isPlaying: boolean;
  isCurrent: boolean;
  progress: number;
  onTogglePlay: (id: string) => void;
  colorIndex?: number;
}

const TILE_THEMES = [
  {
    bg: 'bg-[#FFFFFF]',
    text: 'text-[#25282B]',
    meta: 'text-[#25282B]/65',
    btn: 'bg-[#25282B] text-[#F3F0E9] hover:bg-[#B69A70] hover:text-[#25282B]',
    link: 'text-[#25282B] decoration-[#B69A70] hover:text-[#B69A70]',
    subLink: 'text-[#25282B]/70 hover:text-[#25282B]',
    price: 'text-[#8C7046]',
    progressBg: 'bg-[#25282B]/12',
    progressFill: 'bg-[#B69A70]',
  },
  {
    bg: 'bg-[#DCE5E8]',
    text: 'text-[#25282B]',
    meta: 'text-[#25282B]/70',
    btn: 'bg-[#25282B] text-[#F3F0E9] hover:bg-[#FFFFFF] hover:text-[#25282B]',
    link: 'text-[#25282B] decoration-[#25282B]/50 hover:opacity-75',
    subLink: 'text-[#25282B]/75 hover:text-[#25282B]',
    price: 'text-[#25282B]',
    progressBg: 'bg-[#25282B]/15',
    progressFill: 'bg-[#25282B]',
  },
  {
    bg: 'bg-[#25282B]',
    text: 'text-[#F3F0E9]',
    meta: 'text-[#F3F0E9]/70',
    btn: 'bg-[#B69A70] text-[#25282B] hover:bg-[#F3F0E9]',
    link: 'text-[#F3F0E9] decoration-[#B69A70] hover:text-[#B69A70]',
    subLink: 'text-[#DCE5E8]/85 hover:text-[#F3F0E9]',
    price: 'text-[#B69A70]',
    progressBg: 'bg-white/20',
    progressFill: 'bg-[#B69A70]',
  },
  {
    bg: 'bg-[#E9E2D4]',
    text: 'text-[#25282B]',
    meta: 'text-[#25282B]/70',
    btn: 'bg-[#25282B] text-[#F3F0E9] hover:bg-[#B69A70] hover:text-[#25282B]',
    link: 'text-[#25282B] decoration-[#25282B]/50 hover:opacity-75',
    subLink: 'text-[#25282B]/75 hover:text-[#25282B]',
    price: 'text-[#25282B]',
    progressBg: 'bg-[#25282B]/15',
    progressFill: 'bg-[#25282B]',
  },
];

export const ReleaseCard: React.FC<ReleaseCardProps> = ({
  release,
  isPlaying,
  isCurrent,
  progress,
  onTogglePlay,
  colorIndex = 0,
}) => {
  const theme = TILE_THEMES[Math.abs(colorIndex) % TILE_THEMES.length];
  const dateLabel = release.date
    ? shortDate(release.date).toUpperCase()
    : release.soon
      ? 'COMING 2027'
      : release.year
        ? String(release.year)
        : 'NEW RELEASE';

  const isWebshopTrack = Boolean(release.storeUrl?.includes('payhip.com'));
  const storeLinks: { label: string; url: string }[] = [];
  if (isWebshopTrack && release.storeUrl) {
    storeLinks.push({ label: release.storeName || 'Download', url: release.storeUrl });
  } else if (release.beatport) {
    storeLinks.push({ label: 'Beatport', url: release.beatport });
  }
  if (release.spotify) {
    storeLinks.push({ label: 'Spotify', url: release.spotify });
  }
  if (release.apple) {
    storeLinks.push({ label: 'Apple Music', url: release.apple });
  }
  if (release.amazon) {
    storeLinks.push({ label: 'Amazon', url: release.amazon });
  }
  if (
    !isWebshopTrack &&
    release.storeUrl &&
    release.storeName &&
    !storeLinks.some((s) => s.url === release.storeUrl)
  ) {
    storeLinks.push({ label: release.storeName, url: release.storeUrl });
  }

  return (
    <article
      className={`group flex flex-col rounded-2xl overflow-hidden border border-[#25282B]/10 shadow-[0_6px_22px_rgba(37,40,43,0.06)] ${theme.bg} ${theme.text} transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(37,40,43,0.1)] ${
        isCurrent ? 'ring-2 ring-[#B69A70] ring-offset-2 ring-offset-[#F3F0E9]' : ''
      }`}
    >
      {/* Square Cover Art */}
      <div className="relative aspect-square overflow-hidden bg-[#25282B]">
        <div
          onClick={() => onTogglePlay(release.id)}
          className="w-full h-full transition-transform duration-500 group-hover:scale-[1.03] cursor-pointer"
        >
          <ReleaseCoverSVG
            title={release.title}
            artist={release.artist}
            label={release.label}
            date={release.date}
            cat={release.cat}
            artwork={release.artwork}
            fallbackArtwork={release.fallbackArtwork}
            colors={release.colors}
          />
        </div>

        <button
          type="button"
          onClick={() => onTogglePlay(release.id)}
          aria-label={`${isCurrent && isPlaying ? 'Pause' : 'Play'} preview of ${release.title}`}
          className={`absolute right-3 bottom-3 z-10 w-11 h-11 rounded-full flex items-center justify-center shadow-md transition-colors duration-150 cursor-pointer ${theme.btn}`}
        >
          {isCurrent && isPlaying ? (
            <Pause className="w-4 h-4 fill-current" />
          ) : (
            <Play className="w-4 h-4 fill-current translate-x-[1px]" />
          )}
        </button>
      </div>

      {/* Metadata + Headline */}
      <div className="p-5 flex flex-col gap-1.5 flex-1">
        <div
          className={`flex items-center justify-between gap-2 font-mono-code text-[10.5px] uppercase tracking-[0.12em] tabular-nums ${theme.meta}`}
        >
          <span>{dateLabel}</span>
          <span className="truncate">{release.cat || release.genre}</span>
        </div>

        <button
          type="button"
          onClick={() => onTogglePlay(release.id)}
          className={`text-left font-display font-semibold text-[1.3rem] leading-[1.16] tracking-[-0.015em] m-0 cursor-pointer hover:underline underline-offset-4 ${theme.text}`}
        >
          {release.title}
        </button>

        <p className={`text-[13px] font-medium m-0 ${theme.meta}`}>
          {release.artist}
        </p>

        {isCurrent && (
          <div className={`h-[3px] w-full rounded-full mt-2 overflow-hidden ${theme.progressBg}`}>
            <div
              className={`h-full rounded-full transition-[width] duration-150 ${theme.progressFill}`}
              style={{ width: `${Math.min(100, Math.max(0, progress * 100)).toFixed(2)}%` }}
            />
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 mt-auto pt-4 text-[11px] font-mono-code uppercase tracking-[0.08em]">
          {storeLinks.length > 0 ? (
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              {storeLinks.slice(0, 3).map((store, sIdx) => (
                <a
                  key={store.label}
                  href={store.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`font-semibold transition-colors inline-flex items-center gap-0.5 whitespace-nowrap shrink-0 ${
                    sIdx === 0 ? `underline underline-offset-4 ${theme.link}` : theme.subLink
                  }`}
                >
                  {store.label} <ArrowUpRight className="w-3 h-3" />
                </a>
              ))}
            </div>
          ) : (
            <button
              type="button"
              onClick={() => onTogglePlay(release.id)}
              className={`font-semibold underline underline-offset-4 inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer ${theme.link}`}
            >
              {isCurrent && isPlaying ? 'Pause' : 'Listen'}
            </button>
          )}

          {(release.price || release.duration || release.bpm) && (
            <span className={`font-semibold tabular-nums ml-auto ${theme.price}`}>
              {release.price || release.duration || `${release.bpm} BPM`}
            </span>
          )}
        </div>
      </div>
    </article>
  );
};

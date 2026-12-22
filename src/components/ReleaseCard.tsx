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
    bg: 'bg-[#063439]',
    text: 'text-[#ffffff]',
    meta: 'text-[#e8f0f8]',
    btn: 'bg-[#e18767] text-[#060707] hover:bg-[#ffffff]',
    link: 'text-[#ffffff] decoration-[#e18767] hover:text-[#e18767]',
    subLink: 'text-[#e8f0f8]/80 hover:text-[#ffffff]',
    price: 'text-[#e18767]',
    border: 'border-[#063439]',
  },
  {
    bg: 'bg-[#6394d0]',
    text: 'text-[#060707]',
    meta: 'text-[#060707]/80',
    btn: 'bg-[#060707] text-[#ffffff] hover:bg-[#ffffff] hover:text-[#060707]',
    link: 'text-[#060707] decoration-[#060707] hover:opacity-75',
    subLink: 'text-[#060707]/80 hover:text-[#060707]',
    price: 'text-[#060707]',
    border: 'border-[#6394d0]',
  },
  {
    bg: 'bg-[#1c7e81]',
    text: 'text-[#ffffff]',
    meta: 'text-[#ffffff]/90',
    btn: 'bg-[#060707] text-[#ffffff] hover:bg-[#e18767] hover:text-[#060707]',
    link: 'text-[#ffffff] decoration-[#ffffff] hover:text-[#e18767]',
    subLink: 'text-[#ffffff]/85 hover:text-[#e18767]',
    price: 'text-[#ffffff]',
    border: 'border-[#1c7e81]',
  },
  {
    bg: 'bg-[#e18767]',
    text: 'text-[#060707]',
    meta: 'text-[#060707]/80',
    btn: 'bg-[#060707] text-[#ffffff] hover:bg-[#ffffff] hover:text-[#060707]',
    link: 'text-[#060707] decoration-[#060707] hover:opacity-75',
    subLink: 'text-[#060707]/80 hover:text-[#060707]',
    price: 'text-[#060707]',
    border: 'border-[#e18767]',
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
      className={`group flex flex-col ${theme.bg} ${theme.text} transition-transform duration-200 hover:-translate-y-0.5 ${
        isCurrent ? 'ring-2 ring-[#060707] ring-offset-2' : ''
      }`}
    >
      {/* Flush Square Cover Art */}
      <div className="relative aspect-square overflow-hidden bg-[#060707]">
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
          className={`absolute right-0 bottom-0 z-10 w-11 h-11 flex items-center justify-center transition-colors duration-150 cursor-pointer ${theme.btn}`}
        >
          {isCurrent && isPlaying ? (
            <Pause className="w-4 h-4 fill-current" />
          ) : (
            <Play className="w-4 h-4 fill-current translate-x-[1px]" />
          )}
        </button>
      </div>

      {/* Repeating Monospaced Date + Bold Uppercase Headline */}
      <div className="p-4 sm:p-5 flex flex-col gap-1.5 flex-1">
        <div
          className={`flex items-center justify-between gap-2 font-mono-code text-[10.5px] uppercase tracking-[0.12em] tabular-nums ${theme.meta}`}
        >
          <span>{dateLabel}</span>
          <span className="truncate">{release.cat || release.genre}</span>
        </div>

        <button
          type="button"
          onClick={() => onTogglePlay(release.id)}
          className={`text-left font-display font-semibold text-[1.35rem] leading-[1.14] tracking-[-0.015em] m-0 cursor-pointer hover:underline underline-offset-4 ${theme.text}`}
        >
          {release.title}
        </button>

        <p className={`text-[13px] font-medium m-0 ${theme.meta}`}>
          {release.artist}
        </p>

        {isCurrent && (
          <div className="h-[3px] w-full bg-black/20 mt-2 overflow-hidden">
            <div
              className="h-full bg-[#ffffff] transition-[width] duration-150"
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

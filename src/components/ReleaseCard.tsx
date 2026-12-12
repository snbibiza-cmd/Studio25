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
}

const WAVE_BARS = Array.from({ length: 24 }).map((_, i) =>
  5 + Math.round(Math.abs(Math.sin(i * 0.7)) * 16)
);

export const ReleaseCard: React.FC<ReleaseCardProps> = ({
  release,
  isPlaying,
  isCurrent,
  progress,
  onTogglePlay,
}) => {
  const activeBars = isCurrent ? Math.floor(WAVE_BARS.length * progress) : -1;
  const statusLabel = release.soon
    ? 'Coming soon'
    : release.preorder
      ? 'Preorder'
      : release.labelId && release.labelId !== 'twnty5'
        ? release.label
        : 'Out now';

  const storeLinks: { label: string; url: string }[] = [];
  if (release.spotify) {
    storeLinks.push({ label: 'Spotify', url: release.spotify });
  }
  if (release.apple) {
    storeLinks.push({ label: 'Apple Music', url: release.apple });
  }
  if (release.beatport) {
    storeLinks.push({ label: 'Beatport', url: release.beatport });
  }
  if (release.amazon) {
    storeLinks.push({ label: 'Amazon', url: release.amazon });
  }
  if (
    release.storeUrl &&
    release.storeName &&
    !storeLinks.some((s) => s.url === release.storeUrl)
  ) {
    storeLinks.push({ label: release.storeName, url: release.storeUrl });
  }

  return (
    <article
      className={`group flex flex-col border rounded-lg overflow-hidden bg-[#FAF8F4] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(37,40,43,0.08)] ${
        isCurrent ? 'border-[#826842]' : 'border-[#25282B]/12 hover:border-[#25282B]/30'
      }`}
    >
      <div className="relative aspect-square overflow-hidden bg-[#25282B]">
        <div
          onClick={() => onTogglePlay(release.id)}
          className="w-full h-full transition-transform duration-700 group-hover:scale-[1.03] cursor-pointer"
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
          className={`absolute right-3 bottom-3 z-10 w-11 h-11 rounded-full flex items-center justify-center border transition-all duration-200 cursor-pointer ${
            isCurrent
              ? 'bg-[#B69A70] border-[#B69A70] text-[#25282B] scale-105'
              : 'bg-[#F3F0E9]/92 border-[#25282B]/20 text-[#25282B] hover:bg-[#B69A70] hover:border-[#B69A70]'
          }`}
        >
          {isCurrent && isPlaying ? (
            <Pause className="w-4 h-4 fill-current" />
          ) : (
            <Play className="w-4 h-4 fill-current translate-x-[1px]" />
          )}
        </button>
      </div>

      <div className="p-5 flex flex-col gap-2 flex-1">
        <div className="flex items-center gap-1.5 flex-wrap text-xs text-[#6C7176] tabular-nums">
          <span
            className={
              release.preorder || release.soon ? 'text-[#826842] font-medium' : 'text-[#4F5459]'
            }
          >
            {statusLabel}
          </span>
          <span aria-hidden="true">·</span>
          <span>{release.genre}</span>
          {release.cat && (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-mono-code text-[11px] text-[#826842]">{release.cat}</span>
            </>
          )}
        </div>

        <h3 className="font-serif-disp font-semibold text-xl leading-snug text-[#25282B] m-0">
          {release.title}
        </h3>

        <p className="text-xs text-[#4F5459] m-0 tabular-nums">
          {release.artist}
          {release.date
            ? ` · ${shortDate(release.date)}`
            : release.soon
              ? ' · Coming soon'
              : release.year
                ? ` · ${release.year}`
                : ''}
        </p>

        <div className="flex items-end gap-[2px] h-5 my-1" aria-hidden="true">
          {WAVE_BARS.map((h, idx) => {
            const lit = isCurrent && idx <= activeBars;
            return (
              <span
                key={idx}
                style={{ height: `${h}px` }}
                className={`flex-1 transition-colors duration-150 ${
                  lit
                    ? 'bg-[#826842]'
                    : isCurrent
                      ? 'bg-[#B69A70]/55'
                      : 'bg-[#25282B]/12'
                }`}
              />
            );
          })}
        </div>

        <p className="text-[13px] leading-relaxed text-[#4F5459] m-0">{release.note}</p>

        <div className="flex flex-wrap items-center justify-between gap-2.5 mt-auto pt-3 border-t border-[#25282B]/10 text-xs">
          {storeLinks.length > 0 ? (
            <div className="flex flex-wrap items-center gap-3">
              {storeLinks.map((store, sIdx) => (
                <a
                  key={store.label}
                  href={store.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`font-medium transition-colors inline-flex items-center gap-1 whitespace-nowrap shrink-0 ${
                    sIdx === 0
                      ? 'text-[#25282B] hover:text-[#826842]'
                      : 'text-[#4F5459] hover:text-[#25282B]'
                  }`}
                >
                  {store.label} <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          ) : (
            <button
              type="button"
              onClick={() => onTogglePlay(release.id)}
              className="font-medium text-[#25282B] hover:text-[#826842] transition-colors inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isCurrent && isPlaying ? 'Pause preview' : 'Play preview'}
            </button>
          )}

          {(release.price || release.duration || release.bpm) && (
            <span className="font-mono-code text-[11px] font-medium text-[#826842] tabular-nums ml-auto">
              {release.price || release.duration || `${release.bpm} BPM`}
            </span>
          )}
        </div>
      </div>
    </article>
  );
};

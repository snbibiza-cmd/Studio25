import React from 'react';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import { CONFIG, JUST_DENNIS_SPOTIFY_TRACKS, payhipHref } from '../data/studioData';
import { PreviewState } from '../lib/audioPreview';
import { ReleaseCoverSVG } from '../components/Artwork';

interface ShopPageProps {
  onNavigate: (hash: string) => void;
  preview: PreviewState;
  onTogglePlay: (id: string) => void;
  onToast: (msg: string) => void;
}

export const ShopPage: React.FC<ShopPageProps> = ({
  onNavigate,
  preview,
  onTogglePlay,
}) => {
  const storeUrl = payhipHref(null);

  return (
    <section className="bg-[#ffffff] text-[#060707] pt-28 sm:pt-36 pb-16 sm:pb-24">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#1c7e81] m-0">
          Catalogue &amp; Store
        </p>
        <h1 className="font-serif-disp font-semibold text-[clamp(2.4rem,4.8vw,4rem)] leading-[1.02] text-[#060707] mt-3 mb-4">
          Support Studio 25 Releases.
        </h1>
        <p className="text-base leading-relaxed text-[#060707]/80 max-w-[56ch] mb-10">
          Stream and purchase official releases from TWNTY5 Records, Funky Gorilla Records, and
          Just Dennis on Beatport and Spotify.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="border border-[#060707]/12 bg-[#FFFFFF] rounded-none p-8 flex flex-col justify-between gap-6 shadow-[0_2px_16px_rgba(6,7,7,0.04)]">
            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-[#1c7e81] m-0 mb-2">
                Beatport Storefronts
              </p>
              <h2 className="font-serif-disp font-semibold text-2xl text-[#060707] m-0 mb-3">
                TWNTY5 &amp; Funky Gorilla Records
              </h2>
              <p className="text-sm leading-relaxed text-[#060707]/80 m-0">
                Browse official Studio 25 DJ and electronic releases across TWNTY5 Records (#25645)
                and Funky Gorilla Records (#21116) in uncompressed WAV and AIFF formats.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={CONFIG.beatportLabel}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#063439] text-[#ffffff] text-sm font-medium px-6 py-3 rounded-none hover:bg-[#e18767] hover:text-[#060707] transition-colors whitespace-nowrap"
              >
                TWNTY5 on Beatport <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={CONFIG.beatportFunkyGorilla}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#060707] text-[#060707] text-sm font-medium px-6 py-3 rounded-none hover:bg-[#063439] hover:text-[#ffffff] transition-colors whitespace-nowrap"
              >
                Funky Gorilla on Beatport <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="border border-[#060707]/12 bg-[#FFFFFF] rounded-none p-8 flex flex-col justify-between gap-6 shadow-[0_2px_16px_rgba(6,7,7,0.04)]">
            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-[#1c7e81] m-0 mb-2">
                Streaming &amp; Discovery
              </p>
              <h2 className="font-serif-disp font-semibold text-2xl text-[#060707] m-0 mb-3">
                Just Dennis on Spotify
              </h2>
              <p className="text-sm leading-relaxed text-[#060707]/80 m-0">
                Stream all 10 working tracks from Just Dennis — including Waiting for you,
                Regenerate, Sahara, Super Heroes, Mr Raider, and Resurrection.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={CONFIG.spotifyArtist}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#063439] text-[#ffffff] text-sm font-medium px-6 py-3 rounded-none hover:bg-[#e18767] hover:text-[#060707] transition-colors"
              >
                Listen on Spotify <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={CONFIG.youtubeChannel}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#060707]/25 text-[#060707] text-sm font-medium px-6 py-3 rounded-none hover:border-[#060707] transition-colors"
              >
                YouTube <ArrowUpRight className="w-4 h-4" />
              </a>
              {storeUrl && (
                <a
                  href={storeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#060707]/25 text-[#060707] text-sm font-medium px-6 py-3 rounded-none hover:border-[#060707] transition-colors"
                >
                  Payhip Store <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
              <a
                href="#/releases"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#/releases');
                }}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#1c7e81] hover:text-[#060707] px-2 py-3"
              >
                Explore Our Catalogue <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Full 10-Song Playable Spotify Tracklist */}
        <div className="border border-[#060707]/12 bg-[#FFFFFF] rounded-none overflow-hidden shadow-[0_2px_16px_rgba(6,7,7,0.04)]">
          <div className="flex items-center justify-between gap-4 flex-wrap px-6 py-4 border-b border-[#060707]/12 bg-[#ffffff]/60">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#1c7e81] m-0">
                Official Spotify Discography
              </p>
              <h3 className="font-serif-disp font-semibold text-2xl text-[#060707] mt-0.5 mb-0">
                Just Dennis — All 10 Songs
              </h3>
            </div>
            <a
              href={CONFIG.spotifyArtist}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium text-[#060707] hover:text-[#1c7e81] inline-flex items-center gap-1"
            >
              Open Artist Profile <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {JUST_DENNIS_SPOTIFY_TRACKS.map((track, idx) => {
            const isCurrent = preview.currentId === track.id;
            const isPlaying = isCurrent && preview.playing;
            return (
              <div
                key={track.id}
                className={`flex items-center gap-4 px-5 sm:px-6 py-3.5 border-b last:border-b-0 border-[#060707]/10 transition-colors ${
                  isCurrent ? 'bg-[#e18767]/12' : 'hover:bg-[#ffffff]/70'
                }`}
              >
                <span className="font-mono-code text-xs text-[#1c7e81] w-6 shrink-0 tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div className="w-11 h-11 rounded overflow-hidden border border-[#060707]/15 shrink-0 bg-[#063439]">
                  <ReleaseCoverSVG
                    title={track.title}
                    artist={track.artist}
                    label={track.label}
                    date={track.date}
                    artwork={track.artwork}
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <button
                    type="button"
                    onClick={() => onTogglePlay(track.id)}
                    className="text-left font-serif-disp font-semibold text-lg text-[#060707] hover:text-[#1c7e81] truncate cursor-pointer block max-w-full"
                  >
                    {track.title}
                  </button>
                  <p className="text-xs text-[#060707]/80 m-0 truncate">{track.artist}</p>
                </div>
                <span className="hidden sm:inline font-mono-code text-xs text-[#063439] tabular-nums">
                  {track.duration}
                </span>
                <button
                  type="button"
                  onClick={() => onTogglePlay(track.id)}
                  aria-label={`${isPlaying ? 'Pause' : 'Play'} ${track.title}`}
                  className={`w-9 h-9 rounded-full flex items-center justify-center border transition-colors cursor-pointer shrink-0 ${
                    isCurrent
                      ? 'bg-[#063439] border-[#060707] text-[#ffffff]'
                      : 'border-[#060707]/25 text-[#060707] hover:bg-[#063439] hover:text-[#ffffff]'
                  }`}
                >
                  {isPlaying ? (
                    <Pause className="w-3.5 h-3.5 fill-current" />
                  ) : (
                    <Play className="w-3.5 h-3.5 fill-current translate-x-[1px]" />
                  )}
                </button>
                <a
                  href={track.spotify || CONFIG.spotifyArtist}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#060707] hover:text-[#1c7e81] whitespace-nowrap"
                >
                  Spotify <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

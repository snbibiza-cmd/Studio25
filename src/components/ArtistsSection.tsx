import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Disc3, Pause, Play, Sparkles, Users } from 'lucide-react';
import {
  STUDIO_ARTISTS,
  StudioArtist,
  matchesArtistFilter,
} from '../data/artistsData';
import { ALL_RELEASES, ReleaseItem } from '../data/studioData';
import { PreviewState } from '../lib/audioPreview';
import { ReleaseCoverSVG } from './Artwork';

interface ArtistsSectionProps {
  preview: PreviewState;
  onTogglePlay: (id: string) => void;
  onNavigate?: (to: string) => void;
}

const ARTIST_PROFILE_ROUTES: Record<string, string> = {
  'just-dennis': '/artists/just-dennis',
  'dead-as-disko': '/artists/dead-as-disko',
};

type ArtistSectionTab = 'main-artists' | 'full-roster' | 'artists-releases';

const MAIN_ARTIST_IDS = new Set(['just-dennis', 'dead-as-disko']);

const ARTIST_TILES = [
  {
    bg: 'bg-[#063439]',
    text: 'text-[#ffffff]',
    meta: 'text-[#e18767]',
    body: 'text-[#ffffff]/85',
    btn: 'bg-[#e18767] text-[#060707] hover:bg-[#ffffff]',
    link: 'text-[#ffffff] decoration-[#e18767] hover:text-[#e18767]',
    subLink: 'text-[#ffffff]/80 hover:text-[#6394d0]',
    ring: 'ring-2 ring-[#060707] ring-offset-2',
  },
  {
    bg: 'bg-[#6394d0]',
    text: 'text-[#060707]',
    meta: 'text-[#060707]',
    body: 'text-[#060707]/85',
    btn: 'bg-[#060707] text-[#ffffff] hover:bg-[#ffffff] hover:text-[#060707]',
    link: 'text-[#060707] decoration-[#060707] hover:opacity-70',
    subLink: 'text-[#060707]/80 hover:text-[#060707]',
    ring: 'ring-2 ring-[#060707] ring-offset-2',
  },
  {
    bg: 'bg-[#1c7e81]',
    text: 'text-[#ffffff]',
    meta: 'text-[#ffffff]',
    body: 'text-[#ffffff]/90',
    btn: 'bg-[#060707] text-[#ffffff] hover:bg-[#e18767] hover:text-[#060707]',
    link: 'text-[#ffffff] decoration-[#ffffff] hover:text-[#e18767]',
    subLink: 'text-[#ffffff]/85 hover:text-[#e18767]',
    ring: 'ring-2 ring-[#060707] ring-offset-2',
  },
  {
    bg: 'bg-[#e18767]',
    text: 'text-[#060707]',
    meta: 'text-[#060707]',
    body: 'text-[#060707]/85',
    btn: 'bg-[#060707] text-[#ffffff] hover:bg-[#ffffff] hover:text-[#060707]',
    link: 'text-[#060707] decoration-[#060707] hover:opacity-70',
    subLink: 'text-[#060707]/80 hover:text-[#060707]',
    ring: 'ring-2 ring-[#060707] ring-offset-2',
  },
];

const ArtistPortrait: React.FC<{
  artist: StudioArtist;
  sizeClass?: string;
}> = ({ artist, sizeClass = 'w-full h-full' }) => {
  const [failed, setFailed] = useState(false);
  const initials = artist.name
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0] || '')
    .join('')
    .toUpperCase();

  if (failed || !artist.avatar) {
    return (
      <div
        className={`${sizeClass} bg-[#063439] flex items-center justify-center text-[#ffffff] font-display font-bold text-2xl select-none`}
      >
        {initials}
      </div>
    );
  }

  return (
    <img
      src={artist.avatar}
      alt={artist.name}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className={`${sizeClass} object-cover`}
    />
  );
};

export const ArtistsSection: React.FC<ArtistsSectionProps> = ({
  preview,
  onTogglePlay,
  onNavigate,
}) => {
  const [activeTab, setActiveTab] = useState<ArtistSectionTab>('main-artists');
  const [selectedArtistId, setSelectedArtistId] = useState<string>('all');

  const artistReleaseMap = useMemo(() => {
    const map = new Map<string, ReleaseItem[]>();
    for (const artist of STUDIO_ARTISTS) {
      const matched = ALL_RELEASES.filter((r) => matchesArtistFilter(r, artist));
      const seen = new Map<string, ReleaseItem>();
      for (const rel of matched) {
        const key = rel.title.toLowerCase().trim();
        const prev = seen.get(key);
        if (!prev || (!prev.cat && rel.cat) || (!prev.spotify && rel.spotify)) {
          seen.set(key, rel);
        }
      }
      map.set(artist.id, Array.from(seen.values()));
    }
    return map;
  }, []);

  const allRosterReleases = useMemo(() => {
    const seenIds = new Set<string>();
    const combined: ReleaseItem[] = [];
    for (const artist of STUDIO_ARTISTS) {
      for (const rel of artistReleaseMap.get(artist.id) || []) {
        if (!seenIds.has(rel.id)) {
          seenIds.add(rel.id);
          combined.push(rel);
        }
      }
    }
    return combined;
  }, [artistReleaseMap]);

  const filteredReleases = useMemo(() => {
    if (selectedArtistId === 'all') return allRosterReleases;
    return artistReleaseMap.get(selectedArtistId) || [];
  }, [selectedArtistId, allRosterReleases, artistReleaseMap]);

  const mainArtists = useMemo(
    () => STUDIO_ARTISTS.filter((artist) => MAIN_ARTIST_IDS.has(artist.id)),
    []
  );

  const rosterArtists = useMemo(
    () => STUDIO_ARTISTS.filter((artist) => !MAIN_ARTIST_IDS.has(artist.id)),
    []
  );

  const openArtistReleases = (artistId: string) => {
    setSelectedArtistId(artistId);
    setActiveTab('artists-releases');
  };

  return (
    <section
      id="artists"
      aria-labelledby="artists-heading"
      className="py-16 sm:py-24 bg-[#ffffff] text-[#060707] border-t-2 border-[#060707]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b-2 border-[#060707] mb-10">
          <div>
            <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1c7e81] m-0">
              MAIN ARTISTS · FULL ROSTER · RELEASES
            </p>
            <h2
              id="artists-heading"
              className="font-display font-bold text-[clamp(2.4rem,4.8vw,4rem)] leading-[0.96] tracking-[-0.02em] text-[#060707] mt-2 mb-2"
            >
              Artists
            </h2>
            <p className="text-[15px] text-[#060707]/80 max-w-[58ch] m-0">
              Producers, vocalists, and collectives across Studio 25. Preview featured tracks live
              or open every artist profile directly on Spotify and Beatport.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Artist roster views"
            className="inline-flex flex-wrap border-2 border-[#060707] bg-[#ffffff] shrink-0"
          >
            {(
              [
                ['main-artists', 'Main Artists', Sparkles],
                ['full-roster', 'Full Roster', Users],
                ['artists-releases', 'Artists Releases', Disc3],
              ] as [ArtistSectionTab, string, typeof Users][]
            ).map(([key, label, Icon]) => {
              const active = activeTab === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(key)}
                  className={`inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 border-r last:border-r-0 border-[#060707]/20 font-mono-code text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#060707] text-[#ffffff]'
                      : 'text-[#060707] hover:bg-[#e18767]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* TAB 1: MAIN ARTISTS & TAB 2: FULL ROSTER — Color-blocked portrait tiles */}
        {(activeTab === 'main-artists' || activeTab === 'full-roster') && (
          <div className={`grid grid-cols-1 sm:grid-cols-2 ${activeTab === 'main-artists' ? 'lg:grid-cols-2' : 'lg:grid-cols-3'} gap-5`}>
            {(activeTab === 'main-artists' ? mainArtists : rosterArtists).map((artist, idx) => {
              const t = ARTIST_TILES[idx % ARTIST_TILES.length];
              const isCurrent = preview.currentId === artist.featuredReleaseId;
              const isPlaying = isCurrent && preview.playing;
              const roleBadge =
                artist.id === 'just-dennis'
                  ? 'FOUNDER · MAIN ARTIST'
                  : artist.id === 'dead-as-disko'
                    ? 'MAIN ARTIST'
                    : 'ROSTER ARTIST';

              return (
                <article
                  key={artist.id}
                  className={`group flex flex-col justify-between ${t.bg} ${t.text} transition-transform duration-200 hover:-translate-y-0.5 ${
                    isCurrent ? t.ring : ''
                  }`}
                >
                  <div>
                    <div className="relative aspect-square bg-[#060707] overflow-hidden">
                      <ArtistPortrait
                        artist={artist}
                        sizeClass="w-full h-full transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <button
                        type="button"
                        onClick={() => onTogglePlay(artist.featuredReleaseId)}
                        aria-label={`${isPlaying ? 'Pause' : 'Play'} ${artist.featuredTrackTitle} by ${artist.name}`}
                        className={`absolute right-0 bottom-0 w-11 h-11 flex items-center justify-center transition-colors cursor-pointer ${t.btn}`}
                      >
                        {isPlaying ? (
                          <Pause className="w-4 h-4 fill-current" />
                        ) : (
                          <Play className="w-4 h-4 fill-current translate-x-[1px]" />
                        )}
                      </button>
                    </div>

                    <div className="p-4 sm:p-5">
                      <span className={`block font-mono-code text-[10.5px] uppercase tracking-[0.12em] mb-1 ${t.meta}`}>
                        {roleBadge}
                      </span>

                      <h3 className={`font-display font-bold text-[1.45rem] leading-[1.02] tracking-[-0.02em] m-0 mb-1.5 ${t.text}`}>
                        {ARTIST_PROFILE_ROUTES[artist.id] && onNavigate ? (
                          <a
                            href={ARTIST_PROFILE_ROUTES[artist.id]}
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigate(ARTIST_PROFILE_ROUTES[artist.id]);
                            }}
                            className="hover:underline underline-offset-4"
                          >
                            {artist.name}
                          </a>
                        ) : (
                          artist.name
                        )}
                      </h3>

                      <p className={`font-mono-code text-[11px] m-0 mb-2 truncate ${t.body}`}>
                        {artist.genres}
                      </p>

                      <p className={`text-[13px] leading-relaxed m-0 line-clamp-2 ${t.body}`}>
                        {artist.bio}
                      </p>
                    </div>
                  </div>

                  <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-3 border-t border-current/20 flex items-center justify-between gap-2 flex-wrap font-mono-code text-[11px] uppercase tracking-[0.06em]">
                    <button
                      type="button"
                      onClick={() => openArtistReleases(artist.id)}
                      className={`font-semibold underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${t.link}`}
                    >
                      Releases
                    </button>

                    <div className="flex items-center gap-3 shrink-0">
                      <a
                        href={artist.spotifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-0.5 font-semibold transition-colors whitespace-nowrap shrink-0 ${t.link}`}
                      >
                        <span>Spotify</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                      {artist.beatportUrl && (
                        <a
                          href={artist.beatportUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-0.5 font-medium transition-colors whitespace-nowrap shrink-0 ${t.subLink}`}
                        >
                          <span>Beatport</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* TAB 2: ARTISTS RELEASES */}
        {activeTab === 'artists-releases' && (
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
              <div className="inline-flex flex-wrap border-2 border-[#060707] bg-[#ffffff]">
                <button
                  type="button"
                  onClick={() => setSelectedArtistId('all')}
                  className={`font-mono-code text-[11px] font-semibold uppercase px-3 py-2 border-r border-[#060707]/20 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedArtistId === 'all'
                      ? 'bg-[#063439] text-[#ffffff]'
                      : 'text-[#060707] hover:bg-[#e18767]'
                  }`}
                >
                  All Artists
                </button>
                {STUDIO_ARTISTS.map((artist) => {
                  const active = selectedArtistId === artist.id;
                  return (
                    <button
                      key={artist.id}
                      type="button"
                      onClick={() => setSelectedArtistId(artist.id)}
                      className={`font-mono-code text-[11px] font-semibold uppercase px-3 py-2 border-r last:border-r-0 border-[#060707]/20 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#063439] text-[#ffffff]'
                          : 'text-[#060707] hover:bg-[#e18767]'
                      }`}
                    >
                      {artist.name}
                    </button>
                  );
                })}
              </div>

              {selectedArtistId !== 'all' && (() => {
                const chosen = STUDIO_ARTISTS.find((a) => a.id === selectedArtistId);
                if (!chosen) return null;
                return (
                  <a
                    href={chosen.spotifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 bg-[#e18767] hover:bg-[#060707] text-[#060707] hover:text-[#ffffff] font-mono-code text-[11px] font-semibold uppercase transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Open {chosen.name} on Spotify</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                );
              })()}
            </div>

            <div className="border-2 border-[#060707] bg-[#ffffff]">
              {filteredReleases.map((rel, idx) => {
                const isRowCurrent = preview.currentId === rel.id;
                const isRowPlaying = isRowCurrent && preview.playing;
                return (
                  <div
                    key={rel.id}
                    className={`flex flex-wrap sm:flex-nowrap items-center justify-between gap-4 px-3.5 sm:px-5 py-3.5 border-b last:border-b-0 border-[#060707]/15 transition-colors ${
                      isRowCurrent ? 'bg-[#e18767] text-[#060707]' : 'hover:bg-[#f4f7fa]'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0 flex-1">
                      <span className="font-mono-code text-xs font-semibold text-[#060707] w-6 shrink-0 tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>

                      <div className="w-11 h-11 overflow-hidden shrink-0 border border-[#060707] bg-[#060707]">
                        <ReleaseCoverSVG
                          title={rel.title}
                          artist={rel.artist}
                          label={rel.label}
                          date={rel.date}
                          cat={rel.cat}
                          artwork={rel.artwork}
                          fallbackArtwork={rel.fallbackArtwork}
                          colors={rel.colors}
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <button
                          type="button"
                          onClick={() => onTogglePlay(rel.id)}
                          className="text-left font-display font-bold text-base leading-tight text-[#060707] hover:underline m-0 truncate block w-full cursor-pointer"
                        >
                          {rel.title}
                        </button>
                        <p className="text-xs text-[#060707]/75 m-0 mt-0.5 truncate tabular-nums">
                          {rel.artist} · {rel.label}
                          {rel.cat ? ` · ${rel.cat}` : ''}
                          {rel.duration ? ` · ${rel.duration}` : ` · ${rel.bpm} BPM`}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onTogglePlay(rel.id)}
                        aria-label={`${isRowPlaying ? 'Pause' : 'Play'} ${rel.title}`}
                        className={`inline-flex items-center gap-1.5 min-h-[36px] px-3.5 py-1.5 border-2 border-[#060707] font-mono-code text-[11px] font-semibold uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isRowCurrent
                            ? 'bg-[#060707] text-[#ffffff]'
                            : 'bg-[#ffffff] text-[#060707] hover:bg-[#060707] hover:text-[#ffffff]'
                        }`}
                      >
                        {isRowPlaying ? (
                          <>
                            <Pause className="w-3.5 h-3.5 fill-current" />
                            <span>Pause</span>
                          </>
                        ) : (
                          <>
                            <Play className="w-3.5 h-3.5 fill-current" />
                            <span>Play</span>
                          </>
                        )}
                      </button>

                      {rel.spotify && (
                        <a
                          href={rel.spotify}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 min-h-[36px] px-3 py-1.5 border-2 border-[#060707] bg-[#ffffff] hover:bg-[#6394d0] font-mono-code text-[11px] font-semibold uppercase text-[#060707] transition-colors whitespace-nowrap shrink-0"
                        >
                          <span>Spotify</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}

                      {rel.beatport && (
                        <a
                          href={rel.beatport}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 min-h-[36px] px-3 py-1.5 border-2 border-[#060707] bg-[#ffffff] hover:bg-[#1c7e81] hover:text-[#ffffff] font-mono-code text-[11px] font-semibold uppercase text-[#060707] transition-colors whitespace-nowrap shrink-0"
                        >
                          <span>Beatport</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Official Spotify Profiles Strip */}
        <div className="mt-12 pt-6 border-t-2 border-[#060707] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <span className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.16em] text-[#063439] shrink-0">
            OFFICIAL SPOTIFY PROFILES
          </span>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {STUDIO_ARTISTS.map((artist) => (
              <a
                key={artist.id}
                href={artist.spotifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono-code text-xs font-semibold uppercase text-[#060707] hover:text-[#1c7e81] underline underline-offset-4 decoration-[#e18767] transition-colors whitespace-nowrap"
              >
                <span>{artist.name}</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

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
}

type ArtistSectionTab = 'our-artists' | 'artists-releases' | 'new-artists';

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
        className={`${sizeClass} bg-gradient-to-br from-[#25282B] to-[#3B3328] flex items-center justify-center text-[#B69A70] font-serif-disp font-semibold text-2xl select-none`}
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
}) => {
  const [activeTab, setActiveTab] = useState<ArtistSectionTab>('our-artists');
  const [selectedArtistId, setSelectedArtistId] = useState<string>('all');

  const artistReleaseMap = useMemo(() => {
    const map = new Map<string, ReleaseItem[]>();
    for (const artist of STUDIO_ARTISTS) {
      const matched = ALL_RELEASES.filter((r) => matchesArtistFilter(r, artist));
      // Deduplicate by lowercase title while keeping entries with catalog codes or Spotify links first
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

  const newArtists = useMemo(
    () => STUDIO_ARTISTS.filter((artist) => artist.isNew),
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
      className="py-16 sm:py-24 bg-[#FAF8F4] text-[#25282B] border-t border-[#25282B]/10"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header + Unified Section Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-9">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#826842] m-0">
              Our Artists · Artists Releases · New Artists
            </p>
            <h2
              id="artists-heading"
              className="font-serif-disp font-semibold text-[clamp(2.1rem,4vw,3.3rem)] leading-[1.04] tracking-[-0.015em] text-[#25282B] mt-2 mb-2 max-w-2xl text-balance"
            >
              Our Artists &amp; Roster
            </h2>
            <p className="text-[15.5px] text-[#4F5459] max-w-[58ch] m-0">
              Producers, vocalists, and collectives across Studio 25 — preview featured tracks directly in your browser or visit every artist on Spotify and Beatport.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Artist roster views"
            className="inline-flex flex-wrap border border-[#25282B]/15 bg-[#F3F0E9] rounded-lg p-1 gap-1 shrink-0"
          >
            {(
              [
                ['our-artists', `Our Artists (${STUDIO_ARTISTS.length})`, Users],
                ['artists-releases', `Artists Releases (${allRosterReleases.length})`, Disc3],
                ['new-artists', `New Artists (${newArtists.length})`, Sparkles],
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
                  className={`inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#25282B] text-[#F3F0E9]'
                      : 'text-[#4F5459] hover:text-[#25282B]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* TAB 1: OUR ARTISTS */}
        {activeTab === 'our-artists' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {STUDIO_ARTISTS.map((artist) => {
              const releases = artistReleaseMap.get(artist.id) || [];
              const isCurrent = preview.currentId === artist.featuredReleaseId;
              const isPlaying = isCurrent && preview.playing;

              return (
                <article
                  key={artist.id}
                  className="bg-[#F3F0E9]/85 border border-[#25282B]/12 rounded-xl overflow-hidden flex flex-col justify-between transition-all duration-200 hover:border-[#826842] hover:-translate-y-0.5"
                >
                  <div>
                    <div className="relative aspect-square bg-[#25282B] overflow-hidden group">
                      <ArtistPortrait
                        artist={artist}
                        sizeClass="w-full h-full transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#191B1E]/80 via-[#191B1E]/20 to-transparent" />
                      <div className="absolute left-4 right-16 bottom-3.5 text-xs text-[#F3F0E9] min-w-0">
                        <span className="block font-mono-code text-[10px] uppercase tracking-[0.14em] text-[#B69A70]">
                          Featured Track
                        </span>
                        <span className="block font-medium truncate mt-0.5">
                          {artist.featuredTrackTitle}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onTogglePlay(artist.featuredReleaseId)}
                        aria-label={`${isPlaying ? 'Pause' : 'Play'} ${artist.featuredTrackTitle} by ${artist.name}`}
                        className={`absolute right-3.5 bottom-3.5 w-11 h-11 rounded-full flex items-center justify-center border transition-all duration-150 cursor-pointer ${
                          isCurrent
                            ? 'bg-[#B69A70] border-[#B69A70] text-[#25282B]'
                            : 'bg-[#25282B]/90 border-white/30 text-[#F3F0E9] hover:bg-[#B69A70] hover:border-[#B69A70] hover:text-[#25282B]'
                        }`}
                      >
                        {isPlaying ? (
                          <Pause className="w-4 h-4 fill-current" aria-hidden="true" />
                        ) : (
                          <Play
                            className="w-4 h-4 fill-current translate-x-[1px]"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    </div>

                    <div className="p-5">
                      <div className="flex items-center gap-2 text-[11px] font-mono-code text-[#826842] tabular-nums">
                        <span>{artist.isNew ? 'New Artist' : 'Founder'}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#4F5459]">
                          {releases.length} {releases.length === 1 ? 'Release' : 'Releases'}
                        </span>
                      </div>

                      <h3 className="font-serif-disp font-semibold text-2xl text-[#25282B] mt-1.5 mb-1">
                        {artist.name}
                      </h3>

                      <p className="text-xs font-medium text-[#826842] m-0 mb-2 truncate">
                        {artist.genres}
                      </p>

                      <p className="text-[13px] leading-relaxed text-[#4F5459] m-0 line-clamp-2">
                        {artist.bio}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 py-3.5 border-t border-[#25282B]/10 bg-[#FAF8F4]/70 flex items-center justify-between gap-2 flex-wrap">
                    <button
                      type="button"
                      onClick={() => openArtistReleases(artist.id)}
                      className="text-xs font-semibold text-[#25282B] hover:text-[#826842] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Releases ({releases.length})
                    </button>

                    <div className="flex items-center gap-3 shrink-0">
                      <a
                        href={artist.spotifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#25282B] hover:text-[#826842] transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>Spotify</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#826842]" aria-hidden="true" />
                      </a>
                      {artist.beatportUrl && (
                        <a
                          href={artist.beatportUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#4F5459] hover:text-[#25282B] transition-colors whitespace-nowrap shrink-0"
                        >
                          <span>Beatport</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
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
              <div className="inline-flex flex-wrap border border-[#25282B]/15 bg-[#F3F0E9] rounded-lg p-1 gap-0.5">
                <button
                  type="button"
                  onClick={() => setSelectedArtistId('all')}
                  className={`text-xs font-medium px-3 py-1.5 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedArtistId === 'all'
                      ? 'bg-[#25282B] text-[#F3F0E9]'
                      : 'text-[#4F5459] hover:text-[#25282B]'
                  }`}
                >
                  All Artists ({allRosterReleases.length})
                </button>
                {STUDIO_ARTISTS.map((artist) => {
                  const count = (artistReleaseMap.get(artist.id) || []).length;
                  const active = selectedArtistId === artist.id;
                  return (
                    <button
                      key={artist.id}
                      type="button"
                      onClick={() => setSelectedArtistId(artist.id)}
                      className={`text-xs font-medium px-3 py-1.5 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#25282B] text-[#F3F0E9]'
                          : 'text-[#4F5459] hover:text-[#25282B]'
                      }`}
                    >
                      {artist.name} ({count})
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
                    className="inline-flex items-center gap-1.5 min-h-[38px] px-4 py-1.5 rounded-lg bg-[#25282B] hover:bg-[#B69A70] text-[#F3F0E9] hover:text-[#25282B] text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Open {chosen.name} on Spotify</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                );
              })()}
            </div>

            <div className="bg-[#F3F0E9]/85 border border-[#25282B]/12 rounded-xl overflow-hidden">
              {filteredReleases.map((rel, idx) => {
                const isRowCurrent = preview.currentId === rel.id;
                const isRowPlaying = isRowCurrent && preview.playing;
                return (
                  <div
                    key={rel.id}
                    className={`flex flex-wrap sm:flex-nowrap items-center justify-between gap-4 px-4 sm:px-6 py-3.5 border-b last:border-b-0 border-[#25282B]/10 transition-colors ${
                      isRowCurrent ? 'bg-[#B69A70]/18' : 'hover:bg-[#FAF8F4]'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0 flex-1">
                      <span className="font-mono-code text-xs text-[#826842] w-6 shrink-0 tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>

                      <div className="w-11 h-11 rounded overflow-hidden shrink-0 border border-[#25282B]/15 bg-[#25282B]">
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
                          className="text-left font-serif-disp font-semibold text-lg leading-tight text-[#25282B] hover:text-[#826842] m-0 truncate block w-full cursor-pointer"
                        >
                          {rel.title}
                        </button>
                        <p className="text-xs text-[#4F5459] m-0 mt-0.5 truncate tabular-nums">
                          {rel.artist} · {rel.label}
                          {rel.cat ? ` · ${rel.cat}` : ''}
                          {rel.duration ? ` · ${rel.duration}` : ` · ${rel.bpm} BPM`}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => onTogglePlay(rel.id)}
                        aria-label={`${isRowPlaying ? 'Pause' : 'Play'} ${rel.title}`}
                        className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-md border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isRowCurrent
                            ? 'bg-[#25282B] border-[#25282B] text-[#F3F0E9]'
                            : 'border-[#25282B]/25 text-[#25282B] hover:bg-[#25282B] hover:text-[#F3F0E9]'
                        }`}
                      >
                        {isRowPlaying ? (
                          <>
                            <Pause className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                            <span>Pause</span>
                          </>
                        ) : (
                          <>
                            <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                            <span>Play</span>
                          </>
                        )}
                      </button>

                      {rel.spotify && (
                        <a
                          href={rel.spotify}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 min-h-[36px] px-3 py-1.5 rounded-md border border-[#25282B]/20 bg-[#FAF8F4] hover:border-[#826842] text-xs font-medium text-[#25282B] transition-colors whitespace-nowrap shrink-0"
                        >
                          <span>Spotify</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#826842]" aria-hidden="true" />
                        </a>
                      )}

                      {rel.beatport && (
                        <a
                          href={rel.beatport}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 min-h-[36px] px-3 py-1.5 rounded-md border border-[#25282B]/20 bg-[#FAF8F4] hover:border-[#826842] text-xs font-medium text-[#4F5459] hover:text-[#25282B] transition-colors whitespace-nowrap shrink-0"
                        >
                          <span>Beatport</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: NEW ARTISTS */}
        {activeTab === 'new-artists' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {newArtists.map((artist) => {
              const releases = (artistReleaseMap.get(artist.id) || []).slice(0, 4);
              return (
                <article
                  key={artist.id}
                  className="bg-[#F3F0E9]/85 border border-[#25282B]/12 rounded-xl p-6 flex flex-col justify-between gap-5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 flex-wrap">
                      <div className="flex items-center gap-4 min-w-0">
                        <div className="w-20 h-20 rounded-xl overflow-hidden border border-[#25282B]/15 bg-[#25282B] shrink-0">
                          <ArtistPortrait artist={artist} />
                        </div>
                        <div className="min-w-0">
                          <p className="font-mono-code text-[11px] uppercase tracking-[0.14em] text-[#826842] m-0">
                            New Artist · {artist.role}
                          </p>
                          <h3 className="font-serif-disp font-semibold text-2xl text-[#25282B] mt-1 mb-0.5 truncate">
                            {artist.name}
                          </h3>
                          <p className="text-xs text-[#4F5459] m-0 truncate">
                            {artist.genres}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <a
                          href={artist.spotifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-lg bg-[#25282B] hover:bg-[#B69A70] text-[#F3F0E9] hover:text-[#25282B] text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                        >
                          <span>Spotify Artist</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                        {artist.beatportUrl && (
                          <a
                            href={artist.beatportUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 min-h-[38px] px-3 py-1.5 rounded-lg border border-[#25282B]/20 bg-[#FAF8F4] hover:border-[#826842] text-xs font-medium text-[#25282B] transition-colors whitespace-nowrap shrink-0"
                          >
                            <span>Beatport</span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-[#826842]" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>

                    <p className="text-sm leading-relaxed text-[#4F5459] mt-4 mb-0">
                      {artist.bio}
                    </p>
                  </div>

                  {/* Artist's Playable Releases List */}
                  <div className="border-t border-[#25282B]/12 pt-4 space-y-2">
                    <div className="flex items-center justify-between text-[11px] font-mono-code uppercase tracking-[0.12em] text-[#826842] mb-2">
                      <span>Releases &amp; Tracks</span>
                      <button
                        type="button"
                        onClick={() => openArtistReleases(artist.id)}
                        className="text-[#25282B] hover:text-[#826842] underline underline-offset-4 cursor-pointer"
                      >
                        View all ({(artistReleaseMap.get(artist.id) || []).length})
                      </button>
                    </div>

                    {releases.map((rel) => {
                      const isRowCurrent = preview.currentId === rel.id;
                      const isRowPlaying = isRowCurrent && preview.playing;
                      const linkHref = rel.spotify || rel.beatport || artist.spotifyUrl;
                      const linkLabel = rel.spotify ? 'Spotify' : rel.beatport ? 'Beatport' : 'Artist';

                      return (
                        <div
                          key={rel.id}
                          className={`flex items-center justify-between gap-3 px-3 py-2 rounded-lg border transition-colors ${
                            isRowCurrent
                              ? 'bg-[#B69A70]/20 border-[#826842]'
                              : 'bg-[#FAF8F4] border-[#25282B]/10 hover:border-[#25282B]/25'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0 flex-1">
                            <button
                              type="button"
                              onClick={() => onTogglePlay(rel.id)}
                              aria-label={`${isRowPlaying ? 'Pause' : 'Play'} ${rel.title}`}
                              className={`w-8 h-8 rounded-full flex items-center justify-center border shrink-0 transition-colors cursor-pointer ${
                                isRowCurrent
                                  ? 'bg-[#25282B] border-[#25282B] text-[#F3F0E9]'
                                  : 'border-[#25282B]/25 text-[#25282B] hover:bg-[#25282B] hover:text-[#F3F0E9]'
                              }`}
                            >
                              {isRowPlaying ? (
                                <Pause className="w-3 h-3 fill-current" aria-hidden="true" />
                              ) : (
                                <Play
                                  className="w-3 h-3 fill-current translate-x-[0.5px]"
                                  aria-hidden="true"
                                />
                              )}
                            </button>

                            <div className="min-w-0">
                              <button
                                type="button"
                                onClick={() => onTogglePlay(rel.id)}
                                className="text-left text-sm font-semibold text-[#25282B] hover:text-[#826842] truncate block w-full cursor-pointer"
                              >
                                {rel.title}
                              </button>
                              <p className="text-[11px] text-[#4F5459] m-0 truncate tabular-nums">
                                {rel.label}
                                {rel.cat ? ` · ${rel.cat}` : ''}
                                {rel.duration ? ` · ${rel.duration}` : ` · ${rel.bpm} BPM`}
                              </p>
                            </div>
                          </div>

                          <a
                            href={linkHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#826842] hover:text-[#25282B] transition-colors whitespace-nowrap shrink-0"
                          >
                            <span>{linkLabel}</span>
                            <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                          </a>
                        </div>
                      );
                    })}
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Quiet Direct Spotify Artist Directory */}
        <div className="mt-10 pt-6 border-t border-[#25282B]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <span className="font-mono-code text-xs uppercase tracking-[0.14em] text-[#826842] shrink-0">
            Official Spotify Profiles
          </span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {STUDIO_ARTISTS.map((artist) => (
              <a
                key={artist.id}
                href={artist.spotifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#25282B] hover:text-[#826842] underline underline-offset-4 decoration-[#B69A70]/60 transition-colors whitespace-nowrap"
              >
                <span>{artist.name}</span>
                <ArrowUpRight className="w-3 h-3 text-[#826842]" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

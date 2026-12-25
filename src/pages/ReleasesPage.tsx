import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Pause, Play, Search, X } from 'lucide-react';
import {
  ALL_RELEASES,
  B8_RELEASES,
  CONFIG,
  FUNKY_GORILLA_RELEASES,
  LABELS,
  PEPPERMINT_RELEASES,
  PIPELINE,
  RELEX_RELEASES,
  RELEASES,
  ReleaseItem,
  formatDate,
  shortDate,
  yearOf,
} from '../data/studioData';
import { PreviewState } from '../lib/audioPreview';
import { ReleaseCoverSVG } from '../components/Artwork';
import { ReleaseCard } from '../components/ReleaseCard';

interface ReleasesPageProps {
  onNavigate: (to: string) => void;
  preview: PreviewState;
  onTogglePlay: (id: string) => void;
  initialArtist?: string;
}

type LabelFilter = 'all' | 'twnty5' | 'funky-gorilla' | 'relex' | 'peppermint' | 'b8';
type EraFilter = 'all' | '2026' | 'preorder' | 'back';

interface LabelSectionMeta {
  id: Exclude<LabelFilter, 'all'>;
  heading: string;
  catalogueLabel: string;
  catalogueUrl: string | null;
  footerNote?: string;
}

export const ReleasesPage: React.FC<ReleasesPageProps> = ({
  onNavigate,
  preview,
  onTogglePlay,
  initialArtist = '',
}) => {
  const [labelFilter, setLabelFilter] = useState<LabelFilter>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [era, setEra] = useState<EraFilter>('all');
  const [selectedArtist, setSelectedArtist] = useState(initialArtist);
  const [selectedGenre, setSelectedGenre] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  useEffect(() => {
    setSelectedArtist(initialArtist);
    if (initialArtist) {
      setLabelFilter('all');
    }
  }, [initialArtist]);

  const preorderRelease = useMemo(() => RELEASES.find((r) => r.preorder), []);

  const allArtists = useMemo(() => {
    const set = new Set<string>();
    const source = labelFilter === 'all' ? ALL_RELEASES : RELEASES;
    source.forEach((r) => {
      if (r.artist === 'Artist credit unavailable' || r.artist === 'Multiple versions / remixes') {
        return;
      }
      r.artist.split(',').forEach((name) => {
        const trimmed = name.trim();
        if (trimmed) set.add(trimmed);
      });
    });
    return Array.from(set).sort();
  }, [labelFilter]);

  const allGenres = useMemo(() => {
    const set = new Set<string>();
    const source = labelFilter === 'all' ? ALL_RELEASES : RELEASES;
    source.forEach((r) => {
      if (r.genre) set.add(r.genre);
    });
    return Array.from(set).sort();
  }, [labelFilter]);

  const labelSections = useMemo<LabelSectionMeta[]>(() => {
    const fgUrl =
      LABELS.find((l) => l.id === 'funky-gorilla')?.url || CONFIG.beatportFunkyGorilla;
    const relexUrl = LABELS.find((l) => l.id === 'relex')?.url || CONFIG.beatportRelex;
    const pepUrl = LABELS.find((l) => l.id === 'peppermint')?.url || CONFIG.beatportPeppermint;
    const b8Url = LABELS.find((l) => l.id === 'b8')?.url || CONFIG.beatportB8;

    return [
      {
        id: 'twnty5',
        heading: 'TWNTY5 Records',
        catalogueLabel: 'View Full Catalogue (Beatport #25645)',
        catalogueUrl: CONFIG.beatportLabel,
      },
      {
        id: 'funky-gorilla',
        heading: 'Funky Gorilla Records',
        catalogueLabel: 'View Full Catalogue (Beatport #21116)',
        catalogueUrl: fgUrl,
      },
      {
        id: 'relex',
        heading: 'RE-LEX Records',
        catalogueLabel: 'View Full Catalogue (Beatport #19240)',
        catalogueUrl: relexUrl,
      },
      {
        id: 'peppermint',
        heading: 'Peppermint Clubbing Records',
        catalogueLabel: 'View Full Catalogue (Beatport #31887)',
        catalogueUrl: pepUrl,
      },
      {
        id: 'b8',
        heading: 'B8 Records',
        catalogueLabel: 'View Full Catalogue (Beatport #19223)',
        catalogueUrl: b8Url,
      },
    ];
  }, []);

  const itemsByLabel = useMemo<Record<Exclude<LabelFilter, 'all'>, ReleaseItem[]>>(() => {
    const q = searchTerm.trim().toLowerCase();
    const applySubFilters = (list: ReleaseItem[]) =>
      list.filter((r) => {
        if (
          q &&
          !`${r.title} ${r.artist} ${r.label} ${r.genre} ${r.cat || ''}`.toLowerCase().includes(q)
        ) {
          return false;
        }
        const yr = yearOf(r.date) || (r.year ? String(r.year) : '');
        if (era === '2026' && yr !== '2026') return false;
        if (era === 'preorder' && !r.preorder) return false;
        if (era === 'back' && (yr === '2026' || yr === '2027')) return false;
        if (selectedArtist && !r.artist.includes(selectedArtist)) return false;
        if (selectedGenre && r.genre !== selectedGenre) return false;
        return true;
      });

    return {
      twnty5: applySubFilters(RELEASES),
      'funky-gorilla': applySubFilters(FUNKY_GORILLA_RELEASES),
      relex: applySubFilters(RELEX_RELEASES),
      peppermint: applySubFilters(PEPPERMINT_RELEASES),
      b8: applySubFilters(B8_RELEASES),
    };
  }, [era, searchTerm, selectedArtist, selectedGenre]);

  const visibleSections = useMemo(
    () => labelSections.filter((sec) => labelFilter === 'all' || labelFilter === sec.id),
    [labelSections, labelFilter]
  );

  const hasSubFilter =
    era !== 'all' || Boolean(selectedArtist) || Boolean(selectedGenre) || Boolean(searchTerm.trim());

  const handleLabelChange = (next: LabelFilter) => {
    setLabelFilter(next);
    if (next !== 'twnty5' && next !== 'all') {
      setEra('all');
    }
  };

  const renderTable = (rows: ReleaseItem[]) => (
    <div className="border border-[#25282B]/10 rounded-2xl overflow-hidden bg-[#FFFFFF] shadow-[0_6px_22px_rgba(37,40,43,0.05)]">
      <div className="hidden md:grid grid-cols-[40px_48px_minmax(0,1.5fr)_minmax(0,1.2fr)_140px_98px_86px_118px] gap-4 items-center px-5 py-3.5 border-b border-[#25282B]/10 bg-[#F3F0E9]/60 text-[11px] font-mono-code uppercase tracking-[0.12em] text-[#25282B]/70">
        <span>#</span>
        <span>Art</span>
        <span>Title</span>
        <span>Artist</span>
        <span>Genre</span>
        <span>Year / Date</span>
        <span>Cat #</span>
        <span className="text-right">Listen</span>
      </div>

      {rows.map((rel, idx) => {
        const isCurrent = preview.currentId === rel.id;
        const isPlaying = isCurrent && preview.playing;
        const primaryUrl = rel.storeUrl || rel.spotify || rel.beatport || rel.apple || rel.amazon || null;
        const storeLabel =
          rel.storeName || (rel.spotify ? 'Spotify' : rel.beatport ? 'Beatport' : 'Store');

        return (
          <div
            key={rel.id}
            className={`grid grid-cols-[36px_48px_minmax(0,1fr)_auto] md:grid-cols-[40px_48px_minmax(0,1.5fr)_minmax(0,1.2fr)_140px_98px_86px_118px] gap-3 sm:gap-4 items-center px-4 sm:px-5 py-3.5 border-b last:border-b-0 border-[#25282B]/8 transition-colors ${
              isCurrent ? 'bg-[#B69A70]/18' : 'hover:bg-[#F3F0E9]/50'
            }`}
          >
            <span className="font-mono-code text-xs text-[#8C7046] tabular-nums">
              {String(idx + 1).padStart(2, '0')}
            </span>
            <div className="w-11 h-11 rounded-lg overflow-hidden border border-[#25282B]/12 shrink-0">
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
            <div className="min-w-0">
              <button
                type="button"
                onClick={() => onTogglePlay(rel.id)}
                className="text-left font-serif-disp font-semibold text-lg text-[#25282B] hover:text-[#8C7046] truncate cursor-pointer"
              >
                {rel.title}
              </button>
              <p className="md:hidden text-xs text-[#25282B]/70 m-0 truncate">
                {rel.artist} · {rel.genre} · {rel.cat || `${rel.bpm} BPM`}
              </p>
            </div>
            <span className="hidden md:block text-sm text-[#25282B]/75 truncate">{rel.artist}</span>
            <span className="hidden md:block text-xs text-[#25282B]/70 truncate">{rel.genre}</span>
            <span className="hidden md:block text-xs text-[#25282B]/70 tabular-nums">
              {rel.soon ? 'Coming soon' : rel.date ? shortDate(rel.date) : rel.year || 'Catalogue'}
            </span>
            <span className="hidden md:block font-mono-code text-xs text-[#8C7046] tabular-nums truncate">
              {rel.cat || `${rel.bpm} BPM`}
            </span>
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => onTogglePlay(rel.id)}
                aria-label={`${isPlaying ? 'Pause' : 'Play'} ${rel.title}`}
                className={`w-8 h-8 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${
                  isCurrent
                    ? 'bg-[#25282B] border-[#25282B] text-[#F3F0E9]'
                    : 'border-[#25282B]/20 text-[#25282B] hover:bg-[#25282B] hover:text-[#F3F0E9]'
                }`}
              >
                {isPlaying ? (
                  <Pause className="w-3.5 h-3.5 fill-current" />
                ) : (
                  <Play className="w-3.5 h-3.5 fill-current translate-x-[1px]" />
                )}
              </button>
              {primaryUrl && (
                <a
                  href={primaryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-1 text-xs font-medium text-[#25282B] hover:text-[#8C7046] whitespace-nowrap"
                >
                  {storeLabel} <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );

  return (
    <>
      <section className="bg-[#F3F0E9] text-[#25282B] pt-28 sm:pt-36 pb-16 sm:pb-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex items-end justify-between gap-6 flex-wrap mb-10">
            <div className="max-w-[36ch]">
              <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8C7046] m-0">
                Our Releases · STUDIO25 Label Family
              </p>
              <h1 className="font-serif-disp font-semibold text-[clamp(2.5rem,5vw,4.3rem)] leading-[1.01] tracking-[-0.02em] text-[#25282B] mt-3 mb-0">
                Discover Our Music.
              </h1>
            </div>
            <div className="max-w-[50ch]">
              <p className="text-base leading-relaxed text-[#25282B]/75 m-0">
                Discover music from the STUDIO25 independent label family across TWNTY5 Records,
                Funky Gorilla Records, RE-LEX Records, Peppermint Clubbing Records and B8 Records.
              </p>
            </div>
          </div>

          {/* Label Family Switcher */}
          <div
            role="tablist"
            aria-label="Filter releases by record label"
            className="flex flex-wrap items-center gap-2 mb-8"
          >
            {(
              [
                ['all', 'All Labels'],
                ['twnty5', 'TWNTY5'],
                ['funky-gorilla', 'Funky Gorilla'],
                ['relex', 'RE-LEX'],
                ['peppermint', 'Peppermint'],
                ['b8', 'B8 Records'],
              ] as [LabelFilter, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={labelFilter === key}
                onClick={() => handleLabelChange(key)}
                className={`text-xs font-medium px-4 py-2.5 rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                  labelFilter === key
                    ? 'bg-[#25282B] border-[#25282B] text-[#F3F0E9]'
                    : 'bg-[#FFFFFF] border-[#25282B]/15 text-[#25282B] hover:bg-[#DCE5E8] hover:border-[#25282B]/25'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {preorderRelease && (labelFilter === 'all' || labelFilter === 'twnty5') && !hasSubFilter && (
            <div className="grid grid-cols-1 md:grid-cols-[200px_1fr_auto] gap-6 sm:gap-9 items-center border border-[#25282B]/10 bg-[#FFFFFF] rounded-2xl p-6 sm:p-8 mb-10 shadow-[0_8px_28px_rgba(37,40,43,0.06)]">
              <div className="aspect-square border border-[#25282B]/10 rounded-xl w-44 md:w-full overflow-hidden">
                <ReleaseCoverSVG
                  title={preorderRelease.title}
                  artist={preorderRelease.artist}
                  label={preorderRelease.label}
                  date={preorderRelease.date}
                  artwork={preorderRelease.artwork}
                />
              </div>
              <div>
                <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8C7046] m-0">
                  Featured Preorder · TWNTY5 Records · {shortDate(preorderRelease.date)}
                </p>
                <h2 className="font-serif-disp font-semibold text-2xl sm:text-3xl text-[#25282B] mt-2 mb-2">
                  {preorderRelease.title}
                </h2>
                <p className="text-sm text-[#25282B]/75 m-0 tabular-nums">
                  {preorderRelease.artist} · {preorderRelease.genre} · {preorderRelease.bpm} BPM ·{' '}
                  {preorderRelease.price}
                </p>
                <p className="text-sm leading-relaxed text-[#25282B]/75 mt-3 max-w-[54ch] m-0">
                  {preorderRelease.note}
                </p>
              </div>
              <div className="flex flex-col gap-2.5 shrink-0">
                <a
                  href={preorderRelease.beatport || CONFIG.beatportLabel}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#25282B] text-[#F3F0E9] text-xs font-medium px-6 py-3 rounded-lg hover:bg-[#B69A70] hover:text-[#25282B] transition-colors whitespace-nowrap"
                >
                  Preorder on Beatport <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => onTogglePlay(preorderRelease.id)}
                  className="inline-flex items-center justify-center gap-2 border border-[#25282B]/20 text-[#25282B] text-xs font-medium px-6 py-3 rounded-lg hover:border-[#25282B] hover:bg-[#F3F0E9] transition-colors whitespace-nowrap cursor-pointer"
                >
                  {preview.currentId === preorderRelease.id && preview.playing ? (
                    <>
                      <Pause className="w-3.5 h-3.5" /> Pause preview
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" /> Play preview
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* Secondary Search, Filters & Grid/List Bar */}
          <div className="flex flex-wrap items-center gap-2.5 mb-10 pb-6 border-b border-[#25282B]/12">
            <div className="relative w-full sm:w-64">
              <Search
                className="w-3.5 h-3.5 text-[#25282B]/60 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search title, artist, cat #..."
                aria-label="Search releases"
                className="w-full text-xs pl-8 pr-7 py-2.5 rounded-lg border border-[#25282B]/15 text-[#25282B] bg-[#FFFFFF] focus:outline-none focus:border-[#B69A70] focus:ring-2 focus:ring-[#B69A70]/25"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm('')}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-[#25282B]/60 hover:text-[#25282B] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {(labelFilter === 'all' || labelFilter === 'twnty5') && (
              <div className="inline-flex border border-[#25282B]/15 bg-[#FFFFFF] rounded-xl p-1 gap-0.5">
                {(
                  [
                    ['all', 'All Eras'],
                    ['2026', '2026'],
                    ['preorder', 'Preorder'],
                    ['back', 'Back catalogue'],
                  ] as [EraFilter, string][]
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setEra(key)}
                    className={`text-xs font-medium px-3.5 py-2 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      era === key
                        ? 'bg-[#25282B] text-[#F3F0E9]'
                        : 'text-[#25282B]/75 hover:text-[#25282B]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}

            <label htmlFor="rel-genre" className="sr-only">
              Filter by genre
            </label>
            <select
              id="rel-genre"
              value={selectedGenre}
              onChange={(e) => setSelectedGenre(e.target.value)}
              className="text-xs font-medium px-4 py-2.5 rounded-lg border border-[#25282B]/15 text-[#25282B] bg-[#FFFFFF] focus:outline-none focus:border-[#B69A70]"
            >
              <option value="">All genres</option>
              {allGenres.map((genre) => (
                <option key={genre} value={genre}>
                  {genre}
                </option>
              ))}
            </select>

            <label htmlFor="rel-artist" className="sr-only">
              Filter by artist
            </label>
            <select
              id="rel-artist"
              value={selectedArtist}
              onChange={(e) => setSelectedArtist(e.target.value)}
              className="text-xs font-medium px-4 py-2.5 rounded-lg border border-[#25282B]/15 text-[#25282B] bg-[#FFFFFF] focus:outline-none focus:border-[#B69A70]"
            >
              <option value="">All artists</option>
              {allArtists.map((artist) => (
                <option key={artist} value={artist}>
                  {artist}
                </option>
              ))}
            </select>

            <div className="inline-flex border border-[#25282B]/15 bg-[#FFFFFF] rounded-xl p-1 gap-0.5">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`text-xs font-medium px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-[#25282B] text-[#F3F0E9]'
                    : 'text-[#25282B]/75 hover:text-[#25282B]'
                }`}
              >
                Grid
              </button>
              <button
                type="button"
                onClick={() => setViewMode('table')}
                className={`text-xs font-medium px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                  viewMode === 'table'
                    ? 'bg-[#25282B] text-[#F3F0E9]'
                    : 'text-[#25282B]/75 hover:text-[#25282B]'
                }`}
              >
                Catalogue List
              </button>
            </div>

            {hasSubFilter && (
              <button
                type="button"
                onClick={() => {
                  setEra('all');
                  setSelectedArtist('');
                  setSelectedGenre('');
                  setSearchTerm('');
                }}
                className="text-xs font-medium text-[#8C7046] hover:text-[#25282B] px-2 py-2 cursor-pointer"
              >
                Clear filters
              </button>
            )}
          </div>

          {/* Label Sections */}
          <div className="space-y-14">
            {visibleSections.map((section) => {
              const items = itemsByLabel[section.id];
              if (hasSubFilter && items.length === 0 && labelFilter === 'all') {
                return null;
              }
              const visibleItems = labelFilter === 'all' ? items : items.slice(0, 6);
              const remainingCount = Math.max(0, items.length - visibleItems.length);
              const storeLabel = section.catalogueUrl?.includes('volumo.com') ? 'Volumo' : 'Beatport';

              return (
                <div key={section.id} data-label={section.id}>
                  <div className="flex items-end justify-between gap-4 flex-wrap pb-4 mb-6 border-b border-[#B69A70]/60">
                    <div>
                      <h2 className="font-serif-disp font-semibold text-2xl sm:text-3xl tracking-[0.01em] text-[#25282B] mt-1 mb-0">
                        {section.heading}
                      </h2>
                    </div>
                    {section.catalogueUrl && (
                      <a
                        href={section.catalogueUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-medium text-[#25282B] hover:text-[#8C7046] border-b border-[#B69A70] pb-1 inline-flex items-center gap-1 whitespace-nowrap"
                      >
                        {section.catalogueLabel} <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>

                  {visibleItems.length > 0 ? (
                    <>
                      {viewMode === 'grid' ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                          {visibleItems.map((rel, idx) => (
                            <ReleaseCard
                              key={rel.id}
                              release={rel}
                              colorIndex={idx}
                              isCurrent={preview.currentId === rel.id}
                              isPlaying={preview.playing}
                              progress={preview.currentId === rel.id ? preview.progress : 0}
                              onTogglePlay={onTogglePlay}
                            />
                          ))}
                        </div>
                      ) : (
                        renderTable(visibleItems)
                      )}

                      {labelFilter !== 'all' && remainingCount > 0 && section.catalogueUrl && (
                        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 p-5 rounded-2xl border border-[#25282B]/12 bg-[#FFFFFF] shadow-[0_4px_16px_rgba(37,40,43,0.04)]">
                          <p className="text-sm text-[#25282B]/80 m-0">
                            Showing the first 6 releases. {remainingCount} more available on{' '}
                            {storeLabel}.
                          </p>
                          <a
                            href={section.catalogueUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 min-h-[42px] px-5 py-2.5 rounded-lg bg-[#B69A70] hover:bg-[#25282B] text-[#25282B] hover:text-[#F3F0E9] font-mono-code text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors whitespace-nowrap"
                          >
                            <span>View rest on {storeLabel}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      )}
                    </>
                  ) : (
                    <p className="text-sm text-[#25282B]/70 py-6 m-0">
                      No releases in {section.heading} match the active filters.
                    </p>
                  )}

                  {section.footerNote && (
                    <p className="text-xs text-[#25282B]/65 mt-4 m-0">{section.footerNote}</p>
                  )}
                </div>
              );
            })}

            {hasSubFilter &&
              visibleSections.every((sec) => itemsByLabel[sec.id].length === 0) && (
                <div className="border border-[#25282B]/12 bg-[#FFFFFF] rounded-2xl p-8 text-center shadow-[0_6px_22px_rgba(37,40,43,0.04)]">
                  <p className="text-sm text-[#25282B]/75 m-0 mb-4">
                    No releases match that filter across the selected labels.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setEra('all');
                      setSelectedArtist('');
                      setSelectedGenre('');
                      setSearchTerm('');
                    }}
                    className="text-xs font-medium bg-[#25282B] text-[#F3F0E9] hover:bg-[#B69A70] hover:text-[#25282B] px-5 py-2.5 rounded-lg transition-colors cursor-pointer"
                  >
                    Reset all filters
                  </button>
                </div>
              )}
          </div>
        </div>
      </section>

      {/* Upcoming Releases */}
      <section className="py-16 sm:py-20 bg-[#DCE5E8]/50 text-[#25282B] border-t border-[#25282B]/10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex items-end justify-between gap-6 flex-wrap mb-10">
            <div>
              <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8C7046] m-0">
                Forthcoming
              </p>
              <h2 className="font-serif-disp font-semibold text-3xl sm:text-4xl text-[#25282B] mt-2 mb-0">
                Upcoming in the Pipeline
              </h2>
            </div>
            <a
              href="/labels"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/labels');
              }}
              className="text-sm font-medium text-[#25282B] hover:text-[#8C7046] inline-flex items-center gap-1"
            >
              Explore Our Labels <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-[760px]">
            {PIPELINE.map((item) => (
              <article
                key={item.id}
                className="border border-dashed border-[#25282B]/25 bg-[#FFFFFF] rounded-2xl overflow-hidden flex flex-col shadow-[0_6px_22px_rgba(37,40,43,0.04)]"
              >
                <div className="aspect-square">
                  <ReleaseCoverSVG
                    title={item.title}
                    artist={item.artist}
                    label={item.label}
                    date={item.date}
                    cat={item.cat}
                    artwork={item.artwork}
                    colors={item.colors}
                  />
                </div>
                <div className="p-5 flex flex-col gap-2 flex-1">
                  <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8C7046] m-0">
                    {item.status === 'coming' ? 'Forthcoming' : 'Release TBC'}
                  </p>
                  <h3 className="font-serif-disp font-semibold text-2xl text-[#25282B] m-0">
                    {item.title}
                  </h3>
                  {item.date ? (
                    <p className="text-xs text-[#25282B]/70 m-0">{formatDate(item.date)}</p>
                  ) : (
                    <p className="text-xs text-[#25282B]/70 m-0">Coming 2027</p>
                  )}
                  <p className="text-sm leading-relaxed text-[#25282B]/75 m-0">{item.note}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

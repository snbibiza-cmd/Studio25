import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import {
  B8_RELEASES,
  CONFIG,
  FUNKY_GORILLA_RELEASES,
  LABELS,
  PEPPERMINT_RELEASES,
  RELEX_RELEASES,
  RELEASES,
  ReleaseItem,
  TWNTY5,
  shortDate,
} from '../data/studioData';
import { PreviewState } from '../lib/audioPreview';
import { LabelMarkSVG, ReleaseCoverSVG } from '../components/Artwork';
import { ReleaseCard } from '../components/ReleaseCard';

interface LabelsPageProps {
  onNavigate: (to: string) => void;
  preview: PreviewState;
  onTogglePlay: (id: string) => void;
}

type ActiveImprint = 'twnty5' | 'funky-gorilla' | 'relex' | 'peppermint' | 'b8';

export const LabelsPage: React.FC<LabelsPageProps> = ({
  onNavigate,
  preview,
  onTogglePlay,
}) => {
  const [activeImprint, setActiveImprint] = useState<ActiveImprint>('twnty5');
  const [selectedGenre, setSelectedGenre] = useState<string>('');
  const [selectedArtist, setSelectedArtist] = useState<string>('');
  const [viewMode, setViewMode] = useState<'table' | 'grid'>('grid');

  const maxGenre = Math.max(...TWNTY5.genres.map((g) => g[1]));

  const topTenTracks = useMemo(
    () =>
      RELEASES.filter((r) => typeof r.topRank === 'number').sort(
        (a, b) => (a.topRank ?? 99) - (b.topRank ?? 99)
      ),
    []
  );

  const filteredCatalogue = useMemo(() => {
    return RELEASES.filter((r) => {
      if (selectedGenre && r.genre !== selectedGenre) return false;
      if (selectedArtist && !r.artist.includes(selectedArtist)) return false;
      return true;
    });
  }, [selectedGenre, selectedArtist]);

  const activeLabelMeta = useMemo(
    () => LABELS.find((l) => l.id === activeImprint) ?? LABELS[0],
    [activeImprint]
  );

  const imprintReleases = useMemo<ReleaseItem[]>(() => {
    if (activeImprint === 'funky-gorilla') return FUNKY_GORILLA_RELEASES;
    if (activeImprint === 'relex') return RELEX_RELEASES;
    if (activeImprint === 'peppermint') return PEPPERMINT_RELEASES;
    if (activeImprint === 'b8') return B8_RELEASES;
    return RELEASES;
  }, [activeImprint]);

  const selectImprint = (id: ActiveImprint) => {
    setActiveImprint(id);
    const el = document.getElementById('beatport-showcase');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <section className="bg-[#F3F0E9] text-[#25282B] pt-28 sm:pt-36 pb-16 sm:pb-24 border-b border-[#25282B]/10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex items-end justify-between gap-6 flex-wrap mb-12">
            <div className="max-w-[34ch]">
              <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8C7046] m-0">
                Our Labels
              </p>
              <h1 className="font-serif-disp font-semibold text-[clamp(2.5rem,5vw,4.3rem)] leading-[1.01] tracking-[-0.02em] text-[#25282B] mt-3 mb-0">
                A Home for Independent Music.
              </h1>
            </div>
            <p className="text-base leading-relaxed text-[#25282B]/75 max-w-[46ch] m-0">
              STUDIO25 brings together a portfolio of independent record labels, each with its own
              musical identity and creative direction.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {LABELS.map((lab) => {
              const isShowcaseImprint =
                lab.id === 'twnty5' ||
                lab.id === 'funky-gorilla' ||
                lab.id === 'relex' ||
                lab.id === 'peppermint' ||
                lab.id === 'b8';
              const storeName = lab.url?.includes('volumo.com') ? 'Volumo' : 'Beatport';
              return (
                <article
                  key={lab.id}
                  className="border border-[#25282B]/10 bg-[#FFFFFF] rounded-2xl p-6 flex flex-col gap-3.5 min-h-[280px] shadow-[0_6px_22px_rgba(37,40,43,0.05)] hover:border-[#B69A70] hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(37,40,43,0.08)] transition-all duration-200"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`w-14 h-14 rounded-xl border border-[#25282B]/12 flex items-center justify-center overflow-hidden ${
                        lab.mark === 'twnty5'
                          ? 'bg-[#000000]'
                          : lab.mark === 'funky'
                            ? 'bg-[#2b1f3b]'
                            : 'bg-[#F3F0E9]'
                      }`}
                    >
                      <LabelMarkSVG mark={lab.mark} />
                    </span>
                    {lab.beatportId && (
                      <span className="font-mono-code text-[11px] text-[#25282B]/65 tabular-nums">
                        #{lab.beatportId}
                      </span>
                    )}
                  </div>
                  <h2 className="font-serif-disp font-semibold text-2xl text-[#25282B] m-0">
                    {lab.name}
                  </h2>
                  <p className="text-xs text-[#8C7046] font-medium m-0 leading-relaxed">{lab.focus}</p>
                  <p className="text-sm leading-relaxed text-[#25282B]/75 m-0">{lab.sound}</p>
                  <div className="mt-auto pt-3 border-t border-[#25282B]/10 flex items-center justify-between gap-2">
                    {lab.url ? (
                      <>
                        <a
                          href={lab.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-medium text-[#25282B] hover:text-[#8C7046] inline-flex items-center gap-1"
                        >
                          {storeName} <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                        {isShowcaseImprint && (
                          <button
                            type="button"
                            onClick={() => selectImprint(lab.id as ActiveImprint)}
                            className="text-xs font-medium text-[#8C7046] hover:text-[#25282B] cursor-pointer"
                          >
                            Releases
                          </button>
                        )}
                      </>
                    ) : (
                      <a
                        href={`/demos?label=${encodeURIComponent(lab.id)}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/demos?label=${encodeURIComponent(lab.id)}`);
                        }}
                        className="text-xs font-medium text-[#25282B] hover:text-[#8C7046] inline-flex items-center gap-1"
                      >
                        Send Us Your Demo <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Beatport Label Profiles — Warm Charcoal Band */}
      <section
        id="beatport-showcase"
        className="py-16 sm:py-24 bg-[#25282B] text-[#F3F0E9] border-b border-white/10 scroll-mt-20"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          {/* Interactive Label Family Showcase Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B69A70] m-0">
              Label Family Catalogues
            </p>
            <div className="flex flex-wrap border border-white/15 bg-[#1D2022] rounded-xl p-1.5 gap-1">
              {(
                [
                  ['twnty5', 'TWNTY5'],
                  ['funky-gorilla', 'Funky Gorilla'],
                  ['relex', 'RE-LEX'],
                  ['peppermint', 'Peppermint'],
                  ['b8', 'B8 Records'],
                ] as [ActiveImprint, string][]
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveImprint(key)}
                  className={`text-xs font-medium px-3.5 py-2 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeImprint === key
                      ? 'bg-[#B69A70] text-[#25282B] font-semibold'
                      : 'text-[#F3F0E9]/85 hover:text-[#F3F0E9] hover:bg-white/5'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {activeImprint === 'twnty5' ? (
            <>
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-white/15">
                <div className="flex items-start gap-5">
                  <span className="w-20 h-20 rounded-2xl bg-[#000000] border border-white/20 flex items-center justify-center overflow-hidden shrink-0">
                    <LabelMarkSVG mark="twnty5" />
                  </span>
                  <div>
                    <div className="flex items-center gap-2 font-mono-code text-[11px] uppercase tracking-[0.16em] text-[#B69A70] mb-2">
                      <span>Flagship Imprint</span>
                      <span aria-hidden="true">·</span>
                      <span>Beatport Label #25645</span>
                    </div>
                    <h2 className="font-serif-disp font-semibold text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.03] text-[#F3F0E9] m-0">
                      TWNTY5 Records
                    </h2>
                    <p className="text-sm sm:text-base text-[#F3F0E9]/80 max-w-[56ch] mt-2.5 mb-0">
                      Electronic music with character, energy and a forward-thinking sound —
                      releasing on Beatport since 2009.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 shrink-0">
                  <a
                    href={TWNTY5.beatport}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#B69A70] text-[#25282B] text-sm font-semibold px-6 py-3 rounded-lg hover:bg-[#F3F0E9] transition-colors whitespace-nowrap"
                  >
                    Open on Beatport <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <a
                    href="/demos?label=twnty5"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/demos?label=twnty5');
                    }}
                    className="inline-flex items-center gap-2 border border-white/25 text-[#F3F0E9] text-sm font-medium px-6 py-3 rounded-lg hover:border-[#B69A70] hover:text-[#B69A70] transition-colors whitespace-nowrap"
                  >
                    Submit Demo
                  </a>
                </div>
              </div>

              {/* Beatport Label Top Ten Tracks */}
              <div className="mt-10">
                <div className="flex items-end justify-between gap-4 flex-wrap mb-6">
                  <div>
                    <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B69A70] m-0">
                      Beatport Top Ten Tracks
                    </p>
                    <h3 className="font-serif-disp font-semibold text-2xl sm:text-3xl text-[#F3F0E9] mt-1.5 mb-0">
                      TWNTY5 Records Top 10
                    </h3>
                  </div>
                  <span className="text-xs text-[#F3F0E9]/65">
                    Click play on any track to audition in your browser
                  </span>
                </div>

                <div className="border border-white/12 rounded-2xl overflow-hidden bg-[#1D2022]">
                  <div className="hidden md:grid grid-cols-[42px_56px_minmax(0,1.6fr)_minmax(0,1.2fr)_140px_76px_74px_112px] gap-4 items-center px-5 py-3.5 border-b border-white/10 text-[11px] font-mono-code uppercase tracking-[0.12em] text-[#F3F0E9]/60">
                    <span>#</span>
                    <span>Art</span>
                    <span>Title</span>
                    <span>Artist</span>
                    <span>Genre</span>
                    <span>BPM</span>
                    <span>Price</span>
                    <span className="text-right">Store</span>
                  </div>

                  {topTenTracks.map((track) => {
                    const isCurrent = preview.currentId === track.id;
                    const isPlaying = isCurrent && preview.playing;
                    return (
                      <div
                        key={track.id}
                        className={`grid grid-cols-[32px_44px_minmax(0,1fr)_auto] md:grid-cols-[42px_56px_minmax(0,1.6fr)_minmax(0,1.2fr)_140px_76px_74px_112px] gap-3 sm:gap-4 items-center px-4 sm:px-5 py-3.5 border-b last:border-b-0 border-white/10 transition-colors ${
                          isCurrent ? 'bg-[#B69A70]/15' : 'hover:bg-white/[0.04]'
                        }`}
                      >
                        <span className="font-mono-code text-xs text-[#B69A70] tabular-nums">
                          {String(track.topRank).padStart(2, '0')}
                        </span>

                        <div className="relative w-11 h-11 rounded-lg overflow-hidden border border-white/15 shrink-0">
                          <ReleaseCoverSVG
                            title={track.title}
                            artist={track.artist}
                            label={track.label}
                            date={track.date}
                            artwork={track.artwork}
                          />
                          <button
                            type="button"
                            onClick={() => onTogglePlay(track.id)}
                            aria-label={`${isPlaying ? 'Pause' : 'Play'} ${track.title}`}
                            className={`absolute inset-0 flex items-center justify-center transition-opacity cursor-pointer ${
                              isCurrent
                                ? 'bg-[#B69A70]/90 text-[#25282B] opacity-100'
                                : 'bg-[#25282B]/75 text-[#F3F0E9] opacity-0 hover:opacity-100 focus:opacity-100'
                            }`}
                          >
                            {isPlaying ? (
                              <Pause className="w-4 h-4 fill-current" />
                            ) : (
                              <Play className="w-4 h-4 fill-current translate-x-[1px]" />
                            )}
                          </button>
                        </div>

                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => onTogglePlay(track.id)}
                              className="text-left font-serif-disp font-semibold text-lg text-[#F3F0E9] hover:text-[#B69A70] truncate cursor-pointer"
                            >
                              {track.title}
                            </button>
                          </div>
                          <p className="md:hidden text-xs text-[#F3F0E9]/70 truncate m-0 mt-0.5 tabular-nums">
                            {track.artist} · {track.genre} · {track.bpm} BPM
                          </p>
                        </div>

                        <span className="hidden md:block text-sm text-[#F3F0E9]/85 truncate">
                          {track.artist}
                        </span>

                        <span className="hidden md:block text-xs text-[#F3F0E9]/70 truncate">
                          {track.genre}
                        </span>

                        <span className="hidden md:block font-mono-code text-xs text-[#F3F0E9]/80 tabular-nums">
                          {track.bpm}
                        </span>

                        <span className="hidden md:block font-mono-code text-xs text-[#B69A70] tabular-nums">
                          {track.price}
                        </span>

                        <div className="flex items-center justify-end gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => onTogglePlay(track.id)}
                            aria-label={`${isPlaying ? 'Pause' : 'Play'} preview`}
                            className={`w-8 h-8 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${
                              isCurrent
                                ? 'bg-[#B69A70] border-[#B69A70] text-[#25282B]'
                                : 'border-white/25 text-[#F3F0E9] hover:border-[#B69A70] hover:text-[#B69A70]'
                            }`}
                          >
                            {isPlaying ? (
                              <Pause className="w-3.5 h-3.5 fill-current" />
                            ) : (
                              <Play className="w-3.5 h-3.5 fill-current translate-x-[1px]" />
                            )}
                          </button>
                          <a
                            href={track.beatport || CONFIG.beatportLabel}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hidden sm:inline-flex items-center gap-1 text-xs font-medium text-[#B69A70] hover:text-[#F3F0E9] whitespace-nowrap"
                          >
                            Buy <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          ) : (
            /* Funky Gorilla / RE-LEX / Peppermint / B8 Records Catalogue Showcase */
            <>
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-white/15">
                <div className="flex items-start gap-5">
                  <span
                    className={`w-20 h-20 rounded-2xl border border-white/20 flex items-center justify-center overflow-hidden shrink-0 ${
                      activeLabelMeta.mark === 'twnty5'
                        ? 'bg-[#000000]'
                        : activeLabelMeta.mark === 'funky'
                          ? 'bg-[#2b1f3b]'
                          : 'bg-[#FFFFFF]'
                    }`}
                  >
                    <LabelMarkSVG mark={activeLabelMeta.mark} />
                  </span>
                  <div>
                    <div className="flex items-center gap-2 font-mono-code text-[11px] uppercase tracking-[0.16em] text-[#B69A70] mb-2">
                      <span>STUDIO25 Imprint</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {activeLabelMeta.beatportId
                          ? `Beatport Label #${activeLabelMeta.beatportId}`
                          : activeLabelMeta.url?.includes('volumo.com')
                            ? 'Available on Volumo'
                            : 'STUDIO25 Label Archive'}
                      </span>
                    </div>
                    <h2 className="font-serif-disp font-semibold text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.03] text-[#F3F0E9] m-0">
                      {activeLabelMeta.name}
                    </h2>
                    <p className="text-sm sm:text-base text-[#F3F0E9]/80 max-w-[56ch] mt-2.5 mb-0">
                      {activeLabelMeta.sound} Focused on{' '}
                      <strong className="text-[#F3F0E9] font-medium">
                        {activeLabelMeta.focus}
                      </strong>
                      .
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 shrink-0">
                  {activeLabelMeta.url && (
                    <a
                      href={activeLabelMeta.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#B69A70] text-[#25282B] text-sm font-semibold px-6 py-3 rounded-lg hover:bg-[#F3F0E9] transition-colors whitespace-nowrap"
                    >
                      {activeLabelMeta.url.includes('volumo.com')
                        ? 'Explore on Volumo'
                        : 'Open on Beatport'}{' '}
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                  <a
                    href={`/demos?label=${encodeURIComponent(activeLabelMeta.id)}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/demos?label=${encodeURIComponent(activeLabelMeta.id)}`);
                    }}
                    className="inline-flex items-center gap-2 border border-white/25 text-[#F3F0E9] text-sm font-medium px-6 py-3 rounded-lg hover:border-[#B69A70] hover:text-[#B69A70] transition-colors whitespace-nowrap"
                  >
                    Submit Demo
                  </a>
                </div>
              </div>

              <div className="mt-10">
                <div className="flex items-end justify-between gap-4 flex-wrap mb-6">
                  <div>
                    <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B69A70] m-0">
                      Catalogue Releases
                    </p>
                    <h3 className="font-serif-disp font-semibold text-2xl sm:text-3xl text-[#F3F0E9] mt-1.5 mb-0">
                      {activeLabelMeta.name} Discography
                    </h3>
                  </div>
                  <span className="text-xs text-[#F3F0E9]/65">
                    Click play on any release to audition in your browser
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {imprintReleases.slice(0, 6).map((rel) => {
                    const isCurrent = preview.currentId === rel.id;
                    const isPlaying = isCurrent && preview.playing;
                    const storeHref = rel.storeUrl || rel.spotify || rel.beatport || rel.apple || rel.amazon || null;
                    const storeLabel =
                      rel.storeName || (rel.spotify ? 'Spotify' : rel.beatport ? 'Beatport' : 'Store');
                    return (
                      <article
                        key={rel.id}
                        className={`border rounded-2xl p-5 flex flex-col justify-between gap-4 transition-colors ${
                          isCurrent
                            ? 'border-[#B69A70] bg-[#B69A70]/12'
                            : 'border-white/12 bg-[#1D2022] hover:border-white/30'
                        }`}
                      >
                        <div>
                          <div className="flex items-start justify-between gap-3 mb-3">
                            <div className="w-12 h-12 rounded-lg overflow-hidden border border-white/15 shrink-0">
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
                            <button
                              type="button"
                              onClick={() => onTogglePlay(rel.id)}
                              aria-label={`${isPlaying ? 'Pause' : 'Play'} ${rel.title}`}
                              className={`w-9 h-9 rounded-full flex items-center justify-center border transition-colors cursor-pointer shrink-0 ${
                                isCurrent
                                  ? 'bg-[#B69A70] border-[#B69A70] text-[#25282B]'
                                  : 'border-white/25 text-[#F3F0E9] hover:border-[#B69A70] hover:text-[#B69A70]'
                              }`}
                            >
                              {isPlaying ? (
                                <Pause className="w-3.5 h-3.5 fill-current" />
                              ) : (
                                <Play className="w-3.5 h-3.5 fill-current translate-x-[1px]" />
                              )}
                            </button>
                          </div>

                          <h4 className="font-serif-disp font-semibold text-xl text-[#F3F0E9] m-0 leading-snug">
                            {rel.title}
                          </h4>
                          <p className="text-xs text-[#F3F0E9]/75 mt-1 mb-0">{rel.artist}</p>
                          <p className="text-[11px] font-mono-code text-[#B69A70] mt-1 mb-0 tabular-nums">
                            {[rel.cat, rel.soon ? 'Coming soon' : rel.year].filter(Boolean).join(' · ')}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2 text-xs">
                          {storeHref ? (
                            <a
                              href={storeHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-medium text-[#B69A70] hover:text-[#F3F0E9] inline-flex items-center gap-1 whitespace-nowrap"
                            >
                              {storeLabel} <ArrowUpRight className="w-3.5 h-3.5" />
                            </a>
                          ) : (
                            <button
                              type="button"
                              onClick={() => onTogglePlay(rel.id)}
                              className="font-medium text-[#F3F0E9]/85 hover:text-[#B69A70] cursor-pointer"
                            >
                              {isPlaying ? 'Pause preview' : 'Play preview'}
                            </button>
                          )}
                          <span className="font-mono-code text-[11px] text-[#F3F0E9]/60 tabular-nums">
                            {rel.bpm} BPM
                          </span>
                        </div>
                      </article>
                    );
                  })}
                </div>

                {imprintReleases.length > 6 && activeLabelMeta.url && (
                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 p-5 rounded-2xl border border-white/15 bg-[#1D2022]">
                    <p className="text-sm text-[#F3F0E9]/85 m-0">
                      Showing the first 6 releases from {activeLabelMeta.name}.{' '}
                      {imprintReleases.length - 6} more on{' '}
                      {activeLabelMeta.url.includes('volumo.com') ? 'Volumo' : 'Beatport'}.
                    </p>
                    <a
                      href={activeLabelMeta.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 min-h-[42px] px-5 py-2.5 rounded-lg bg-[#B69A70] hover:bg-[#F3F0E9] text-[#25282B] font-mono-code text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors whitespace-nowrap"
                    >
                      <span>
                        View rest on{' '}
                        {activeLabelMeta.url.includes('volumo.com') ? 'Volumo' : 'Beatport'}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </section>

      {/* Interactive Genre Breakdown, Roster & Complete TWNTY5 Catalogue */}
      <section className="py-16 sm:py-24 bg-[#F3F0E9] text-[#25282B]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start pb-14 border-b border-[#25282B]/12">
            <div className="lg:col-span-6">
              <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8C7046] m-0">
                Roster Breakdown
              </p>
              <h3 className="font-serif-disp font-semibold text-3xl text-[#25282B] mt-2 mb-3">
                TWNTY5 Featured Artists
              </h3>
              <p className="text-sm text-[#25282B]/75 mb-5">
                Select any artist below to filter the TWNTY5 Records Beatport catalogue.
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedArtist('')}
                  className={`border rounded-lg px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                    selectedArtist === ''
                      ? 'bg-[#25282B] text-[#F3F0E9] border-[#25282B]'
                      : 'border-[#25282B]/15 bg-[#FFFFFF] text-[#25282B] hover:border-[#B69A70]'
                  }`}
                >
                  All Artists
                </button>
                {TWNTY5.artists.map(([name]) => {
                  const active = selectedArtist === name;
                  return (
                    <button
                      key={name}
                      type="button"
                      onClick={() => setSelectedArtist(active ? '' : name)}
                      className={`border rounded-lg px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#25282B] text-[#F3F0E9] border-[#25282B]'
                          : 'border-[#25282B]/15 bg-[#FFFFFF] text-[#25282B] hover:border-[#B69A70] hover:text-[#8C7046]'
                      }`}
                    >
                      {name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="flex items-baseline justify-between gap-4 mb-3">
                <div>
                  <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8C7046] m-0">
                    Genres on Beatport
                  </p>
                  <h3 className="font-serif-disp font-semibold text-3xl text-[#25282B] mt-2 mb-0">
                    Catalogue Breakdown
                  </h3>
                </div>
                {selectedGenre && (
                  <button
                    type="button"
                    onClick={() => setSelectedGenre('')}
                    className="text-xs font-medium text-[#8C7046] hover:text-[#25282B] cursor-pointer"
                  >
                    Clear genre
                  </button>
                )}
              </div>
              <div className="border border-[#25282B]/10 rounded-2xl bg-[#FFFFFF] overflow-hidden mt-4 shadow-[0_4px_16px_rgba(37,40,43,0.04)]">
                {TWNTY5.genres.map(([genre, count]) => {
                  const active = selectedGenre === genre;
                  return (
                    <button
                      key={genre}
                      type="button"
                      onClick={() => setSelectedGenre(active ? '' : genre)}
                      className={`w-full text-left grid grid-cols-[minmax(140px,1fr)_minmax(0,2fr)] gap-4 items-center py-3.5 px-4 border-b last:border-b-0 border-[#25282B]/8 text-xs transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#B69A70]/18 text-[#25282B] font-semibold'
                          : 'text-[#25282B]/80 hover:bg-[#F3F0E9]/60'
                      }`}
                    >
                      <span>{genre}</span>
                      <span className="h-2 rounded-full bg-[#25282B]/10 overflow-hidden">
                        <span
                          className={`block h-full rounded-full ${active ? 'bg-[#25282B]' : 'bg-[#B69A70]'}`}
                          style={{ width: `${Math.round((count / maxGenre) * 100)}%` }}
                        />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Live Filtered TWNTY5 Releases */}
          <div className="pt-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8C7046] m-0">
                  Beatport Label Catalogue
                </p>
                <h2 className="font-serif-disp font-semibold text-3xl sm:text-4xl text-[#25282B] mt-2 mb-0">
                  TWNTY5 Releases
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {(selectedGenre || selectedArtist) && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedGenre('');
                      setSelectedArtist('');
                    }}
                    className="text-xs font-medium text-[#8C7046] hover:text-[#25282B] px-3 py-2 cursor-pointer"
                  >
                    Reset filters
                  </button>
                )}

                <div className="inline-flex border border-[#25282B]/15 bg-[#FFFFFF] rounded-xl p-1 gap-0.5">
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    className={`text-xs font-medium px-3.5 py-1.5 rounded-lg transition-colors cursor-pointer ${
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
                    className={`text-xs font-medium px-3.5 py-1.5 rounded-lg transition-colors cursor-pointer ${
                      viewMode === 'table'
                        ? 'bg-[#25282B] text-[#F3F0E9]'
                        : 'text-[#25282B]/75 hover:text-[#25282B]'
                    }`}
                  >
                    Beatport List
                  </button>
                </div>
              </div>
            </div>

            {filteredCatalogue.length === 0 ? (
              <div className="border border-[#25282B]/12 bg-[#FFFFFF] rounded-2xl p-8 text-center">
                <p className="text-sm text-[#25282B]/75 m-0 mb-3">
                  No releases match both filters together.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedGenre('');
                    setSelectedArtist('');
                  }}
                  className="text-xs font-medium bg-[#25282B] text-[#F3F0E9] hover:bg-[#B69A70] hover:text-[#25282B] px-5 py-2.5 rounded-lg transition-colors cursor-pointer"
                >
                  Show all TWNTY5 releases
                </button>
              </div>
            ) : viewMode === 'grid' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {filteredCatalogue.map((rel, idx) => (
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
              <div className="border border-[#25282B]/10 rounded-2xl overflow-hidden bg-[#FFFFFF] shadow-[0_6px_22px_rgba(37,40,43,0.05)]">
                {filteredCatalogue.map((rel, idx) => {
                  const isCurrent = preview.currentId === rel.id;
                  const isPlaying = isCurrent && preview.playing;
                  return (
                    <div
                      key={rel.id}
                      className={`grid grid-cols-[36px_48px_minmax(0,1fr)_auto] md:grid-cols-[40px_48px_minmax(0,1.5fr)_minmax(0,1.2fr)_140px_110px_76px_74px_110px] gap-3 sm:gap-4 items-center px-4 sm:px-5 py-3.5 border-b last:border-b-0 border-[#25282B]/8 ${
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
                          artwork={rel.artwork}
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="font-serif-disp font-semibold text-lg text-[#25282B] m-0 truncate">
                          {rel.title}
                        </p>
                        <p className="md:hidden text-xs text-[#25282B]/70 m-0 truncate">
                          {rel.artist} · {rel.genre} · {rel.bpm} BPM
                        </p>
                      </div>
                      <span className="hidden md:block text-sm text-[#25282B]/75 truncate">
                        {rel.artist}
                      </span>
                      <span className="hidden md:block text-xs text-[#25282B]/70 truncate">
                        {rel.genre}
                      </span>
                      <span className="hidden md:block text-xs text-[#25282B]/70 tabular-nums">
                        {shortDate(rel.date)}
                      </span>
                      <span className="hidden md:block font-mono-code text-xs text-[#25282B]/75 tabular-nums">
                        {rel.bpm} BPM
                      </span>
                      <span className="hidden md:block font-mono-code text-xs text-[#8C7046] tabular-nums">
                        {rel.price}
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
                        <a
                          href={rel.beatport || CONFIG.beatportLabel}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hidden sm:inline-flex items-center gap-1 text-xs font-medium text-[#25282B] hover:text-[#8C7046]"
                        >
                          Buy <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 mt-16 pt-14 border-t border-[#25282B]/12">
            <div className="max-w-[66ch]">
              <h2 className="font-serif-disp font-semibold text-3xl text-[#25282B] mb-4">
                Submitting Music to STUDIO25 Labels
              </h2>
              <p className="text-base leading-relaxed text-[#25282B]/75 m-0">
                Our labels provide a platform for selected artists and producers to release music
                internationally, backed by release administration, royalty management and digital
                promotion.
              </p>
            </div>
            <div className="shrink-0">
              <a
                href="/demos"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/demos');
                }}
                className="inline-flex items-center gap-2 bg-[#25282B] text-[#F3F0E9] text-sm font-medium px-6 py-3.5 rounded-lg hover:bg-[#B69A70] hover:text-[#25282B] transition-colors whitespace-nowrap"
              >
                Send Us Your Demo <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Check, Pause, Play } from 'lucide-react';
import { STUDIO_ARTISTS, matchesArtistFilter } from '../../data/artistsData';
import { ALL_RELEASES, ReleaseItem } from '../../data/studioData';
import { YOUTUBE_VIDEOS, formatYouTubeDate } from '../../data/youtubeData';
import { PreviewState } from '../../lib/audioPreview';
import { ReleaseCoverSVG } from '../../components/Artwork';
import { ReleaseCard } from '../../components/ReleaseCard';

export interface ArtistEpkConfig {
  artistId: string;
  accentBg: 'teal' | 'cornflower' | 'salmon';
  roleLabel: string;
  locationLine: string;
  experienceLine?: string;
  introParagraphs: string[];
  collaborators?: string[];
  knownFor?: string;
  highlightsTitle?: string;
  highlightsList?: string[];
  liveSetsNote: string;
  liveSets?: { title: string; subtitle: string; url?: string; videoId?: string }[];
  pressKitNote: string;
  bookingEmail: string;
}

interface ArtistProfileTemplateProps {
  config: ArtistEpkConfig;
  onNavigate: (to: string) => void;
  preview: PreviewState;
  onTogglePlay: (id: string) => void;
}

const HERO_STYLES = {
  teal: {
    wrap: 'bg-[#063439] text-[#ffffff]',
    eyebrow: 'text-[#e18767]',
    sub: 'text-[#6394d0]',
    body: 'text-[#ffffff]/90',
    primaryBtn: 'bg-[#e18767] hover:bg-[#ffffff] text-[#060707]',
    secondaryBtn:
      'border-2 border-white/40 hover:bg-[#6394d0] hover:border-[#6394d0] hover:text-[#060707] text-[#ffffff]',
  },
  cornflower: {
    wrap: 'bg-[#6394d0] text-[#060707]',
    eyebrow: 'text-[#060707]',
    sub: 'text-[#060707]/85',
    body: 'text-[#060707]/90',
    primaryBtn: 'bg-[#060707] hover:bg-[#ffffff] text-[#ffffff] hover:text-[#060707]',
    secondaryBtn:
      'border-2 border-[#060707] bg-[#ffffff] hover:bg-[#060707] text-[#060707] hover:text-[#ffffff]',
  },
  salmon: {
    wrap: 'bg-[#e18767] text-[#060707]',
    eyebrow: 'text-[#060707]',
    sub: 'text-[#060707]/85',
    body: 'text-[#060707]/90',
    primaryBtn: 'bg-[#060707] hover:bg-[#ffffff] text-[#ffffff] hover:text-[#060707]',
    secondaryBtn:
      'border-2 border-[#060707] bg-[#ffffff] hover:bg-[#060707] text-[#060707] hover:text-[#ffffff]',
  },
};

export const ArtistProfileTemplate: React.FC<ArtistProfileTemplateProps> = ({
  config,
  onNavigate,
  preview,
  onTogglePlay,
}) => {
  const artist = STUDIO_ARTISTS.find((a) => a.id === config.artistId) || STUDIO_ARTISTS[0];
  const style = HERO_STYLES[config.accentBg];

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [venueDate, setVenueDate] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const releases: ReleaseItem[] = useMemo(() => {
    const matched = ALL_RELEASES.filter((r) => matchesArtistFilter(r, artist));
    const seen = new Map<string, ReleaseItem>();
    for (const rel of matched) {
      const key = rel.title.toLowerCase().trim();
      const prev = seen.get(key);
      if (!prev || (!prev.cat && rel.cat) || (!prev.spotify && rel.spotify)) {
        seen.set(key, rel);
      }
    }
    return Array.from(seen.values());
  }, [artist]);

  const artistVideos = useMemo(
    () =>
      YOUTUBE_VIDEOS.filter((v) => !v.isShort)
        .filter((v) =>
          artist.id === 'just-dennis'
            ? /dennis|waiting|lagoon|africa|sunset|twnty5|studio/i.test(v.title)
            : /disko|disco/i.test(v.title)
        )
        .slice(0, 4),
    [artist.id]
  );

  const isFeaturedPlaying = preview.currentId === artist.featuredReleaseId && preview.playing;

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (!name.trim()) {
      setFormError('Please enter your name or venue.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (!venueDate.trim()) {
      setFormError('Please enter the city, venue and target date.');
      return;
    }
    setSubmitted(true);
  };

  return (
    <div className="bg-[#ffffff] text-[#060707]">
      {/* 1. HERO */}
      <section className={`${style.wrap} border-b-2 border-[#060707] py-10 sm:py-16`}>
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <a
            href="/music#artists"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/music#artists');
            }}
            className="inline-flex items-center gap-1.5 font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] underline underline-offset-4 mb-8 hover:opacity-75"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Roster</span>
          </a>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="aspect-square bg-[#060707] border-2 border-[#060707] overflow-hidden">
                <img
                  src={artist.avatar}
                  alt={artist.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <p className={`font-mono-code text-[11px] font-semibold uppercase tracking-[0.16em] m-0 ${style.eyebrow}`}>
                Studio 25 · {config.roleLabel}
              </p>

              <h1 className="font-display font-bold text-[clamp(2.6rem,5.4vw,4.6rem)] leading-[0.95] tracking-[-0.02em] m-0">
                {artist.name}
              </h1>

              <p className={`font-mono-code text-xs uppercase tracking-[0.12em] m-0 ${style.sub}`}>
                {artist.genres}
              </p>

              <p className={`font-mono-code text-xs uppercase tracking-[0.12em] m-0 ${style.body}`}>
                {config.locationLine}
                {config.experienceLine ? ` · ${config.experienceLine}` : ''}
              </p>

              <p className={`text-base sm:text-[17px] leading-relaxed max-w-[54ch] m-0 ${style.body}`}>
                {artist.bio}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => onTogglePlay(artist.featuredReleaseId)}
                  className={`inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer ${style.primaryBtn}`}
                >
                  {isFeaturedPlaying ? (
                    <>
                      <Pause className="w-4 h-4 fill-current" />
                      <span>Pause {artist.featuredTrackTitle}</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-current" />
                      <span>Play {artist.featuredTrackTitle}</span>
                    </>
                  )}
                </button>

                <a
                  href="#booking"
                  className={`inline-flex items-center gap-1.5 min-h-[44px] px-5 py-2.5 font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors ${style.secondaryBtn}`}
                >
                  <span>Book</span>
                </a>

                <a
                  href={artist.spotifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 min-h-[44px] px-5 py-2.5 font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors ${style.secondaryBtn}`}
                >
                  <span>Spotify</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                {artist.beatportUrl && (
                  <a
                    href={artist.beatportUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 min-h-[44px] px-5 py-2.5 font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors ${style.secondaryBtn}`}
                  >
                    <span>Beatport</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTRODUCTION */}
      <section className="py-14 sm:py-20 border-b-2 border-[#060707]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1c7e81] m-0">
              INTRODUCTION
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#060707] m-0">
              About {artist.name}
            </h2>
            {config.introParagraphs.map((p) => (
              <p key={p.slice(0, 24)} className="text-[15.5px] leading-relaxed text-[#060707]/85 max-w-[62ch] m-0">
                {p}
              </p>
            ))}
            {config.knownFor && (
              <p className="text-[15px] leading-relaxed text-[#060707]/85 max-w-[62ch] m-0 pt-2">
                <strong className="font-semibold text-[#060707]">Known for: </strong>
                {config.knownFor}
              </p>
            )}
          </div>

          <div className="lg:col-span-5 space-y-5">
            {config.collaborators && config.collaborators.length > 0 && (
              <div className="bg-[#e18767] text-[#060707] p-6">
                <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.14em] m-0 mb-2">
                  Collaborators
                </p>
                <p className="font-display font-semibold text-xl leading-snug m-0">
                  {config.collaborators.join(' · ')}
                </p>
              </div>
            )}

            {config.highlightsList && config.highlightsList.length > 0 && (
              <div className="border-2 border-[#060707] bg-[#ffffff] p-6">
                <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1c7e81] m-0 mb-3">
                  {config.highlightsTitle || 'Selected Highlights'}
                </p>
                <p className="text-sm leading-relaxed text-[#060707] m-0">
                  {config.highlightsList.join(' · ')}
                </p>
              </div>
            )}

            {!config.collaborators && !config.highlightsList && (
              <div className="bg-[#063439] text-[#ffffff] p-6 space-y-3">
                <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.14em] text-[#e18767] m-0">
                  Profile
                </p>
                <p className="font-display font-bold text-2xl m-0">{config.locationLine}</p>
                {config.experienceLine && (
                  <p className="text-sm text-[#ffffff]/90 m-0">{config.experienceLine}</p>
                )}
                <p className="font-mono-code text-xs text-[#6394d0] m-0 pt-2">
                  Bookings: {config.bookingEmail}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. LIVE SETS */}
      <section className="py-14 sm:py-20 bg-[#6394d0]/15 border-b-2 border-[#060707]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="pb-6 border-b-2 border-[#060707] mb-8">
            <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1c7e81] m-0">
              LIVE SETS
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#060707] mt-1.5 mb-2">
              Sets &amp; Mixes
            </h2>
            <p className="text-sm text-[#060707]/80 max-w-[60ch] m-0">{config.liveSetsNote}</p>
          </div>

          {config.liveSets && config.liveSets.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {config.liveSets.map((set) => (
                <article
                  key={set.title}
                  className="border-2 border-[#060707] bg-[#ffffff] p-6 flex flex-col justify-between gap-4"
                >
                  <div>
                    <p className="font-mono-code text-[11px] uppercase tracking-[0.12em] text-[#1c7e81] m-0">
                      {set.subtitle}
                    </p>
                    <h3 className="font-display font-bold text-2xl text-[#060707] mt-1.5 mb-0">
                      {set.title}
                    </h3>
                  </div>
                  {set.url && (
                    <a
                      href={set.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] text-[#060707] hover:text-[#1c7e81] underline underline-offset-4"
                    >
                      <span>Watch Set</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <div className="border-2 border-dashed border-[#060707]/40 bg-[#ffffff] p-8">
              <p className="font-mono-code text-xs uppercase tracking-[0.12em] text-[#063439] m-0">
                Live sets &amp; recorded mixes coming soon. For promo mixes, contact{' '}
                <a
                  href={`mailto:${config.bookingEmail}`}
                  className="underline underline-offset-4 text-[#060707]"
                >
                  {config.bookingEmail}
                </a>
                .
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 4. SOUND & DISCOGRAPHY */}
      <section className="py-14 sm:py-20 border-b-2 border-[#060707]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b-2 border-[#060707] mb-9">
            <div>
              <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1c7e81] m-0">
                SOUND &amp; DISCOGRAPHY · {artist.labels.join(' · ')}
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#060707] mt-1.5 mb-0">
                {artist.name} Releases
              </h2>
            </div>
            <a
              href="#booking"
              className="inline-flex items-center gap-1.5 font-mono-code text-[11px] font-semibold uppercase tracking-[0.1em] text-[#060707] hover:text-[#1c7e81] underline underline-offset-4"
            >
              <span>Booking Desk →</span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
            {releases.map((rel, idx) => (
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

          <div className="border-2 border-[#060707] bg-[#ffffff]">
            {releases.map((rel, idx) => {
              const isCurrent = preview.currentId === rel.id;
              const isPlaying = isCurrent && preview.playing;
              const storeUrl = rel.spotify || rel.beatport || artist.spotifyUrl;
              const storeLabel = rel.spotify ? 'Spotify' : rel.beatport ? 'Beatport' : 'Listen';
              return (
                <div
                  key={rel.id}
                  className={`flex flex-wrap sm:flex-nowrap items-center justify-between gap-4 px-4 sm:px-5 py-3 border-b last:border-b-0 border-[#060707]/15 ${
                    isCurrent ? 'bg-[#e18767] text-[#060707]' : 'hover:bg-[#f4f7fa]'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0 flex-1">
                    <span className="font-mono-code text-xs font-semibold w-6 shrink-0 tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div className="w-10 h-10 shrink-0 overflow-hidden border border-[#060707] bg-[#060707]">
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
                        className="text-left font-display font-semibold text-base text-[#060707] hover:underline truncate block w-full cursor-pointer"
                      >
                        {rel.title}
                      </button>
                      <p className="text-xs text-[#060707]/75 m-0 truncate tabular-nums">
                        {rel.label}
                        {rel.cat ? ` · ${rel.cat}` : ''}
                        {rel.duration ? ` · ${rel.duration}` : ` · ${rel.bpm} BPM`}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onTogglePlay(rel.id)}
                      aria-label={`${isPlaying ? 'Pause' : 'Play'} ${rel.title}`}
                      className={`w-9 h-9 border-2 border-[#060707] flex items-center justify-center cursor-pointer ${
                        isCurrent
                          ? 'bg-[#060707] text-[#ffffff]'
                          : 'bg-[#ffffff] text-[#060707] hover:bg-[#060707] hover:text-[#ffffff]'
                      }`}
                    >
                      {isPlaying ? (
                        <Pause className="w-3.5 h-3.5 fill-current" />
                      ) : (
                        <Play className="w-3.5 h-3.5 fill-current" />
                      )}
                    </button>
                    <a
                      href={storeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono-code text-[11px] font-semibold uppercase text-[#060707] hover:underline px-2 py-1.5"
                    >
                      <span>{storeLabel}</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. MUSIC VIDEOS */}
      <section className="py-14 sm:py-20 bg-[#063439] text-[#ffffff] border-b-2 border-[#060707]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b-2 border-white/20 mb-8">
            <div>
              <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.16em] text-[#e18767] m-0">
                MUSIC VIDEOS
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#ffffff] mt-1.5 mb-0">
                Visuals &amp; Video Edits
              </h2>
            </div>
            <a
              href="/music#videos"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/music#videos');
              }}
              className="inline-flex items-center gap-1.5 font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6394d0] hover:text-[#ffffff] underline underline-offset-4"
            >
              <span>All videos on Music →</span>
            </a>
          </div>

          {artistVideos.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {artistVideos.map((v) => (
                <a
                  key={v.id}
                  href={v.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-[#060707] border border-white/20 hover:border-[#e18767] flex flex-col overflow-hidden transition-colors"
                >
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={v.thumbnail}
                      alt={v.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4 flex flex-col gap-1.5 flex-1">
                    <span className="font-mono-code text-[10.5px] uppercase tracking-[0.1em] text-[#6394d0]">
                      {formatYouTubeDate(v.publishedAt).toUpperCase()}
                    </span>
                    <h3 className="font-display font-bold text-base text-[#ffffff] group-hover:text-[#e18767] m-0 line-clamp-2">
                      {v.title}
                    </h3>
                  </div>
                </a>
              ))}
            </div>
          ) : (
            <div className="border-2 border-dashed border-white/30 bg-[#060707] p-8">
              <p className="font-mono-code text-xs uppercase tracking-[0.12em] text-[#ffffff]/80 m-0">
                Music videos coming soon.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 6. PRESS KIT */}
      <section className="py-14 sm:py-20 border-b-2 border-[#060707]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="pb-6 border-b-2 border-[#060707] mb-8">
            <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1c7e81] m-0">
              PRESS KIT
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#060707] mt-1.5 mb-2">
              Photos, Logos &amp; Bio
            </h2>
            <p className="text-sm text-[#060707]/80 max-w-[60ch] m-0">{config.pressKitNote}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="border-2 border-[#060707] bg-[#ffffff] p-6">
              <p className="font-mono-code text-[11px] uppercase tracking-[0.12em] text-[#1c7e81] m-0 mb-2">
                Press Photos
              </p>
              <p className="text-sm text-[#060707]/80 m-0">
                High-resolution portraits and club shots available on request via{' '}
                <a href={`mailto:${config.bookingEmail}`} className="underline underline-offset-4 text-[#060707]">
                  {config.bookingEmail}
                </a>
                .
              </p>
            </div>
            <div className="border-2 border-[#060707] bg-[#ffffff] p-6">
              <p className="font-mono-code text-[11px] uppercase tracking-[0.12em] text-[#1c7e81] m-0 mb-2">
                Logos &amp; Branding
              </p>
              <p className="text-sm text-[#060707]/80 m-0">
                Transparent light &amp; dark artist wordmarks and label marks supplied for promoter
                flyers and press features.
              </p>
            </div>
            <div className="border-2 border-[#060707] bg-[#ffffff] p-6 flex flex-col justify-between gap-4">
              <div>
                <p className="font-mono-code text-[11px] uppercase tracking-[0.12em] text-[#1c7e81] m-0 mb-2">
                  Studio 25 Press Kit
                </p>
                <p className="text-sm text-[#060707]/80 m-0">
                  Access label bios, Studio 25 wordmarks and artwork packs on our Work With Us page.
                </p>
              </div>
              <a
                href="/work-with-us#press-kit"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/work-with-us#press-kit');
                }}
                className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] text-[#060707] hover:text-[#1c7e81] underline underline-offset-4"
              >
                Open Press Kit →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 7. BOOKING DESK & INQUIRY FORM */}
      <section id="booking" className="py-16 sm:py-24 bg-[#e18767] text-[#060707] scroll-mt-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.18em] text-[#060707] m-0">
              BOOKING DESK
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl leading-tight text-[#060707] m-0">
              Book {artist.name}
            </h2>
            <p className="text-[15px] leading-relaxed text-[#060707]/90 m-0">
              Available for club nights, beach clubs, hospitality residencies, festivals and
              curated brand events.
            </p>
            <div className="border-2 border-[#060707] bg-[#ffffff] p-5 space-y-2">
              <span className="block font-mono-code text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#1c7e81]">
                Bookings
              </span>
              <a
                href={`mailto:${config.bookingEmail}?subject=${encodeURIComponent(`Booking Inquiry — ${artist.name}`)}`}
                className="inline-flex items-center gap-1.5 font-display font-bold text-xl text-[#060707] hover:text-[#1c7e81] break-all"
              >
                <span>{config.bookingEmail}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 border-2 border-[#060707] bg-[#ffffff] p-6 sm:p-8">
            {submitted ? (
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-[#1c7e81] font-mono-code text-xs font-semibold uppercase">
                  <Check className="w-4 h-4" />
                  <span>Booking brief ready</span>
                </div>
                <p className="text-sm text-[#060707]/85 m-0">
                  Send your booking request directly to{' '}
                  <strong>{config.bookingEmail}</strong> with the details below.
                </p>
                <a
                  href={`mailto:${config.bookingEmail}?subject=${encodeURIComponent(
                    `Booking Request — ${artist.name} (${venueDate})`
                  )}&body=${encodeURIComponent(
                    `Artist: ${artist.name}\nFrom: ${name} (${email})\nVenue / Date: ${venueDate}\n\n${message}`
                  )}`}
                  className="inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 bg-[#060707] text-[#ffffff] hover:bg-[#1c7e81] font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em]"
                >
                  <span>Email Bookings ({config.bookingEmail})</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="book-name" className="block text-xs font-medium text-[#060707] mb-1.5">
                      Name / Promoter *
                    </label>
                    <input
                      id="book-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name or venue"
                      className="w-full min-h-[44px] px-3.5 py-2 border-2 border-[#060707]/25 bg-[#ffffff] text-sm text-[#060707] focus:outline-none focus:border-[#063439]"
                    />
                  </div>
                  <div>
                    <label htmlFor="book-email" className="block text-xs font-medium text-[#060707] mb-1.5">
                      Email *
                    </label>
                    <input
                      id="book-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@venue.com"
                      className="w-full min-h-[44px] px-3.5 py-2 border-2 border-[#060707]/25 bg-[#ffffff] text-sm text-[#060707] focus:outline-none focus:border-[#063439]"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="book-venue" className="block text-xs font-medium text-[#060707] mb-1.5">
                    City, Venue &amp; Target Date *
                  </label>
                  <input
                    id="book-venue"
                    type="text"
                    value={venueDate}
                    onChange={(e) => setVenueDate(e.target.value)}
                    placeholder="Ibiza · Club / Beach Club · Date"
                    className="w-full min-h-[44px] px-3.5 py-2 border-2 border-[#060707]/25 bg-[#ffffff] text-sm text-[#060707] focus:outline-none focus:border-[#063439]"
                  />
                </div>
                <div>
                  <label htmlFor="book-message" className="block text-xs font-medium text-[#060707] mb-1.5">
                    Set Details &amp; Notes
                  </label>
                  <textarea
                    id="book-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Set length, event concept, lineup details..."
                    className="w-full px-3.5 py-2.5 border-2 border-[#060707]/25 bg-[#ffffff] text-sm text-[#060707] focus:outline-none focus:border-[#063439]"
                  />
                </div>
                {formError && (
                  <p role="alert" className="text-xs font-medium text-[#9B2C2C] m-0">
                    {formError}
                  </p>
                )}
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 bg-[#060707] hover:bg-[#1c7e81] text-[#ffffff] font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer"
                >
                  <span>Prepare Booking Inquiry</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

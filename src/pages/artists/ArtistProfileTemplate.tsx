import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Check, Pause, Play } from 'lucide-react';
import { STUDIO_ARTISTS, matchesArtistFilter } from '../../data/artistsData';
import { ALL_RELEASES, ReleaseItem } from '../../data/studioData';
import { YOUTUBE_VIDEOS, formatYouTubeDate } from '../../data/youtubeData';
import { PreviewState } from '../../lib/audioPreview';
import { ReleaseCoverSVG } from '../../components/Artwork';
import { ReleaseCard } from '../../components/ReleaseCard';
import { submitWeb3Form } from '../../lib/web3forms';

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
    wrap: 'bg-[#25282B] text-[#F3F0E9]',
    eyebrow: 'text-[#B69A70]',
    sub: 'text-[#DCE5E8]',
    body: 'text-[#F3F0E9]/85',
    primaryBtn: 'bg-[#B69A70] hover:bg-[#F3F0E9] text-[#25282B]',
    secondaryBtn:
      'border border-white/25 hover:bg-[#DCE5E8] hover:border-[#DCE5E8] hover:text-[#25282B] text-[#F3F0E9]',
  },
  cornflower: {
    wrap: 'bg-[#DCE5E8] text-[#25282B]',
    eyebrow: 'text-[#25282B]/75',
    sub: 'text-[#25282B]/80',
    body: 'text-[#25282B]/85',
    primaryBtn: 'bg-[#25282B] hover:bg-[#B69A70] text-[#F3F0E9] hover:text-[#25282B]',
    secondaryBtn:
      'border border-[#25282B]/20 bg-[#FFFFFF] hover:bg-[#25282B] text-[#25282B] hover:text-[#F3F0E9]',
  },
  salmon: {
    wrap: 'bg-[#E9E2D4] text-[#25282B]',
    eyebrow: 'text-[#8C7046]',
    sub: 'text-[#25282B]/80',
    body: 'text-[#25282B]/85',
    primaryBtn: 'bg-[#25282B] hover:bg-[#B69A70] text-[#F3F0E9] hover:text-[#25282B]',
    secondaryBtn:
      'border border-[#25282B]/20 bg-[#FFFFFF] hover:bg-[#25282B] text-[#25282B] hover:text-[#F3F0E9]',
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
  const [submitting, setSubmitting] = useState(false);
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

  const handleBookingSubmit = async (e: React.FormEvent) => {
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
    setSubmitting(true);
    const result = await submitWeb3Form({
      subject: `Booking Request — ${artist.name} (${venueDate.trim()})`,
      name,
      email,
      message: [
        `Artist: ${artist.name}`,
        `From: ${name.trim()} (${email.trim()})`,
        `Venue / Date: ${venueDate.trim()}`,
        message.trim() ? `\nSet Details & Notes:\n${message.trim()}` : '',
      ]
        .filter(Boolean)
        .join('\n'),
      fields: {
        form_type: 'Artist Booking Inquiry',
        artist: artist.name,
        venue_date: venueDate,
      },
    });
    setSubmitting(false);

    if (!result.ok) {
      setFormError(result.message || 'Could not send booking request — please try again.');
      return;
    }

    setSubmitted(true);
  };

  return (
    <div className="bg-[#F3F0E9] text-[#25282B]">
      {/* 1. HERO */}
      <section className={`${style.wrap} border-b border-[#25282B]/12 py-12 sm:py-16`}>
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
              <div className="aspect-square rounded-2xl bg-[#1D2022] border border-[#25282B]/15 shadow-[0_12px_36px_rgba(37,40,43,0.14)] overflow-hidden">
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
                STUDIO25 · {config.roleLabel}
              </p>

              <h1 className="font-display font-semibold text-[clamp(2.6rem,5.4vw,4.6rem)] leading-[0.98] tracking-[-0.02em] m-0">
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
                  className={`inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 rounded-lg font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer ${style.primaryBtn}`}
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
                  className={`inline-flex items-center gap-1.5 min-h-[44px] px-5 py-2.5 rounded-lg font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors ${style.secondaryBtn}`}
                >
                  <span>Book</span>
                </a>

                <a
                  href={artist.spotifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 min-h-[44px] px-5 py-2.5 rounded-lg font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors ${style.secondaryBtn}`}
                >
                  <span>Spotify</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                {artist.beatportUrl && (
                  <a
                    href={artist.beatportUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 min-h-[44px] px-5 py-2.5 rounded-lg font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors ${style.secondaryBtn}`}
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
      <section className="py-14 sm:py-20 border-b border-[#25282B]/12">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8C7046] m-0">
              INTRODUCTION
            </p>
            <h2 className="font-display font-semibold text-3xl sm:text-4xl text-[#25282B] m-0">
              About {artist.name}
            </h2>
            {config.introParagraphs.map((p) => (
              <p key={p.slice(0, 24)} className="text-[15.5px] leading-relaxed text-[#25282B]/80 max-w-[62ch] m-0">
                {p}
              </p>
            ))}
            {config.knownFor && (
              <p className="text-[15px] leading-relaxed text-[#25282B]/80 max-w-[62ch] m-0 pt-2">
                <strong className="font-semibold text-[#25282B]">Known for: </strong>
                {config.knownFor}
              </p>
            )}
          </div>

          <div className="lg:col-span-5 space-y-5">
            {config.collaborators && config.collaborators.length > 0 && (
              <div className="bg-[#DCE5E8] border border-[#25282B]/10 text-[#25282B] rounded-2xl p-6 shadow-[0_6px_22px_rgba(37,40,43,0.05)]">
                <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.14em] text-[#25282B]/70 m-0 mb-2">
                  Collaborators
                </p>
                <p className="font-display font-semibold text-xl leading-snug m-0">
                  {config.collaborators.join(' · ')}
                </p>
              </div>
            )}

            {config.highlightsList && config.highlightsList.length > 0 && (
              <div className="border border-[#25282B]/10 bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_6px_22px_rgba(37,40,43,0.05)]">
                <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8C7046] m-0 mb-3">
                  {config.highlightsTitle || 'Selected Highlights'}
                </p>
                <p className="text-sm leading-relaxed text-[#25282B]/80 m-0">
                  {config.highlightsList.join(' · ')}
                </p>
              </div>
            )}

            {!config.collaborators && !config.highlightsList && (
              <div className="bg-[#25282B] text-[#F3F0E9] rounded-2xl p-6 space-y-3 shadow-[0_6px_22px_rgba(37,40,43,0.08)]">
                <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B69A70] m-0">
                  Profile
                </p>
                <p className="font-display font-semibold text-2xl m-0">{config.locationLine}</p>
                {config.experienceLine && (
                  <p className="text-sm text-[#F3F0E9]/85 m-0">{config.experienceLine}</p>
                )}
                <p className="font-mono-code text-xs text-[#DCE5E8] m-0 pt-2">
                  Bookings: {config.bookingEmail}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. LIVE SETS */}
      <section className="py-14 sm:py-20 bg-[#DCE5E8]/45 border-b border-[#25282B]/12">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="pb-6 border-b border-[#25282B]/12 mb-8">
            <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8C7046] m-0">
              LIVE SETS
            </p>
            <h2 className="font-display font-semibold text-3xl sm:text-4xl text-[#25282B] mt-1.5 mb-2">
              Sets &amp; Mixes
            </h2>
            <p className="text-sm text-[#25282B]/75 max-w-[60ch] m-0">{config.liveSetsNote}</p>
          </div>

          {config.liveSets && config.liveSets.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {config.liveSets.map((set) => (
                <article
                  key={set.title}
                  className="border border-[#25282B]/10 bg-[#FFFFFF] rounded-2xl p-6 flex flex-col justify-between gap-4 shadow-[0_6px_22px_rgba(37,40,43,0.05)]"
                >
                  <div>
                    <p className="font-mono-code text-[11px] uppercase tracking-[0.12em] text-[#8C7046] m-0">
                      {set.subtitle}
                    </p>
                    <h3 className="font-display font-semibold text-2xl text-[#25282B] mt-1.5 mb-0">
                      {set.title}
                    </h3>
                  </div>
                  {set.url && (
                    <a
                      href={set.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] text-[#25282B] hover:text-[#8C7046] underline underline-offset-4"
                    >
                      <span>Watch Set</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <div className="border border-dashed border-[#25282B]/25 bg-[#FFFFFF] rounded-2xl p-8">
              <p className="font-mono-code text-xs uppercase tracking-[0.12em] text-[#25282B]/70 m-0">
                Live sets &amp; recorded mixes coming soon. For promo mixes, contact{' '}
                <a
                  href={`mailto:${config.bookingEmail}`}
                  className="underline underline-offset-4 text-[#25282B]"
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
      <section className="py-14 sm:py-20 border-b border-[#25282B]/12">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#25282B]/12 mb-9">
            <div>
              <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8C7046] m-0">
                SOUND &amp; DISCOGRAPHY · {artist.labels.join(' · ')}
              </p>
              <h2 className="font-display font-semibold text-3xl sm:text-4xl text-[#25282B] mt-1.5 mb-0">
                {artist.name} Releases
              </h2>
            </div>
            <a
              href="#booking"
              className="inline-flex items-center gap-1.5 font-mono-code text-[11px] font-semibold uppercase tracking-[0.1em] text-[#25282B] hover:text-[#8C7046] underline underline-offset-4"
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

          <div className="border border-[#25282B]/10 rounded-2xl overflow-hidden bg-[#FFFFFF] shadow-[0_6px_22px_rgba(37,40,43,0.05)]">
            {releases.map((rel, idx) => {
              const isCurrent = preview.currentId === rel.id;
              const isPlaying = isCurrent && preview.playing;
              const storeUrl = rel.spotify || rel.beatport || artist.spotifyUrl;
              const storeLabel = rel.spotify ? 'Spotify' : rel.beatport ? 'Beatport' : 'Listen';
              return (
                <div
                  key={rel.id}
                  className={`flex flex-wrap sm:flex-nowrap items-center justify-between gap-4 px-4 sm:px-5 py-3.5 border-b last:border-b-0 border-[#25282B]/8 transition-colors ${
                    isCurrent ? 'bg-[#B69A70]/18 text-[#25282B]' : 'hover:bg-[#F3F0E9]/60'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0 flex-1">
                    <span className="font-mono-code text-xs font-semibold text-[#8C7046] w-6 shrink-0 tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div className="w-10 h-10 rounded-lg shrink-0 overflow-hidden border border-[#25282B]/12 bg-[#25282B]">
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
                        className="text-left font-display font-semibold text-base text-[#25282B] hover:text-[#8C7046] truncate block w-full cursor-pointer"
                      >
                        {rel.title}
                      </button>
                      <p className="text-xs text-[#25282B]/65 m-0 truncate tabular-nums">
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
                      className={`w-9 h-9 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                        isCurrent
                          ? 'bg-[#25282B] border-[#25282B] text-[#F3F0E9]'
                          : 'bg-[#FFFFFF] border-[#25282B]/20 text-[#25282B] hover:bg-[#25282B] hover:text-[#F3F0E9]'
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
                      className="inline-flex items-center gap-1 font-mono-code text-[11px] font-semibold uppercase text-[#25282B] hover:text-[#8C7046] px-2 py-1.5"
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
      <section className="py-14 sm:py-20 bg-[#25282B] text-[#F3F0E9] border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-white/15 mb-8">
            <div>
              <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B69A70] m-0">
                MUSIC VIDEOS
              </p>
              <h2 className="font-display font-semibold text-3xl sm:text-4xl text-[#F3F0E9] mt-1.5 mb-0">
                Visuals &amp; Video Edits
              </h2>
            </div>
            <a
              href="/music#videos"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/music#videos');
              }}
              className="inline-flex items-center gap-1.5 font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] text-[#DCE5E8] hover:text-[#F3F0E9] underline underline-offset-4"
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
                  className="group bg-[#1D2022] border border-white/12 hover:border-[#B69A70]/70 rounded-2xl flex flex-col overflow-hidden transition-colors"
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
                    <span className="font-mono-code text-[10.5px] uppercase tracking-[0.1em] text-[#DCE5E8]">
                      {formatYouTubeDate(v.publishedAt).toUpperCase()}
                    </span>
                    <h3 className="font-display font-semibold text-base text-[#F3F0E9] group-hover:text-[#B69A70] m-0 line-clamp-2">
                      {v.title}
                    </h3>
                  </div>
                </a>
              ))}
            </div>
          ) : (
            <div className="border border-dashed border-white/25 bg-[#1D2022] rounded-2xl p-8">
              <p className="font-mono-code text-xs uppercase tracking-[0.12em] text-[#F3F0E9]/75 m-0">
                Music videos coming soon.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 6. PRESS KIT */}
      <section className="py-14 sm:py-20 border-b border-[#25282B]/12">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="pb-6 border-b border-[#25282B]/12 mb-8">
            <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8C7046] m-0">
              PRESS KIT
            </p>
            <h2 className="font-display font-semibold text-3xl sm:text-4xl text-[#25282B] mt-1.5 mb-2">
              Photos, Logos &amp; Bio
            </h2>
            <p className="text-sm text-[#25282B]/75 max-w-[60ch] m-0">{config.pressKitNote}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="border border-[#25282B]/10 bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_6px_22px_rgba(37,40,43,0.05)]">
              <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8C7046] m-0 mb-2">
                Press Photos
              </p>
              <p className="text-sm text-[#25282B]/75 m-0 leading-relaxed">
                High-resolution portraits and club shots available on request via{' '}
                <a href={`mailto:${config.bookingEmail}`} className="underline underline-offset-4 text-[#25282B]">
                  {config.bookingEmail}
                </a>
                .
              </p>
            </div>
            <div className="border border-[#25282B]/10 bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_6px_22px_rgba(37,40,43,0.05)]">
              <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8C7046] m-0 mb-2">
                Logos &amp; Branding
              </p>
              <p className="text-sm text-[#25282B]/75 m-0 leading-relaxed">
                Transparent light &amp; dark artist wordmarks and label marks supplied for promoter
                flyers and press features.
              </p>
            </div>
            <div className="border border-[#25282B]/10 bg-[#FFFFFF] rounded-2xl p-6 flex flex-col justify-between gap-4 shadow-[0_6px_22px_rgba(37,40,43,0.05)]">
              <div>
                <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8C7046] m-0 mb-2">
                  STUDIO25 Press Kit
                </p>
                <p className="text-sm text-[#25282B]/75 m-0 leading-relaxed">
                  Access label bios, STUDIO25 wordmarks and artwork packs on our Work With Us page.
                </p>
              </div>
              <a
                href="/work-with-us#press-kit"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/work-with-us#press-kit');
                }}
                className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] text-[#25282B] hover:text-[#8C7046] underline underline-offset-4"
              >
                Open Press Kit →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 7. BOOKING DESK & INQUIRY FORM */}
      <section id="booking" className="py-16 sm:py-24 bg-[#E9E2D4] text-[#25282B] scroll-mt-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8C7046] m-0">
              BOOKING DESK
            </p>
            <h2 className="font-display font-semibold text-3xl sm:text-4xl leading-tight text-[#25282B] m-0">
              Book {artist.name}
            </h2>
            <p className="text-[15px] leading-relaxed text-[#25282B]/80 m-0">
              Available for club nights, beach clubs, hospitality residencies, festivals and
              curated brand events.
            </p>
            <div className="border border-[#25282B]/10 bg-[#FFFFFF] rounded-2xl p-6 space-y-2 shadow-[0_6px_22px_rgba(37,40,43,0.05)]">
              <span className="block font-mono-code text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#8C7046]">
                Bookings
              </span>
              <a
                href={`mailto:${config.bookingEmail}?subject=${encodeURIComponent(`Booking Inquiry — ${artist.name}`)}`}
                className="inline-flex items-center gap-1.5 font-display font-semibold text-xl text-[#25282B] hover:text-[#8C7046] break-all"
              >
                <span>{config.bookingEmail}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 border border-[#25282B]/10 bg-[#FFFFFF] rounded-2xl p-6 sm:p-8 shadow-[0_8px_28px_rgba(37,40,43,0.06)]">
            {submitted ? (
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-[#8C7046] font-mono-code text-xs font-semibold uppercase">
                  <Check className="w-4 h-4" />
                  <span>Booking request sent</span>
                </div>
                <p className="text-sm text-[#25282B]/80 m-0">
                  Thank you — your booking request has been sent to{' '}
                  <strong>{config.bookingEmail}</strong>. You can also open a copy in your email
                  app below.
                </p>
                <a
                  href={`mailto:${config.bookingEmail}?subject=${encodeURIComponent(
                    `Booking Request — ${artist.name} (${venueDate})`
                  )}&body=${encodeURIComponent(
                    `Artist: ${artist.name}\nFrom: ${name} (${email})\nVenue / Date: ${venueDate}\n\n${message}`
                  )}`}
                  className="inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 rounded-lg bg-[#25282B] text-[#F3F0E9] hover:bg-[#B69A70] hover:text-[#25282B] font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors"
                >
                  <span>Email Bookings ({config.bookingEmail})</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="book-name" className="block text-xs font-medium text-[#25282B] mb-1.5">
                      Name / Promoter *
                    </label>
                    <input
                      id="book-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name or venue"
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-[#25282B]/20 bg-[#F3F0E9]/40 text-sm text-[#25282B] focus:outline-none focus:border-[#B69A70] focus:ring-2 focus:ring-[#B69A70]/25"
                    />
                  </div>
                  <div>
                    <label htmlFor="book-email" className="block text-xs font-medium text-[#25282B] mb-1.5">
                      Email *
                    </label>
                    <input
                      id="book-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@venue.com"
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-[#25282B]/20 bg-[#F3F0E9]/40 text-sm text-[#25282B] focus:outline-none focus:border-[#B69A70] focus:ring-2 focus:ring-[#B69A70]/25"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="book-venue" className="block text-xs font-medium text-[#25282B] mb-1.5">
                    City, Venue &amp; Target Date *
                  </label>
                  <input
                    id="book-venue"
                    type="text"
                    value={venueDate}
                    onChange={(e) => setVenueDate(e.target.value)}
                    placeholder="Ibiza · Club / Beach Club · Date"
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-[#25282B]/20 bg-[#F3F0E9]/40 text-sm text-[#25282B] focus:outline-none focus:border-[#B69A70] focus:ring-2 focus:ring-[#B69A70]/25"
                  />
                </div>
                <div>
                  <label htmlFor="book-message" className="block text-xs font-medium text-[#25282B] mb-1.5">
                    Set Details &amp; Notes
                  </label>
                  <textarea
                    id="book-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Set length, event concept, lineup details..."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#25282B]/20 bg-[#F3F0E9]/40 text-sm text-[#25282B] focus:outline-none focus:border-[#B69A70] focus:ring-2 focus:ring-[#B69A70]/25"
                  />
                </div>
                {formError && (
                  <p role="alert" className="text-xs font-medium text-[#9B2C2C] m-0">
                    {formError}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 rounded-lg bg-[#25282B] hover:bg-[#B69A70] text-[#F3F0E9] hover:text-[#25282B] font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer disabled:opacity-60"
                >
                  <span>{submitting ? 'Sending…' : 'Send Booking Inquiry'}</span>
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

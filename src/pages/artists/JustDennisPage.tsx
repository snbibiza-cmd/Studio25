import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
  Pause,
  Play,
  X,
} from 'lucide-react';
import {
  DEAD_AS_DISKO_BEATPORT,
  DEAD_AS_DISKO_BEATSTATS,
  DEAD_AS_DISKO_TOP_10,
  JUST_DENNIS_BEATPORT,
  JUST_DENNIS_BOOKING_EMAIL,
  JUST_DENNIS_BOOKING_TIERS,
  JUST_DENNIS_CAREER_STATS,
  JUST_DENNIS_COMPILATIONS,
  JUST_DENNIS_FLYERS,
  JUST_DENNIS_FULL_BIO,
  JUST_DENNIS_INTRO_PARAGRAPHS,
  JUST_DENNIS_LIVE_SETS,
  JUST_DENNIS_MEDIA,
  JUST_DENNIS_PLATFORMS,
  JUST_DENNIS_PRESS_PHOTOS,
  JUST_DENNIS_SHORT_BIO,
  JUST_DENNIS_SOLO_RELEASES,
  JUST_DENNIS_SOUNDCLOUD,
  JUST_DENNIS_SPOTIFY,
  JUST_DENNIS_STUDIO25_SHOP,
  JUST_DENNIS_VENUES,
  JUST_DENNIS_VIDEOS,
  JUST_DENNIS_YOUTUBE,
  PressPhoto,
  STUDIO25_YOUTUBE,
} from '../../data/justDennisProfile';
import { PreviewState } from '../../lib/audioPreview';

interface JustDennisPageProps {
  onNavigate: (to: string) => void;
  preview: PreviewState;
  onTogglePlay: (id: string) => void;
}

const SOUND_FILTERS = ['All', 'Tech House', 'House', 'Melodic', 'Funky House', 'Dance / Pop', 'Remixes'];

export const JustDennisPage: React.FC<JustDennisPageProps> = ({
  onNavigate,
  preview,
  onTogglePlay,
}) => {
  // Inline audio preview for Just Dennis external Spotify/Apple snippets
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [inlineTrackId, setInlineTrackId] = useState<string | null>(null);
  const [inlinePlaying, setInlinePlaying] = useState(false);

  // Filters & interactive states
  const [soundFilter, setSoundFilter] = useState('All');
  const [videoFilter, setVideoFilter] = useState<'all' | 'originals' | 'remixes'>('all');
  const [activeSetEmbeds, setActiveSetEmbeds] = useState<Record<string, boolean>>({});
  const [activeVideoEmbed, setActiveVideoEmbed] = useState<string | null>(null);
  const [lightboxPhoto, setLightboxPhoto] = useState<PressPhoto | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Booking form state
  const [eventName, setEventName] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [cityVenue, setCityVenue] = useState('');
  const [budgetTier, setBudgetTier] = useState(JUST_DENNIS_BOOKING_TIERS[0]);
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [offerBrief, setOfferBrief] = useState<string | null>(null);

  const isGlobalSaharaPlaying = preview.currentId === 'sahara' && preview.playing;

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = '';
      }
    };
  }, []);

  useEffect(() => {
    if (!lightboxPhoto) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxPhoto(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxPhoto]);

  const stopInlineAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    setInlinePlaying(false);
    setInlineTrackId(null);
  };

  const toggleInlinePreview = (id: string, url?: string) => {
    if (!url) return;
    // Pause global preview if active so two tracks don't overlap
    if (preview.playing && preview.currentId) {
      onTogglePlay(preview.currentId);
    }

    if (inlineTrackId === id && audioRef.current) {
      if (inlinePlaying) {
        audioRef.current.pause();
        setInlinePlaying(false);
      } else {
        audioRef.current.play().catch(() => setInlinePlaying(false));
        setInlinePlaying(true);
      }
      return;
    }

    if (!audioRef.current) {
      audioRef.current = new Audio();
      audioRef.current.addEventListener('ended', () => {
        setInlinePlaying(false);
      });
      audioRef.current.addEventListener('error', () => {
        setInlinePlaying(false);
      });
    }
    audioRef.current.pause();
    audioRef.current.src = url;
    audioRef.current.load();
    setInlineTrackId(id);
    setInlinePlaying(true);
    audioRef.current.play().catch(() => setInlinePlaying(false));
  };

  const handleHeroPlay = () => {
    stopInlineAudio();
    onTogglePlay('sahara');
  };

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 2200);
    } catch {
      setCopiedKey(null);
    }
  };

  const filteredReleases = useMemo(() => {
    if (soundFilter === 'All') return JUST_DENNIS_SOLO_RELEASES;
    return JUST_DENNIS_SOLO_RELEASES.filter((r) => r.soundTags.includes(soundFilter));
  }, [soundFilter]);

  const filteredVideos = useMemo(() => {
    if (videoFilter === 'all') return JUST_DENNIS_VIDEOS;
    return JUST_DENNIS_VIDEOS.filter((v) => v.category === videoFilter);
  }, [videoFilter]);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (!eventName.trim()) {
      setFormError('Please enter an event name.');
      return;
    }
    if (!eventDate.trim()) {
      setFormError('Please enter a target date.');
      return;
    }
    if (!cityVenue.trim()) {
      setFormError('Please enter the city and venue.');
      return;
    }
    if (!message.trim()) {
      setFormError('Please share set details and message.');
      return;
    }
    const brief = [
      'BOOKING OFFER — JUST DENNIS',
      `Event: ${eventName.trim()}`,
      `Date: ${eventDate.trim()}`,
      `City / Venue: ${cityVenue.trim()}`,
      `Offer / Budget: ${budgetTier}`,
      '',
      'Details:',
      message.trim(),
    ].join('\n');
    setOfferBrief(brief);
  };

  const bookingMailto = offerBrief
    ? `mailto:${JUST_DENNIS_BOOKING_EMAIL}?subject=${encodeURIComponent(
        `Booking Offer — JUST DENNIS · ${eventName.trim()}`
      )}&body=${encodeURIComponent(offerBrief)}`
    : `mailto:${JUST_DENNIS_BOOKING_EMAIL}?subject=${encodeURIComponent('Booking Inquiry — JUST DENNIS')}`;

  return (
    <div className="bg-[#ffffff] text-[#060707]">
      {/* 1. HERO */}
      <section className="relative bg-[#063439] text-[#ffffff] border-b-2 border-[#060707] overflow-hidden">
        <div className="relative min-h-[520px] lg:min-h-[590px] flex items-end">
          <img
            src={JUST_DENNIS_MEDIA.heroStage}
            alt="JUST DENNIS performing live at Pioneer decks under club LED lighting"
            className="absolute inset-0 w-full h-full object-cover object-[60%_24%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#063439] via-[#063439]/65 to-[#060707]/35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#063439]/90 via-[#063439]/45 to-transparent"
          />

          <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pb-14">
            <a
              href="/music#artists"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/music#artists');
              }}
              className="inline-flex items-center gap-1.5 font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] underline underline-offset-4 text-[#ffffff] hover:text-[#e18767] mb-10"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Roster</span>
            </a>

            <div className="max-w-3xl space-y-4">
              <p className="font-mono-code text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[#e18767] m-0">
                INTERNATIONAL DJ &amp; MUSIC PRODUCER · BOOKINGS &amp; ARTIST PROFILE
              </p>

              <h1 className="font-display font-bold text-[clamp(3rem,6.5vw,5.4rem)] leading-[0.94] tracking-[-0.025em] text-[#ffffff] m-0">
                JUST DENNIS
              </h1>

              <p className="font-serif-disp font-semibold text-xl sm:text-2xl lg:text-[28px] leading-[1.26] text-[#ffffff] m-0 max-w-2xl">
                Bringing People Together Through Music, Creating Great Atmospheres and
                Unforgettable Moments.{' '}
                <span className="text-[#e18767]">MUSIC IS LIFE...</span>
              </p>

              <p className="text-sm sm:text-base text-[#ffffff]/90 leading-relaxed max-w-2xl m-0">
                Spanning Tech House, Melodic House, Funky House, Dance-Pop, and bespoke remixes —
                including <strong className="font-semibold text-[#ffffff]">Dead As Disko</strong>{' '}
                (&ldquo;Show Me Love&rdquo; feat. Robin S) and 12 years of Ibiza club culture.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-3">
                <button
                  type="button"
                  onClick={handleHeroPlay}
                  className="inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 bg-[#e18767] hover:bg-[#ffffff] text-[#060707] font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer"
                >
                  {isGlobalSaharaPlaying ? (
                    <>
                      <Pause className="w-4 h-4 fill-current" />
                      <span>Pause Sahara</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-current" />
                      <span>Play Sahara</span>
                    </>
                  )}
                </button>

                <a
                  href="#booking"
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-5 py-2.5 border-2 border-white/60 hover:bg-[#ffffff] hover:text-[#060707] text-[#ffffff] font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors"
                >
                  <span>Book Artist</span>
                </a>

                <a
                  href={JUST_DENNIS_SPOTIFY}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-5 py-2.5 border-2 border-white/35 hover:border-[#6394d0] hover:bg-[#6394d0] hover:text-[#060707] text-[#ffffff] font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors"
                >
                  <span>Spotify</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <a
                  href={JUST_DENNIS_BEATPORT}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-5 py-2.5 border-2 border-white/35 hover:border-[#e18767] hover:text-[#e18767] text-[#ffffff] font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors"
                >
                  <span>Beatport</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <a
                  href={JUST_DENNIS_STUDIO25_SHOP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-5 py-2.5 border-2 border-white/35 hover:border-[#ffffff] text-[#ffffff] font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors"
                >
                  <span>STUDIO25 Shop</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Career Stats Strip */}
        <div className="bg-[#060707] border-t-2 border-white/15">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {JUST_DENNIS_CAREER_STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className={idx > 0 ? 'lg:border-l lg:border-white/15 lg:pl-7' : ''}
              >
                <p className="font-display font-bold text-xl sm:text-2xl text-[#e18767] tabular-nums m-0 leading-tight">
                  {stat.value}
                </p>
                <p className="text-sm font-semibold text-[#ffffff] mt-1 mb-0">{stat.label}</p>
                <p className="text-xs text-[#ffffff]/75 mt-0.5 mb-0">{stat.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section Jump Bar */}
      <nav
        aria-label="Just Dennis profile sections"
        className="bg-[#f5f6f7] border-b-2 border-[#060707] overflow-x-auto"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-1">
          {[
            ['#intro', 'Introduction'],
            ['#live-sets', 'Live Sets'],
            ['#sound', 'Sound & Discography'],
            ['#videos', 'Videos'],
            ['#press-kit', 'Press Kit'],
            ['#booking', 'Book Artist'],
          ].map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] px-4 py-3.5 text-[#060707] hover:bg-[#063439] hover:text-[#ffffff] transition-colors whitespace-nowrap shrink-0"
            >
              {label}
            </a>
          ))}
        </div>
      </nav>

      {/* 2. INTRODUCTION */}
      <section id="intro" className="py-14 sm:py-20 border-b-2 border-[#060707] scroll-mt-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="md:col-span-4 lg:col-span-3">
            <div className="aspect-[4/5] max-w-[280px] mx-auto md:max-w-none border-2 border-[#060707] bg-[#063439] overflow-hidden">
              <img
                src={JUST_DENNIS_MEDIA.bioPortrait}
                alt="Portrait of JUST DENNIS"
                className="w-full h-full object-cover object-[50%_20%]"
              />
            </div>
          </div>

          <div className="md:col-span-8 lg:col-span-9 space-y-4">
            <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1c7e81] m-0">
              INTRODUCTION
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#060707] m-0 leading-tight">
              Hi, I&apos;m Dennis, better known as JUST DENNIS.
            </h2>
            <div className="space-y-3 text-[15.5px] leading-relaxed text-[#060707]/85 max-w-[66ch]">
              {JUST_DENNIS_INTRO_PARAGRAPHS.map((paragraph) => (
                <p key={paragraph.slice(0, 28)} className="m-0">
                  {paragraph}
                </p>
              ))}
            </div>
            <p className="pt-4 border-t border-[#060707]/15 font-display font-bold text-lg text-[#063439] m-0">
              Thanks for being part of the journey!
            </p>
          </div>
        </div>
      </section>

      {/* 3. 01. LIVE SETS & PROMO MIXES */}
      <section
        id="live-sets"
        className="py-14 sm:py-20 bg-[#6394d0]/15 border-b-2 border-[#060707] scroll-mt-16"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b-2 border-[#060707] mb-8">
            <div>
              <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1c7e81] m-0">
                01. LIVE SETS &amp; PROMO MIXES
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#060707] mt-1.5 mb-0">
                Featured Live Sets
              </h2>
            </div>
            <a
              href={JUST_DENNIS_SOUNDCLOUD}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 min-h-[42px] px-5 py-2 bg-[#060707] hover:bg-[#1c7e81] text-[#ffffff] font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors whitespace-nowrap"
            >
              <span>All Sets on SoundCloud</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {JUST_DENNIS_LIVE_SETS.map((set) => {
              const showEmbed = Boolean(activeSetEmbeds[set.id]);
              return (
                <article
                  key={set.id}
                  className="border-2 border-[#060707] bg-[#ffffff] flex flex-col justify-between overflow-hidden"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-[150px_1fr] gap-5 p-5 sm:p-6">
                    <div className="aspect-square border border-[#060707] bg-[#063439] overflow-hidden shrink-0">
                      <img
                        src={set.artworkUrl}
                        alt={set.title}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex flex-col justify-between gap-3">
                      <div>
                        <span className="inline-block font-mono-code text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#1c7e81]">
                          {set.tag}
                        </span>
                        <h3 className="font-display font-bold text-xl sm:text-2xl text-[#060707] mt-1 mb-1 leading-snug">
                          {set.title}
                        </h3>
                        <p className="text-xs text-[#063439] font-medium m-0 mb-2">
                          {set.subtitle}
                        </p>
                        <p className="text-sm text-[#060707]/80 leading-relaxed m-0">
                          {set.description}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <button
                          type="button"
                          onClick={() =>
                            setActiveSetEmbeds((prev) => ({ ...prev, [set.id]: !prev[set.id] }))
                          }
                          className="inline-flex items-center gap-1.5 min-h-[38px] px-4 py-2 bg-[#063439] hover:bg-[#e18767] text-[#ffffff] hover:text-[#060707] font-mono-code text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors cursor-pointer"
                        >
                          <Play className="w-3.5 h-3.5 fill-current" />
                          <span>{showEmbed ? 'Hide Player' : 'Play Live Set'}</span>
                        </button>
                        <a
                          href={set.soundcloudUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono-code text-[11px] font-semibold uppercase tracking-[0.1em] text-[#060707] hover:text-[#1c7e81] underline underline-offset-4"
                        >
                          <span>SoundCloud</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                  {showEmbed && (
                    <div className="border-t-2 border-[#060707] bg-[#060707]">
                      <iframe
                        title={set.title}
                        width="100%"
                        height="166"
                        scrolling="no"
                        frameBorder="no"
                        allow="autoplay"
                        src={`https://w.soundcloud.com/player/?url=${encodeURIComponent(
                          `https://api.soundcloud.com/tracks/${set.trackId}`
                        )}&color=%23e18767&auto_play=true&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false`}
                      />
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. 02. SOUND & DISCOGRAPHY */}
      <section id="sound" className="py-14 sm:py-20 border-b-2 border-[#060707] scroll-mt-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Solo Releases & Remixes */}
          <div>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b-2 border-[#060707] mb-7">
              <div>
                <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1c7e81] m-0">
                  02. SOUND &amp; DISCOGRAPHY
                </p>
                <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#060707] mt-1.5 mb-0">
                  Solo Releases &amp; Remixes
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                <a
                  href={JUST_DENNIS_BEATPORT}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 border-2 border-[#060707] bg-[#ffffff] hover:bg-[#063439] hover:text-[#ffffff] font-mono-code text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors whitespace-nowrap"
                >
                  <span>Beatport Catalogue</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={JUST_DENNIS_STUDIO25_SHOP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 bg-[#e18767] hover:bg-[#063439] text-[#060707] hover:text-[#ffffff] font-mono-code text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors whitespace-nowrap"
                >
                  <span>STUDIO25 Shop</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Sound tag filters */}
            <div className="flex flex-wrap border-2 border-[#060707] bg-[#ffffff] mb-7">
              {SOUND_FILTERS.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSoundFilter(tag)}
                  className={`font-mono-code text-[11px] font-semibold uppercase tracking-[0.08em] px-4 py-2.5 border-r border-b sm:border-b-0 last:border-r-0 border-[#060707]/20 transition-colors whitespace-nowrap cursor-pointer ${
                    soundFilter === tag
                      ? 'bg-[#063439] text-[#ffffff]'
                      : 'text-[#060707] hover:bg-[#e18767]'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {filteredReleases.map((rel) => {
                const isPlaying = inlineTrackId === rel.id && inlinePlaying;
                const thumb =
                  rel.artworkUrl ||
                  (rel.youtubeId ? `https://i.ytimg.com/vi/${rel.youtubeId}/hqdefault.jpg` : '');
                return (
                  <article
                    key={rel.id}
                    className={`border-2 flex flex-col justify-between transition-colors ${
                      isPlaying
                        ? 'border-[#e18767] bg-[#e18767]/12'
                        : 'border-[#060707] bg-[#ffffff] hover:border-[#1c7e81]'
                    }`}
                  >
                    <div>
                      <div className="relative aspect-square bg-[#060707] overflow-hidden border-b-2 border-[#060707]">
                        {thumb && (
                          <img
                            src={thumb}
                            alt={rel.title}
                            loading="lazy"
                            className="w-full h-full object-cover"
                          />
                        )}
                        {rel.previewUrl ? (
                          <button
                            type="button"
                            onClick={() => toggleInlinePreview(rel.id, rel.previewUrl)}
                            aria-label={`${isPlaying ? 'Pause' : 'Play'} preview of ${rel.title}`}
                            className={`absolute right-0 bottom-0 w-11 h-11 flex items-center justify-center border-t-2 border-l-2 border-[#060707] transition-colors cursor-pointer ${
                              isPlaying
                                ? 'bg-[#e18767] text-[#060707]'
                                : 'bg-[#060707] text-[#ffffff] hover:bg-[#e18767] hover:text-[#060707]'
                            }`}
                          >
                            {isPlaying ? (
                              <Pause className="w-4 h-4 fill-current" />
                            ) : (
                              <Play className="w-4 h-4 fill-current translate-x-[1px]" />
                            )}
                          </button>
                        ) : (
                          rel.youtubeId && (
                            <a
                              href={`https://www.youtube.com/watch?v=${rel.youtubeId}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Watch ${rel.title} on YouTube`}
                              className="absolute right-0 bottom-0 w-11 h-11 bg-[#060707] text-[#ffffff] hover:bg-[#e18767] hover:text-[#060707] border-t-2 border-l-2 border-[#060707] flex items-center justify-center transition-colors"
                            >
                              <Play className="w-4 h-4 fill-current translate-x-[1px]" />
                            </a>
                          )
                        )}
                      </div>
                      <div className="p-4">
                        <p className="font-mono-code text-[10.5px] uppercase tracking-[0.1em] text-[#1c7e81] m-0">
                          {rel.styleLabel}
                          {rel.releaseYear ? ` · ${rel.releaseYear}` : ''}
                        </p>
                        <h3 className="font-display font-bold text-lg text-[#060707] mt-1 mb-1 leading-snug">
                          {rel.title}
                        </h3>
                        <p className="text-xs text-[#060707]/75 m-0">{rel.credits}</p>
                      </div>
                    </div>

                    <div className="px-4 py-3 border-t border-[#060707]/15 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono-code font-semibold uppercase tracking-[0.06em]">
                      {rel.payhipUrl ? (
                        <a
                          href={rel.payhipUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#063439] hover:text-[#e18767]"
                        >
                          <Download className="w-3 h-3" />
                          <span>Download</span>
                        </a>
                      ) : rel.youtubeId && rel.source === 'youtube' ? (
                        <a
                          href={`https://www.youtube.com/watch?v=${rel.youtubeId}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#060707] hover:text-[#1c7e81]"
                        >
                          <span>YouTube</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      ) : (
                        <a
                          href={rel.spotifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#060707] hover:text-[#1c7e81]"
                        >
                          <span>Spotify</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      )}
                      <a
                        href={rel.beatportUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#1c7e81] hover:text-[#060707]"
                      >
                        <span>Beatport</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Dead As Disko · Beatport Top 10 */}
          <div className="border-2 border-[#060707] bg-[#063439] text-[#ffffff]">
            <div className="grid grid-cols-1 lg:grid-cols-12 border-b-2 border-[#060707]">
              <div className="lg:col-span-5 aspect-[16/9] lg:aspect-auto bg-[#060707] overflow-hidden border-b-2 lg:border-b-0 lg:border-r-2 border-[#060707]">
                <img
                  src={JUST_DENNIS_MEDIA.deadAsDiskoBanner}
                  alt="Dead As Disko banner"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center gap-4">
                <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.16em] text-[#e18767] m-0">
                  SIDE PROJECT · CO-CREATOR
                </p>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#ffffff] m-0">
                  Dead As Disko · Beatport Top 10
                </h3>
                <p className="text-sm sm:text-[15px] text-[#ffffff]/90 leading-relaxed max-w-[58ch] m-0">
                  The acclaimed disco &amp; funky house collaboration behind &ldquo;Show Me
                  Love&rdquo; featuring Robin S — exceeding 1.17M+ Spotify streams and peaking at
                  #1 on Beatport&apos;s Funky House chart.
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href={DEAD_AS_DISKO_BEATPORT}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 bg-[#e18767] hover:bg-[#ffffff] text-[#060707] font-mono-code text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors"
                  >
                    <span>Dead As Disko · Beatport</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={DEAD_AS_DISKO_BEATSTATS}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 border-2 border-white/40 hover:border-[#6394d0] text-[#ffffff] hover:text-[#6394d0] font-mono-code text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors"
                  >
                    <span>BeatStats Charts</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="/artists/dead-as-disko"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/artists/dead-as-disko');
                    }}
                    className="inline-flex items-center gap-1 font-mono-code text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6394d0] hover:text-[#ffffff] underline underline-offset-4 self-center"
                  >
                    <span>Full Profile →</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="divide-y divide-white/12">
              {DEAD_AS_DISKO_TOP_10.map((track) => {
                const isPlaying = inlineTrackId === track.id && inlinePlaying;
                return (
                  <div
                    key={track.id}
                    className={`flex flex-wrap sm:flex-nowrap items-center justify-between gap-4 px-4 sm:px-6 py-3.5 transition-colors ${
                      isPlaying ? 'bg-[#e18767]/20' : 'hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0 flex-1">
                      <span className="font-mono-code text-xs font-semibold text-[#e18767] w-6 shrink-0 tabular-nums">
                        {String(track.rank).padStart(2, '0')}
                      </span>
                      {track.artworkUrl && (
                        <img
                          src={track.artworkUrl}
                          alt={track.title}
                          loading="lazy"
                          className="w-10 h-10 object-cover border border-white/25 shrink-0"
                        />
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="font-display font-bold text-sm sm:text-base text-[#ffffff] m-0 truncate">
                          {track.title}
                        </p>
                        <p className="text-xs text-[#ffffff]/75 m-0 truncate">
                          {track.artists} · {track.label} · {track.genre}
                          {track.chartNote ? ` · ${track.chartNote}` : ''}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => toggleInlinePreview(track.id, track.previewUrl)}
                        aria-label={`${isPlaying ? 'Pause' : 'Play'} ${track.title}`}
                        className={`w-9 h-9 border flex items-center justify-center cursor-pointer transition-colors ${
                          isPlaying
                            ? 'bg-[#e18767] border-[#e18767] text-[#060707]'
                            : 'border-white/30 text-[#ffffff] hover:border-[#e18767] hover:text-[#e18767]'
                        }`}
                      >
                        {isPlaying ? (
                          <Pause className="w-3.5 h-3.5 fill-current" />
                        ) : (
                          <Play className="w-3.5 h-3.5 fill-current translate-x-[1px]" />
                        )}
                      </button>
                      <a
                        href={track.songUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono-code text-[11px] font-semibold uppercase text-[#6394d0] hover:text-[#ffffff] px-2 py-1"
                      >
                        Listen
                      </a>
                      <a
                        href={track.beatportUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hidden sm:inline-flex items-center gap-0.5 font-mono-code text-[11px] font-semibold uppercase text-[#e18767] hover:text-[#ffffff] px-2 py-1"
                      >
                        <span>Beatport</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Featured On Compilations */}
          <div>
            <div className="pb-4 border-b-2 border-[#060707] mb-6">
              <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1c7e81] m-0">
                CATALOGUE PLACEMENTS
              </p>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#060707] mt-1 mb-0">
                Featured On Compilations ({JUST_DENNIS_COMPILATIONS.length})
              </h3>
            </div>
            <div className="border-2 border-[#060707] divide-y divide-[#060707]/15 bg-[#ffffff]">
              {JUST_DENNIS_COMPILATIONS.map((comp, idx) => {
                const isPlaying = inlineTrackId === comp.id && inlinePlaying;
                return (
                  <div
                    key={comp.id}
                    className={`flex flex-wrap sm:flex-nowrap items-center justify-between gap-4 px-4 sm:px-5 py-3.5 ${
                      isPlaying ? 'bg-[#e18767]/15' : 'hover:bg-[#f5f6f7]'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0 flex-1">
                      <span className="font-mono-code text-xs font-semibold text-[#1c7e81] w-6 shrink-0 tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="font-display font-bold text-sm sm:text-base text-[#060707] m-0 truncate">
                          {comp.title}
                        </p>
                        <p className="text-xs text-[#060707]/75 m-0 truncate">
                          {comp.featuredTrack} · {comp.year}
                          {comp.label ? ` · ${comp.label}` : ''}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => toggleInlinePreview(comp.id, comp.previewUrl)}
                        aria-label={`${isPlaying ? 'Pause' : 'Play'} preview from ${comp.title}`}
                        className={`w-8 h-8 border-2 border-[#060707] flex items-center justify-center cursor-pointer ${
                          isPlaying
                            ? 'bg-[#060707] text-[#ffffff]'
                            : 'bg-[#ffffff] text-[#060707] hover:bg-[#060707] hover:text-[#ffffff]'
                        }`}
                      >
                        {isPlaying ? (
                          <Pause className="w-3.5 h-3.5 fill-current" />
                        ) : (
                          <Play className="w-3.5 h-3.5 fill-current translate-x-[1px]" />
                        )}
                      </button>
                      <a
                        href={comp.albumUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono-code text-[11px] font-semibold uppercase text-[#060707] hover:text-[#1c7e81] px-2 py-1"
                      >
                        <span>Open</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. 03. MUSIC VIDEO RELEASES & REMIXES */}
      <section
        id="videos"
        className="py-14 sm:py-20 bg-[#063439] text-[#ffffff] border-b-2 border-[#060707] scroll-mt-16"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b-2 border-white/20 mb-7">
            <div>
              <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.16em] text-[#e18767] m-0">
                03. MUSIC VIDEO RELEASES &amp; LIVE ENERGY
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#ffffff] mt-1.5 mb-0">
                Music Video Releases &amp; Remixes
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                href={JUST_DENNIS_YOUTUBE}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 bg-[#e18767] hover:bg-[#ffffff] text-[#060707] font-mono-code text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors whitespace-nowrap"
              >
                <span>@OfficialJustDennis</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={STUDIO25_YOUTUBE}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 border-2 border-white/40 hover:border-[#6394d0] text-[#ffffff] hover:text-[#6394d0] font-mono-code text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors whitespace-nowrap"
              >
                <span>@Studio25music</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-7">
            {(
              [
                ['all', `All Videos (${JUST_DENNIS_VIDEOS.length})`],
                [
                  'originals',
                  `Originals (${JUST_DENNIS_VIDEOS.filter((v) => v.category === 'originals').length})`,
                ],
                [
                  'remixes',
                  `Remixes & Mixes (${JUST_DENNIS_VIDEOS.filter((v) => v.category === 'remixes').length})`,
                ],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setVideoFilter(key)}
                className={`font-mono-code text-[11px] font-semibold uppercase tracking-[0.08em] px-4 py-2 border transition-colors cursor-pointer ${
                  videoFilter === key
                    ? 'bg-[#e18767] border-[#e18767] text-[#060707]'
                    : 'border-white/30 text-[#ffffff] hover:border-[#e18767]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredVideos.map((v) => {
              const isActive = activeVideoEmbed === v.id;
              return (
                <article
                  key={v.id}
                  className="bg-[#060707] border border-white/20 hover:border-[#e18767] flex flex-col overflow-hidden transition-colors"
                >
                  <div className="relative aspect-video bg-[#060707] overflow-hidden">
                    {isActive ? (
                      <iframe
                        title={v.title}
                        src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}?autoplay=1&rel=0`}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="w-full h-full border-0"
                      />
                    ) : (
                      <button
                        type="button"
                        onClick={() => setActiveVideoEmbed(v.id)}
                        aria-label={`Play ${v.title}`}
                        className="group relative w-full h-full block cursor-pointer"
                      >
                        <img
                          src={`https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg`}
                          alt={v.title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <span className="absolute inset-0 bg-[#060707]/30 group-hover:bg-[#060707]/15 flex items-center justify-center transition-colors">
                          <span className="w-12 h-12 bg-[#e18767] text-[#060707] flex items-center justify-center">
                            <Play className="w-5 h-5 fill-current translate-x-[1px]" />
                          </span>
                        </span>
                      </button>
                    )}
                  </div>
                  <div className="p-4 flex flex-col justify-between gap-2 flex-1">
                    <div>
                      <span className="font-mono-code text-[10.5px] uppercase tracking-[0.1em] text-[#6394d0]">
                        {v.genre}
                      </span>
                      <h3 className="font-display font-bold text-base text-[#ffffff] mt-1 mb-1 leading-snug">
                        {v.title}
                      </h3>
                      <p className="text-xs text-[#ffffff]/70 m-0">{v.credits}</p>
                    </div>
                    <a
                      href={`https://www.youtube.com/watch?v=${v.youtubeId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono-code text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#e18767] hover:text-[#ffffff] mt-1 w-fit"
                    >
                      <span>Watch on YouTube</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. ELECTRONIC PRESS KIT — BIOS, VENUES, PHOTOS & FLYERS */}
      <section id="press-kit" className="py-14 sm:py-20 border-b-2 border-[#060707] scroll-mt-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b-2 border-[#060707]">
            <div>
              <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1c7e81] m-0">
                ELECTRONIC PRESS KIT
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#060707] mt-1.5 mb-2">
                Press Bios &amp; Instant Assets
              </h2>
              <p className="text-sm text-[#060707]/80 max-w-[60ch] m-0">
                Everything club bookers, festival talent buyers, and press desks need — ready to
                copy in one click.
              </p>
            </div>
            <a
              href="/work-with-us#press-kit"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/work-with-us#press-kit');
              }}
              className="inline-flex items-center gap-1.5 font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] text-[#060707] hover:text-[#1c7e81] underline underline-offset-4 whitespace-nowrap"
            >
              <span>STUDIO25 Press Kit →</span>
            </a>
          </div>

          {/* Short Bio & Full Bio */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 border-2 border-[#060707] bg-[#f5f6f7] p-6 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1c7e81]">
                    Short Bio (50 Words · Flyers)
                  </span>
                  <button
                    type="button"
                    onClick={() => copyText('short-bio', JUST_DENNIS_SHORT_BIO)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#060707] bg-[#ffffff] hover:bg-[#063439] hover:text-[#ffffff] font-mono-code text-[10.5px] font-semibold uppercase tracking-[0.1em] transition-colors cursor-pointer"
                  >
                    {copiedKey === 'short-bio' ? (
                      <>
                        <Check className="w-3 h-3" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#060707]/90 m-0">
                  {JUST_DENNIS_SHORT_BIO}
                </p>
              </div>
              <div className="pt-3 border-t border-[#060707]/15">
                <p className="font-mono-code text-[10.5px] uppercase tracking-[0.12em] text-[#063439] m-0">
                  Projects: Dead As Disko · Brendan &amp; Dennis · Island Kings
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 border-2 border-[#060707] bg-[#ffffff] p-6">
              <div className="flex items-center justify-between gap-3 mb-3">
                <span className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1c7e81]">
                  Full Bio (180 Words · Press)
                </span>
                <button
                  type="button"
                  onClick={() => copyText('full-bio', JUST_DENNIS_FULL_BIO)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#060707] bg-[#ffffff] hover:bg-[#063439] hover:text-[#ffffff] font-mono-code text-[10.5px] font-semibold uppercase tracking-[0.1em] transition-colors cursor-pointer"
                >
                  {copiedKey === 'full-bio' ? (
                    <>
                      <Check className="w-3 h-3" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#060707]/90 m-0">
                {JUST_DENNIS_FULL_BIO}
              </p>
            </div>
          </div>

          {/* Notable Venues & Festivals */}
          <div>
            <div className="mb-5">
              <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1c7e81] m-0">
                NOTABLE VENUES &amp; FESTIVALS
              </p>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#060707] mt-1 mb-0">
                Selected Clubs, Beach Clubs &amp; Festivals
              </h3>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {JUST_DENNIS_VENUES.map((venue) => (
                <div
                  key={venue.name}
                  className="border-2 border-[#060707] bg-[#ffffff] p-4"
                >
                  <p className="font-display font-bold text-base text-[#060707] m-0">
                    {venue.name}
                  </p>
                  <p className="font-mono-code text-[10.5px] uppercase tracking-[0.08em] text-[#1c7e81] mt-1 mb-0">
                    {venue.location}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Approved Press Photos (8) */}
          <div>
            <div className="mb-5">
              <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1c7e81] m-0">
                PRESS PHOTOS
              </p>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#060707] mt-1 mb-0">
                Approved Stage, Booth &amp; Editorial Shots
              </h3>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {JUST_DENNIS_PRESS_PHOTOS.map((photo) => (
                <button
                  key={photo.filename}
                  type="button"
                  onClick={() => setLightboxPhoto(photo)}
                  className="group text-left border-2 border-[#060707] bg-[#060707] overflow-hidden cursor-pointer flex flex-col"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <img
                      src={photo.url}
                      alt={photo.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-[50%_20%] transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-3 bg-[#ffffff] text-[#060707] w-full flex-1">
                    <p className="font-display font-bold text-sm m-0 group-hover:text-[#1c7e81]">
                      {photo.title}
                    </p>
                    {photo.caption && (
                      <p className="text-xs text-[#060707]/70 mt-1 mb-0 line-clamp-2">
                        {photo.caption}
                      </p>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Archive Event Flyers (5) */}
          <div>
            <div className="mb-5">
              <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1c7e81] m-0">
                IBIZA ARCHIVE
              </p>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#060707] mt-1 mb-0">
                Selected Event Flyers
              </h3>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {JUST_DENNIS_FLYERS.map((flyer) => (
                <button
                  key={flyer.filename}
                  type="button"
                  onClick={() => setLightboxPhoto(flyer)}
                  className="group border-2 border-[#060707] bg-[#060707] overflow-hidden cursor-pointer text-left flex flex-col"
                >
                  <div className="aspect-[3/4] w-full overflow-hidden">
                    <img
                      src={flyer.url}
                      alt={flyer.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <span className="block p-2.5 bg-[#ffffff] font-mono-code text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[#060707] group-hover:text-[#1c7e81]">
                    {flyer.title}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. VERIFIED PLATFORMS & STORES */}
      <section className="py-12 sm:py-16 bg-[#f5f6f7] border-b-2 border-[#060707]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1c7e81] m-0">
              VERIFIED CHANNELS
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#060707] mt-1 mb-0">
              Verified Platforms &amp; Stores
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {JUST_DENNIS_PLATFORMS.map((platform) => (
              <a
                key={platform.name}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group border-2 border-[#060707] bg-[#ffffff] hover:bg-[#063439] hover:text-[#ffffff] p-4 flex items-center justify-between gap-3 transition-colors"
              >
                <div className="min-w-0">
                  <p className="font-display font-bold text-base m-0 truncate">{platform.name}</p>
                  <p className="text-xs text-[#060707]/70 group-hover:text-[#ffffff]/80 m-0 truncate">
                    {platform.note}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 shrink-0 text-[#1c7e81] group-hover:text-[#e18767]" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 8. BOOKING DESK & PROMOTER OFFER FORM */}
      <section id="booking" className="py-16 sm:py-24 bg-[#e18767] text-[#060707] scroll-mt-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.18em] text-[#060707] m-0">
              BOOKING DESK
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl leading-tight text-[#060707] m-0">
              Book JUST DENNIS
            </h2>
            <p className="text-[15px] leading-relaxed text-[#060707]/90 m-0">
              Available for club nights, beach clubs, hospitality residencies, festivals and
              remixes worldwide. Amsterdam · Ibiza · Worldwide travel.
            </p>

            <div className="border-2 border-[#060707] bg-[#ffffff] p-5 space-y-3">
              <span className="block font-mono-code text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#1c7e81]">
                Direct Bookings Email
              </span>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <a
                  href={bookingMailto}
                  className="inline-flex items-center gap-1.5 font-display font-bold text-lg sm:text-xl text-[#060707] hover:text-[#1c7e81] break-all"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  <span>{JUST_DENNIS_BOOKING_EMAIL}</span>
                </a>
                <button
                  type="button"
                  onClick={() => copyText('email', JUST_DENNIS_BOOKING_EMAIL)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 border border-[#060707] hover:bg-[#063439] hover:text-[#ffffff] font-mono-code text-[10.5px] font-semibold uppercase cursor-pointer"
                >
                  {copiedKey === 'email' ? (
                    <>
                      <Check className="w-3 h-3" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {[
                ['Instagram DM', 'https://www.instagram.com/justdennisibiza/'],
                ['Facebook', 'https://www.facebook.com/justdennisibiza'],
                ['X / Twitter', 'https://x.com/justdennisibiza'],
              ].map(([label, url]) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-2 border-[#060707] bg-[#ffffff] hover:bg-[#063439] hover:text-[#ffffff] px-3 py-2.5 text-center font-mono-code text-[10.5px] font-semibold uppercase tracking-[0.08em] transition-colors"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 border-2 border-[#060707] bg-[#ffffff] p-6 sm:p-8">
            {offerBrief ? (
              <div className="space-y-5">
                <div className="inline-flex items-center gap-2 text-[#1c7e81] font-mono-code text-xs font-semibold uppercase">
                  <Check className="w-4 h-4" />
                  <span>Promoter Offer Brief Ready</span>
                </div>
                <p className="text-sm text-[#060707]/85 m-0">
                  Your booking offer summary is structured below. Send it straight via email, copy
                  it, or reach out via Instagram DM.
                </p>
                <pre className="p-4 border-2 border-[#060707] bg-[#f5f6f7] text-xs sm:text-sm text-[#060707] whitespace-pre-wrap leading-relaxed font-mono-code m-0">
                  {offerBrief}
                </pre>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={bookingMailto}
                    className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 bg-[#060707] hover:bg-[#1c7e81] text-[#ffffff] font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em]"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Open in Email App</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => copyText('brief', offerBrief)}
                    className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 border-2 border-[#060707] bg-[#ffffff] hover:bg-[#e18767] text-[#060707] font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] cursor-pointer"
                  >
                    {copiedKey === 'brief' ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Copy Inquiry</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setOfferBrief(null)}
                    className="inline-flex items-center min-h-[44px] px-4 py-2 text-xs font-semibold text-[#063439] hover:text-[#060707] underline underline-offset-4 cursor-pointer"
                  >
                    New Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="space-y-4" noValidate>
                <div className="pb-3 border-b border-[#060707]/15">
                  <h3 className="font-display font-bold text-xl text-[#060707] m-0">
                    Promoter Booking Inquiry Form
                  </h3>
                  <p className="text-xs text-[#060707]/70 mt-1 mb-0">
                    Submit event parameters for availability, routing, and fee confirmation.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="jd-event-name"
                      className="block text-xs font-semibold text-[#060707] mb-1.5"
                    >
                      Event Name *
                    </label>
                    <input
                      id="jd-event-name"
                      type="text"
                      value={eventName}
                      onChange={(e) => setEventName(e.target.value)}
                      placeholder="Club Night / Festival Edition"
                      className="w-full min-h-[44px] px-3.5 py-2 border-2 border-[#060707]/25 bg-[#ffffff] text-sm text-[#060707] focus:outline-none focus:border-[#063439]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="jd-event-date"
                      className="block text-xs font-semibold text-[#060707] mb-1.5"
                    >
                      Date *
                    </label>
                    <input
                      id="jd-event-date"
                      type="text"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      placeholder="e.g. Saturday, 17 July 2027"
                      className="w-full min-h-[44px] px-3.5 py-2 border-2 border-[#060707]/25 bg-[#ffffff] text-sm text-[#060707] focus:outline-none focus:border-[#063439]"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="jd-city-venue"
                      className="block text-xs font-semibold text-[#060707] mb-1.5"
                    >
                      City / Venue *
                    </label>
                    <input
                      id="jd-city-venue"
                      type="text"
                      value={cityVenue}
                      onChange={(e) => setCityVenue(e.target.value)}
                      placeholder="e.g. Ibiza · Beach Club / Amsterdam"
                      className="w-full min-h-[44px] px-3.5 py-2 border-2 border-[#060707]/25 bg-[#ffffff] text-sm text-[#060707] focus:outline-none focus:border-[#063439]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="jd-budget"
                      className="block text-xs font-semibold text-[#060707] mb-1.5"
                    >
                      Offer / Budget
                    </label>
                    <select
                      id="jd-budget"
                      value={budgetTier}
                      onChange={(e) => setBudgetTier(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2 border-2 border-[#060707]/25 bg-[#ffffff] text-sm text-[#060707] focus:outline-none focus:border-[#063439]"
                    >
                      {JUST_DENNIS_BOOKING_TIERS.map((tier) => (
                        <option key={tier} value={tier}>
                          {tier}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="jd-message"
                    className="block text-xs font-semibold text-[#060707] mb-1.5"
                  >
                    Message *
                  </label>
                  <textarea
                    id="jd-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share set duration, stage capacity, lineup context, travel/hotel coverage, and promoter contact details..."
                    className="w-full px-3.5 py-2.5 border-2 border-[#060707]/25 bg-[#ffffff] text-sm text-[#060707] focus:outline-none focus:border-[#063439]"
                  />
                </div>
                {formError && (
                  <p role="alert" className="text-xs font-semibold text-[#9B2C2C] m-0">
                    {formError}
                  </p>
                )}
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 bg-[#060707] hover:bg-[#1c7e81] text-[#ffffff] font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer"
                >
                  <span>Prepare Booking Offer</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Press Photos & Flyers */}
      {lightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxPhoto.title}
          onClick={() => setLightboxPhoto(null)}
          className="fixed inset-0 z-50 bg-[#060707]/90 flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-[#060707] border-2 border-white/25 overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setLightboxPhoto(null)}
              aria-label="Close photo preview"
              className="absolute top-3 right-3 z-10 w-10 h-10 bg-[#060707] border border-white/40 text-[#ffffff] hover:bg-[#e18767] hover:text-[#060707] hover:border-[#e18767] flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="max-h-[76vh] flex items-center justify-center bg-[#060707]">
              <img
                src={lightboxPhoto.url}
                alt={lightboxPhoto.title}
                className="max-h-[76vh] w-auto object-contain"
              />
            </div>
            <div className="p-4 bg-[#ffffff] text-[#060707] flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-display font-bold text-base m-0">{lightboxPhoto.title}</p>
                {lightboxPhoto.caption && (
                  <p className="text-xs text-[#060707]/75 mt-0.5 m-0">{lightboxPhoto.caption}</p>
                )}
              </div>
              <a
                href={lightboxPhoto.url}
                download={lightboxPhoto.filename}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#063439] hover:bg-[#e18767] text-[#ffffff] hover:text-[#060707] font-mono-code text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

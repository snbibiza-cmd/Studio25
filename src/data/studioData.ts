import { ROSTER_SPOTIFY_TRACKS } from './artistsData';
import { CATALOG_EXPORT, CatalogExportEntry } from './catalogData';
import { VERIFIED_CATALOG_MEDIA } from './verifiedCatalogMedia';

export type LabelId = 'twnty5' | 'funky-gorilla' | 'relex' | 'peppermint' | 'b8' | 'spotify';

export interface ReleaseItem {
  id: string;
  cat?: string;
  title: string;
  artist: string;
  label: string;
  labelId?: LabelId;
  genre: string;
  date: string;
  year?: number;
  soon?: boolean;
  bpm: number;
  duration?: string;
  price: string;
  topRank?: number;
  preorder?: boolean;
  artwork?: string | null;
  fallbackArtwork?: string | null;
  colors?: [string, string];
  audioUrl?: string | null;
  beatport: string | null;
  storeUrl?: string | null;
  storeName?: string;
  spotify: string | null;
  apple: string | null;
  amazon?: string | null;
  note: string;
}

export interface PipelineItem {
  id: string;
  cat?: string;
  title: string;
  artist: string | null;
  label: string | null;
  date: string | null;
  artwork?: string | null;
  colors?: [string, string];
  status: 'coming' | 'tbc';
  note: string;
}

export interface LabelItem {
  id: Exclude<LabelId, 'spotify'>;
  name: string;
  mark: 'twnty5' | 'funky' | 'relex' | 'peppermint' | 'b8';
  url: string | null;
  beatportId?: string;
  focus: string;
  sound: string;
}

export interface ServiceDivision {
  id: string;
  num: string;
  title: string;
  tagline: string;
  description: string;
  bullets: string[];
  ctaLabel: string;
  ctaHref: string;
}

export interface CompanyDivision {
  id: string;
  num: string;
  title: string;
  summary: string;
}

export interface QuoteBreakdown {
  list: number;
  disc: number;
  pay: number;
  adv: number;
}

export type RoutePath =
  | '/'
  | '/music'
  | '/artists/just-dennis'
  | '/artists/dead-as-disko'
  | '/work-with-us'
  | '/about'
  | '/services'
  | '/labels'
  | '/releases'
  | '/production'
  | '/contact'
  | '/demos'
  | '/shop';

export const CONFIG = {
  showPendingNotices: true,
  emails: {
    general: 'soundsbystudio25@gmail.com' as string | null,
    demos: 'soundsbystudio25@gmail.com' as string | null,
    business: 'soundsbystudio25@gmail.com' as string | null,
  },
  payhip: {
    store: '',
    dashboardWarning:
      'The Payhip dashboard URL is private and must never be published. Use the public store link from your Payhip settings.',
  },
  beatportLabel: 'https://www.beatport.com/label/twnty5-records/25645',
  beatportFunkyGorilla: 'https://www.beatport.com/label/funky-gorilla-records/21116',
  beatportRelex: 'https://www.beatport.com/label/relex-music/19240',
  beatportPeppermint: 'https://www.beatport.com/label/peppermint-clubbing-records/31887',
  beatportB8: 'https://www.beatport.com/label/b8-records/19223',
  spotifyArtist: 'https://open.spotify.com/artist/4SWUFU2CVAxuLQ2vLAXUst?si=cxlarFYNS7KsL6oeHokTzQ',
  spotifyTrack: 'https://open.spotify.com/artist/4SWUFU2CVAxuLQ2vLAXUst?si=cxlarFYNS7KsL6oeHokTzQ',
  youtubeChannel: 'https://www.youtube.com/@Studio25music',
  instagram: 'https://instagram.com/studio25_music',
  tiktok: 'https://www.tiktok.com/@studio25music',
  facebook: 'https://www.facebook.com/Studio25Official',
  domain: '',
};

export const STUDIO_STORY = {
  eyebrow: 'Independent · International · Worldwide',
  headline: 'Everything Music. From Creation to Connection.',
  subheadline:
    'One creative partner. Everything music — production, labels, artist development, media and entertainment.',
  body: 'STUDIO25 brings together music production, record labels, artist development and creative services for artists and businesses worldwide. Established in 2008 — 145 releases and counting.',
};

export const COMPANY_DIVISIONS: CompanyDivision[] = [
  {
    id: 'artists',
    num: '01',
    title: 'Artists',
    summary: 'Artist development, production and releases.',
  },
  {
    id: 'business',
    num: '02',
    title: 'Business',
    summary: 'Labels, licensing and brand partnerships.',
  },
  {
    id: 'media',
    num: '03',
    title: 'Media',
    summary: 'Video, photo and campaign content.',
  },
  {
    id: 'events',
    num: '04',
    title: 'Events',
    summary: 'Live music, venues and community shows.',
  },
];

export const OFFER = {
  code: 'STUDIO25',
  rate: 0.30,
  cap: null as number | null,
  advance: 0.5,
  standardPackage: 499,
};

export function money(n: number): string {
  const hasCents = Math.abs(n % 1) > 0.0001;
  return (
    '\u20AC' +
    Number(n).toLocaleString('en-IE', {
      minimumFractionDigits: hasCents ? 2 : 0,
      maximumFractionDigits: hasCents ? 2 : 0,
    })
  );
}

export function quote(price: number): QuoteBreakdown {
  const p = Math.max(0, Math.round((Number(price) || 0) * 100) / 100);
  const disc = Math.round(p * OFFER.rate * 100) / 100;
  const pay = Math.round((p - disc) * 100) / 100;
  return {
    list: p,
    disc,
    pay,
    adv: Math.round(pay * 100 * OFFER.advance) / 100,
  };
}

export function normCode(v: string): string {
  return (v || '').trim().toUpperCase().replace(/\s+/g, '');
}

export const SERVICE_DIVISIONS: ServiceDivision[] = [
  {
    id: 'production',
    num: '01',
    title: 'Music Production',
    tagline: 'From an idea to a finished record.',
    description:
      'Professional music production tailored to your sound, identity and ambitions. Whether you have a complete demo or just an idea, we can help bring your music to life.',
    bullets: [
      'Full music production',
      'Ghost production',
      'Vocal editing and tuning',
      'Mixing and mastering',
      'Arrangement and sound design',
      'Track development and revisions',
    ],
    ctaLabel: 'Start Your Project',
    ctaHref: '/production',
  },
  {
    id: 'labels',
    num: '02',
    title: 'Record Labels',
    tagline: 'Independent labels. Worldwide reach.',
    description:
      'STUDIO25 operates a portfolio of independent record labels covering different styles of electronic music, providing a platform for selected artists and producers to release internationally.',
    bullets: [
      'Digital music distribution',
      'Release planning and management',
      'Artwork and visual identity',
      'Artist and release administration',
      'Royalty management',
      'Digital promotion',
    ],
    ctaLabel: 'Explore Our Labels',
    ctaHref: '/labels',
  },
  {
    id: 'artist-services',
    num: '03',
    title: 'Artist Services',
    tagline: 'Supporting artists beyond the music.',
    description:
      'Building a successful music career requires more than producing great tracks. We help artists develop their identity, prepare professional releases and manage the details behind their music.',
    bullets: [
      'Artist development',
      'Release strategy',
      'Cover artwork and graphic design',
      'Spotify Canvas and social media assets',
      'Digital distribution & release administration',
      'ISRC and EAN registration',
    ],
    ctaLabel: 'Work With Us',
    ctaHref: '/contact?type=Artist%20services',
  },
  {
    id: 'entertainment',
    num: '04',
    title: 'Entertainment',
    tagline: 'Music experiences. Creative connections.',
    description:
      'STUDIO25 Entertainment connects music, artists and venues — developing music concepts and entertainment opportunities for beach clubs, hotels, restaurants and hospitality businesses.',
    bullets: [
      'DJ bookings & artist collaborations',
      'Music programming & curated playlists',
      'Branded DJ mixes & bespoke production',
      'Sunset sessions & poolside experiences',
      'Hospitality & venue concepts',
    ],
    ctaLabel: 'Discover Entertainment',
    ctaHref: '/services#entertainment',
  },
];

export const PRODUCTION_PROCESS: [string, string, string][] = [
  [
    '01',
    'Send Your Demo',
    'Tell us about your project and share your music or initial ideas.',
  ],
  [
    '02',
    'Project Discussion',
    'We discuss your vision, requirements and the best approach for your production.',
  ],
  [
    '03',
    'Production',
    'We work on the track, including arrangement, sound design, vocal editing and mixing.',
  ],
  [
    '04',
    'Final Delivery',
    'Your finished production is prepared for release, with mastering and additional services as agreed.',
  ],
];

export const WHY_STUDIO_25: string[] = [
  'From Amsterdam, through Ibiza, to beyond.',
  'Complete Royal Class / STUDIO25 catalog across 5 independent imprints.',
  'Independent record label portfolio.',
  'Professional music production services.',
  'International digital distribution.',
  'Complete release and artist support.',
  'Creative and visual production capabilities.',
];

export function artworkSlug(title: string): string {
  return title
    .replace(/['’]/g, '')
    .replace(/[^a-zA-Z0-9]+/g, ' ')
    .trim()
    .split(/\s+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join('-');
}

export function studioArtworkPath(
  folder: 'TWNTY5' | 'FUNKY-GORILLA' | 'PEPPERMINT-CLUBBING' | 'B8-RECORDS' | 'RE-LEX',
  title: string
): string {
  return `/STUDIO25-ARTWORK/${folder}/${artworkSlug(title)}.jpg`;
}

function labelIdFromName(labelName: string): Exclude<LabelId, 'spotify'> {
  if (labelName === 'TWNTY5 Records') return 'twnty5';
  if (labelName === 'Funky Gorilla Records') return 'funky-gorilla';
  if (labelName === 'RE-LEX Records' || labelName === 'Relex Music') return 'relex';
  if (labelName === 'Peppermint Clubbing Records') return 'peppermint';
  return 'b8';
}

function folderFromLabelId(
  id: Exclude<LabelId, 'spotify'>
): 'TWNTY5' | 'FUNKY-GORILLA' | 'PEPPERMINT-CLUBBING' | 'B8-RECORDS' | 'RE-LEX' {
  if (id === 'twnty5') return 'TWNTY5';
  if (id === 'funky-gorilla') return 'FUNKY-GORILLA';
  if (id === 'peppermint') return 'PEPPERMINT-CLUBBING';
  if (id === 'relex') return 'RE-LEX';
  return 'B8-RECORDS';
}

type EnrichmentOverride = Partial<ReleaseItem>;

const CATALOG_ENRICHMENTS: Record<string, EnrichmentOverride> = {
  TWNTY015: {
    id: 'not-waiting',
    bpm: 125,
    note: 'Upcoming 2027 single from Chris Peter’s on TWNTY5 Records.',
  },
  TWNTY014: {
    id: 'invisible',
    date: '2027-01-04',
    bpm: 128,
    note: 'Scheduled for release on 4 January 2027 by Brendan Kinsella & Just Dennis.',
  },
  TWNTY013: {
    id: 'new-beginnings',
    date: '2026-12-09',
    bpm: 134,
    price: '€2.50+',
    topRank: 4,
    beatport: null,
    storeUrl: 'https://payhip.com/b/VoyMv',
    storeName: 'Download',
    note: 'Available now as a direct WAV + MP3 download in the STUDIO25 Music Store.',
  },
  TWNTY012: {
    id: 'waiting-for-you',
    date: '2026-12-05',
    bpm: 128,
    duration: '4:30',
    price: '€2.50+',
    topRank: 3,
    audioUrl: 'https://p.scdn.co/mp3-preview/006339dda8e3ebcc30c9deccca8b1c3f71b0df17',
    beatport: null,
    storeUrl: 'https://payhip.com/b/GxqBm',
    storeName: 'Download',
    spotify: 'https://open.spotify.com/track/0AMWHh7eXKnJYRGKRIhUxg',
    note: 'A heartfelt, emotionally driven single about the raw anticipation and longing of holding on to someone who means everything.',
  },
  TWNTY011: {
    id: 'regenerate',
    date: '2026-11-28',
    bpm: 130,
    duration: '3:30',
    price: '€2.50+',
    topRank: 5,
    audioUrl: 'https://p.scdn.co/mp3-preview/6ca12eb708abf12f6415343fcb02566b3f004680',
    beatport: null,
    storeUrl: 'https://payhip.com/b/B7epH',
    storeName: 'Download',
    spotify: 'https://open.spotify.com/track/77AM8nmiNQn5FGRgYynP4a',
    note: 'Two-track release including the Radio Edit & Extended Club Mix. 130 BPM, Eb minor.',
  },
  TWNTY010: {
    id: 'christmas',
    date: '2026-11-25',
    bpm: 102,
    duration: '3:01',
    price: '€2.50+',
    audioUrl: 'https://p.scdn.co/mp3-preview/f9fad34242d9d4d1f9d45d65e697a29798f15cc8',
    beatport: null,
    storeUrl: 'https://payhip.com/b/lCPK8',
    storeName: 'Download',
    spotify: 'https://open.spotify.com/track/06DG2gm5X1eNJsOtcKrdXi',
    note: 'Seasonal single — artwork, master and promotional assets delivered in-house.',
  },
  TWNTY009: {
    id: 'sunset-groove',
    date: '2026-10-23',
    bpm: 125,
    duration: '5:59',
    price: '€2.50+',
    topRank: 10,
    audioUrl: 'https://p.scdn.co/mp3-preview/36851687db19020bbafdff46d6aa466c527bfaa2',
    beatport: null,
    storeUrl: 'https://payhip.com/b/Y6ElG',
    storeName: 'Download',
    spotify: 'https://open.spotify.com/track/1nX2bPfdTDsRwoEd4ffGSW',
    note: '125 BPM Afro House single from the TWNTY5 catalogue — available in the STUDIO25 Music Store.',
  },
  TWNTY008: {
    id: 'island-hope',
    date: '2026-10-14',
    bpm: 123,
    price: '$1.69',
    topRank: 6,
    note: '123 BPM single from ST\u2630VE LOWE.',
  },
  TWNTY007: {
    id: 'carousel',
    date: '2026-10-09',
    bpm: 124,
    duration: '3:29',
    price: '€2.50+',
    topRank: 1,
    audioUrl: 'https://p.scdn.co/mp3-preview/523eff61ed88fd84040820fa67014849b70eee37',
    beatport: null,
    storeUrl: 'https://payhip.com/b/XCs5I',
    storeName: 'Download',
    spotify: 'https://open.spotify.com/track/0MXZEHtgFC8c3vo3IXhqwi',
    note: 'Number 1 in the TWNTY5 Records top ten tracks — available in the STUDIO25 Music Store.',
  },
  TWNTY006: {
    id: 'unwind',
    date: '2026-09-26',
    bpm: 128,
    duration: '2:43',
    price: '€2.50+',
    audioUrl: 'https://p.scdn.co/mp3-preview/ca6b25db3e5e7a8dc7b92b4a712bbde9221c42dd',
    beatport: null,
    storeUrl: 'https://payhip.com/b/NmV2M',
    storeName: 'Download',
    spotify: 'https://open.spotify.com/track/2vipINg9ck7FQbdqN1VxhA',
    note: '128 BPM single from Island Kings — available in the STUDIO25 Music Store.',
  },
  TWNTY004: {
    id: 'slowly-remix',
    date: '2026-09-17',
    bpm: 140,
    duration: '4:25',
    price: '€2.50+',
    audioUrl: 'https://p.scdn.co/mp3-preview/c414c04d33267cd2016e62eb6d27d15a13bd4bac',
    beatport: null,
    storeUrl: 'https://payhip.com/b/IMV30',
    storeName: 'Download',
    spotify: 'https://open.spotify.com/track/2nr567SIdnJzFhU88vrJmP',
    note: 'Companion SLOWLY release including the James Blu nu-disco remix — available in the STUDIO25 Music Store.',
  },
  TWNTY003: {
    id: 'slowly',
    date: '2026-09-17',
    bpm: 140,
    duration: '4:13',
    price: '$1.49',
    topRank: 8,
    audioUrl: 'https://p.scdn.co/mp3-preview/ff710bf43a233a0e9276f33e89e582e9ea20b648',
    spotify: 'https://open.spotify.com/track/0zmbrJLIwjU4wBYHYmPnBw',
    note: '140 BPM. Released alongside the James Blu nu-disco edition the same week.',
  },
  TWNTY002: {
    id: 'that-summer-feeling',
    date: '2026-09-12',
    bpm: 120,
    duration: '3:50',
    price: '€2.50+',
    topRank: 2,
    audioUrl: 'https://p.scdn.co/mp3-preview/65283012a00f5264b41cfdb5e1f7d7c9a8384b4e',
    beatport: null,
    storeUrl: 'https://payhip.com/b/TpIGn',
    storeName: 'Download',
    spotify: 'https://open.spotify.com/track/4MjgPymIYZwGce1hF3HJ1s',
    note: '120 BPM Original Mix — available in the STUDIO25 Music Store.',
  },
  FUNK001: {
    id: 'fg-i-need-your-love',
    bpm: 124,
    duration: '3:23',
    price: '€2.50+',
    audioUrl: 'https://p.scdn.co/mp3-preview/fa0479b6b9b2a1a60922da9dc60618326a98ee3a',
    beatport: null,
    storeUrl: 'https://payhip.com/b/ep05K',
    storeName: 'Download',
    spotify: 'https://open.spotify.com/track/3hVcAQbx716H7eYotSI8Cn',
    note: 'Funky Gorilla Records release — WAV + MP3 download available in the STUDIO25 Music Store.',
  },
  PCR00001D: {
    id: 'pc-love-me-right',
    bpm: 126,
    storeUrl: 'https://volumo.com/album/5052653595018-love-me-right',
    storeName: 'Volumo',
    note: 'Peppermint Clubbing Records release (PCR00001D).',
  },
  PCR00002D: {
    id: 'pc-show-your-love',
    bpm: 125,
    storeUrl: 'https://volumo.com/album/5052653595032-show-your-love',
    storeName: 'Volumo',
    note: 'Peppermint Clubbing Records release (PCR00002D).',
  },
  PCR00005D: {
    id: 'pc-how-long',
    bpm: 126,
    storeUrl: 'https://volumo.com/album/5052653736893-how-long',
    storeName: 'Volumo',
    note: 'Peppermint Clubbing Records release (PCR00005D).',
  },
  PCR000010D: {
    id: 'pc-lets-go-party',
    bpm: 128,
    storeUrl: 'https://volumo.com/album/5052653789080-lets-go-party',
    storeName: 'Volumo',
    note: 'Peppermint Clubbing Records release (PCR000010D).',
  },
  RCR2101: {
    id: 'northern-lights',
    date: '2021-03-14',
    bpm: 135,
    price: '$1.49',
    note: 'Trance catalogue release — 135 BPM.',
  },
  ROYAL20202: {
    id: 'spectrum',
    date: '2020-05-13',
    bpm: 128,
    price: '$1.49',
    note: 'From the Royal Class / TWNTY5 catalogue — 128 BPM.',
  },
  RCRLE006D: {
    id: 'first-ray-sunlight',
    date: '2010-04-19',
    bpm: 128,
    price: '$1.49',
    note: 'Early TWNTY5 catalogue release by DJ Lexa.',
  },
  RCRAD001D: {
    id: 'assignable-buttons',
    date: '2009-08-22',
    bpm: 130,
    price: '$1.49',
    note: 'The earliest 2009 release in the TWNTY5 Records catalogue.',
  },
};

function defaultBpmForGenre(genre: string, idx: number): number {
  const g = genre.toLowerCase();
  if (g.includes('chill')) return 104;
  if (g.includes('pop') && !g.includes('dance')) return 112;
  if (g.includes('funk')) return 122 + (idx % 4);
  if (g.includes('trance')) return 134 + (idx % 4);
  if (g.includes('hard dance')) return 142;
  if (g.includes('techno')) return 130 + (idx % 4);
  return 124 + (idx % 5);
}

function labelBeatportUrl(id: Exclude<LabelId, 'spotify'>): string {
  if (id === 'twnty5') return CONFIG.beatportLabel;
  if (id === 'funky-gorilla') return CONFIG.beatportFunkyGorilla;
  if (id === 'relex') return CONFIG.beatportRelex;
  if (id === 'peppermint') return CONFIG.beatportPeppermint;
  return CONFIG.beatportB8;
}

function mapCatalogEntry(entry: CatalogExportEntry, idx: number): ReleaseItem {
  const lId = labelIdFromName(entry.label);
  const ov = CATALOG_ENRICHMENTS[entry.cat] || {};
  const verified = VERIFIED_CATALOG_MEDIA[entry.cat] || {};
  const baseId = `${lId}-${entry.cat.toLowerCase()}`;
  const spotify = (ov.spotify !== undefined ? ov.spotify : verified.spotify || entry.L.spotify) || null;
  const apple = (ov.apple !== undefined ? ov.apple : verified.apple || entry.L.apple) || null;
  const beatport =
    (ov.beatport !== undefined ? ov.beatport : entry.L.beatport) || labelBeatportUrl(lId);
  const amazon = (ov.amazon !== undefined ? ov.amazon : entry.L.amazon) || null;
  const keepLocalArt = entry.cat === 'TWNTY010' || entry.cat === 'TWNTY011';
  const artwork = keepLocalArt
    ? entry.art || studioArtworkPath(folderFromLabelId(lId), entry.title)
    : verified.artwork || entry.art || studioArtworkPath(folderFromLabelId(lId), entry.title);

  return {
    id: ov.id || baseId,
    cat: entry.cat,
    title: entry.title,
    artist: entry.artist,
    label: entry.label,
    labelId: lId,
    genre: entry.genre,
    date: ov.date || '',
    year: entry.year,
    soon: entry.soon,
    bpm: ov.bpm || defaultBpmForGenre(entry.genre, idx),
    duration: ov.duration,
    price: ov.price || '',
    topRank: ov.topRank,
    preorder: ov.preorder,
    artwork,
    fallbackArtwork: entry.art || studioArtworkPath(folderFromLabelId(lId), entry.title),
    colors: entry.c,
    audioUrl: ov.audioUrl || verified.audioUrl || null,
    beatport,
    storeUrl: ov.storeUrl || beatport,
    storeName: ov.storeName || 'Beatport',
    spotify,
    apple,
    amazon,
    note:
      ov.note ||
      `${entry.label} · ${entry.cat} (${entry.soon ? 'Coming soon' : entry.year})`,
  };
}

const CATALOG_MAPPED: ReleaseItem[] = CATALOG_EXPORT.map(mapCatalogEntry);

const EXTRA_TWNTY5_RELEASES: ReleaseItem[] = [
  {
    id: 'sahara',
    cat: 'TWNTY005',
    title: 'Sahara',
    artist: 'Just Dennis',
    label: 'TWNTY5 Records',
    labelId: 'twnty5',
    genre: 'Afro House',
    date: '2026-09-30',
    year: 2026,
    soon: false,
    bpm: 127,
    duration: '4:26',
    price: '$1.49',
    topRank: 7,
    artwork: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e025901e850e7bdbbe1b5b6f12a',
    colors: ['#f5a623', '#f26b3a'],
    audioUrl: 'https://p.scdn.co/mp3-preview/702862482fc8347e67e29da38eeb0b7fd11f807f',
    beatport: CONFIG.beatportLabel,
    storeUrl: 'https://open.spotify.com/track/1h2sdbX3O6XtsmoFDSzKIW',
    storeName: 'Spotify',
    spotify: 'https://open.spotify.com/track/1h2sdbX3O6XtsmoFDSzKIW',
    apple: null,
    amazon: null,
    note: '127 BPM single — out now on Beatport and Spotify.',
  },
  {
    id: 'super-heroes',
    cat: 'TWNTY001',
    title: 'Super Heroes',
    artist: 'Just Dennis',
    label: 'TWNTY5 Records',
    labelId: 'twnty5',
    genre: 'Dance / Pop',
    date: '2026-09-10',
    year: 2026,
    soon: false,
    bpm: 84,
    duration: '2:40',
    price: '$1.49',
    topRank: 9,
    artwork: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e0221b78bed30abcfe46c8492fa',
    colors: ['#1b7f8c', '#1d2430'],
    audioUrl: 'https://p.scdn.co/mp3-preview/568474b7e44b6dd88938aab41ea6f4e29250d5c2',
    beatport: null,
    storeUrl: 'https://open.spotify.com/track/6VO9j9tXgXOSyxqTGu7h8q',
    storeName: 'Spotify',
    spotify: 'https://open.spotify.com/track/6VO9j9tXgXOSyxqTGu7h8q',
    apple: null,
    amazon: null,
    note: '84 BPM. Streaming now on Spotify.',
  },
];

function insertExtrasIntoTwnty5(list: ReleaseItem[]): ReleaseItem[] {
  const combined = [...list, ...EXTRA_TWNTY5_RELEASES];
  return combined.sort((a, b) => {
    const aUpcoming = a.soon ? 1 : 0;
    const bUpcoming = b.soon ? 1 : 0;
    if (aUpcoming !== bUpcoming) return bUpcoming - aUpcoming;
    const aTime = a.date ? Date.parse(a.date) : 0;
    const bTime = b.date ? Date.parse(b.date) : 0;
    if (aTime !== bTime) return bTime - aTime;
    return (b.year || 0) - (a.year || 0);
  });
}

export const RELEASES: ReleaseItem[] = insertExtrasIntoTwnty5(
  CATALOG_MAPPED.filter((r) => r.labelId === 'twnty5')
);

export const FUNKY_GORILLA_RELEASES: ReleaseItem[] = CATALOG_MAPPED.filter(
  (r) => r.labelId === 'funky-gorilla'
);

export const RELEX_RELEASES: ReleaseItem[] = CATALOG_MAPPED.filter((r) => r.labelId === 'relex');

export const PEPPERMINT_RELEASES: ReleaseItem[] = CATALOG_MAPPED.filter(
  (r) => r.labelId === 'peppermint'
);

export const B8_RELEASES: ReleaseItem[] = CATALOG_MAPPED.filter((r) => r.labelId === 'b8');

export const JUST_DENNIS_SPOTIFY_TRACKS: ReleaseItem[] = [
  {
    id: 'sp-mr-raider',
    title: 'Mr Raider',
    artist: 'Just Dennis',
    label: 'Just Dennis · Spotify',
    labelId: 'spotify',
    genre: 'Electronic / House',
    date: '',
    bpm: 128,
    duration: '6:45',
    price: '',
    artwork: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02db538d21d872e32c4de29b6b',
    audioUrl: 'https://p.scdn.co/mp3-preview/393f78d825ea0fd42f69187b382fcd3e47f24364',
    beatport: null,
    storeUrl: 'https://open.spotify.com/track/38WJfHBXeEnfrZex2uycTp',
    storeName: 'Spotify',
    spotify: 'https://open.spotify.com/track/38WJfHBXeEnfrZex2uycTp',
    apple: null,
    note: 'Official Spotify artist track — 6:45.',
  },
  {
    id: 'sp-from-madrigal-with-love',
    title: 'From Madrigal With Love - Original Mix',
    artist: 'Just Dennis',
    label: 'Just Dennis · Spotify',
    labelId: 'spotify',
    genre: 'Electronic / House',
    date: '',
    bpm: 126,
    duration: '5:11',
    price: '',
    artwork: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e0283fea08c82a401b774ce4ae2',
    audioUrl: 'https://p.scdn.co/mp3-preview/d90d0650ff41545f409499fe0d1a68b9566f01d0',
    beatport: null,
    storeUrl: 'https://open.spotify.com/track/3UzThlQUjjG39eVt0q0DKI',
    storeName: 'Spotify',
    spotify: 'https://open.spotify.com/track/3UzThlQUjjG39eVt0q0DKI',
    apple: null,
    note: 'Original Mix on Spotify — 5:11.',
  },
  {
    id: 'sp-regenerate-radio-edit',
    title: 'Regenerate - Radio Edit',
    artist: 'Brendan Kinsella, Just Dennis',
    label: 'Just Dennis · Spotify',
    labelId: 'spotify',
    genre: 'Dance / Pop',
    date: '',
    bpm: 130,
    duration: '3:30',
    price: '€2.50+',
    artwork: 'art/TWNTY011.jpg',
    fallbackArtwork: studioArtworkPath('TWNTY5', 'Regenerate'),
    audioUrl: 'https://p.scdn.co/mp3-preview/6ca12eb708abf12f6415343fcb02566b3f004680',
    beatport: null,
    storeUrl: 'https://payhip.com/b/B7epH',
    storeName: 'Download',
    spotify: 'https://open.spotify.com/track/77AM8nmiNQn5FGRgYynP4a',
    apple: null,
    note: 'Radio Edit streaming on Spotify — 3:30.',
  },
  {
    id: 'sp-regenerate-extended-club-mix',
    title: 'Regenerate - Extended Club Mix',
    artist: 'Brendan Kinsella, Just Dennis',
    label: 'Just Dennis · Spotify',
    labelId: 'spotify',
    genre: 'Dance / Pop',
    date: '',
    bpm: 130,
    duration: '5:59',
    price: '€2.50+',
    artwork: 'art/TWNTY011.jpg',
    fallbackArtwork: studioArtworkPath('TWNTY5', 'Regenerate'),
    audioUrl: 'https://p.scdn.co/mp3-preview/2dd0c79448e22a0d452123c3949b03d5ab01e1a9',
    beatport: null,
    storeUrl: 'https://payhip.com/b/B7epH',
    storeName: 'Download',
    spotify: 'https://open.spotify.com/track/2fXSiuKzbn0ErkAPZtlnal',
    apple: null,
    note: 'Extended Club Mix streaming on Spotify — 5:59.',
  },
  {
    id: 'sp-sahara',
    title: 'Sahara',
    artist: 'Just Dennis',
    label: 'Just Dennis · Spotify',
    labelId: 'spotify',
    genre: 'Afro House',
    date: '',
    bpm: 127,
    duration: '4:26',
    price: '',
    artwork: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e025901e850e7bdbbe1b5b6f12a',
    audioUrl: 'https://p.scdn.co/mp3-preview/702862482fc8347e67e29da38eeb0b7fd11f807f',
    beatport: null,
    storeUrl: 'https://open.spotify.com/track/1h2sdbX3O6XtsmoFDSzKIW',
    storeName: 'Spotify',
    spotify: 'https://open.spotify.com/track/1h2sdbX3O6XtsmoFDSzKIW',
    apple: null,
    note: 'Streaming on Spotify — 4:26.',
  },
  {
    id: 'sp-super-heroes',
    title: 'Super Heroes',
    artist: 'Just Dennis',
    label: 'Just Dennis · Spotify',
    labelId: 'spotify',
    genre: 'Dance / Pop',
    date: '',
    bpm: 84,
    duration: '2:40',
    price: '',
    artwork: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e0221b78bed30abcfe46c8492fa',
    audioUrl: 'https://p.scdn.co/mp3-preview/568474b7e44b6dd88938aab41ea6f4e29250d5c2',
    beatport: null,
    storeUrl: 'https://open.spotify.com/track/6VO9j9tXgXOSyxqTGu7h8q',
    storeName: 'Spotify',
    spotify: 'https://open.spotify.com/track/6VO9j9tXgXOSyxqTGu7h8q',
    apple: null,
    note: 'Streaming on Spotify — 2:40.',
  },
  {
    id: 'sp-resurrection',
    title: 'Resurrection',
    artist: 'Just Dennis',
    label: 'Just Dennis · Spotify',
    labelId: 'spotify',
    genre: 'Electronic / House',
    date: '',
    bpm: 128,
    duration: '3:41',
    price: '',
    artwork: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e021f2e223112be6639c19fccf8',
    audioUrl: 'https://p.scdn.co/mp3-preview/b5d43cce59659809a6c46e39cb155529ffef13fc',
    beatport: null,
    storeUrl: 'https://open.spotify.com/track/2m6F34uMcNiTL02JPwSJJt',
    storeName: 'Spotify',
    spotify: 'https://open.spotify.com/track/2m6F34uMcNiTL02JPwSJJt',
    apple: null,
    note: 'Official Spotify artist track — 3:41.',
  },
  {
    id: 'sp-do-it-now',
    title: 'Do It Now - Original Mix',
    artist: 'Just Dennis',
    label: 'Just Dennis · Spotify',
    labelId: 'spotify',
    genre: 'Electronic / House',
    date: '',
    bpm: 128,
    duration: '5:01',
    price: '',
    artwork: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02e702545857f093409b356197',
    audioUrl: 'https://p.scdn.co/mp3-preview/4dd3b4e445d4d2b3e4111cf55a281c771587739e',
    beatport: null,
    storeUrl: 'https://open.spotify.com/track/3TNUBB4usfxqdwpSAvdSaQ',
    storeName: 'Spotify',
    spotify: 'https://open.spotify.com/track/3TNUBB4usfxqdwpSAvdSaQ',
    apple: null,
    note: 'Original Mix on Spotify — 5:01.',
  },
  {
    id: 'sp-waiting-for-you-dubstep-edit',
    title: 'Waiting for you - Dubstep Edit',
    artist: 'Brendan Kinsella, Just Dennis',
    label: 'Just Dennis · Spotify',
    labelId: 'spotify',
    genre: 'Electronic / Dubstep',
    date: '',
    bpm: 140,
    duration: '4:06',
    price: '€2.50+',
    artwork: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e023b22e322fea1bbb7e004876c',
    audioUrl: 'https://p.scdn.co/mp3-preview/78315cb33be3f720d7d4b81cf815b813f150261d',
    beatport: null,
    storeUrl: 'https://payhip.com/b/HAamD',
    storeName: 'Download',
    spotify: 'https://open.spotify.com/track/5oR4uhPeeIupQ6eOHCzFXk',
    apple: null,
    note: 'Dubstep Edit — WAV + MP3 download available in the STUDIO25 Music Store.',
  },
  {
    id: 'sp-waiting-for-you',
    title: 'Waiting for you',
    artist: 'Brendan Kinsella, Just Dennis',
    label: 'Just Dennis · Spotify',
    labelId: 'spotify',
    genre: 'Dance / Pop',
    date: '',
    bpm: 128,
    duration: '4:30',
    price: '€2.50+',
    artwork: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e023b22e322fea1bbb7e004876c',
    audioUrl: 'https://p.scdn.co/mp3-preview/006339dda8e3ebcc30c9deccca8b1c3f71b0df17',
    beatport: null,
    storeUrl: 'https://payhip.com/b/GxqBm',
    storeName: 'Download',
    spotify: 'https://open.spotify.com/track/0AMWHh7eXKnJYRGKRIhUxg',
    apple: null,
    note: 'WAV + MP3 download available in the STUDIO25 Music Store.',
  },
];

export const LABEL_CATALOG_RELEASES: ReleaseItem[] = insertExtrasIntoTwnty5(CATALOG_MAPPED);

export const ALL_RELEASES: ReleaseItem[] = [
  ...LABEL_CATALOG_RELEASES,
  ...JUST_DENNIS_SPOTIFY_TRACKS,
  ...ROSTER_SPOTIFY_TRACKS,
];

export const PIPELINE: PipelineItem[] = [
  {
    id: 'not-waiting',
    cat: 'TWNTY015',
    title: 'Not waiting for the Summer',
    artist: "Chris Peter's",
    label: 'TWNTY5 Records',
    date: null,
    artwork: 'art/TWNTY015.jpg',
    colors: ['#6a4c93', '#1982c4'],
    status: 'coming',
    note: 'Upcoming TWNTY5 Records single (TWNTY015) by Chris Peter’s — scheduled for 2027.',
  },
  {
    id: 'invisible',
    cat: 'TWNTY014',
    title: 'Invisible',
    artist: 'Brendan Kinsella, Just Dennis',
    label: 'TWNTY5 Records',
    date: '2027-01-04',
    artwork: 'art/TWNTY014.jpg',
    colors: ['#6a4c93', '#1982c4'],
    status: 'coming',
    note: 'Scheduled for release on 4 January 2027 (TWNTY014).',
  },
];

export const TWNTY5 = {
  beatport: 'https://www.beatport.com/label/twnty5-records/25645',
  releases: RELEASES.length,
  tracks: 39,
  genres: [
    ['House - Progressive House', 8],
    ['Dance', 5],
    ['Trance', 4],
    ['House - Afro House', 3],
    ['Nu Disco', 2],
    ['Euro / Pop Dance', 2],
    ['House - Funky / Club House', 2],
    ['Pop', 1],
  ] as [string, number][],
  artists: [
    ['Just Dennis', 5],
    ['DJ Lexa', 4],
    ['Oliver Drift', 4],
    ['Dan Z', 3],
    ['Nick Brightwell', 3],
    ['Dellacrozz', 3],
    ['Brendan Kinsella', 2],
    ['ST\u2630VE LOWE', 2],
    ["Chris Peter's", 2],
    ['James Blu', 2],
    ['lola brown', 2],
    ['Dj Addit', 2],
  ] as [string, number][],
};

export const LABELS: LabelItem[] = [
  {
    id: 'twnty5',
    name: 'TWNTY5 Records',
    mark: 'twnty5',
    url: 'https://www.beatport.com/label/twnty5-records/25645',
    beatportId: '25645',
    focus: 'Dance / Pop · Progressive House · Afro House · Nu Disco · Trance',
    sound: 'Flagship electronic imprint with releases spanning 2009 to 2027.',
  },
  {
    id: 'funky-gorilla',
    name: 'Funky Gorilla Records',
    mark: 'funky',
    url: 'https://www.beatport.com/label/funky-gorilla-records/21116',
    beatportId: '21116',
    focus: 'House · Funky / Club House · Progressive · Nu Disco',
    sound: 'House music driven by groove, rhythm and dancefloor energy.',
  },
  {
    id: 'relex',
    name: 'RE-LEX Records',
    mark: 'relex',
    url: 'https://www.beatport.com/label/relex-music/19240',
    beatportId: '19240',
    focus: 'Deep House · Tech House · Progressive · Techno',
    sound: 'Underground house, tech groove and deeper club textures.',
  },
  {
    id: 'peppermint',
    name: 'Peppermint Clubbing Records',
    mark: 'peppermint',
    url: 'https://www.beatport.com/label/peppermint-clubbing-records/31887',
    beatportId: '31887',
    focus: 'Tech House · Funky / Club House · Progressive House',
    sound: 'Club-focused electronic music and contemporary dancefloor sounds.',
  },
  {
    id: 'b8',
    name: 'B8 Records',
    mark: 'b8',
    url: 'https://www.beatport.com/label/b8-records/19223',
    beatportId: '19223',
    focus: 'Electro · Progressive House · Tech House · Vocal House',
    sound: 'An independent platform for high-energy house and electronic releases.',
  },
];

export const SERVICES: [string, string][] = [
  [
    'Full music production',
    'Tailored arrangement and instrumentation from your initial concept to a finished master.',
  ],
  [
    'Ghost production',
    'Confidential bespoke production crafted around your artistic direction and sound.',
  ],
  [
    'Vocal editing and tuning',
    'Precision comping, timing, musical tuning, harmonies and vocal chain treatment.',
  ],
  [
    'Mixing and mastering',
    'Club, streaming and radio-ready sonic balance with clean headroom and depth.',
  ],
  [
    'Arrangement and sound design',
    'Custom synthesis, groove programming, transitions and dynamic arrangement structure.',
  ],
  [
    'Track development and revisions',
    'Collaborative refinement including two structured revision rounds as standard.',
  ],
  [
    'Cover artwork, Spotify Canvas & promo assets',
    'Editorial visual identity and launch assets tailored for DSPs and social channels.',
  ],
  [
    'Digital distribution, ISRC & EAN support',
    'Release administration, metadata, splits and global delivery into major platforms.',
  ],
];

export const PRODUCTION_FAQ: [string, string][] = [
  [
    'What does the \u20AC499 package include?',
    'Production, vocal editing where required, mixing and mastering, artwork, promotional visuals and release preparation. Two revision rounds are included in the standard package.',
  ],
  [
    'How does the 25% STUDIO25 discount work?',
    'Because we are STUDIO25, everyone gets 25% off all production, mixing, mastering, and artist services — with no maximum discount amount. Apply code STUDIO25 when discussing scope; a 50% advance payment confirms studio booking.',
  ],
  [
    'Do I need a finished demo to start?',
    'No. Whether you have a complete track, a vocal stem, a rough demo or just the beginnings of an idea, we can develop it into a finished, release-ready production.',
  ],
  [
    'Can STUDIO25 handle artwork and distribution too?',
    'Yes. Our Artist Services division covers release strategy, cover design, Spotify Canvas, social media assets, ISRC and EAN registration and international digital distribution.',
  ],
  [
    'How long does a production project take?',
    'Typical turnaround is around two weeks from the advance payment for a single-track project, depending on scope and revision turnaround.',
  ],
];

export const PAGES: Record<RoutePath, { title: string; desc: string }> = {
  '/': {
    title: 'STUDIO25 — Independent Music & Creative Entertainment Company',
    desc: 'From Amsterdam, through Ibiza, to beyond. Independent record labels since 2009 — five labels, one creative roof.',
  },
  '/about': {
    title: 'About STUDIO25 — MUSIC. MEDIA. ENTERTAINMENT.',
    desc: 'Established in 2008 with 25+ years of experience and 145 releases and counting. Amsterdam · Ibiza · Worldwide.',
  },
  '/services': {
    title: 'Services — STUDIO25 | Music. Media. Entertainment.',
    desc: 'Everything Music. From Creation to Connection. Production, record labels, artist development, creative design & websites, marketing, business media and artist bookings.',
  },
  '/labels': {
    title: 'Our Labels — STUDIO25',
    desc: 'TWNTY5 Records, Funky Gorilla Records, RE-LEX Records, Peppermint Clubbing Records and B8 Records — a home for independent music.',
  },
  '/releases': {
    title: 'All Releases — STUDIO25',
    desc: 'Search and listen to the complete release catalogue across TWNTY5, Funky Gorilla, RE-LEX, Peppermint Clubbing and B8 Records.',
  },
  '/production': {
    title: 'Music Production — STUDIO25',
    desc: 'Your Music. Our Expertise. Full production, ghost production, vocal editing, mixing and mastering.',
  },
  '/contact': {
    title: 'Contact — STUDIO25',
    desc: 'Seven tailored enquiry pathways for music production, demo submissions, artist development, websites & creative services, marketing, business projects and artist bookings.',
  },
  '/demos': {
    title: 'Send Us Your Demo — STUDIO25',
    desc: 'Share your track with the STUDIO25 A&R and production team for release or production collaboration.',
  },
  '/music': {
    title: 'Music — STUDIO25 | Complete Release Catalogue',
    desc: 'Listen to every release across TWNTY5, Funky Gorilla, RE-LEX, Peppermint Clubbing, B8 Records, and the STUDIO25 Spotify roster.',
  },
  '/artists/just-dennis': {
    title: 'Just Dennis — STUDIO25 Artist Profile',
    desc: 'Listen to Just Dennis releases and Spotify tracks on TWNTY5 Records and Funky Gorilla Records.',
  },
  '/artists/dead-as-disko': {
    title: 'Dead As Disko — STUDIO25 Artist Profile',
    desc: 'Listen to Dead As Disko disco and funky club house reworks streaming on Spotify.',
  },
  '/work-with-us': {
    title: 'Work With Us — STUDIO25',
    desc: 'Practical collaboration pathways for artists & producers, record labels, businesses & brands, venues & event organisers, and creative partners.',
  },
  '/shop': {
    title: 'Catalogue & Releases — STUDIO25',
    desc: 'Listen and purchase STUDIO25 and TWNTY5 Records releases on Beatport and Spotify.',
  },
};

export function hashSeed(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function formatDate(iso: string | null): string | null {
  if (!iso) return null;
  const d = new Date(iso + 'T00:00:00');
  const m = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];
  return `${d.getDate()} ${m[d.getMonth()]} ${d.getFullYear()}`;
}

export function shortDate(iso: string | null): string {
  if (!iso) return '';
  const d = new Date(iso + 'T00:00:00');
  const m = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${m[d.getMonth()]} ${String(d.getDate()).padStart(2, '0')}, ${d.getFullYear()}`;
}

export function yearOf(iso: string | null): string {
  return iso ? String(new Date(iso + 'T00:00:00').getFullYear()) : '';
}

export function payhipHref(product: string | null): string | null {
  const base = CONFIG.payhip?.store;
  if (!base) return null;
  return product ? `${base.replace(/\/$/, '')}/product/${product}` : base;
}

export function makeRef(prefix: string): string {
  const d = new Date();
  const pad = (n: number) => (n < 10 ? '0' : '') + n;
  const stamp = String(d.getFullYear()).slice(2) + pad(d.getMonth() + 1) + pad(d.getDate());
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let s = '';
  for (let i = 0; i < 4; i++) {
    s += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `${prefix}-${stamp}-${s}`;
}

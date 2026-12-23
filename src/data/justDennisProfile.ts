export interface CareerStat {
  value: string;
  label: string;
  detail: string;
}

export interface VenueHighlight {
  name: string;
  location: string;
}

export interface PressPhoto {
  filename: string;
  url: string;
  title: string;
  caption?: string;
}

export interface PlatformLink {
  name: string;
  note: string;
  url: string;
}

export interface LiveSetItem {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  description: string;
  soundcloudUrl: string;
  trackId: string;
  artworkUrl: string;
}

export interface SoloReleaseItem {
  id: string;
  title: string;
  credits: string;
  styleLabel: string;
  releaseYear?: string;
  source: 'spotify' | 'youtube';
  soundTags: string[];
  artworkUrl?: string;
  previewUrl?: string;
  youtubeId?: string;
  payhipUrl?: string;
  spotifyUrl: string;
  beatportUrl: string;
}

export interface CompilationItem {
  id: string;
  title: string;
  year: string;
  label?: string;
  featuredTrack: string;
  previewUrl: string;
  albumUrl: string;
}

export interface DeadAsDiskoTrack {
  id: string;
  rank: number;
  title: string;
  artists: string;
  label: string;
  genre: string;
  chartNote?: string;
  artworkUrl?: string;
  previewUrl: string;
  songUrl: string;
  beatportUrl: string;
}

export interface JustDennisVideo {
  id: string;
  youtubeId: string;
  title: string;
  credits: string;
  genre: string;
  category: 'originals' | 'remixes';
}

export const JUST_DENNIS_MEDIA = {
  heroStage: '/assets/justdennis/hero-stage.jpg',
  bioPortrait: '/assets/justdennis/bio-portrait.jpg',
  liveWaterfront: '/assets/justdennis/live-waterfront.jpg',
  vivaIbizaPov: '/assets/justdennis/viva-ibiza-pov.jpg',
  laTroyaIbiza: '/assets/justdennis/la-troya-ibiza.jpg',
  festivalStage: '/assets/justdennis/festival-stage.jpg',
  clubBooth: '/assets/justdennis/club-booth.jpg',
  vinylBooth90s: '/assets/justdennis/vinyl-booth-90s.jpg',
  deadAsDiskoBanner: '/assets/justdennis/dead-as-disko-banner.jpg',
  waitingForYou: '/assets/justdennis/waiting-for-you.jpg',
  flyerUshuaia: '/assets/justdennis/flyer-ushuaia.jpg',
  flyerZooProject: '/assets/justdennis/flyer-zoo-project.jpg',
  flyerBlueMarlin: '/assets/justdennis/flyer-blue-marlin.jpg',
  flyerNoName: '/assets/justdennis/flyer-no-name.jpg',
  flyerFiestaLoca: '/assets/justdennis/flyer-fiesta-loca.jpg',
} as const;

export const JUST_DENNIS_BOOKING_EMAIL = 'TWNTY5records@gmail.com';
export const JUST_DENNIS_STUDIO25_SHOP = 'https://payhip.com/Studio25';
export const JUST_DENNIS_BEATPORT = 'https://www.beatport.com/artist/just-dennis/429019';
export const JUST_DENNIS_SPOTIFY = 'https://open.spotify.com/artist/4SWUFU2CVAxuLQ2vLAXUst';
export const DEAD_AS_DISKO_BEATPORT = 'https://www.beatport.com/artist/dead-as-disko/963556';
export const DEAD_AS_DISKO_BEATSTATS =
  'https://www.beatstats.com/artist/dead-as-disko/963556#year-in-review';
export const JUST_DENNIS_YOUTUBE = 'https://www.youtube.com/@OfficialJustDennis?sub_confirmation=1';
export const STUDIO25_YOUTUBE = 'https://www.youtube.com/@Studio25music/featured';
export const JUST_DENNIS_SOUNDCLOUD = 'https://soundcloud.com/just-dennis';

export const JUST_DENNIS_CAREER_STATS: CareerStat[] = [
  {
    value: 'Years of Experience',
    label: 'Club, Festival & Radio Career',
    detail: 'Amsterdam · Ibiza · International Stages',
  },
  {
    value: '1.17M+ Streams',
    label: 'Spotify & Catalogue Reach',
    detail: 'Solo Releases & Dead As Disko',
  },
  {
    value: '#1 Chart Peak',
    label: 'Supported By & Label Releases',
    detail: 'Dead As Disko · Robin S · G*High · STUDIO25',
  },
  {
    value: 'Amsterdam · Ibiza',
    label: 'Based in Europe · Worldwide',
    detail: 'Amnesia · Ushuaïa · Blue Marlin',
  },
];

export const JUST_DENNIS_INTRO_PARAGRAPHS: string[] = [
  'Music has been part of my life for as long as I can remember. From Amsterdam to Ibiza and beyond, my journey has taken me through different music scenes, projects and experiences.',
  'My sound is rooted in House Music, from Funky and Jackin\' House to Melodic House and modern Dance. For me, music is about putting passion, energy and heart into every track. I want people to feel the emotions, connect with the melodies and experience the energy when they listen.',
  'Alongside JUST DENNIS, I am also part of DEAD AS DISKO, another project I am proud of in my journey as a producer and artist.',
  'For more musical experiments, I am also part of Brendan & Dennis and Island Kings.',
  'I\'m here to create, share and keep doing what I love.',
];

export const JUST_DENNIS_SHORT_BIO =
  'International DJ and producer JUST DENNIS blends years of experience across Amsterdam and Ibiza club heritage into hypnotic Tech House, Melodic House, Funky House, Dance-Pop, and official remixes. Performed at Amnesia, Ushuaïa, Blue Marlin, The Zoo Project, Guarana, Madrigal, and Nassau Beach, and co-creator of Dead As Disko ("Show Me Love" feat. Robin S).';

export const JUST_DENNIS_FULL_BIO =
  "JUST DENNIS is an international DJ and music producer with years of experience in electronic dance music. Beginning in the late 1990s during the BPM Dance era and hosting the weekly Friday radio broadcast ONLY DJ'S on Fresh FM, he honed a distinct feel for groove, rhythm, and club architecture from early vinyl booths to contemporary digital stages. Living and working in Ibiza for approximately 12 years, JUST DENNIS became embedded in the island's leading nightlife circuit, performing at iconic venues including Ushuaïa (The Tower), Amnesia, Blue Marlin, The Zoo Project, Guarana, No Name Beachclub, Madrigal, and Nassau Beach alongside international festival bookings. His signature sound seamlessly bridges Tech House, Melodic House, Funky House, Dance-Pop, and bespoke club remixes. Alongside his solo catalogue, his work includes Dead As Disko — the collaboration behind the internationally acclaimed \"Show Me Love\" featuring Robin S, exceeding 1.17M+ Spotify streams and reaching #1 on Beatport's Funky House chart — as well as Brendan & Dennis and Island Kings for further musical experiments. Operating through STUDIO25 and TWNTY5 Records, JUST DENNIS brings Amsterdam-forged precision and Ibiza sunset-to-late-night energy to dancefloors worldwide.";

export const JUST_DENNIS_VENUES: VenueHighlight[] = [
  { name: 'Amnesia', location: 'Ibiza' },
  { name: 'Ushuaïa (The Tower)', location: 'Ibiza' },
  { name: 'Blue Marlin', location: 'Ibiza' },
  { name: 'The Zoo Project', location: 'Ibiza' },
  { name: 'Guarana', location: 'Marina Santa Eulalia · Ibiza' },
  { name: 'No Name Beachclub', location: "Playa d'en Bossa · Ibiza" },
  { name: 'Madrigal', location: 'Ibiza' },
  { name: 'Nassau Beach', location: "Playa d'en Bossa · Ibiza" },
  { name: 'Viva Ibiza Festival', location: 'Festival' },
  { name: 'La Troya Ibiza', location: 'Amsterdam Edition' },
  { name: 'Solar Festival', location: 'Festival · Netherlands' },
  { name: 'Mysteryland', location: 'Festival · Netherlands' },
];

export const JUST_DENNIS_PRESS_PHOTOS: PressPhoto[] = [
  {
    filename: '01_JUST_DENNIS_Club_LED_Booth.jpg',
    url: JUST_DENNIS_MEDIA.heroStage,
    title: 'Club Booth & LED Lighting',
  },
  {
    filename: '02_JUST_DENNIS_Viva_Ibiza_Festival.jpg',
    url: JUST_DENNIS_MEDIA.vivaIbizaPov,
    title: 'Viva Ibiza Festival · Booth POV',
    caption: 'Live booth perspective from Viva Ibiza Festival overlooking a packed mainstage crowd.',
  },
  {
    filename: '03_JUST_DENNIS_La_Troya_Ibiza_Amsterdam.jpg',
    url: JUST_DENNIS_MEDIA.laTroyaIbiza,
    title: 'La Troya Ibiza · Amsterdam',
    caption: 'Backstage with the iconic La Troya Ibiza cast bridging Ibiza club culture & Amsterdam.',
  },
  {
    filename: '04_JUST_DENNIS_Festival_Stage_Landscape.jpg',
    url: JUST_DENNIS_MEDIA.festivalStage,
    title: 'Festival Stage & Crowd',
  },
  {
    filename: '05_JUST_DENNIS_Waterfront_Booth.jpg',
    url: JUST_DENNIS_MEDIA.liveWaterfront,
    title: 'Waterfront DJ Booth',
  },
  {
    filename: '06_JUST_DENNIS_Club_CloseUp.jpg',
    url: JUST_DENNIS_MEDIA.clubBooth,
    title: 'Club Booth Energy',
  },
  {
    filename: '07_JUST_DENNIS_Editorial_Portrait.jpg',
    url: JUST_DENNIS_MEDIA.bioPortrait,
    title: 'Editorial Portrait',
  },
  {
    filename: '08_JUST_DENNIS_Vinyl_Booth_Archive.jpg',
    url: JUST_DENNIS_MEDIA.vinylBooth90s,
    title: 'Vinyl Booth Archive',
  },
];

export const JUST_DENNIS_FLYERS: PressPhoto[] = [
  {
    filename: 'flyer-ushuaia.jpg',
    url: JUST_DENNIS_MEDIA.flyerUshuaia,
    title: 'Ushuaïa (The Tower) · Ibiza',
  },
  {
    filename: 'flyer-zoo-project.jpg',
    url: JUST_DENNIS_MEDIA.flyerZooProject,
    title: 'The Zoo Project · Ibiza',
  },
  {
    filename: 'flyer-blue-marlin.jpg',
    url: JUST_DENNIS_MEDIA.flyerBlueMarlin,
    title: 'Blue Marlin · Ibiza',
  },
  {
    filename: 'flyer-no-name.jpg',
    url: JUST_DENNIS_MEDIA.flyerNoName,
    title: "No Name Beachclub · Playa d'en Bossa",
  },
  {
    filename: 'flyer-fiesta-loca.jpg',
    url: JUST_DENNIS_MEDIA.flyerFiestaLoca,
    title: 'Fiesta Loca',
  },
];

export const JUST_DENNIS_PLATFORMS: PlatformLink[] = [
  { name: 'Spotify', note: 'Stream official releases', url: JUST_DENNIS_SPOTIFY },
  { name: 'Beatport', note: 'Full catalogue · since 2014', url: JUST_DENNIS_BEATPORT },
  {
    name: 'Dead As Disko · Beatport',
    note: 'Dead As Disko artist catalogue on Beatport',
    url: DEAD_AS_DISKO_BEATPORT,
  },
  {
    name: 'BeatStats',
    note: 'Dead As Disko · Year in Review & charts',
    url: DEAD_AS_DISKO_BEATSTATS,
  },
  { name: 'STUDIO25 Shop', note: 'Official Payhip store', url: JUST_DENNIS_STUDIO25_SHOP },
  { name: 'SoundCloud', note: 'Sets, edits & previews', url: JUST_DENNIS_SOUNDCLOUD },
  {
    name: 'YouTube',
    note: 'Official channel & remixes',
    url: 'https://www.youtube.com/@OfficialJustDennis',
  },
  { name: 'Mixcloud', note: 'UNWND. mix series', url: 'https://www.mixcloud.com/dvanweelden/' },
  {
    name: 'Instagram',
    note: '@justdennisibiza',
    url: 'https://www.instagram.com/justdennisibiza/',
  },
  {
    name: 'Facebook',
    note: 'Official artist page',
    url: 'https://www.facebook.com/justdennisibiza',
  },
  { name: 'X', note: '@justdennisibiza', url: 'https://x.com/justdennisibiza' },
];

export const JUST_DENNIS_LIVE_SETS: LiveSetItem[] = [
  {
    id: 'live-set-we-love-80s-90s-vol-5',
    title: "We Love 80's & 90's — Volume 5 (2027)",
    subtitle: 'Live Set · Classics & Dancefloor Anthems',
    tag: 'Live Set · 2027',
    description:
      "Back with Volume 5! A live set full of the 80's and 90's classics you know, the ones you forgot you loved, and the ones that still fill the dancefloor every single time.",
    soundcloudUrl: 'https://soundcloud.com/just-dennis/recording-2024-11-24-155344',
    trackId: '2450513994',
    artworkUrl: 'https://i1.sndcdn.com/artworks-o8v1mlGsRJn7WWWc-6v8rWA-t500x500.jpg',
  },
  {
    id: 'live-set-promo-mix',
    title: 'JUST DENNIS — Promo Mix',
    subtitle: 'Official Promoter Showcase Mix',
    tag: 'Promo Mix',
    description:
      'Official promo mix capturing the signature JUST DENNIS sound — built for clubs, sunset beach venues, and international festival stages.',
    soundcloudUrl: 'https://soundcloud.com/just-dennis/just-dennis-promo-mix',
    trackId: '2446857954',
    artworkUrl: 'https://i1.sndcdn.com/artworks-b0g5NXw7oikoFHs7-N5oDQg-t500x500.jpg',
  },
];

export const JUST_DENNIS_SOLO_RELEASES: SoloReleaseItem[] = [
  {
    id: 'prod-waiting-for-you',
    title: 'Waiting For You',
    credits: 'Brendan Kinsella & Just Dennis · incl. Dubstep Edit',
    styleLabel: 'Melodic · House',
    releaseYear: '2026',
    source: 'spotify',
    soundTags: ['Melodic', 'House'],
    artworkUrl: JUST_DENNIS_MEDIA.waitingForYou,
    previewUrl: 'https://p.scdn.co/mp3-preview/006339dda8e3ebcc30c9deccca8b1c3f71b0df17',
    payhipUrl: 'https://payhip.com/b/GxqBm',
    beatportUrl: JUST_DENNIS_BEATPORT,
    spotifyUrl: 'https://open.spotify.com/album/5mXpfWNQvhzBOoVYpPHghO',
  },
  {
    id: 'prod-regenerate',
    title: 'Regenerate',
    credits: 'Brendan Kinsella & Just Dennis · Radio & Extended Mixes',
    styleLabel: 'Melodic · House',
    releaseYear: '2026',
    source: 'spotify',
    soundTags: ['Melodic', 'House'],
    youtubeId: 'j0vRtXr6WRg',
    artworkUrl: 'https://i.scdn.co/image/ab67616d0000b273308c6c41cc8bdee96558bda6',
    previewUrl: 'https://p.scdn.co/mp3-preview/6ca12eb708abf12f6415343fcb02566b3f004680',
    payhipUrl: 'https://payhip.com/b/B7epH',
    beatportUrl: JUST_DENNIS_BEATPORT,
    spotifyUrl: 'https://open.spotify.com/album/3BxzazQJx82nQ9t1j4AOvT',
  },
  {
    id: 'prod-sahara',
    title: 'Sahara',
    credits: 'Just Dennis',
    styleLabel: 'Tech House · Melodic',
    releaseYear: '2026',
    source: 'spotify',
    soundTags: ['Tech House', 'Melodic'],
    artworkUrl: 'https://i.scdn.co/image/ab67616d0000b2735901e850e7bdbbe1b5b6f12a',
    previewUrl: 'https://p.scdn.co/mp3-preview/702862482fc8347e67e29da38eeb0b7fd11f807f',
    beatportUrl: JUST_DENNIS_BEATPORT,
    spotifyUrl: 'https://open.spotify.com/album/2r3B4cLLMpde4USwW3e1PN',
  },
  {
    id: 'prod-mr-raider',
    title: 'Mr Raider',
    credits: 'Just Dennis',
    styleLabel: 'Tech House · House',
    releaseYear: '2020',
    source: 'spotify',
    soundTags: ['Tech House', 'House'],
    artworkUrl: 'https://i.scdn.co/image/ab67616d0000b273db538d21d872e32c4de29b6b',
    previewUrl: 'https://p.scdn.co/mp3-preview/393f78d825ea0fd42f69187b382fcd3e47f24364',
    beatportUrl: JUST_DENNIS_BEATPORT,
    spotifyUrl: 'https://open.spotify.com/album/6QEI6Nhe5f4KtK6ErIW6A6',
  },
  {
    id: 'prod-mamas-groove',
    title: 'Mamas Groove',
    credits: 'Just Dennis',
    styleLabel: 'Tech House · House',
    releaseYear: '2017',
    source: 'spotify',
    soundTags: ['Tech House', 'House'],
    artworkUrl: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02e1ac420013795c0fd7fc8a34',
    previewUrl: 'https://p.scdn.co/mp3-preview/86818d5e6ea83267f4f97f3847ce21f657267518',
    beatportUrl: JUST_DENNIS_BEATPORT,
    spotifyUrl: 'https://open.spotify.com/album/5fyGx41NudVxgqMex9I6x3',
  },
  {
    id: 'prod-madrigal-love',
    title: 'From Madrigal With Love',
    credits: 'Just Dennis · incl. Brasco Remix',
    styleLabel: 'House · Melodic',
    releaseYear: '2015',
    source: 'spotify',
    soundTags: ['House', 'Melodic'],
    artworkUrl: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e0283fea08c82a401b774ce4ae2',
    previewUrl: 'https://p.scdn.co/mp3-preview/d90d0650ff41545f409499fe0d1a68b9566f01d0',
    beatportUrl: JUST_DENNIS_BEATPORT,
    spotifyUrl: 'https://open.spotify.com/album/1LwbhaoQaFX28jY3t9hARH',
  },
  {
    id: 'prod-this-is-madrigal',
    title: 'This Is Madrigal Ibiza',
    credits: 'Just Dennis',
    styleLabel: 'House · Funky House',
    releaseYear: '2015',
    source: 'spotify',
    soundTags: ['House', 'Funky House'],
    artworkUrl: 'https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e029322bbda0cf200166c639c3a',
    previewUrl: 'https://p.scdn.co/mp3-preview/0216d1bd111738fb01c381f83e242fb198b2cced',
    beatportUrl: JUST_DENNIS_BEATPORT,
    spotifyUrl: 'https://open.spotify.com/album/4H2xuzN9YbUVtad4zLHGKP',
  },
  {
    id: 'prod-do-it-now',
    title: 'Do It Now',
    credits: 'Just Dennis · Original Mix',
    styleLabel: 'House · Tech House',
    releaseYear: '2014',
    source: 'spotify',
    soundTags: ['House', 'Tech House'],
    youtubeId: 'XnbetWVeiQ0',
    artworkUrl: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02e702545857f093409b356197',
    previewUrl: 'https://p.scdn.co/mp3-preview/4dd3b4e445d4d2b3e4111cf55a281c771587739e',
    beatportUrl: JUST_DENNIS_BEATPORT,
    spotifyUrl: 'https://open.spotify.com/album/2uHSiHNacAvgmm7VV6S4jx',
  },
  {
    id: 'prod-oops',
    title: 'Oops!... I Did It Again (Remix)',
    credits: 'Britney Spears · Just Dennis Remix',
    styleLabel: 'Remixes · House',
    source: 'youtube',
    soundTags: ['Remixes', 'House'],
    youtubeId: 'ygd9L0AjlYA',
    beatportUrl: JUST_DENNIS_BEATPORT,
    spotifyUrl: JUST_DENNIS_SPOTIFY,
  },
  {
    id: 'prod-maniac',
    title: 'Maniac (Just Dennis Remix)',
    credits: 'Just Dennis Remix',
    styleLabel: 'Remixes · Dance / Pop',
    source: 'youtube',
    soundTags: ['Remixes', 'Dance / Pop'],
    youtubeId: '4l2lZZfNPO8',
    beatportUrl: JUST_DENNIS_BEATPORT,
    spotifyUrl: JUST_DENNIS_SPOTIFY,
  },
  {
    id: 'prod-running',
    title: 'Running Up That Hill (Remix)',
    credits: 'Kate Bush · Just Dennis Remix',
    styleLabel: 'Remixes · Melodic · House',
    source: 'youtube',
    soundTags: ['Remixes', 'Melodic', 'House'],
    youtubeId: 'YxeTgKzWKrk',
    beatportUrl: JUST_DENNIS_BEATPORT,
    spotifyUrl: JUST_DENNIS_SPOTIFY,
  },
  {
    id: 'prod-africa',
    title: 'Africa (Tropical House Remix)',
    credits: 'Toto · Just Dennis Remix',
    styleLabel: 'Remixes · Funky House',
    source: 'youtube',
    soundTags: ['Remixes', 'Funky House'],
    youtubeId: 'FCaoFcSF4OI',
    beatportUrl: JUST_DENNIS_BEATPORT,
    spotifyUrl: JUST_DENNIS_SPOTIFY,
  },
];

export const JUST_DENNIS_COMPILATIONS: CompilationItem[] = [
  {
    id: 'comp-music-fashion-3',
    title: 'Music & Fashion (The Deep-House Shows), Vol. 3',
    year: '2023',
    label: 'Elements of Life',
    featuredTrack: 'Do It Now · Just Dennis',
    previewUrl: 'https://p.scdn.co/mp3-preview/4dd3b4e445d4d2b3e4111cf55a281c771587739e',
    albumUrl:
      'https://open.spotify.com/search/Music%20%26%20Fashion%20(The%20Deep-House%20Shows)%2C%20Vol.%203',
  },
  {
    id: 'comp-summer-feeling-4',
    title: 'Summer Feeling (Deep-House Highlights), Vol. 4',
    year: '2023',
    label: 'WMG',
    featuredTrack: 'Do It Now · Just Dennis',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c7/b6/1d/c7b61d02-c1cd-8da1-711e-ceff0d63f255/mzaf_2914231470286269996.plus.aac.p.m4a',
    albumUrl: 'https://music.apple.com/us/album/do-it-now/1784506374?i=1784506395',
  },
  {
    id: 'comp-go-deep-3',
    title: 'Go Deep, Vol. 3',
    year: '2023',
    featuredTrack: 'From Madrigal With Love (Brasco Remix)',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/5f/92/3f/5f923fa5-7369-796c-c2fe-fc74704b0212/mzaf_16636147646521278478.plus.aac.p.m4a',
    albumUrl:
      'https://music.apple.com/us/album/from-madrigal-with-love-brasco-remix/1679469551?i=1679469773',
  },
  {
    id: 'comp-anytime-deep-house-3',
    title: 'Anytime Is Deep-House Time, Vol. 3',
    year: '2023',
    featuredTrack: 'Do It Now · Just Dennis',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview123/v4/05/5d/5d/055d5d77-24d1-f15e-e73f-ab22fc3f8dde/mzaf_1946625937845544767.plus.aac.p.m4a',
    albumUrl: 'https://music.apple.com/us/album/do-it-now/1661607063?i=1661607143',
  },
  {
    id: 'comp-ibiza-winter-2023',
    title: 'Ibiza Winter Island 2023 (The Deep-House Edition)',
    year: '2022',
    featuredTrack: 'From Madrigal With Love · Just Dennis',
    previewUrl: 'https://p.scdn.co/mp3-preview/d90d0650ff41545f409499fe0d1a68b9566f01d0',
    albumUrl:
      'https://music.apple.com/us/album/ibiza-winter-island-2023-the-deep-house-edition/1670395591',
  },
  {
    id: 'comp-deep-house-atmosphere-3',
    title: 'Deep-House Atmosphere, Vol. 3',
    year: '2022',
    label: 'Urban GorillazY',
    featuredTrack: 'Do It Now · Just Dennis',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/cf/59/b9/cf59b903-3232-7448-960b-e06231391bda/mzaf_107901156968855052.plus.aac.p.m4a',
    albumUrl: 'https://music.apple.com/us/album/do-it-now/1611660525?i=1611660538',
  },
  {
    id: 'comp-i-am-deep-house-3',
    title: 'I Am Deep-House (Groovy Shakers), Vol. 3',
    year: '2021',
    label: 'Urban GorillazY',
    featuredTrack: 'Do It Now · Just Dennis',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/6f/cc/15/6fcc1539-78df-0dcd-09be-3201f8ec9d9c/mzaf_10577147039893176867.plus.aac.p.m4a',
    albumUrl: 'https://music.apple.com/us/album/do-it-now/1587264171?i=1587264182',
  },
  {
    id: 'comp-a-deeper-love-2',
    title: 'A Deeper Love, Vol. 2',
    year: '2018',
    featuredTrack: 'From Madrigal With Love · Just Dennis',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/0f/b1/80/0fb1800b-c483-1d39-5759-bd3018a9c200/mzaf_4357229557422095990.plus.aac.p.m4a',
    albumUrl: 'https://music.apple.com/us/album/from-madrigal-with-love/1802926348?i=1802926350',
  },
  {
    id: 'comp-this-is-ibiza',
    title: 'This Is Ibiza',
    year: '2015',
    featuredTrack: 'This Is Madrigal Ibiza · Just Dennis',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/Music3/v4/7f/9c/43/7f9c436e-e261-a9d7-0f88-b12212868d80/mzaf_3715587711456337733.plus.aac.p.m4a',
    albumUrl: 'https://music.apple.com/us/album/this-is-madrigal-ibiza/952827622?i=952827627',
  },
  {
    id: 'comp-treasures-deep-4',
    title: 'Treasures Of The Deep, Pt. 4',
    year: '2014',
    label: 'Poolside Recordings',
    featuredTrack: 'Do It Now · Just Dennis',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/Music4/v4/2a/79/94/2a79948a-035d-dcd9-d6eb-336e2d86cabe/mzaf_4600460729612816003.plus.aac.p.m4a',
    albumUrl: 'https://music.apple.com/us/album/do-it-now/921239149?i=921239158',
  },
];

export const DEAD_AS_DISKO_TOP_10: DeadAsDiskoTrack[] = [
  {
    id: 'dad-top-1',
    rank: 1,
    title: 'Show Me Love (2021 Disco Rework)',
    artists: 'Dead As Disko, Robin S',
    label: 'G*High',
    genre: 'Funky House',
    chartNote: '#62 Funky House',
    artworkUrl: 'https://i.scdn.co/image/ab67616d0000b2732f2dc0698b71023b9572d2ef',
    previewUrl: 'https://p.scdn.co/mp3-preview/de89f31e9b97018cdb4b3b660b495273643d4aa1',
    songUrl: 'https://open.spotify.com/track/0I61tgez6LyKHjnGWKHVbF',
    beatportUrl: 'https://www.beatport.com/search/tracks?q=Dead+As+Disko+Show+Me+Love',
  },
  {
    id: 'dad-top-2',
    rank: 2,
    title: "Just Won't Do",
    artists: 'Dead As Disko',
    label: 'G*High',
    genre: 'Funky House',
    chartNote: '#162 Funky House',
    artworkUrl: 'https://i.scdn.co/image/ab67616d0000b27325afbdfbc7dad6b96326fc6e',
    previewUrl: 'https://p.scdn.co/mp3-preview/0839738435b8644c701c33d7980ac552babec854',
    songUrl: 'https://open.spotify.com/album/05uCbfNoInX0i8DlYQnObQ',
    beatportUrl: 'https://www.beatport.com/search/tracks?q=Dead+As+Disko+Just+Wont+Do',
  },
  {
    id: 'dad-top-3',
    rank: 3,
    title: 'Earned It',
    artists: 'Dead As Disko, Miss Arias',
    label: 'G*High',
    genre: 'Dance / Pop',
    artworkUrl: 'https://i.scdn.co/image/ab67616d0000b273f7f95c6f878c7fe0195de5d3',
    previewUrl: 'https://p.scdn.co/mp3-preview/8e667ce139a8043fe193ec55abdf303cbe16e594',
    songUrl: 'https://open.spotify.com/album/5kd8Som76ExUxZmySTAt5t',
    beatportUrl: 'https://www.beatport.com/search/tracks?q=Dead+As+Disko+Earned+It',
  },
  {
    id: 'dad-top-4',
    rank: 4,
    title: 'Destiny',
    artists: 'Dead As Disko, Miss Arias',
    label: 'Mukoko Groove',
    genre: 'Afro House',
    artworkUrl: 'https://i.scdn.co/image/ab67616d0000b273d0c2e91f9c703c8ed01b6627',
    previewUrl: 'https://p.scdn.co/mp3-preview/a0b995405b1e268e6aeb80588b878e8aa3f23548',
    songUrl: 'https://open.spotify.com/album/4lnxgzOfS26F6k8UGlxHa0',
    beatportUrl: 'https://www.beatport.com/search/tracks?q=Dead+As+Disko+Destiny',
  },
  {
    id: 'dad-top-5',
    rank: 5,
    title: 'Baiana',
    artists: 'Dead As Disko, 42nd Crew, Miss Arias',
    label: 'Mukoko Groove',
    genre: 'Afro House',
    artworkUrl: 'https://i.scdn.co/image/ab67616d0000b273026638505428f351a2bb851c',
    previewUrl: 'https://p.scdn.co/mp3-preview/ca6ac6da311a880fa31165d41d0a0850419803ab',
    songUrl: 'https://open.spotify.com/album/7xhegbQtp14L7tOdY8tL0L',
    beatportUrl: 'https://www.beatport.com/search/tracks?q=Dead+As+Disko+Baiana',
  },
  {
    id: 'dad-top-6',
    rank: 6,
    title: 'Fafi',
    artists: 'Dead As Disko, Miss Arias',
    label: 'Mukoko Groove',
    genre: 'Afro House',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ba/f1/ea/baf1ea07-aa0f-7561-513f-62d7c9cced37/mzaf_12748584849655965885.plus.aac.p.m4a',
    songUrl: 'https://music.apple.com/us/album/fafi/1773725754?i=1773725760',
    beatportUrl: 'https://www.beatport.com/search/tracks?q=Dead+As+Disko+Fafi',
  },
  {
    id: 'dad-top-7',
    rank: 7,
    title: 'Good Feeling (Original Mix)',
    artists: 'Nari, Steve Tosi, Dead As Disko',
    label: 'Acetone',
    genre: 'Funky House',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/ef/b5/48/efb5482c-ff24-2e28-db77-b630ddbb5abb/mzaf_10692986192416377341.plus.aac.p.m4a',
    songUrl: 'https://music.apple.com/us/album/good-feeling/1670466396?i=1670466398',
    beatportUrl: 'https://www.beatport.com/search/tracks?q=Dead+As+Disko+Good+Feeling',
  },
  {
    id: 'dad-top-8',
    rank: 8,
    title: 'Like That (Original Mix)',
    artists: 'Tom Silver, Dead As Disko',
    label: 'G*High',
    genre: 'Funky House',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/22/d1/21/22d12119-2e9b-325f-b3c7-623ccfe2329d/mzaf_4524589170756247961.plus.aac.p.m4a',
    songUrl: 'https://music.apple.com/us/album/like-that/1708221905?i=1708221910',
    beatportUrl: 'https://www.beatport.com/search/tracks?q=Dead+As+Disko+Like+That',
  },
  {
    id: 'dad-top-9',
    rank: 9,
    title: 'Wanna See You Work (Original Mix)',
    artists: 'Nari, Steve Tosi, Dead As Disko, Tom Silver',
    label: 'Acetone',
    genre: 'Funky House',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/5a/06/76/5a0676c8-d553-3072-5342-7d12bc5be5fa/mzaf_6685510311515022263.plus.aac.p.m4a',
    songUrl: 'https://music.apple.com/us/album/wanna-see-you-work/1682865539?i=1682865540',
    beatportUrl: 'https://www.beatport.com/search/tracks?q=Dead+As+Disko+Wanna+See+You+Work',
  },
  {
    id: 'dad-top-10',
    rank: 10,
    title: 'About You Now (Original Mix)',
    artists: 'Nari, Tom Silver, Steve Tosi, Dead As Disko',
    label: 'Acetone',
    genre: 'Funky House',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/fd/11/24/fd1124af-3bb2-afcc-3c24-44a26de01963/mzaf_6643236242953472138.plus.aac.p.m4a',
    songUrl: 'https://music.apple.com/us/album/about-you-now/6838863012?i=6838863022',
    beatportUrl: 'https://www.beatport.com/search/tracks?q=Dead+As+Disko+About+You+Now',
  },
];

export const JUST_DENNIS_VIDEOS: JustDennisVideo[] = [
  {
    id: 'oops-remix',
    youtubeId: 'ygd9L0AjlYA',
    title: 'BRITNEY SPEARS – OOPS!... I DID IT AGAIN (JUST DENNIS DEEP HOUSE REMIX)',
    credits: 'Just Dennis Deep House Remix',
    genre: 'Deep House Remix',
    category: 'remixes',
  },
  {
    id: 'maniac-remix',
    youtubeId: '4l2lZZfNPO8',
    title: 'Maniac (Just Dennis Remix)',
    credits: 'Future House / Dance | Flashdance 80s Remake',
    genre: 'Future House · Dance',
    category: 'remixes',
  },
  {
    id: 'regenerate',
    youtubeId: 'j0vRtXr6WRg',
    title: 'REGENERATE',
    credits: 'Brendan Kinsella & Just Dennis',
    genre: 'Melodic · House',
    category: 'originals',
  },
  {
    id: 'do-it-now',
    youtubeId: 'XnbetWVeiQ0',
    title: 'DO IT NOW',
    credits: 'Just Dennis ft Martin Sheen',
    genre: '10 Year Classic · From The Vault',
    category: 'originals',
  },
  {
    id: 'running-up-hill',
    youtubeId: 'YxeTgKzWKrk',
    title: 'Running Up That Hill',
    credits: 'Kate Bush · Just Dennis Deep House Remix',
    genre: 'Deep House Remix',
    category: 'remixes',
  },
  {
    id: 'africa-remix',
    youtubeId: 'FCaoFcSF4OI',
    title: 'Africa',
    credits: 'Toto · Just Dennis Tropical House Remix',
    genre: 'Tropical / Funky House',
    category: 'remixes',
  },
  {
    id: 'i-need-your-love',
    youtubeId: 'RZbp5Yyok74',
    title: 'I Need Your Love (Official Video)',
    credits: 'Dennis & Brendan · STUDIO25 Music',
    genre: 'Funky House · Official Video',
    category: 'originals',
  },
  {
    id: 'waiting-for-you-official',
    youtubeId: 'x1iq2---5zA',
    title: 'Waiting For You (Official Video)',
    credits: 'Just Dennis & Brendan Kinsella · STUDIO25 Music',
    genre: 'Melodic · Official Video',
    category: 'originals',
  },
  {
    id: 'waiting-for-you-dubstep',
    youtubeId: 'AZL8IXpktLk',
    title: 'Waiting For You (Dubstep Version)',
    credits: 'Just Dennis & Brendan Kinsella · STUDIO25 Music',
    genre: 'Dubstep · Official Video',
    category: 'originals',
  },
  {
    id: 'beach-day-lagoon-mix',
    youtubeId: 'LM3P0WWI658',
    title: 'Beach Day Lagoon — Nostalgic Tropical Chill House Mix',
    credits: 'STUDIO25 Music · 80s & 90s Remixes (106 min)',
    genre: 'Tropical Chill House Mix',
    category: 'remixes',
  },
  {
    id: 'beach-day-mix',
    youtubeId: 'wgVzhHKC7M0',
    title: 'Beach Day — Tropical Chill House Mix',
    credits: 'STUDIO25 Music · Summer Vibes & Deep House Grooves',
    genre: 'Tropical Chill House Mix',
    category: 'remixes',
  },
];

export const JUST_DENNIS_BOOKING_TIERS: string[] = [
  'Club Headliner (€1,500 – €3,000)',
  'Festival / Main Stage (€3,000 – €6,000+)',
  'Beach Club / Sunset Residency',
  'Remix / Studio Commission',
  'Negotiable / To Be Discussed',
];

import servicesHeroImg from '../assets/images/s25_studio_hero_int_1798075790851.jpg';
import divProductionImg from '../assets/images/s25_studio_desk_int_1798075792898.jpg';
import divContractsImg from '../assets/images/s25_office_contracts_1798075794115.jpg';
import divHandshakeImg from '../assets/images/s25_contract_handshake_1798075793081.jpg';
import divCreativeImg from '../assets/images/s25_creative_desk_int_1798075795002.jpg';
import divVideoEditImg from '../assets/images/s25_video_edit_int_1798075794664.jpg';

export type EnquiryPathwayId =
  | 'production'
  | 'demo'
  | 'development'
  | 'creative'
  | 'marketing'
  | 'business'
  | 'bookings';

export interface EnquiryPathway {
  id: EnquiryPathwayId;
  label: string;
  shortLabel: string;
  description: string;
  recipientEmail: string;
  aliases: string[];
}

export interface ServiceBulletGroup {
  heading?: string;
  items: string[];
}

export interface ExpandedServiceDivision {
  id: string;
  num: string;
  title: string;
  headline: string;
  intro: string[];
  closing?: string;
  bulletGroups: ServiceBulletGroup[];
  extraHighlight?: {
    heading: string;
    items: string[];
    note?: string;
  };
  ctaLabel: string;
  enquiryPathway: EnquiryPathwayId;
  enquiryQueryParam: string;
  image?: string;
  imageAlt?: string;
}

export interface JourneyStage {
  num: string;
  title: string;
  description: string;
  href: string;
}

export interface WhyStudio25Item {
  num: string;
  title: string;
  detail: string;
}

export const STUDIO25_BRAND = {
  wordmark: 'STUDIO 25',
  pillars: 'MUSIC. MEDIA. ENTERTAINMENT.',
  headline: 'Everything Music. From Creation to Connection.',
  subline: 'One creative partner. Everything music.',
  positioning: 'Amsterdam · Ibiza · Worldwide',
  heroImage: servicesHeroImg,
  heroImageAlt:
    'Interior of an established professional music production and recording studio with mixing console, studio monitors, outboard racks, MIDI keyboard, condenser microphone and warm acoustic treatment',
  intro: [
    'STUDIO25 is an independent international music company bringing together music production, record labels, artist development, creative media, digital services and entertainment.',
    'We work with emerging and established artists, producers, record labels, venues and businesses.',
    'With more than 25 years of experience working with artists, producers, record labels and the international music industry, we understand what it takes to develop music, build identities, create professional releases and bring projects to life.',
    'From the first musical idea to a finished worldwide release, from developing new artists to building their online presence, we connect every stage of the music journey.',
  ],
};

export const ENQUIRY_PATHWAYS: EnquiryPathway[] = [
  {
    id: 'production',
    label: 'Music Production',
    shortLabel: 'Production',
    description:
      'Full production, songwriting, ghost production, vocal recording, mixing, mastering and remixes.',
    recipientEmail: 'soundsbystudio25@gmail.com',
    aliases: ['music production', 'production enquiry', 'production'],
  },
  {
    id: 'demo',
    label: 'Record Label / Demo Submission',
    shortLabel: 'Demo Submission',
    description:
      'Submit unreleased music for A&R evaluation, label signing or digital distribution across the STUDIO25 label family.',
    recipientEmail: 'soundsbystudio25@gmail.com',
    aliases: [
      'record label / demo submission',
      'label submission & distribution',
      'demo submission',
      'demo',
      'label',
    ],
  },
  {
    id: 'development',
    label: 'Artist Development',
    shortLabel: 'Artist Development',
    description:
      'Creative direction, sound identity, branding, release strategy, EPKs and long-term career building.',
    recipientEmail: 'soundsbystudio25@gmail.com',
    aliases: ['artist development', 'artist services', 'development'],
  },
  {
    id: 'creative',
    label: 'Website Design & Creative Services',
    shortLabel: 'Creative & Web',
    description:
      'Branding, cover artwork, artist and label websites, EPKs, music videos and digital content.',
    recipientEmail: 'soundsbystudio25@gmail.com',
    aliases: ['website design & creative services', 'creative services', 'creative', 'websites'],
  },
  {
    id: 'marketing',
    label: 'Music Marketing',
    shortLabel: 'Marketing',
    description:
      'Release marketing strategy, digital campaigns, promotional assets and audience visibility support.',
    recipientEmail: 'soundsbystudio25@gmail.com',
    aliases: ['music marketing', 'marketing', 'promotion'],
  },
  {
    id: 'business',
    label: 'Business & Media Projects',
    shortLabel: 'Business & Media',
    description:
      'Custom music for brands, hospitality venues, licensing, audio branding and commercial media projects.',
    recipientEmail: 'soundsbystudio25@gmail.com',
    aliases: ['business & media projects', 'business & collaboration', 'business', 'media'],
  },
  {
    id: 'bookings',
    label: 'Artist Bookings & Entertainment',
    shortLabel: 'Artist Bookings',
    description:
      'Book STUDIO25 roster artists, multiple artists or curated DJ programming for venues and events.',
    recipientEmail: 'soundsbystudio25@gmail.com',
    aliases: [
      'artist bookings & entertainment',
      'entertainment & hospitality',
      'artist bookings',
      'bookings',
      'entertainment',
    ],
  },
];

export function resolveEnquiryPathway(input?: string | null): EnquiryPathwayId | '' {
  if (!input) return '';
  const needle = input.trim().toLowerCase();
  const exact = ENQUIRY_PATHWAYS.find(
    (p) => p.id === needle || p.label.toLowerCase() === needle || p.aliases.includes(needle)
  );
  if (exact) return exact.id;
  const fuzzy = ENQUIRY_PATHWAYS.find((p) => p.aliases.some((a) => needle.includes(a)));
  return fuzzy ? fuzzy.id : '';
}

export const ARTIST_BOOKING_OPTIONS: string[] = [
  'Just Dennis',
  'Another STUDIO25 artist',
  'Multiple artists',
  'Curated STUDIO25 DJ programming',
  'Open to recommendations',
];

export const LABEL_FAMILY_DISPLAY: string[] = [
  'TWNTY5 Records',
  'Funky Gorilla Records',
  'B8 Music',
  'MIM Music',
  'Peppermint Records',
  'Relex Music',
];

export const EXPANDED_SERVICE_DIVISIONS: ExpandedServiceDivision[] = [
  {
    id: 'music-production',
    num: '01',
    title: 'Music Production',
    headline: 'From the First Idea to the Final Master.',
    intro: [
      'We turn musical ideas into professionally produced, release-ready records.',
      "Whether you're starting with a simple demo, developing an existing track or looking for a complete production team, we provide the creative expertise and technical experience to take your music to the next level.",
    ],
    bulletGroups: [
      {
        heading: 'Production Services',
        items: [
          'Full music production from start to finish.',
          'Original compositions and songwriting development.',
          'Ghost production and co-production.',
          'Vocal recording and production.',
          'Music arrangement and sound design.',
          'Editing, mixing and mastering.',
          'Remixes, reworks and alternative versions.',
          'Radio edits and DJ-friendly extended versions.',
          'Instrumental and alternative mixes.',
          'Custom music production for artists, labels and brands.',
        ],
      },
    ],
    closing:
      'Our objective is to take projects from the initial idea through production and final mastering to a release-ready record.',
    ctaLabel: 'START A PRODUCTION PROJECT',
    enquiryPathway: 'production',
    enquiryQueryParam: 'Music Production',
    image: divProductionImg,
    imageAlt:
      'Working music production, mixing and mastering studio workstation with dual pairs of studio monitors, mixing console, synthesizers, MIDI keyboard, audio interface, headphones and acoustic treatment',
  },
  {
    id: 'record-labels',
    num: '02',
    title: 'Record Labels & Music Distribution',
    headline: 'Independent Music. Worldwide Reach.',
    intro: [
      'Through our own record labels and release network, we help artists and producers bring their music to a global audience.',
      'We work with selected artists and projects, offering professional release management, label services and digital distribution.',
    ],
    bulletGroups: [
      {
        heading: 'Label & Distribution Services',
        items: [
          'Music submissions and A&R evaluation.',
          'Signing selected artists and producers.',
          'Record label partnerships and collaborations.',
          'Digital music distribution.',
          'Worldwide streaming platform delivery.',
          'Release planning and scheduling.',
          'ISRC and EAN/UPC registration and management.',
          'Metadata and release preparation.',
          'Royalty administration and reporting.',
          'Release coordination and catalogue management.',
          'Independent label services.',
          'Music catalogue development.',
        ],
      },
    ],
    extraHighlight: {
      heading: 'Our Record Label Family',
      items: LABEL_FAMILY_DISPLAY,
      note: 'With 145 releases and counting, we continue to develop our catalogue and discover new music and talent.',
    },
    ctaLabel: 'SUBMIT YOUR DEMO',
    enquiryPathway: 'demo',
    enquiryQueryParam: 'Record Label / Demo Submission',
    image: divContractsImg,
    imageAlt:
      'Music company meeting table inside a warm interior office with printed agreements, linen folders, notebook, pen, laptop and studio headphones',
  },
  {
    id: 'artist-development',
    num: '03',
    title: 'Artist Development & Career Building',
    headline: 'Build Your Sound. Develop Your Identity. Grow Your Career.',
    intro: [
      'Talent needs more than a good track. It needs direction, identity, consistency and the right opportunities.',
      'We work with emerging and established artists and producers to develop their sound, build their identity and establish a professional presence in the music industry.',
    ],
    bulletGroups: [
      {
        heading: 'Development Services',
        items: [
          'Artist discovery and A&R.',
          'Signing selected artists to our labels.',
          'Artist development and creative direction.',
          'Musical identity and sound development.',
          'Artist branding and visual identity.',
          'Artist biographies and press materials.',
          'Music production and release planning.',
          'Catalogue development.',
          'Release strategy.',
          'Promotional and marketing support.',
          'Social media and digital presence.',
          'Artist website creation and development.',
          'Professional electronic press kits (EPKs).',
          'Collaboration opportunities and industry connections.',
          'Long-term career development.',
        ],
      },
    ],
    closing:
      'We believe in building artists and projects with a long-term vision, not simply releasing individual tracks.',
    ctaLabel: 'DEVELOP YOUR ARTIST PROJECT',
    enquiryPathway: 'development',
    enquiryQueryParam: 'Artist Development',
    image: divHandshakeImg,
    imageAlt:
      'Close-up of two hands shaking over a signed music industry contract on a warm oak desk with a brass pen',
  },
  {
    id: 'creative-media',
    num: '04',
    title: 'Creative Design, Websites & Media',
    headline: 'Give Your Music a Visual Identity.',
    intro: [
      'Great music deserves great presentation.',
      'Our creative team brings music and visual identity together, producing professional artwork, branding, websites and digital content that help artists, labels and businesses stand out.',
    ],
    bulletGroups: [
      {
        heading: 'Branding & Graphic Design',
        items: [
          'Artist and record label branding.',
          'Logo design and visual identity.',
          'Single, EP and album artwork.',
          'Cover design and promotional graphics.',
          'Brand guidelines and visual consistency.',
        ],
      },
      {
        heading: 'Website Design & Development',
        items: [
          'Professional artist websites.',
          'DJ and producer websites.',
          'Record label websites.',
          'Electronic press kit websites.',
          'Music portfolio websites.',
          'Personal branding websites.',
          'Responsive mobile-first website design.',
          'Discography and release presentation.',
          'Spotify, Apple Music, YouTube and Beatport integrations.',
          'Booking and contact forms.',
          'Social media integration.',
          'Website content and ongoing updates.',
        ],
      },
      {
        heading: 'Video & Digital Content',
        items: [
          'Music video concepts and production.',
          'Video editing and post-production.',
          'Promotional videos.',
          'Social media videos and short-form content.',
          'YouTube visuals and thumbnails.',
          'Artist presentations and promotional materials.',
          'Digital content creation.',
        ],
      },
    ],
    closing:
      'We can create a complete professional online identity for an artist, from the logo and artwork to a fully functioning artist website.',
    ctaLabel: 'START A CREATIVE PROJECT',
    enquiryPathway: 'creative',
    enquiryQueryParam: 'Website Design & Creative Services',
    image: divCreativeImg,
    imageAlt:
      'Creative direction interior workstation featuring website layouts, album cover artwork mockups, color swatches, drawing tablet and vinyl sleeve proofs',
  },
  {
    id: 'music-marketing',
    num: '05',
    title: 'Music Marketing & Promotion',
    headline: 'Make Your Music Heard.',
    intro: [
      'Releasing music is only the beginning. We help artists and labels build visibility, create awareness and present their releases professionally.',
    ],
    bulletGroups: [
      {
        heading: 'Marketing & Promotion Services',
        items: [
          'Release marketing strategy.',
          'Digital promotional campaigns.',
          'Social media content and campaign support.',
          'Promotional graphics and teaser content.',
          'Release rollout planning.',
          'Streaming platform presentation and optimisation.',
          'Press kits and promotional biographies.',
          'YouTube and video release promotion.',
          'Email and newsletter campaign materials.',
          'Artist positioning and audience communication.',
          'Support for independent label and single launches.',
        ],
      },
    ],
    ctaLabel: 'DISCUSS YOUR MARKETING PROJECT',
    enquiryPathway: 'marketing',
    enquiryQueryParam: 'Music Marketing',
    image: divVideoEditImg,
    imageAlt:
      'Interior video editing and digital content workstation with dual calibrated monitors, timeline controls, studio monitors and headphones',
  },
  {
    id: 'business-media',
    num: '06',
    title: 'Music for Business & Media',
    headline: 'Sound That Represents Your Brand.',
    intro: [
      'Beyond working with artists and labels, STUDIO25 partners with businesses, hospitality brands and media projects to develop tailored music and sonic identity solutions.',
    ],
    bulletGroups: [
      {
        heading: 'Business & Media Solutions',
        items: [
          'Custom music production for brands and campaigns.',
          'Sonic branding and musical identity.',
          'Music licensing and catalogue clearance support.',
          'Background music curation for hospitality and retail.',
          'Curated playlists and seasonal soundscapes.',
          'Branded DJ mixes and audio content.',
          'Original audio for video, film and digital media.',
          'Podcast and broadcast intro/outro production.',
          'Commercial sound design and editing.',
          'Ongoing creative music consultancy for businesses.',
        ],
      },
    ],
    ctaLabel: 'DISCUSS A BUSINESS PROJECT',
    enquiryPathway: 'business',
    enquiryQueryParam: 'Business & Media Projects',
  },
  {
    id: 'entertainment-bookings',
    num: '07',
    title: 'Entertainment & Artist Bookings',
    headline: 'The Right Music. The Right Artists. The Right Atmosphere.',
    intro: [
      'STUDIO25 connects artists, DJs and venues to deliver authentic music experiences for beach clubs, hotels, restaurants, events and international hospitality spaces.',
    ],
    bulletGroups: [
      {
        heading: 'Entertainment & Booking Services',
        items: [
          'DJ and artist bookings.',
          'Access to selected STUDIO25 roster artists.',
          'Multiple-artist lineups and event curation.',
          'Curated DJ programming for venues and seasons.',
          'Beach club and poolside sunset sessions.',
          'Hotel, lounge and restaurant music concepts.',
          'Private events and brand launch entertainment.',
          'International guest DJ appearances.',
          'Collaboration between artists and hospitality partners.',
          'Event music direction and atmosphere planning.',
          'Tailored booking recommendations for your venue.',
        ],
      },
    ],
    ctaLabel: 'BOOK AN ARTIST',
    enquiryPathway: 'bookings',
    enquiryQueryParam: 'Artist Bookings & Entertainment',
  },
];

export const MUSIC_JOURNEY_STAGES: JourneyStage[] = [
  {
    num: '01',
    title: 'CREATE',
    description: 'Develop ideas, write, record and produce music.',
    href: '/services#music-production',
  },
  {
    num: '02',
    title: 'DEVELOP',
    description: 'Build artists, identities, brands and musical direction.',
    href: '/services#artist-development',
  },
  {
    num: '03',
    title: 'DESIGN',
    description: 'Create artwork, websites, visuals and video content.',
    href: '/services#creative-media',
  },
  {
    num: '04',
    title: 'RELEASE',
    description: 'Prepare, manage and distribute music worldwide.',
    href: '/services#record-labels',
  },
  {
    num: '05',
    title: 'PROMOTE',
    description: 'Build visibility and connect music with audiences.',
    href: '/services#music-marketing',
  },
  {
    num: '06',
    title: 'CONNECT',
    description: 'Bring artists, venues, businesses and opportunities together.',
    href: '/services#entertainment-bookings',
  },
];

export const WHY_STUDIO25_FACTS: WhyStudio25Item[] = [
  {
    num: '01',
    title: '25+ years of experience',
    detail: 'Hands-on experience across music production, DJ culture, labels and the international music industry.',
  },
  {
    num: '02',
    title: 'Established in 2008',
    detail: 'A long-standing independent music company built on consistency, craftsmanship and direct relationships.',
  },
  {
    num: '03',
    title: 'Own family of record labels',
    detail: 'TWNTY5 Records, Funky Gorilla Records, B8 Music, MIM Music, Peppermint Records and Relex Music.',
  },
  {
    num: '04',
    title: '145 releases and counting',
    detail: 'An active, growing international catalogue delivered across major streaming and download stores.',
  },
  {
    num: '05',
    title: 'Music production & creative capabilities',
    detail: 'End-to-end production, mixing, mastering, branding, artwork, websites, EPKs and video content.',
  },
  {
    num: '06',
    title: 'International artist & industry network',
    detail: 'Connecting artists, producers, labels, venues and partners across Amsterdam, Ibiza and worldwide.',
  },
  {
    num: '07',
    title: 'Music, media & entertainment under one roof',
    detail: 'Seven integrated divisions working together without fragmented agencies or handoffs.',
  },
  {
    num: '08',
    title: 'Personal & collaborative approach',
    detail: 'Direct communication with people who understand your music, your identity and your long-term goals.',
  },
];

export const WHY_STUDIO25_KEY_STATS: { value: string; label: string }[] = [
  { value: '25+', label: 'Years of experience' },
  { value: '2008', label: 'Established' },
  { value: '6', label: 'Record labels' },
  { value: '145+', label: 'Releases and counting' },
];

export interface AudiencePathwayAction {
  label: string;
  href: string;
  primary?: boolean;
}

export interface AudiencePathway {
  id: string;
  num: string;
  audience: string;
  headline: string;
  intro: string;
  relatedLinks: { label: string; href: string }[];
  actions: AudiencePathwayAction[];
}

export const WORK_WITH_US_PATHWAYS: AudiencePathway[] = [
  {
    id: 'artists-producers',
    num: '01',
    audience: 'Artists & Producers',
    headline: 'Turn your track or project into a release.',
    intro:
      'Whether you have a rough demo waiting to be finished, an unreleased track ready for A&R review, or you are ready to build a consistent artist identity, start here and tell us where your music is heading.',
    relatedLinks: [
      { label: 'Music Production', href: '/services#music-production' },
      { label: 'Artist Development', href: '/services#artist-development' },
      { label: 'Record Labels', href: '/services#record-labels' },
    ],
    actions: [
      {
        label: 'Submit Your Demo',
        href: '/contact?type=Record%20Label%20%2F%20Demo%20Submission',
        primary: true,
      },
      {
        label: 'Request Production Services',
        href: '/contact?type=Music%20Production',
      },
      {
        label: 'Discuss a Music Project',
        href: '/contact?type=Artist%20Development',
      },
    ],
  },
  {
    id: 'labels-companies',
    num: '02',
    audience: 'Record Labels & Music Companies',
    headline: 'Expand your release pipeline and support.',
    intro:
      'Need dependable release coordination, worldwide digital delivery, visual assets or promotional rollout alongside your own team? We work alongside independent labels and music companies on single releases and long-term catalogues.',
    relatedLinks: [
      { label: 'Labels & Distribution', href: '/services#record-labels' },
      { label: 'Music Marketing', href: '/services#music-marketing' },
    ],
    actions: [
      {
        label: 'Enquire About Label Services',
        href: '/contact?type=Record%20Label%20%2F%20Demo%20Submission',
        primary: true,
      },
      {
        label: 'Discuss a Website or Design Project',
        href: '/contact?type=Website%20Design%20%26%20Creative%20Services',
      },
    ],
  },
  {
    id: 'businesses-brands',
    num: '03',
    audience: 'Businesses & Brands',
    headline: 'Bring sound, identity and media together.',
    intro:
      'If your brand, hospitality group or media project needs custom music, a sonic identity, a new website, graphic design or video content, share your goals and timeline and we will shape a practical proposal around them.',
    relatedLinks: [
      { label: 'Music for Business & Media', href: '/services#business-media' },
      { label: 'Creative Design, Websites & Media', href: '/services#creative-media' },
    ],
    actions: [
      {
        label: 'Discuss a Website or Design Project',
        href: '/contact?type=Website%20Design%20%26%20Creative%20Services',
        primary: true,
      },
      {
        label: 'Get in Touch',
        href: '/contact?type=Business%20%26%20Media%20Projects',
      },
    ],
  },
  {
    id: 'venues-events',
    num: '04',
    audience: 'Venues & Event Organisers',
    headline: 'Book the right artists and sound for your space.',
    intro:
      'Planning a seasonal residency, club night, beach club sunset session, hotel concept or private event? Request selected roster artists, multiple-artist lineups or curated DJ programming tailored to your venue.',
    relatedLinks: [
      { label: 'Entertainment & Artist Bookings', href: '/services#entertainment-bookings' },
    ],
    actions: [
      {
        label: 'Make a DJ or Artist Booking',
        href: '/contact?type=Artist%20Bookings%20%26%20Entertainment',
        primary: true,
      },
    ],
  },
  {
    id: 'creative-partners',
    num: '05',
    audience: 'Creative & Industry Partners',
    headline: 'Collaborate on projects that connect talent.',
    intro:
      'We welcome songwriters, vocalists, visual designers, filmmakers, promoters, agencies and management teams looking to co-create releases, campaigns or ongoing cross-border music partnerships.',
    relatedLinks: [
      { label: 'Creative & Media', href: '/services#creative-media' },
      { label: 'Music Marketing', href: '/services#music-marketing' },
    ],
    actions: [
      {
        label: 'Explore a Partnership',
        href: '/contact?type=Business%20%26%20Media%20Projects',
        primary: true,
      },
    ],
  },
];

export const WORK_WITH_US_STEPS: { num: string; title: string; detail: string }[] = [
  {
    num: '01',
    title: 'Choose your starting point',
    detail: 'Pick the pathway above that matches what you are building — or use the quick desk below.',
  },
  {
    num: '02',
    title: 'Share a focused brief',
    detail: 'Send a demo link, project goal, website reference or event date using only the questions relevant to you.',
  },
  {
    num: '03',
    title: 'Direct conversation',
    detail: 'We review every enquiry personally and reply with next steps, availability and how we can move forward.',
  },
];

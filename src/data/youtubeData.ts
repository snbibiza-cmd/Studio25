import liveFeed from 'virtual:studio25-youtube';

export interface YouTubeVideoItem {
  id: string;
  title: string;
  publishedAt: string;
  url: string;
  thumbnail: string;
  views: number;
  isShort: boolean;
  description: string;
}

export interface YouTubeChannelInfo {
  id: string;
  handle: string;
  name: string;
  url: string;
  subscribeUrl: string;
  avatar: string;
  subscribersText: string;
  description: string;
}

export const FALLBACK_YOUTUBE_CHANNEL: YouTubeChannelInfo = {
  "id": "UCnk97M9VmHhEfX5Jq_GFsmg",
  "handle": "@Studio25music",
  "name": "Studio 25 Music",
  "url": "https://www.youtube.com/@Studio25music",
  "subscribeUrl": "https://www.youtube.com/@Studio25music?sub_confirmation=1",
  "avatar": "https://yt3.googleusercontent.com/MCXMgLamzfSWLLCe2nCf42jAf6hSf1_hJbGccztS_FRqjen-T-x5T6NHaZUT_LdpMx4ySVhj=s900-c-k-c0x00ffffff-no-rj",
  "subscribersText": "56 subscribers",
  "description": "Welcome to Studio 25 Music – discover electronic music, new releases, music videos and artists across our five independent record labels from House and Deep House to EDM, Tech and Dance music."
};

export const FALLBACK_YOUTUBE_VIDEOS: YouTubeVideoItem[] = [
  {
    "id": "PUYtku3Gzgw",
    "title": "Wait for the drop… 🎧 Waiting for You #edm #dancemusic",
    "publishedAt": "2026-12-12T00:51:48+00:00",
    "url": "https://www.youtube.com/shorts/PUYtku3Gzgw",
    "thumbnail": "https://i.ytimg.com/vi/PUYtku3Gzgw/hqdefault.jpg",
    "views": 92,
    "isShort": true,
    "description": ""
  },
  {
    "id": "TCPOpeXRrgo",
    "title": "Waiting for You — Brendan Kinsella | Just Dennis",
    "publishedAt": "2026-12-10T02:36:31+00:00",
    "url": "https://www.youtube.com/shorts/TCPOpeXRrgo",
    "thumbnail": "https://i.ytimg.com/vi/TCPOpeXRrgo/hqdefault.jpg",
    "views": 445,
    "isShort": true,
    "description": "Waiting For You\nOur new release is out now — Brendan Kinsella | Just Dennis.\nListen to the full song here: \nFollow for more music from Studio25."
  },
  {
    "id": "x1iq2---5zA",
    "title": "Waiting For You – Just Dennis | Brendan Kinsella | Dance | EDM",
    "publishedAt": "2026-12-09T05:42:16+00:00",
    "url": "https://www.youtube.com/watch?v=x1iq2---5zA",
    "thumbnail": "https://i.ytimg.com/vi/x1iq2---5zA/hqdefault.jpg",
    "views": 143,
    "isShort": false,
    "description": "**Waiting For You** is an emotional dance track combining melodic piano breakdowns, atmospheric synths and powerful electronic beats.\n\nA track about memories, connection and never giving up on someone. From emotional melodies to an uplifting dancefloor build-up, Waiting For You brings together emotion and energy.\n\n🎧 **LISTEN ON SPOTIFY:**\nhttps://open.spotify.com/album/5mXpfWNQvhzBOoVYpPHghO\n\n▶ **SUBSCRIBE TO SOUNDS BY STUDIO 25:**\nhttps://www.youtube.com/@Studio25music\n\n**CREDITS**\n\nArtist: Brendan Kinsella – Just Dennis  \nVideo Creation & Editing: Nanda Finardi\n\n**LYRICS**\n\n[Intro]\n(waiting for you...)\n\n[Verse 1]\nWhen the sun goes down...\nAnd the lights go out...\nI'll be waiting for you\n\n[Build]\nWhen you close your eyes...\nRemember those nights...\nI still care... I'm waiting for you\n\n[Dramatic Pause]\n\n[Chorus]\nWaiting for you...\nWaiting for you...\n\n[Verse 2]\nWhen the sun goes down...\nAnd the lights go out...\nI'll be waiting for you\n\nWhen you close your eyes...\nAnd you feel those nights...\nI still care... I'm waiting for you\n\n[Dramatic Pause]\n\n[Breakdown]\nWhen the sun goes down...\nI'll be waiting for you\n\n[Final Build]\nWhen you close your eyes...\nRemember our nights...\nI'll always care... I'm waiting for you\n\n[Final Chorus]\nWaiting for you...\nWaiting for you...\nWaiting for you...\n\n[Outro]\n(waiting for you...)\n\n#WaitingForYou #ProgressiveHouse #EDM #JustDennis #DanceMusic"
  },
  {
    "id": "X0Yfhk2B1K8",
    "title": "Wait for the chorus… 🎄 What does Christmas mean to YOU? #christmas #christmasdreams #xmas",
    "publishedAt": "2026-12-09T02:40:50+00:00",
    "url": "https://www.youtube.com/shorts/X0Yfhk2B1K8",
    "thumbnail": "https://i.ytimg.com/vi/X0Yfhk2B1K8/hqdefault.jpg",
    "views": 14,
    "isShort": true,
    "description": "What does Christmas mean to YOU? 🎄✨\nListen to the full song \"What Does Christmas Mean to You?\" by Brendan & Dennis — tap the linked video above the title!\n\nWritten by Brendan Kinsella | Produced by Just Dennis (TWNTY5 Records)\n\n#ChristmasSong #ChristmasMusic #NewChristmasSong #HolidayMusic #Shorts"
  },
  {
    "id": "A2BMXcnEWtc",
    "title": "REGENERATE – Brendan Kinsella & Just Dennis",
    "publishedAt": "2026-12-05T03:40:06+00:00",
    "url": "https://www.youtube.com/shorts/A2BMXcnEWtc",
    "thumbnail": "https://i.ytimg.com/vi/A2BMXcnEWtc/hqdefault.jpg",
    "views": 355,
    "isShort": true,
    "description": "It's time to stand tall, speak out and REGENERATE.\n\nA powerful new Melodic House anthem by Brendan Kinsella & Just Dennis.\n\nWatch the full video and stream everywhere.\n\n#REGENERATE #BrendanKinsella #JustDennis #MelodicHouse #NewMusic"
  },
  {
    "id": "j0vRtXr6WRg",
    "title": "REGENERATE (Melodic House / EDM) BRENDAN KINSELLA - JUST DENNIS",
    "publishedAt": "2026-12-03T12:35:42+00:00",
    "url": "https://www.youtube.com/watch?v=j0vRtXr6WRg",
    "thumbnail": "https://i.ytimg.com/vi/j0vRtXr6WRg/hqdefault.jpg",
    "views": 248,
    "isShort": false,
    "description": "It’s time to stand tall, speak out, and REGENERATE.\nThis track delivers a powerful message about resilience, energy, and finding your voice in a world that never stands still. When everything around you feels like it’s tumbling down, it’s time to find your strength, move forward, and regenerate. Driven by energetic melodic house, rich electronic textures, and uplifting dance grooves, REGENERATE brings an unforgettable message straight to the dancefloor.\nTurn it up. Feel the energy. REGENERATE.\n━━━━━━━━━━━━━━━\n🎧 STREAM / DOWNLOAD\n━━━━━━━━━━━━━━━\nSpotify: spotify.com\nApple Music: apple.com\nBeatport: https://www.beatport.com/release/regenerate/7641796\n━━━━━━━━━━━━━━━\n💿 CREDITS & RELEASE INFO\n━━━━━━━━━━━━━━━\nArtists: Brendan Kinsella & Just Dennis\nTrack: Regenerate\nLabel: Studio 25\nGenre: Melodic House / EDM\nRelease Year: 2026\nVideo Editing: Nanda Finardi\n━━━━━━━━━━━━━━━\n💬 JOIN THE CONVERSATION\n━━━━━━━━━━━━━━━\n\nIf you enjoyed the track, please support the channel:\n👍 LIKE the video\n💬 COMMENT below\n🔔 SUBSCRIBE to Sounds by Studio 25\n📲 SHARE it with your friends\n━━━━━━━━━━━━━━━\n📝 LYRICS – REGENERATE\n━━━━━━━━━━━━━━━\n[Verse 1]\nThe darkness falls\nOn a brighter day\nAnd you feel your pulse regenerate\nAnd then you're standing tall\nAnd you're speaking out\nAbout the broken wall\nThat keeps stumbling down\n[Verse 2]\nThe darkness falls\nOn a brighter day\nAnd you feel your pulse regenerate\nAnd then you're standing tall\nAnd you're speaking out\nIt's talkin' 'bout the world\nThat's stumbling down\n[Verse 3]\nAnd the darkness falls\nOn a brighter day\nAnd you feel your pulse regenerate\nAnd then you're standing tall\nAnd you're speaking out\nAbout the broken wall\nThat keeps stumbling down\n[Verse 4]\nAnd the darkness falls\nOn a brighter day\nAnd you feel your pulse regenerate\nAnd then you're standing tall\nAnd you're speaking out\nAbout the broken wall\nThat keeps stumbling down\n[Verse 5 / Outro]\nAnd the darkness falls\nOn a brighter day\nAnd you feel your pulse regenerate\nAnd then you're standing tall\nAnd you're speaking out\nAbout the broken wall\nThat keeps stumbling down\nOh, it keeps tumbling down\nThe broken wall keeps tumbling, tumbling down\nTumbling down, tumbling down\nWe're tumbling down\nWe're tumbling down\nWe're tumbling down\nYeah, we're tumbling down\n━━━━━━━━━━━━━━━\nIndependent music. Professional production. New sounds.\n#MelodicHouse #EDM #Studio25 #BrendanKinsella #JustDennis #Regenerate"
  },
  {
    "id": "WxD8cb1q4Gc",
    "title": "What Does Christmas Mean to You? (Feel-Good Christmas Song) Brendan & Dennis",
    "publishedAt": "2026-11-24T17:00:10+00:00",
    "url": "https://www.youtube.com/watch?v=WxD8cb1q4Gc",
    "thumbnail": "https://i.ytimg.com/vi/WxD8cb1q4Gc/hqdefault.jpg",
    "views": 252,
    "isShort": false,
    "description": "What Does Christmas Mean to You? – Brendan & Dennis | Original Christmas Song 2026\n\nA feel-good original Christmas song celebrating family, love, friendship, giving and the memories that make Christmas special. Join us for a little Christmas magic with a snowy village and a song that brings everyone together.\n\nChristmas means something different to everyone. It's about the people we love, the moments we share, and the memories we carry with us.\n\nWhat does Christmas mean to YOU? Tell us in the comments – we'd love to hear your story.\n\n🎵 Listen, share, and add \"What Does Christmas Mean to You?\" to your Christmas playlist.\n\nBrendan & Dennis – What Does Christmas Mean to You? (Official Christmas Song 2026)\n\n#ChristmasSong #OriginalChristmasSong #BrendanAndDennis #Christmas2026 #ChristmasMusic"
  },
  {
    "id": "4l0O16w4soQ",
    "title": "𝗔‑𝗵𝗮 – 𝗧𝗮𝗸𝗲 𝗢𝗻 𝗠𝗲  (𝗧𝗿𝗼𝗽𝗶𝗰𝗮𝗹 𝗛𝗼𝘂𝘀𝗲 𝗦𝘂𝗺𝗺𝗲𝗿 𝗥𝗲𝗺𝗶𝘅)",
    "publishedAt": "2026-06-01T12:54:03+00:00",
    "url": "https://www.youtube.com/shorts/4l0O16w4soQ",
    "thumbnail": "https://i.ytimg.com/vi/4l0O16w4soQ/hqdefault.jpg",
    "views": 396,
    "isShort": true,
    "description": "𝗔‑𝗵𝗮 – 𝗧𝗮𝗸𝗲 𝗢𝗻 𝗠𝗲  - Tropical House Summer Remix of the iconic Take On Me by A‑ha.\n\n#tropicalhouse #deephousemix #studio25 #80s90s #AHA"
  },
  {
    "id": "aI2nR0SdSCo",
    "title": "𝗥𝘂𝗻𝗻𝗶𝗻𝗴 𝗨𝗽 𝗧𝗵𝗮𝘁 𝗛𝗶𝗹𝗹 - Tropical DeepHouse Remix",
    "publishedAt": "2026-05-24T06:39:16+00:00",
    "url": "https://www.youtube.com/shorts/aI2nR0SdSCo",
    "thumbnail": "https://i.ytimg.com/vi/aI2nR0SdSCo/hqdefault.jpg",
    "views": 187,
    "isShort": true,
    "description": "𝗥𝘂𝗻𝗻𝗶𝗻𝗴 𝘂𝗽 𝘁𝗵𝗮𝘁 𝗵𝗶𝗹𝗹\nTropical DeepHouse Remix\n\n🎧 Listen • Relax • Escape  \nNew mixes and reworks every week on Sounds by Studio 25.\n\n💙 Support the channel  \nLike, comment where you're listening from & subscribe for more tropical deep house\n\n#deephouse #tropicalhouse #chillhouse"
  },
  {
    "id": "YxeTgKzWKrk",
    "title": "Kate Bush – Running Up That Hill (Just Dennis Deep House Remix) 🌴 | Tropical Chill House",
    "publishedAt": "2026-05-21T06:00:24+00:00",
    "url": "https://www.youtube.com/watch?v=YxeTgKzWKrk",
    "thumbnail": "https://i.ytimg.com/vi/YxeTgKzWKrk/hqdefault.jpg",
    "views": 231,
    "isShort": false,
    "description": "An iconic 80s masterpiece, reimagined through the sound of modern deep house.\n\n**Just Dennis – Running Up That Hill (Deep House Remix)** transforms Kate Bush's legendary song into an atmospheric electronic journey, blending warm basslines, dreamy synths, smooth house grooves and a sun-soaked melodic atmosphere.\n\nPreserving the emotional intensity and timeless spirit of the original, this rework brings a fresh perspective with a laid-back tropical and deep house feel.\n\nA beautiful soundtrack for golden sunsets, long summer drives and moments of escape. 🌴\n\n🎧 **Perfect for:**\n• Sunset sessions and beach days\n• Tropical and deep house playlists\n• Summer evenings and late-night drives\n• Relaxing and chill electronic sessions\n• Fans of iconic 80s music\n\n💬 What classic should Just Dennis reimagine next?\n\n🔔 Subscribe to Sounds by Studio25 for more original productions, remixes and electronic music:\n\nhttps://www.youtube.com/@Studio25music\n\n**Remix Production:** Just Dennis  \n**Channel:** Sounds by Studio25\n\n#JustDennis #RunningUpThatHill #KateBush #DeepHouse #TropicalHouse #ChillHouse #80sRemix #SoundsbyStudio25"
  },
  {
    "id": "LM3P0WWI658",
    "title": "Beach Day Lagoon – Nostalgic Tropical Chill House Mix 🌴 | 80s & 90s Remixes (106 min)",
    "publishedAt": "2026-05-16T10:00:34+00:00",
    "url": "https://www.youtube.com/watch?v=LM3P0WWI658",
    "thumbnail": "https://i.ytimg.com/vi/LM3P0WWI658/hqdefault.jpg",
    "views": 868,
    "isShort": false,
    "description": "A tropical deep house journey with iconic remixes from the 80s & 90s — blended into a warm, sunset-ready Beach Day vibe. Smooth grooves, nostalgic vocals, and a dreamy lagoon atmosphere. Perfect for chilling, working, driving or escaping into summer 💙\n\nThis 106-minute mix blends modern deep house with timeless melodies from artists like Kate Bush, Michael Jackson, Sade, Snap and Cyndi Lauper. Beach Day Lagoon creates a dreamy, relaxing and uplifting atmosphere that transports you to a sunny lagoon.\n\n🎧 Perfect for:\n• beach days & summer vibes\n• sunsets & evening drives\n• studying & focusing\n• driving & road trips\n• chill sessions & summer playlists\n• fans of nostalgic remixes\n\n💬 Which 80s or 90s classic would you like to hear in a future mix? Let me know in the comments!\n\n🔔 Subscribe for more tropical & deep house mixes: https://www.youtube.com/@Studio25music\n\n#tropicalhouse #deephousemix #summermix #80smusic #90smusic #nostalgia #beachvibes #sunsetvibes #chillhouse #deephouse #studymusic #drivingsongs #summervibes #remix #lagoonvibes #feelgoodmusic #electronicmusic #SoundsbyStudio25 #summerplaylist #chillmix"
  },
  {
    "id": "FCaoFcSF4OI",
    "title": "Toto – Africa (Just Dennis Tropical House Remix) 🌴 | Deep House • Summer Vibes",
    "publishedAt": "2026-05-08T12:05:29+00:00",
    "url": "https://www.youtube.com/watch?v=FCaoFcSF4OI",
    "thumbnail": "https://i.ytimg.com/vi/FCaoFcSF4OI/hqdefault.jpg",
    "views": 1347,
    "isShort": false,
    "description": "Take a legendary classic and give it a fresh island-inspired twist.\n\n**Just Dennis – Africa (Tropical House Remix)** reimagines Toto's iconic hit with smooth deep house grooves, warm tropical percussion and sun-soaked melodies.\n\nBlending nostalgic 80s magic with modern electronic production, this feel-good rework is made for golden sunsets, beach clubs, poolside sessions and unforgettable summer nights.\n\nClose your eyes, feel the rhythm and let the music take you somewhere beautiful. 🌴☀️\n\n🎧 **Perfect for:**\n- Beach clubs & poolside sessions\n- Sunset drinks & summer parties\n- Tropical and deep house playlists\n- Road trips & relaxed daytime listening\n- Fans of 80s classics and modern house music\n\n**Artist:** Just Dennis  \n**Channel:** Sounds by Studio25\n\n💬 What's your favourite classic you'd love to hear reworked?\n\n🔔 Subscribe to Sounds by Studio25 for more electronic music, house reworks and fresh sounds:\n\nhttps://www.youtube.com/@Studio25music\n\n#JustDennis #Africa #Toto #TropicalHouse #DeepHouse #HouseMusic #SummerVibes #ChillHouse #SoundsbyStudio25"
  },
  {
    "id": "wgVzhHKC7M0",
    "title": "Beach Day – Tropical Chill House Mix 🌴 | Summer Vibes & Deep House Grooves",
    "publishedAt": "2026-04-26T21:36:40+00:00",
    "url": "https://www.youtube.com/watch?v=wgVzhHKC7M0",
    "thumbnail": "https://i.ytimg.com/vi/wgVzhHKC7M0/hqdefault.jpg",
    "views": 663,
    "isShort": false,
    "description": "A smooth tropical chill house mix packed with warm summer vibes, deep house grooves, and feel-good energy. Let the rhythm carry you away to sandy shores, golden sunsets, and endless beach days.\n\nThis mix blends modern deep house with tropical percussion and uplifting melodies — perfect for relaxing, working, or escaping into a sunny state of mind.\n\n🎧 Perfect for:\n• beach days & poolside relaxation\n• sunset sessions & summer parties\n• studying & focusing\n• driving & road trips\n• chill & deep house playlists\n• summer vibes & island dreaming\n\n💬 What's your favorite summer memory? Share it in the comments!\n\n🔔 Subscribe for more tropical & deep house mixes: https://www.youtube.com/@Studio25music\n\n#tropicalhouse #chillhouse #deephouse #summermix #beachvibes #sunsetvibes #summervibes #studymusic #drivingsongs #chillmusic #feelgoodmusic #housemusic #electronicmusic #summerplaylist #islandvibes #relaxingmusic #beachday #SoundsbyStudio25 #summergrooves #chillvibes"
  }
];

function mergeYouTubeVideos(): YouTubeVideoItem[] {
  const byId = new Map<string, YouTubeVideoItem>();
  for (const item of FALLBACK_YOUTUBE_VIDEOS) {
    byId.set(item.id, item);
  }
  if (Array.isArray(liveFeed?.videos)) {
    for (const item of liveFeed.videos) {
      if (!item?.id) continue;
      const existing = byId.get(item.id);
      byId.set(item.id, {
        ...(existing ?? item),
        ...item,
        views: item.views > 0 ? item.views : existing?.views ?? 0,
        description: item.description || existing?.description || '',
      });
    }
  }
  return Array.from(byId.values()).sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export const YOUTUBE_CHANNEL: YouTubeChannelInfo = FALLBACK_YOUTUBE_CHANNEL;
export const YOUTUBE_VIDEOS: YouTubeVideoItem[] = mergeYouTubeVideos();

export function formatYouTubeDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function formatYouTubeViews(views: number): string {
  if (!Number.isFinite(views) || views <= 0) return 'New upload';
  if (views >= 1000) {
    const formatted = views >= 10000 ? Math.round(views / 1000).toString() : (views / 1000).toFixed(1).replace(/\.0$/, '');
    return `${formatted}K views`;
  }
  return `${views} ${views === 1 ? 'view' : 'views'}`;
}


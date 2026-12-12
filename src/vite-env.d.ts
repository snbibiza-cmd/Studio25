/// <reference types="vite/client" />

declare module 'virtual:studio25-artwork' {
  const artworkManifest: Record<string, string>;
  export default artworkManifest;
}

declare module 'virtual:studio25-youtube' {
  export interface VirtualYouTubeVideo {
    id: string;
    title: string;
    publishedAt: string;
    url: string;
    thumbnail: string;
    views: number;
    isShort: boolean;
    description: string;
  }

  const youtubeFeed: {
    videos: VirtualYouTubeVideo[] | null;
    fetchedAt: string | null;
  };
  export default youtubeFeed;
}


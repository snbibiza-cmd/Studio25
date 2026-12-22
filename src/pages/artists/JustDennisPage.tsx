import React from 'react';
import { PreviewState } from '../../lib/audioPreview';
import { ArtistEpkConfig, ArtistProfileTemplate } from './ArtistProfileTemplate';

interface JustDennisPageProps {
  onNavigate: (to: string) => void;
  preview: PreviewState;
  onTogglePlay: (id: string) => void;
}

const JUST_DENNIS_EPK: ArtistEpkConfig = {
  artistId: 'just-dennis',
  accentBg: 'teal',
  roleLabel: 'Founder & Main Artist',
  locationLine: 'Amsterdam · Ibiza · Beyond',
  experienceLine: '25+ years in music · 12 years in Ibiza club culture',
  introParagraphs: [
    'Just Dennis is the founder of Studio 25 and a DJ and producer moving fluidly across Tech House, Melodic House, Funky House and Dance-Pop.',
    'With 25+ years in music and 12 years rooted in Ibiza club culture, his sets and productions balance warm groove, vocal energy and peak-time clarity — from Amsterdam, through Ibiza, to beyond.',
  ],
  liveSetsNote:
    'Selected DJ sets and mixes from @Studio25music featuring sunset sessions, beach club programming and club energy.',
  liveSets: [
    {
      title: 'Beach Day Lagoon — Full DJ Mix',
      subtitle: 'Chill & Sunset House Mix · YouTube',
      url: 'https://www.youtube.com/watch?v=LM3P0WWI658',
    },
    {
      title: 'Waiting For You — Official Video Edit',
      subtitle: 'Single & Visual · @Studio25music',
      url: 'https://www.youtube.com/watch?v=x1iq2---5zA',
    },
  ],
  pressKitNote:
    'Press photos, logos, biographies and technical rider details for promoters and media.',
  bookingEmail: 'TWNTY5records@gmail.com',
};

export const JustDennisPage: React.FC<JustDennisPageProps> = ({
  onNavigate,
  preview,
  onTogglePlay,
}) => (
  <ArtistProfileTemplate
    config={JUST_DENNIS_EPK}
    onNavigate={onNavigate}
    preview={preview}
    onTogglePlay={onTogglePlay}
  />
);

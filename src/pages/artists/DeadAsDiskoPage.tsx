import React from 'react';
import { PreviewState } from '../../lib/audioPreview';
import { ArtistEpkConfig, ArtistProfileTemplate } from './ArtistProfileTemplate';

interface DeadAsDiskoPageProps {
  onNavigate: (to: string) => void;
  preview: PreviewState;
  onTogglePlay: (id: string) => void;
}

const DEAD_AS_DISKO_EPK: ArtistEpkConfig = {
  artistId: 'dead-as-disko',
  accentBg: 'cornflower',
  roleLabel: 'Main Artist',
  locationLine: 'Amsterdam · Ibiza · Beyond',
  introParagraphs: [
    'Dead As Disko is a club and disco house project built for high-energy dancefloors across Disco House, Funky Club House and Nu Disco.',
    'Driven by uplifting grooves, classic vocal reworks and tight club percussion, the project delivers high-rotation records across streaming platforms and international DJ sets.',
  ],
  collaborators: ['Miss Arias', 'Nari', 'Steve Tosi', 'Tom Silver', '42nd Crew'],
  knownFor: 'High-rotation reworks with Richard Grey, Robin S, Nari and Steve Tosi.',
  highlightsTitle: 'Beatport Top 10',
  highlightsList: [
    'Show Me Love (2021 Disco Rework) feat. Robin S',
    "Just Won't Do",
    'Earned It',
    'Destiny',
    'Baiana',
    'Fafi',
    'Good Feeling',
    'Like That',
    'Wanna See You Work',
    'About You Now',
  ],
  liveSetsNote:
    'Live sets and recorded club mixes for Dead As Disko are coming soon.',
  pressKitNote:
    'Press photos and logo assets for Dead As Disko are currently being updated — request files directly from the booking desk.',
  bookingEmail: 'TWNTY5records@gmail.com',
};

export const DeadAsDiskoPage: React.FC<DeadAsDiskoPageProps> = ({
  onNavigate,
  preview,
  onTogglePlay,
}) => (
  <ArtistProfileTemplate
    config={DEAD_AS_DISKO_EPK}
    onNavigate={onNavigate}
    preview={preview}
    onTogglePlay={onTogglePlay}
  />
);

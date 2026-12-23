import React, { useEffect, useId, useState } from 'react';
import artworkManifest from 'virtual:studio25-artwork';
import { hashSeed } from '../data/studioData';

function lookupManifestEntry(path?: string | null): string | null {
  if (!path) return null;
  if (/^https?:\/\//i.test(path) || path.startsWith('/assets/')) {
    return path;
  }
  const cleaned = path
    .replace(/^\/?STUDIO25-ARTWORK\//i, '')
    .replace(/^\/+/, '');
  const lower = cleaned.toLowerCase();
  const noExt = lower.replace(/\.[a-z0-9]+$/i, '');
  return artworkManifest[lower] || artworkManifest[noExt] || null;
}

function resolveArtworkSrc(
  artwork?: string | null,
  fallbackArtwork?: string | null,
  cat?: string | null
): string | null {
  const byArt = lookupManifestEntry(artwork);
  if (byArt) return byArt;
  if (cat) {
    const byCat = lookupManifestEntry(`art/${cat}.jpg`);
    if (byCat) return byCat;
  }
  return lookupManifestEntry(fallbackArtwork);
}

const PALETTES: [string, string, string][] = [
  ['#063439', '#6394d0', '#e18767'],
  ['#2B3338', '#ffffff', '#e18767'],
  ['#1E2428', '#D3DDE1', '#C8AF88'],
  ['#2C3034', '#ffffff', '#e18767'],
  ['#33393E', '#6394d0', '#DFCEB2'],
  ['#23282D', '#E4DDD0', '#e18767'],
];

function rngFrom(seed: number) {
  let s = seed || 1;
  return () => {
    s ^= s << 13;
    s >>>= 0;
    s ^= s >>> 17;
    s ^= s << 5;
    s >>>= 0;
    return s / 4294967296;
  };
}

function wrapText(text: string, maxChars: number, maxLines: number): string[] {
  const words = String(text).split(/\s+/);
  const lines: string[] = [];
  let cur = '';
  for (let i = 0; i < words.length; i++) {
    const t = (cur ? cur + ' ' : '') + words[i];
    if (t.length <= maxChars) cur = t;
    else {
      if (cur) lines.push(cur);
      cur = words[i];
    }
  }
  if (cur) lines.push(cur);
  if (lines.length > maxLines) {
    const sliced = lines.slice(0, maxLines);
    sliced[maxLines - 1] = sliced[maxLines - 1].replace(/[\s,.]+$/, '') + '\u2026';
    return sliced;
  }
  return lines;
}

interface CoverProps {
  title: string;
  artist?: string | null;
  label?: string | null;
  date?: string | null;
  cat?: string | null;
  artwork?: string | null;
  fallbackArtwork?: string | null;
  colors?: [string, string];
  className?: string;
}

export const ReleaseCoverSVG: React.FC<CoverProps> = ({
  title,
  artist,
  label,
  date,
  cat,
  artwork,
  fallbackArtwork,
  colors,
  className = 'w-full h-full',
}) => {
  const uid = useId().replace(/:/g, '');
  const resolvedArtwork = resolveArtworkSrc(artwork, fallbackArtwork, cat);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [resolvedArtwork]);

  if (resolvedArtwork && !imgFailed) {
    return (
      <img
        src={resolvedArtwork}
        alt={`Cover artwork for ${title}${artist ? ` by ${artist}` : ''}`}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`${className} object-cover block`}
      />
    );
  }

  const seed = hashSeed(`${cat || ''}|${title || ''}|${artist || ''}|${date || ''}`);
  const rnd = rngFrom(seed);
  const pal = PALETTES[seed % PALETTES.length];
  const accentPrimary = colors?.[0] || pal[2];
  const accentSecondary = colors?.[1] || pal[1];
  const variant = seed % 5;

  const gA = `gA-${uid}`;
  const gB = `gB-${uid}`;

  const len = (title || '').length;
  const fs = len <= 12 ? 44 : len <= 22 ? 36 : len <= 30 ? 30 : 25;
  const maxChars = Math.round(520 / (fs * 0.54));
  const lines = wrapText(title || '', maxChars, fs >= 36 ? 2 : 3);
  const lh = fs * 1.05;
  const baseY = 532 - (lines.length - 1) * lh;

  const renderShapes = () => {
    if (variant === 0) {
      const hy = 250 + Math.round(rnd() * 90);
      const cx = 180 + Math.round(rnd() * 240);
      const r = 56 + Math.round(rnd() * 38);
      return (
        <>
          <circle cx={cx} cy={hy - 72} r={r} fill={accentPrimary} opacity="0.58" />
          <rect y={hy} width="600" height={600 - hy} fill={accentSecondary} opacity="0.22" />
          <g stroke={pal[2]} strokeWidth="1.5" opacity="0.45" fill="none">
            <path d={`M48 ${hy + 32}h504`} />
            <path d={`M48 ${hy + 74}h504`} opacity="0.55" />
          </g>
        </>
      );
    }
    if (variant === 1) {
      return (
        <>
          <g fill="none" stroke={accentPrimary} opacity="0.52">
            {Array.from({ length: 7 }).map((_, i) => (
              <circle
                key={i}
                cx="300"
                cy="255"
                r={36 + i * 32}
                strokeWidth={i % 2 === 0 ? 1.8 : 0.9}
                opacity={(0.75 - i * 0.08).toFixed(2)}
              />
            ))}
          </g>
          <circle cx="300" cy="255" r="24" fill={pal[2]} opacity="0.88" />
        </>
      );
    }
    if (variant === 2) {
      return (
        <g fill="none" strokeLinecap="round">
          {Array.from({ length: 6 }).map((_, i) => {
            const y = 135 + i * 52;
            const amp = 28 + Math.round(rnd() * 32);
            return (
              <path
                key={i}
                d={`M-20 ${y}C120 ${y - amp} 220 ${y + amp} 340 ${y}S520 ${y - amp} 620 ${y}`}
                stroke={i % 2 === 0 ? accentPrimary : accentSecondary}
                strokeWidth={1.6 + (i % 3)}
                opacity={(0.28 + i * 0.08).toFixed(2)}
              />
            );
          })}
        </g>
      );
    }
    if (variant === 3) {
      return (
        <>
          <ellipse cx="300" cy="260" rx="210" ry="170" fill={`url(#${gB})`} opacity="0.92" />
          <circle cx="300" cy="240" r="118" fill="none" stroke={pal[2]} strokeWidth="1.4" opacity="0.6" />
          <rect x="72" y="395" width="456" height="1.2" fill={pal[2]} opacity="0.6" />
        </>
      );
    }
    return (
      <>
        <g stroke={accentSecondary} strokeWidth="1.2" opacity="0.24" fill="none">
          {Array.from({ length: 12 }).map((_, i) => {
            const x = 60 + i * 44;
            return <path key={i} d={`M${x} 90v280`} />;
          })}
        </g>
        <circle cx="300" cy="230" r="88" fill={accentPrimary} opacity="0.26" />
        <circle cx="300" cy="230" r="54" fill="none" stroke={pal[2]} strokeWidth="1.8" opacity="0.85" />
      </>
    );
  };

  return (
    <svg
      viewBox="0 0 600 640"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      role="img"
      aria-label={`Cover artwork for ${title} by ${artist || 'STUDIO25'}`}
    >
      <defs>
        <linearGradient id={gA} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={pal[0]} />
          <stop offset="55%" stopColor="#060707" />
          <stop offset="100%" stopColor="#161E25" />
        </linearGradient>
        <radialGradient id={gB} cx="50%" cy="45%" r="58%">
          <stop offset="0%" stopColor={accentPrimary} stopOpacity="0.46" />
          <stop offset="100%" stopColor={accentSecondary} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="600" height="640" fill={`url(#${gA})`} />
      <rect width="600" height="640" fill={`url(#${gB})`} opacity="0.45" />
      {renderShapes()}
      <rect width="600" height="640" fill="#181A1D" opacity="0.28" />

      <g opacity="0.92">
        <text
          x="36"
          y="46"
          fontFamily="Inter, sans-serif"
          fontSize="11"
          letterSpacing="3.2"
          fontWeight="600"
          fill="#6394d0"
        >
          {(label || 'STUDIO25').toUpperCase()}
        </text>
        {cat && (
          <text
            x="564"
            y="46"
            textAnchor="end"
            fontFamily="Inter, sans-serif"
            fontSize="11"
            letterSpacing="1.6"
            fontWeight="500"
            fill="#e18767"
          >
            {cat}
          </text>
        )}
        <rect x="36" y="58" width="32" height="1.8" fill={pal[2]} />
      </g>

      <rect
        x="18"
        y="18"
        width="564"
        height="604"
        fill="none"
        stroke="#ffffff"
        strokeWidth="0.9"
        opacity="0.18"
      />

      {lines.map((ln, idx) => (
        <text
          key={idx}
          x="36"
          y={(baseY + idx * lh).toFixed(1)}
          fontFamily="Fraunces, Georgia, serif"
          fontWeight="600"
          fontSize={fs}
          fill="#ffffff"
        >
          {ln}
        </text>
      ))}
      <text
        x="36"
        y="588"
        fontFamily="Inter, sans-serif"
        fontSize="13"
        letterSpacing="1.2"
        fontWeight="500"
        fill={pal[2]}
      >
        {artist || ''}
      </text>
    </svg>
  );
};

export const LabelMarkSVG: React.FC<{ mark: 'twnty5' | 'funky' | 'relex' | 'peppermint' | 'b8' }> = ({
  mark,
}) => {
  return (
    <svg viewBox="0 0 30 30" className="w-7 h-7" aria-hidden="true">
      {mark === 'twnty5' && (
        <>
          <rect
            x="4"
            y="4"
            width="22"
            height="22"
            rx="2"
            fill="none"
            stroke="#e18767"
            strokeWidth="1.6"
          />
          <path
            d="M9 12h8l-8 8h10"
            fill="none"
            stroke="#063439"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path d="M21 10v10" stroke="#e18767" strokeWidth="1.6" strokeLinecap="round" />
        </>
      )}
      {mark === 'funky' && (
        <>
          <circle cx="15" cy="15" r="10" fill="none" stroke="#e18767" strokeWidth="1.6" />
          <path
            d="M8 18c3-6 5 4 8-2s4 3 6-1"
            fill="none"
            stroke="#063439"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="15" cy="9" r="1.8" fill="#e18767" />
        </>
      )}
      {mark === 'relex' && (
        <>
          <circle cx="15" cy="15" r="11" fill="none" stroke="#063439" strokeWidth="1.4" />
          <circle cx="15" cy="15" r="6.5" fill="none" stroke="#e18767" strokeWidth="1.5" />
          <circle cx="15" cy="15" r="2" fill="#063439" />
        </>
      )}
      {mark === 'peppermint' && (
        <>
          <circle cx="15" cy="15" r="10.5" fill="none" stroke="#063439" strokeWidth="1.5" />
          <path
            d="M15 4.5a10.5 10.5 0 0 1 0 21 5.25 5.25 0 0 1 0-10.5 5.25 5.25 0 0 0 0-10.5z"
            fill="#e18767"
            opacity="0.85"
          />
        </>
      )}
      {mark === 'b8' && (
        <>
          <rect
            x="5"
            y="3"
            width="20"
            height="24"
            rx="4"
            fill="none"
            stroke="#063439"
            strokeWidth="1.6"
          />
          <circle cx="15" cy="11" r="4.2" fill="none" stroke="#e18767" strokeWidth="1.5" />
          <circle cx="15" cy="20" r="5" fill="none" stroke="#063439" strokeWidth="1.5" />
        </>
      )}
    </svg>
  );
};

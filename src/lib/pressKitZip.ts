// Minimal zero-dependency ZIP builder (STORE mode + CRC-32) for browser downloads

function makeCrcTable(): Uint32Array {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[i] = c >>> 0;
  }
  return table;
}

const CRC_TABLE = makeCrcTable();

function crc32(bytes: Uint8Array): number {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    crc = CRC_TABLE[(crc ^ bytes[i]) & 255] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

export interface ZipEntryInput {
  name: string;
  data: Uint8Array;
}

export function buildZipBlob(entries: ZipEntryInput[]): Blob {
  const enc = new TextEncoder();
  const localParts: Uint8Array[] = [];
  const centralParts: Uint8Array[] = [];
  let offset = 0;

  for (const entry of entries) {
    const nameBytes = enc.encode(entry.name);
    const data = entry.data;
    const sum = crc32(data);

    const localHeader = new Uint8Array(30 + nameBytes.length);
    const lv = new DataView(localHeader.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true);
    lv.setUint16(6, 2048, true); // UTF-8
    lv.setUint16(8, 0, true); // STORE
    lv.setUint16(10, 0, true);
    lv.setUint16(12, 0x5421, true);
    lv.setUint32(14, sum, true);
    lv.setUint32(18, data.length, true);
    lv.setUint32(22, data.length, true);
    lv.setUint16(26, nameBytes.length, true);
    lv.setUint16(28, 0, true);
    localHeader.set(nameBytes, 30);
    localParts.push(localHeader, data);

    const centralHeader = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(centralHeader.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 2048, true);
    cv.setUint16(10, 0, true);
    cv.setUint16(12, 0, true);
    cv.setUint16(14, 0x5421, true);
    cv.setUint32(16, sum, true);
    cv.setUint32(20, data.length, true);
    cv.setUint32(24, data.length, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint16(30, 0, true);
    cv.setUint16(32, 0, true);
    cv.setUint16(34, 0, true);
    cv.setUint16(36, 0, true);
    cv.setUint32(38, 0, true);
    cv.setUint32(42, offset, true);
    centralHeader.set(nameBytes, 46);
    centralParts.push(centralHeader);

    offset += localHeader.length + data.length;
  }

  let centralSize = 0;
  for (const c of centralParts) centralSize += c.length;

  const end = new Uint8Array(22);
  const ev = new DataView(end.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(4, 0, true);
  ev.setUint16(6, 0, true);
  ev.setUint16(8, entries.length, true);
  ev.setUint16(10, entries.length, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, offset, true);
  ev.setUint16(20, 0, true);

  const blobParts: BlobPart[] = [
    ...localParts.map((u) => new Uint8Array(u)),
    ...centralParts.map((u) => new Uint8Array(u)),
    new Uint8Array(end),
  ];
  return new Blob(blobParts, { type: 'application/zip' });
}

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
}

function studio25LogoSvg(primaryColor: string, accentColor: string): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 280" width="1200" height="280">
  <rect width="1200" height="280" fill="none"/>
  <text x="600" y="155" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-weight="700" font-size="136" letter-spacing="18" fill="${primaryColor}">STUDIO25</text>
  <line x1="340" y1="194" x2="860" y2="194" stroke="${accentColor}" stroke-width="3"/>
  <text x="600" y="238" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-weight="600" font-size="24" letter-spacing="10" fill="${accentColor}">CONCEPT · DESIGN · AUDIO · RELEASE</text>
</svg>`;
}

function twnty5LogoSvg(primaryColor: string, accentColor: string): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 240" width="1000" height="240">
  <rect x="20" y="20" width="960" height="200" fill="none" stroke="${accentColor}" stroke-width="4"/>
  <text x="500" y="138" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-weight="700" font-size="96" letter-spacing="14" fill="${primaryColor}">TWNTY5 RECORDS</text>
  <text x="500" y="186" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-weight="600" font-size="20" letter-spacing="8" fill="${accentColor}">STUDIO25 INDEPENDENT LABEL GROUP</text>
</svg>`;
}

async function svgToPngBytes(svgText: string, width: number, height: number): Promise<Uint8Array | null> {
  return new Promise((resolve) => {
    const img = new Image();
    const svgBlob = new Blob([svgText], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          URL.revokeObjectURL(url);
          resolve(null);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        canvas.toBlob((blob) => {
          URL.revokeObjectURL(url);
          if (!blob) {
            resolve(null);
            return;
          }
          blob.arrayBuffer().then((buf) => resolve(new Uint8Array(buf)));
        }, 'image/png');
      } catch {
        URL.revokeObjectURL(url);
        resolve(null);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve(null);
    };
    img.src = url;
  });
}

async function fetchUrlBytes(url: string): Promise<Uint8Array | null> {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const buf = await res.arrayBuffer();
    return new Uint8Array(buf);
  } catch {
    return null;
  }
}

export async function downloadVectorLogosZip(): Promise<void> {
  const enc = new TextEncoder();
  const s25Ivory = studio25LogoSvg('#F3F0E9', '#B69A70');
  const s25Charcoal = studio25LogoSvg('#25282B', '#25282B');
  const t25Ivory = twnty5LogoSvg('#F3F0E9', '#B69A70');
  const t25Charcoal = twnty5LogoSvg('#25282B', '#25282B');

  const entries: ZipEntryInput[] = [
    { name: 'Studio25_Wordmark_Ivory.svg', data: enc.encode(s25Ivory) },
    { name: 'Studio25_Wordmark_Charcoal.svg', data: enc.encode(s25Charcoal) },
    { name: 'TWNTY5_Records_Ivory.svg', data: enc.encode(t25Ivory) },
    { name: 'TWNTY5_Records_Charcoal.svg', data: enc.encode(t25Charcoal) },
  ];

  const [pngIvory, pngCharcoal] = await Promise.all([
    svgToPngBytes(s25Ivory, 1200, 280),
    svgToPngBytes(s25Charcoal, 1200, 280),
  ]);
  if (pngIvory) entries.push({ name: 'Studio25_Wordmark_Ivory.png', data: pngIvory });
  if (pngCharcoal) entries.push({ name: 'Studio25_Wordmark_Charcoal.png', data: pngCharcoal });

  entries.push({
    name: 'README_Brand_Guidelines.txt',
    data: enc.encode(
      [
        'STUDIO25 — OFFICIAL BRAND & LABEL ASSETS',
        'Palette: Ivory (#F3F0E9) | Charcoal (#25282B) | Champagne (#B69A70) | Blue-Grey (#DCE5E8)',
        'Labels: TWNTY5 Records · Funky Gorilla Records · RE-LEX Records · Peppermint Clubbing Records · B8 Records',
        'Email: soundsbystudio25@gmail.com',
      ].join('\n')
    ),
  });

  triggerDownload(buildZipBlob(entries), 'Studio25_Vector_Logos.zip');
}

export interface PressCoverItem {
  filename: string;
  url: string;
}

export async function downloadPressPackZip(
  shortBio: string,
  fullBio: string,
  covers: PressCoverItem[]
): Promise<void> {
  const enc = new TextEncoder();
  const entries: ZipEntryInput[] = [
    {
      name: 'Studio25_Press_Biography.txt',
      data: enc.encode(
        [
          'STUDIO25 — Independent Music & Creative Entertainment Company (EST. 2009)',
          'Tagline: Music. Creativity. Opportunity.',
          '',
          '--- SHORT BIO (EVENT LISTINGS & FLYERS) ---',
          shortBio,
          '',
          '--- FULL BIO (PRESS & LABEL OVERVIEW) ---',
          fullBio,
          '',
          '--- OFFICIAL CHANNELS ---',
          'TWNTY5 Records (Beatport #25645): https://www.beatport.com/label/twnty5-records/25645',
          'Funky Gorilla Records (Beatport #21116): https://www.beatport.com/label/funky-gorilla-records/21116',
          'RE-LEX Records (Beatport #19240): https://www.beatport.com/label/relex-music/19240',
          'Peppermint Clubbing Records (Beatport #31887): https://www.beatport.com/label/peppermint-clubbing-records/31887',
          'B8 Records (Beatport #19223): https://www.beatport.com/label/b8-records/19223',
          'Just Dennis (Spotify Artist): https://open.spotify.com/artist/4SWUFU2CVAxuLQ2vLAXUst',
          'YouTube: https://www.youtube.com/@Studio25music',
        ].join('\n')
      ),
    },
  ];

  const fetched = await Promise.all(
    covers.map(async (c) => ({
      filename: c.filename,
      bytes: await fetchUrlBytes(c.url),
    }))
  );
  for (const item of fetched) {
    if (item.bytes) {
      entries.push({ name: `artwork/${item.filename}`, data: item.bytes });
    }
  }

  triggerDownload(buildZipBlob(entries), 'Studio25_Press_Kit.zip');
}

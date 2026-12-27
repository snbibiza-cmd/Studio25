import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';
import {defineConfig} from 'vite';

const rootDir = path.dirname(fileURLToPath(import.meta.url));

function buildArtworkManifest(rootDir: string): Record<string, string> {
  const publicRoot = path.resolve(rootDir, 'public');
  const manifest: Record<string, string> = {};
  const validExts = new Set(['.jpg', '.jpeg', '.png', '.webp', '.svg']);

  const scanRoot = (baseDir: string, prefix = '') => {
    if (!fs.existsSync(baseDir)) return;
    const walk = (dir: string) => {
      for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
        const fullPath = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          walk(fullPath);
        } else if (entry.isFile()) {
          const ext = path.extname(entry.name).toLowerCase();
          if (!validExts.has(ext)) continue;
          const relFromPublic = path.relative(publicRoot, fullPath).replace(/\\/g, '/');
          const relFromBase = path.relative(baseDir, fullPath).replace(/\\/g, '/');
          const keyWithPrefix = `${prefix}${relFromBase}`.toLowerCase();
          const noExtKey = keyWithPrefix.slice(0, -ext.length);
          const url = `/${relFromPublic}`;
          manifest[keyWithPrefix] = url;
          if (!manifest[noExtKey] || ext !== '.svg') {
            manifest[noExtKey] = url;
          }
        }
      }
    };
    walk(baseDir);
  };

  scanRoot(path.resolve(publicRoot, 'STUDIO25-ARTWORK'));
  scanRoot(path.resolve(publicRoot, 'art'), 'art/');
  return manifest;
}

function decodeXmlEntities(str: string): string {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#(\d+);/g, (_, num) => String.fromCharCode(Number(num)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)));
}

function extractTag(block: string, tagName: string): string {
  const match = block.match(new RegExp(`<${tagName}[^>]*>([\\s\\S]*?)</${tagName}>`));
  return match ? decodeXmlEntities(match[1].trim()) : '';
}

async function fetchStudio25YouTubeFeed() {
  const feedUrl = 'https://www.youtube.com/feeds/videos.xml?channel_id=UCnk97M9VmHhEfX5Jq_GFsmg';
  try {
    const res = await fetch(feedUrl, {
      signal: AbortSignal.timeout(4000),
      headers: {
        'User-Agent': 'Studio25Web/1.0 (+https://www.youtube.com/@Studio25music)',
      },
    });
    if (!res.ok) {
      return {videos: null, fetchedAt: null};
    }
    const xml = await res.text();
    const entries = xml.match(/<entry>[\s\S]*?<\/entry>/g) ?? [];
    if (entries.length === 0) {
      return {videos: null, fetchedAt: null};
    }

    const videos = entries
      .map((entry) => {
        const id = extractTag(entry, 'yt:videoId');
        const title = extractTag(entry, 'title');
        const publishedAt = extractTag(entry, 'published');
        const linkMatch = entry.match(/<link[^>]+href="([^"]+)"/);
        const url = linkMatch ? decodeXmlEntities(linkMatch[1]) : `https://www.youtube.com/watch?v=${id}`;
        const thumbMatch = entry.match(/<media:thumbnail[^>]+url="([^"]+)"/);
        const thumbnail = thumbMatch
          ? decodeXmlEntities(thumbMatch[1])
          : `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
        const viewsMatch = entry.match(/<media:statistics[^>]+views="(\d+)"/);
        const views = viewsMatch ? Number(viewsMatch[1]) : 0;
        const description = extractTag(entry, 'media:description');
        const isShort = url.includes('/shorts/');
        return {
          id,
          title,
          publishedAt,
          url,
          thumbnail,
          views,
          isShort,
          description,
        };
      })
      .filter((v) => Boolean(v.id && v.title));

    return {
      videos: videos.length > 0 ? videos : null,
      fetchedAt: new Date().toISOString(),
    };
  } catch {
    return {videos: null, fetchedAt: null};
  }
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'studio25-artwork-manifest',
        resolveId(id) {
          if (id === 'virtual:studio25-artwork') {
            return '\0virtual:studio25-artwork';
          }
          return null;
        },
        load(id) {
          if (id === '\0virtual:studio25-artwork') {
            const manifest = buildArtworkManifest(rootDir);
            return `export default ${JSON.stringify(manifest)};`;
          }
          return null;
        },
      },
      {
        name: 'studio25-youtube-feed',
        resolveId(id) {
          if (id === 'virtual:studio25-youtube') {
            return '\0virtual:studio25-youtube';
          }
          return null;
        },
        async load(id) {
          if (id === '\0virtual:studio25-youtube') {
            const payload = await fetchStudio25YouTubeFeed();
            return `export default ${JSON.stringify(payload)};`;
          }
          return null;
        },
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(rootDir, 'dist');
          const srcAssets = path.resolve(rootDir, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(rootDir, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});

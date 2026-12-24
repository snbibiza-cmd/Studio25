import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { CONFIG, PAGES, RELEASES, RoutePath } from './data/studioData';
import { PreviewState, previewEngine } from './lib/audioPreview';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ProductionPage } from './pages/ProductionPage';
import { ReleasesPage } from './pages/ReleasesPage';
import { LabelsPage } from './pages/LabelsPage';
import { DemosPage } from './pages/DemosPage';
import { ShopPage } from './pages/ShopPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { MusicPage } from './pages/MusicPage';
import { JustDennisPage } from './pages/artists/JustDennisPage';
import { DeadAsDiskoPage } from './pages/artists/DeadAsDiskoPage';
import { WorkWithUsPage } from './pages/WorkWithUsPage';

function normalizeTarget(to: string): string {
  if (!to) return '/';
  const stripped = to.startsWith('#/') ? to.slice(1) : to;
  return stripped.startsWith('/') ? stripped : `/${stripped}`;
}

function resolveRoutePath(pathname: string): RoutePath {
  const normalized = (pathname.replace(/\/+$/, '') || '/') as RoutePath;
  return PAGES[normalized] ? normalized : '/';
}

export default function App() {
  const location = useLocation();
  const routerNavigate = useNavigate();

  const currentPath = useMemo(() => resolveRoutePath(location.pathname), [location.pathname]);
  const query = useMemo(() => new URLSearchParams(location.search), [location.search]);

  const [preview, setPreview] = useState<PreviewState>(() => previewEngine.getState());
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [copiedOfferCode, setCopiedOfferCode] = useState<string>('');
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  }, []);

  // Backward compatibility: redirect legacy hash-based links (e.g. /#/about) to clean URLs (/about)
  useEffect(() => {
    const convertLegacyHash = () => {
      const rawHash = window.location.hash;
      if (rawHash && rawHash.startsWith('#/')) {
        const cleanTarget = normalizeTarget(rawHash);
        routerNavigate(cleanTarget, { replace: true });
      }
    };
    convertLegacyHash();
    window.addEventListener('hashchange', convertLegacyHash);
    return () => window.removeEventListener('hashchange', convertLegacyHash);
  }, [routerNavigate]);

  // Handle section scrolling (?section=, #section) and scroll-to-top on route change
  useEffect(() => {
    const sectionParam = query.get('section');
    const hashId =
      location.hash && !location.hash.startsWith('#/') ? location.hash.slice(1) : null;
    const targetId = sectionParam || hashId;

    if (targetId) {
      const timer = window.requestAnimationFrame(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
      return () => window.cancelAnimationFrame(timer);
    }

    if (!query.get('legal')) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [location.pathname, location.search, location.hash, query]);

  useEffect(() => {
    const unsubscribe = previewEngine.subscribe(setPreview);
    return () => {
      unsubscribe();
      previewEngine.stop();
    };
  }, []);

  useEffect(() => {
    const meta = PAGES[currentPath] || PAGES['/'];
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.desc);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', meta.title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', meta.desc);
    const canonicalHref = `${window.location.origin}${currentPath === '/' ? '/' : currentPath}`;
    let canonicalEl = document.querySelector('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', canonicalHref);
  }, [currentPath]);

  useEffect(() => {
    const scriptId = 'studio25-jsonld';
    if (document.getElementById(scriptId)) return;
    const ld = document.createElement('script');
    ld.id = scriptId;
    ld.type = 'application/ld+json';
    ld.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'STUDIO25',
      alternateName: 'TWNTY5 Records',
      description:
        'Independent Music & Creative Entertainment Company connecting artists, producers, labels and audiences worldwide.',
      foundingDate: '2008',
      sameAs: [
        CONFIG.beatportLabel,
        CONFIG.beatportFunkyGorilla,
        CONFIG.spotifyArtist,
        CONFIG.youtubeChannel,
      ],
      album: RELEASES.map((r) => ({
        '@type': 'MusicComposition',
        name: r.title,
        byArtist: r.artist,
        datePublished: r.date,
      })),
    });
    document.head.appendChild(ld);
  }, []);

  const navigate = useCallback(
    (to: string) => {
      const target = normalizeTarget(to);
      const currentFull = `${location.pathname}${location.search}${location.hash}`;
      if (currentFull === target) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      routerNavigate(target);
    },
    [location.pathname, location.search, location.hash, routerNavigate]
  );

  const handleTogglePlay = useCallback(
    (id: string) => {
      const ok = previewEngine.toggle(id);
      if (!ok) {
        showToast('Audio preview unavailable in this browser');
      }
    },
    [showToast]
  );

  const handleToggleDock = useCallback(() => {
    if (preview.playing) previewEngine.pause();
    else previewEngine.resume();
  }, [preview.playing]);

  const handleNextDock = useCallback(() => {
    if (!previewEngine.playNext()) {
      showToast('Audio preview unavailable in this browser');
    }
  }, [showToast]);

  const handlePrevDock = useCallback(() => {
    if (!previewEngine.playPrev()) {
      showToast('Audio preview unavailable in this browser');
    }
  }, [showToast]);

  const handleStopDock = useCallback(() => {
    previewEngine.stop();
  }, []);

  const handleSeekDock = useCallback((ratio: number) => {
    previewEngine.seek(ratio);
  }, []);

  return (
    <Layout
      currentPath={currentPath}
      onNavigate={navigate}
      preview={preview}
      onToggleDock={handleToggleDock}
      onNextDock={handleNextDock}
      onPrevDock={handlePrevDock}
      onStopDock={handleStopDock}
      onSeekDock={handleSeekDock}
      toastMessage={toastMessage}
      onToast={showToast}
    >
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              onNavigate={navigate}
              preview={preview}
              onTogglePlay={handleTogglePlay}
            />
          }
        />
        <Route
          path="/music"
          element={
            <MusicPage
              onNavigate={navigate}
              preview={preview}
              onTogglePlay={handleTogglePlay}
            />
          }
        />
        <Route
          path="/artists/just-dennis"
          element={
            <JustDennisPage
              onNavigate={navigate}
              preview={preview}
              onTogglePlay={handleTogglePlay}
            />
          }
        />
        <Route
          path="/artists/dead-as-disko"
          element={
            <DeadAsDiskoPage
              onNavigate={navigate}
              preview={preview}
              onTogglePlay={handleTogglePlay}
            />
          }
        />
        <Route
          path="/work-with-us"
          element={
            <WorkWithUsPage
              onNavigate={navigate}
              onToast={showToast}
              onCopyOffer={setCopiedOfferCode}
              copiedOfferCode={copiedOfferCode}
              legalSection={query.get('legal') || null}
            />
          }
        />
        <Route path="/services" element={<ServicesPage onNavigate={navigate} />} />
        <Route
          path="/production"
          element={
            <ProductionPage
              onNavigate={navigate}
              onToast={showToast}
              prefillCode={copiedOfferCode}
              initialStage={query.get('stage') || ''}
            />
          }
        />
        <Route
          path="/releases"
          element={
            <ReleasesPage
              onNavigate={navigate}
              preview={preview}
              onTogglePlay={handleTogglePlay}
              initialArtist={query.get('artist') || ''}
            />
          }
        />
        <Route
          path="/labels"
          element={
            <LabelsPage
              onNavigate={navigate}
              preview={preview}
              onTogglePlay={handleTogglePlay}
            />
          }
        />
        <Route
          path="/demos"
          element={
            <DemosPage
              onNavigate={navigate}
              onToast={showToast}
              preselectedLabel={query.get('label') || undefined}
            />
          }
        />
        <Route
          path="/shop"
          element={
            <ShopPage
              onNavigate={navigate}
              preview={preview}
              onTogglePlay={handleTogglePlay}
              onToast={showToast}
            />
          }
        />
        <Route path="/about" element={<AboutPage onNavigate={navigate} />} />
        <Route
          path="/contact"
          element={
            <ContactPage
              onNavigate={navigate}
              onToast={showToast}
              legalSection={query.get('legal') || null}
              initialEnquiryType={query.get('type') || ''}
            />
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}

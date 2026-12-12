import { useCallback, useEffect, useRef, useState } from 'react';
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

interface ParsedRoute {
  path: RoutePath;
  query: Record<string, string>;
}

function parseHash(): ParsedRoute {
  const raw = (window.location.hash || '#/').replace(/^#/, '');
  if (!raw || raw === '/') return { path: '/', query: {} };
  const [pathPart, queryPart] = raw.split('?');
  const query: Record<string, string> = {};
  if (queryPart) {
    queryPart.split('&').forEach((kv) => {
      const [k, v] = kv.split('=');
      if (k) query[decodeURIComponent(k)] = decodeURIComponent(v || '');
    });
  }
  const normalized = (pathPart.replace(/\/$/, '') || '/') as RoutePath;
  return {
    path: PAGES[normalized] ? normalized : '/',
    query,
  };
}

export default function App() {
  const [route, setRoute] = useState<ParsedRoute>(() => parseHash());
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

  useEffect(() => {
    if (!window.location.hash) {
      window.history.replaceState(null, '', '#/');
    }
    const onHashChange = () => {
      const next = parseHash();
      setRoute(next);
      if (next.query.section) {
        window.requestAnimationFrame(() => {
          const el = document.getElementById(next.query.section);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        });
      } else if (!next.query.legal) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const unsubscribe = previewEngine.subscribe(setPreview);
    return () => {
      unsubscribe();
      previewEngine.stop();
    };
  }, []);

  useEffect(() => {
    const meta = PAGES[route.path] || PAGES['/'];
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.desc);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', meta.title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', meta.desc);
  }, [route.path]);

  useEffect(() => {
    const scriptId = 'studio25-jsonld';
    if (document.getElementById(scriptId)) return;
    const ld = document.createElement('script');
    ld.id = scriptId;
    ld.type = 'application/ld+json';
    ld.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Studio 25',
      alternateName: 'TWNTY5 Records',
      description:
        'Independent Music Company connecting artists, producers, labels and audiences worldwide.',
      foundingDate: '2009',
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

  const navigate = useCallback((hash: string) => {
    if (window.location.hash === hash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.location.hash = hash;
  }, []);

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

  const renderPage = () => {
    switch (route.path) {
      case '/services':
        return <ServicesPage onNavigate={navigate} />;
      case '/production':
        return (
          <ProductionPage
            onNavigate={navigate}
            onToast={showToast}
            prefillCode={copiedOfferCode}
            initialStage={route.query.stage || ''}
          />
        );
      case '/releases':
        return (
          <ReleasesPage
            onNavigate={navigate}
            preview={preview}
            onTogglePlay={handleTogglePlay}
            initialArtist={route.query.artist || ''}
          />
        );
      case '/labels':
        return (
          <LabelsPage
            onNavigate={navigate}
            preview={preview}
            onTogglePlay={handleTogglePlay}
          />
        );
      case '/demos':
        return (
          <DemosPage
            onNavigate={navigate}
            onToast={showToast}
            preselectedLabel={route.query.label}
          />
        );
      case '/shop':
        return (
          <ShopPage
            onNavigate={navigate}
            preview={preview}
            onTogglePlay={handleTogglePlay}
            onToast={showToast}
          />
        );
      case '/about':
        return <AboutPage onNavigate={navigate} />;
      case '/contact':
        return (
          <ContactPage
            onNavigate={navigate}
            onToast={showToast}
            legalSection={route.query.legal || null}
            initialEnquiryType={route.query.type || ''}
          />
        );
      default:
        return (
          <HomePage
            onNavigate={navigate}
            preview={preview}
            onTogglePlay={handleTogglePlay}
            onToast={showToast}
            onCopyOffer={setCopiedOfferCode}
            copiedOfferCode={copiedOfferCode}
          />
        );
    }
  };

  return (
    <Layout
      currentPath={route.path}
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
      {renderPage()}
    </Layout>
  );
}

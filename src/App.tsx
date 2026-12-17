import { useCallback, useEffect, useState } from 'react';
import {
  PORTFOLIO_CONFIG,
  type AsciiRenderMode,
  type AsciiSceneId,
  type ProjectCaseStudy,
} from './data/portfolio';
import { ACTIVE_PROJECTS } from './data/projects';
import { parseRoute, type AppRoute } from './utils/router';
import {
  applyColorScheme,
  getStoredScheme,
  resolveTheme,
  type ColorSchemePreference,
} from './utils/theme';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AsciiThreadBridge } from './components/AsciiThreadBridge';
import { type HeroIntroPhase } from './components/HeroAsciiCanvas';
import { LoadingScreen } from './components/LoadingScreen';
import { ProjectsSection } from './components/ProjectsSection';
import { VisionSection } from './components/VisionSection';
import { ManifestoSection } from './components/ManifestoSection';
import { ContactSection } from './components/ContactSection';
import { TerminalModal } from './components/TerminalModal';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { MobileApp } from './mobile/MobileApp';

function getInitialRoute(): AppRoute {
  if (typeof window === 'undefined') return { page: 'home' };
  return parseRoute(window.location.pathname);
}

function getInitialIsMobile(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(max-width: 639px)').matches;
}

function getInitialIntroPhase(
  initialRoute: AppRoute,
  initialIsMobile: boolean
): HeroIntroPhase {
  if (typeof window === 'undefined') return 'done';
  // Skip loading & assembly animations on mobile; run only on desktop home entry
  return initialRoute.page === 'home' && !initialIsMobile ? 'loading' : 'done';
}

export function App() {
  const [route, setRoute] = useState<AppRoute>(() => getInitialRoute());
  const [isMobile, setIsMobile] = useState<boolean>(() => getInitialIsMobile());
  const [scheme, setScheme] = useState<ColorSchemePreference>(() =>
    getStoredScheme()
  );
  const [resolvedTheme, setResolvedTheme] = useState<'dark' | 'light'>(() =>
    resolveTheme(getStoredScheme())
  );
  const [mode, setMode] = useState<AsciiRenderMode>('density');
  const [heroScene, setHeroScene] = useState<AsciiSceneId>('creationHands');
  const [introPhase, setIntroPhase] = useState<HeroIntroPhase>(() =>
    getInitialIntroPhase(route, isMobile)
  );
  const [showLoader, setShowLoader] = useState(() => introPhase === 'loading');
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mqMobile = window.matchMedia('(max-width: 639px)');
    const onReducedChange = (e: MediaQueryListEvent) =>
      setPrefersReducedMotion(e.matches);
    const onMobileChange = (e: MediaQueryListEvent) => {
      setIsMobile(e.matches);
      if (e.matches) {
        setShowLoader(false);
        setIntroPhase('done');
      }
    };
    mqReduced.addEventListener('change', onReducedChange);
    mqMobile.addEventListener('change', onMobileChange);
    return () => {
      mqReduced.removeEventListener('change', onReducedChange);
      mqMobile.removeEventListener('change', onMobileChange);
    };
  }, []);

  const disableEffects = isMobile || prefersReducedMotion;
  const useThreadBridge =
    route.page === 'home' &&
    heroScene === 'creationHands' &&
    !disableEffects;

  const navigate = useCallback((to: string) => {
    const [rawPath, hash] = to.split('#');
    const path = rawPath || '/';
    const nextRoute = parseRoute(path);
    const fullUrl = hash ? `${path}#${hash}` : path;
    const scrollBehavior: ScrollBehavior = disableEffects ? 'auto' : 'smooth';

    if (
      window.location.pathname + window.location.hash !== fullUrl
    ) {
      window.history.pushState({}, '', fullUrl);
    }

    setRoute(nextRoute);

    if (nextRoute.page === 'home') {
      if (hash) {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            document.getElementById(hash)?.scrollIntoView({ behavior: scrollBehavior });
          });
        });
      } else {
        window.scrollTo({ top: 0, behavior: scrollBehavior });
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [disableEffects]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (route.page === 'projects') {
      document.title = `Projects — ${PORTFOLIO_CONFIG.brand.fullName}`;
    } else if (route.page === 'project') {
      const match = ACTIVE_PROJECTS.find(
        (p) => p.id === route.projectId
      );
      document.title = match
        ? `${match.title} — ${PORTFOLIO_CONFIG.brand.fullName}`
        : `Project not found — ${PORTFOLIO_CONFIG.brand.fullName}`;
    } else {
      document.title = `${PORTFOLIO_CONFIG.brand.fullName} — AI Systems & Inference Engineer`;
    }
  }, [route]);

  const handleSetScheme = useCallback((next: ColorSchemePreference) => {
    setScheme(next);
    setResolvedTheme(applyColorScheme(next));
  }, []);

  const handleCycleTheme = useCallback(() => {
    const target: ColorSchemePreference =
      resolvedTheme === 'dark' ? 'light' : 'dark';
    handleSetScheme(target);
  }, [resolvedTheme, handleSetScheme]);

  // Listen for OS theme changes & cross-tab storage updates
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: light)');
    const onMqChange = () => {
      if (scheme === 'system') {
        setResolvedTheme(applyColorScheme('system'));
      }
    };
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'portfolio-scheme') {
        const next = getStoredScheme();
        setScheme(next);
        setResolvedTheme(applyColorScheme(next));
      }
    };
    mq.addEventListener('change', onMqChange);
    window.addEventListener('storage', onStorage);
    return () => {
      mq.removeEventListener('change', onMqChange);
      window.removeEventListener('storage', onStorage);
    };
  }, [scheme]);

  // Keyboard shortcut '/' or Ctrl/Cmd+K to launch CLI safely (desktop only)
  useEffect(() => {
    if (isMobile) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.isComposing) return;
      const activeTag = document.activeElement?.tagName.toLowerCase();
      const inField =
        activeTag === 'input' ||
        activeTag === 'textarea' ||
        activeTag === 'select';

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
        return;
      }

      if (e.key === '/' && !inField && !terminalOpen) {
        e.preventDefault();
        setTerminalOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMobile, terminalOpen]);

  const handleLoaderComplete = useCallback(() => {
    setShowLoader(false);
    setIntroPhase('assembling');
  }, []);

  const handleAssemblyComplete = useCallback(() => {
    setIntroPhase('done');
  }, []);

  const handleInspectProject = useCallback(
    (project: ProjectCaseStudy) => {
      navigate(`/projects/${encodeURIComponent(project.id)}`);
    },
    [navigate]
  );

  if (isMobile) {
    return (
      <MobileApp
        route={route}
        resolvedTheme={resolvedTheme}
        onCycleTheme={handleCycleTheme}
        onNavigate={navigate}
      />
    );
  }

  return (
    <>
      {showLoader && <LoadingScreen onComplete={handleLoaderComplete} />}

      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Header
        scheme={scheme}
        resolvedTheme={resolvedTheme}
        currentPage={route.page}
        onCycleTheme={handleCycleTheme}
        onNavigate={navigate}
      />

      <main id="main-content">
        {route.page === 'projects' && (
          <ProjectsPage
            mode={mode}
            paused={disableEffects}
            onNavigate={navigate}
          />
        )}

        {route.page === 'project' && (
          <ProjectDetailPage
            projectId={route.projectId}
            onNavigate={navigate}
          />
        )}

        {route.page === 'home' && (
          <>
            {useThreadBridge && (
              <AsciiThreadBridge
                introPhase={introPhase}
                onAssemblyComplete={handleAssemblyComplete}
              />
            )}

            <HeroSection
              mode={mode}
              heroScene={heroScene}
              introPhase={introPhase}
              useThreadBridge={useThreadBridge}
              staticMode={disableEffects}
              onAssemblyComplete={handleAssemblyComplete}
              onOpenTerminal={() => setTerminalOpen(true)}
            />

            <ProjectsSection
              mode={mode}
              paused={disableEffects}
              onNavigate={navigate}
            />

            <VisionSection
              renderEmbeddedArt={!useThreadBridge}
              staticMode={disableEffects}
            />

            <ManifestoSection staticMode={disableEffects} />

            <ContactSection paused={disableEffects} />
          </>
        )}
      </main>

      <TerminalModal
        open={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        onChangeMode={setMode}
        onChangeScene={setHeroScene}
        onChangeTheme={handleSetScheme}
        onInspectProject={handleInspectProject}
      />
    </>
  );
}

export default App;

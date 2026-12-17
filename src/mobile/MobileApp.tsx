import React, { useMemo, useState } from 'react';
import '@astryxdesign/core/astryx.css';
import {
  Button,
  HStack,
  LinkProvider,
  StatusDot,
  Theme,
} from '@astryxdesign/core';
import { PORTFOLIO_CONFIG } from '../data/portfolio';
import { isPlainLeftClick, type AppRoute } from '../utils/router';
import {
  MoonIcon,
  NeuralButterflyEmblem,
  SunIcon,
} from '../components/Icons';
import { mobileInkTheme } from './mobileTheme';
import './mobileTheme.css';
import {
  FolderIcon,
  HomeIcon,
  LayersIcon,
  MailIcon,
} from './MobileIcons';
import { MobileHomeView, type MobileTabId } from './MobileHomeView';
import { MobileProjectsView } from './MobileProjectsView';
import { MobileProjectDetailView } from './MobileProjectDetailView';
import { MobileStackView } from './MobileStackView';
import { MobileContactView } from './MobileContactView';

interface MobileAppProps {
  route: AppRoute;
  resolvedTheme: 'dark' | 'light';
  onCycleTheme: () => void;
  onNavigate: (to: string) => void;
}

interface RouterLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href?: string;
  to?: string;
  ref?: React.Ref<HTMLAnchorElement>;
}

function makeRouterLink(onNavigate: (to: string) => void) {
  return function MobileRouterLink({
    href,
    to: _to,
    onClick,
    target,
    ...rest
  }: RouterLinkProps) {
    const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
      onClick?.(e);
      if (
        !e.defaultPrevented &&
        href &&
        href.startsWith('/') &&
        target !== '_blank' &&
        isPlainLeftClick(e)
      ) {
        e.preventDefault();
        onNavigate(href);
      }
    };
    return <a href={href} target={target} onClick={handleClick} {...rest} />;
  };
}

type HomeSubTab = 'home' | 'stack' | 'contact';

function getInitialHomeSubTab(): HomeSubTab {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.toLowerCase();
  if (hash === '#contact') return 'contact';
  if (hash === '#capabilities' || hash === '#vision' || hash === '#manifesto') {
    return 'stack';
  }
  return 'home';
}

export function MobileApp({
  route,
  resolvedTheme,
  onCycleTheme,
  onNavigate,
}: MobileAppProps) {
  const [homeSubTab, setHomeSubTab] = useState<HomeSubTab>(() =>
    getInitialHomeSubTab()
  );

  const RouterLink = useMemo(() => makeRouterLink(onNavigate), [onNavigate]);

  const activeTab: MobileTabId =
    route.page === 'projects' || route.page === 'project'
      ? 'projects'
      : homeSubTab;

  const handleSelectTab = (tab: MobileTabId) => {
    window.scrollTo({ top: 0, behavior: 'auto' });

    if (tab === 'projects') {
      onNavigate('/projects');
      return;
    }

    setHomeSubTab(tab);
    if (route.page !== 'home') {
      onNavigate('/');
    }
  };

  return (
    <Theme theme={mobileInkTheme} mode={resolvedTheme}>
      <LinkProvider component={RouterLink}>
        <div className="ink-mobile-shell">
          <a href="#mobile-main-content" className="skip-link">
            Skip to main content
          </a>

          <header className="ink-mobile-topbar">
            <button
              type="button"
              onClick={() => handleSelectTab('home')}
              className="ink-mobile-brand"
            >
              <NeuralButterflyEmblem className="h-[18px] w-[18px]" />
              <span>{PORTFOLIO_CONFIG.brand.fullName}</span>
            </button>

            <HStack gap={2} align="center">
              <StatusDot
                variant="success"
                label={PORTFOLIO_CONFIG.brand.availability}
                isPulsing={false}
              />
              <Button
                label={
                  resolvedTheme === 'dark'
                    ? 'Switch to light theme'
                    : 'Switch to dark theme'
                }
                variant="ghost"
                size="md"
                isIconOnly
                icon={
                  resolvedTheme === 'dark' ? (
                    <SunIcon className="h-4 w-4" />
                  ) : (
                    <MoonIcon className="h-4 w-4" />
                  )
                }
                onClick={onCycleTheme}
              />
            </HStack>
          </header>

          <main id="mobile-main-content" className="ink-mobile-main">
            {route.page === 'project' ? (
              <MobileProjectDetailView
                key={route.projectId}
                projectId={route.projectId}
              />
            ) : route.page === 'projects' ? (
              <MobileProjectsView />
            ) : homeSubTab === 'stack' ? (
              <MobileStackView />
            ) : homeSubTab === 'contact' ? (
              <MobileContactView />
            ) : (
              <MobileHomeView onSelectTab={handleSelectTab} />
            )}
          </main>

          <nav aria-label="Mobile navigation" className="ink-mobile-tabbar">
            <button
              type="button"
              aria-current={activeTab === 'home' ? 'page' : undefined}
              onClick={() => handleSelectTab('home')}
              className="ink-mobile-tab"
            >
              <HomeIcon className="h-[18px] w-[18px]" />
              <span>Home</span>
            </button>

            <button
              type="button"
              aria-current={activeTab === 'projects' ? 'page' : undefined}
              onClick={() => handleSelectTab('projects')}
              className="ink-mobile-tab"
            >
              <FolderIcon className="h-[18px] w-[18px]" />
              <span>Projects</span>
            </button>

            <button
              type="button"
              aria-current={activeTab === 'stack' ? 'page' : undefined}
              onClick={() => handleSelectTab('stack')}
              className="ink-mobile-tab"
            >
              <LayersIcon className="h-[18px] w-[18px]" />
              <span>Stack</span>
            </button>

            <button
              type="button"
              aria-current={activeTab === 'contact' ? 'page' : undefined}
              onClick={() => handleSelectTab('contact')}
              className="ink-mobile-tab"
            >
              <MailIcon className="h-[18px] w-[18px]" />
              <span>Contact</span>
            </button>
          </nav>
        </div>
      </LinkProvider>
    </Theme>
  );
}

import { useEffect, useState } from 'react';
import { PORTFOLIO_CONFIG } from '../data/portfolio';
import { isPlainLeftClick, type AppRoute } from '../utils/router';
import type { ColorSchemePreference } from '../utils/theme';
import {
  CloseIcon,
  MenuIcon,
  MoonIcon,
  NeuralButterflyEmblem,
  SunIcon,
} from './Icons';

interface HeaderProps {
  scheme: ColorSchemePreference;
  resolvedTheme: 'dark' | 'light';
  currentPage: AppRoute['page'];
  onCycleTheme: () => void;
  onNavigate: (to: string) => void;
}

const NAV_LINKS = [
  { href: '/#work', label: 'Work', matchProjects: true },
  { href: '/#vision', label: 'Capabilities', matchProjects: false },
  { href: '/#manifesto', label: 'Principles', matchProjects: false },
  { href: '/#contact', label: 'Contact', matchProjects: false },
];

export function Header({
  scheme,
  resolvedTheme,
  currentPage,
  onCycleTheme,
  onNavigate,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [utcTime, setUtcTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const hh = String(now.getUTCHours()).padStart(2, '0');
      const mm = String(now.getUTCMinutes()).padStart(2, '0');
      setUtcTime(`${hh}:${mm} UTC`);
    };
    updateClock();
    const id = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const nextThemeLabel =
    resolvedTheme === 'dark'
      ? 'Switch to light theme'
      : 'Switch to dark theme';

  return (
    <header className="sticky top-0 z-30 border-b border-hairline bg-void">
      <div className="mx-auto flex h-[3.75rem] max-w-[84rem] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand Identity */}
        <a
          href="/"
          onClick={(e) => {
            if (isPlainLeftClick(e)) {
              e.preventDefault();
              setMobileOpen(false);
              onNavigate('/');
            }
          }}
          className="inline-flex h-10 items-center gap-2.5 text-ink hover:opacity-80 transition-opacity unslop-ease"
        >
          <NeuralButterflyEmblem className="h-5 w-5 shrink-0 text-ink" />
          <span className="text-sm font-medium tracking-[-0.01em]">
            {PORTFOLIO_CONFIG.brand.fullName}
          </span>
          <span className="hidden sm:inline-flex items-center gap-1.5 text-xs text-silver">
            <span
              className="inline-block h-1.5 w-1.5 rounded-full bg-telemetry"
              aria-hidden="true"
            />
            <span>{PORTFOLIO_CONFIG.brand.division}</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isProjectsActive =
              link.matchProjects &&
              (currentPage === 'projects' || currentPage === 'project');
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  if (isPlainLeftClick(e)) {
                    e.preventDefault();
                    onNavigate(link.href);
                  }
                }}
                className={`inline-flex h-9 items-center rounded-[8px] px-3 text-sm transition-colors unslop-ease ${
                  isProjectsActive
                    ? 'bg-charcoal font-medium text-ink'
                    : 'text-silver hover:text-ink hover:bg-charcoal'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2">
          <span className="hidden lg:inline-block font-mono text-xs tabular-nums text-ash pr-2 border-r border-hairline">
            {utcTime}
          </span>

          <button
            type="button"
            onClick={onCycleTheme}
            aria-label={nextThemeLabel}
            title={`${
              resolvedTheme === 'dark' ? 'Dark' : 'Light'
            } (${scheme})`}
            className="unslop-ease inline-flex h-11 min-w-[44px] items-center justify-center gap-2 rounded-[8px] border border-hairline bg-charcoal px-2.5 text-xs font-medium text-ink hover:border-hud transition-colors cursor-pointer sm:h-9 sm:min-w-0 sm:px-3"
          >
            {resolvedTheme === 'dark' ? (
              <SunIcon className="h-4 w-4 shrink-0" />
            ) : (
              <MoonIcon className="h-4 w-4 shrink-0" />
            )}
            <span className="hidden sm:inline">
              {resolvedTheme === 'dark' ? 'Light' : 'Dark'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[8px] border border-hairline bg-charcoal text-ink md:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <CloseIcon className="h-[18px] w-[18px]" />
            ) : (
              <MenuIcon className="h-[18px] w-[18px]" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-hairline bg-charcoal px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden"
        >
          <ul className="flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    if (isPlainLeftClick(e)) {
                      e.preventDefault();
                      setMobileOpen(false);
                      onNavigate(link.href);
                    }
                  }}
                  className="flex h-11 items-center rounded-[8px] px-3 text-sm font-medium text-ink hover:bg-elevated transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

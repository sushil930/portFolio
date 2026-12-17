import { defineTheme } from '@astryxdesign/core/theme';

/**
 * Mobile-only Astryx theme aligned with the portfolio's Ink Light/Dark palette.
 * Scoped exclusively to `<Theme theme={mobileInkTheme}>` in `src/mobile/MobileApp.tsx`,
 * with zero motion durations to keep mobile completely static and snappy.
 */
export const mobileInkTheme = defineTheme({
  name: 'ink-mobile',
  color: {
    accent: ['#275ae0', '#5f8eff'],
    neutralStyle: 'cool',
  },
  typography: {
    scale: { base: 15, ratio: 1.18 },
    body: {
      family: 'IBM Plex Sans',
      fallbacks: 'system-ui, -apple-system, sans-serif',
      weight: 'normal',
    },
    heading: {
      weight: 'semibold',
      weights: { 1: 'semibold', 2: 'semibold', 3: 'semibold', 4: 'medium' },
    },
    code: {
      family: 'JetBrains Mono',
      fallbacks: 'ui-monospace, SFMono-Regular, monospace',
      weight: 'normal',
    },
  },
  radius: { base: 4, multiplier: 1 },
  motion: {
    fast: 0,
    medium: 0,
    slow: 0,
    ratio: 1,
  },
  tokens: {
    '--color-background-body': ['#f5f7fa', '#0b0d14'],
    '--color-background-surface': ['#ffffff', '#121622'],
    '--color-background-card': ['#ffffff', '#121622'],
    '--color-background-muted': ['#ebeef4', '#161b29'],
    '--color-background-popover': ['#ffffff', '#1a2030'],
    '--color-text-primary': ['#111622', '#edf0f7'],
    '--color-text-secondary': ['#4a5368', '#9da6b9'],
    '--color-text-disabled': ['#697389', '#6c768d'],
    '--color-icon-primary': ['#111622', '#edf0f7'],
    '--color-icon-secondary': ['#4a5368', '#9da6b9'],
    '--color-border': ['#d8dee8', '#1f2535'],
    '--color-border-emphasized': ['#9aa5b8', '#364057'],
    '--color-border-control': ['#9aa5b8', '#364057'],
    '--color-success': ['#15804d', '#34c07e'],
    '--color-error': ['#c83737', '#ef6f6f'],
    '--color-text-accent': ['#275ae0', '#5f8eff'],
    '--color-icon-accent': ['#275ae0', '#5f8eff'],
    '--duration-fast-min': '0ms',
    '--duration-fast': '0ms',
    '--duration-fast-max': '0ms',
    '--duration-medium-min': '0ms',
    '--duration-medium': '0ms',
    '--duration-medium-max': '0ms',
    '--duration-slow-min': '0ms',
    '--duration-slow': '0ms',
    '--duration-slow-max': '0ms',
    '--duration-exit': '0ms',
  },
  components: {
    button: {
      base: {
        fontWeight: '500',
        transition: 'none',
      },
      'size:md': {
        minHeight: '44px',
      },
      'size:lg': {
        minHeight: '48px',
      },
    },
    card: {
      base: {
        borderColor: 'var(--color-border)',
        backgroundColor: 'var(--color-background-card)',
      },
    },
    badge: {
      base: {
        fontFamily: 'var(--font-family-code)',
        fontSize: '0.7rem',
        fontWeight: '500',
      },
    },
  },
});

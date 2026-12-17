import { defineTheme } from '@astryxdesign/core/theme';

/**
 * Console-inspired Astryx mobile theme (Graphite dark / Architectural paper light).
 * - Warm Amber signal carries primary human actions and selection focus.
 * - Cool Instrument blue (local --color-cool token) marks system measurements, SHAs, and latency.
 * - Zero motion durations (`0ms`) preserve a completely static, crisp mobile surface.
 * - Scoped exclusively to `<Theme theme={mobileInkTheme}>` in `src/mobile/MobileApp.tsx`.
 */
export const mobileInkTheme = defineTheme({
  name: 'ink-mobile',
  color: {
    accent: ['#9a5b08', '#eeb43d'],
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
      weight: 'medium',
      weights: {
        1: 'medium',
        2: 'medium',
        3: 'medium',
        4: 'medium',
        5: 'medium',
        6: 'medium',
      },
    },
    code: {
      family: 'JetBrains Mono',
      fallbacks: 'ui-monospace, SFMono-Regular, monospace',
      weight: 'normal',
    },
  },
  radius: { base: 3, multiplier: 1 },
  motion: {
    fast: 0,
    medium: 0,
    slow: 0,
    ratio: 1,
  },
  tokens: {
    '--color-background-body': [
      'oklch(97.5% 0.006 85)',
      'oklch(17% 0.008 250)',
    ],
    '--color-background-surface': [
      'oklch(99.2% 0.003 85)',
      'oklch(21% 0.009 250)',
    ],
    '--color-background-card': [
      'oklch(99.2% 0.003 85)',
      'oklch(21% 0.009 250)',
    ],
    '--color-background-muted': [
      'oklch(94% 0.006 85)',
      'oklch(13.5% 0.007 250)',
    ],
    '--color-background-popover': [
      'oklch(99.2% 0.003 85)',
      'oklch(21% 0.009 250)',
    ],
    '--color-text-primary': [
      'oklch(19% 0.010 60)',
      'oklch(95% 0.005 250)',
    ],
    '--color-text-secondary': [
      'oklch(40% 0.012 250)',
      'oklch(81% 0.008 250)',
    ],
    '--color-text-disabled': [
      'oklch(55% 0.010 250)',
      'oklch(68% 0.010 250)',
    ],
    '--color-icon-primary': [
      'oklch(19% 0.010 60)',
      'oklch(95% 0.005 250)',
    ],
    '--color-icon-secondary': [
      'oklch(45% 0.012 250)',
      'oklch(71% 0.010 250)',
    ],
    '--color-border': [
      'oklch(86% 0.008 250)',
      'oklch(31% 0.010 250)',
    ],
    '--color-border-emphasized': [
      'oklch(72% 0.010 250)',
      'oklch(42% 0.012 250)',
    ],
    '--color-border-control': [
      'oklch(72% 0.010 250)',
      'oklch(42% 0.012 250)',
    ],
    '--color-info': ['oklch(48% 0.14 250)', 'oklch(77% 0.12 245)'],
    '--color-info-muted': ['oklch(93% 0.025 245)', 'oklch(26% 0.045 245)'],
    '--color-on-info': ['oklch(99% 0.002 250)', 'oklch(17% 0.008 250)'],
    '--color-text-info': ['oklch(42% 0.14 250)', 'oklch(82% 0.10 245)'],
    '--color-on-info-muted': ['oklch(42% 0.14 250)', 'oklch(82% 0.10 245)'],
    '--color-success': ['oklch(48% 0.13 150)', 'oklch(76% 0.13 150)'],
    '--color-success-muted': ['oklch(93% 0.03 150)', 'oklch(24.5% 0.03 150)'],
    '--color-on-success': ['oklch(99% 0.002 150)', 'oklch(17% 0.008 250)'],
    '--color-text-success': ['oklch(38% 0.12 150)', 'oklch(82% 0.12 150)'],
    '--color-on-success-muted': ['oklch(38% 0.12 150)', 'oklch(82% 0.12 150)'],
    '--color-error': ['oklch(50% 0.17 25)', 'oklch(72% 0.15 27)'],
    '--color-error-muted': ['oklch(94% 0.03 25)', 'oklch(24.5% 0.035 25)'],
    '--color-on-error': ['oklch(99% 0.002 25)', 'oklch(17% 0.008 250)'],
    '--color-text-error': ['oklch(42% 0.16 25)', 'oklch(82% 0.12 27)'],
    '--color-on-error-muted': ['oklch(42% 0.16 25)', 'oklch(82% 0.12 27)'],
    '--color-shadow': ['transparent', 'transparent'],
    '--shadow-low': 'none',
    '--shadow-med': 'none',
    '--shadow-high': 'none',
    '--radius-inner': '4px',
    '--radius-element': '6px',
    '--radius-container': '10px',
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
  localTokens: {
    '--color-cool': ['oklch(48% 0.14 250)', 'oklch(77% 0.12 245)'],
    '--color-cool-soft': ['oklch(93% 0.025 245)', 'oklch(26% 0.045 245)'],
    '--color-accent-soft': ['oklch(93% 0.04 80)', 'oklch(27% 0.045 80)'],
  },
  components: {
    button: {
      base: {
        fontWeight: '500',
        borderRadius: 'var(--radius-element)',
        whiteSpace: 'nowrap',
      },
      'variant:secondary': {
        backgroundColor: 'var(--color-background-card)',
        borderColor: 'var(--color-border-emphasized)',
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
        borderRadius: 'var(--radius-container)',
        boxShadow: 'none',
      },
      'variant:muted': {
        backgroundColor: 'var(--color-background-muted)',
        borderColor: 'var(--color-border)',
      },
    },
    badge: {
      base: {
        fontFamily: 'var(--font-family-body)',
        fontSize: '0.75rem',
        fontWeight: '500',
        borderRadius: 'var(--radius-inner)',
      },
    },
  },
});

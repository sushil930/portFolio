/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: ['selector', '[data-resolved-theme="dark"]'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        void: 'var(--bg-void)',
        charcoal: 'var(--bg-charcoal)',
        elevated: 'var(--bg-elevated)',
        ink: 'var(--fg-primary)',
        silver: 'var(--fg-secondary)',
        ash: 'var(--fg-muted)',
        hairline: 'var(--border-hairline)',
        hud: 'var(--border-hud)',
        accent: 'var(--accent-primary)',
        telemetry: 'var(--accent-telemetry)',
        danger: 'var(--accent-danger)',
      },
    },
  },
  plugins: [],
};

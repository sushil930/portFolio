# AI Software Developer — Procedural ASCII Chiaroscuro Portfolio

A modern, high-contrast developer portfolio built with **React 19, TypeScript, Tailwind CSS, and Vite**, featuring real-time procedural ASCII density-ramp rendering, 8×8 ordered Bayer dithering, Computer Vision HUD telemetry overlays, an Archival Paper light-mode toggle, and an interactive CLI terminal.

## Customizing Your Profile & Projects

All personal identity details, flagship projects, benchmarks, skills matrix, and manifesto copy live in one central file:

- [`src/data/portfolio.ts`](src/data/portfolio.ts)

Update `PORTFOLIO_CONFIG.brand`, `PORTFOLIO_CONFIG.projects`, `PORTFOLIO_CONFIG.capabilities`, and `PORTFOLIO_CONFIG.manifesto` to make the portfolio yours.

## Development & Build

```bash
pnpm install
pnpm dev
pnpm build
```

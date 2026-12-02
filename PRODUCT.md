# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js (App Router, TypeScript, Tailwind CSS) — multi-route portfolio with home landing page (`/`), dedicated systems catalog (`/projects`), and static-generated project dossiers (`/projects/[slug]`).

## Users

Engineering leaders, CTOs, technical founders, and hiring managers evaluating **Sushil Patel** (`@sushil930`), an AI Full-Stack Developer, for engineering roles or technical collaboration.

## Product Purpose

Showcases Sushil Patel's shipped AI, computer vision, full-stack, Rust, and security engineering work on a Desert Cartoon themed landing page (`Hero -> Projects -> Skills -> About Me & Education -> Get In Touch`), linked to a complete `/projects` archive and `/projects/[slug]` architecture dossiers.

## Positioning

Combines an unmistakable illustrated Desert Mesa Cartoon aesthetic (`Golden Desert Mesa Sunset-herobackground.png` + Western display header for Sushil Patel) with concrete, verifiable engineering proof across 8 real GitHub repositories—zero buzzword fluff or generic dark-mode neon templates.

## Operating Context

Evaluated on desktop and mobile browsers by hiring managers and engineers inspecting real repositories, live deployments, skill coverage, academic background, and direct contact conduits.

## Capabilities and Constraints

- Routes: `/` (strict order: Hero Intro -> Projects -> Skills [names + logos only] -> About Me [including Education] -> Get In Touch), `/projects` (complete searchable/filterable 8-repository archive), and `/projects/[slug]` (SSG engineering dossier per repository).
- Top navigation links (`HERO`, `PROJECTS`, `SKILLS`, `ABOUT`, `CONTACT` + `GET IN TOUCH`) scroll cleanly on `/` and route cleanly across `/projects*`.
- Skills section displays **only skill names with logos** (no descriptions, no progress bars).
- All 8 projects are verified public GitHub repositories authored by `@sushil930` (`src/data/portfolio.ts`).
- Contact email and LinkedIn/university details remain clearly marked editable placeholders until user supplies custom values; MCA degree context is grounded in repository documentation.

## Brand Commitments

- **Desert Cartoon Theme** anchored directly on `public/Golden Desert Mesa Sunset-herobackground.png` (`1672×941`).
- **3 Extracted Core Colors:** Desert Gold (`#FAA85F`), Dusk Mesa Plum (`#5E4A6C`), and Terracotta Canyon Clay (`#CD7F64`), balanced with Sun-Bleached Parchment (`#FBF2DE`) ground and Cartoon Ink Espresso (`#241418`) outlines/text.
- **Western Display Font (`Rye`)** used for the Hero main header displaying **`SUSHIL PATEL`**.

## Evidence on Hand

- Hero artwork at `public/Golden Desert Mesa Sunset-herobackground.png` (`1672×941`).
- Real project metadata, tech stacks, pipeline stages, and live deployment URLs sourced from `@sushil930`'s 8 public GitHub repositories (`src/data/portfolio.ts`).

## Product Principles

1. Visual world meets engineering proof: every section stays cohesive in the Desert Cartoon system while surfacing real GitHub repositories and live demos.
2. Strict landing sequence: Intro Hero -> Projects -> Skills (logos & names only) -> About Me & Education -> Get In Touch.
3. Tactile legibility: `#241418` ink on `#FBF2DE` Parchment and `#FAA85F` Desert Gold meets WCAG AA/AAA contrast without harsh glare.
4. Effortless exploration: direct `Full Case Study ->`, `Live ↗`, `GitHub ↗`, and `Browse All Projects ->` navigation without modal traps.

## Accessibility & Inclusion

- High-contrast ink-on-parchment and parchment-on-plum combinations (`>= 6.8:1` primary pairs).
- Full keyboard navigation, visible focus rings, semantic landmarks (`header`, `main`, `section`, `footer`), crisp stroke/geometric SVGs, and `prefers-reduced-motion` support.

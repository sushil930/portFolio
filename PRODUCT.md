# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js (App Router, TypeScript) — specified by user; home landing route (`/`), dedicated systems catalog (`/projects`), and static-generated project dossiers (`/projects/[slug]`).

## Users

Engineering leaders, CTOs, and technical hiring managers evaluating a Senior/Staff AI Full-Stack Developer for full-time or technical leadership roles.

## Product Purpose

A broadsheet portfolio showcasing production AI and full-stack software engineering capability across the main six-section landing page (Hero, Stack, Skills, Projects, Education, Contact), paired with a dedicated `/projects` catalog and individual `/projects/[slug]` engineering dossiers that move evaluators to email inquiry or repository inspection.

## Positioning

Treats an AI Full-Stack Developer's career record like a verifiable technical broadsheet rather than a generic SaaS template or glowing-dark-mode resume—pairing system architecture specifics, inference/evaluation engineering, and shipped full-stack products with editorial clarity.

## Operating Context

Reviewed on desktop and mobile browsers by busy technical evaluators scanning quickly on `/` for architecture proof, then diving into `/projects` and `/projects/[slug]` to filter by domain/stack and inspect system tradeoffs.

## Capabilities and Constraints

- Routes: `/` (strict Hero -> Stack -> Skills -> Projects -> Education -> Contact order), `/projects` (complete searchable/filterable systems ledger), and `/projects/[slug]` (deep-dive case study per project).
- Top navigation `PROJECTS` scrolls to `#projects` when on `/`, highlights active when on `/projects*`, and routes cleanly back to `/#...` anchors from sub-pages.
- Landing page Section `04` showcases featured projects and provides a direct `Browse All Projects` navigation trigger to `/projects`.
- Built on Next.js.
- All 8 showcased projects are verified public GitHub repositories authored by `@sushil930` (`src/data/project-links.txt`); personal bio, stack/skills, education, and contact placeholders remain editable sample entries in `src/data/portfolio.ts`.
- No fabricated external endorsements, client logos, or live-production claims presented as verified user facts.

## Brand Commitments

- Newspaper editorial theme (user-specified).
- Strictly black ink color palette — achromatic ink-on-newsprint values only; no chromatic color accents (user-specified).
- Physical newspaper paper ground sourced from `assets/newspaper-texture.jpeg` (served seamlessly via `public/textures/newspaper-texture.jpeg`) with ink typography, rules, and plates embedded directly into the paper grain.

## Evidence on Hand

- User-supplied newspaper paper texture at `assets/newspaper-texture.jpeg` (`736×1308` neutral monochrome scan, processed into seamless tile `public/textures/newspaper-texture.jpeg`).
- Real project specifications, dependencies, and live deployment URLs sourced directly from the 8 GitHub repositories listed in `src/data/project-links.txt` (`Vision-Based-Automated-Attendance-System`, `HabitFlow-RustProject`, `AI_Document_Risk_Classifier`, `AI-Career-Forge`, `TOTP-Vault`, `PassKeyForge`, `cpu-scheduler-pro`, `house-price-intelligence-system`).

## Product Principles

1. Proof over adjectives: every project and stack claim names architecture, constraints, and measurable engineering shape.
2. Strict narrative order: Hero, Stack, Skills, Projects, Education, Contact read cleanly as one cohesive broadsheet sequence on `/`, expanding cleanly into `/projects` and `/projects/[slug]`.
3. Unbroken black-ink discipline: hierarchy comes from typography, weight, hairlines, column structure, and tonal ink density—never chromatic color.
4. Frictionless evaluation: GitHub, resume summary, project dossiers, and direct contact actions sit visibly without modal traps.

## Accessibility & Inclusion

- High-contrast black ink on newsprint paper meeting WCAG AA/AAA text contrast.
- Full keyboard navigation, visible focus indicators in black ink, semantic landmarks across all sections and sub-routes, and `prefers-reduced-motion` support.

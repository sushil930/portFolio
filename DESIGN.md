---
name: "Sushil Patel — AI Full-Stack Developer"
description: "Desert Mesa Cartoon portfolio and engineering showcase grounded in warm parchment, dusk plum, terracotta clay, desert gold, and crisp 2px espresso ink outlines."
colors:
  desert-gold: "#FAA85F"
  desert-gold-deep: "#F99B57"
  desert-gold-active: "#E88B44"
  dusk-plum: "#5E4A6C"
  dusk-plum-light: "#795F7D"
  dusk-plum-active: "#4A3956"
  terracotta: "#CD7F64"
  terracotta-tint: "rgba(205, 127, 100, 0.35)"
  parchment: "#FBF2DE"
  parchment-wash: "#F3E4C6"
  parchment-active: "#EAD7B0"
  ink-espresso: "#241418"
  ink-umber: "#4E3335"
  espresso-hairline: "rgba(36, 20, 24, 0.2)"
typography:
  display:
    fontFamily: "Rye, Georgia, serif"
    fontSize: "6rem"
    fontWeight: 400
    lineHeight: 0.94
    letterSpacing: "0.01em"
  headline:
    fontFamily: "Zilla Slab, Georgia, serif"
    fontSize: "2.25rem"
    fontWeight: 600
    lineHeight: 1.18
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Zilla Slab, Georgia, serif"
    fontSize: "1.35rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Public Sans, system-ui, -apple-system, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  label:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0em"
rounded:
  sm: "6px"
  md: "8px"
  lg: "10px"
  xl: "12px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  "2xl": "48px"
  "3xl": "64px"
components:
  button-gold:
    backgroundColor: "{colors.desert-gold}"
    textColor: "{colors.ink-espresso}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "10px 20px"
  button-gold-hover:
    backgroundColor: "{colors.desert-gold-deep}"
    textColor: "{colors.ink-espresso}"
  button-gold-active:
    backgroundColor: "{colors.desert-gold-active}"
    textColor: "{colors.ink-espresso}"
  button-plum:
    backgroundColor: "{colors.dusk-plum}"
    textColor: "{colors.parchment}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "6px 14px"
  button-plum-hover:
    backgroundColor: "{colors.dusk-plum-light}"
    textColor: "{colors.parchment}"
  button-plum-active:
    backgroundColor: "{colors.dusk-plum-active}"
    textColor: "{colors.parchment}"
  button-parchment:
    backgroundColor: "{colors.parchment}"
    textColor: "{colors.ink-espresso}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "10px 16px"
  button-parchment-hover:
    backgroundColor: "{colors.parchment-wash}"
    textColor: "{colors.ink-espresso}"
  button-parchment-active:
    backgroundColor: "{colors.parchment-active}"
    textColor: "{colors.ink-espresso}"
  chip-filter:
    backgroundColor: "{colors.parchment}"
    textColor: "{colors.ink-espresso}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "6px 12px"
  chip-filter-hover:
    backgroundColor: "{colors.parchment-wash}"
    textColor: "{colors.ink-espresso}"
  chip-filter-active:
    backgroundColor: "{colors.desert-gold}"
    textColor: "{colors.ink-espresso}"
  chip-tag:
    backgroundColor: "{colors.parchment-wash}"
    textColor: "{colors.ink-espresso}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "2px 10px"
  card-panel:
    backgroundColor: "{colors.parchment}"
    textColor: "{colors.ink-espresso}"
    rounded: "{rounded.xl}"
    padding: "24px"
  card-skill:
    backgroundColor: "{colors.parchment}"
    textColor: "{colors.ink-espresso}"
    rounded: "{rounded.lg}"
    padding: "20px 12px"
  input-field:
    backgroundColor: "{colors.parchment}"
    textColor: "{colors.ink-espresso}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "8px 12px"
  nav-header:
    backgroundColor: "{colors.dusk-plum}"
    textColor: "{colors.parchment}"
    height: "56px"
    padding: "0px 48px"
---

# Design System: Sushil Patel — AI Full-Stack Developer

## Overview

**Creative North Star: "Desert Mesa Cartoon Broadsheet"**

This visual system frames Sushil Patel's (`@sushil930`) AI Full-Stack Developer portfolio inside an illustrated Desert Mesa Cartoon world anchored directly by `public/Golden Desert Mesa Sunset-herobackground.png`. Rather than generic dark-mode SaaS cards or floating drop shadows, the system grounds every view in Sun-Bleached Parchment (`#FBF2DE`) and Parchment Wash (`#F3E4C6`) surfaces enclosed by crisp `2px` Cartoon Ink Espresso (`#241418`) outlines, punctuated by Dusk Mesa Plum (`#5E4A6C`), Terracotta Canyon Clay (`#CD7F64`), and Desert Gold (`#FAA85F`) interactive accents.

A sticky `56px` Dusk Plum header anchors navigation above the full-bleed sunset hero, splitting a monumental top `Rye` display header (`Sushil Patel` up to `6rem`) and `#FAA85F` role row cleanly across the open sunset sky, left setting sun, and twin mesas above a lower hairline rail carrying the intro thesis and strictly two `44px` CTAs. Across `Selected Projects`, `Skills`, `About Me`, `Get In Touch`, `/projects`, and `/projects/[slug]`, structural hierarchy relies on flat `2px` ink borders, quiet `1px` internal hairlines, full-bleed Dusk Plum and Terracotta header bands, `16` palette-matched custom tech emblems, and restrained editorial motion (`cubic-bezier(0.22, 1, 0.36, 1)` at `150ms`–`180ms`) with full `prefers-reduced-motion` and `@media print` fallbacks.

**Key Characteristics:**
- Warm five-register Desert Mesa palette (`#FAA85F`, `#5E4A6C`, `#CD7F64`, `#FBF2DE`, `#241418`) extracted directly from the hero mesa sunset illustration
- Flat `2px solid #241418` cartoon ink framing with `6px`–`12px` architectural corners and zero box shadows across panels, buttons, chips, and inputs
- Four-voice typographic system pairing Western `Rye` hero display, `Zilla Slab` structural headers, `Public Sans` engineering prose, and tabular `JetBrains Mono` metadata
- Full-bleed Dusk Plum (`#5E4A6C`) and Terracotta (`#CD7F64`) container bands paired with `rgba(36, 20, 24, 0.2)` internal table dividers
- Custom `24×24` SVG technology logos colored strictly in the Desert Cartoon palette alongside `16×16` square-capped UI stroke icons
- Accessible contrast pairs (`#241418` on `#FBF2DE` / `#FAA85F`, `#FBF2DE` on `#5E4A6C` / `#241418`), `2px` keyboard focus rings (`.focus-light` in `#FAA85F` on dark surfaces), and print normalization

## Colors

A warm, daylight-first cartoon palette pulled from twilight mesa purple, canyon clay, golden sun, sun-bleached parchment, and deep espresso comic ink. Reserved `:root` variable `--terracotta-deep` (`#B1655F`) exists in `src/app/globals.css` as an unused darker register; `--dusk-plum-deep` (`#2B1D33`) anchors the Hero upper-left twilight corner scrim (`rgba(43, 29, 51, 0.88)`).

### Primary
- **Desert Gold** (`#FAA85F` / `desert-gold`): Primary `.gold-button` CTAs (`GET IN TOUCH`, `Explore Projects`, `Send Message`, `Browse All Projects`), Hero `AI Full-Stack Developer` role sub-headline, selected domain/topic filter chips, `DISPATCH RECORDED` receipt stamp, active mobile nav tile, nav underline highlight, `.focus-light` outline on dark surfaces, and footer role nameplate.
- **Desert Gold Deep** (`#F99B57` / `desert-gold-deep`): Hover state fill for `.gold-button` controls.
- **Desert Gold Active** (`#E88B44` / `desert-gold-active`): Active press state fill for `.gold-button` controls.

### Secondary
- **Dusk Mesa Plum** (`#5E4A6C` / `dusk-plum`): Sticky `56px` masthead background, `Get In Touch` section band, `All 08 Repositories` archive banner, `.plum-button` actions, `Execution Pipeline` header/footer bars, archive ledger column header bar, interactive text links, and scrollbar thumb.
- **Dusk Plum Light** (`#795F7D` / `dusk-plum-light`): Hover state fill for `.plum-button` controls.
- **Dusk Plum Active** (`#4A3956` / `dusk-plum-active`): Active press state fill for `.plum-button` controls.

### Tertiary
- **Terracotta Canyon Clay** (`#CD7F64` / `terracotta`): `12px` horizon bar separating Hero from Projects, `Education` panel header band, `Send a Message` panel header band, featured archive specimen banner, and warm accent fills across custom tech logos and `icon.svg`.
- **Terracotta Tint** (`rgba(205, 127, 100, 0.35)` / `terracotta-tint`): Translucent canyon wash for project category/year tags, `About Me` location chip, and inline form validation alert banners (also used at `30%` opacity on `/projects` domain badges, dossier stack chips, and contact topic hovers).

### Neutral
- **Sun-Bleached Parchment** (`#FBF2DE` / `parchment`): Global document background, `.cartoon-panel` interior fill, `.parchment-button` fill, form input background, skill tile fill, and light knocked-out ink on Dusk Plum and Espresso surfaces.
- **Parchment Wash** (`#F3E4C6` / `parchment-wash`): `.cartoon-panel-wash` fill, `Skills` full-bleed band, project `Execution Pipeline` grid, expanded `Architecture Notes` drawer surface, dispatch receipt summary block, stack tags, and `.parchment-button` / table row hover fills.
- **Parchment Active** (`#EAD7B0` / `parchment-active`): Active press state fill for `.parchment-button` controls.
- **Cartoon Ink Espresso** (`#241418` / `ink-espresso`): Primary body copy, display headings, `2px` perimeter borders on all panels/buttons/inputs/sections, `1.5px` tech logo strokes, `2px` default `:focus-visible` outlines, caret color, and global `<footer>` background.
- **Roasted Umber Ink** (`#4E3335` / `ink-umber`): Project subtitles, section lead summaries, education institution labels, secondary handles, input placeholders, and GitHub link captions.
- **Espresso Hairline** (`rgba(36, 20, 24, 0.2)` / `espresso-hairline`): Translucent `1px`–`2px` interior cell dividers across pipelines, project subtitle rules, education entries, archive ledger rows, and drawer sections (spanning `15%`–`25%` opacity `#241418`).

### Named Rules
**The Cartoon Ink Anchor Rule.** Never drop `#241418` outlines below `2px` on primary interactive controls or `.cartoon-panel` containers; reserve `1px` `#241418` borders for compact `6px`-radius tags and `15%`–`25%` opacity `#241418` rules for internal cell dividers.

**The Warm Ground Containment Rule.** Keep reading surfaces on `#FBF2DE` Parchment or `#F3E4C6` Parchment Wash with `#241418` text; reserve `#5E4A6C` Dusk Plum and `#241418` Espresso backgrounds strictly for structural headers, section bands, footer chrome, and `.plum-button` controls paired with `#FBF2DE` or `#FAA85F` ink.

## Typography

**Western Display Font:** Rye (with Georgia, serif)
**Structural Display Font:** Zilla Slab (with Georgia, serif)
**Body Font:** Public Sans (with system-ui, -apple-system, sans-serif)
**Label/Mono Font:** JetBrains Mono (with ui-monospace, SFMono-Regular, monospace)

**Character:** `Rye` anchors the Hero nameplate with unmistakable illustrated Western personality, `Zilla Slab` carries structured slab-serif engineering authority across sections and dossiers, `Public Sans` keeps prose crisp and neutral, and `JetBrains Mono` organizes stack tags, indices, and controls with mechanical precision.

### Hierarchy
- **Display** (`400`, `clamp(3.15rem, 8.2vw, 6rem)`, `0.94` line-height, `0.01em` tracking): Reserved exclusively for the Hero `<h1>` (`Sushil Patel`) in `Rye` over `#FBF2DE` Cream Parchment.
- **Headline** (`600`, `1.75rem` mobile / `2.25rem` `sm+` for home section `<h2>` headings; `2.2rem`–`3.4rem` at `1.08` line-height and `-0.02em` tracking for `/projects` and `/projects/[slug]` `<h1>` headings): `Zilla Slab` primary anchors across sections and secondary routes.
- **Title** (`600`, `1.5rem`–`1.85rem` lead project titles / `1.35rem` secondary project cards / `1.35rem`–`1.75rem` Hero role title / `1.15rem`–`1.4rem` card & dossier headers / `17px` masthead wordmark, `1.18`–`1.2` line-height, `-0.01em` tracking): `Zilla Slab` titles.
- **Body** (`400`–`500`, `0.9375rem` (`15px`) default project summaries, `16px` (`1.6`–`1.68` line-height) Hero intro and `About Me` prose, `14px` (`500`) skill names and form values, `14px` pipeline/drawer copy): `Public Sans` constrained to `48ch`–`66ch` reading widths.
- **Label** (`400`–`500`, `0.75rem` (`12px`) standard floor across metadata, stack tags, pipeline steps, and form labels; `13px`–`14px` `Public Sans` controls on buttons, nav links, and filter pills, sentence case with `.tabular-nums`): `JetBrains Mono` technical metadata.

### Named Rules
**The Single-Stage Western Display Rule.** Restrict `Rye` (`font-western`) strictly to the Hero `<h1>` nameplate; never apply `Rye` to body copy, section headers (`<h2>`–`<h4>`), buttons, or badges, where `Zilla Slab` and `Public Sans` own readability.

**The 12px Sentence-Case Metadata Floor Rule.** Keep `JetBrains Mono` labels, chips, indices, and navigation metadata at or above `12px` (`0.75rem`) in natural sentence case (zero shouty uppercase tracking) with `.tabular-nums` on every year, step code, and repository count.

## Layout

Content spans a centered `1360px` maximum width (`max-w-[1360px]`) with responsive horizontal gutters (`24px` mobile, `32px` at `640px`, `48px` at `1024px`) and vertical section rhythm of `64px` (`py-16`) on mobile and `80px` (`lg:py-20`) on desktop anchored to a strict `4px` spacing grid. A sticky `56px` (`h-14`) Dusk Plum header sits at `z-40` paired with `scroll-padding-top: 4.5rem` (`72px`) on `<html>` so anchor scrolling clears the masthead cleanly.

Sections follow a strict top-to-bottom story on `/` and a matching `12`-column CSS Grid (`lg:grid-cols-12`) across complex modules:
- **Hero Intro (`#hero`):** Full-bleed illustrated desert stage (`min-h-[620px]`, `lg:h-[calc(100svh-3.5rem)] lg:min-h-[640px] lg:max-h-[820px]`) splitting a wide monumental `Rye` `<h1>` (`max-w-[1120px]`) and role row at top from a bottom `border-t border-[#FBF2DE]/25` hairline rail (`lg:col-span-6` intro thesis left, `lg:col-span-6` strictly two `44px` actions right), leaving the sunset sky, left setting sun, twin mesas, cacti, and desert floor open across the center above a `12px` (`h-3`) `#CD7F64` Terracotta horizon bar.
- **Selected Projects (`#projects`):** Lead featured repository renders a `6/6` split (`lg:col-span-6` narrative left, `lg:col-span-6` `2×2` Execution Pipeline grid right inside one `.cartoon-panel`), followed by a `3`-column grid (`lg:grid-cols-3`, `2` cols when filtered to 2 items) of remaining featured cards and a full-width Dusk Plum archive callout bar.
- **Skills (`#skills`):** Full-bleed `#F3E4C6` Parchment Wash band bounded top and bottom by `2px solid #241418` borders, displaying 16 uniform tiles (`12px` radius, hairline `rgba(36, 20, 24, 0.25)` borders) in a `2` (`default`) → `4` (`sm`/`lg`) → `8` (`xl`) column grid containing only logos and names.
- **About Me (`#about`):** Balanced `6/6` split (`gap-8 lg:gap-10`) pairing bio narrative and quiet `#F3E4C6` summary tags left with a Terracotta-header `Education` `.cartoon-panel` right.
- **Get In Touch (`#contact`):** Full-bleed `#5E4A6C` Dusk Plum band (`border-t-2 border-[#241418]`) using a `5/7` split (`lg:col-span-5` availability, copy-email, link stack, and print CTA left; `lg:col-span-7` Terracotta-header message form or dispatch receipt right) above a `#241418` Espresso `<footer>`.
- **Archive & Dossiers (`/projects`, `/projects/[slug]`):** `/projects` pairs a filterable `12`-column specimen card with a `12`-column `All repositories ledger` (`1/4/2/3/2` column spans above `1024px`); `/projects/[slug]` uses `4`-column metadata and pipeline grids, a `3`-column `.cartoon-panel-wash` tradeoffs grid, a `5/7` stack/deliverables split, and `2`-column adjacent dossier navigation.
- **Print (`@media print`):** Resets body to `#ffffff`/`#000000`, hides `header[data-site-nav]` and `[data-no-print]` interactive controls, and applies `break-inside: avoid` to sections.

## Elevation & Depth

All structural surfaces, cards, buttons, chips, inputs, and sticky navigation panels sit completely flat (`box-shadow: none`) without ambient or hard offset box-shadows. Depth and spatial hierarchy rely on cartoon ink linework and color-blocked contrast:
- **Section & Stage Boundaries:** Full-width `2px solid #241418` borders and the `12px` `#CD7F64` Terracotta horizon strip cleanly slice major thematic bands (`Hero`, `Skills`, `Get In Touch`, `Footer`).
- **Tonal Surface Layering:** Primary content cards lift off `#FBF2DE` via `2px` `#241418` outlines (`cartoon-panel`), inset blocks shift to `#F3E4C6` Parchment Wash (`cartoon-panel-wash`, pipeline grids, expanded notes drawers, Skill band), compact tags and nested elements recede into `1px` `rgba(36, 20, 24, 0.15)`–`0.2` hairlines, and card header bars saturate into `#5E4A6C` Dusk Plum or `#CD7F64` Terracotta.
- **Directional Hero Scrim:** `HeroSection` pairs a full-width top Dusk Plum atmospheric gradient (`linear-gradient(to bottom, rgba(43,29,51,0.9), rgba(68,50,82,0.72) 54%, transparent)`) with a bottom espresso ground fade (`linear-gradient(to top, rgba(36,20,24,0.92), rgba(36,20,24,0.72) 54%, transparent)`) so top display lettering and lower thesis/actions meet AAA contrast while keeping the center sky, sun, mesas, and cacti clear.

### Named Rules
**The Flat Cartoon Framing Rule.** Convey containment and elevation exclusively through `2px solid #241418` outer borders, quiet inner hairlines, and tonal fills (`#FBF2DE`, `#F3E4C6`, `#5E4A6C`, `#CD7F64`); keep structural cards, panels, buttons, and inputs free of `box-shadow`.

## Shapes

The system softens rigid technical grids with a disciplined four-tier architectural corner scale (`6px` → `8px` → `12px`) bounded by espresso ink and obeying nested radius math (`inner = outer − padding`):
- **Outer Containers (`12px` radius):** `.cartoon-panel`, `.cartoon-panel-wash`, skill tiles, and the `All 8 repositories` banner use `12px` corners with `overflow-hidden`.
- **Controls, Inputs & Drawers (`8px` radius):** `.gold-button`, `.plum-button`, `.parchment-button`, interactive filter/topic chips, inputs, textareas, mobile nav tiles, expanded `Architecture notes` drawers, and submitted receipt summary boxes share an `8px` radius (`12px` outer − `4px`/`24px` nesting floor).
- **Metadata Tags (`6px` radius):** Non-interactive stack badges, category/year pills, summary chips, and `Dispatch recorded` stamps step down to `6px` corners with `1px` `rgba(36, 20, 24, 0.2)` borders.
- **Iconography & Emblem Language:** UI utility icons (`src/components/Icons.tsx`) use uniform `16×16` stroke SVGs (`strokeWidth={1.5}`, `strokeLinecap="square"`, `strokeLinejoin="miter"`). Skill emblems (`src/components/TechLogos.tsx`) use custom `24×24` vector marks outlined in `1.5px` `#241418` and filled strictly with `#5E4A6C`, `#FAA85F`, `#CD7F64`, `#FBF2DE`, and `#F3E4C6`. The site favicon (`src/app/icon.svg`) echoes the same `32×32` rounded mesa-and-sun emblem (`rx="6"`).

## Components

Every interactive component enforces `150ms` `cubic-bezier(0.22, 1, 0.36, 1)` transitions (respecting `prefers-reduced-motion: reduce`), `2px solid #241418` borders on primary controls, `:active` `scale(0.98)` press feedback (disabled under `prefers-reduced-motion`), and visible `2px` `:focus-visible` outlines (`offset: 2px`).

### Buttons
Tactile, cartoon-inked rectangular triggers with warm tonal state shifts and sentence-case labels.
- **Shape:** Rounded rectangle (`8px` radius, `2px solid #241418` border).
- **Primary (`.gold-button`):** `#FAA85F` Desert Gold fill with `#241418` sentence-case `Public Sans` label (`13px`–`14px`, `600`); `h-11 px-5` in Hero/Contact (`h-9 px-4` compact in `56px` masthead, `h-10` in archive cards).
- **Hover / Focus:** Shifts fill to `#F99B57` on hover and `#E88B44` with `scale(0.98)` on `:active`; directional arrows inside `.group` buttons translate `2px` right under `motion-safe`; `:focus-visible` applies a `2px solid #241418` outline at `2px` offset.
- **Secondary (`.plum-button`, `.parchment-button`):**
  - `.plum-button`: `#5E4A6C` fill, `#FBF2DE` ink (`h-9 px-4`), shifting to `#795F7D` on hover and `#4A3956` on `:active`.
  - `.parchment-button`: `#FBF2DE` fill, `#241418` ink (`h-11 px-5` in Hero/Contact, `h-9 px-3` copy button, `40×40px` mobile menu button), shifting to `#F3E4C6` on hover and `#EAD7B0` on `:active`.

### Chips
Compact selectors and technology metadata pills balancing interactive filters against quiet static tags.
- **Style:** Interactive domain/topic filter chips use `8px` radius, `2px solid #241418` border, `h-9 px-3`, and `13px` `Public Sans` (`500`); static stack/category tags use `6px` radius, `1px solid rgba(36, 20, 24, 0.2)` border, `px-2 py-1`, and `12px` sentence-case `JetBrains Mono`.
- **State:** Domain filters default to `#FBF2DE` (`hover: #F3E4C6`) and fill `#FAA85F` when `aria-pressed="true"`; contact topic selectors default to `#F3E4C6` (`hover: rgba(205, 127, 100, 0.25)`) and fill `#FAA85F` when selected. Static stack and summary tags sit quietly on `#F3E4C6` (`rgba(205, 127, 100, 0.2)` for domain/year badges).

### Cards / Containers
Cartoon-inked modular frames combining parchment bodies with bold colored header bands.
- **Corner Style:** `12px` radius (`.cartoon-panel`, `.cartoon-panel-wash`, skill tiles).
- **Background:** `#FBF2DE` Parchment interior (`.cartoon-panel`), `#F3E4C6` Parchment Wash (`.cartoon-panel-wash` and nested pipeline panes), topped by `#5E4A6C` Dusk Plum (`#FBF2DE` text) or `#CD7F64` Terracotta (`#241418` text) full-width header bands.
- **Shadow Strategy:** Flat `box-shadow: none`; depth via `2px solid #241418` outer borders and color-blocked bands.
- **Border:** `2px solid #241418` outer perimeter (`1px rgba(36, 20, 24, 0.25)` on Skill tiles) with `1px` `rgba(36, 20, 24, 0.15)` interior dividers.
- **Internal Padding:** `24px` (`p-6`, `lg:p-8` on lead panels) on project/dossier/contact containers; `16px` (`p-4`, `sm:py-5`) on centered Skill tiles.

### Inputs / Fields
High-contrast parchment inputs beneath sentence-case monospace labels with warm validation feedback.
- **Style:** `2px solid #241418` stroke, `#FBF2DE` background, `8px` radius, `h-10 px-3` (`pl-4 pr-16` on archive search input), `14px` `Public Sans` text, `#4E3335` placeholders, positioned beneath `12px` sentence-case `JetBrains Mono` labels.
- **Focus:** `2px solid #241418` outline with `2px` offset on `:focus-visible`.
- **Error / Disabled:** Validation errors display a `1px solid rgba(36, 20, 24, 0.2)` `rgba(205, 127, 100, 0.25)` (`8px` radius) `Check fields:` alert banner plus `—` prefixed `12px` mono inline error messages under invalid fields (`aria-invalid="true"`). Valid submission plays `.receipt-enter` (`180ms` `receiptSettle`, fading in `150ms` under `prefers-reduced-motion`) revealing a `Dispatch recorded · Ref SP-2026-...` `#FAA85F` stamp, `#F3E4C6` `8px`-radius summary card, and `mailto:` action.

### Navigation
Sticky `56px` Dusk Plum masthead (`#5E4A6C`, `border-b-2 border-[#241418]`, `#FBF2DE` text) housing `Sushil Patel` (`17px` `Zilla Slab` `600`) + `@sushil930` (`12px` mono) left, `Hero · Projects · Skills · About · Contact` sentence-case links (`14px` `Public Sans`, active/current state underlined in `2px` `#FAA85F` at `6px` offset) center, and `.gold-button` `Get in touch` CTA (`h-9 px-4`) right. Dark-surface links use `.focus-light` (`2px solid #FAA85F` focus ring). Below `768px` (`md`), links collapse behind a `40×40px` `.parchment-button` toggle opening an `8px`-radius 2-column drawer (`#FAA85F` active tile, `#FBF2DE` inactive tiles).

### Signature Component: Execution Pipeline Grid & Architecture Notes Drawer
Lead project cards (`ProjectsSection` and `/projects`) pair a `2×2` `#F3E4C6` `Execution pipeline` step grid beneath a `#5E4A6C` Dusk Plum band (`Execution pipeline · Fig. 1`) with `ProjectArchitectureDrawer`—a hairline-separated disclosure toggle (`PlusIcon`/`MinusIcon` + `Case study`, `Live`, `GitHub` links) mounting a `#F3E4C6` `8px`-radius 3-part breakdown (`Problem constraint`, `System decision`, `Engineering tradeoff`) with a paint-only `.drawer-enter` opacity/translate transition (`180ms` `cubic-bezier(0.22, 1, 0.36, 1)`).

## Do's and Don'ts

### Do:
- **Do** build every surface, band, button, and SVG emblem strictly from the Desert Mesa palette (`#FBF2DE`, `#F3E4C6`, `#FAA85F`, `#5E4A6C`, `#CD7F64`, `#241418`, `#4E3335`) and reserve `#FAA85F` highlights for primary actions and active selections.
- **Do** enclose primary `.cartoon-panel` containers and interactive buttons/inputs in `2px solid #241418` borders while keeping tags, dividers, and skill tiles calm with `1px` hairlines on the `4px` spacing grid and `6px`/`8px`/`12px` radius scale.
- **Do** keep `Rye` reserved for the Hero `<h1>`, `Zilla Slab` (`600`) for structural headings, `Public Sans` (`400`–`600`) for prose, controls, and skill names, and `JetBrains Mono` (`400`–`500`, `>= 12px`, sentence case, `.tabular-nums`) for technical metadata.
- **Do** render the `Skills` section exclusively as logo+name tiles (`2` → `4` → `8` columns) without descriptive blurbs, ratings, or progress bars.
- **Do** apply `.focus-light` (`#FAA85F` `2px` focus ring) on dark `#5E4A6C`/`#241418` links, `prefers-reduced-motion: reduce` overrides on all transitions/animations, and `@media print` cleanup rules.

### Don't:
- **Don't** add box shadows (`box-shadow`) to cards, buttons, inputs, or nav bars; keep every panel flat with ink outlines and tonal fills.
- **Don't** use shouty all-caps tracked labels, weights `700`+, trailing periods on short headings/subheads, or off-grid `px` values outside `4px` multiples.
- **Don't** overload the Hero with >2 CTAs or cover the right sunset mesas, sun, and desert dunes; keep Hero text calm and grouped in the upper-left optical zone.
- **Don't** invent eyebrow kickers above section headings (`Selected Projects`, `Skills`, `About Me`, `Get in Touch`) or animate layout properties (`width`, `height`, `grid-template-rows`).

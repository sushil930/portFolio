---
name: "Devon Kerrigan — AI Full-Stack Systems Gazette"
description: "Strictly black-ink-on-newsprint Swiss scientific gazette and drafting folio design system printed onto a seamless physical paper scan."
colors:
  ink: "#0D0D0D"
  ink-secondary: "#1B1B1A"
  ink-muted: "#363634"
  paper: "#E6E6E6"
  paper-subtle: "rgba(13, 13, 13, 0.045)"
  paper-wash: "rgba(13, 13, 13, 0.08)"
  ink-hairline: "rgba(13, 13, 13, 0.28)"
typography:
  display:
    fontFamily: "Source Serif 4, Georgia, 'Times New Roman', serif"
    fontSize: "3.75rem"
    fontWeight: 700
    lineHeight: 1.03
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Source Serif 4, Georgia, 'Times New Roman', serif"
    fontSize: "1.8rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Archivo, system-ui, -apple-system, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.33
    letterSpacing: "0.04em"
  body:
    fontFamily: "Archivo, system-ui, -apple-system, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  label:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.6875rem"
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: "0.08em"
rounded:
  none: "0px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  "2xl": "48px"
  "3xl": "64px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "10px 20px"
  button-primary-hover:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
  button-primary-active:
    backgroundColor: "{colors.ink-secondary}"
    textColor: "{colors.paper}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "10px 16px"
  button-secondary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  button-secondary-active:
    backgroundColor: "{colors.paper-wash}"
    textColor: "{colors.ink}"
  chip-filter:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "4px 12px"
  chip-filter-hover:
    backgroundColor: "{colors.paper-wash}"
    textColor: "{colors.ink}"
  chip-filter-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  chip-tag:
    backgroundColor: "{colors.paper-wash}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "2px 8px"
  card-ledger:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "16px"
  input-field:
    backgroundColor: "rgba(13, 13, 13, 0.025)"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "8px 12px"
  nav-header:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    height: "56px"
    padding: "0px 48px"
---

# Design System: Devon Kerrigan — AI Full-Stack Systems Gazette

## Overview

**Creative North Star: "Swiss Scientific Gazette & Drafting Folio"**

This visual system treats an AI Full-Stack Systems portfolio as an authoritative scientific broadsheet and engineering drafting folio printed directly onto physical newsprint. Across the document canvas (`body`) and sticky navigation surfaces (`.paper-sticky-surface`), a seamless scanned newsprint texture (`public/textures/newspaper-texture.jpeg`, `580×1020`, tiled at `background-size: 580px auto`) rests over neutral `#E6E6E6` base paper so grain continuity holds across scroll and drawer planes without dark-mode gradients, rounded cards, or chromatic accents.

Typography, hairline rules, translucent ink-wash fills, and form inputs embed into the paper fibers underneath via `.ink-embedded` (`mix-blend-mode: multiply; text-shadow: 0 0 0.45px rgba(13, 13, 13, 0.18)`) and `.ink-rule-embedded` (`mix-blend-mode: multiply`). Solid `#0D0D0D` interactive controls (`.ink-button`, `.paper-button`, active filter/topic chips, and recorded-dispatch badges) sit outside `.ink-embedded` wrappers with `isolation: isolate` so knocked-out `#E6E6E6` labels remain crisp and un-multiplied.

Technical illustrations (`public/plates/fig-01-routing-loop.png` at `1364×604`, `public/plates/fig-02-retrieval-engine.png` at `1195×546`, and `public/plates/fig-03-eval-harness.png` at `1142×568`) are authored as black-ink architectural engravings via `impeccable-image-generator` (recorded in embedded PNG `tEXt` provenance metadata) and composited onto the paper scan with `mix-blend-multiply`. Motion uses a brisk editorial deceleration curve (`cubic-bezier(0.16, 1, 0.3, 1)`) for button ink inversions (`150ms`), accordion expansions (`180ms` close / `240ms` open), receipt settle reveals (`220ms`), and section rule entrances (`420ms`), cleanly disabled under `prefers-reduced-motion: reduce` and normalized for broadsheet printing under `@media print`.

**Key Characteristics:**
- Strictly achromatic black-ink-on-newsprint palette backed by a seamless tiled `580×1020` paper scan (`#E6E6E6` base)
- Multiply-blended ink typography, rules, washes, and engraved plates (`.ink-embedded`, `.ink-rule-embedded`) paired with `isolation: isolate` solid `#0D0D0D` controls
- Three-font editorial hierarchy pairing scholarly serif display (`Source Serif 4`), neo-grotesque body/UI (`Archivo`), and tabular monospace indices (`JetBrains Mono`) at an `11px` minimum floor
- Sharp `0px` architectural corners and zero box shadows across every surface
- Structural division via `1px` and `2px` black hairline rules and translucent ink-wash bands
- Crisp keyboard focus rings (`2px solid #0D0D0D`), reduced-motion parity, and print-ready broadsheet stylesheet support

## Colors

An unbroken achromatic palette built from neutral newsprint gray (`#E6E6E6`), three dense black-ink tones (`#0D0D0D`, `#1B1B1A`, `#363634`), and translucent ink washes that let the scanned paper fibers show through.

### Primary
- **Drafting Black Ink** (`#0D0D0D` / `ink`): Primary typography, headings, solid CTA fills, active filter and topic chips, `1px` and `2px` hairline borders, `2px` focus outlines, scrollbar thumb (`#D6D6D6` track), and inverse text selection background (`15.57:1` contrast on `#E6E6E6`, `13.24:1` on `8%` wash).

### Neutral
- **Neutral Newsprint Ground** (`#E6E6E6` / `paper`): Fallback document ground beneath `public/textures/newspaper-texture.jpeg`, inverted knocked-out text color on `#0D0D0D` buttons, active chips, skip link, and `icon.svg` strokes.
- **Subtle Ink Wash** (`rgba(13, 13, 13, 0.045)` / `paper-subtle`): Translucent panel and hover tint used on stack row hovers, architecture notes drawers, dispatch availability callouts, and receipt summary blocks (`~#DCDCDC` composited on `#E6E6E6`), with related `0.025` input wells, `0.03` hero stamp, `0.04` mobile index tiles, and `0.05` contact link hovers.
- **Halftone Ink Wash** (`rgba(13, 13, 13, 0.08)` / `paper-wash`): Translucent structural wash (`~#D5D5D5` composited on `#E6E6E6`) for `.paper-button:active`, matched in components by `rgba(13, 13, 13, 0.075)` on ledger header bands, figure footers, stack tech tags, skill domain index squares, validation alert banners, and chip hovers.
- **Secondary Press Ink** (`#1B1B1A` / `ink-secondary`): Long-form prose copy, project subtitles, thesis lead paragraphs, inactive header links, figure captions, and active `.ink-button` fill (`13.81:1` on `#E6E6E6`, `11.74:1` on `8%` wash).
- **Archival Muted Ink** (`#363634` / `ink-muted`): Section metadata subtitles, ledger term keys, stack item role descriptions, secondary dates/handles, input placeholders, and footer notices (`9.7:1` on `#E6E6E6`, `8.25:1` on `8%` wash).
- **Subtle Rule Ink** (`rgba(13, 13, 13, 0.28)` / `ink-hairline`): Defined as `--ink-hairline` for quiet internal separators, mirrored in components by `20%`–`25%` opacity `#0D0D0D` dividers inside tables, ledgers, and framed panels.

### Named Rules
**The Achromatic Ink Discipline Rule.** Never introduce chromatic hues (blues, greens, reds, or gradients) for links, badges, status states, or errors; convey emphasis exclusively through ink density, ink-to-paper inversion, double `2px` borders, and underline geometry.

**The Translucent Fiber-Wash Rule.** Keep container surfaces `transparent` or translucent (`rgba(13, 13, 13, 0.025)`–`0.08`) inside `.ink-embedded` wrappers so the scanned `newspaper-texture.jpeg` fibers stay visible beneath every card, table, and input; reserve opaque `#0D0D0D` fills for `isolation: isolate` controls with `#E6E6E6` knocked-out ink.

## Typography

**Display Font:** Source Serif 4 (with Georgia, "Times New Roman", serif)
**Body Font:** Archivo (with system-ui, -apple-system, sans-serif)
**Label/Mono Font:** JetBrains Mono (with ui-monospace, SFMono-Regular, monospace)

**Character:** High-contrast editorial serif headlines anchor scholarly authority, clean neo-grotesque sans-serif prose keeps dense technical specifications effortless to scan, and tabular monospace indices align numbers, timestamps, and engineering metadata like a lab ledger.

### Hierarchy
- **Display** (`700`, `2.35rem` mobile / `3.2rem` `sm` / `3.75rem` desktop `lg`, `1.03` line-height, `-0.025em` tracking): Reserved for the Hero `<h1>` headline with `text-balance` wrapping.
- **Headline** (`600`, `1.55rem`–`1.8rem` plate case studies / `1.4rem` compact dispatches / `1.45rem` receipt confirmation, `1.15`–`1.18` line-height, `-0.015em` tracking): `Source Serif 4` titles for project case studies and dispatch confirmation headings.
- **Title** (`600`, `1.125rem` uppercase `Archivo` at `0.04em` tracking for numbered section `<h2>` headings; `1.22rem`–`1.28rem` `Source Serif 4` for Skill Domain, Education Degree, and Availability `<h3>` headings): Anchors major broadsheet sections and sub-entries.
- **Body** (`400`–`500`, `0.9375rem` (`15px`) default prose and `14px` dense list/form copy at `1.55`–`1.6` line-height; `1.0625rem`–`1.1875rem` at `1.52` line-height for hero thesis): Bounded to `46ch`–`62ch` line measure (`max-w-[46ch]` hero, `max-w-[62ch]` projects) for comfortable reading.
- **Label** (`500`–`600`, `0.6875rem` (`11px`) minimum floor across all `JetBrains Mono` labels, stamps, captions, filter chips, tags, and indices at `0.05em`–`0.1em` tracking, uppercase with `.tabular-nums`; `Archivo` `11px` at `0.11em` for nav links and `12px` at `0.08em` for stack column headers): Standardizes small technical metadata at crisp legible scale.

### Named Rules
**The Three-Voice Broadsheet Split Rule.** Pair `Source Serif 4` solely for focal headlines and major entry titles, `Archivo` for running engineering prose and uppercase section bars, and `JetBrains Mono` (`tabular-nums`, `>= 11px`) for every numeric index, figure tag, code/stack badge, and interactive dispatch stamp.

## Layout

Content sits inside a centered `1360px` maximum-width container (`max-w-[1360px]`) with responsive horizontal gutters (`20px` mobile, `32px` at `640px`, `48px` at `1024px`) and generous vertical section separation (`48px` mobile, `64px` at `1024px`). A sticky `56px`-tall (`3.5rem`) top masthead bar spans full viewport width on `.paper-sticky-surface` so scrolling content is cleanly occluded by matching paper grain, paired with `72px` (`4.5rem`) `scroll-padding-top` so anchor jumps clear the header.

Desktop layouts compose on a 12-column CSS Grid (`lg:grid-cols-12`) with `32px`–`40px` (`gap-8` / `lg:gap-10`) column gutters across strict asymmetric and tabular splits:
- **Hero Front (`01`):** `7/5` asymmetric split (`lg:col-span-7` thesis left, `lg:col-span-5` framed schematic plate and `2×2` Stack Focus ledger right).
- **Architecture Stack (`02`):** Flush 4-column hairline table (`1` col → `2` cols at `640px` → `4` cols at `1024px`) with `0px` grid gap beneath the single `02 — ARCHITECTURE STACK` heading, separated strictly by `1px` `#0D0D0D` column walls and `25%` internal row rules.
- **Core Skills (`03`):** `4/8` split placing domain code badge, serif title, and focus line beside a `25%`-ink left-bordered numbered practice list.
- **Selected Projects (`04`):** Illustrated case studies use a `6/6` split alternating prose/plate side per row (`lg:order-2` / `lg:order-1`), followed by a flush `2`-column hairline grid for text-only dispatches.
- **Education (`05`) & Contact (`06`):** `7/5` education-to-research-notes split (with an internal `3/9` date/degree sub-grid above `640px`) and `5/7` direct-post-to-dispatch-form split.
- **Print Broadsheet (`@media print`):** Switches paper/ink to `#ffffff` / `#000000`, resets `.ink-embedded` and `.ink-rule-embedded` blend/shadow to `normal`/`none`, hides the sticky header and `[data-no-print]` interactive controls, and sets `break-inside: avoid` on sections.

## Elevation & Depth

This design system operates strictly without box shadows (`box-shadow: none`) or blurred overlays. Spatial hierarchy and grouping are communicated entirely through flat press-printed mechanics and fiber blending:
- **Primary Section Horizon:** `2px` solid `#0D0D0D` top rule (`border-t-2` / `h-[2px]`) separating numbered broadsheet sections (`02` through `06`), embedded into paper grain via `.ink-rule-embedded` or `.ink-embedded`.
- **Structural Frame & Grid Plane:** `1px` solid `#0D0D0D` boundaries framing plates, ledgers, form boxes, inputs, and the sticky `z-40` `.paper-sticky-surface` navigation bar.
- **Internal Rhythm Rules:** `1px` `rgba(13, 13, 13, 0.25)` and `rgba(13, 13, 13, 0.20)` translucent hairlines subdividing rows inside tables, ledgers, and project headers without visual clutter.
- **Tonal Ink-Wash & Isolation Layering:** Translucent `2.5%`–`8%` black-ink washes tint the underlying paper texture for inset callouts, drawers, and header bands, while `isolation: isolate` lifts solid `#0D0D0D` CTA controls cleanly above multiply blending.

### Named Rules
**The Zero-Shadow Press Rule.** Surfaces remain physically flush with the newsprint sheet at rest and in motion; communicate interaction and containment exclusively through `1px`/`2px` border weight shifts, translucent ink-wash fills, and crisp ink-to-paper inversion.

## Shapes

Every element in the folio enforces strict `0px` corner geometry (`border-radius: 0px`)—buttons, filter chips, stack tags, form inputs, framed plates, mobile index tiles, and the square `K:` monogram favicon (`src/app/icon.svg` rendered in `#E6E6E6` on `#0D0D0D`). Custom UI iconography (`src/components/Icons.tsx`) uses `16×16px` stroke-only SVGs (`stroke-width: 1.5`–`1.75`, `stroke-linecap: square`, `stroke-linejoin: miter`) so arrows, copy icons, printers, and disclosure toggles carry the same drafted precision as the surrounding hairline frames.

Standalone modules (plates, specimen boxes, dispatch panels) are enclosed in `1px` four-sided `#0D0D0D` boxes, whereas editorial row lists (stack ledgers, skill domains, education records, external contact links, footer) span horizontally between open top and bottom `1px` or `2px` rules (`border-y` / `border-t-2 border-b`).

## Components

Every component keeps a flat `0px` silhouette, `1px` or `2px` black-ink border discipline, and `2px solid #0D0D0D` keyboard focus outlines (`outline-offset: 2px`).

### Buttons
Crisp rectangular actions using `150ms` `cubic-bezier(0.16, 1, 0.3, 1)` ink inversion and `isolation: isolate`.
- **Shape:** Sharp architectural rectangle (`0px` radius).
- **Primary (`.ink-button`):** Solid `#0D0D0D` fill with `#E6E6E6` uppercase label (`11px`), `1px solid #0D0D0D` border, `10px 20px` padding (`6px 16px` in compact `56px` masthead).
- **Hover / Focus:** Reveals `transparent` paper texture beneath `#0D0D0D` ink on hover (`#1B1B1A` fill / `#E6E6E6` text on `:active`); `:focus-visible` adds a `2px solid #0D0D0D` ring at `2px` offset.
- **Secondary / Ghost (`.paper-button` & inline editorial CTA):** `transparent` background over paper texture, `#0D0D0D` ink and `1px` border (`10px 16px` padding, `4px 10px` compact copy control), inverting to `#0D0D0D` fill / `#E6E6E6` ink on hover and `rgba(13, 13, 13, 0.08)` on `:active`. Inline editorial CTAs (`Initiate Contact`) omit full boxes in favor of a `1px` bottom ink border and a `150ms` `2px` rightward arrow shift (disabled under `prefers-reduced-motion`).

### Chips
Compact `0px` mono selectors and non-interactive technology labels.
- **Style:** `1px solid #0D0D0D` border, `JetBrains Mono` (`11px`), `4px 12px` padding (`2px 8px` on static stack tags).
- **State:** Interactive filter/topic chips default to `transparent` inside `.ink-embedded` with `rgba(13, 13, 13, 0.075)` hover wash and invert outside `.ink-embedded` to `#0D0D0D` fill / `#E6E6E6` text when `aria-pressed="true"`; static stack tags sit on `rgba(13, 13, 13, 0.075)` translucent wash.

### Cards / Containers
Flat `transparent` framed folios and disclosure panels anchored by translucent ink-wash bands.
- **Corner Style:** `0px` radius.
- **Background:** `transparent` primary interior so the paper scan persists throughout, with `rgba(13, 13, 13, 0.075)` uppercase band headers (`STACK FOCUS`, `FOUNDATIONS & RESEARCH NOTES`, `TELEGRAPH INQUIRY DISPATCH`) and `rgba(13, 13, 13, 0.045)` inset callouts/receipts.
- **Shadow Strategy:** Zero box shadows; `1px solid #0D0D0D` frame (`2px` border on error banners and recorded-dispatch stamps).
- **Border:** `1px solid #0D0D0D` perimeter with `1px solid rgba(13, 13, 13, 0.25)` internal dividers.
- **Internal Padding:** `16px` (`p-4`) to `24px` (`p-6`) body padding, `6px`–`10px` vertical padding on header bands.

### Inputs / Fields
Drafted specification fields blending into the paper texture beneath uppercase labels.
- **Style:** `1px solid #0D0D0D` stroke, `rgba(13, 13, 13, 0.025)` subtle tint inside `.ink-embedded`, `0px` radius, `8px 12px` padding, `14px` `Archivo` value text, `#363634` placeholder text, positioned beneath `11px` uppercase `JetBrains Mono` labels.
- **Focus:** Inherited `2px solid #0D0D0D` outline with `2px` offset on `:focus-visible`.
- **Error / Disabled:** Errors render a `2px solid #0D0D0D` `rgba(13, 13, 13, 0.075)` `[ CORRECTION REQUIRED ]` alert banner at form top plus `—` prefixed inline `11px` mono validation messages under invalid fields (`aria-invalid="true"`). Submitted state replaces the form with a `220ms` `.receipt-enter` confirmation folio (`DISPATCH RECORDED · REF ...`) and `mailto:` handoff.

### Navigation
Sticky full-width broadsheet header (`56px` height, `.paper-sticky-surface`, `1px` `#0D0D0D` bottom border) displaying `.ink-embedded` `BRAND / PUBLICATION` masthead left, `11px` uppercase `Archivo` section links (`0.11em` tracking, active section underlined `1.5px` at `6px` offset) center, and isolated `INQUIRE` `.ink-button` right. Below `768px` (`md`), links collapse behind a `40×40px` `.paper-button` toggle opening a `.paper-sticky-surface` 2-column numbered index grid (`01`–`06` at `11px`) where inactive tiles carry `rgba(13, 13, 13, 0.04)` wash and the active tile inverts to `#0D0D0D` / `#E6E6E6`.

### Signature Component: Hairline Specification Ledger & Architecture Drawer
Flush multi-column specification tables (4-column Architecture Stack and `2×2` Hero Stack Focus) divide rows with `25%`-opacity hairlines and highlight hovered items with `rgba(13, 13, 13, 0.045)`. Inside project entries, `ProjectArchitectureDrawer` toggles a `3`-column `rgba(13, 13, 13, 0.045)` `1px`-framed technical ledger (`Problem Constraint`, `System Decision`, `Engineering Tradeoff`) animated via CSS Grid `grid-template-rows: 0fr` → `1fr` (`180ms` close / `240ms` open).

## Do's and Don'ts

### Do:
- **Do** restrict every surface, badge, rule, and icon strictly to the seven achromatic ink and paper tokens (`#0D0D0D`, `#1B1B1A`, `#363634`, `#E6E6E6`, `rgba(13, 13, 13, 0.045)`, `rgba(13, 13, 13, 0.08)`, `rgba(13, 13, 13, 0.28)`).
- **Do** wrap typography, rules, transparent/wash panels, and plates in `.ink-embedded` (or `.ink-rule-embedded`) over the tiled `newspaper-texture.jpeg` ground, while keeping solid `#0D0D0D` controls outside `.ink-embedded` with `isolation: isolate` and `#E6E6E6` text.
- **Do** keep every corner at `0px` (`rounded: 0px`) and eliminate `box-shadow` across all containers, buttons, inputs, and dropdown drawers.
- **Do** maintain the three-voice typography contract (`Source Serif 4` for focal titles, `Archivo` for prose/UI/section bars, `JetBrains Mono` with `tabular-nums` at `11px` minimum floor for all indices, chips, captions, and form metadata).
- **Do** pair every CSS animation or directional arrow hover transition with explicit `@media (prefers-reduced-motion: reduce)` fallbacks, `@media print` blend resets, and `2px solid #0D0D0D` `:focus-visible` outlines.

### Don't:
- **Don't** paint opaque light card fills over `newspaper-texture.jpeg`; use `transparent` or low-alpha `#0D0D0D` washes so paper grain remains continuous.
- **Don't** apply `mix-blend-mode: multiply` to inverted solid `#0D0D0D` buttons or active chips, which dulls `#E6E6E6` knocked-out text.
- **Don't** introduce chromatic status colors (red error text, green success badges, blue links), rounded corners (`border-radius > 0`), or floating drop shadows anywhere on screen.
- **Don't** drop any label, index, or caption typography below `11px` (`0.6875rem`), or invent decorative progress bars or eyebrow kickers above numbered section headings (`02`–`06`).

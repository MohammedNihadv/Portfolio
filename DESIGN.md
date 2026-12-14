---
name: "MHD NIHAD Portfolio — Obsidian Vault & Fedaration Purple"
description: "Security-first portfolio design system uniting Fedaration Technologies daylight/obsidian violet tokens with Three.js architectural telemetry."
colors:
  void-obsidian: "#0a0a1a"
  void-raised: "#070411"
  panel-obsidian: "#151526"
  panel-elevated: "#1b1739"
  border-muted: "#2e2945"
  border-strong: "#483081"
  text-primary: "#f7f7f8"
  text-muted: "#9a98ab"
  text-dim: "#828191"
  beacon-solid: "#6828d5"
  beacon-violet: "#7c3aed"
  beacon-bright: "#a78bfa"
  beacon-hover: "#c4b5fd"
  status-active: "#34d399"
  light-void: "#f8f7fc"
  light-panel: "#ffffff"
  light-panel-hi: "#ede9fe"
  light-border: "#ded7f5"
  light-text: "#130b29"
  light-beacon: "#6d28d9"
  light-status-active: "#0f9d6c"
typography:
  display:
    fontFamily: "'Akt', 'Bricolage Grotesque', sans-serif"
    fontSize: "clamp(40px, 4.092vw, 62px)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.015em"
  headline:
    fontFamily: "'Bricolage Grotesque', 'Akt', sans-serif"
    fontSize: "clamp(28px, 3vw, 40px)"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.02em"
  subtitle:
    fontFamily: "'Vend Sans', sans-serif"
    fontSize: "clamp(14px, 1.339vw, 20px)"
    fontWeight: 400
    lineHeight: 1.25
  body:
    fontFamily: "'Vend Sans', -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.65
  mono:
    fontFamily: "'JetBrains Mono', monospace"
    fontSize: "11px"
    fontWeight: 500
    letterSpacing: "0.06em"
rounded:
  xs: "4px"
  sm: "6px"
  md: "8px"
  lg: "10px"
  xl: "12px"
  pill: "999px"
spacing:
  grid-unit: "64px"
  card-gap: "20px"
  section-y: "88px"
  section-x: "32px"
components:
  button-primary:
    backgroundColor: "{colors.beacon-solid}"
    textColor: "#ede9fa"
    rounded: "{rounded.sm}"
    padding: "10px 18px"
  button-secondary:
    backgroundColor: "{colors.panel-obsidian}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.sm}"
    padding: "10px 16px"
  dossier-card:
    backgroundColor: "{colors.panel-obsidian}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.lg}"
    padding: "22px"
  telemetry-card:
    backgroundColor: "{colors.panel-obsidian}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.md}"
    padding: "9px 11px"
---

# Design System: MHD NIHAD Portfolio

## Overview

**Creative North Star: "Obsidian Vault & Topological Matrix"**

Built around Fedaration Technologies' deep violet identity, the visual system treats the portfolio as a clean engineering inspection instrument rather than a decorative gallery. Deep obsidian surfaces frame crisp typography, tabular monospace identifiers (`SYS-01..04`, `ARCH-01..03`, `POSTURE-01..02`), and a live Three.js geodesic lattice overlaid across the hero horizon. Light mode inverts cleanly into Daylight Lavender (`#f8f7fc`) with royal violet (`#6d28d9`) controls.

**Key Characteristics:**
- High-contrast Obsidian Void (`#0a0a1a`) and Daylight Lavender (`#f8f7fc`) surfaces paired with semantic violet beacons (`#6828d5` / `#6d28d9` / `#a78bfa`).
- Monochrome architectural structure accented selectively by emerald active-status dots (`#34d399` dark, `#0f9d6c` light).
- WebGL horizon depth paired with GSAP positional scroll choreography that leaves all sections visible by default and respects `prefers-reduced-motion`.

## Colors

The palette pairs Obsidian Void neutrals with a focused violet beacon ramp and emerald operational indicators.

### Primary Accent
- **Beacon Violet** (`#6828d5` / `#7c3aed` dark, `#6d28d9` light): Primary action buttons (`Explore Systems`, `Send Message`), active filter tabs, and monogram highlights.
- **Luminous Violet** (`#a78bfa` / `#c4b5fd`): Interactive focus rings, hover borders, code labels, and Three.js wireframe vertices.

### Operational Accent
- **Emerald Active** (`#34d399` dark, `#0f9d6c` light): Reserved strictly for active system dots (`SYS-01..04`), dome node status indicators, and `[PASS]` security protocol lines.

### Neutral Surfaces & Text
- **Obsidian Void / Raised** (`#0a0a1a` / `#070411` dark, `#f8f7fc` / `#efecf9` light): Full-page stage and architectural form backgrounds.
- **Panel & Elevated Surface** (`#151526` / `#1b1739` dark, `#ffffff` / `#ede9fe` light): Project dossiers, architecture cards, and right-edge telemetry rail cards framed by `1px` borders (`#2e2945` dark, `#ded7f5` light).
- **Typography Scale** (`#f7f7f8` / `#9a98ab` / `#828191` dark; `#130b29` / `#4e4569` / `#685f85` light): Maintains >=4.5:1 contrast across headings, summaries, and metadata.

## Typography

**Display Font:** `Akt` (fallback: `Bricolage Grotesque`, sans-serif)
**Body & UI Font:** `Vend Sans` (with measured hero-bio `Inter` slot)
**Telemetry & Code Font:** `JetBrains Mono`

All typefaces are self-hosted in `fonts/*.woff2` without runtime third-party font stylesheets.

### Hierarchy
- **Hero Display** (`700`, `clamp(40px, 4.092vw, 62px)`, `line-height: 1`): Renders `MHD NIHAD` cleanly above the dome apex.
- **Section Headings** (`700`, `clamp(28px, 3vw, 40px)`, `Bricolage Grotesque`, `letter-spacing: -0.02em`): Clear editorial hierarchy across `#work`, `#architecture`, `#security`, `#about`, and `#contact`.
- **Body Copy** (`400`, `13.5px–15px`, `line-height: 1.58–1.68`): Concise engineering summaries and architectural notes.
- **Monospace Telemetry** (`500`, `8.5px–11.5px`, `JetBrains Mono`): Uppercase system identifiers (`SYS-01`), category tags, and security audit command lines.

## Layout

- **First Viewport Horizon (`> 960px`):** `1344 / 756` proportional horizon stage placing identity copy upper-left, Three.js geodesic vault + interactive 6-node constellation across center-bottom, 4-card telemetry rail on right edge, CTAs bottom-left, and 3 dossier card peeks at `96.03%`.
- **Content Grid:** Centered `1200px` max-width container (`padding: 88px 32px`) with `3`-column CSS grids (`repeat(3, minmax(0, 1fr))`, `20px` gap) collapsing cleanly to `2` columns at `<= 1080px` and `1` column stacked flow at `<= 960px` / `<= 768px`.

## Elevation & Depth

Surfaces remain tonal and crisp at rest (`1px solid var(--border-muted)`), reserving structural shadows (`0 12px 30px rgba(7, 4, 17, 0.35)`) for hover lifts (`translateY(-2px)`) and active beacon focus rings.

## Shapes

- Small telemetry badges and stack chips: `4px` (`--rounded-xs`)
- Buttons, inputs, and form controls: `6px–7px` (`--rounded-sm`)
- Dossier cards, architecture cards, and terminals: `8px–10px` (`--rounded-md` / `--rounded-lg`)
- Operator frame and circular status dots / theme toggle pill: `12px` and `999px`

## Components

- **Vault Dome (`VaultDomeCanvas` + `assets/plates/vault-dome.png`):** Grounded horizon backdrop layered with an interactive Three.js geodesic wireframe dome that pauses offscreen via `IntersectionObserver` and respects `prefers-reduced-motion`.
- **Telemetry Rail & Dome Nodes:** Synchronized selectors linking `SYS-01..04` and 6 project beacons (`Euphony`, `Fedaration ERP`, `DotBus`, `Retreat HMS`, `LeafDoctor`, `Brightify`) directly to `#dossier-<id>` cards.
- **Flagship Dossiers (`PortfolioSections`):** Filterable (`All`, `Full-Stack`, `Mobile`, `Web`, `Security`) 3-column grid with optional toggleable visual archive (`Archive + Labs`).
- **Contact Form:** Controlled React form wired directly to EmailJS (`service_stk0ztj` / `template_e5wrwnb`).

## Do's and Don'ts

- **Do** keep typography grounded in `fonts/*.woff2` and preserve light-mode `multiply` + `invert` blending on `.vault-dome-plate`.
- **Do** maintain factual repository and venture metadata without fabricated uptime metrics.
- **Don't** add rainbow gradients, gradient headline text, eyebrow pills above section headings, or `opacity: 0` scroll blockers.

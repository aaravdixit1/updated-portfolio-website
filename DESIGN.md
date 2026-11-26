---
name: Aarav Dixit Portfolio
description: Clean editorial dark systems engineering design system
colors:
  primary: "#eaeded"
  primary-muted: "#9ca3af"
  neutral-bg: "#0f0f10"
  surface-card: "#151619"
  surface-card-hover: "#1c1e23"
  border-subtle: "#23252a"
  subtle-text: "#8b9094"
  accent-amber: "#fcd34d"
typography:
  display:
    fontFamily: "var(--font-serif), Georgia, serif"
    fontSize: "3.25rem"
    fontWeight: 400
    lineHeight: 1.08
  headline:
    fontFamily: "var(--font-serif), Georgia, serif"
    fontSize: "2rem"
    fontWeight: 400
    lineHeight: 1.15
  title:
    fontFamily: "var(--font-sans), system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.3
  body:
    fontFamily: "var(--font-sans), system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "var(--font-mono), monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    letterSpacing: "0.04em"
rounded:
  sm: "4px"
  md: "6px"
  lg: "8px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.neutral-bg}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
  button-secondary:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.primary}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
  card-default:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.primary}"
    rounded: "{rounded.lg}"
    padding: "24px"
---

# Design System: Aarav Dixit Portfolio

## Overview

**Creative North Star: "The Precision Engineering Ledger"**

The Aarav Dixit portfolio design system is grounded in restraint, typographic discipline, and technical clarity. Rejecting loud SaaS marketing tropes—such as neon gradients, glowing pills, and cluttered bento boxes—it establishes an understated, high-contrast dark environment where code, architecture, and engineering metrics take center stage.

The interface is anchored in a pure neutral charcoal ground (`#0f0f10`), allowing crisp off-white typography (`#eaeded`), muted steel body copy (`#9ca3af`), and subtle hairline borders (`#23252a`) to provide clean rhythm and structure. Accent color is strictly functional and restrained: quiet amber metadata points to verified quantitative outcomes without visual decoration.

**Key Characteristics:**
- **Zero-noise editorial layout:** Generous whitespace, disciplined vertical cadence, and clear typographical hierarchy.
- **Hairline architecture:** Structure is created through 1px neutral border dividers (`#23252a`) rather than heavy dropshadows or heavy card containers.
- **Monospace metadata:** Technical stacks, dates, metrics, and categories are set in crisp monospace for immediate scannability without bracket wrappers or canned icon badges.

## Colors

The palette is anchored in pure neutral charcoal with high contrast and accessible text ratios exceeding WCAG AA standards.

### Primary
- **Editorial White** (`#eaeded`): Primary text, headings, and high-contrast call-to-action fills. Used wherever immediate legibility is required.

### Neutral
- **Neutral Charcoal Ground** (`#0f0f10`): The continuous background canvas across all pages.
- **Card Surface** (`#151619`): Elevated surface for interactive cards and input blocks.
- **Card Hover** (`#1c1e23`): Subtle hover feedback state on interactive elements.
- **Structural Hairline** (`#23252a`): 1px border rules for section dividers and card outlines.
- **Muted Steel** (`#9ca3af`): Secondary body text, timestamps, and descriptive subtitles.
- **Accessible Subtle** (`#8b9094`): Tertiary metadata, footer microcopy, and inactive icons (>5:1 contrast against `#0f0f10`).

### Secondary
- **Availability Amber** (`#fcd34d`): Used exclusively for verified metric highlights and key technical telemetry.

### Named Rules
**The Rarity Rule.** Accent color is confined to ≤5% of the total screen area.
**The No-Glow Rule.** No box-shadow glows, neon outlines, or colored blur halos are permitted anywhere in the system.
**The No-Pill Rule.** Availability status and metadata render as plain, unadorned text without pill badges or pulsing dots.

## Typography

**Display & Headline Font:** Instrument Serif (with Georgia fallback)
**Body & Title Font:** Instrument Sans (with system fallback stack)
**Mono & Telemetry Font:** JetBrains Mono (with monospace fallback)

**Character:** Academic authority, research monograph gravitas, and engineering discipline. Razor-sharp serifs on major display anchors are paired with articulate humanist sans prose and developer-grade monospace telemetry.

### Hierarchy
- **Display** (Regular 400, 3.25rem / 52px, line-height 1.08, serif): Page titles and primary name.
- **Headline** (Regular 400, 2rem / 32px, line-height 1.15, serif): Major section headers ("Selected Work", "System Architecture").
- **Title** (Semibold 600, 1.25rem / 20px, line-height 1.3, sans): Project card titles and company roles.
- **Body** (Regular 400, 0.9375rem / 15px, line-height 1.65, sans): Case study narrative and project summaries. Max line length 65ch to 75ch with `text-wrap: pretty`.
- **Label & Telemetry** (Medium 500, 0.75rem / 12px, letter-spacing 0.04em, mono): Category tags, verified metrics (`p99 < 85ms`), and architecture components.

### Named Rules
**The Monospace Tagging Rule.** All technology names, dates, metrics, and architecture layers must render in monospace.
**The Plain Text Metric Rule.** Metrics must render as plain text without brackets, shields, or badge wrappers.

## Layout

A multi-page responsive framework built on a 5-column or 12-column modular grid with a maximum content container width of 64rem (1024px) for reading focus.
- **Page Container:** `max-w-5xl` centered with fluid horizontal padding (`px-4 sm:px-6`).
- **Vertical Spacing:** 2.5rem to 3.5rem between major thematic sections.
- **Ledger Spacing:** Clean, breathable horizontal rows with whole-row clickability to dedicated case studies.

## Elevation & Depth

This system is strictly flat with tonal surface layering. Elevation is conveyed through surface value shifts rather than drop shadows.

### Elevation Vocabulary
- **Canvas Level** (`#0f0f10`): Base viewport ground.
- **Surface Level** (`#151619`): Elevated project containers, code blocks, and experience cards.
- **Border Definition** (`1px solid #23252a`): Defines spatial boundaries with zero blur.

### Named Rules
**The Zero Shadow Rule.** Drop shadows (`box-shadow`) are avoided. Depth is expressed exclusively through tonal background contrasts and 1px borders.

## Components

### Buttons
- **Primary:** High-contrast off-white fill (`#eaeded`), dark slate text (`#0f0f10`), 6px radius, hover brightness shift.
- **Secondary / Ghost:** Dark slate surface (`#151619`), 1px border (`#23252a`), off-white text, hover border highlight (`#8b9094`).

### Navigation
- **Top Utility Bar:** Sticky header with 90% opacity backdrop blur, 64px fixed height, containing wordmark, route links, and resume button.

### Project Ledger Row
- **Structure:** Whole-row clickable surface linking to `/projects/[slug]` with title, index, plain metric, and secondary link to source repository.

## Do's and Don'ts

### Do:
- **Do** anchor every project claim in verified code, architectural layers, or real quantitative metrics.
- **Do** use 1px neutral borders (`#23252a`) to separate sections cleanly.
- **Do** make the entire project ledger row clickable while keeping secondary links accessible.
- **Do** maintain full keyboard navigation and high contrast text ratios (minimum 4.5:1).

### Don't:
- **Don't** use glowing neon borders, drop-shadow halos, or gradient text.
- **Don't** wrap metrics in square brackets or security shield icons.
- **Don't** render status pills with blinking dots.

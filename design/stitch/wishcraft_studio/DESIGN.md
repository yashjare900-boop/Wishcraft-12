---
name: WishCraft Studio
colors:
  surface: '#fbf8ff'
  surface-dim: '#dad9e3'
  surface-bright: '#fbf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f4f2fd'
  surface-container: '#eeedf7'
  surface-container-high: '#e9e7f2'
  surface-container-highest: '#e3e1ec'
  on-surface: '#1a1b22'
  on-surface-variant: '#414754'
  inverse-surface: '#2f3038'
  inverse-on-surface: '#f1effa'
  outline: '#727786'
  outline-variant: '#c1c6d7'
  surface-tint: '#005ac2'
  primary: '#0058be'
  on-primary: '#ffffff'
  primary-container: '#0070ed'
  on-primary-container: '#fefcff'
  inverse-primary: '#adc6ff'
  secondary: '#5e39e0'
  on-secondary: '#ffffff'
  secondary-container: '#7757fa'
  on-secondary-container: '#fffbff'
  tertiary: '#983b61'
  on-tertiary: '#ffffff'
  tertiary-container: '#b6537a'
  on-tertiary-container: '#fffbff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d8e2ff'
  primary-fixed-dim: '#adc6ff'
  on-primary-fixed: '#001a42'
  on-primary-fixed-variant: '#004495'
  secondary-fixed: '#e6deff'
  secondary-fixed-dim: '#cabeff'
  on-secondary-fixed: '#1c0062'
  on-secondary-fixed-variant: '#4816cb'
  tertiary-fixed: '#ffd9e3'
  tertiary-fixed-dim: '#ffb0ca'
  on-tertiary-fixed: '#3e001f'
  on-tertiary-fixed-variant: '#7d264c'
  background: '#fbf8ff'
  on-background: '#1a1b22'
  surface-variant: '#e3e1ec'
typography:
  display-hero:
    fontFamily: Geist
    fontSize: 64px
    fontWeight: '600'
    lineHeight: 72px
    letterSpacing: -0.035em
  display-hero-mobile:
    fontFamily: Geist
    fontSize: 40px
    fontWeight: '600'
    lineHeight: 48px
    letterSpacing: -0.03em
  display-numeral:
    fontFamily: Geist
    fontSize: 52px
    fontWeight: '500'
    lineHeight: 56px
    letterSpacing: -0.04em
  display-numeral-mobile:
    fontFamily: Geist
    fontSize: 36px
    fontWeight: '500'
    lineHeight: 40px
    letterSpacing: -0.03em
  headline-lg:
    fontFamily: Geist
    fontSize: 36px
    fontWeight: '600'
    lineHeight: 44px
    letterSpacing: -0.025em
  headline-lg-mobile:
    fontFamily: Geist
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 34px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: '500'
    lineHeight: 32px
    letterSpacing: -0.02em
  headline-sm:
    fontFamily: Geist
    fontSize: 20px
    fontWeight: '500'
    lineHeight: 28px
    letterSpacing: -0.015em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
    letterSpacing: -0.01em
  body-md:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: -0.005em
  body-sm:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: 0em
  label-uppercase:
    fontFamily: Geist
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.12em
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: -0.005em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-sm: 1rem
  gutter-lg: 2rem
  margin: 2rem
  margin-sm: 1rem
  margin-lg: 4rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system embodies high-end digital craft, positioned at the intersection of precision engineering and luxury editorial publishing. Built for modern digital creators, tastemakers, and bespoke brand architects, it communicates unflinching confidence, hyper-focused calm, and elevated utility.

The aesthetic philosophy fuses three core movements:
- **Precision Minimalism:** Monolithic white canvases, razor-sharp alignment, and mathematical spatial discipline inspired by top-tier developer tooling.
- **Luxury Editorial:** Expressive display scales, deliberate micro-typography, oversized numerals, and dramatic tonal contrast reminiscent of modern Swiss monographs.
- **Obsidian Glasswork:** Deep cosmic contrast surfaces accented with frosted translucent headers, sub-pixel hairline edges, and prismatic violet-to-pink gradient undertones.

The UI feels quiet yet electric. Every element signals intentionality through generous spatial breathing room, weightless depth, and surgical typography.

## Colors

The color architecture is built around an ultra-clean base punctuated by deep obsidian monoliths and electric kinetic accents:

- **Canvas & Surfaces:** Primary background is `#FAFAFB` with card elevations in pure `#FFFFFF`.
- **Obsidian Contrast Tier:** Deep space obsidian (`#0B0B12`) is reserved for high-impact showcase cards, editor preview panels, and signature hero modules.
- **Brand Accents:** Pure electric blue (`#1A7CFF`) drives system focus, primary action states, and key navigational vectors.
- **Chromatic Gradient:** A subtle luxury gradient transition from violet (`#7C5CFF`) to soft rose-pink (`#FF8FB8`) is reserved for primary CTAs, metric highlights, and editorial badges.
- **Text & Structure:** Jet black (`#0D0E15`) delivers decisive typographic authority, tempered by neutral muted gray (`#6B7280`) for metadata and secondary descriptions. Hairline structural borders utilize a 6% alpha black overlay (`rgba(13, 14, 21, 0.06)` or `#0000000F`) across light surfaces, and sub-pixel glow lines (`rgba(255, 255, 255, 0.12)`) across obsidian tiers.

## Typography

Typography establishes an editorial cadence featuring high architectural contrast:
- **Display & Numerals:** Geist handles oversized metrics, headlines, and key focal points. Numerals feature aggressive tabular spacing, tight negative tracking, and unyielding geometric precision.
- **Body & Continuous Reading:** Inter provides clean, transparent readability across high-density creator canvases, properties panels, and documentation.
- **Micro-Labels & Kicker Tags:** Formatted in strict uppercase Geist at 11px with expansive `+0.12em` tracking to balance oversized headings and establish hierarchy without adding visual clutter.

## Layout & Spacing

The layout model uses a disciplined 12-column responsive fluid grid anchored by expansive horizontal safe margins and mathematical vertical rhythm.

- **Desktop (1200px+):** 12-column fluid grid, `4rem` outer margin, `2rem` gutters. Studio panels can span fixed docks (320px sidebar / flexible stage / 360px inspector).
- **Tablet (768px - 1199px):** 8-column layout, `2rem` outer margin, `1.5rem` gutters. Editor canvases fold sidebars into floating modal overlays.
- **Mobile (< 768px):** 4-column layout, `1rem` outer margin, `1rem` gutters. Stacks vertically; horizontal scroll is allowed exclusively for curated interactive creator trays.
- **Vertical Spacing:** Modules adhere to baseline multiples of 8px (0.5rem), creating generous breaks between content tiers to ensure an uncluttered, luxury experience.

## Elevation & Depth

Visual hierarchy uses a refined pairing of glassmorphism and ambient illumination over heavy artificial dropshadows:

- **Level 0 (Base Canvas):** Flat `#FAFAFB` base background.
- **Level 1 (Cards & Studio Panels):** Solid `#FFFFFF` elevated with a 1px perimeter hairline border (`rgba(0, 0, 0, 0.06)`) and a delicate ambient shadow: `0 4px 20px -2px rgba(13, 14, 21, 0.03)`.
- **Level 2 (Translucent Floating Chrome):** Navigation headers and tool docks use `rgba(250, 250, 251, 0.8)` with `backdrop-filter: blur(20px)`, framed by hairline borders to feel weightless and anchored.
- **Level 3 (Deep Obsidian Contrast Tier):** Deep `#0B0B12` surfaces framed by hairline border gradients (`linear-gradient(135deg, rgba(255,255,255,0.18), rgba(255,255,255,0.02))`) and an internal soft radial glow (`rgba(124, 92, 255, 0.08)`) concentrated in the top corner.
- **Level 4 (Floating Modals & Flyouts):** Pure `#FFFFFF` resting above an ambient double-spread shadow: `0 24px 48px -12px rgba(13, 14, 21, 0.08), 0 1px 2px rgba(13, 14, 21, 0.04)`.

## Shapes

The geometric personality balances generous, sculptural radii for content containers with pill geometry for tactical interactions:

- **Cards & Outer Paneling:** Defined at a generous `24px` (`rounded-xl` / 1.5rem) to evoke physical hardware panels and premium print layout frames.
- **Inner Embedded Containers:** Step down gracefully to `16px` (`rounded-lg` / 1rem) or `12px` (`rounded-md` / 0.75rem) to maintain geometric harmony.
- **Buttons, Status Pills, & Micro Tags:** Styled with full continuous pill geometry (`rounded-full` / 9999px), providing an ergonomic contrast against the structured architectural grid.
- **Form Controls:** Set to `12px` corner radii for a modern, tactile feel.

## Components

### Buttons
- **Primary Pill:** Full pill radius (`rounded-full`), padded `0.75rem 1.5rem`. Driven either by solid Electric Blue `#1A7CFF` or an editorial gradient (`linear-gradient(135deg, #7C5CFF 0%, #FF8FB8 100%)`) with crisp white `#FFFFFF` typography (`label-md`).
- **Secondary / Ghost:** Full pill with a hairline border (`rgba(13, 14, 21, 0.1)`), pure white `#FFFFFF` surface, hover transition to `#F4F4F6`, and `#0D0E15` text.
- **Obsidian Accent Action:** Pill button on dark surfaces with white text, frosted dark backing (`rgba(255, 255, 255, 0.08)`), and a sub-pixel border (`rgba(255, 255, 255, 0.15)`).

### Chips & Status Badges
- **Editorial Micro-Pill:** Fixed height (24px), padded `0.25rem 0.75rem`, rounded-full. Upper-case micro-labels (`label-uppercase`). Background tone: `rgba(26, 124, 255, 0.08)` with `#1A7CFF` text, or neutral `rgba(13, 14, 21, 0.04)` with `#6B7280` text.

### Cards & Content Surfaces
- **Studio Canvas Card:** 24px corner radius, `#FFFFFF` fill, 1px border (`rgba(0, 0, 0, 0.06)`), `space-xl` padding.
- **Obsidian Hero Card:** 24px corner radius, `#0B0B12` surface, subtle internal rim-light border (`rgba(255, 255, 255, 0.12)`), housing vibrant metrics styled with gradient text fills and high-contrast typography.

### Input Fields & Controls
- **Form Inputs:** 48px height, 12px radius, neutral canvas background `#FAFAFB`, hairline border `rgba(13, 14, 21, 0.08)`. Active focus transitions border to `#1A7CFF` with a subtle outer focus ring: `0 0 0 3px rgba(26, 124, 255, 0.12)`.
- **Checkboxes & Radios:** 20px rounded elements (4px for checkbox, 9999px for radio). Selected states trigger deep electric blue fills with clean `#FFFFFF` iconography.

### Interactive Wish Page Canvas & Toolbar (Product Specific)
- **Floating Tool Dock:** Translucent frosted dock pinned centrally to the bottom viewport. Uses full pill geometry, backdrop blur `24px`, sub-pixel border, and minimalist icon-only action segments.
- **Metric Cards:** Features tabular numerals (`display-numeral`), paired with an uppercase muted micro-label directly above and real-time creator revenue status indicators.
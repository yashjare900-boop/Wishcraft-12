# WishCraft Creator Studio — UI Inventory & Specification Analysis

This document provides a comprehensive, itemized UI inventory of the Google Stitch export located at `/design/stitch/`, mapped against the product, data, and security specifications in `/docs/wishcraft-studio-spec.md`.

> **Guiding Principle**: The Stitch UI is the visual source of truth for layout, proportions, and UI components. The WishCraft Spec is the source of truth for data models, schema, security rules, and business logic. All visual and functional discrepancies are documented below without silent alteration.

---

## 1. Complete Screen Inventory

The export contains **12 interactive HTML screen implementations**, **2 standalone screenshot references**, and **1 design system specification** (`DESIGN.md`).

| # | Screen Directory & File | Form Factor | Spec Phase | Primary Purpose & Key Screen Elements |
|---|---|---|---|---|
| **1** | `wishcraft_dashboard/code.html` | **Mobile** | Phase 1 | **Mobile Creator Dashboard**: Net revenue hero card ($1,420.50), monthly performance bar sparkline, quick action pills (`+ New Wish`, `Share Link`), Recent Designs carousel, and fixed 5-icon bottom navigation bar. |
| **2** | `wishcraft_earnings/code.html` | **Mobile** | Phase 4 | **Mobile Earnings & Payouts**: Available balance card ($840.00), "Withdraw Funds" primary CTA, monthly earnings bar chart, filter pills (`All`, `Completed`, `Pending`), recent payout ledger items, and fixed bottom navigation bar. |
| **3** | `wishcraft_earnings_desktop/code.html` | **Desktop** | Phase 4 | **Desktop Earnings & Analytics**: Full 260px left navigation sidebar, 4 key performance metric cards (Total Revenue, Monthly Net, Active Wishes, Conversion Rate), interactive revenue bar chart with period selector, withdrawal balance card, and comprehensive transaction table. |
| **4** | `wishcraft_home/code.html` | **Mobile** | Phase 1 & 3 | **Mobile Creator Home & Marketplace**: Top search and notification header, category filter pills (`All`, `Romantic`, `Birthday`, `Anniversary`, `Minimal`), featured marketplace cards with creator avatars and pricing, trending templates, and fixed bottom navigation bar. |
| **5** | `wishcraft_home_desktop/code.html` | **Desktop** | Phase 1 & 3 | **Desktop Creator Home & Discovery**: Top global navigation bar (Logo, Search, Explore, Community, My Studio, User Profile), editorial gradient hero banner, 4-column responsive template grid with hover actions, and creator spotlights. |
| **6** | `wishcraft_my_designs/code.html` | **Mobile** | Phase 1 | **Mobile Multi-Project Hub**: Search bar, status filter tabs (`All`, `Drafts`, `Published`, `Archived`), 2-column mobile project card grid with status badges, 3-dot context menu triggers, and fixed bottom navigation bar. |
| **7** | `wishcraft_my_designs_desktop/code.html` | **Desktop** | Phase 1 | **Desktop Multi-Project Workspace**: Left sidebar navigation, top filter toolbar with search, sort dropdown, "+ Create New Wish" primary button, and 3-to-4 column responsive project grid with thumbnail previews and analytics previews. |
| **8** | `wishcraft_new_design_sheet/code.html` | **Mobile** | Phase 1 | **Mobile Creation Bottom Sheet**: Dimmed modal backdrop with an animated bottom sheet offering three project onboarding pathways: Blank Canvas, Start from Scratch, and Pre-built Curated Templates. |
| **9** | `wishcraft_studio_desktop_canvas_editor/code.html` | **Desktop** | Phase 2 | **Desktop 3-Column Studio Editor (Base)**: Left sidebar dock with component piece categories, center phone viewport frame (`Phone 390` aspect ratio) with zoom and pan controls, and right inspector panel for typography, layout, and colors. |
| **10** | `wishcraft_studio_desktop_canvas_editor_complete/code.html` | **Desktop** | Phase 2 | **Desktop 3-Column Studio Editor (Complete)**: Full production editor layout featuring hierarchical layer tree, piece search, theme switcher (`Lavender`, `Midnight`, `Royal Gold`), music picker, element property controls, and top bar with recipient preview and "Submit for Review". |
| **11** | `wishcraft_studio_mobile_canvas_editor/code.html` | **Mobile** | Phase 2 | **Mobile Studio Canvas Editor**: Compact mobile viewport editor featuring top bar controls (`Undo`, `Redo`, `Save`), centered responsive canvas stage, floating quick-tools pill dock, and expandable bottom sheet for layer editing and property adjustment. |
| **12** | `wishcraft_studio_multi_page_canvas_editor/code.html` | **Responsive (Both)** | Phase 2 | **Multi-Page Story Canvas Editor**: Multi-page wish story editor featuring horizontal bottom filmstrip page switcher (`Page 1`, `Page 2`, `Page 3`, `+ Add Page`), transitions selector, and live stage rendering. |
| **13** | `wishcraft_wish_designs/code.html` | **Mobile** | Phase 3 | **Mobile Marketplace Discovery & Detail**: Curated wish templates browse view with search, filter tags, price tags, author badges, and direct clone/purchase triggers. |
| **14** | `screenshot_2026_11_12_204649.png/screen.png` | **Desktop Reference** | Reference | Visual capture of the desktop 3-column studio canvas layout in Stitch. |
| **15** | `screenshot_2026_11_12_204710.png/screen.png` | **Mobile Reference** | Reference | Visual capture of the mobile responsive studio canvas layout in Stitch. |

---

## 2. Design Tokens Extracted from Stitch

All tokens below are extracted directly from `design/stitch/wishcraft_studio/DESIGN.md` and reconciled with the inline Tailwind configurations and CSS across the 12 HTML templates.

### A. Color Palette

#### 1. Surface & Neutral Hierarchy
| Token Name | Hex Value | Usage in Stitch UI |
|---|---|---|
| `surface` | `#FAFAFB` / `#FBF8FF` | Primary application canvas and main viewport background. |
| `surface-container-lowest` | `#FFFFFF` | Solid card backgrounds, modals, input containers, tool docks. |
| `surface-container-low` | `#F4F2FD` | Hover states, inactive pill backgrounds, secondary panels. |
| `surface-container` | `#EEEDF7` | Inner card wells, divider lines, secondary surfaces. |
| `surface-container-high` | `#E9E7F2` | Subtle borders, progress bar tracks, muted chip fills. |
| `surface-container-highest` | `#E3E1EC` | High-contrast outlines, tab selectors, search bar backings. |
| `surface-dim` | `#DAD9E3` | Dimmed modal backgrounds, disabled button states. |

#### 2. Obsidian Glass Contrast Tier
| Token Name | Hex Value | Usage in Stitch UI |
|---|---|---|
| `obsidian-surface` | `#0B0B12` | High-impact showcase cards, editor preview stages, signature hero modules. |
| `obsidian-border` | `rgba(255, 255, 255, 0.12)` | Sub-pixel hairline perimeter strokes for dark elements. |
| `obsidian-glow` | `rgba(124, 92, 255, 0.08)` | Ambient radial rim-light highlighting top-left corners of dark cards. |
| `obsidian-text-muted` | `rgba(255, 255, 255, 0.60)` | Subtitles, labels, and secondary metadata on dark cards. |

#### 3. Primary & Brand Accents
| Token Name | Hex Value | Usage in Stitch UI |
|---|---|---|
| `primary` | `#0058BE` / `#1A7CFF` | Electric Blue: active icons, focus rings, primary action buttons, links. |
| `primary-container` | `#0070ED` | Hover and elevated active states for primary actions. |
| `secondary` | `#5E39E0` / `#7C5CFF` | Iris Violet: gradient stops, secondary badges, active studio tabs. |
| `tertiary` | `#983B61` / `#FF8FB8` | Rose Pink: gradient termination, celebratory accents, price tags. |
| `error` | `#BA1A1A` | Validation errors, project deletion, payout decline alerts. |

#### 4. Gradients
- **Editorial Gradient (Signature)**: `linear-gradient(135deg, #7C5CFF 0%, #FF8FB8 100%)` (Used on primary CTAs, metric highlights, and editorial badges).
- **Obsidian Rim Glow**: `linear-gradient(135deg, rgba(255, 255, 255, 0.18) 0%, rgba(255, 255, 255, 0.02) 100%)`.
- **Soft Indigo Wash**: `linear-gradient(180deg, rgba(244, 242, 253, 0) 0%, #F4F2FD 100%)`.

---

### B. Typography Scale

The Stitch system establishes an architectural cadence balancing **Geist** for display/numerals, **Inter** / **Plus Jakarta Sans** for body and controls, and accent serif/script fonts for creative wish canvas pieces:

| Token Name | Font Family | Size | Weight | Line Height | Letter Spacing | Primary Application |
|---|---|---|---|---|---|---|
| `display-hero` | `Geist` | 64px | 600 (SemiBold) | 72px | -0.035em | Desktop hero headers and splash showcases |
| `display-hero-mobile` | `Geist` | 40px | 600 (SemiBold) | 48px | -0.030em | Mobile hero headers |
| `display-numeral` | `Geist` | 52px | 500 (Medium) | 56px | -0.040em | Large earnings revenue metrics |
| `display-numeral-mobile`| `Geist` | 36px | 500 (Medium) | 40px | -0.030em | Mobile earnings revenue metrics |
| `headline-lg` | `Geist` | 36px | 600 (SemiBold) | 44px | -0.025em | Section headlines on desktop |
| `headline-lg-mobile` | `Geist` | 28px | 600 (SemiBold) | 34px | -0.020em | Section headlines on mobile |
| `headline-md` | `Geist` | 24px | 500 (Medium) | 32px | -0.020em | Card titles, modal headers |
| `headline-sm` | `Geist` | 20px | 500 (Medium) | 28px | -0.015em | Panel headers, piece section labels |
| `body-lg` | `Inter` | 18px | 400 (Regular) | 28px | -0.010em | Subtitles, lead paragraphs |
| `body-md` | `Inter` | 15px | 400 (Regular) | 24px | -0.005em | Default body text, card descriptions |
| `body-sm` | `Inter` | 13px | 400 (Regular) | 20px | 0.000em | Secondary metadata, helper text |
| `label-uppercase` | `Geist` | 11px | 600 (SemiBold) | 16px | +0.120em | Kicker tags, status pills, table headers |
| `label-md` | `Inter` | 14px | 500 (Medium) | 20px | -0.005em | Button labels, navigation items |
| `label-sm` | `Inter` | 12px | 500 (Medium) | 16px | 0.000em | Small pill buttons, tooltips |
| *Accent: Editorial Serif* | `Playfair Display`| Variable | 600/700 (Italic) | Variable | Normal | Canvas wish titles, romantic headings |
| *Accent: Handwriting* | `Caveat` / `Pacifico` | Variable | 600/700 | Variable | Normal | Handwritten wish notes, love letters |

---

### C. Corner Radii (`rounded`)

- `sm`: `4px` (`0.25rem`) — Checkboxes, sub-pixel indicators, inner badges.
- `DEFAULT`: `8px` (`0.5rem`) — Dropdown menus, tooltips, small thumbnail containers.
- `md`: `12px` (`0.75rem`) — Form inputs, segmented control tabs, inner preview cards.
- `lg`: `16px` (`1rem`) — Embedded cards, modal windows, media upload previews.
- `xl`: `24px` (`1.5rem`) — Main application cards, desktop studio side docks, hero containers.
- `full`: `9999px` — Buttons, filter chips, status badges, search bars, user avatars.

---

### D. Elevation, Shadows & Glassmorphism

- **Level 0 (Base)**: Flat `#FAFAFB` background.
- **Level 1 (Card Elevation)**: Solid `#FFFFFF`, hairline border `1px solid rgba(0, 0, 0, 0.06)`, shadow:
  $$\text{box-shadow: } 0\text{px } 4\text{px } 20\text{px } -2\text{px } \text{rgba}(13, 14, 21, 0.03)$$
- **Level 2 (Translucent Floating Chrome)**: Background `rgba(250, 250, 251, 0.85)` with `backdrop-filter: blur(20px)` and hairline border `rgba(0, 0, 0, 0.06)`. Used on top navigation and floating bottom docks.
- **Level 3 (Obsidian Contrast Tier)**: Background `#0B0B12`, rim border `1px solid rgba(255, 255, 255, 0.12)`, radial glow `rgba(124, 92, 255, 0.08)`.
- **Level 4 (Modals & Flyouts)**: Background `#FFFFFF`, shadow:
  $$\text{box-shadow: } 0\text{px } 24\text{px } 48\text{px } -12\text{px } \text{rgba}(13, 14, 21, 0.08), 0\text{px } 1\text{px } 2\text{px } \text{rgba}(13, 14, 21, 0.04)$$

---

### E. Spacing & Grid System

- **Desktop (1200px+)**: 12-column responsive fluid grid, `4rem` (64px) outer margins, `2rem` (32px) gutters. Fixed docks: Left Catalog `320px`, Right Inspector `340px-360px`, Center Canvas `flex-1`.
- **Mobile (< 768px)**: Single-column vertical scroll with `1rem` (16px) horizontal padding. Bottom safe margin `6rem` (96px) to accommodate the fixed bottom tab bar or floating tool dock.
- **Micro-Spacing Tokens**:
  - `space-xs`: `0.25rem` (4px)
  - `space-sm`: `0.5rem` (8px)
  - `space-md`: `1.0rem` (16px)
  - `space-lg`: `1.5rem` (24px)
  - `space-xl`: `2.5rem` (40px)

---

### F. Motion & Interactive Transitions

- Standard UI hover transitions: `all 0.2s cubic-bezier(0.16, 1, 0.3, 1)`.
- Bottom sheet entrance: `transform translateY(0%)` with spring easing `cubic-bezier(0.32, 0.72, 0, 1)` across `350ms`.
- Studio piece drag/hover elevation: `translateY(-2px)` with shadow bloom.

---

## 3. Reusable Components Across Screens

| Component Type | Visual & Structural Characteristics | Occurrences Across Screens |
|---|---|---|
| **Primary Pill Button** | `rounded-full`, height 44px-48px, padded `0.75rem 1.5rem`, filled with Electric Blue `#1A7CFF` or Signature Editorial Gradient (`#7C5CFF` to `#FF8FB8`), white text `label-md`. | All 12 screens |
| **Secondary / Ghost Button** | `rounded-full`, hairline border `rgba(13, 14, 21, 0.1)`, white background, hover `#F4F4F6`, dark text `#0D0E15`. | Dashboard, Studio, Earnings Desktop |
| **Icon Button** | `rounded-full`, 36px-44px square, centered icon (Material Symbols), subtle hover tint. | Top navigation bars, canvas zoom controls, card menu buttons |
| **Filter & Status Chips** | Fixed height 28px-32px, `rounded-full`, uppercase micro-text (`11px` / `0.12em` tracking), active state filled with `#0D0E15` or `#1A7CFF` with white text; inactive state in muted background `rgba(13, 14, 21, 0.04)`. | `wishcraft_home`, `wishcraft_my_designs`, `wishcraft_earnings`, `wishcraft_wish_designs` |
| **Project Design Card** | 24px rounded container, aspect ratio thumbnail preview with badge (Draft / Published), project title, last edited timestamp, view/sales counter, and 3-dot action menu. | `wishcraft_my_designs`, `wishcraft_my_designs_desktop`, `wishcraft_dashboard` |
| **Marketplace Template Card** | 24px rounded card, high-resolution wish preview thumbnail, creator avatar with verified badge, price pill (`$12` / `₹99`), rating/sales count, and clone CTA. | `wishcraft_home`, `wishcraft_home_desktop`, `wishcraft_wish_designs` |
| **Summary Metric Card** | 16px-24px rounded card, muted uppercase kicker label (`TOTAL SALES`, `NET REVENUE`), large tabular numeral display (`Geist 500`), and trend delta pill (`+18.4% vs last month`). | `wishcraft_dashboard`, `wishcraft_earnings`, `wishcraft_earnings_desktop` |
| **Mobile Bottom Tab Bar** | Fixed viewport bottom (`fixed bottom-0 inset-x-0`), 64px height, blurred backdrop (`backdrop-blur-md`), 5 icon-label navigation vectors (`Home`, `Designs`, `+ Create`, `Earnings`, `Profile`). | `wishcraft_dashboard`, `wishcraft_home`, `wishcraft_my_designs`, `wishcraft_earnings`, `wishcraft_wish_designs` |
| **Desktop Navigation Sidebar** | 260px fixed width, left dock, WishCraft brand mark at top, vertical nav item list with active indicator pills, storage/quota progress meter, and user avatar footer. | `wishcraft_earnings_desktop`, `wishcraft_home_desktop`, `wishcraft_my_designs_desktop` |
| **Studio 3-Column Layout** | Left pieces catalog dock (320px), Center stage with phone frame (`Phone 390` / `aspect-[9/16]`) and floating viewport controls, Right properties & themes inspector (340px). | `wishcraft_studio_desktop_canvas_editor`, `wishcraft_studio_desktop_canvas_editor_complete` |
| **Floating Studio Tool Dock** | Centered bottom floating pill dock (`rounded-full`), blurred translucent obsidian or white background, icon-only tools (`Select`, `Hand Pan`, `Zoom`, `Undo/Redo`, `Add Piece`). | `wishcraft_studio_desktop_canvas_editor`, `wishcraft_studio_mobile_canvas_editor` |
| **Bottom Sheet Modal** | Mobile slide-up modal with drag handle bar, rounded top corners (`rounded-t-3xl`), dimmed backdrop blur overlay. | `wishcraft_new_design_sheet`, `wishcraft_studio_mobile_canvas_editor` |
| **Revenue Performance Chart** | Responsive SVG/canvas component displaying monthly bar charts or smooth spline revenue trends with hover point tooltips. | `wishcraft_dashboard`, `wishcraft_earnings`, `wishcraft_earnings_desktop` |
| **Transaction Ledger Table** | Desktop table with columns (`Date`, `Design Name`, `Customer`, `Gross Amount`, `Platform Fee`, `Net Payout`, `Status`), and mobile stacked list rows with status chips (`Completed`, `Pending`). | `wishcraft_earnings_desktop`, `wishcraft_earnings` |
| **Form Inputs & Search Bars** | 48px height, 12px rounded borders, leading icon (`Search` or `Currency`), placeholder in muted gray `#6B7280`, subtle focus ring `rgba(26, 124, 255, 0.12)`. | All 12 screens |

---

## 4. Spec Phase Mapping

Each of the 12 screens directly corresponds to the 4 phases outlined in `/docs/wishcraft-studio-spec.md`:

```mermaid
flowchart LR
    subgraph P1["Phase 1: Dashboard & Projects"]
        D1["wishcraft_dashboard"]
        D2["wishcraft_home"]
        D3["wishcraft_home_desktop"]
        D4["wishcraft_my_designs"]
        D5["wishcraft_my_designs_desktop"]
        D6["wishcraft_new_design_sheet"]
    end
    subgraph P2["Phase 2: 3-Column Studio"]
        S1["wishcraft_studio_desktop_canvas_editor"]
        S2["wishcraft_studio_desktop_canvas_editor_complete"]
        S3["wishcraft_studio_mobile_canvas_editor"]
        S4["wishcraft_studio_multi_page_canvas_editor"]
    end
    subgraph P3["Phase 3: Marketplace & Store"]
        M1["wishcraft_wish_designs"]
        M2["Marketplace Cards in Home/Desktop"]
    end
    subgraph P4["Phase 4: Earnings & Payouts"]
        E1["wishcraft_earnings"]
        E2["wishcraft_earnings_desktop"]
    end

    P1 --> P2
    P2 --> P3
    P3 --> P4
```

- **Phase 1: Creator Dashboard, Home & Multi-Project Hub**
  - Screens: `wishcraft_dashboard`, `wishcraft_home`, `wishcraft_home_desktop`, `wishcraft_my_designs`, `wishcraft_my_designs_desktop`, `wishcraft_new_design_sheet`.
  - Scope: Creator landing, multi-project CRUD operations, local storage + Firestore auto-save, draft/published status filtering, new project modal.

- **Phase 2: 3-Column Studio & Multi-Page Canvas Editor**
  - Screens: `wishcraft_studio_desktop_canvas_editor`, `wishcraft_studio_desktop_canvas_editor_complete`, `wishcraft_studio_mobile_canvas_editor`, `wishcraft_studio_multi_page_canvas_editor`.
  - Scope: 3-column desktop builder, mobile responsive builder, layer tree, Cutiepage-style component catalog, center phone stage, right properties inspector, theme palette selector, music upload/selector.

- **Phase 3: Creator Marketplace & Curated Store Listings**
  - Screens: `wishcraft_wish_designs`, marketplace cards inside `wishcraft_home` and `wishcraft_home_desktop`.
  - Scope: Marketplace browse, template details, clone/purchase flow, creator attribution, admin review submission queue.

- **Phase 4: Creator Earnings & UPI Payout Engine**
  - Screens: `wishcraft_earnings`, `wishcraft_earnings_desktop`.
  - Scope: 80% Creator / 20% WishCraft split computation, gross sales tracking, available balance calculation, direct UPI withdrawal requests (`name@upi`), transaction ledger.

---

## 5. Conflicts and Gaps Between Spec and Stitch UI

### A. Core Conflicts

| Category | WishCraft Specification (`docs/wishcraft-studio-spec.md`) | Stitch Export UI (`design/stitch/`) | Required Resolution / Recommendation |
|---|---|---|---|
| **1. Brand Aesthetic & Color Identity** | **Luxury Velvet & Gold**: Deep Velvet Burgundy (`#14050b`), Liquid Gold (`#dfb67a`, `#ffe3a8`), and Crimson Velvet (`#a8234c`). Evokes luxury, romantic gifting, and emotional warmth. | **Modern Electric SaaS**: Electric Blue (`#0058be`), Iris Violet (`#5e39e0`), Obsidian Black (`#0B0B12`), and clean Light Lavender (`#FAFAFB`). Evokes developer tools (Linear / Vercel style). | **Critical Decision Needed from User**: Determine whether the Creator Studio should retain the clean Electric Blue/Obsidian SaaS palette (for creator productivity) while outputting Velvet & Gold recipient wishes, or if the Studio itself should be re-skinned into WishCraft's Velvet & Gold aesthetic. |
| **2. Currency & Pricing Model** | **Indian Rupee (INR / ₹)**: Standard prices `₹99`, `₹149`, `₹299`. Revenue split is 80% to Creator, 20% to WishCraft. | **US Dollar (USD / $)**: Prices displayed as `$12.00`, `$18.00`. Total revenue displayed as `$1,420.50`. | **Resolution**: Convert all currency formatting and mock data in UI components to Indian Rupees (`₹`), enforcing the ₹99/₹149 tier schema. |
| **3. Revenue Split Calculations** | **Explicit 80% / 20% Ledger**: Every transaction clearly displays: Gross Sale (100%), WishCraft Fee (20%), Creator Share (80%). Withdrawal threshold is minimum ₹100. | Displays generic `$1,420.50` net with no explicit 80/20 breakdown or platform fee column on mobile. | **Resolution**: Add the explicit 80%/20% breakdown cards into both `wishcraft_earnings` and `wishcraft_earnings_desktop`. |
| **4. Payout Method** | **Direct UPI Withdrawal**: Creators enter their VPA/UPI ID (`user@okhdfcbank` or `name@upi`) with instant admin queue submission. | Generic "Withdraw Funds" button triggering a bank/Stripe style modal or placeholder. | **Resolution**: Implement the UPI withdrawal modal with UPI ID validation and Firestore `creator_payouts` dispatch. |
| **5. Interactive Component Pieces** | **Cutiepage Interactive Pieces**: Scratch cards (foil wipe), Cake & Candle (tap to blow flame), Polaroid 3D tilt dump, Pull-cord light switch, background music autoplay on tap. | Generic static placeholders: Text block, image slot, button block, and generic container cards. | **Resolution**: Expand the Left Panel catalog in `wishcraft_studio_desktop_canvas_editor_complete` to include the specific interactive pieces from Section 2 of the spec. |
| **6. Typography & Iconography** | Uses `Playfair Display`, `Bodoni Moda`, and inline luxury SVGs. | Uses `Geist`, `Inter`, `Plus Jakarta Sans`, and `Material Symbols Outlined` font. | **Resolution**: Retain `Geist`/`Inter` for studio UI controls, and expose `Playfair Display`, `Bodoni Moda`, `Caveat`, and `Pacifico` as customizable font choices inside the studio editor canvas. |

### B. Identified Gaps

#### 1. Spec Features with No Screen in Stitch Export
- **Admin Review & Approval Queue Screen**: The spec specifies that creators submit designs for review (`status: 'under_review'`), and admins approve them before they appear live in the Curated Marketplace. No admin review screen is included in Stitch.
- **Recipient Interactive Fullscreen Preview Modal**: The spec requires a full-screen interactive preview where the recipient experiences the tap-to-play music, candle blowing, and scratch-off mechanics without studio editor chrome.
- **UPI Payout Submission Modal**: While `wishcraft_earnings` has a "Withdraw Funds" button, there is no modal sheet for entering and confirming the UPI VPA ID and viewing the payout fee breakdown.
- **Project Share & QR Code Modal**: The spec details sharing preview links and marketplace links with audience; no dedicated QR code generator or link-sharing sheet is provided in Stitch.

#### 2. Stitch Screens with No Direct Spec Feature
- `wishcraft_wish_designs/code.html`: A standalone mobile wish discovery screen that largely duplicates the mobile marketplace feed already present in `wishcraft_home/code.html`.
- `wishcraft_studio_desktop_canvas_editor` vs `wishcraft_studio_desktop_canvas_editor_complete`: Two separate files for the same desktop studio; `_complete` contains the fuller layer tree and property tabs, rendering the base version largely redundant.

---

## 6. External URLs, Assets & CDN Inventory

All HTML files in `/design/stitch/` rely on third-party CDNs and ephemeral Google image URLs that must be eliminated or localized for a reliable production deployment:

### A. Third-Party CDNs to Remove & Bundle
1. **Tailwind CSS CDN**:
   - URL: `https://cdn.tailwindcss.com`
   - Presence: Found in **all 12 `code.html` files**.
   - Action: **Must be removed**. The project already possesses a local Tailwind/PostCSS asset build pipeline; all custom classes and color tokens should be compiled into local workspace CSS.
2. **Google Fonts & Material Symbols CDN**:
   - URLs:
     - `https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Inter:wght@100..900&display=swap`
     - `https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,600;1,600&family=Pacifico&display=swap`
     - `https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&display=swap`
     - `https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200`
   - Presence: Found across **all 12 `code.html` files**.
   - Action: Download and bundle fonts locally in `/assets/fonts/` or configure via `@font-face` / self-hosted webfonts. Replace Google Material Symbols with local SVG icons to eliminate font flash and external CDN dependencies.
3. **Lucide Icons Script CDN**:
   - URL: `https://unpkg.com/lucide@latest`
   - Presence: Found in `wishcraft_studio_mobile_canvas_editor/code.html`.
   - Action: Replace with inline SVG icons or local Lucide SVG imports.

### B. Ephemeral Mock Images to Replace
The Stitch export contains **37 external image URLs** pointing to Google's temporary AI generation CDN (`https://lh3.googleusercontent.com/aida/...` and `https://lh3.googleusercontent.com/aida-public/...`). These URLs are temporary, will expire, and will cause broken image icons:

| Screen | External Google Images Count | Sample Image Role | Action |
|---|---|---|---|
| `wishcraft_dashboard` | 5 images | Creator avatar, template thumbnails | Replace with local SVG/WebP assets |
| `wishcraft_earnings` | 7 images | Creator avatar, transaction icons | Replace with local SVG/WebP assets |
| `wishcraft_earnings_desktop` | 5 images | User profile, recent sales thumbs | Replace with local SVG/WebP assets |
| `wishcraft_home` | 5 images | Marketplace featured wish templates | Replace with local curated WishCraft thumbnails |
| `wishcraft_home_desktop` | 3 images | Hero banner background, cards | Replace with high-res local WebP assets |
| `wishcraft_my_designs` | 8 images | User projects (Birthday, Anniversary) | Replace with local project thumbnails |
| `wishcraft_my_designs_desktop` | 4 images | Grid project previews | Replace with local project thumbnails |
| `wishcraft_wish_designs` | 5 images | Curated marketplace card images | Replace with local curated WishCraft thumbnails |

---

## 7. File Structure Summary of the Export

The `/design/stitch/` directory is organized into **15 sub-directories** containing **29 total files** (12 HTML screens, 14 PNG screenshots, 1 Markdown spec, 2 standalone screen captures):

```
design/stitch/
├── wishcraft_studio/
│   └── DESIGN.md                                      (11,037 B - Master Design System Spec)
│
├── screenshot_2026_11_12_204649.png/
│   └── screen.png                                     (50,301 B - Desktop Studio Canvas Reference)
├── screenshot_2026_11_12_204710.png/
│   └── screen.png                                     (36,577 B - Mobile Studio Canvas Reference)
│
├── wishcraft_dashboard/                               (Mobile Creator Dashboard)
│   ├── code.html                                      (19,336 B)
│   └── screen.png                                     (292,671 B)
│
├── wishcraft_earnings/                                (Mobile Earnings & Payouts)
│   ├── code.html                                      (23,968 B)
│   └── screen.png                                     (252,141 B)
│
├── wishcraft_earnings_desktop/                        (Desktop Earnings & Analytics)
│   ├── code.html                                      (27,718 B)
│   └── screen.png                                     (387,826 B)
│
├── wishcraft_home/                                    (Mobile Creator Home & Marketplace)
│   ├── code.html                                      (23,516 B)
│   └── screen.png                                     (595,977 B)
│
├── wishcraft_home_desktop/                            (Desktop Creator Home)
│   ├── code.html                                      (27,610 B)
│   └── screen.png                                     (950,656 B)
│
├── wishcraft_my_designs/                              (Mobile Multi-Project Hub)
│   ├── code.html                                      (31,168 B)
│   └── screen.png                                     (423,413 B)
│
├── wishcraft_my_designs_desktop/                      (Desktop Multi-Project Workspace)
│   ├── code.html                                      (29,276 B)
│   └── screen.png                                     (682,793 B)
│
├── wishcraft_new_design_sheet/                        (Mobile Creation Bottom Sheet)
│   ├── code.html                                      (13,319 B)
│   └── screen.png                                     (413,884 B)
│
├── wishcraft_studio_desktop_canvas_editor/            (Desktop 3-Column Studio Editor - Base)
│   ├── code.html                                      (24,518 B)
│   └── screen.png                                     (205,310 B)
│
├── wishcraft_studio_desktop_canvas_editor_complete/   (Desktop 3-Column Studio Editor - Complete)
│   ├── code.html                                      (28,290 B)
│   └── screen.png                                     (230,403 B)
│
├── wishcraft_studio_mobile_canvas_editor/             (Mobile Studio Canvas Editor)
│   ├── code.html                                      (14,988 B)
│   └── screen.png                                     (199,162 B)
│
├── wishcraft_studio_multi_page_canvas_editor/         (Multi-Page Story Canvas Editor)
│   ├── code.html                                      (25,827 B)
│   └── screen.png                                     (344,390 B)
│
└── wishcraft_wish_designs/                            (Mobile Marketplace Discovery)
    ├── code.html                                      (25,236 B)
    └── screen.png                                     (317,483 B)
```

---

## 8. Architectural Recommendations & Next Steps

1. **Brand Aesthetic Alignment**:
   - Establish whether the Studio Editor will adopt the **Obsidian & Electric Blue** visual identity (which provides excellent contrast for design toolkits like Figma or Cutiepage) while ensuring all recipient wish designs use WishCraft's signature **Royal Velvet & Liquid Gold** styling, or if the Studio shell should itself be styled in Velvet & Gold.
2. **Self-Hosting Asset Bundling**:
   - Replace the Tailwind CDN in all pages with our workspace PostCSS/Tailwind build.
   - Replace all 37 ephemeral Google User Content image URLs with permanent local WebP/SVG assets in `/assets/studio/`.
3. **Data & Security Grounding**:
   - Enforce the 80/20 revenue calculation engine and INR (`₹`) formatting across both mobile and desktop earnings screens.
   - Ground project saving into the local storage debounce + Firestore `creator_projects` sync schema specified in `/docs/wishcraft-studio-spec.md`.

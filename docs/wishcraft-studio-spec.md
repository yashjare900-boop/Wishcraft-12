# WishCraft Creator Studio & Marketplace Platform Blueprint (Product, Data, and Security Spec)

Based on the live analysis of `creator.cutiepage.in/studio/designs/d6a9f43b-f1d3-4738-91a1-a5095f6732d5`, here is the blueprint to transform WishCraft into a **Creator Studio & Marketplace Platform** where creators design experiences, auto-save multiple projects, and sell them with an **80% Creator / 20% WishCraft** revenue split.

---

## 1. System Architecture Overview

```mermaid
flowchart TD
    A["Creator Studio (3-Column Editor)"] -->|Auto-Saves| B["Multi-Project Storage (Local & Cloud)"]
    B -->|Submit for Review| C["Admin Marketplace Queue"]
    C -->|Approved & Published| D["WishCraft Curated Marketplace"]
    D -->|Customer Purchases (e.g. ₹99 / ₹299)| E["Split Revenue Engine"]
    E -->|80% Share| F["Creator Earnings Balance (Dashboard)"]
    E -->|20% Share| G["WishCraft Platform Vault"]
    F -->|Request Payout| H["Creator Direct UPI Payout"]
```

---

## 2. The 3-Column Creator Studio Layout

### Top Navigation Bar
- **Left**:
  - `←` Back to Creator Dashboard
  - Project Title (inline editable, e.g., *"Royal Velvet Birthday Wish"*)
  - Auto-save indicator: `✓ Saved`
- **Center**:
  - Device Viewports: `[📱 Phone 390]` `[Tablet]` `[Desktop]` `[All sizes]`
  - Workspace Modes: `[Screens]` `[Design]` `[Prototype]` `[Flow map]`
  - Canvas Tools: `+` `-` `↺` `↻` Zoom percentage `[ 73% ⌵ ]`
- **Right**:
  - `[👁 Preview]` Full-screen interactive recipient preview
  - `[Submit for Review]` Primary action button to publish to WishCraft Store

### 1. Left Panel — Component Library & Layers
- **Primary Tabs**: `Layers` | `Add` | `Assets`
- **Sub-Tabs**: `Pieces` | `Pages`
- **Search**: `🔍 Search pieces`
- **Category Filter Pills**:
  - `All`, `Words`, `Photos`, `Layout`, `Music & media`, `Cards`, `Charts & stats`, `Tap & reveal`, `Games`, `Story pieces`, `Festive`, `Draw`, `Decor`, `GIFs`, `3D`, `Buttons`
- **Draggable / Clickable Component Pieces**:
  - `Name`: Custom large 3D display name
  - `Heading`: Section title with typography effects
  - `Text`: Multi-line heartfelt prose
  - `Letter`: Vintage paper handwritten letter
  - `Scratch Card`: Metallic foil interactive wipe
  - `Candle & Cake`: Tap-to-blow flame mechanism
  - `Polaroid Dump`: 3D tilt photo cards with back notes
  - `Light Switch`: Pull-cord dark-to-light physics reveal

### 2. Center Stage — Responsive Canvas
- Centered mobile viewport frame (`Phone 390`)
- Direct reactive DOM rendering with real-time CSS variable bindings
- Floating bottom canvas controls: `[Select Arrow]` `[Hand Pan]` `[ 73% ⌵ ]`
- Timeline toggle at bottom (`> Timeline`)

### 3. Right Panel — Inspector & Properties
- **Tabs**: `Edit` | `Interactions`
- **Page Properties**:
  - **Themes**: Instant color themes (`Lavender & peach`, `Mint & butter`, `Blush & sky`, `Midnight`, `Sunshine`, `Classic red`, `Royal Gold`)
  - **Music**:
    - `[♫ Add a song]` — MP3 upload or curated ambient track selector
    - Sound effects (`Soft chimes`, `Vinyl crackle`, `Party popper`)
    - Interaction rule: "Plays after visitor's first tap"
  - **Colors & Background**: Hex picker, gradient controls
  - **Typography & Element Styling**: Font family, size, line-height, letter-spacing

---

## 3. Multi-Project System (Creator Dashboard)

Creators can create, manage, duplicate, and delete multiple independent designs:
- **Project Schema**:
  ```typescript
  interface CreatorProject {
    id: string; // UUID (e.g. d6a9f43b-f1d3-...)
    creatorUid: string;
    creatorEmail: string;
    title: string;
    status: 'draft' | 'under_review' | 'published' | 'archived';
    priceInINR: number; // e.g. ₹99 or ₹149
    totalSales: number;
    totalRevenue: number;
    creatorEarnings: number; // 80% of total revenue
    createdAt: string;
    updatedAt: string;
    designData: Record<string, any>; // Pages, pieces, themes, music
  }
  ```
- **Local + Cloud Auto-Save**:
  - While designing: debounced local storage save (`localStorage['wishcraft_creator_project_' + id]`).
  - Cloud sync: Auto-synced to Firestore collection `creator_projects` when online.

---

## 4. Creator Earnings & Marketplace (80% / 20% Split)

### Dedicated Creator Earnings Dashboard
Inside the user's Account / Creator Hub:
- **Summary Cards**:
  1. **Total Sales**: e.g., `42 Purchases`
  2. **Gross Revenue**: e.g., `₹4,158`
  3. **Creator Share (80%)**: e.g., `₹3,326`
  4. **Platform Fee (20%)**: e.g., `₹832`
  5. **Available Balance**: e.g., `₹3,326`
- **Withdrawal / Payout Request Section**:
  - Creator enters their UPI ID (e.g., `creator@okhdfcbank` or `name@upi`)
  - Payout threshold: Minimum ₹100
  - Instant submission to Admin Payout Queue with UTR tracking
- **My Marketplace Listings**:
  - Status badge: `Published (Live in Store)` vs `Under Review` vs `Draft`
  - Total copies sold per design
  - Live preview link to share with their own audience

---

## 5. Security & Firestore Rules Spec

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function isAdmin() {
      return request.auth != null && request.auth.token.email in [
        'wishcraft12@gmail.com',
        'yashjare12@gmail.com',
        'yashjare081@gmail.com'
      ];
    }

    match /creator_projects/{projectId} {
      allow read: if resource.data.status == 'published' || (request.auth != null && (request.auth.uid == resource.data.creatorUid || isAdmin()));
      allow create: if request.auth != null && request.resource.data.creatorUid == request.auth.uid;
      allow update: if request.auth != null && (resource.data.creatorUid == request.auth.uid || isAdmin());
      allow delete: if request.auth != null && (resource.data.creatorUid == request.auth.uid || isAdmin());
    }

    match /creator_payouts/{payoutId} {
      allow create: if request.auth != null && request.resource.data.creatorUid == request.auth.uid;
      allow read: if request.auth != null && (resource.data.creatorUid == request.auth.uid || isAdmin());
      allow update, delete: if isAdmin();
    }
  }
}
```

---

## 6. Implementation Roadmap Phases

- **Phase 1: Creator Dashboard, Home & Multi-Project Hub**
  - Project listing, creation sheet, filtering, card grid, deletion & duplication.
- **Phase 2: 3-Column Studio & Multi-Page Canvas Editor**
  - Top navigation, Left pieces/layers catalog, Center multi-page phone stage, Right inspector & themes.
- **Phase 3: Creator Marketplace & Curated Store Listings**
  - Marketplace browsing, template purchase, review queue for admin approval.
- **Phase 4: Creator Earnings & UPI Payout Engine**
  - 80/20 revenue calculations, withdrawal requests, ledger tracking.

<div align="center">
  <img src="./src/app/icon.svg" width="56" height="56" alt="Portfolio Monogram" />
  <h1>Portfolio — Interactive Frosted-Glass Web Application</h1>
  <p>
    A statically generated <strong>Next.js 15 + React 19 + Tailwind CSS v4</strong> web application built around a thick frosted-glass asymmetric bento design system, GPU-accelerated ambient motion layers, click-origin View Transitions radial theme switching, and a phone-native interactive mobile experience.
  </p>

  <p>
    <img src="https://img.shields.io/badge/Next.js-15-000000?style=flat-square&logo=next.js&logoColor=white" alt="Next.js 15" />
    <img src="https://img.shields.io/badge/React-19.1-149ECA?style=flat-square&logo=react&logoColor=white" alt="React 19" />
    <img src="https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 5.8" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-v4.1-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
    <img src="https://img.shields.io/badge/Framer_Motion-12.6-0055FF?style=flat-square&logo=framer&logoColor=white" alt="Framer Motion" />
    <img src="https://img.shields.io/badge/Rendering-100%25_Static_SSG-10B981?style=flat-square" alt="Static SSG" />
    <img src="https://img.shields.io/badge/Deploy-Vercel-000000?style=flat-square&logo=vercel&logoColor=white" alt="Vercel" />
  </p>
</div>

---

## Architecture Overview

The application is structured as a zero-backend, statically prerendered Next.js App Router site. A global client context (`StudioProvider`) coordinates click-origin View Transitions theme switching, desktop particle rendering, mobile drawer & inline search state (backed by `searchIndex.ts`), and the desktop command palette (`Ctrl/Cmd + K`), while ambient depth layers sit behind thick frosted-glass UI slabs.

```mermaid
flowchart TD
    Root["src/app/layout.tsx<br/>(Google Fonts: Syne · DM Sans · IBM Plex Mono)"] --> Provider["StudioProvider<br/>(Click-Origin Radial Theme · Particles · Drawer · Search State · Cmd+K)"]

    Provider --> BG1["GlassOrbsBackdrop<br/>(CSS 3D Chrome Orbs & Rotating Torus Rings)"]
    Provider --> BG2["ParticleCloudSculpture (lg+ only)<br/>(HTML5 Canvas 3D Particle Field — Disabled on Mobile)"]
    Provider --> Mobile["MobileQuickBar (&lt; lg)<br/>(Top Bar · Inline Morphing Search · Swipe Drawer · 7-Slot Floating Dock)"]
    Provider --> Routes["App Router Pages (z-10)"]

    Mobile --> SearchIdx["src/data/searchIndex.ts<br/>(Full-Site Keyword Index + Live Foreground Filter)"]

    Routes --> Home["/ (Asymmetric Bento-Deck)<br/>Desktop Sticky Rail + 12 / 7+5 / 7+5 / 12 Grid<br/>Mobile Curved Browser-Tab Windows + 3D Flip Lab Cards"]
    Routes --> Resume["/resume<br/>Widescreen Layout + Tap-to-Reveal SkillLogoGrid + Print Styles"]
    Routes --> CaseStudy["/work/[slug] (SSG)<br/>Mobile Swipeable Card Deck + Desktop Pipeline Slider"]
    Routes --> Meta["Metadata Routes<br/>opengraph-image (Edge) · sitemap.xml · robots.txt · 404"]

    Resume --> SubCtrl["SubpageControls (lg+)<br/>(Cmd+K · Particles · Theme)"]
    CaseStudy --> SubCtrl
```

---

## Tech Stack

| Layer | Technology | Role |
| :--- | :--- | :--- |
| **Framework** | Next.js `15` (App Router + Turbopack) | Static site generation (`SSG`), metadata API, routing |
| **UI Runtime** | React `19.1` + TypeScript `5.8` | Strictly typed server/client component architecture |
| **Styling** | Tailwind CSS `v4.1` (`@tailwindcss/postcss`) | Utility styling, `@layer components` glass slabs, theme tokens, `@media print` |
| **Animation** | Framer Motion `12.6` + CSS Keyframes | Imperative `MotionValue` physics, spring gliders, 3D flips, GPU orbital drift |
| **Search & Palette** | `cmdk` `1.1` + Custom `searchIndex.ts` | Desktop command palette (`Cmd/Ctrl + K`) & mobile live universal search |
| **Icons** | `lucide-react` `0.51` + Custom Inline SVGs | Crisp monochrome UI iconography, concave tab fillets & brand marks |
| **Typography** | Google Fonts Stylesheet (`Syne`, `DM Sans`, `IBM Plex Mono`) | Zero build-time font-loader lock-in; mapped to CSS variables in `@theme inline` |
| **Utilities** | `clsx` + `tailwind-merge` | Conditional class merging (`src/lib/utils.ts`) |

---

## Routes & Static Generation Map

All routes are prerendered at build time (`next build`) with zero server-side runtime dependencies.

| Route | Mode | Description |
| :--- | :---: | :--- |
| `/` | `○ Static` | Asymmetric bento-deck (`330px` sticky rail + `12` → `12` → `7+5` → `7+5` → `12` glass grid on desktop; phone-native hero, curved browser-tab windows, 3D-flip Lab cards & 7-slot floating dock on mobile) |
| `/resume` | `○ Static` | Widescreen structured resume view with clickable project titles, tap-to-reveal SVG skill logo grid, PDF download & `@media print` support |
| `/work/[slug]` | `● SSG` | Statically generated project case studies (`generateStaticParams`) with a mobile fan-stacked swipeable card deck above `01 · The Challenge`, desktop interactive pipeline scrubber, and 3-column metric tiles |
| `/opengraph-image` | `ƒ Edge` | Dynamic OpenGraph social preview card generated on-demand via Next.js Edge `ImageResponse` |
| `/robots.txt` | `○ Static` | Search engine crawl rules (indexes site, disallows direct PDF indexing) |
| `/sitemap.xml` | `○ Static` | Auto-generated XML sitemap for all static and SSG routes |
| `/_not-found` | `○ Static` | Custom themed 404 fallback page with responsive desktop (`⌘K`) / mobile (`Search`) guidance |

---

## Core UI & Engineering Features

### Shared Design System & Visual Architecture

| Feature | Implementation Details |
| :--- | :--- |
| **Thick Frosted Glass System** | `.liquid-glass` & `.liquid-glass-bright` in `@layer components` using `backdrop-filter: blur(26px–38px) saturate(135%–145%)`, multi-edge inset thickness bevels, subtle `1px` top specular rim sheen, and mouse-only cursor glare on `LiquidGlassCard`. |
| **Click-Origin Radial Theme Wave** | Dual Dark & Light mode via CSS custom properties (`:root` / `html.light-theme`, persisted in `localStorage`) with a `520ms` View Transitions API circular reveal expanding from exact pointer coordinates `(e.clientX, e.clientY)` plus a CSS crossfade fallback. |
| **Ambient Depth Layers** | `GlassOrbsBackdrop` renders 4 GPU-composited (`will-change: transform`) drifting monochrome spheres & 360° rotating torus rings. `ParticleCloudSculpture` renders a 3D HTML5 Canvas particle cloud on desktop (`lg+`) only, automatically disabled via `matchMedia("(min-width: 1024px)")` on mobile for zero canvas overhead. |
| **Uniform 3D Tactile Buttons** | `.btn-3d-raised` provides touch-safe `@media (hover: hover)` lift, `touch-action: manipulation`, and crisp `translateY(3px) scale(0.975)` press physics uniformly across Homepage, Case Study, Resume, Drawer, and 404 actions. |
| **2s Hold-to-Select Protection** | `01 // Interactive Project Deck` stays `select-none` against accidental taps/scrolls while keeping interactive controls clickable; holding text for `2000ms` unlocks `select-text` with a `"Hold to unlock text..."` micro-cue and one-tap re-lock badge. |

### Mobile-First Experience (`< lg`)

| Feature | Implementation Details |
| :--- | :--- |
| **Top Panel & Inline Morphing Search** | Fixed frosted top bar (`env(safe-area-inset-top)`) with borderless `[Menu ☰]`, live scroll-progress torch hairline, and symmetrical 2-button `[Search \| Theme]` capsule. Tapping Search morphs the bar inline (`layoutId` icon glide to left edge) with an attached ribbon showing `localStorage`-persisted Recent Searches (`Clear all`), Quick Keywords, live cross-site matches (`searchIndex.ts`), and real-time foreground section filtering on `/`. |
| **Swipeable Frosted Left Drawer** | Full-height `.no-scrollbar` drawer supporting swipe-left-to-close (`drag="x"`), centered `4/4.2` portrait, tap-to-reveal availability tile, 3D GitHub/LinkedIn/Resume buttons (with active torch indicator on `/resume`), `00`–`06` section jumps, and `Projects` quick links. |
| **7-Section Floating Bottom Dock** | Thick frosted-glass dock (`Home`, `Projects`, `Lab`, `Stack`, `Work`, `Education`, `Email`) floating over a feathered `112px` blur/gradient vignette. Uses a single GPU-translated liquid droplet (`translateX`), static icon/label layout, click-locked scroll-spy (unlocked on manual `wheel`/`touchmove`), and a GPU-composited water-blue glass wash (`.glass-blue-flash`) that fires once scrolling stops — both on `/` and after cross-page jumps from `/work/*` or `/resume`. |
| **Curved Chrome-Style Browser Tabs** | Flush browser-tab windows on the Mobile Hero (`WHO AM I \| WHAT I BUILD \| WHERE I AIM`) and Project Deck (`01 · TatvaX \| 02 · SCAI`) featuring single persistent GPU-gliding active tabs, `12×12` outward concave SVG fillets (`BrowserTabFillets`), dynamically curved inactive outer body corners, directional cross-slide content, opaque overview bodies, and slightly translucent blurred lower proof & metrics/CTA cards. |
| **3D Card-Flip AI Lab & Domain Switcher** | Fixed-height `h-[282px]` 3D card-flip tiles (`rotateY(180deg)`, `.perspective-1200`, `.preserve-3d`, `.backface-hidden`) in `02 // AI Lab` and a packed 4-slot GPU-gliding segmented filter (`All \| AI \| Stack \| Data`) in `03 // Stack Console`. |
| **Physical Fan-Stacked Card Deck** | Placed directly above `01 · The Challenge` on `/work/[slug]` (`InteractiveArchitecture.tsx`). Built on imperative Framer Motion `MotionValue`s with `h-[282px]` opaque paper-stock cards, `50% 85%` bottom-pivot wrist tilt while dragging, live breathing parallax on underlying cards, free any-angle diagonal swiping, continuous elliptical top→bottom (`send-to-back`) and bottom→top (`pull-to-front`) loops, zero-re-render DOM-ref `scaleX` Instagram-story progress bars, and press-and-hold timer pause/resume. |
| **Mobile GPU & Adaptive Performance** | Pre-paint device-tier detection (`layout.tsx`) + live scroll-FPS probe (`StudioProvider.tsx`) automatically enable `perf-lite` mode on budget/struggling phones (swapping real-time `backdrop-filter` for GPU-free frosted gradients while keeping flagship phones in full glass mode). Sitewide wins include code-split lazy `cmdk` (`CommandPaletteModal.tsx`), zero-JS `GlassOrbsBackdrop` Server Component, memoized context, `contain: layout style` card isolation, `blur(6px)` nested trays, zero-re-render `rAF` DOM-ref scroll & story bars, and viewport-gated observers/timers. |

### Desktop Bento-Deck (`lg+`)

| Feature | Implementation Details |
| :--- | :--- |
| **Asymmetric Split-Rail Workspace** | Viewport-locked `330px` `IdentityRail` (`overflow-x: clip`, `16px × 16px` etched dot-grid) paired with a sticky scroll-spy micro-index bar (`top-8`, `Cmd+K` palette, animated slash Particles toggle & rotating Theme switch) and `7+5` asymmetric bento rows (`Lab + Stack`, `Experience + Education`). |
| **Signal-Flow Pipeline Simulator** | Interactive `<input type="range">` scrubber, `Live Flow` / `Paused` auto-play, 2×2 architecture stage matrix, and mouse-only hover pause inside `InteractiveArchitecture.tsx`. |

---

## Project Structure

```text
Portfolio/
├── next.config.ts                            # Static config + hardened HTTP security headers
├── package.json                              # Scripts & dependencies
├── postcss.config.mjs                        # Tailwind CSS v4 PostCSS plugin
├── tsconfig.json                             # Strict TypeScript compiler config
├── public/                                   # Static binary assets (portrait & downloadable PDF)
└── src/
    ├── app/
    │   ├── globals.css                       # Theme tokens, glass slabs, water-blue flash, 3D buttons, 3D flip & print styles
    │   ├── icon.svg                          # Custom vector favicon monogram
    │   ├── layout.tsx                        # Google Fonts stylesheets, StudioProvider, ambient layers & mobile dock spacing
    │   ├── not-found.tsx                     # Custom themed 404 page
    │   ├── opengraph-image.tsx               # Dynamic Edge OpenGraph preview card
    │   ├── page.tsx                          # Main split-rail entry page
    │   ├── robots.ts                         # Crawler directives
    │   ├── sitemap.ts                        # XML sitemap generator
    │   ├── resume/
    │   │   ├── layout.tsx                    # Resume route metadata
    │   │   └── page.tsx                      # Widescreen resume view
    │   └── work/[slug]/
    │       └── page.tsx                      # SSG case-study pages (mobile deck top + desktop 12-col body)
    ├── components/
    │   ├── background/
    │   │   ├── GlassOrbsBackdrop.tsx         # Zero-JS Server Component chrome orbs & rotating torus rings
    │   │   └── ParticleCloudSculpture.tsx    # Desktop-only (lg+) toggleable 3D HTML5 Canvas particle field
    │   ├── case-study/
    │   │   └── InteractiveArchitecture.tsx   # Mobile physical card deck + desktop Live Signal-Flow pipeline slider
    │   ├── navigation/
    │   │   ├── CommandPaletteModal.tsx       # Lazy-loaded desktop Cmd+K palette (excluded from mobile bundle)
    │   │   ├── MobileQuickBar.tsx            # Mobile top bar, inline morphing search, swipe drawer & 7-slot floating dock
    │   │   ├── StudioProvider.tsx            # Memoized context, radial theme, scroll-FPS probe & lazy Cmd+K trigger
    │   │   └── SubpageControls.tsx           # Desktop (lg+) top-right controls for subpages
    │   ├── resume/
    │   │   └── SkillLogoGrid.tsx             # Categorized SVG/icon logo grid with edge-safe tap & hover tooltips
    │   ├── studio/
    │   │   ├── IdentityRail.tsx              # Desktop sticky left frosted-glass identity panel
    │   │   └── StudioWorkspace.tsx           # Bento-deck, curved mobile browser tabs, 3D-flip Lab tiles & foreground search filter
    │   └── ui/
    │       ├── BrandIcons.tsx                # Inline brand mark SVGs
    │       └── LiquidGlassCard.tsx           # Frosted glass slab wrapper with mouse-only cursor sheen
    ├── data/
    │   ├── profile.ts                        # Centralized typed profile, projects, architecture & lab schema
    │   └── searchIndex.ts                    # Full-site universal keyword search index & matcher
    └── lib/
        └── utils.ts                          # Tailwind class merge helper (cn)
```

---

## Security & Privacy Hardening

Configured in `next.config.ts` and `src/app/robots.ts` for production deployment on Vercel:

| Control | Setting | Purpose |
| :--- | :--- | :--- |
| `poweredByHeader` | `false` | Removes `X-Powered-By: Next.js` fingerprinting header |
| `X-Frame-Options` | `DENY` | Prevents clickjacking via iframe embedding |
| `X-Content-Type-Options` | `nosniff` | Blocks MIME-type sniffing |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Restricts cross-origin referrer leakage |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=(), interest-cohort=()` | Disables unused browser hardware/tracking APIs |
| `Strict-Transport-Security` | `max-age=63072000; includeSubDomains; preload` | Enforces HTTPS transport security |
| `X-Robots-Tag` (PDF) | `noindex, nofollow, noarchive` | Prevents search engines from indexing downloadable PDF files |
| Attack Surface | Zero API routes / Zero DB / Zero `dangerouslySetInnerHTML` | Eliminates server-side & DOM injection vectors |

---

## Local Development

### Prerequisites
- **Node.js** `>= 20.x`
- **npm** `>= 10.x`

### Setup & Commands

```bash
# 1. Clone the repository
git clone https://github.com/pingakshgaur/Portfolio.git
cd Portfolio

# 2. Install dependencies
npm install

# 3. Start the Turbopack development server (http://localhost:3000)
npm run dev
```

### Available Scripts

| Command | Action |
| :--- | :--- |
| `npm run dev` | Starts Next.js development server with Turbopack |
| `npm run typecheck` | Runs TypeScript strict check (`tsc --noEmit`) |
| `npm run lint` | Runs Next.js ESLint checks |
| `npm run build` | Compiles optimized production bundle & static SSG routes |
| `npm run start` | Serves the production build locally |

---

## Deployment

Designed for zero-config deployment on **Vercel**:
1. Import the GitHub repository into Vercel.
2. Framework preset is auto-detected as **Next.js** (`npm run build`).
3. No environment variables are required.

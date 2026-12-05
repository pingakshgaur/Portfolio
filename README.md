<div align="center">
  <img src="./src/app/icon.svg" width="56" height="56" alt="Portfolio Monogram" />
  <h1>Portfolio — Interactive Frosted-Glass Web Application</h1>
  <p>
    A statically generated <strong>Next.js 15 + React 19 + Tailwind CSS v4</strong> web application built around a thick frosted-glass design system, GPU-accelerated ambient motion layers, dual-theme CSS tokens, and interactive architecture visualizers.
  </p>

  <p>
    <img src="https://img.shields.io/badge/Next.js-15.5-000000?style=flat-square&logo=next.js&logoColor=white" alt="Next.js 15" />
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

The application is structured as a zero-backend, 100% statically prerendered Next.js App Router site. A global client context (`StudioProvider`) coordinates theme state, particle rendering, and the keyboard command palette (`Ctrl/Cmd + K`), while two fixed ambient visual layers sit behind frosted glass UI surfaces.

```mermaid
flowchart TD
    Root["src/app/layout.tsx<br/>(Fonts: Syne · DM Sans · IBM Plex Mono)"] --> Provider["StudioProvider<br/>(Theme · Particles · Cmd+K Palette)"]

    Provider --> BG1["GlassOrbsBackdrop<br/>(CSS 3D Chrome Orbs & Rotating Torus Rings)"]
    Provider --> BG2["ParticleCloudSculpture<br/>(HTML5 Canvas 3D Particle Field)"]
    Provider --> Routes["App Router Pages (z-10)"]

    Routes --> Home["/ (Split-Rail Layout)<br/>IdentityRail + StudioWorkspace"]
    Routes --> Resume["/resume<br/>Widescreen Layout + SkillLogoGrid"]
    Routes --> CaseStudy["/work/[slug] (SSG)<br/>InteractiveArchitecture Pipeline Slider"]
    Routes --> Meta["Static Metadata Routes<br/>opengraph-image · sitemap.xml · robots.txt · 404"]

    Home --> Mobile["MobileQuickBar<br/>(Responsive Quick Nav)"]
    Resume --> SubCtrl["SubpageControls<br/>(Theme & Particle Controls)"]
    CaseStudy --> SubCtrl
```

---

## Tech Stack

| Layer | Technology | Role |
| :--- | :--- | :--- |
| **Framework** | Next.js `15.5` (App Router + Turbopack) | Static site generation (`SSG`), metadata API, routing |
| **UI Runtime** | React `19.1` + TypeScript `5.8` | Strictly typed client/server component architecture |
| **Styling** | Tailwind CSS `v4.1` (`@tailwindcss/postcss`) | Utility styling, `@layer components` glass primitives, CSS tokens |
| **Animation** | Framer Motion `12.6` + CSS Keyframes | Spring transitions, AnimatePresence swaps, GPU orbital drift |
| **Command Palette** | `cmdk` `1.1` | Keyboard-accessible quick navigation (`Cmd/Ctrl + K`) |
| **Icons** | `lucide-react` + Custom Inline SVGs | Crisp monochrome UI iconography & brand marks |
| **Typography** | `next/font/google` (`Syne`, `DM Sans`, `IBM Plex Mono`) | Self-hosted zero-CLS display, body, and monospace fonts |
| **Utilities** | `clsx` + `tailwind-merge` | Conditional class merging (`src/lib/utils.ts`) |

---

## Routes & Static Generation Map

All routes are prerendered at build time (`next build`) with zero server-side runtime dependencies.

| Route | Mode | Description |
| :--- | :---: | :--- |
| `/` | `○ Static` | Asymmetric split-rail workspace (`330px` sticky left rail + scrollable right deck) |
| `/resume` | `○ Static` | Widescreen structured resume view with SVG skill logo grid & PDF download |
| `/work/[slug]` | `● SSG` | Statically generated project case studies (`generateStaticParams`) with interactive pipeline simulator |
| `/opengraph-image` | `○ Static` | Dynamic OpenGraph social preview card generated via Next.js ImageResponse |
| `/robots.txt` | `○ Static` | Search engine crawl rules (indexes site, disallows direct PDF indexing) |
| `/sitemap.xml` | `○ Static` | Auto-generated XML sitemap for all static and SSG routes |
| `/_not-found` | `○ Static` | Custom themed 404 fallback page |

---

## Core UI & Engineering Features

| Feature | Implementation Details |
| :--- | :--- |
| **Thick Frosted Glass System** | `.liquid-glass` & `.liquid-glass-bright` in `@layer components` using `backdrop-filter: blur(26px–38px) saturate(135%–145%)`, multi-edge inset thickness bevels, subtle border glow, and `::before`/`::after` specular rim glints. |
| **Dual Theme Engine** | Full Dark & Light mode via CSS custom properties on `:root` and `html.light-theme`, persisted in `localStorage`, with theme-synced accent colors (`#38bdf8` dark / `#0284c7` light) and 3D button shadows. |
| **Ambient Depth Layers** | `GlassOrbsBackdrop` renders 4 GPU-composited (`will-change: transform`) drifting metallic spheres & 360° rotating torus rings. `ParticleCloudSculpture` runs a soft-masked 3D canvas particle cloud that automatically pauses when toggled off or when the browser tab is hidden. |
| **Sticky Split-Rail Architecture** | `body` uses `overflow-x: clip` (avoiding `overflow-x: hidden` sticky breakage) so `IdentityRail` remains viewport-locked (`lg:sticky lg:top-8 lg:h-[calc(100vh-4rem)]`) with a `10%` opacity `16px × 16px` etched dot-grid overlay. |
| **Interactive Project Switcher** | Pure-CSS `translateX` thumb glide (`0.48s cubic-bezier(0.34, 1.35, 0.64, 1)`) over a frosted semi-transparent recessed groove (`.project-switch-track`) with animated light-sheen sweep. |
| **Signal-Flow Pipeline Simulator** | Interactive `<input type="range">` scrubber + auto-play (`Live Flow` / `Paused`) and hover-to-inspect stage visualization inside `InteractiveArchitecture.tsx`. |
| **Tactile Solid Inner Cards** | High-contrast 100% opaque inner tiles (`--lab-tile-bg`) with recessed bottom ridges, flip-to-inspect details, and `.btn-3d-raised` press physics for readability over frosted glass. |
| **Keyboard & Mobile Navigation** | Global `Cmd/Ctrl + K` command palette (`cmdk`), `MobileQuickBar` for small viewports, and `SubpageControls` for consistent theme/particle toggling across subpages. |

---

## Project Structure

```text
Portfolio/
├── next.config.ts                      # Static config + hardened HTTP security headers
├── package.json                        # Scripts & dependencies
├── postcss.config.mjs                  # Tailwind CSS v4 PostCSS plugin
├── tsconfig.json                       # Strict TypeScript compiler config
├── public/                             # Static binary assets (portrait & downloadable PDF)
└── src/
    ├── app/
    │   ├── globals.css                 # Theme tokens, glass slabs, 3D buttons, orb keyframes
    │   ├── icon.svg                    # Custom vector favicon monogram
    │   ├── layout.tsx                  # Font loaders, StudioProvider & ambient backdrops
    │   ├── not-found.tsx               # Custom 404 page
    │   ├── opengraph-image.tsx         # Generated OpenGraph preview card
    │   ├── page.tsx                    # Main split-rail entry page
    │   ├── robots.ts                   # Crawler directives
    │   ├── sitemap.ts                  # XML sitemap generator
    │   ├── resume/
    │   │   ├── layout.tsx              # Resume route metadata
    │   │   └── page.tsx                # Widescreen resume view
    │   └── work/[slug]/
    │       └── page.tsx                # SSG case-study pages
    ├── components/
    │   ├── background/
    │   │   ├── GlassOrbsBackdrop.tsx   # Drifting metallic spheres & rotating torus rings
    │   │   └── ParticleCloudSculpture.tsx # Toggleable 3D HTML5 Canvas particle field
    │   ├── case-study/
    │   │   └── InteractiveArchitecture.tsx # Live Signal-Flow pipeline slider
    │   ├── navigation/
    │   │   ├── MobileQuickBar.tsx      # Mobile bottom/quick navigation bar
    │   │   ├── StudioProvider.tsx      # Theme, particle state & Cmd+K palette provider
    │   │   └── SubpageControls.tsx     # Floating theme/particle controls for subpages
    │   ├── resume/
    │   │   └── SkillLogoGrid.tsx       # Categorized SVG/icon logo grid with tooltips
    │   ├── studio/
    │   │   ├── IdentityRail.tsx        # Sticky left frosted-glass identity panel
    │   │   └── StudioWorkspace.tsx     # Main modular deck (manifesto, projects, lab, stack)
    │   └── ui/
    │       ├── BrandIcons.tsx          # Inline brand mark SVGs
    │       └── LiquidGlassCard.tsx     # Reusable frosted glass slab wrapper
    ├── data/
    │   └── profile.ts                  # Centralized typed content & project schema
    └── lib/
        └── utils.ts                    # Tailwind class merge helper (cn)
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

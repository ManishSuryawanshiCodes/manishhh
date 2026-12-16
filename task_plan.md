# Task Plan — Manish Portfolio ("EMBEDDING SPACE")

> **Workspace:** `E:\Projects\manish-portfolio-v2`  
> **Branch:** `feat/embedding-space`

## Goal

Build the `"EMBEDDING SPACE"` portfolio with a continuous GPU point-cloud field, `#0B0B0C` / `#141416` / `#EDEAE3` / `#FF5B2E` dark-only design tokens, self-hosted `@fontsource` typography, Lenis + GSAP `ScrollTrigger` cluster transitions, and dedicated `/work/:slug` case-study routes.

## Next Step

Fill in any confirmed public GitHub/Live URLs and resolve remaining date/stack notes in `docs/CONTENT-AUDIT.md` whenever ready.

## Current Phase

Final Critique, Motion, Accessibility, Playwright E2E, and Lighthouse Mobile Audit Complete (`100 / 100 / 100 / 100`)

---

## Verifiable Implementation Slices

### Slice 0 & 1: Design Tokens, Fonts & Lenis/GSAP Setup (`28bd738`)
- [x] Install `@fontsource/geist`, `@fontsource/instrument-serif`, `@fontsource/geist-mono`, `lenis`, `gsap`, `react-router-dom`
- [x] Configure `#0B0B0C` canvas, `#141416` surface, `#EDEAE3` bone, `#8A8A85` muted, `#FF5B2E` ember tokens & `--ease-editorial` in `src/index.css`
- [x] Wire `useLenisScroll` (`Lenis` + `GSAP ScrollTrigger`) respecting `prefers-reduced-motion`
- **Status:** complete

### Slice 2 & 3: Persistent R3F `EmbeddingCanvas` & Hero Point-Cloud Shader (`28bd738`)
- [x] Lazy-mount `EmbeddingCanvas` after first paint (`requestIdleCallback`), `dpr={[1, 1.5]}`, `WebGLErrorBoundary`, static gradient poster fallback
- [x] Implement `EmbeddingField` custom `ShaderMaterial` (`45k` desktop / `8k` mobile points, noise-to-manifold assembly, cursor repulsion + ember proximity glow, `uScrollProgress`, `reducedMotion` `frameloop="demand"`)
- **Status:** complete

### Slice A: Data Truth Reconciliation & Visual Mock-Up Palette (`03ed649`)
- [x] Reconcile `src/data/*` against `docs/CONTENT-AUDIT.md`: remove every `"#"` link, keep verified `coffee-house` & `BookZone` repos, mark unverified repos `Private / NDA`
- [x] Humanize copy across projects, experience, and skills; restyle `ProjectVisualHeader` mock-ups in `#0B0B0C` / `#141416` / `#EDEAE3` / `#FF5B2E`
- **Status:** complete

### Slice B: Selected Work with Pinned Cluster Transitions (`9b98ca6`)
- [x] Add `SelectedWorkSection` with GSAP `ScrollTrigger` pinned desktop cluster transitions (`activeCluster` + `clusterFocus` camera steering) and unpinned mobile stack
- **Status:** complete

### Slice C: Numbers, Experience, Stack, Contact & Motion Primitives (`a71bd84`)
- [x] Build `Reveal`, `MagneticCTA`, `CountUpMetric` in `MotionPrimitives.tsx`
- [x] Build `NumbersSection`, `ExperienceSection`, `StackSection`, `ContactSection` (Formspree `xeevvznl` + Pune IST + copy actions), and `Footer` (tiny retired-robot text nod)
- **Status:** complete

### Slice D: `/work/:slug` Case-Study Pages, Solid Navbar & Fixed `⌘K` Palette (`ebd58db`)
- [x] Build `HomePage`, `CaseStudyPage` (`/work/:slug` with promoted mini UI mock-up hero, Problem, Architecture, Key Decisions, Outcomes, Next Case Study)
- [x] Fix duplicated `⌘ ⌘K` glyph bug in solid non-glass `Navbar`; wire route-aware `CommandPalette` and `BrowserRouter`
- [x] Remove retired `StudioBot`, `HeroRobotStage`, `useTheme`, `CaseStudyDrawer`, `ProjectsSection`, `SkillsSection`
- **Status:** complete

### Slice E: Final Critique, Accessibility, Playwright E2E & Lighthouse Mobile Audit
- [x] Accessibility fixes: `aria-hidden="true"` + `tabindex="-1"` on `<canvas>`, Command Palette `Tab`/`Shift+Tab` focus trap, Navbar `Escape` focus return & visible-label alignment, `#FF8C6B` badge text contrast, semantic `<dl>/<dd>` markup
- [x] Performance optimization: decoupled `three-vendor` from initial entry chunk, zero-`framer-motion` native `IntersectionObserver` + passive `rAF` scroll hairline (`index` main chunk `18.15 kB` gzip), lazy-loaded `gsap`/`lenis`/routes/below-fold sections, Latin-only `@fontsource` subsets (`7.27 kB` CSS gzip), `<link rel="preload" as="font">` hero font preloading, `public/robots.txt`
- [x] `pnpm exec tsc --noEmit -p tsconfig.app.json` (0 errors)
- [x] `pnpm run lint` (`oxlint`: 0 warnings, 0 errors across 28 files)
- [x] `pnpm run build` (`tsc -b && vite build`: exit 0)
- [x] `pnpm run test:e2e` (5/5 Playwright E2E + Axe WCAG 2.1 AA checks passed)
- [x] Lighthouse Mobile Audit (`vite preview` `127.0.0.1:4173`): Performance `100`, Accessibility `100`, Best Practices `100`, SEO `100`, FCP `0.8s`, LCP `0.8s`, TBT `70ms`, CLS `0.001`
- [x] WebGL FPS verification: Desktop `1440x900` `60 FPS` (`45,000` points, `1` draw call); Mobile `412x823` `0` TBT static poster on load, `60 FPS` (`8,000` points, `1` draw call) on interaction
- **Status:** complete

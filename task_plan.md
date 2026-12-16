# Task Plan — Manish Portfolio ("EMBEDDING SPACE")

> **Workspace:** `E:\Projects\manish-portfolio-v2`  
> **Branch:** `feat/embedding-space`

## Goal

Build the `"EMBEDDING SPACE"` portfolio with a continuous GPU point-cloud field, `#0B0B0C` / `#141416` / `#EDEAE3` / `#FF5B2E` dark-only design tokens, self-hosted `@fontsource` typography, Lenis + GSAP `ScrollTrigger` cluster transitions, and dedicated `/work/:slug` case-study routes.

## Next Step

Run a live browser session (Lighthouse mobile `>= 90` + FPS check) and fill in confirmed public GitHub/Live URLs once Manish reviews `docs/CONTENT-AUDIT.md`.

## Current Phase

Slices 1–3 & Remaining Implementation Slices (Complete — Ready for Live Browser QA & Content Sign-Off)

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

### Slice E: Final Build Verification & Live Browser / Lighthouse Gate
- [x] `pnpm exec tsc --noEmit -p tsconfig.app.json` (0 errors)
- [x] `pnpm run lint` (`oxlint`: 0 warnings, 0 errors across 25 files)
- [x] `pnpm run build` (`vite build`: exit 0)
- [ ] Live browser FPS & Lighthouse mobile (`>= 90`) run *(deferred: browser subagent was canceled mid-run; run in browser / DevTools next)*
- **Status:** in_progress

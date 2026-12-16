# Task Plan — Manish Portfolio ("EMBEDDING SPACE")

> **Workspace:** `E:\Projects\manish-portfolio-v2`  
> **Gate:** Do NOT begin Slice 1 UI/3D implementation until Manish confirms open items in `docs/CONTENT-AUDIT.md` and approves `docs/PORTFOLIO-SPEC.md`.

## Goal

Rebuild the portfolio around the `"EMBEDDING SPACE"` continuous GPU point-cloud architecture, editorial dark-only token system (`#0B0B0C` / `#141416` / `#EDEAE3` / `#FF5B2E`), mini UI mock-up case study heroes, and `/work/:slug` case-study routes with Lighthouse Mobile `>= 90` and verified factual data.

## Next Step

Await Manish's answers to `docs/CONTENT-AUDIT.md` (repo/live URLs, `ferrum studio`/`Soularc` date reconciliation, `April` stack, and risky-claim phrasing) and sign-off on the 5-point concept grill before starting Slice 0.

## Current Phase

Phase 0 — Spec, Content Audit & Concept Grill (Complete — Awaiting Sign-Off)

---

## Verifiable Implementation Slices

### Slice 0: Dependencies, Fonts & Data Reconciliation
- **Scope:** Install `react-router-dom`, `lenis`, `gsap`, `@fontsource/geist`, `@fontsource/instrument-serif`, `@fontsource/geist-mono`. Reconcile `src/data/*` (`personal.ts`, `experience.ts`, `projects.ts`, `skills.ts`) with Manish's confirmed facts, repo URLs, and `Private / NDA` flags; remove every dead `"#"`.
- **Check:** `pnpm exec tsc --noEmit -p tsconfig.app.json` passes; unit check/script confirms zero `"#"` URLs in `projects.ts`.
- **Status:** pending

### Slice 1: Design Tokens, Typography & Dark-Only Shell
- **Scope:** Replace `index.html` and `src/index.css` with `#0B0B0C` canvas, `#141416` surface, `#EDEAE3` bone text, `#8A8A85` muted, `#FF5B2E` ember single accent; import self-hosted `@fontsource` faces; define single easing token `--ease-editorial` and duration tokens; wire solid non-glass `Navbar` (fixing duplicated `⌘ ⌘K` glyph bug) and `Footer` (with tiny retired-robot easter egg).
- **Check:** `pnpm exec tsc --noEmit` + `pnpm run build` pass; inspect computed font families and zero contrast failures (`>= 4.5:1`) in headless browser.
- **Status:** pending

### Slice 2: Lazy-Mounted GPU Point-Cloud Scene (`EmbeddingField`)
- **Scope:** Retire `StudioBot` / `HeroRobotStage` and implement `src/components/canvas/EmbeddingCanvas.tsx` + `EmbeddingField.tsx` (custom GLSL `ShaderMaterial`, ~48k desktop / ~8k mobile points, noise-to-manifold assembly, cursor soft repulsion + `#FF5B2E` ember glow, `dpr={[1, 1.5]}`, `WebGLErrorBoundary`, static CSS poster fallback, `prefers-reduced-motion` static frame). Mount asynchronously after first paint.
- **Check:** `pnpm run build` confirms Three.js isolated in async chunk; live browser check confirms zero GLSL/console errors and `<= 2` WebGL draw calls on Hero.
- **Status:** pending

### Slice 3: Editorial Home Sections & Mini UI Mock-Up Previews
- **Scope:** Build asymmetric home sections (`Hero`, `Selected Work`, `Numbers` with count-up KPIs, `Experience`, `Stack`, `Contact` with Formspree `xeevvznl` + Resume PDF download). Promote `ProjectVisualHeader` mini UI mock-ups (`BOT#14`, `ISBN-13`, `AES-256`, `QR` pass, `RAG`, `WebSocket`) into asymmetric project feature rows linking to `/work/:slug`.
- **Check:** `pnpm exec tsc --noEmit` + `pnpm run lint` + `pnpm run build` pass; `1440×900` and `390×844` render with `scrollWidth <= innerWidth`.
- **Status:** pending

### Slice 4: Lenis + GSAP ScrollTrigger Cluster Transitions
- **Scope:** Wire `lenis` smooth scroll + `gsap` ScrollTrigger driving shared `scrollState` (`progress` + `activeCluster`) for smooth camera drift across the 6 project clusters in `EmbeddingField` (disabled cleanly under `prefers-reduced-motion`).
- **Check:** Live scroll audit across desktop (`1440×900`) and mobile (`390×844`) verifies smooth 60fps pacing, zero scroll trapping, and clean cleanup on route navigation.
- **Status:** pending

### Slice 5: `/work/:slug` Case-Study Pages & Command Palette Routing
- **Scope:** Add `react-router-dom` routes (`/` and `/work/:slug` + `404`), build `CaseStudyPage.tsx` featuring the promoted mini UI mock-up hero, `Problem`, `Architecture`, `Key Decisions`, `Metrics`, `Stack`, `Links`, and `Next Case Study` nav; update `Ctrl/Cmd+K` Command Palette to navigate routes cleanly.
- **Check:** Keyboard audit (`Tab`, `Enter`, `Esc`) across Navbar, Command Palette, and `/work/:slug`; `pnpm run build` + `vercel.json` SPA rewrites verified.
- **Status:** pending

### Slice 6: Final Performance, Accessibility & Lighthouse Gate
- **Scope:** Run production build (`vite preview`), Lighthouse mobile audit (`>= 90`, LCP `< 2.5s`), axe/WCAG AA contrast check, `prefers-reduced-motion` toggle test, and final `E:\Antigravity-Hub\Memory\PROJECT-MEMORY-LEDGER.md` update.
- **Check:** `pnpm exec tsc --noEmit`, `pnpm run lint`, `pnpm run build`, and Lighthouse report documented in `progress.md`.
- **Status:** pending

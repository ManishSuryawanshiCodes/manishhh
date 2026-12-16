# PORTFOLIO-SPEC — "EMBEDDING SPACE"

> **Target Workspace:** `E:\Projects\manish-portfolio-v2` (consolidating `d:\PROJECT\manish` + `v2` mini-UI previews)  
> **Owner:** Manish Pradeep Suryawanshi — Full-Stack & GenAI Engineer (Pune, IN)  
> **Status:** Spec Only — Pending Content Audit Confirmation Before Implementation

---

## 1. Core Concept: "Embedding Space"

The 3D layer is not decorative mascot chrome—it represents how a Generative AI engineer thinks: **high-dimensional vector space**. Instead of a robot avatar (`RobotExpressive.glb` or `StudioBot`), the entire site sits over **one continuous, restrained WebGL point-cloud scene** representing semantic manifolds and project clusters.

- **3D Restraint Rule:** WebGL is used in **2 places only**:
  1. **Hero Latent Field:** A GPU point cloud assembling from simplex/curl noise into a loose toroidal/manifold cluster on load, reacting to pointer position with soft radial repulsion and an ember proximity glow (`#FF5B2E`).
  2. **Project Cluster Transitions:** 6 labeled 3D vector clusters arranged along a depth spline. Scrolling through Selected Work drifts the camera from cluster to cluster while the corresponding DOM section pins/focuses.
- **Footer Easter Egg (Optional, Zero 3D Overhead):** A tiny DOM/SVG or clickable text micro-easter egg referencing the retired robot (`"Bot retired to /dev/null"`), adding personality without extra WebGL draw calls.
- **Zero Decorative 3D Elsewhere:** Numbers, Experience, Stack, Contact, and `/work/:slug` case-study bodies rely purely on editorial typography, asymmetric layout, and crisp HTML/SVG mini UI mock-ups.

---

## 2. Information Architecture (IA)

### Routes
1. **`/` — Single-Page Editorial Home**
   - **Hero:** Oversized `Geist` headline with `Instrument Serif` italic accent words, crisp positioning statement, primary magnetic CTA (`Explore Work`), secondary `Resume PDF` download, and the lazy-mounted GPU point-cloud field behind negative space.
   - **Selected Work (Asymmetric Editorial Index):** Flagship showcase (NOT an equal-height 3×2 card grid). Each flagship leads with its **custom mini UI mock-up** (`BOT#14` ticket, `ISBN-13` barcode, `AES-256` vault, `QR` pass, `RAG` citation flow, `WebSocket` stream), 1 concise verified impact line, stack metadata, and a direct route link to `/work/:slug` (plus external GitHub/Live link where verified). Below flagships: compact archive table for secondary builds (`Pathfinder`, `Cyber Guard Pro`, `OLYMPUS-AEGEAN Café`).
   - **Numbers (KPI Strip):** Asymmetric 4-metric architectural band (`count-up` animated once on enter, respecting `prefers-reduced-motion`). Only audited, defensible metrics appear here.
   - **Experience:** Chronological editorial rows (`ferrum studio`, `Soularc`, `Batuz India`) + compact Academic & Honors block (`DES Pune University MCA`, `The New College BCS — 9.0 CGPA`, `Avishkar`, `Promptopia AI`).
   - **Stack:** Clean 5-group technical taxonomy in `Geist Mono` + `Geist` without percentage bars or bloated card descriptions.
   - **Contact:** Split layout with Pune IST live time, one-click email/phone copy, GitHub/LinkedIn, and Formspree (`xeevvznl`) form.
2. **`/work/:slug` — Dedicated Case Study Pages**
   - Full deep dive per project:
     - Hero: Promoted full-scale interactive **mini UI mock-up** + title + verified badge (`Public Repo`, `Live`, or `Private / NDA`).
     - Structured sections: `Problem`, `Architecture`, `Key Engineering Decisions`, `Verified Metrics`, `Stack`, `Links`.
     - Bottom navigation (`Next Case Study →` / `← Back to Work`).
3. **Global Utilities**
   - **Top Navigation Bar:** Solid dark obsidian bar (`#0B0B0C` / `#141416`, `1px` bottom rule `rgba(237,234,227,0.08)` — **no glassmorphism**, **no blue pill buttons**). Contains wordmark (`Manish.`), route/section links, `Resume PDF`, and Command Palette trigger (`Ctrl/Cmd+K`).
   - **Command Palette (`Ctrl/Cmd+K`):** Fixes the duplicated `⌘ ⌘K` glyph bug (render either a single `⌘K` `<kbd>` badge on macOS / `Ctrl K` on Windows/Linux, OR a single icon without duplicate glyph). Keyboard-trapped (`↑/↓/Enter/Esc`) to jump to sections, open `/work/:slug` case studies, copy contact info, or download resume.
   - **Dark-Only Theme:** Drops the light theme completely. Maintaining a single `#0B0B0C` obsidian palette guarantees deterministic ember luminance (`#FF5B2E`), avoids dual shader/CSS color branching, and cuts visual QA surface area in half.

---

## 3. Design Tokens

### Color System (Dark-First, Single Accent)
| Token | Hex / Value | Usage |
|---|---|---|
| `--bg-canvas` | `#0B0B0C` | Primary page canvas |
| `--bg-surface` | `#141416` | Elevated panels, case study cards, mini UI mock-up frames, command palette |
| `--bg-surface-2` | `#1B1B1F` | Hover surface, code/metric chips |
| `--border-hairline` | `rgba(237, 234, 227, 0.09)` | Structural 1px editorial rules |
| `--border-strong` | `rgba(237, 234, 227, 0.20)` | Active focus / hover rules |
| `--ink-primary` | `#EDEAE3` | Bone primary headings & body text (`~16.5:1` on `#0B0B0C`) |
| `--ink-muted` | `#8A8A85` | Secondary metadata, timestamps, labels (`~5.4:1` on `#0B0B0C`, WCAG AA pass) |
| `--accent-ember` | `#FF5B2E` | Single chromatic accent: primary CTA highlight, active cluster marker, shader cursor glow, focus rings |

**Explicitly Banned:** Second accent colors, violet/cyan gradients, gradient text fills, glassmorphism `backdrop-filter` navbars, and blue pill buttons.

### Typography (Self-Hosted via `@fontsource`)
- `@fontsource/geist` — UI, body (`16px` / `1.6`), and primary display headings (`clamp(2.75rem, 6.4vw, 5.75rem)`, tracking `-0.035em`, leading `0.96`).
- `@fontsource/instrument-serif` (italic only) — Selective editorial accent words inside oversized `Geist` headlines (e.g., `"Full-Stack & *GenAI* Systems"`).
- `@fontsource/geist-mono` — `tabular-nums` metrics, latency badges, timestamps, cluster labels, and stack chips.

---

## 4. Motion Rules

- **Single Easing Curve Token:** `--ease-editorial: cubic-bezier(0.22, 1, 0.36, 1)` (`[0.22, 1, 0.36, 1]` in Framer Motion).
- **Fixed Duration Scale:**
  - `--dur-micro: 150ms` (button press, hover border, magnetic pull return)
  - `--dur-ui: 320ms` (palette open/close, filter switch, route exit)
  - `--dur-reveal: 550ms` (scroll section reveal, KPI count-up)
- **Scroll Choreography:**
  - **Lenis** smooth scroll synced with **GSAP ScrollTrigger** (`ScrollTrigger.scrollerProxy` or native Lenis RAF tick).
  - Drives a single mutable `scrollState.progress` (`0 -> 1`) and `scrollState.activeCluster` read inside R3F `useFrame`—zero React state updates per scroll frame.
- **Motion Primitives:**
  - `Reveal`: `opacity: 0 -> 1`, `y: 18px -> 0` (once on viewport enter, GPU `transform`/`opacity` only).
  - `MagneticCTA`: subtle pointer offset (`max ±6px`) on desktop fine pointers only (`(pointer: fine)`).
  - `CountUpMetric`: animates integer/decimal targets once on enter; renders final value immediately under `prefers-reduced-motion: reduce`.
  - `PageTransition`: clean `180ms` opacity fade across `/` and `/work/:slug`.
- **Reduced Motion Contract:** Under `prefers-reduced-motion: reduce`, Lenis smooth-scroll disables (native instant scroll), GSAP ScrollTrigger pinning disables, `CountUpMetric` renders static final numbers, and the WebGL canvas renders a static assembled frame or falls back to the static ember-radial gradient poster.

---

## 5. 3D Scene List & Performance Budget

### Scene Architecture (1 Persistent Lazy-Mounted `<Canvas>`)
1. **`EmbeddingField` (Hero + Global Backdrop)**
   - Geometry: `BufferGeometry` with `aPosition` (target manifold), `aRandom` (initial noise scatter), `aSeed`, `aClusterId`.
   - Point Budget: **`48,000` points on desktop (`width >= 1024`)**, **`8,000` points on mobile/tablet (`width < 1024`)**.
   - Custom `ShaderMaterial`:
     - Vertex shader interpolates `mix(noisePos, manifoldPos, uAssemble)` on mount (`0 -> 1` over `1.2s`), applies gentle curl-like drift (`uTime`), and computes soft 3D radial repulsion away from `uPointerWorld`.
     - Fragment shader renders circular soft-alpha points (`length(gl_PointCoord - 0.5)`), coloring base bone `#EDEAE3` at low alpha (`0.22–0.55`) and blending `#FF5B2E` ember glow within pointer repulsion radius.
2. **`ProjectClusters` (Selected Work Transitions)**
   - 6 semantic sub-clusters embedded along a gentle Z/X camera path.
   - As GSAP ScrollTrigger enters Selected Work and pins/steps through each flagship project, camera position and look-at target smoothly damp toward the active project cluster, brightening that cluster's point density (`uActiveCluster`) while a single DOM-aligned or `<Html>`-free minimal HUD label reads the active vector coordinates (avoiding Drei `<Html>` DOM thrashing on scroll).

### Performance Budget & Fallbacks
- **Targets:** Lighthouse Mobile `>= 90`, LCP `< 2.5s`, steady `60fps` on mid-range laptop GPUs.
- **Lazy Mount After First Paint:** Main bundle renders Hero text, mini mock-ups, and static `#0B0B0C` poster immediately; `<EmbeddingCanvas />` mounts asynchronously via `requestIdleCallback` (with `200ms` timeout fallback) after first paint.
- **Renderer Caps:** `dpr={[1, 1.5]}`, `gl={{ antialias: false, powerPreference: 'high-performance', alpha: true }}` (point sprites don't need expensive MSAA).
- **Zero Postprocessing on Mobile:** No `EffectComposer` / Bloom pass on mobile (or anywhere—shader radial falloff gives clean ember glow in 1 draw call).
- **Degradation & Error Fallback:** `WebGLErrorBoundary` + `webglcontextlost` listener + low-power/reduced-motion check renders a lightweight static CSS `#0B0B0C` + subtle `#FF5B2E` radial gradient poster so content is 100% readable in every environment.

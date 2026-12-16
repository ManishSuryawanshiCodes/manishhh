# Design Tokens & Art Direction Specification

> **Project:** Manish Pradeep Suryawanshi — Studio-Grade 3D Developer Portfolio (`manish-portfolio-v2`)  
> **Classification:** Software / AI Engineering Portfolio (`site-kind: software`)  
> **Aesthetic Direction:** Obsidian Architectural Monolith + Precision Liquid Glass

---

## 1. Zero AI-Slop Policy (Hard Constraints)

To establish unmistakable engineering craft and differentiate from templated developer portfolios, the following patterns are explicitly banned:

- **Banned Visuals:** Purple/violet/cyan neon gradients, glowing radial CSS blobs, floating animated emoji badges, stock 3D character mascots (`RobotExpressive.glb`), tilt-on-hover 3D card gimmicks, and generic dashboard mockups.
- **Banned Copy:** Empty hype adjectives (`delve`, `harness`, `seamless`, `cutting-edge`, `elevate`, `unleash`, `robust`, `next-generation`, `game-changing`, `empower`, `tapestry`), vague metaphors, and invented metrics. Every metric on the page comes strictly from verified shipped work (`<800ms`, `<2%`, `40%`, `1,000+`, `68-item`, `12/12 Vitest`, `<50ms`, `9.0 CGPA`).
- **Banned Layout Habits:** Horizontal page overflow at any viewport (`320px` to `1920px`), hidden text on reduced motion, multiple competing WebGL canvases, or scroll-jacking.

---

## 2. Chromatic System & Accent Selection

### Surface & Ink Palette

| Token | Value | Role | Contrast vs `#070709` |
|---|---|---|---|
| `--bg-canvas` | `#070709` | Deep obsidian primary ground | — |
| `--bg-surface` | `#101014` | Matte carbon card / panel surface | — |
| `--bg-elevated` | `#16161C` | Elevated drawer, command bar, hover panel | — |
| `--bg-glass` | `rgba(16, 16, 20, 0.72)` | Liquid-glass nav, case study drawer, floating telemetry pill | — |
| `--border-hairline` | `rgba(255, 255, 255, 0.08)` | Architectural 1px structural rules & card borders | — |
| `--border-hover` | `rgba(255, 255, 255, 0.18)` | Active/focused panel border | — |
| `--ink-primary` | `#F4F4F0` | Warm bone primary headings & body text | `18.1:1` (AAA) |
| `--ink-secondary` | `#9A9AA6` | Technical descriptions, subheads, secondary copy | `6.8:1` (AA+) |
| `--ink-muted` | `#646470` | Timestamps, index numbers, structural labels | `3.3:1` (Large/Meta) |

### Single Disciplined Accent Evaluation

We evaluated two high-discipline accent candidates restricted to **<5% of viewport surface area**:

1. **Option A — Muted Titanium-Ice (`#9EC5E8`):**
   - *Character:* Cool aerospace optics; quiet contrast (`~10.4:1` on `#070709`).
   - *Trade-off:* Can drift toward generic "cold dark-mode SaaS blue" and lacks crisp telemetry separation on dense engineering grids.
2. **Option B — Kinetic Chartreuse (`#D4FF33`):**
   - *Character:* Precision instrument-grade signal (oscilloscope marker / hardware studio telemetry); contrast ratio `~16.9:1` against `#070709` with `#070709` dark ink on filled CTAs.
   - *Trade-off:* Demands strict restraint—if overused, it feels loud; when capped to primary CTAs, active status pips, focus rings, and subtle WebGL rim/node accents, it reads decisively engineered.

**Selected Accent:** **Option B — Kinetic Chartreuse (`#D4FF33`)**

| Accent Token | Value | Permitted Usage Only |
|---|---|---|
| `--accent-primary` | `#D4FF33` | Primary CTA button fill (`#070709` ink), active nav pip, live telemetry dot, focus outline, 3D rim/node highlight |
| `--accent-muted` | `rgba(212, 255, 51, 0.12)` | Subtle metric pill tint, active filter chip fill |
| `--accent-border` | `rgba(212, 255, 51, 0.35)` | Active filter border, selected architecture node outline |

---

## 3. Typography Scale & Pairings

Loaded via Google Fonts (`display=swap`) with system fallbacks:

1. **Display / Architectural Titles:** `Syne` (`600`, `700`, `800`)
   - Hero H1: `clamp(2.75rem, 5.8vw, 5.25rem)`, line-height `0.98`, letter-spacing `-0.035em`
   - Section H2: `clamp(1.85rem, 3.2vw, 3.0rem)`, line-height `1.06`, letter-spacing `-0.025em`
2. **Body / Product & Engineering Copy:** `Plus Jakarta Sans` (`400`, `500`, `600`)
   - Lead copy: `1.125rem` (`18px`), line-height `1.6`
   - Body copy: `1rem` (`16px`), line-height `1.6`
   - Card descriptions: `0.9375rem` (`15px`), line-height `1.55`
3. **Telemetry / Code / Latencies:** `JetBrains Mono` (`400`, `500`)
   - Telemetry pills, timestamps, metric values (`<800ms`, `12/12 Vitest`, `9.0 CGPA`): `0.75rem–0.8125rem` (`12px–13px`), `tabular-nums`, letter-spacing `0.04em`.

---

## 4. Micro-Textures & Liquid Glass Recipe

- **Film-Grain Overlay:** Lightweight inline SVG `<feTurbulence>` data-URI texture (`opacity: 0.03`, `mix-blend-mode: overlay`, `pointer-events: none`) layered at fixed `z-50` without GPU shader cost.
- **Architectural Dot-Matrix Ground:** CSS radial-gradient grid (`1px` dots at `24px × 24px` intervals in `rgba(255,255,255,0.035)`) anchoring the Capabilities and Case Studies bands.
- **Liquid Glass Utility (`.liquid-glass`):**
  ```css
  background: rgba(16, 16, 20, 0.72);
  backdrop-filter: blur(18px) saturate(140%);
  -webkit-backdrop-filter: blur(18px) saturate(140%);
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.06),
    0 20px 50px rgba(0, 0, 0, 0.55);
  ```
  *Usage discipline:* Applied strictly to floating navigation, the Case Study Detail Drawer, and the `⌘K` Command Palette—never stacked 3+ glass layers deep.

---

## 5. Motion, Spacing & Responsive Breakpoints

- **Grid & Container:** Max content width `1280px`, horizontal padding `clamp(1.25rem, 4vw, 3.5rem)` ensuring equal left/right edges at `390px`, `768px`, `1024px`, `1440px`.
- **Spacing Scale:** Section vertical rhythm `clamp(5rem, 9vw, 8.5rem)` so each section occupies clean architectural breathing room without empty vertical voids.
- **Radius Scale:** Sharp-architectural (`--radius-sm: 6px`, `--radius-md: 12px`, `--radius-lg: 16px`, `--radius-pill: 9999px`).
- **Interaction Physics:**
  - Card hover: `translateY(-2px)` + border transitions to `--border-hover` over `220ms cubic-bezier(0.22, 1, 0.36, 1)`.
  - Button press: `scale(0.98)` tactile feedback; minimum `44px` hit height across mobile and desktop.
  - Reduced motion (`prefers-reduced-motion: reduce`): freezes orbital 3D drift to a static composition, removes entrance offsets, and ensures zero hidden elements.

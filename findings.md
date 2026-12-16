# Findings & Discovery Log

## Requirements

- Target workspace: `E:\Projects\manish-portfolio-v2`
- Stack: React 19, TypeScript, Vite, Tailwind CSS v4, React Three Fiber 9, Drei, Framer Motion, Lucide React, Formspree (`xeevvznl`)
- Must reject AI-slop aesthetics (no purple/cyan neon gradients, no generic glassmorphism blobs, no `RobotExpressive.glb`)
- Must pause after creating plan files (`task_plan.md`, `design_tokens.md`, `content_manifest.md`) and scaffolding Vite + TS + Tailwind v4 project

## Research Findings

- **Runtime Environment:** Node `v22.14.0`, npm `10.9.2`, pnpm `12.10.1` verified on Windows.
- **Reference Portfolio (`d:\PROJECT\manish`):**
  - `src/data/personal.js` confirms identity, Formspree ID `xeevvznl` (via user brief), GitHub `ManishSuryawanshiCodes`, LinkedIn `manish-suryawanshi-1831mp`, email `manishsuryawanshi0918@gmail.com`, phone `+91-6362710856`.
  - `src/data/projects.js` lists 9 projects (`RAG AI MCA Assistant`, `Coffee House POS`, `BookZone POS & Inventory`, `April`, `DES Connect`, `Soularc Event Portal`, `Pathfinder Career Platform`, `Cyber Guard Pro`, `OLYMPUS-AEGEAN Café`).
  - `src/assets/Manish_Suryawanshi_Resume.pdf` confirms Batuz India (`Dec 2025 – Mar 2026`), Soularc (`Mar 2026 – Apr 2026`), MCA at DES Pune University (Expected 2027), BCS at The New College, Shivaji University (`9.0 CGPA`), Promptopia AI Finalist, State-Level Avishkar Research Convention Presenter, Placement Coordinator Nominee.
- **E-Drive Memory Ledger (`E:\Antigravity-Hub\Memory\PROJECT-MEMORY-LEDGER.md`):**
  - Detailed architecture of **Coffee House POS** (`E:\Coffee House`): multi-branch PINs (`1111`, `2222`, `9999`), Dexie.js IndexedDB v3 + optional Supabase sync, `BOT`/`KOT` station separation, 68-item menu across 12 categories, 5% GST (`2.5% CGST + 2.5% SGST`), 80mm thermal routing + WhatsApp receipt, Petpooja-parity reporting.
  - Detailed architecture of **BookZone POS** (`E:\BookZone`): React 19 + TS + Supabase (Auth/RLS/RPC) + Dexie.js + PWA, UUIDv7 outbox sync, double-entry stock ledger (`process_pos_checkout`, `receive_purchase_order_stock`), HID barcode scanner (`<45ms`), EAN/ISBN-13 + thermal label print, A4 Tax Invoice PDF via `jsPDF`, `12/12` Vitest tests passing, Cloudflare Pages deployment.

## Resources

- `E:\Antigravity-Hub\Memory\PROJECT-MEMORY-LEDGER.md`
- `d:\PROJECT\manish\src\data\personal.js`
- `d:\PROJECT\manish\src\data\projects.js`
- `d:\PROJECT\manish\src\data\skills.js`
- `d:\PROJECT\manish\src\assets\Manish_Suryawanshi_Resume.pdf`

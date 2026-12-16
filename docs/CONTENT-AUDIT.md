# CONTENT-AUDIT — Truth, Conflicts, Links & Recruiter Risk Review

> **Sources Audited:**
> 1. `d:\PROJECT\manish\src\data\personal.js`, `projects.js`, `skills.js`
> 2. `d:\PROJECT\manish\src\pages\JourneyPage.jsx`, `AboutPage.jsx`, `HomePage.jsx`, `ProjectsPage.jsx`, `ContactPage.jsx`
> 3. `d:\PROJECT\manish\src\components\About\About.jsx`, `Navbar\Navbar.jsx`
> 4. `d:\PROJECT\manish\src\assets\Manish_Suryawanshi_Resume.pdf`
> 5. `E:\Projects\manish-portfolio-v2\src\data\experience.ts`, `projects.ts`, `personal.ts`, `src\components\layout\Navbar.tsx`
> 6. `E:\Antigravity-Hub\Memory\PROJECT-MEMORY-LEDGER.md`

---

## 1. Data Conflicts Found Across Sources

| # | Field / Entity | Source A (Older `d:\PROJECT\manish` + Resume PDF) | Source B (`E:\Projects\manish-portfolio-v2` + Ledger) | Conflict & Action Needed |
|---|---|---|---|---|
| 1 | **`ferrum studio` & `PM Techno Hubb`** | **Absent** from `d:\PROJECT\manish\src\data\*`, `JourneyPage.jsx`, and `Manish_Suryawanshi_Resume.pdf` | Present in `v2/experience.ts` (`Founder & Senior Developer`, `Apr 2026 – Jul 2026`, `PM Techno Hubb` Pune STEM & IoT startup) and `v2/projects.ts` (`#06`) | Confirm exact scope, dates, client permission to showcase `PM Techno Hubb`, and live URL. |
| 2 | **Soularc Date Range** | `JourneyPage.jsx` & `Resume PDF` & `v2/experience.ts`: **`Mar 2026 – Apr 2026`** | Your prompt notes live/v2 reference: **`Mar 2026 – Jul 2026`** (`v2/projects.ts` `#06` merged Soularc + PM Techno Hubb as `Mar 2026 – Jul 2026`) | Confirm whether Soularc itself was `Mar–Apr 2026` (and `PM Techno Hubb` was `Apr–Jul 2026`), and whether they should be **2 separate projects** instead of merged into #06. |
| 3 | **Batuz India Title** | `Resume PDF` & `JourneyPage.jsx` & `v2/experience.ts`: **`Product Lead & Workflow Architect`** (`Dec 2025 – Mar 2026`) | Earlier v2 prompt brief: `Lead Architect / Product Lead` | Standardize on `Product Lead & Workflow Architect` (matches Resume PDF) unless changed. |
| 4 | **`10+ Projects Built` Stat** | `d:\PROJECT\manish\src\components\About\About.jsx` line 31 displays **`10+ Projects Built`** | `projects.js` and `v2/projects.ts` only list **9** projects total (6 flagship + 3 archive) | Either split `Soularc` and `PM Techno Hubb` (making 10), add another real repo, or drop the `"10+"` claim. |
| 5 | **April Tech Stack (`React Native` vs `Flutter`)** | `Resume PDF` & `projects.js` & `v2/projects.ts` list **`React Native, Flutter, Zustand, SQLite, AES-256`** together | `PROJECT-MEMORY-LEDGER.md` lists mobile stack as `React Native (Expo), WatermelonDB, Zustand` | Clarify why both React Native and Flutter are listed on one app (`April`)—was Flutter a v1/prototype and React Native v2, or vice versa? |
| 6 | **Coffee House & BookZone Dates / Resume Sync** | **Absent** from `Manish_Suryawanshi_Resume.pdf` | `PROJECT-MEMORY-LEDGER.md` logs major upgrades in **`Nov 2026`**; `v2/projects.ts` lists generic **`2026`** | Confirm exact start/ship months for Coffee House POS and BookZone POS (and update `Manish_Suryawanshi_Resume.pdf` if you want resume parity). |
| 7 | **UI Bug in `v2/Navbar.tsx`** | `d:\PROJECT\manish\Navbar.jsx` shows `<Search /> Search ⌘K` | `v2/Navbar.tsx` line 79 renders `<Command />` icon **next to** `<kbd>⌘K</kbd>`, producing **`⌘ ⌘K`** | Fixed in spec: render a single platform-aware shortcut badge (`⌘K` on macOS, `Ctrl K` on Windows/Linux) with no duplicate `⌘` icon. |
| 8 | **Theme & Visual Direction** | `d:\PROJECT\manish`: Dark/Light + `RobotExpressive.glb` | `v2` overhaul: Warm Ceramic Light + Midnight Dark + `StudioBot` | `"EMBEDDING SPACE"` spec retires both robots (`RobotExpressive.glb` & `StudioBot`) and locks Dark-Only (`#0B0B0C` + `#FF5B2E`), keeping `v2`'s mini UI mock-ups (`ProjectVisualHeader`). |

---

## 2. Project Links Audit (Every `"#"` & Generic URL)

In `d:\PROJECT\manish\src\data\projects.js`, **all 9 projects have `liveUrl: "#"`**, and **7 of 9 projects** link only to your generic GitHub profile (`https://github.com/ManishSuryawanshiCodes`) rather than specific repositories.

| # | Project | Current `githubUrl` | Current `liveUrl` | Recommended Action |
|---|---|---|---|---|
| 1 | **RAG AI MCA Assistant** | `https://github.com/ManishSuryawanshiCodes` *(generic)* | `"#"` *(dead)* | Provide specific repo URL + live demo URL, **or** mark **`Private / Institutional`** + link `/work/rag-ai-mca-assistant`. |
| 2 | **Coffee House POS** | `https://github.com/ManishSuryawanshiCodes/coffee-house` *(real)* | `"#"` *(dead)* | Provide Vercel/Cloudflare live demo URL if public, **or** mark **`Client Deployment (Offline POS)`** + `/work/coffee-house-pos`. |
| 3 | **BookZone POS & Inventory** | `https://github.com/ManishSuryawanshiCodes/BookZone` *(real)* | `"#"` *(dead)* | Ledger notes Cloudflare Pages (`wrangler.toml`) — provide live Cloudflare URL if public, else `/work/bookzone-pos-inventory`. |
| 4 | **April — Life-Management** | `https://github.com/ManishSuryawanshiCodes` *(generic)* | `"#"` *(dead)* | Provide repo/APK/TestFlight link, **or** mark **`Private / In Development`** + `/work/april-life-management`. |
| 5 | **DES Connect** | `https://github.com/ManishSuryawanshiCodes` *(generic)* | `"#"` *(dead)* | Provide specific repo + Vercel URL (since Railway/Vercel CI/CD is claimed), or mark **`Campus Intranet / Private`**. |
| 6 | **Soularc Event Portal** | `https://github.com/ManishSuryawanshiCodes` *(generic)* | `"#"` *(dead)* | Provide specific repo/event URL, or mark **`Event Completed / Private Repo`**. |
| 7 | **PM Techno Hubb** *(under ferrum studio)* | *(missing)* | *(missing)* | Provide live client URL (`pmtechnohubb...`) or mark **`Client Work / NDA`** + split into its own case study or Experience-only highlight. |
| 8 | **Pathfinder Career Platform** | `https://github.com/ManishSuryawanshiCodes` *(generic)* | `"#"` *(dead)* | Provide exact repo URL or remove `"#"` and show `/work/pathfinder` or archive label. |
| 9 | **Cyber Guard Pro** | `https://github.com/ManishSuryawanshiCodes` *(generic)* | `"#"` *(dead)* | Provide exact Streamlit/GitHub repo URL or mark archive-only. |
| 10 | **OLYMPUS-AEGEAN Café** | `https://github.com/ManishSuryawanshiCodes` *(generic)* | `"#"` *(dead)* | Provide exact GitHub Pages/Vercel URL or exact repo URL. |

---

## 3. Claims a Recruiter Could Challenge (Risk Audit)

| Claim Currently Used | Where It Appears | Why a Technical Recruiter / EM Will Challenge It | Safer Wording | Evidence Needed If Keeping Original Claim |
|---|---|---|---|---|
| **`"<2% hallucinations"`** | `projects.js`, `Resume PDF`, `v2/projects.ts` | ML interviewers will immediately ask: *Measured over how many test queries? Using what judge (human rubric vs RAGAS faithfulness)?* Without an eval set, `<2%` looks like an arbitrary guess. | **`"Strict source-citation grounding with page-level references"`** | An evaluation script/CSV (e.g., `"<2% ungrounded claims across 100 syllabus test queries graded via [method]"`). |
| **`"Sub-800ms retrieval latency"`** | `projects.js`, `HomePage.jsx`, `Resume PDF` | Ambiguous whether `<800ms` is ChromaDB vector search alone or full LLM generation TTFT (OpenAI/Claude APIs rarely complete full answers under 800ms). | **`"<800ms ChromaDB vector retrieval latency"`** | Benchmark log showing p50/p95 query latency for embedding + ChromaDB cosine lookup. |
| **`"Founder & Senior Developer"`** *(ferrum studio)* | `v2/experience.ts`, prompt | Holding `"Senior Developer"` on a 4-month student agency while pursuing an MCA (2025–2027) raises title-inflation skepticism in backend/full-stack interviews. | **`"Founder & Lead Developer"`** | Multi-engineer team supervision history or multi-year prior industry tenure. |
| **`"Petpooja-parity analytics"`** | `v2/projects.ts`, `LEDGER.md` | Petpooja is a multi-hundred-module commercial SaaS (aggregator webhooks, GST e-filing, multi-warehouse procurement). Literal "parity" overclaims. | **`"Petpooja-inspired revenue, BOT/KOT section & 14-day velocity reports"`** | N/A — `"inspired"` / `"modeled after"` is completely accurate and defensible. |
| **`"Slashing client admin overhead by 40%"`** | `Resume PDF`, `JourneyPage.jsx`, `v2` | Interviewers ask: *40% of what baseline hours, across how many client teams?* | **`"Automated agency onboarding & payment webhooks (saving ~40% manual admin time across beta teams)"`** | Before/after onboarding time tracking from Batuz India beta clients. |
| **`"Zero reconciliation discrepancies"`** & **`"1,000+ attendees"`** | `projects.js`, `JourneyPage.jsx` | `"Zero"` is an absolute claim; clarify whether `1,000+` were ticketed passes, scanned gate entries, or concurrent connections. | **`"1,000+ issued passes with automated QR gate verification"`** | Event check-in dashboard count or post-event reconciliation export. |
| **`"Zero-downtime CI/CD"`** & **`"100% data integrity"`** | `Resume PDF`, `projects.js` | Hosting on Vercel/Railway gives atomic deploys, not necessarily multi-region zero-downtime SLA; `"100% data integrity"` is tautological for local SQLite. | **`"Automated atomic deploys on Railway & Vercel"`** / **`"Transactional local SQLite persistence"`** | Uptime monitoring / load-test logs during deployment cutovers. |

---

## 4. Questions for Manish (Confirm Before Phase 1 Implementation)

1. **Exact GitHub & Live URLs:** Which of the 9–10 projects have **public GitHub repos** (please paste exact URLs for RAG AI, April, DES Connect, Soularc, Pathfinder, Cyber Guard, OLYMPUS) and **live deployed URLs** (especially Coffee House, BookZone Cloudflare URL, and PM Techno Hubb)? Which should be labeled **`Private / NDA`** or **`Offline / Local Build`**?
2. **`ferrum studio` vs `Soularc` Dates & Split:** Confirm exact dates for `ferrum studio` (`Apr–Jul 2026`?) and `Soularc` (`Mar–Apr 2026` vs `Mar–Jul 2026`). Also confirm whether **PM Techno Hubb** should be its own dedicated `/work/pm-techno-hubb` case study (making 7 flagships / 10 total projects) or stay inside `Experience` only.
3. **Title & Claim Guardrails:** Are you okay updating `"Founder & Senior Developer"` -> `"Founder & Lead Developer"`, `"Petpooja-parity"` -> `"Petpooja-inspired"`, and softening `"<2% hallucinations"` unless you have an eval log to cite?
4. **April Mobile Stack (`React Native` vs `Flutter`):** Did you prototype in one and ship in the other, or build two versions? Let's state the exact truth in 1 crisp line on `/work/april`.
5. **Footer Easter Egg & Light Mode:** Confirm you are ready to drop the Light Mode toggle completely (`#0B0B0C` dark-only) and approve a tiny text-only footer nod to the retired robot (zero extra WebGL).

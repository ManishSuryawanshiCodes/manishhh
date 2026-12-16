# Content Manifest & Unified Data Schema

> **Source Verification:** Consolidated exclusively from `d:\PROJECT\manish\src\data\`, `d:\PROJECT\manish\src\assets\Manish_Suryawanshi_Resume.pdf`, `E:\Antigravity-Hub\Memory\PROJECT-MEMORY-LEDGER.md`, and verified user brief.

---

## 1. Unified TypeScript Schema (`src/types/portfolio.ts` & `src/data/`)

All portfolio copy, metrics, architecture highlights, and links live in strongly typed TypeScript modules under `src/data/`:

- `src/types/portfolio.ts` — Shared domain interfaces
- `src/data/personal.ts` — Identity, contact details, Formspree ID, education, achievements, and hero telemetry
- `src/data/experience.ts` — Chronological engineering & product leadership roles
- `src/data/projects.ts` — 6 Flagship Case Studies + 3 Compact Archive Index entries
- `src/data/skills.ts` — 5 Technical capability matrices + active engineering focus tracks

---

## 2. Personal Identity & Credentials (`src/data/personal.ts`)

- **Full Name:** Manish Pradeep Suryawanshi
- **Display Name:** Manish Suryawanshi
- **Primary Title:** Full-Stack Software Developer & Generative AI Engineer
- **Location:** Pune, Maharashtra, India
- **Hero H1 (Category-First):** `Full-Stack & GenAI Systems Engineer`
- **Hero Sub-line:** Building low-latency RAG pipelines, offline-first POS platforms, and zero-downtime web infrastructure from Pune.
- **Hero Hard Telemetry Strip:**
  - `<800ms` RAG Retrieval
  - `40%` Ops Overhead Cut
  - `9.0` B.Sc CS CGPA
- **Contacts & Links:**
  - Email: `manishsuryawanshi0918@gmail.com`
  - Phone: `+91-6362710856`
  - GitHub: `https://github.com/ManishSuryawanshiCodes`
  - LinkedIn: `https://linkedin.com/in/manish-suryawanshi-1831mp`
  - Formspree Form ID: `xeevvznl`
  - Resume PDF: `/assets/Manish_Suryawanshi_Resume.pdf`

### Education
1. **Master of Computer Applications (MCA)** — DES Pune University, Pune, Maharashtra (`2025 – 2027`, Expected 2027)
2. **Bachelor of Computer Science (BCS - Entire)** — The New College, Shivaji University (`Graduated · 9.0 CGPA`)

### Recognition & Leadership
1. **State-Level Avishkar Research Convention Presenter** — Selected to represent and present original software architecture research at the Maharashtra state-level convention.
2. **Promptopia AI Finalist** — Advanced to finals at DES Pune University for prompt structuring, reasoning heuristics, and autonomous LLM orchestration.
3. **Institutional Leadership & Mentorship** — Nominated candidate for Placement Coordinator at DES Pune University; active contributor to peer tech mentorship and campus hackathon organizing committees.

---

## 3. Experience Timeline (`src/data/experience.ts`)

Ordered reverse-chronologically:

1. **ferrum studio** — *Founder & Senior Developer* (`Apr 2026 – Jul 2026`)
   - **Scope:** Independent digital product studio delivering full-stack web architecture and production deployments.
   - **Flagship Delivery:** Engineered the full web platform for **PM Techno Hubb** (Pune STEM & IoT startup) featuring secure REST APIs, modular React UI, and zero-downtime CI/CD pipelines on Vercel & Railway.
   - **Stack:** `React`, `TypeScript`, `Node.js`, `REST APIs`, `Vercel`, `Railway`

2. **Soularc** — *Web & Digital Logistics Lead* (`Mar 2026 – Apr 2026`)
   - **Scope:** High-concurrency event management portal engineered for **1,000+ attendees**.
   - **Impact:** Implemented cryptographic QR ticketing, sub-second real-time gate validation APIs, and automated transactional email queues—eliminating manual check-in bottlenecks and reconciliation errors.
   - **Stack:** `Node.js`, `MongoDB`, `REST APIs`, `QR Cryptography`, `Transactional Queues`

3. **Batuz India** — *Product Lead & Workflow Architect* (`Dec 2025 – Mar 2026`)
   - **Scope:** Product architecture and regional launch of an automated B2B workspace OS.
   - **Impact:** Reduced client administrative overhead by **40%** via n8n pipelines integrating Notion API, dynamic payment gateways, and CRM webhooks for zero-touch onboarding; structured tiered SaaS monetization and Pune B2B agency beta adoption.
   - **Stack:** `n8n`, `Notion API`, `Payment Gateways`, `CRM Webhooks`, `B2B SaaS`

---

## 4. Flagship Case Studies (`src/data/projects.ts`)

Each flagship entry renders as a card with primary telemetry and opens an interactive **Liquid-Glass Case Study Drawer** containing problem statement, system architecture pipeline, verified metrics, engineering decisions, and repository links.

### 01. RAG AI MCA Assistant
- **Category:** `GenAI & RAG` | **Period:** `Aug 2025 – Present`
- **Metric Badge:** `<800ms latency · <2% hallucination`
- **Summary:** Production academic LLM pipeline indexing heterogeneous university curricula with cosine-ranked semantic retrieval and verifiable source citations.
- **Architecture Highlights:**
  - Recursive token chunking & custom PDF ingestion parser feeding ChromaDB vector storage.
  - Cosine similarity ranking delivering `<800ms` retrieval latency across multi-subject syllabi.
  - Strict citation attribution grounding LLM responses to reduce hallucination rates below `2%`.
  - Asynchronous FastAPI endpoints paired with session-buffered React client state.
- **Stack:** `LangChain`, `ChromaDB`, `OpenAI / Claude APIs`, `FastAPI`, `React`
- **Links:** GitHub (`https://github.com/ManishSuryawanshiCodes`)

### 02. Coffee House POS
- **Category:** `Production SaaS` | **Period:** `2026`
- **Metric Badge:** `68-item menu · Offline-First`
- **Summary:** Multi-branch restaurant POS, live kitchen queue, and Petpooja-parity financial reporting suite engineered for Pune café operations.
- **Architecture Highlights:**
  - Multi-branch PIN authentication (`1111` Koregaon Park, `2222` Baner, `9999` Owner Master) backed by Dexie.js (`IndexedDB v3`) with optional Supabase sync.
  - Station-routed order tickets (`BOT` Beverage Order Ticket vs `KOT` Kitchen Order Ticket) with live SLA elapsed timers, table transfers, and 1-tap `Cash | UPI | Card | Split` settlement.
  - Dynamic 68-item menu across 12 categories with automatic `5% GST` (`2.5% CGST + 2.5% SGST`) and `+₹20` parcel packaging computation.
  - Dedicated 80mm thermal slip routing (BOT slip, KOT slip, Customer Tax Invoice) plus zero-cost WhatsApp receipt formatting and Petpooja-parity 14-day velocity & hourly rush analytics.
- **Stack:** `React 19`, `TypeScript`, `Dexie.js`, `Tailwind CSS`, `Vite`, `Supabase`
- **Links:** GitHub (`https://github.com/ManishSuryawanshiCodes/coffee-house`)

### 03. BookZone POS & Inventory
- **Category:** `Production SaaS` | **Period:** `2026`
- **Metric Badge:** `12/12 Vitest · UUIDv7 Sync`
- **Summary:** Offline-first bookstore POS, double-entry inventory ledger, barcode printing engine, and A4 tax invoice PWA deployed on Cloudflare.
- **Architecture Highlights:**
  - Offline PWA outbox using `UUIDv7` idempotency keys in Dexie.js IndexedDB with background reconciliation and conflict resolution.
  - Double-entry PostgreSQL stock ledger via atomic RPCs (`process_pos_checkout`, `receive_purchase_order_stock`) and Supabase RLS separating `OWNER` and `STAFF` roles.
  - Global HID barcode scanner capture (`<45ms` debounce), automatic EAN/ISBN-13 check-digit generation, thermal label batch printing (`50×30mm` / `38×25mm`), and formal A4 Tax Invoice PDF generation via `jsPDF`.
  - Verified with `12/12` Vitest tests passing and zero-error Cloudflare Pages CI/CD pipeline.
- **Stack:** `React 19`, `TypeScript`, `Supabase`, `Dexie.js`, `jsPDF`, `Vitest`, `Playwright`
- **Links:** GitHub (`https://github.com/ManishSuryawanshiCodes/BookZone`)

### 04. April — Life-Management Ecosystem
- **Category:** `Mobile & AI` | **Period:** `Mar 2026 – Jun 2026`
- **Metric Badge:** `<50ms SQLite · AES-256`
- **Summary:** Offline-first personal productivity platform unifying expense tracking, health logs, and deadline parsing with hardware-backed local encryption.
- **Architecture Highlights:**
  - Zustand reactive state layer over local SQLite maintaining `<50ms` query response and deterministic integrity.
  - NLP-inspired heuristic parser categorizing raw natural-language entries into structured expenses, health metrics, and deadlines.
  - Hardware biometric lock (`FaceID / Fingerprint`) combined with local `AES-256` encryption for sensitive records.
- **Stack:** `React Native`, `Flutter`, `Zustand`, `SQLite`, `AES-256`
- **Links:** GitHub (`https://github.com/ManishSuryawanshiCodes`)

### 05. DES Connect — Campus Network
- **Category:** `Full-Stack` | **Period:** `Feb 2026 – May 2026`
- **Metric Badge:** `WebSockets · Zero-Downtime`
- **Summary:** Scalable university social and academic collaboration platform supporting live messaging, event broadcasts, and role-gated campus feeds.
- **Architecture Highlights:**
  - Real-time bidirectional messaging and event broadcast channels powered by WebSockets.
  - Role-Based Access Control (RBAC) and stateless JWT authentication securing student and faculty routes.
  - Zero-downtime CI/CD pipelines split across Railway (Express/Node API) and Vercel (React client).
- **Stack:** `MongoDB`, `Express.js`, `React`, `Node.js`, `WebSockets`, `JWT`
- **Links:** GitHub (`https://github.com/ManishSuryawanshiCodes`)

### 06. Soularc Event Portal
- **Category:** `Full-Stack` | **Period:** `Mar 2026 – Apr 2026`
- **Metric Badge:** `1,000+ Attendees · Sub-1s Gate API`
- **Summary:** High-concurrency ticketing and digital logistics platform handling cryptographic QR passes and automated gate validation.
- **Architecture Highlights:**
  - Cryptographic QR payload signing preventing ticket forgery across `1,000+` concurrent attendees.
  - Sub-second REST gate verification endpoints updating live check-in counts without double-entry conflicts.
  - Asynchronous transactional email dispatch queues eliminating manual reconciliation discrepancies.
- **Stack:** `Node.js`, `MongoDB`, `REST APIs`, `QR Cryptography`
- **Links:** GitHub (`https://github.com/ManishSuryawanshiCodes`)

---

## 5. Compact Archive Index (`src/data/projects.ts`)

Displayed in a dense architectural table below the flagship grid (expandable inline or via drawer):

| Index | Title | Domain | Stack | Core Capability |
|---|---|---|---|---|
| `07` | Pathfinder Career Platform | `Full-Stack` | `React`, `Node.js`, `Express`, `MongoDB` | Academic profile-based career path mapping & scalable curriculum REST APIs |
| `08` | Cyber Guard Pro | `Security` | `Python`, `Streamlit`, `Security APIs` | Automated breach lookup, URL safety scanning, and entropy-checked credential generator |
| `09` | OLYMPUS-AEGEAN Café | `Web Design` | `HTML5`, `CSS3`, `JavaScript` | Editorial monochrome build with scroll-triggered parallax & zero external runtime dependencies |

---

## 6. Technical Capability Matrix (`src/data/skills.ts`)

1. **Generative AI & LLMs:** Retrieval-Augmented Generation (RAG), LangChain, LlamaIndex, LangGraph, ChromaDB, Pinecone, FAISS, OpenAI & Claude APIs, Prompt Engineering, Semantic Embeddings
2. **Programming Languages:** Python, TypeScript, JavaScript (ES6+), Java (Core & 17), SQL, C++, C
3. **Web & Mobile Development:** React 19, Next.js, Node.js, Express.js, FastAPI, React Native, Flutter, Tailwind CSS, RESTful APIs, WebSockets, Webhooks
4. **Databases & Cloud Storage:** PostgreSQL, Supabase, MongoDB Atlas, IndexedDB (Dexie.js), MySQL, Firebase Firestore, Redis Caching, SQLite
5. **DevOps & Engineering:** Docker, Git, GitHub Actions (CI/CD), Vercel, Railway, Cloudflare Pages, Render, Linux CLI, n8n Automation, System Design, Vitest & Playwright

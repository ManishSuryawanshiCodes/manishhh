import type { ArchiveProject, FlagshipProject } from '../types/portfolio'

export const flagshipProjects: FlagshipProject[] = [
  {
    id: 'rag-mca-assistant',
    slug: 'rag-ai-mca-assistant',
    indexLabel: '01',
    clusterIndex: 0,
    title: 'RAG AI MCA Assistant',
    subtitle: 'Curriculum Question-Answering Pipeline',
    category: 'GenAI & RAG',
    period: 'Aug 2025 – Present',
    metricBadge: '<800ms Retrieval · Cited QA',
    shortImpact: 'Indexes university PDF syllabi for <800ms vector lookup with page-level citations.',
    problem:
      'Students searching dense semester PDFs get vague, ungrounded answers from generic chat models and lose time verifying page numbers.',
    architecture: [
      {
        stage: '01 / PDF Ingestion',
        detail: 'Custom PDF text extractor paired with recursive token chunking that keeps unit and topic boundaries intact.',
      },
      {
        stage: '02 / ChromaDB Index',
        detail: 'Stores semantic embeddings locally and ranks top-K passages via cosine similarity in under 800ms.',
      },
      {
        stage: '03 / FastAPI Stream',
        detail: 'Async Python endpoints buffer multi-turn session context and enforce source citations before responding.',
      },
      {
        stage: '04 / React Client',
        detail: 'Streams answers alongside clickable document and page references.',
      },
    ],
    decisions: [
      {
        choice: 'Recursive token chunking over fixed character splits',
        tradeoff: 'Requires slightly more ingestion time, but keeps code snippets and syllabus headings together so top-K recall stays accurate.',
      },
      {
        choice: 'Mandatory citation prompt + threshold filtering',
        tradeoff: 'Drops low-similarity matches instead of guessing, keeping ungrounded answers under 2% on internal curriculum checks.',
      },
    ],
    highlights: [
      'Vector lookup in ChromaDB finishes in under 800ms across indexed MCA curricula.',
      'Outputs page-level source citations to cut ungrounded responses below 2% in internal testing.',
      'Async FastAPI backend maintains per-session conversation memory for follow-up questions.',
    ],
    metrics: [
      { label: 'Vector Lookup', value: '<800ms', note: 'ChromaDB cosine top-K' },
      { label: 'Ungrounded Rate', value: '<2%', note: 'Internal syllabus QA' },
      { label: 'Backend', value: 'FastAPI', note: 'Async session buffer' },
    ],
    techStack: ['LangChain', 'ChromaDB', 'OpenAI / Claude APIs', 'FastAPI', 'React'],
    accessStatus: 'Private / NDA',
  },
  {
    id: 'coffee-house-pos',
    slug: 'coffee-house-pos',
    indexLabel: '02',
    clusterIndex: 1,
    title: 'Coffee House POS',
    subtitle: 'Multi-Branch Offline Cafe & Kitchen System',
    category: 'Production SaaS',
    period: 'Nov 2026',
    metricBadge: '68-Item Menu · BOT/KOT Split',
    shortImpact: 'Offline-first cafe POS with BOT/KOT ticket routing, 80mm thermal slips, and GST ledgers.',
    problem:
      'Cafe counters cannot stall when Wi-Fi drops, and bar drinks (BOT) must route separately from kitchen food (KOT) with clear GST totals.',
    architecture: [
      {
        stage: '01 / Dexie IndexedDB',
        detail: 'Stores all 68 menu items across 12 categories locally in IndexedDB v3 with optional Supabase sync.',
      },
      {
        stage: '02 / Branch PIN Auth',
        detail: 'Separates Koregaon Park (1111), Baner (2222), and Owner Master (9999) outlet views.',
      },
      {
        stage: '03 / BOT & KOT Queue',
        detail: 'Splits beverage and food tickets automatically with live elapsed SLA timers and table transfers.',
      },
      {
        stage: '04 / Thermal & Reports',
        detail: 'Formats 80mm thermal slips, WhatsApp receipts, 5% GST splits, and 14-day sales velocity charts.',
      },
    ],
    decisions: [
      {
        choice: 'Browser IndexedDB (Dexie v3) as primary write store',
        tradeoff: 'Requires explicit sync conflict rules when Supabase is enabled, but guarantees zero lost tickets during Wi-Fi outages.',
      },
      {
        choice: 'Explicit pixel-height bar math on velocity charts',
        tradeoff: 'Replaced percentage-height flexbox wrappers that collapsed to 0px in responsive containers.',
      },
    ],
    highlights: [
      'Manages 68 menu items across 12 categories with +₹20 parcel fees and custom extra add-ons.',
      'Routes separate 80mm thermal prints for Bar (BOT), Kitchen (KOT), and Customer Tax Invoices.',
      'Includes Petpooja-inspired Total Sales, Menu Item, Section-Wise, and CRM tab settlement reports.',
    ],
    metrics: [
      { label: 'Catalog Size', value: '68 Items', note: '12 dynamic categories' },
      { label: 'Tax Split', value: '5% GST', note: '2.5% CGST + 2.5% SGST' },
      { label: 'Offline Engine', value: 'Dexie v3', note: 'IndexedDB primary' },
    ],
    techStack: ['React 19', 'TypeScript', 'Dexie.js', 'Tailwind CSS', 'Vite', 'Supabase'],
    repoUrl: 'https://github.com/ManishSuryawanshiCodes/coffee-house',
    accessStatus: 'Public Repo',
  },
  {
    id: 'bookzone-pos',
    slug: 'bookzone-pos-inventory',
    indexLabel: '03',
    clusterIndex: 2,
    title: 'BookZone POS & Inventory',
    subtitle: 'Double-Entry Retail PWA & A4 Invoice Engine',
    category: 'Production SaaS',
    period: 'Nov 2026',
    metricBadge: '12/12 Vitest · UUIDv7 Sync',
    shortImpact: 'Bookstore PWA with double-entry PostgreSQL stock ledger, barcode print, and A4 GST PDFs.',
    problem:
      'Bookshops lose inventory accuracy during offline billing and spend hours generating ISBN labels and formal GST tax invoices.',
    architecture: [
      {
        stage: '01 / UUIDv7 Outbox',
        detail: 'Queues offline sales in Dexie.js with time-ordered UUIDv7 idempotency keys for conflict-free sync.',
      },
      {
        stage: '02 / Atomic Stock RPC',
        detail: 'PostgreSQL RPCs (process_pos_checkout, receive_purchase_order_stock) write immutable stock ledger rows.',
      },
      {
        stage: '03 / Supabase RLS',
        detail: 'Enforces OWNER vs STAFF permissions at the database row level across billing and analytics.',
      },
      {
        stage: '04 / Barcode & A4 PDF',
        detail: 'Captures HID scanners (<45ms), generates EAN/ISBN-13 labels, and exports jsPDF A4 Tax Invoices.',
      },
    ],
    decisions: [
      {
        choice: 'Append-only double-entry stock ledger over mutable stock counts',
        tradeoff: 'Slightly heavier SQL reads, but every SALE, RETURN, DAMAGE, and PURCHASE_RECEIVE is auditable.',
      },
      {
        choice: 'Removed root pnpm-workspace.yaml & _redirects for Cloudflare Pages',
        tradeoff: 'Solved pnpm@9.10 install crashes and SPA infinite redirect loops during CI/CD deploys.',
      },
    ],
    highlights: [
      'Passes 12/12 Vitest unit tests covering checkout integrity, ISBN check digits, and ledger logic.',
      'Prints 50x30mm and 38x25mm thermal barcode labels directly from inventory or POS.',
      'Generates formal Indian-English A4 Tax Invoices with bulk booking override support.',
    ],
    metrics: [
      { label: 'Unit Tests', value: '12/12', note: 'Vitest passing suite' },
      { label: 'Scanner Capture', value: '<45ms', note: 'Global HID debounce' },
      { label: 'Sync Keys', value: 'UUIDv7', note: 'Idempotent outbox' },
    ],
    techStack: ['React 19', 'TypeScript', 'Supabase', 'Dexie.js', 'jsPDF', 'Vitest'],
    repoUrl: 'https://github.com/ManishSuryawanshiCodes/BookZone',
    accessStatus: 'Public Repo',
  },
  {
    id: 'april-ecosystem',
    slug: 'april-life-management',
    indexLabel: '04',
    clusterIndex: 3,
    title: 'April',
    subtitle: 'Offline-First Encrypted Productivity App',
    category: 'Mobile & AI',
    period: 'Mar 2026 – Jun 2026',
    metricBadge: '<50ms SQLite · AES-256',
    shortImpact: 'Biometric mobile vault turning quick text notes into structured expenses and deadlines.',
    problem:
      'Logging daily expenses and health metrics through nested mobile forms causes drop-off, while cloud trackers expose private habits.',
    architecture: [
      {
        stage: '01 / Local SQLite',
        detail: 'Stores all entries on-device with indexed queries completing under 50ms.',
      },
      {
        stage: '02 / Heuristic Parser',
        detail: 'Extracts currency amounts, health counts, and date phrases from plain-text entries offline.',
      },
      {
        stage: '03 / Biometric + AES-256',
        detail: 'Locks sensitive records behind FaceID/Fingerprint and local AES-256 encryption.',
      },
    ],
    decisions: [
      {
        choice: 'On-device heuristic parser instead of remote LLM calls',
        tradeoff: 'Handles structured patterns rather than open-ended prose, but keeps parsing offline and under 50ms.',
      },
    ],
    highlights: [
      'Sustains sub-50ms local SQLite read/write latency through Zustand reactive state.',
      'Parses free-text notes into categorized expense, health, and deadline rows without network calls.',
      'Encrypts sensitive personal logs locally using AES-256 paired with device biometrics.',
    ],
    metrics: [
      { label: 'Query Speed', value: '<50ms', note: 'Local SQLite store' },
      { label: 'Vault Cipher', value: 'AES-256', note: 'On-device keys' },
      { label: 'Auth Gate', value: 'Biometric', note: 'FaceID / Fingerprint' },
    ],
    techStack: ['React Native', 'Flutter', 'Zustand', 'SQLite', 'AES-256'],
    accessStatus: 'Private / NDA',
  },
  {
    id: 'des-connect',
    slug: 'des-connect-campus-network',
    indexLabel: '05',
    clusterIndex: 4,
    title: 'DES Connect',
    subtitle: 'Real-Time Campus Network & Event Feeds',
    category: 'Full-Stack',
    period: 'Feb 2026 – May 2026',
    metricBadge: 'WebSockets · JWT + RBAC',
    shortImpact: 'University collaboration platform with live WebSocket messaging and role-gated feeds.',
    problem:
      'Campus announcements and student collaboration scatter across unmoderated chat threads without institutional role controls.',
    architecture: [
      {
        stage: '01 / WebSocket Rooms',
        detail: 'Delivers peer messages and campus broadcast updates without page polling.',
      },
      {
        stage: '02 / RBAC & JWT',
        detail: 'Enforces student, mentor, and coordinator permissions across API routes.',
      },
      {
        stage: '03 / Split Deploy',
        detail: 'Runs Express + MongoDB services on Railway paired with React client builds on Vercel.',
      },
    ],
    decisions: [
      {
        choice: 'Separate Railway API + Vercel frontend deployments',
        tradeoff: 'Requires CORS and token cookie tuning, but keeps persistent WebSocket connections reliable.',
      },
    ],
    highlights: [
      'Real-time messaging and campus event channels built over WebSockets.',
      'Stateless JWT authentication paired with role-based access control middleware.',
      'Automated GitHub CI/CD pipelines across Railway and Vercel.',
    ],
    metrics: [
      { label: 'Realtime', value: 'WebSockets', note: 'Bi-directional rooms' },
      { label: 'Access Control', value: 'JWT + RBAC', note: 'Role-gated routes' },
      { label: 'Hosting', value: 'Railway / Vercel', note: 'GitHub CI/CD' },
    ],
    techStack: ['MongoDB', 'Express.js', 'React', 'Node.js', 'WebSockets', 'JWT'],
    accessStatus: 'Private / NDA',
  },
  {
    id: 'soularc-portal',
    slug: 'soularc-event-portal',
    indexLabel: '06',
    clusterIndex: 5,
    title: 'Soularc & PM Techno Hubb',
    subtitle: 'Cryptographic QR Ticketing & Studio Web Platform',
    category: 'Full-Stack',
    period: 'Mar 2026 – Jul 2026',
    metricBadge: '1,000+ Passes · <1s Verify',
    shortImpact: 'Event ticketing for 1,000+ attendees plus ferrum studio’s web platform for PM Techno Hubb.',
    problem:
      'High-volume campus gates stall on spreadsheet lookups, while Pune hardware teams need fast, maintainable web platforms.',
    architecture: [
      {
        stage: '01 / Signed QR Passes',
        detail: 'Generates tamper-evident QR payloads for 1,000+ attendees and dispatches confirmation emails.',
      },
      {
        stage: '02 / Sub-Second Gate API',
        detail: 'Node.js + MongoDB check-in endpoints mark entries atomically to block duplicate scans.',
      },
      {
        stage: '03 / Studio Web Delivery',
        detail: 'Engineered PM Techno Hubb’s modular React platform and REST APIs under ferrum studio.',
      },
    ],
    decisions: [
      {
        choice: 'Queued transactional emails decoupled from checkout HTTP response',
        tradeoff: 'Adds a background worker step, but prevents SMTP latency from blocking ticket generation under peak traffic.',
      },
    ],
    highlights: [
      'Issued and validated cryptographic QR passes for 1,000+ attendees with sub-second check-in.',
      'Automated email dispatch queues eliminated manual ticket reconciliation errors.',
      'Shipped PM Techno Hubb’s full web platform on Vercel and Railway under ferrum studio.',
    ],
    metrics: [
      { label: 'Event Scale', value: '1,000+ Passes', note: 'Soularc portal' },
      { label: 'Check-In API', value: '<1s', note: 'Single-scan lock' },
      { label: 'Client Build', value: 'ferrum studio', note: 'PM Techno Hubb' },
    ],
    techStack: ['React', 'Node.js', 'MongoDB', 'REST APIs', 'QR Cryptography'],
    accessStatus: 'Private / NDA',
  },
]

export const archiveProjects: ArchiveProject[] = [
  {
    id: 'pathfinder',
    indexLabel: '07',
    title: 'Pathfinder Career Platform',
    category: 'Full-Stack',
    summary:
      'Career roadmap app matching student academic profiles to structured curriculum resources.',
    techStack: ['React', 'Node.js', 'Express.js', 'MongoDB'],
    accessStatus: 'Private / NDA',
  },
  {
    id: 'cyber-guard-pro',
    indexLabel: '08',
    title: 'Cyber Guard Pro',
    category: 'Security',
    summary:
      'Python and Streamlit security utility for breach lookup, URL checks, and entropy password generation.',
    techStack: ['Python', 'Streamlit', 'Security APIs'],
    accessStatus: 'Private / NDA',
  },
  {
    id: 'olympus-aegean',
    indexLabel: '09',
    title: 'OLYMPUS-AEGEAN Café',
    category: 'Web Design',
    summary:
      'Zero-dependency monochrome editorial cafe build with scroll-triggered parallax.',
    techStack: ['HTML5', 'CSS3', 'JavaScript'],
    accessStatus: 'Private / NDA',
  },
]

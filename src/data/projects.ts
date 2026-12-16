import type { ArchiveProject, FlagshipProject } from '../types/portfolio'

export const flagshipProjects: FlagshipProject[] = [
  {
    id: 'rag-mca-assistant',
    slug: 'rag-ai-mca-assistant',
    indexLabel: '01',
    title: 'RAG AI MCA Assistant',
    subtitle: 'Enterprise Academic LLM Pipeline',
    category: 'GenAI & RAG',
    period: 'Aug 2025 – Present',
    metricBadge: '<800ms Retrieval · <2% Hallucination',
    shortImpact: 'Academic LLM pipeline hitting sub-800ms retrieval and under 2% hallucinations.',
    summary:
      'Production retrieval-augmented generation pipeline indexing multi-subject university syllabi with strict page-level citations.',
    problem:
      'Students querying dense PDF curricula and reference notes hit generic LLM hallucinations and slow multi-document searches.',
    architecture: [
      {
        stage: 'Ingestion',
        detail: 'Custom PDF parser paired with recursive token chunking preserving section boundaries.',
      },
      {
        stage: 'Vector Index',
        detail: 'Dense semantic embeddings stored in ChromaDB with cosine similarity ranking.',
      },
      {
        stage: 'API & Guardrails',
        detail: 'Asynchronous FastAPI endpoints enforcing citation attribution and session memory buffering.',
      },
      {
        stage: 'Client',
        detail: 'Responsive React interface streaming grounded answers with source references.',
      },
    ],
    highlights: [
      'Achieved sub-800ms end-to-end semantic retrieval latency via tuned chunk sizes and cosine ranking.',
      'Reduced ungrounded answers below 2% through mandatory source citation attribution.',
      'Built session-based memory buffering over async FastAPI routes for multi-turn academic queries.',
    ],
    metrics: [
      { label: 'Retrieval Latency', value: '<800ms' },
      { label: 'Hallucination Rate', value: '<2%' },
      { label: 'Ranking', value: 'Cosine Top-K' },
    ],
    techStack: ['LangChain', 'ChromaDB', 'OpenAI / Claude APIs', 'FastAPI', 'React'],
    githubUrl: 'https://github.com/ManishSuryawanshiCodes',
  },
  {
    id: 'coffee-house-pos',
    slug: 'coffee-house-pos',
    indexLabel: '02',
    title: 'Coffee House POS',
    subtitle: 'Multi-Branch Offline-First Cafe & Kitchen Suite',
    category: 'Production SaaS',
    period: '2026',
    metricBadge: '68-Item Menu · BOT/KOT Routing',
    shortImpact: 'Multi-branch offline POS with BOT/KOT queues, thermal slips, and Petpooja analytics.',
    summary:
      'Multi-outlet restaurant POS with live kitchen ticket queues, 80mm thermal routing, and Petpooja-parity revenue analytics built for Pune outlets.',
    problem:
      'Busy cafe counters drop orders during Wi-Fi instability and need separate bar (BOT) vs. kitchen (KOT) ticket routing without enterprise SaaS fees.',
    architecture: [
      {
        stage: 'Local Persistence',
        detail: 'Offline-first IndexedDB storage via Dexie.js v3 with optional Supabase multi-branch sync.',
      },
      {
        stage: 'Branch Auth',
        detail: 'Role-scoped PIN sessions for Koregaon Park (1111), Baner (2222), and Owner Master (9999).',
      },
      {
        stage: 'Station Queue',
        detail: 'Automatic BOT (Beverage) and KOT (Kitchen) ticket split with live SLA elapsed timers.',
      },
      {
        stage: 'Thermal & Ledger',
        detail: '80mm thermal slip router, 5% GST computation (2.5% CGST + 2.5% SGST), and 14-day velocity charts.',
      },
    ],
    highlights: [
      'Manages a dynamic 68-item menu across 12 categories with parcel packaging fees (+₹20) and extra add-ons.',
      'Supports table transfers, split payments (Cash, UPI, Card, Split), and WhatsApp digital receipts.',
      'Delivers Petpooja-parity financial reports: Total Sales, Menu Item Sales, Section-Wise BOT/KOT, and CRM tabs.',
    ],
    metrics: [
      { label: 'Dynamic Menu', value: '68 Items / 12 Cats' },
      { label: 'Tax Engine', value: '5% GST Split' },
      { label: 'Storage', value: 'Offline Dexie v3' },
    ],
    techStack: ['React 19', 'TypeScript', 'Dexie.js', 'Tailwind CSS', 'Vite', 'Supabase'],
    githubUrl: 'https://github.com/ManishSuryawanshiCodes/coffee-house',
  },
  {
    id: 'bookzone-pos',
    slug: 'bookzone-pos-inventory',
    indexLabel: '03',
    title: 'BookZone POS & Inventory',
    subtitle: 'Double-Entry Retail PWA & A4 Invoice Engine',
    category: 'Production SaaS',
    period: '2026',
    metricBadge: '12/12 Vitest · UUIDv7 Sync',
    shortImpact: 'Double-entry bookstore PWA with UUIDv7 sync, barcode labels, and A4 PDF invoices.',
    summary:
      'Offline-first bookstore POS and inventory system with PostgreSQL double-entry stock ledgers, barcode printing, and formal A4 tax invoices.',
    problem:
      'Retail bookshops suffer inventory drift during concurrent offline checkouts and lack instant ISBN barcode generation and GST invoice formatting.',
    architecture: [
      {
        stage: 'Offline Outbox',
        detail: 'Dexie.js local catalog paired with UUIDv7 idempotency keys and conflict reconciliation.',
      },
      {
        stage: 'Stock Ledger',
        detail: 'Atomic PostgreSQL RPCs (process_pos_checkout, receive_purchase_order_stock) enforcing immutable stock logs.',
      },
      {
        stage: 'Access Control',
        detail: 'Supabase Auth and Row-Level Security separating OWNER analytics from STAFF cashier desks.',
      },
      {
        stage: 'Hardware & PDF',
        detail: 'Global HID scanner listener (<45ms), EAN/ISBN-13 label printing, and jsPDF A4 Tax Invoices.',
      },
    ],
    highlights: [
      'Generates valid EAN/ISBN-13 barcodes with check-digit calculation and thermal batch prints (50x30mm / 38x25mm).',
      'Produces formal Indian-English A4 GST Tax Invoices with bulk booking override support.',
      'Verified with 12/12 Vitest unit tests passing and deployed via Cloudflare Pages CI/CD.',
    ],
    metrics: [
      { label: 'Test Suite', value: '12/12 Vitest' },
      { label: 'Scanner Debounce', value: '<45ms HID' },
      { label: 'Sync Keys', value: 'UUIDv7 Outbox' },
    ],
    techStack: ['React 19', 'TypeScript', 'Supabase', 'Dexie.js', 'jsPDF', 'Vitest'],
    githubUrl: 'https://github.com/ManishSuryawanshiCodes/BookZone',
  },
  {
    id: 'april-ecosystem',
    slug: 'april-life-management',
    indexLabel: '04',
    title: 'April',
    subtitle: 'Offline-First Life-Management & NLP Parser',
    category: 'Mobile & AI',
    period: 'Mar 2026 – Jun 2026',
    metricBadge: '<50ms SQLite · AES-256',
    shortImpact: 'Biometric-locked mobile vault parsing raw notes into structured metrics under 50ms.',
    summary:
      'Encrypted mobile productivity system translating raw text notes into structured expenses, health logs, and deadlines under 50ms.',
    problem:
      'Personal finance and habit trackers force rigid multi-step forms and leak sensitive daily logs to cloud servers.',
    architecture: [
      {
        stage: 'Reactive Store',
        detail: 'Zustand state layer backed by local SQLite maintaining sub-50ms query responses.',
      },
      {
        stage: 'Heuristic Parser',
        detail: 'Deterministic NLP-inspired classifier extracting amounts, health metrics, and dates from raw input.',
      },
      {
        stage: 'Security Vault',
        detail: 'Hardware biometric gate (FaceID/Fingerprint) paired with local AES-256 encryption.',
      },
    ],
    highlights: [
      'Maintains 100% offline availability and sub-50ms read/write query times on local SQLite.',
      'Eliminates manual category picking by parsing free-form text entries on-device.',
      'Protects personal financial and health records using local AES-256 cipher storage.',
    ],
    metrics: [
      { label: 'Query Speed', value: '<50ms SQLite' },
      { label: 'Encryption', value: 'AES-256 Local' },
      { label: 'Integrity', value: '100% Offline' },
    ],
    techStack: ['React Native', 'Flutter', 'Zustand', 'SQLite', 'AES-256'],
    githubUrl: 'https://github.com/ManishSuryawanshiCodes',
  },
  {
    id: 'des-connect',
    slug: 'des-connect-campus-network',
    indexLabel: '05',
    title: 'DES Connect',
    subtitle: 'Real-Time Campus Network & Broadcast Platform',
    category: 'Full-Stack',
    period: 'Feb 2026 – May 2026',
    metricBadge: 'WebSockets · Zero-Downtime CI/CD',
    shortImpact: 'Real-time campus network with WebSocket feeds, RBAC security, and zero-downtime deploys.',
    summary:
      'University collaboration network providing real-time student messaging, event broadcasts, and role-gated academic feeds.',
    problem:
      'Campus updates scatter across informal chat groups without role verification, searchability, or institutional moderation.',
    architecture: [
      {
        stage: 'Real-Time Layer',
        detail: 'Persistent WebSocket channels delivering live peer messages and campus event broadcasts.',
      },
      {
        stage: 'Auth & RBAC',
        detail: 'Stateless JWT session flow enforcing role-based access control across student and coordinator tiers.',
      },
      {
        stage: 'Split Cloud',
        detail: 'Automated GitHub CI/CD deploying Express/MongoDB services on Railway and React on Vercel.',
      },
    ],
    highlights: [
      'Shipped real-time feeds and direct messaging over WebSockets with low-latency room subscriptions.',
      'Secured protected endpoints with JWT token rotation and RBAC middleware.',
      'Maintained zero-downtime deployments across split Railway backend and Vercel frontend pipelines.',
    ],
    metrics: [
      { label: 'Transport', value: 'WebSockets' },
      { label: 'Auth', value: 'JWT + RBAC' },
      { label: 'Deploy', value: 'Railway / Vercel' },
    ],
    techStack: ['MongoDB', 'Express.js', 'React', 'Node.js', 'WebSockets', 'JWT'],
    githubUrl: 'https://github.com/ManishSuryawanshiCodes',
  },
  {
    id: 'soularc-portal',
    slug: 'soularc-event-portal',
    indexLabel: '06',
    title: 'Soularc & PM Techno Hubb',
    subtitle: 'High-Concurrency Ticketing & Agency Web Delivery',
    category: 'Full-Stack',
    period: 'Mar 2026 – Jul 2026',
    metricBadge: '1,000+ Attendees · Sub-1s Verify',
    shortImpact: 'Cryptographic QR ticketing for 1,000+ attendees plus PM Techno Hubb web build.',
    summary:
      'Production web platforms spanning Soularc’s cryptographic QR ticketing for 1,000+ attendees and ferrum studio’s web build for PM Techno Hubb.',
    problem:
      'Large campus events face counterfeit passes and gate queues, while growing hardware startups need reliable full-stack web architecture.',
    architecture: [
      {
        stage: 'QR Cryptography',
        detail: 'Signed ticket payloads generated per registration and verified once at entry.',
      },
      {
        stage: 'Verification API',
        detail: 'Sub-second Node.js + MongoDB REST endpoints tracking attendance reconciliation.',
      },
      {
        stage: 'Agency Build',
        detail: 'PM Techno Hubb React + REST web platform shipped under ferrum studio with Vercel/Railway CI/CD.',
      },
    ],
    highlights: [
      'Processed 1,000+ attendee registrations and gate scans with zero ticket reconciliation discrepancies.',
      'Automated transactional confirmation emails via background dispatch queues.',
      'Delivered PM Techno Hubb’s full web presence for Pune STEM & IoT operations.',
    ],
    metrics: [
      { label: 'Attendees', value: '1,000+ Live' },
      { label: 'Gate Check', value: '<1s API' },
      { label: 'Studio', value: 'ferrum studio' },
    ],
    techStack: ['React', 'Node.js', 'MongoDB', 'REST APIs', 'QR Cryptography'],
    githubUrl: 'https://github.com/ManishSuryawanshiCodes',
  },
]

export const archiveProjects: ArchiveProject[] = [
  {
    id: 'pathfinder',
    indexLabel: '07',
    title: 'Pathfinder Career Platform',
    category: 'Full-Stack',
    summary:
      'Academic profile-based career roadmap tool built on React, Node.js, Express, and MongoDB REST APIs.',
    techStack: ['React', 'Node.js', 'Express.js', 'MongoDB'],
    githubUrl: 'https://github.com/ManishSuryawanshiCodes',
  },
  {
    id: 'cyber-guard-pro',
    indexLabel: '08',
    title: 'Cyber Guard Pro',
    category: 'Security',
    summary:
      'Security diagnostics utility integrating breach lookups, suspicious URL inspection, and entropy-checked password generation.',
    techStack: ['Python', 'Streamlit', 'Security APIs'],
    githubUrl: 'https://github.com/ManishSuryawanshiCodes',
  },
  {
    id: 'olympus-aegean',
    indexLabel: '09',
    title: 'OLYMPUS-AEGEAN Café',
    category: 'Web Design',
    summary:
      'Monochrome editorial cafe website featuring scroll-driven parallax physics and zero runtime dependencies.',
    techStack: ['HTML5', 'CSS3', 'JavaScript'],
    githubUrl: 'https://github.com/ManishSuryawanshiCodes',
  },
]

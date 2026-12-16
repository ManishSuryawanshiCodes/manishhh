import type { ExperienceEntry } from '../types/portfolio'

export const experienceData: ExperienceEntry[] = [
  {
    id: 'ferrum-studio',
    organization: 'ferrum studio',
    role: 'Founder & Senior Developer',
    period: 'Apr 2026 – Jul 2026',
    location: 'Pune, India',
    impactMetric: 'Zero-Downtime CI/CD',
    summary:
      'Founded an independent digital product studio focused on production web architecture and client software delivery.',
    highlights: [
      'Engineered the full web platform for PM Techno Hubb, a Pune STEM & IoT startup, delivering modular React interfaces and documented REST APIs.',
      'Configured automated CI/CD pipelines across Vercel and Railway with environment parity and zero-downtime releases.',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'REST APIs', 'Vercel', 'Railway'],
  },
  {
    id: 'soularc',
    organization: 'Soularc',
    role: 'Web & Digital Logistics Lead',
    period: 'Mar 2026 – Apr 2026',
    location: 'Pune, India',
    impactMetric: '1,000+ Attendees',
    summary:
      'Led digital ticketing and real-time gate infrastructure for a high-concurrency university event.',
    highlights: [
      'Built an event portal issuing cryptographically signed QR passes for over 1,000 attendees with sub-second gate validation APIs.',
      'Replaced manual check-in spreadsheets with queued transactional email dispatch, preventing duplicate scans and reconciliation errors.',
    ],
    stack: ['Node.js', 'MongoDB', 'REST APIs', 'QR Cryptography', 'Email Queues'],
  },
  {
    id: 'batuz-india',
    organization: 'Batuz India',
    role: 'Product Lead & Workflow Architect',
    period: 'Dec 2025 – Mar 2026',
    location: 'Pune, India',
    impactMetric: '40% Overhead Reduction',
    summary:
      'Architected and launched an automated B2B workspace OS for service agencies.',
    highlights: [
      'Cut client administrative overhead by 40% using n8n workflows linking Notion APIs, payment gateways, and CRM webhooks for automated onboarding.',
      'Designed tiered subscription pricing and ran direct outreach across Pune agencies to secure early beta deployments.',
    ],
    stack: ['n8n', 'Notion API', 'Payment Gateways', 'CRM Webhooks', 'B2B SaaS'],
  },
]

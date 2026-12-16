import type { ExperienceEntry } from '../types/portfolio'

export const experienceData: ExperienceEntry[] = [
  {
    id: 'ferrum-studio',
    organization: 'ferrum studio',
    role: 'Founder & Senior Developer',
    period: 'Apr 2026 – Jul 2026',
    location: 'Pune, India',
    impactMetric: 'PM Techno Hubb Shipped',
    highlights: [
      'Built the web platform for PM Techno Hubb (Pune STEM & IoT startup) with React UI and documented REST endpoints.',
      'Set up automated GitHub-to-Vercel and Railway deployments so updates ship without manual downtime.',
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
    highlights: [
      'Built cryptographic QR ticketing and sub-second gate verification APIs handling over 1,000 event attendees.',
      'Automated transactional confirmation email queues to replace manual spreadsheets at check-in desks.',
    ],
    stack: ['Node.js', 'MongoDB', 'REST APIs', 'QR Cryptography', 'Email Queues'],
  },
  {
    id: 'batuz-india',
    organization: 'Batuz India',
    role: 'Product Lead & Workflow Architect',
    period: 'Dec 2025 – Mar 2026',
    location: 'Pune, India',
    impactMetric: '40% Less Manual Admin',
    highlights: [
      'Cut manual client admin work by 40% via n8n workflows linking Notion APIs, payment gateways, and CRM webhooks.',
      'Structured subscription tiers and ran Pune B2B agency outreach to onboard early beta clients.',
    ],
    stack: ['n8n', 'Notion API', 'Payment Gateways', 'CRM Webhooks', 'B2B SaaS'],
  },
]

import type {
  AchievementEntry,
  EducationEntry,
  PersonalInfo,
} from '../types/portfolio'

export const personalInfo: PersonalInfo = {
  name: 'Manish',
  fullName: 'Manish Pradeep Suryawanshi',
  shortName: 'Manish Suryawanshi',
  role: 'Full-Stack Developer & GenAI Engineer',
  heroHeadline: 'Full-Stack & GenAI Systems',
  heroSummary:
    'I build sub-800ms RAG retrieval pipelines, offline-first POS platforms, and fast web apps from Pune.',
  availability: 'Available for Software & GenAI Roles',
  location: 'Pune, Maharashtra, India',
  timezone: 'Asia/Kolkata',
  email: 'manishsuryawanshi0918@gmail.com',
  phone: '+91-6362710856',
  githubUrl: 'https://github.com/ManishSuryawanshiCodes',
  linkedinUrl: 'https://linkedin.com/in/manish-suryawanshi-1831mp',
  formspreeId: 'xeevvznl',
  resumePath: '/assets/Manish_Suryawanshi_Resume.pdf',
  heroTelemetry: [
    { label: 'Vector Retrieval', value: '<800ms', note: 'ChromaDB cosine lookup' },
    { label: 'Admin Time Cut', value: '40%', note: 'Batuz n8n onboarding' },
    { label: 'Event Passes', value: '1,000+', note: 'Soularc QR validation' },
    { label: 'B.Sc CS Score', value: '9.0', note: 'CGPA, Shivaji Univ.' },
  ],
}

export const educationData: EducationEntry[] = [
  {
    id: 'des-mca',
    degree: 'Master of Computer Applications (MCA)',
    institution: 'DES Pune University',
    location: 'Pune, Maharashtra',
    period: '2025 – 2027 (Expected)',
    detail: 'Coursework in distributed systems, backend services, and applied Generative AI.',
  },
  {
    id: 'shivaji-bcs',
    degree: 'Bachelor of Computer Science (BCS — Entire)',
    institution: 'The New College, Shivaji University',
    location: 'Maharashtra',
    period: 'Graduated',
    detail: 'Graduated with 9.0 CGPA across algorithms, SQL databases, operating systems, and C++/Java.',
  },
]

export const achievementsData: AchievementEntry[] = [
  {
    id: 'avishkar',
    title: 'State-Level Avishkar Research Convention Presenter',
    context: 'Maharashtra State Convention',
    detail: 'Presented original software architecture research and prototype work at the state convention.',
  },
  {
    id: 'promptopia',
    title: 'Promptopia AI Finalist',
    context: 'DES Pune University',
    detail: 'Reached the competition finals on structured prompting, reasoning chains, and LLM workflows.',
  },
  {
    id: 'placement-coord',
    title: 'Placement Coordinator Nominee & Peer Mentor',
    context: 'DES Pune University',
    detail: 'Nominated student coordinator supporting peer code reviews and campus hackathons.',
  },
]

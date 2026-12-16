import type {
  AchievementEntry,
  EducationEntry,
  PersonalInfo,
} from '../types/portfolio'

export const personalInfo: PersonalInfo = {
  name: 'Manish',
  fullName: 'Manish Pradeep Suryawanshi',
  shortName: 'Manish Suryawanshi',
  role: 'Full-Stack Software Developer & Generative AI Engineer',
  heroHeadline: "Hi, I'm Manish Suryawanshi",
  heroSummary:
    'I build sub-800ms RAG pipelines, offline-first POS platforms, and zero-downtime web systems.',
  availability: 'Open to Software & GenAI Roles',
  location: 'Pune, Maharashtra, India',
  timezone: 'Asia/Kolkata',
  email: 'manishsuryawanshi0918@gmail.com',
  phone: '+91-6362710856',
  githubUrl: 'https://github.com/ManishSuryawanshiCodes',
  linkedinUrl: 'https://linkedin.com/in/manish-suryawanshi-1831mp',
  formspreeId: 'xeevvznl',
  resumePath: '/assets/Manish_Suryawanshi_Resume.pdf',
  heroTelemetry: [
    { label: 'RAG Latency', value: '<800ms' },
    { label: 'Admin Overhead Cut', value: '40%' },
    { label: 'Soularc Capacity', value: '1,000+' },
    { label: 'B.Sc CS Score', value: '9.0 CGPA' },
  ],
}

export const educationData: EducationEntry[] = [
  {
    id: 'des-mca',
    degree: 'Master of Computer Applications (MCA)',
    institution: 'DES Pune University',
    location: 'Pune, Maharashtra',
    period: '2025 – 2027',
    detail: 'Focus on distributed systems, backend engineering, and applied Generative AI.',
  },
  {
    id: 'shivaji-bcs',
    degree: 'Bachelor of Computer Science (BCS — Entire)',
    institution: 'The New College, Shivaji University',
    location: 'Maharashtra',
    period: 'Graduated',
    detail: 'Graduated with 9.0 CGPA across algorithms, databases, and systems programming.',
  },
]

export const achievementsData: AchievementEntry[] = [
  {
    id: 'avishkar',
    title: 'State-Level Avishkar Research Convention Presenter',
    context: 'Maharashtra State Convention',
    detail:
      'Selected to represent DES Pune University and present original software architecture research.',
  },
  {
    id: 'promptopia',
    title: 'Promptopia AI Finalist',
    context: 'DES Pune University',
    detail:
      'Advanced to the competitive finals for structured prompt engineering, reasoning heuristics, and LLM orchestration.',
  },
  {
    id: 'placement-coord',
    title: 'Placement Coordinator Nominee & Tech Mentor',
    context: 'DES Pune University',
    detail:
      'Nominated student coordinator supporting peer technical mentorship and campus hackathon operations.',
  },
]

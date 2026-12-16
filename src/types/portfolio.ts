export type ProjectCategory =
  | 'All'
  | 'GenAI & RAG'
  | 'Production SaaS'
  | 'Mobile & AI'
  | 'Full-Stack'
  | 'Security'
  | 'Web Design'

export interface TelemetryMetric {
  label: string
  value: string
}

export interface PersonalInfo {
  name: string
  fullName: string
  shortName: string
  role: string
  heroHeadline: string
  heroSummary: string
  availability: string
  location: string
  timezone: string
  email: string
  phone: string
  githubUrl: string
  linkedinUrl: string
  formspreeId: string
  resumePath: string
  heroTelemetry: TelemetryMetric[]
}

export interface ExperienceEntry {
  id: string
  organization: string
  role: string
  period: string
  location: string
  summary: string
  highlights: string[]
  stack: string[]
  impactMetric: string
}

export interface EducationEntry {
  id: string
  degree: string
  institution: string
  location: string
  period: string
  detail: string
}

export interface AchievementEntry {
  id: string
  title: string
  context: string
  detail: string
}

export interface ArchitectureStep {
  stage: string
  detail: string
}

export interface FlagshipProject {
  id: string
  slug: string
  indexLabel: string
  title: string
  subtitle: string
  category: Exclude<ProjectCategory, 'All'>
  period: string
  metricBadge: string
  shortImpact: string
  summary: string
  problem: string
  architecture: ArchitectureStep[]
  highlights: string[]
  metrics: TelemetryMetric[]
  techStack: string[]
  githubUrl: string
  liveUrl?: string
}

export interface ArchiveProject {
  id: string
  indexLabel: string
  title: string
  category: Exclude<ProjectCategory, 'All'>
  summary: string
  techStack: string[]
  githubUrl: string
  liveUrl?: string
}

export interface SkillGroup {
  id: string
  category: string
  description: string
  skills: string[]
}

import type { SkillCategory } from "~/data/skillsTab.data"

// non-exported types
interface ProjectPlatform {
  label: string
  icon: string
  url: string
}

// exported types
export interface Link {
  icon: string
  title: string
  value: string
  targetId: string
}

export interface Social {
  icon: string
  link: string
}

export interface AboutTab {
  name: string
  value: string
  icon: string
}

export interface AboutInfo {
  avatar: string
  firstName: string
  lastName: string
  fullName: string
  email: string
  address: string
  phone: string
  jobs: string[]
  shortDescription: string
  description: string
  /** Toggle hero availability badge without touching components. */
  availableForWork?: boolean
}

export interface AboutBasicInfo {
  title: string
  subtitle: string
  icon: string
}

export interface AboutEducation {
  id: string
  title: string
  enterprise: string
  year: number
}

export interface AboutCertification {
  id: string
  title: string
  enterprise: string
  url: string
  year: number
}

export interface Experience {
  id: string
  title: string
  company: string
  /** Set when the company was a freelance client. */
  engagement?: "Freelance"
  location?: string
  /** Display period, e.g. "Mar 2025 – May 2025" */
  period: string
  stack?: string[]
  bullets: string[]
  /** Slugs of the visible projects behind this role, shown as links. */
  projectSlugs?: string[]
}

export interface Statistic {
  title: string
  subtitle?: string
  value: number
  icon: string
}

export interface Service {
  id: string
  icon: string
  title: string
  description: string
}

export interface Project {
  id: string
  title: string
  slug: string
  description: string
  imgs: string[]
  visible: boolean
  featured: boolean
  types: string[]
  tech: string[]
  show?: boolean
  platforms?: ProjectPlatform[]
  /** Shown when there is no public link (client NDA or offline). */
  status?: "private" | "offline"
}

export interface Skill {
  id: string
  name: string
  color: string
  /** Shown in the "Core stack" tab and listed first in the resume. */
  core?: boolean
  icon: string
  categories: SkillCategory[]
}

export interface Contact {
  id: string
  label: string
  headline: string
  icon: string
  color: string
  link: string
  isFeatured: boolean
}

export interface NavItem {
  label: string
  href: string
}

export interface Project {
  number: string
  title: string
  type: string
  url: string
  tech: string[]
  description: string
  features: string[]
  color: string
}

export interface WorkExperience {
  role: string
  company: string
  duration: string
  location: string
  tech: string[]
  description: string
  responsibilities: string[]
  highlights?: string[]
  products?: Array<{ name: string; url: string }>
}

export interface Skill {
  name: string
  level: number
  icon?: string
}

export interface SkillCategory {
  category: string
  skills: Skill[]
}

export interface Education {
  degree: string
  shortDegree: string
  institution: string
  location: string
  score: string
  scoreNum: number
  maxScore: number
  year: string
  duration: string
  type: string
  highlights: string[]
}

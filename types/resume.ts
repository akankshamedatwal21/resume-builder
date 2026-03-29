export type SectionType =
  | 'summary'
  | 'experience'
  | 'education'
  | 'skills'
  | 'projects'
  | 'certifications'
  | 'languages'
  | 'awards'
  | 'publications'
  | 'volunteer'
  | 'custom'

export type TemplateId = 'classic' | 'modern' | 'minimal' | 'executive' | 'creative'

export interface PersonalInfo {
  full_name: string
  email: string
  phone: string
  location: string
  website: string
  linkedin: string
  summary_headline: string
}

export interface ExperienceItem {
  id: string
  company: string
  position: string
  location: string
  start_date: string
  end_date: string
  is_current: boolean
  description: string
}

export interface EducationItem {
  id: string
  institution: string
  degree: string
  field: string
  location: string
  start_date: string
  end_date: string
  is_current: boolean
  gpa: string
  description: string
}

export interface SkillItem {
  id: string
  name: string
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert' | ''
}

export interface ProjectItem {
  id: string
  name: string
  url: string
  start_date: string
  end_date: string
  description: string
  technologies: string
}

export interface CertificationItem {
  id: string
  name: string
  issuer: string
  date: string
  expiry_date: string
  credential_id: string
  url: string
}

export interface LanguageItem {
  id: string
  language: string
  proficiency: 'elementary' | 'limited' | 'professional' | 'full_professional' | 'native' | ''
}

export interface AwardItem {
  id: string
  title: string
  issuer: string
  date: string
  description: string
}

export interface PublicationItem {
  id: string
  title: string
  publisher: string
  date: string
  url: string
  description: string
}

export interface VolunteerItem {
  id: string
  organization: string
  role: string
  start_date: string
  end_date: string
  is_current: boolean
  description: string
}

export interface CustomItem {
  id: string
  title: string
  subtitle: string
  date: string
  description: string
}

export type SectionContent =
  | ExperienceItem[]
  | EducationItem[]
  | SkillItem[]
  | ProjectItem[]
  | CertificationItem[]
  | LanguageItem[]
  | AwardItem[]
  | PublicationItem[]
  | VolunteerItem[]
  | CustomItem[]
  | string // for summary

export interface ResumeSection {
  id: string
  resume_id: string
  section_type: SectionType
  title: string
  order_index: number
  content: SectionContent
}

export interface Resume {
  id: string
  user_id: string
  title: string
  slug: string
  is_public: boolean
  template_id: TemplateId
  personal_info: PersonalInfo
  created_at: string
  updated_at: string
  resume_sections?: ResumeSection[]
}

export interface Profile {
  id: string
  full_name: string | null
  avatar_url: string | null
  created_at: string
}

export const DEFAULT_PERSONAL_INFO: PersonalInfo = {
  full_name: '',
  email: '',
  phone: '',
  location: '',
  website: '',
  linkedin: '',
  summary_headline: '',
}

export const SECTION_LABELS: Record<SectionType, string> = {
  summary: 'Professional Summary',
  experience: 'Work Experience',
  education: 'Education',
  skills: 'Skills',
  projects: 'Projects',
  certifications: 'Certifications',
  languages: 'Languages',
  awards: 'Awards & Honors',
  publications: 'Publications',
  volunteer: 'Volunteer Experience',
  custom: 'Custom Section',
}

export const DEFAULT_SECTIONS: Pick<ResumeSection, 'section_type' | 'title' | 'order_index' | 'content'>[] = [
  { section_type: 'summary', title: 'Professional Summary', order_index: 0, content: '' },
  { section_type: 'experience', title: 'Work Experience', order_index: 1, content: [] },
  { section_type: 'education', title: 'Education', order_index: 2, content: [] },
  { section_type: 'skills', title: 'Skills', order_index: 3, content: [] },
]

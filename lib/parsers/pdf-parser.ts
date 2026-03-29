import type { PersonalInfo, ExperienceItem, EducationItem, SkillItem, ResumeSection } from '@/types/resume'

// Simple regex-based extraction from plain text parsed from PDF
export interface ParsedResume {
  personal_info: Partial<PersonalInfo>
  sections: Omit<ResumeSection, 'id' | 'resume_id'>[]
}

function generateId() {
  return Math.random().toString(36).substring(2, 11)
}

function extractEmail(text: string): string {
  const match = text.match(/[\w.+-]+@[\w-]+\.[a-zA-Z]{2,}/)?.[0] ?? ''
  return match
}

function extractPhone(text: string): string {
  const match = text.match(/(\+?\d[\d\s\-().]{7,}\d)/)?.[0] ?? ''
  return match.trim()
}

function extractLinkedIn(text: string): string {
  const match = text.match(/linkedin\.com\/in\/[\w-]+/i)?.[0] ?? ''
  return match ? `https://${match}` : ''
}

function extractWebsite(text: string): string {
  const match = text.match(/https?:\/\/(?!linkedin)[^\s,]+/i)?.[0] ?? ''
  return match
}

function splitLines(text: string): string[] {
  return text.split(/\r?\n/).map(l => l.trim()).filter(Boolean)
}

// Very simple section header detection
const SECTION_PATTERNS: { type: string; patterns: RegExp[] }[] = [
  { type: 'experience', patterns: [/^(work\s+)?experience$/i, /^employment(\s+history)?$/i, /^professional\s+experience$/i] },
  { type: 'education', patterns: [/^education$/i, /^academic\s+background$/i] },
  { type: 'skills', patterns: [/^(technical\s+)?skills?$/i, /^core\s+competencies$/i, /^technologies$/i] },
  { type: 'summary', patterns: [/^(professional\s+)?(summary|profile|objective)$/i, /^about\s+me$/i] },
  { type: 'projects', patterns: [/^projects?$/i, /^personal\s+projects?$/i] },
  { type: 'certifications', patterns: [/^certifications?$/i, /^licenses?\s*(&|and)\s*certifications?$/i] },
  { type: 'languages', patterns: [/^languages?$/i] },
]

function detectSectionType(line: string) {
  for (const { type, patterns } of SECTION_PATTERNS) {
    if (patterns.some(p => p.test(line))) return type
  }
  return null
}

export function parseResumeText(text: string): ParsedResume {
  const lines = splitLines(text)

  const personal_info: Partial<PersonalInfo> = {
    email: extractEmail(text),
    phone: extractPhone(text),
    linkedin: extractLinkedIn(text),
    website: extractWebsite(text),
  }

  // First non-empty line is likely the name
  const firstLine = lines[0]
  if (firstLine && firstLine.length < 60 && !firstLine.includes('@')) {
    personal_info.full_name = firstLine
  }

  // Chunk text into sections
  const rawSections: { header: string; body: string[] }[] = []
  let currentHeader = 'intro'
  let currentBody: string[] = []

  for (const line of lines) {
    const sectionType = detectSectionType(line)
    if (sectionType) {
      if (currentBody.length > 0) {
        rawSections.push({ header: currentHeader, body: currentBody })
      }
      currentHeader = sectionType
      currentBody = []
    } else {
      currentBody.push(line)
    }
  }
  if (currentBody.length > 0) {
    rawSections.push({ header: currentHeader, body: currentBody })
  }

  const sections: Omit<ResumeSection, 'id' | 'resume_id'>[] = []
  let orderIndex = 0

  for (const raw of rawSections) {
    if (raw.header === 'intro') continue

    if (raw.header === 'summary') {
      sections.push({
        section_type: 'summary',
        title: 'Professional Summary',
        order_index: orderIndex++,
        content: raw.body.join(' '),
      })
    } else if (raw.header === 'skills') {
      const skills: SkillItem[] = raw.body
        .flatMap(l => l.split(/[,·•|]/))
        .map(s => s.trim())
        .filter(s => s.length > 0 && s.length < 50)
        .map(name => ({ id: generateId(), name, level: '' as const }))
      sections.push({
        section_type: 'skills',
        title: 'Skills',
        order_index: orderIndex++,
        content: skills,
      })
    } else if (raw.header === 'experience') {
      const items: ExperienceItem[] = []
      let current: Partial<ExperienceItem> | null = null
      const descLines: string[] = []

      for (const line of raw.body) {
        const dateRange = line.match(/(\w+\.?\s+\d{4}|\d{4})\s*[-–—]\s*(\w+\.?\s+\d{4}|present|current)/i)
        if (dateRange) {
          if (current) {
            current.description = descLines.join('\n')
            items.push({ id: generateId(), company: '', position: '', location: '', is_current: false, ...current } as ExperienceItem)
            descLines.length = 0
          }
          current = {
            start_date: dateRange[1],
            end_date: dateRange[2].toLowerCase() === 'present' || dateRange[2].toLowerCase() === 'current' ? '' : dateRange[2],
            is_current: /present|current/i.test(dateRange[2]),
          }
        } else if (current) {
          if (!current.position && line.length < 80) current.position = line
          else if (!current.company && line.length < 80) current.company = line
          else descLines.push(line)
        }
      }
      if (current) {
        current.description = descLines.join('\n')
        items.push({ id: generateId(), company: '', position: '', location: '', is_current: false, ...current } as ExperienceItem)
      }

      sections.push({
        section_type: 'experience',
        title: 'Work Experience',
        order_index: orderIndex++,
        content: items,
      })
    } else if (raw.header === 'education') {
      const items: EducationItem[] = raw.body.reduce((acc: EducationItem[], line, i) => {
        if (i % 3 === 0) {
          acc.push({
            id: generateId(),
            institution: line,
            degree: raw.body[i + 1] ?? '',
            field: '',
            location: '',
            start_date: '',
            end_date: raw.body[i + 2] ?? '',
            is_current: false,
            gpa: '',
            description: '',
          })
        }
        return acc
      }, [])
      sections.push({
        section_type: 'education',
        title: 'Education',
        order_index: orderIndex++,
        content: items,
      })
    } else {
      sections.push({
        section_type: 'custom',
        title: raw.header.charAt(0).toUpperCase() + raw.header.slice(1),
        order_index: orderIndex++,
        content: raw.body.map(line => ({
          id: generateId(),
          title: line,
          subtitle: '',
          date: '',
          description: '',
        })),
      })
    }
  }

  return { personal_info, sections }
}

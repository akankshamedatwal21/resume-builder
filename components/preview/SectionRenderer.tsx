import type {
  ResumeSection, SectionType,
  ExperienceItem, EducationItem, SkillItem, ProjectItem,
  CertificationItem, LanguageItem, AwardItem, PublicationItem,
  VolunteerItem, CustomItem
} from '@/types/resume'

interface Props {
  section: ResumeSection
  accentColor?: string
}

function formatDate(d: string) { return d || '' }
function dateRange(start: string, end: string, current: boolean) {
  return [start, current ? 'Present' : end].filter(Boolean).join(' – ')
}

function BulletText({ text }: { text: string }) {
  if (!text) return null
  const lines = text.split('\n').filter(Boolean)
  return (
    <ul className="mt-1 space-y-0.5">
      {lines.map((line, i) => (
        <li key={i} className="text-xs text-gray-600 leading-relaxed pl-3 relative before:absolute before:left-0 before:content-['•'] before:text-gray-400">
          {line.startsWith('•') || line.startsWith('-') ? line.slice(1).trim() : line}
        </li>
      ))}
    </ul>
  )
}

export function ExperienceSection({ items }: { items: ExperienceItem[] }) {
  return (
    <div className="space-y-3">
      {items.map(item => (
        <div key={item.id}>
          <div className="flex justify-between items-start gap-2 flex-wrap">
            <div>
              <p className="text-sm font-semibold text-gray-900">{item.position}</p>
              <p className="text-xs text-gray-600">{item.company}{item.location ? ` · ${item.location}` : ''}</p>
            </div>
            <p className="text-xs text-gray-400 flex-shrink-0">{dateRange(item.start_date, item.end_date, item.is_current)}</p>
          </div>
          <BulletText text={item.description} />
        </div>
      ))}
    </div>
  )
}

export function EducationSection({ items }: { items: EducationItem[] }) {
  return (
    <div className="space-y-3">
      {items.map(item => (
        <div key={item.id}>
          <div className="flex justify-between items-start gap-2 flex-wrap">
            <div>
              <p className="text-sm font-semibold text-gray-900">{item.institution}</p>
              <p className="text-xs text-gray-600">
                {[item.degree, item.field].filter(Boolean).join(', ')}
                {item.gpa ? ` · GPA: ${item.gpa}` : ''}
              </p>
            </div>
            <p className="text-xs text-gray-400 flex-shrink-0">{dateRange(item.start_date, item.end_date, item.is_current)}</p>
          </div>
          {item.description && <p className="text-xs text-gray-500 mt-1">{item.description}</p>}
        </div>
      ))}
    </div>
  )
}

export function SkillsSection({ items }: { items: SkillItem[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map(item => (
        <span key={item.id} className="bg-gray-100 text-gray-700 text-xs px-2 py-0.5 rounded-md">
          {item.name}{item.level ? ` · ${item.level}` : ''}
        </span>
      ))}
    </div>
  )
}

export function ProjectsSection({ items }: { items: ProjectItem[] }) {
  return (
    <div className="space-y-3">
      {items.map(item => (
        <div key={item.id}>
          <div className="flex items-center gap-2 flex-wrap">
            <p className="text-sm font-semibold text-gray-900">
              {item.url ? <a href={item.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{item.name}</a> : item.name}
            </p>
            {item.technologies && <span className="text-xs text-gray-400">{item.technologies}</span>}
            {(item.start_date || item.end_date) && (
              <span className="text-xs text-gray-400 ml-auto">{dateRange(item.start_date, item.end_date, false)}</span>
            )}
          </div>
          <BulletText text={item.description} />
        </div>
      ))}
    </div>
  )
}

export function CertificationsSection({ items }: { items: CertificationItem[] }) {
  return (
    <div className="space-y-2">
      {items.map(item => (
        <div key={item.id} className="flex justify-between items-start gap-2 flex-wrap">
          <div>
            <p className="text-sm font-semibold text-gray-900">{item.name}</p>
            <p className="text-xs text-gray-500">{item.issuer}{item.credential_id ? ` · ${item.credential_id}` : ''}</p>
          </div>
          <p className="text-xs text-gray-400 flex-shrink-0">{item.date}{item.expiry_date ? ` – ${item.expiry_date}` : ''}</p>
        </div>
      ))}
    </div>
  )
}

export function LanguagesSection({ items }: { items: LanguageItem[] }) {
  const LEVEL_LABELS: Record<string, string> = {
    elementary: 'Elementary', limited: 'Limited Working',
    professional: 'Professional', full_professional: 'Full Professional', native: 'Native'
  }
  return (
    <div className="flex flex-wrap gap-2">
      {items.map(item => (
        <span key={item.id} className="text-xs text-gray-700">
          {item.language}{item.proficiency ? ` (${LEVEL_LABELS[item.proficiency] ?? item.proficiency})` : ''}
        </span>
      ))}
    </div>
  )
}

export function AwardsSection({ items }: { items: AwardItem[] }) {
  return (
    <div className="space-y-2">
      {items.map(item => (
        <div key={item.id}>
          <div className="flex justify-between items-start gap-2 flex-wrap">
            <p className="text-sm font-semibold text-gray-900">{item.title}</p>
            <p className="text-xs text-gray-400">{item.date}</p>
          </div>
          {item.issuer && <p className="text-xs text-gray-500">{item.issuer}</p>}
          {item.description && <p className="text-xs text-gray-500 mt-0.5">{item.description}</p>}
        </div>
      ))}
    </div>
  )
}

export function PublicationsSection({ items }: { items: PublicationItem[] }) {
  return (
    <div className="space-y-2">
      {items.map(item => (
        <div key={item.id}>
          <div className="flex justify-between items-start gap-2 flex-wrap">
            <p className="text-sm font-semibold text-gray-900">
              {item.url ? <a href={item.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{item.title}</a> : item.title}
            </p>
            <p className="text-xs text-gray-400">{item.date}</p>
          </div>
          {item.publisher && <p className="text-xs text-gray-500">{item.publisher}</p>}
          {item.description && <p className="text-xs text-gray-500 mt-0.5">{item.description}</p>}
        </div>
      ))}
    </div>
  )
}

export function VolunteerSection({ items }: { items: VolunteerItem[] }) {
  return (
    <div className="space-y-3">
      {items.map(item => (
        <div key={item.id}>
          <div className="flex justify-between items-start gap-2 flex-wrap">
            <div>
              <p className="text-sm font-semibold text-gray-900">{item.role}</p>
              <p className="text-xs text-gray-600">{item.organization}</p>
            </div>
            <p className="text-xs text-gray-400">{dateRange(item.start_date, item.end_date, item.is_current)}</p>
          </div>
          <BulletText text={item.description} />
        </div>
      ))}
    </div>
  )
}

export function CustomSection({ items }: { items: CustomItem[] }) {
  return (
    <div className="space-y-2">
      {items.map(item => (
        <div key={item.id}>
          <div className="flex justify-between items-start gap-2 flex-wrap">
            <p className="text-sm font-semibold text-gray-900">{item.title}</p>
            {item.date && <p className="text-xs text-gray-400">{item.date}</p>}
          </div>
          {item.subtitle && <p className="text-xs text-gray-500">{item.subtitle}</p>}
          {item.description && <p className="text-xs text-gray-500 mt-0.5">{item.description}</p>}
        </div>
      ))}
    </div>
  )
}

export function renderSectionContent(section: ResumeSection) {
  switch (section.section_type as SectionType) {
    case 'summary':
      return <p className="text-xs text-gray-600 leading-relaxed">{section.content as string}</p>
    case 'experience':
      return <ExperienceSection items={section.content as ExperienceItem[]} />
    case 'education':
      return <EducationSection items={section.content as EducationItem[]} />
    case 'skills':
      return <SkillsSection items={section.content as SkillItem[]} />
    case 'projects':
      return <ProjectsSection items={section.content as ProjectItem[]} />
    case 'certifications':
      return <CertificationsSection items={section.content as CertificationItem[]} />
    case 'languages':
      return <LanguagesSection items={section.content as LanguageItem[]} />
    case 'awards':
      return <AwardsSection items={section.content as AwardItem[]} />
    case 'publications':
      return <PublicationsSection items={section.content as PublicationItem[]} />
    case 'volunteer':
      return <VolunteerSection items={section.content as VolunteerItem[]} />
    case 'custom':
      return <CustomSection items={section.content as CustomItem[]} />
    default:
      return null
  }
}

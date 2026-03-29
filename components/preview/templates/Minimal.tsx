import type { Resume, ResumeSection } from '@/types/resume'
import { renderSectionContent } from '../SectionRenderer'

interface Props { resume: Resume; sections: ResumeSection[]; printMode?: boolean }

export default function MinimalTemplate({ resume, sections }: Props) {
  const { personal_info: p } = resume

  return (
    <div className="bg-white shadow-sm min-h-[1056px] px-12 py-10" style={{ fontFamily: 'system-ui, sans-serif' }}>
      {/* Minimal header */}
      <div className="mb-8">
        <h1 className="text-2xl font-light text-gray-900 tracking-tight">{p.full_name || 'Your Name'}</h1>
        {p.summary_headline && <p className="text-sm text-gray-400 mt-0.5">{p.summary_headline}</p>}
        <div className="flex flex-wrap gap-x-4 gap-y-0.5 mt-3 text-xs text-gray-400">
          {p.email && <span>{p.email}</span>}
          {p.phone && <span>{p.phone}</span>}
          {p.location && <span>{p.location}</span>}
          {p.website && <a href={p.website} className="hover:text-gray-600">{p.website.replace(/^https?:\/\//, '')}</a>}
          {p.linkedin && <a href={p.linkedin} className="hover:text-gray-600">{p.linkedin.replace(/^https?:\/\//, '')}</a>}
        </div>
        <div className="mt-4 h-px bg-gray-100" />
      </div>

      {/* Sections */}
      <div className="space-y-6">
        {sections.map(section => (
          <div key={section.id} className="grid grid-cols-[140px_1fr] gap-6">
            <div className="pt-0.5">
              <p className="text-xs text-gray-400 uppercase tracking-widest font-medium leading-tight">{section.title}</p>
            </div>
            <div>{renderSectionContent(section)}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

import type { Resume, ResumeSection } from '@/types/resume'
import { renderSectionContent } from '../SectionRenderer'

interface Props { resume: Resume; sections: ResumeSection[]; printMode?: boolean }

export default function ModernTemplate({ resume, sections }: Props) {
  const { personal_info: p } = resume

  return (
    <div className="bg-white shadow-sm min-h-[1056px]" style={{ fontFamily: 'system-ui, sans-serif' }}>
      {/* Colored header */}
      <div className="bg-blue-600 text-white px-10 pt-8 pb-6">
        <h1 className="text-3xl font-bold tracking-tight">{p.full_name || 'Your Name'}</h1>
        {p.summary_headline && <p className="text-blue-100 mt-1 text-sm">{p.summary_headline}</p>}
        <div className="flex flex-wrap gap-x-5 gap-y-1 mt-4 text-xs text-blue-100">
          {p.email && <span>{p.email}</span>}
          {p.phone && <span>{p.phone}</span>}
          {p.location && <span>{p.location}</span>}
          {p.website && <a href={p.website} className="hover:text-white">{p.website.replace(/^https?:\/\//, '')}</a>}
          {p.linkedin && <a href={p.linkedin} className="hover:text-white">{p.linkedin.replace(/^https?:\/\//, '')}</a>}
        </div>
      </div>

      {/* Sections */}
      <div className="px-10 py-6 space-y-5">
        {sections.map(section => (
          <div key={section.id}>
            <h2 className="text-sm font-bold text-blue-600 uppercase tracking-wider mb-2 flex items-center gap-2">
              <span className="flex-1">{section.title}</span>
              <span className="flex-1 h-px bg-blue-100" />
            </h2>
            {renderSectionContent(section)}
          </div>
        ))}
      </div>
    </div>
  )
}

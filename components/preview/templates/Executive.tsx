import type { Resume, ResumeSection } from '@/types/resume'
import { renderSectionContent } from '../SectionRenderer'

interface Props { resume: Resume; sections: ResumeSection[]; printMode?: boolean }

export default function ExecutiveTemplate({ resume, sections }: Props) {
  const { personal_info: p } = resume

  return (
    <div className="bg-white shadow-sm min-h-[1056px]" style={{ fontFamily: 'Georgia, serif' }}>
      {/* Bold executive header */}
      <div className="px-10 pt-8 pb-5 text-center border-b-4 border-gray-900">
        <h1 className="text-4xl font-bold text-gray-900 tracking-tight uppercase">{p.full_name || 'Your Name'}</h1>
        {p.summary_headline && <p className="text-sm text-gray-600 mt-2 italic">{p.summary_headline}</p>}
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-0.5 mt-3 text-xs text-gray-600">
          {p.email && <span>{p.email}</span>}
          {p.phone && <span>· {p.phone}</span>}
          {p.location && <span>· {p.location}</span>}
          {p.website && <a href={p.website} className="hover:underline">· {p.website.replace(/^https?:\/\//, '')}</a>}
          {p.linkedin && <a href={p.linkedin} className="hover:underline">· {p.linkedin.replace(/^https?:\/\//, '')}</a>}
        </div>
      </div>

      {/* Sections */}
      <div className="px-10 py-6 space-y-5">
        {sections.map(section => (
          <div key={section.id}>
            <div className="flex items-center gap-3 mb-2">
              <h2 className="text-sm font-bold text-gray-900 uppercase tracking-widest whitespace-nowrap">
                {section.title}
              </h2>
              <div className="flex-1 h-0.5 bg-gray-900" />
            </div>
            {renderSectionContent(section)}
          </div>
        ))}
      </div>
    </div>
  )
}

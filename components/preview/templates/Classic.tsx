import type { Resume, ResumeSection } from '@/types/resume'
import { renderSectionContent } from '../SectionRenderer'

interface Props { resume: Resume; sections: ResumeSection[]; printMode?: boolean }

export default function ClassicTemplate({ resume, sections }: Props) {
  const { personal_info: p } = resume

  return (
    <div className="bg-white shadow-sm text-gray-900 font-serif min-h-[1056px]" style={{ fontFamily: 'Georgia, serif' }}>
      {/* Header */}
      <div className="px-10 pt-8 pb-6 border-b-2 border-gray-800">
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">{p.full_name || 'Your Name'}</h1>
        {p.summary_headline && <p className="text-base text-gray-600 mt-1">{p.summary_headline}</p>}
        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-xs text-gray-600">
          {p.email && <span>{p.email}</span>}
          {p.phone && <span>{p.phone}</span>}
          {p.location && <span>{p.location}</span>}
          {p.website && <a href={p.website} className="hover:underline">{p.website.replace(/^https?:\/\//, '')}</a>}
          {p.linkedin && <a href={p.linkedin} className="hover:underline">{p.linkedin.replace(/^https?:\/\//, '')}</a>}
        </div>
      </div>

      {/* Sections */}
      <div className="px-10 py-6 space-y-5">
        {sections.map(section => (
          <div key={section.id}>
            <h2 className="text-xs font-bold text-gray-900 uppercase tracking-widest mb-2 pb-0.5 border-b border-gray-300">
              {section.title}
            </h2>
            {renderSectionContent(section)}
          </div>
        ))}
      </div>
    </div>
  )
}

import type { Resume, ResumeSection, SectionType } from '@/types/resume'
import { renderSectionContent } from '../SectionRenderer'

interface Props { resume: Resume; sections: ResumeSection[]; printMode?: boolean }

// Sections that go in the sidebar (narrower info)
const SIDEBAR_TYPES: SectionType[] = ['skills', 'languages', 'certifications', 'awards']

export default function CreativeTemplate({ resume, sections }: Props) {
  const { personal_info: p } = resume

  const sidebarSections = sections.filter(s => SIDEBAR_TYPES.includes(s.section_type as SectionType))
  const mainSections = sections.filter(s => !SIDEBAR_TYPES.includes(s.section_type as SectionType))

  return (
    <div className="bg-white shadow-sm min-h-[1056px] flex" style={{ fontFamily: 'system-ui, sans-serif' }}>
      {/* Sidebar */}
      <div className="w-[220px] flex-shrink-0 bg-violet-700 text-white px-5 py-8 flex flex-col">
        {/* Name */}
        <div className="mb-6">
          <h1 className="text-xl font-bold leading-tight">{p.full_name || 'Your Name'}</h1>
          {p.summary_headline && <p className="text-violet-200 text-xs mt-1">{p.summary_headline}</p>}
        </div>

        {/* Contact */}
        <div className="mb-6 space-y-1.5">
          <h3 className="text-xs font-bold text-violet-200 uppercase tracking-widest mb-2">Contact</h3>
          {p.email && <p className="text-xs text-violet-100 break-all">{p.email}</p>}
          {p.phone && <p className="text-xs text-violet-100">{p.phone}</p>}
          {p.location && <p className="text-xs text-violet-100">{p.location}</p>}
          {p.website && <a href={p.website} className="text-xs text-violet-200 hover:text-white block break-all">{p.website.replace(/^https?:\/\//, '')}</a>}
          {p.linkedin && <a href={p.linkedin} className="text-xs text-violet-200 hover:text-white block break-all">{p.linkedin.replace(/^https?:\/\//, '')}</a>}
        </div>

        {/* Sidebar sections */}
        {sidebarSections.map(section => (
          <div key={section.id} className="mb-5">
            <h3 className="text-xs font-bold text-violet-200 uppercase tracking-widest mb-2">{section.title}</h3>
            <div className="text-white [&_.bg-gray-100]:bg-violet-600 [&_.text-gray-700]:text-violet-100 [&_.text-gray-600]:text-violet-100 [&_.text-gray-400]:text-violet-300 [&_.text-gray-900]:text-white [&_.text-gray-500]:text-violet-200">
              {renderSectionContent(section)}
            </div>
          </div>
        ))}
      </div>

      {/* Main content */}
      <div className="flex-1 px-8 py-8 space-y-5 overflow-hidden">
        {mainSections.map(section => (
          <div key={section.id}>
            <h2 className="text-sm font-bold text-violet-700 uppercase tracking-wider mb-2 pb-1 border-b border-violet-200">
              {section.title}
            </h2>
            {renderSectionContent(section)}
          </div>
        ))}
      </div>
    </div>
  )
}

'use client'

import { useState } from 'react'
import PersonalInfoForm from './PersonalInfoForm'
import SectionList from './SectionList'
import type { Resume, ResumeSection, PersonalInfo } from '@/types/resume'
import { UserIcon, LayoutListIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Props {
  resume: Resume
  sections: ResumeSection[]
  onPersonalInfoChange: (info: PersonalInfo) => void
  onSectionChange: (section: ResumeSection) => void
  onSectionsReorder: (sections: ResumeSection[]) => void
  onAddSection: (section: Omit<ResumeSection, 'id'>) => void
  onDeleteSection: (id: string) => void
}

type Tab = 'info' | 'sections'

export default function EditorPanel({
  resume,
  sections,
  onPersonalInfoChange,
  onSectionChange,
  onSectionsReorder,
  onAddSection,
  onDeleteSection,
}: Props) {
  const [tab, setTab] = useState<Tab>('info')

  return (
    <div className="flex flex-col h-full">
      {/* Tab bar */}
      <div className="flex border-b border-gray-200 flex-shrink-0">
        <button
          onClick={() => setTab('info')}
          className={cn(
            'flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium transition-colors border-b-2',
            tab === 'info'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          )}
        >
          <UserIcon className="w-4 h-4" />
          Personal Info
        </button>
        <button
          onClick={() => setTab('sections')}
          className={cn(
            'flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium transition-colors border-b-2',
            tab === 'sections'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          )}
        >
          <LayoutListIcon className="w-4 h-4" />
          Sections
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {tab === 'info' ? (
          <PersonalInfoForm
            info={resume.personal_info}
            onChange={onPersonalInfoChange}
          />
        ) : (
          <SectionList
            resumeId={resume.id}
            sections={sections}
            onChange={onSectionChange}
            onReorder={onSectionsReorder}
            onAdd={onAddSection}
            onDelete={onDeleteSection}
          />
        )}
      </div>
    </div>
  )
}

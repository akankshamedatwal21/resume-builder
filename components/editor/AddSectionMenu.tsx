'use client'

import { useState } from 'react'
import { PlusIcon } from 'lucide-react'
import { SECTION_LABELS, type SectionType, type ResumeSection } from '@/types/resume'

const ALL_SECTION_TYPES: SectionType[] = [
  'summary', 'experience', 'education', 'skills', 'projects',
  'certifications', 'languages', 'awards', 'publications', 'volunteer', 'custom'
]

function defaultContent(type: SectionType) {
  if (type === 'summary') return ''
  return []
}

interface Props {
  resumeId: string
  existingTypes: SectionType[]
  nextIndex: number
  onAdd: (section: Omit<ResumeSection, 'id'>) => void
}

export default function AddSectionMenu({ resumeId, existingTypes, nextIndex, onAdd }: Props) {
  const [open, setOpen] = useState(false)

  function handleAdd(type: SectionType) {
    onAdd({
      resume_id: resumeId,
      section_type: type,
      title: SECTION_LABELS[type],
      order_index: nextIndex,
      content: defaultContent(type),
    })
    setOpen(false)
  }

  return (
    <div className="relative mt-2">
      <button
        onClick={() => setOpen(v => !v)}
        className="w-full flex items-center justify-center gap-2 border-2 border-dashed border-gray-200 rounded-xl py-3 text-sm text-gray-400 hover:border-blue-400 hover:text-blue-500 transition-colors"
      >
        <PlusIcon className="w-4 h-4" />
        Add section
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute bottom-full mb-2 left-0 right-0 bg-white border border-gray-200 rounded-xl shadow-lg z-20 py-2 max-h-64 overflow-y-auto">
            {ALL_SECTION_TYPES.map(type => (
              <button
                key={type}
                onClick={() => handleAdd(type)}
                className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center justify-between"
              >
                {SECTION_LABELS[type]}
                {existingTypes.includes(type) && type !== 'custom' && (
                  <span className="text-xs text-gray-400">Added</span>
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

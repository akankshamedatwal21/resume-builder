'use client'

import { useState } from 'react'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { GripVerticalIcon, ChevronDownIcon, ChevronUpIcon, Trash2Icon } from 'lucide-react'
import SectionForm from './SectionForm'
import type { ResumeSection } from '@/types/resume'
import { cn } from '@/lib/utils'

interface Props {
  section: ResumeSection
  onChange: (section: ResumeSection) => void
  onDelete: (id: string) => void
}

export default function SectionItem({ section, onChange, onDelete }: Props) {
  const [expanded, setExpanded] = useState(true)
  const [confirmDelete, setConfirmDelete] = useState(false)

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: section.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn('border border-gray-200 rounded-xl bg-white overflow-hidden', isDragging && 'shadow-lg')}
    >
      {/* Header */}
      <div className="flex items-center gap-2 px-3 py-2.5 bg-gray-50">
        <button
          {...attributes}
          {...listeners}
          className="text-gray-300 hover:text-gray-500 cursor-grab active:cursor-grabbing flex-shrink-0 touch-none"
        >
          <GripVerticalIcon className="w-4 h-4" />
        </button>

        <input
          value={section.title}
          onChange={e => onChange({ ...section, title: e.target.value })}
          className="flex-1 text-sm font-medium text-gray-800 bg-transparent border-none focus:outline-none focus:ring-1 focus:ring-blue-400 rounded px-1 min-w-0"
        />

        <div className="flex items-center gap-1 flex-shrink-0">
          {confirmDelete ? (
            <>
              <button
                onClick={() => onDelete(section.id)}
                className="text-xs text-red-600 border border-red-200 rounded px-2 py-0.5 hover:bg-red-50"
              >
                Delete
              </button>
              <button
                onClick={() => setConfirmDelete(false)}
                className="text-xs text-gray-500 border border-gray-200 rounded px-2 py-0.5 hover:bg-gray-50"
              >
                Cancel
              </button>
            </>
          ) : (
            <button
              onClick={() => setConfirmDelete(true)}
              className="text-gray-300 hover:text-red-400 transition-colors"
            >
              <Trash2Icon className="w-4 h-4" />
            </button>
          )}
          <button onClick={() => setExpanded(v => !v)} className="text-gray-400 hover:text-gray-600">
            {expanded ? <ChevronUpIcon className="w-4 h-4" /> : <ChevronDownIcon className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Form */}
      {expanded && (
        <div className="p-3 border-t border-gray-100">
          <SectionForm section={section} onChange={onChange} />
        </div>
      )}
    </div>
  )
}

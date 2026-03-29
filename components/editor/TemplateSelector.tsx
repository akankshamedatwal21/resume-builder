'use client'

import { useState } from 'react'
import { LayoutTemplateIcon, CheckIcon } from 'lucide-react'
import type { TemplateId } from '@/types/resume'
import { cn } from '@/lib/utils'

const TEMPLATES: { id: TemplateId; name: string; description: string }[] = [
  { id: 'classic', name: 'Classic', description: 'Traditional two-column, professional' },
  { id: 'modern', name: 'Modern', description: 'Clean single-column, accent header' },
  { id: 'minimal', name: 'Minimal', description: 'Ultra-clean, lots of whitespace' },
  { id: 'executive', name: 'Executive', description: 'Bold header, formal dividers' },
  { id: 'creative', name: 'Creative', description: 'Sidebar layout, colored panel' },
]

interface Props {
  current: TemplateId
  onChange: (id: TemplateId) => void
}

export default function TemplateSelector({ current, onChange }: Props) {
  const [open, setOpen] = useState(false)

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(v => !v)}
        className="flex items-center gap-1.5 border border-gray-200 rounded-lg px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50 transition-colors"
      >
        <LayoutTemplateIcon className="w-3.5 h-3.5" />
        Template
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute right-0 mt-2 w-56 bg-white border border-gray-200 rounded-xl shadow-lg z-20 py-1.5">
            {TEMPLATES.map(t => (
              <button
                key={t.id}
                onClick={() => { onChange(t.id); setOpen(false) }}
                className={cn(
                  'w-full flex items-start gap-3 px-3 py-2 text-left hover:bg-gray-50 transition-colors',
                  current === t.id && 'bg-blue-50'
                )}
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800">{t.name}</p>
                  <p className="text-xs text-gray-400">{t.description}</p>
                </div>
                {current === t.id && <CheckIcon className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

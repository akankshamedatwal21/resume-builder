'use client'

import ItemListForm from './ItemListForm'
import type { LanguageItem } from '@/types/resume'

function newItem(): LanguageItem {
  return { id: Math.random().toString(36).slice(2), language: '', proficiency: '' }
}

const LEVELS: { value: LanguageItem['proficiency']; label: string }[] = [
  { value: '', label: 'No level' },
  { value: 'elementary', label: 'Elementary' },
  { value: 'limited', label: 'Limited Working' },
  { value: 'professional', label: 'Professional Working' },
  { value: 'full_professional', label: 'Full Professional' },
  { value: 'native', label: 'Native / Bilingual' },
]

interface Props { content: LanguageItem[]; onChange: (c: LanguageItem[]) => void }

export default function LanguagesForm({ content, onChange }: Props) {
  return (
    <ItemListForm
      items={content}
      onChange={onChange}
      createNew={newItem}
      getLabel={i => i.language}
      addLabel="Add language"
      renderFields={(item, update) => (
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block text-xs text-gray-500 mb-0.5">Language</label>
            <input
              value={item.language}
              onChange={e => update({ ...item, language: e.target.value })}
              placeholder="Spanish"
              className="w-full border border-gray-200 rounded-md px-2.5 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-blue-400"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-0.5">Proficiency</label>
            <select
              value={item.proficiency}
              onChange={e => update({ ...item, proficiency: e.target.value as LanguageItem['proficiency'] })}
              className="w-full border border-gray-200 rounded-md px-2 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-blue-400 bg-white"
            >
              {LEVELS.map(l => <option key={l.value} value={l.value}>{l.label}</option>)}
            </select>
          </div>
        </div>
      )}
    />
  )
}

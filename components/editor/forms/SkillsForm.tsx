'use client'

import ItemListForm from './ItemListForm'
import type { SkillItem } from '@/types/resume'

function newItem(): SkillItem {
  return { id: Math.random().toString(36).slice(2), name: '', level: '' }
}

const LEVELS = ['', 'beginner', 'intermediate', 'advanced', 'expert'] as const

interface Props { content: SkillItem[]; onChange: (c: SkillItem[]) => void }

export default function SkillsForm({ content, onChange }: Props) {
  return (
    <ItemListForm
      items={content}
      onChange={onChange}
      createNew={newItem}
      getLabel={i => i.name}
      addLabel="Add skill"
      renderFields={(item, update) => (
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block text-xs text-gray-500 mb-0.5">Skill</label>
            <input
              value={item.name}
              onChange={e => update({ ...item, name: e.target.value })}
              placeholder="TypeScript"
              className="w-full border border-gray-200 rounded-md px-2.5 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-blue-400"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-0.5">Level (optional)</label>
            <select
              value={item.level}
              onChange={e => update({ ...item, level: e.target.value as SkillItem['level'] })}
              className="w-full border border-gray-200 rounded-md px-2 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-blue-400 bg-white"
            >
              {LEVELS.map(l => (
                <option key={l} value={l}>{l ? l.charAt(0).toUpperCase() + l.slice(1) : 'No level'}</option>
              ))}
            </select>
          </div>
        </div>
      )}
    />
  )
}

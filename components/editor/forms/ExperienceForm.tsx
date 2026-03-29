'use client'

import ItemListForm from './ItemListForm'
import FieldRow from './FieldRow'
import type { ExperienceItem } from '@/types/resume'

function newItem(): ExperienceItem {
  return { id: Math.random().toString(36).slice(2), company: '', position: '', location: '', start_date: '', end_date: '', is_current: false, description: '' }
}

interface Props { content: ExperienceItem[]; onChange: (c: ExperienceItem[]) => void }

export default function ExperienceForm({ content, onChange }: Props) {
  return (
    <ItemListForm
      items={content}
      onChange={onChange}
      createNew={newItem}
      getLabel={i => i.position || i.company}
      addLabel="Add experience"
      renderFields={(item, update) => (
        <>
          <div className="grid grid-cols-2 gap-2">
            <FieldRow label="Job Title" value={item.position} onChange={v => update({ ...item, position: v })} placeholder="Software Engineer" />
            <FieldRow label="Company" value={item.company} onChange={v => update({ ...item, company: v })} placeholder="Acme Corp" />
          </div>
          <FieldRow label="Location" value={item.location} onChange={v => update({ ...item, location: v })} placeholder="San Francisco, CA" />
          <div className="grid grid-cols-2 gap-2">
            <FieldRow label="Start Date" value={item.start_date} onChange={v => update({ ...item, start_date: v })} placeholder="Jan 2022" />
            <div>
              <FieldRow label="End Date" value={item.is_current ? '' : item.end_date} onChange={v => update({ ...item, end_date: v })} placeholder="Dec 2024" />
              <label className="flex items-center gap-1 mt-1 text-xs text-gray-500 cursor-pointer">
                <input type="checkbox" checked={item.is_current} onChange={e => update({ ...item, is_current: e.target.checked, end_date: '' })} className="rounded" />
                Present
              </label>
            </div>
          </div>
          <FieldRow label="Description" value={item.description} onChange={v => update({ ...item, description: v })} placeholder="• Led development of…&#10;• Improved performance by…" multiline rows={4} />
        </>
      )}
    />
  )
}

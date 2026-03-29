'use client'

import ItemListForm from './ItemListForm'
import FieldRow from './FieldRow'
import type { VolunteerItem } from '@/types/resume'

function newItem(): VolunteerItem {
  return { id: Math.random().toString(36).slice(2), organization: '', role: '', start_date: '', end_date: '', is_current: false, description: '' }
}

interface Props { content: VolunteerItem[]; onChange: (c: VolunteerItem[]) => void }

export default function VolunteerForm({ content, onChange }: Props) {
  return (
    <ItemListForm
      items={content}
      onChange={onChange}
      createNew={newItem}
      getLabel={i => i.organization || i.role}
      addLabel="Add volunteer experience"
      renderFields={(item, update) => (
        <>
          <div className="grid grid-cols-2 gap-2">
            <FieldRow label="Role" value={item.role} onChange={v => update({ ...item, role: v })} placeholder="Mentor" />
            <FieldRow label="Organization" value={item.organization} onChange={v => update({ ...item, organization: v })} placeholder="Code.org" />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <FieldRow label="Start Date" value={item.start_date} onChange={v => update({ ...item, start_date: v })} placeholder="Jan 2023" />
            <div>
              <FieldRow label="End Date" value={item.is_current ? '' : item.end_date} onChange={v => update({ ...item, end_date: v })} placeholder="Present" />
              <label className="flex items-center gap-1 mt-1 text-xs text-gray-500 cursor-pointer">
                <input type="checkbox" checked={item.is_current} onChange={e => update({ ...item, is_current: e.target.checked, end_date: '' })} className="rounded" />
                Present
              </label>
            </div>
          </div>
          <FieldRow label="Description" value={item.description} onChange={v => update({ ...item, description: v })} multiline rows={3} />
        </>
      )}
    />
  )
}

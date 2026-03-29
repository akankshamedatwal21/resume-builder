'use client'

import ItemListForm from './ItemListForm'
import FieldRow from './FieldRow'
import type { EducationItem } from '@/types/resume'

function newItem(): EducationItem {
  return { id: Math.random().toString(36).slice(2), institution: '', degree: '', field: '', location: '', start_date: '', end_date: '', is_current: false, gpa: '', description: '' }
}

interface Props { content: EducationItem[]; onChange: (c: EducationItem[]) => void }

export default function EducationForm({ content, onChange }: Props) {
  return (
    <ItemListForm
      items={content}
      onChange={onChange}
      createNew={newItem}
      getLabel={i => i.institution || i.degree}
      addLabel="Add education"
      renderFields={(item, update) => (
        <>
          <FieldRow label="Institution" value={item.institution} onChange={v => update({ ...item, institution: v })} placeholder="MIT" />
          <div className="grid grid-cols-2 gap-2">
            <FieldRow label="Degree" value={item.degree} onChange={v => update({ ...item, degree: v })} placeholder="Bachelor's" />
            <FieldRow label="Field of Study" value={item.field} onChange={v => update({ ...item, field: v })} placeholder="Computer Science" />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <FieldRow label="Start Date" value={item.start_date} onChange={v => update({ ...item, start_date: v })} placeholder="Sep 2018" />
            <div>
              <FieldRow label="End Date" value={item.is_current ? '' : item.end_date} onChange={v => update({ ...item, end_date: v })} placeholder="Jun 2022" />
              <label className="flex items-center gap-1 mt-1 text-xs text-gray-500 cursor-pointer">
                <input type="checkbox" checked={item.is_current} onChange={e => update({ ...item, is_current: e.target.checked, end_date: '' })} className="rounded" />
                Present
              </label>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <FieldRow label="GPA" value={item.gpa} onChange={v => update({ ...item, gpa: v })} placeholder="3.9" />
            <FieldRow label="Location" value={item.location} onChange={v => update({ ...item, location: v })} placeholder="Cambridge, MA" />
          </div>
          <FieldRow label="Additional Info" value={item.description} onChange={v => update({ ...item, description: v })} placeholder="Relevant courses, honors…" multiline />
        </>
      )}
    />
  )
}

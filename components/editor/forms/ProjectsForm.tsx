'use client'

import ItemListForm from './ItemListForm'
import FieldRow from './FieldRow'
import type { ProjectItem } from '@/types/resume'

function newItem(): ProjectItem {
  return { id: Math.random().toString(36).slice(2), name: '', url: '', start_date: '', end_date: '', description: '', technologies: '' }
}

interface Props { content: ProjectItem[]; onChange: (c: ProjectItem[]) => void }

export default function ProjectsForm({ content, onChange }: Props) {
  return (
    <ItemListForm
      items={content}
      onChange={onChange}
      createNew={newItem}
      getLabel={i => i.name}
      addLabel="Add project"
      renderFields={(item, update) => (
        <>
          <FieldRow label="Project Name" value={item.name} onChange={v => update({ ...item, name: v })} placeholder="My Awesome App" />
          <FieldRow label="URL" value={item.url} onChange={v => update({ ...item, url: v })} placeholder="https://github.com/…" type="url" />
          <div className="grid grid-cols-2 gap-2">
            <FieldRow label="Start Date" value={item.start_date} onChange={v => update({ ...item, start_date: v })} placeholder="Jan 2024" />
            <FieldRow label="End Date" value={item.end_date} onChange={v => update({ ...item, end_date: v })} placeholder="Mar 2024" />
          </div>
          <FieldRow label="Technologies" value={item.technologies} onChange={v => update({ ...item, technologies: v })} placeholder="React, Node.js, PostgreSQL" />
          <FieldRow label="Description" value={item.description} onChange={v => update({ ...item, description: v })} placeholder="Brief description of the project…" multiline rows={3} />
        </>
      )}
    />
  )
}

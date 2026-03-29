'use client'

import ItemListForm from './ItemListForm'
import FieldRow from './FieldRow'
import type { PublicationItem } from '@/types/resume'

function newItem(): PublicationItem {
  return { id: Math.random().toString(36).slice(2), title: '', publisher: '', date: '', url: '', description: '' }
}

interface Props { content: PublicationItem[]; onChange: (c: PublicationItem[]) => void }

export default function PublicationsForm({ content, onChange }: Props) {
  return (
    <ItemListForm
      items={content}
      onChange={onChange}
      createNew={newItem}
      getLabel={i => i.title}
      addLabel="Add publication"
      renderFields={(item, update) => (
        <>
          <FieldRow label="Title" value={item.title} onChange={v => update({ ...item, title: v })} placeholder="My Research Paper" />
          <div className="grid grid-cols-2 gap-2">
            <FieldRow label="Publisher" value={item.publisher} onChange={v => update({ ...item, publisher: v })} placeholder="IEEE" />
            <FieldRow label="Date" value={item.date} onChange={v => update({ ...item, date: v })} placeholder="Mar 2024" />
          </div>
          <FieldRow label="URL" value={item.url} onChange={v => update({ ...item, url: v })} type="url" placeholder="https://…" />
          <FieldRow label="Description" value={item.description} onChange={v => update({ ...item, description: v })} multiline rows={2} />
        </>
      )}
    />
  )
}

'use client'

import ItemListForm from './ItemListForm'
import FieldRow from './FieldRow'
import type { CustomItem } from '@/types/resume'

function newItem(): CustomItem {
  return { id: Math.random().toString(36).slice(2), title: '', subtitle: '', date: '', description: '' }
}

interface Props { content: CustomItem[]; onChange: (c: CustomItem[]) => void }

export default function CustomForm({ content, onChange }: Props) {
  return (
    <ItemListForm
      items={content}
      onChange={onChange}
      createNew={newItem}
      getLabel={i => i.title}
      addLabel="Add item"
      renderFields={(item, update) => (
        <>
          <div className="grid grid-cols-2 gap-2">
            <FieldRow label="Title" value={item.title} onChange={v => update({ ...item, title: v })} placeholder="Title" />
            <FieldRow label="Subtitle" value={item.subtitle} onChange={v => update({ ...item, subtitle: v })} placeholder="Subtitle" />
          </div>
          <FieldRow label="Date" value={item.date} onChange={v => update({ ...item, date: v })} placeholder="2024" />
          <FieldRow label="Description" value={item.description} onChange={v => update({ ...item, description: v })} multiline rows={3} />
        </>
      )}
    />
  )
}

'use client'

import ItemListForm from './ItemListForm'
import FieldRow from './FieldRow'
import type { AwardItem } from '@/types/resume'

function newItem(): AwardItem {
  return { id: Math.random().toString(36).slice(2), title: '', issuer: '', date: '', description: '' }
}

interface Props { content: AwardItem[]; onChange: (c: AwardItem[]) => void }

export default function AwardsForm({ content, onChange }: Props) {
  return (
    <ItemListForm
      items={content}
      onChange={onChange}
      createNew={newItem}
      getLabel={i => i.title}
      addLabel="Add award"
      renderFields={(item, update) => (
        <>
          <FieldRow label="Award Title" value={item.title} onChange={v => update({ ...item, title: v })} placeholder="Employee of the Year" />
          <div className="grid grid-cols-2 gap-2">
            <FieldRow label="Issuer" value={item.issuer} onChange={v => update({ ...item, issuer: v })} placeholder="Acme Corp" />
            <FieldRow label="Date" value={item.date} onChange={v => update({ ...item, date: v })} placeholder="Dec 2023" />
          </div>
          <FieldRow label="Description" value={item.description} onChange={v => update({ ...item, description: v })} multiline rows={2} />
        </>
      )}
    />
  )
}

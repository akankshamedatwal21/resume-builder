'use client'

import ItemListForm from './ItemListForm'
import FieldRow from './FieldRow'
import type { CertificationItem } from '@/types/resume'

function newItem(): CertificationItem {
  return { id: Math.random().toString(36).slice(2), name: '', issuer: '', date: '', expiry_date: '', credential_id: '', url: '' }
}

interface Props { content: CertificationItem[]; onChange: (c: CertificationItem[]) => void }

export default function CertificationsForm({ content, onChange }: Props) {
  return (
    <ItemListForm
      items={content}
      onChange={onChange}
      createNew={newItem}
      getLabel={i => i.name}
      addLabel="Add certification"
      renderFields={(item, update) => (
        <>
          <FieldRow label="Certification Name" value={item.name} onChange={v => update({ ...item, name: v })} placeholder="AWS Solutions Architect" />
          <FieldRow label="Issuing Organization" value={item.issuer} onChange={v => update({ ...item, issuer: v })} placeholder="Amazon Web Services" />
          <div className="grid grid-cols-2 gap-2">
            <FieldRow label="Issue Date" value={item.date} onChange={v => update({ ...item, date: v })} placeholder="Jan 2024" />
            <FieldRow label="Expiry Date" value={item.expiry_date} onChange={v => update({ ...item, expiry_date: v })} placeholder="Jan 2027" />
          </div>
          <FieldRow label="Credential ID" value={item.credential_id} onChange={v => update({ ...item, credential_id: v })} placeholder="ABC-12345" />
          <FieldRow label="Credential URL" value={item.url} onChange={v => update({ ...item, url: v })} placeholder="https://…" type="url" />
        </>
      )}
    />
  )
}
